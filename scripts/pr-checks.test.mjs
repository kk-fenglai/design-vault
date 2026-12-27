// 「Template checks」「Mobile checks」「Login page shots」三个工作流,以及「Unit tests」什么时候跑、「DB init」只认检查过的提交。不需要密钥、网络和浏览器。
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, writeFileSync } from "node:fs";
import { mkdir, mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, test } from "node:test";
import { fileURLToPath } from "node:url";
import * as checker from "./pr-templates-check.mjs";
import * as geometry from "./pr-templates-moves.mjs";
import * as planner from "./pr-templates-plan.mjs";
import * as using from "./pr-templates-use.mjs";

const repo = fileURLToPath(new URL("..", import.meta.url));
const root = await mkdtemp(path.join(tmpdir(), "pr-checks-"));
after(() => rm(root, { recursive: true, force: true }));
const newDir = () => mkdtemp(path.join(root, "t-"));

const names = (n) => Array.from({ length: n }, (_, i) => `tpl-${String(i).padStart(2, "0")}`);
const planOf = (scan) => {
  const lines = [];
  return { lanes: planner.plan({ scan, deleted: [], other: [] }, (l) => lines.push(l)), lines };
};

test("真的合并提交:改的、新加的、改名后的要查;删掉的、_scout、散放的文件不查但会打印", async () => {
  const dir = await newDir();
  const git = (...args) => execFileSync("git", ["-c", "user.name=t", "-c", "user.email=t@example.com", "-c", "commit.gpgsign=false", ...args], { cwd: dir, encoding: "utf8", stdio: "pipe" });
  const put = async (file, text) => {
    await mkdir(path.dirname(path.join(dir, file)), { recursive: true });
    await writeFile(path.join(dir, file), text);
  };
  git("init", "-q", "-b", "main");
  for (const name of ["edited", "gone", "old-name", "untouched", "main-only"]) await put(`template-inbox/${name}/preview.html`, name.repeat(20));
  await put("template-inbox/_scout/ledger.json", "1");
  git("add", ".");
  git("commit", "-qm", "base");
  git("checkout", "-qb", "work");
  await put("template-inbox/edited/preview.html", "2");
  await put("template-inbox/new/preview.html", "2");
  await put("template-inbox/_scout/ledger.json", "2");
  await put("template-inbox/README.md", "2");
  await put("src/x.ts", "2");
  git("rm", "-rq", "template-inbox/gone");
  git("mv", "template-inbox/old-name", "template-inbox/new-name");
  git("add", ".");
  git("commit", "-qm", "work");
  git("checkout", "-q", "main");
  await put("template-inbox/main-only/preview.html", "changed on main");
  git("commit", "-qam", "main moves on");
  assert.throws(() => planner.changedTemplates(dir), "不是合并提交时要报错,不能当成没有改动");
  git("merge", "-q", "--no-ff", "-m", "merge", "work");
  const changes = planner.changedTemplates(dir);
  assert.deepEqual(changes, { scan: ["edited", "new", "new-name"], deleted: ["gone", "old-name"], other: ["_scout/", "README.md"] });
  const lines = [];
  assert.deepEqual(planner.plan(changes, (l) => lines.push(l)), [1]);
  for (const word of ["edited", "gone", "old-name", "_scout/", "README.md"]) assert.match(lines.join("\n"), new RegExp(word));
});

test("20 个分 4 路,每个都查到且只查一次;21 个报错并写明要分批", () => {
  const { lanes } = planOf(names(20));
  assert.deepEqual(lanes, [1, 2, 3, 4]);
  assert.deepEqual(lanes.flatMap((l) => planner.laneOf(names(20), l)), names(20));
  assert.deepEqual(planOf([]).lanes, []);
  assert.throws(() => planOf(names(21)), /改了 21 个模板,一次最多查 20 个,请分成几个 PR/);
});

test("目录名里有空格、引号、命令时报错;现有的模板名都能用", async () => {
  for (const bad of ["a b", "$(id)", "a;b", "-rf", "a\n::set-output", "a,b", "中文"]) assert.throws(() => planOf(["ok", bad]), /目录名只能用/, bad);
  const existing = (await readdir(path.join(repo, "template-inbox"))).filter((n) => !/^[._]/.test(n));
  for (const name of existing) assert.doesNotThrow(() => planOf([name]), name);
});

const VIEWS = { 1440: ["1440-en"], 1366: ["1366-en"], 1280: ["1280-en", "1280-zh"], 768: ["768-en"], 390: ["390-en", "390-zh"] };
const rows = (change = {}) => Object.entries(VIEWS).map(([w, views]) => ({
  name: "x", width: Number(w), findings: [], views, truncated: [], ...(w === "1440" ? { weight: { total: 1000 }, placeholders: [] } : {}), ...change[w],
}));
const cut = { type: "text-cut", width: 1280, lang: "zh", text: "新闻", amount: 58.8 };
const edge = (amount) => ({ type: "edge-gap", width: 390, lang: "en", text: "Hi", amount });

/** 用假的扫描和截图跑一遍,返回退出码和报告 */
async function check({ templates = ["one"], scan = () => rows(), shots = 0, sparse, moves, fonts = 0, self = true, use = () => ({ state: "pass", lines: [] }), useSelf = 0, now } = {}) {
  const dir = await newDir();
  const opened = [], log = [], used = [];
  const runNode = (args, timeout) => {
    if (/use-run\.mjs$/.test(args[0])) {
      used.push(args[1]);
      if (args[1] === "--self") return useSelf;
      const result = use(args[1], path.basename(args[2]), timeout);
      if (result === null || typeof result === "number") return result;
      writeFileSync(path.join(args[3], `use-${args[1]}.json`), typeof result === "string" ? result : JSON.stringify(result));
      return 0;
    }
    if (args[1] === "--fonts") return fonts;
    if (/shots\.mjs$/.test(args[0])) {
      if (sparse) writeFileSync(path.join(args[3], "sparse.json"), JSON.stringify(sparse));
      if (moves !== undefined) writeFileSync(path.join(args[3], "moves.json"), typeof moves === "string" ? moves : JSON.stringify(moves));
      return shots;
    }
    const out = args[args.indexOf("--out") + 1];
    const folder = path.basename(args[1]);
    if (folder === "self") {
      if (self) writeFileSync(out, JSON.stringify({ placeholders: [{ kind: "placeholder-text" }] }));
      return 0;
    }
    opened.push(folder);
    const result = scan(folder);
    if (result) writeFileSync(out, result.map((r) => JSON.stringify(r)).join("\n"));
    return result ? 0 : 1;
  };
  const out = path.join(dir, "out");
  const code = await checker.run({ names: templates, inbox: path.join(dir, "in"), baseInbox: path.join(dir, "base"), out, work: path.join(dir, "work"), log: (l) => log.push(l), runNode, now });
  const report = existsSync(path.join(out, "report.md")) ? await readFile(path.join(out, "report.md"), "utf8") : "";
  return { code, report, opened, used, log: log.join("\n") };
}

test("没有问题和只有提醒的是绿的,提醒会写出来", async () => {
  assert.equal((await check()).code, 0);
  const { code, report } = await check({ scan: () => rows({
    1440: { placeholders: [{ kind: "maybe-placeholder", text: "Your title here" }, { kind: "empty-description", text: "" }], styles: [{ kind: "css-text-known", line: 2, text: "Load: x" }] },
    1280: { views: ["1280-en"], findings: [{ type: "label-wrap", width: 1280, lang: "en", text: "Log in", amount: 2 }, { type: "control-overlap", width: 1280, lang: "en", text: "A", amount: 9 }] },
    390: { findings: [edge(14)] },
  }) });
  assert.equal(code, 0, report);
  for (const words of ["短标签断行:1280「Log in」2 行", "按钮压字", "偏窄:390「Hi」14px", "像是占位句", "简介没写全", "夹着普通文字(旧模板放行):App.tsx 第 2 行「Load: x」", "只查了英文"]) assert.ok(report.includes(words), `${words}\n${report}`);
  assert.doesNotMatch(report, /不通过/);
});

test("隔着截的整页截图逐张写在报告里,不算不通过", async () => {
  const { code, report } = await check({ sparse: ["1366-en-after.jpg(整页 25 屏,截了 24 屏)"] });
  assert.equal(code, 0);
  assert.match(report, /- 说明 隔着截的整页截图,中间有没截到的地方:1366-en-after\.jpg\(整页 25 屏,截了 24 屏\)/);
  assert.doesNotMatch((await check()).report, /隔着截/);
});

const el = (left, what = "a「Work」", style = "16px") => ({ box: [left, 0, 100, 20], style, what });
const page = (change = {}) => ({ "": el(0, "body"), ">A0": el(10), ">P1": el(20, "p「Hi」"), ">DIV2": el(30, "div「滚动条」"), ...change });
const measured = (after) => Object.fromEntries(geometry.MOVE_VIEWS.map((v) => [v, geometry.compare(page(), page(), after, after)]));

test("位置差:动了的写出来,不让检查变红;没动写 0", async () => {
  const { code, report } = await check({ moves: measured(page({ ">A0": el(14.5), ">P1": el(20, "p「Hi」", "18px"), ">B3": el(1, "b「新」") })) });
  assert.equal(code, 0, report);
  for (const view of geometry.MOVE_VIEWS) assert.ok(report.includes(`- 说明 位置差 ${view}:比了 4 个元素,动了 2 个,最大差 4.5px,多了 1 个,少了 0 个,自己会动的剔除:改前 0 个,改后 0 个。动得最多的:a「Work」 10,0,100,20 → 14.5,0,100,20;p「Hi」`), report);
  assert.match(report, /16px → 18px/);
  assert.match((await check({ moves: measured(page()) })).report, /位置差 390-zh:比了 4 个元素,动了 0 个,最大差 0px,多了 0 个,少了 0 个,自己会动的剔除:改前 0 个,改后 0 个\n/);
});

test("位置差:改前或改后自己会动的都不比,分别写出几个;元素不见了算少了", () => {
  const pick = ({ restlessBefore, restlessAfter, moved, compared, gone, added }) => ({ restlessBefore, restlessAfter, moved, compared, gone, added });
  const now = { "": el(0, "body"), ">A0": el(10), ">DIV2": el(300) };
  assert.deepEqual(pick(geometry.compare(page(), page({ ">DIV2": el(80) }), now, now)), { restlessBefore: 1, restlessAfter: 0, moved: 0, compared: 2, gone: 1, added: 0 });
  assert.deepEqual(pick(geometry.compare(page(), page(), page({ ">DIV2": el(300) }), page())), { restlessBefore: 0, restlessAfter: 1, moved: 0, compared: 3, gone: 0, added: 0 }, "只有改后会动的也不比");
  const blinking = page({ ">B3": el(5) });
  assert.deepEqual(pick(geometry.compare(page(), page(), blinking, page())), { restlessBefore: 0, restlessAfter: 1, moved: 0, compared: 4, gone: 0, added: 0 }, "改后一会儿有一会儿没有的不算多了");
  assert.match(geometry.moveLines({ "390-en": geometry.compare(page(), page({ ">DIV2": el(80) }), now, now) })[0], /剔除:改前 1 个,改后 0 个/);
});

test("位置差没量成时写「没量成」,不能当成 0;新模板没有改前", async () => {
  const failed = { ...measured(page()), "390-en": { error: "改后没有量到" }, "1280-en": geometry.compare({}, {}, {}, {}) };
  delete failed["1440-en"];
  const { code, report } = await check({ moves: failed });
  assert.equal(code, 0);
  assert.match(report, /位置差 390-en:没量成\(改后没有量到\)/);
  for (const view of ["1280-en", "1440-en"]) assert.match(report, new RegExp(`位置差 ${view}:没量成`));
  for (const moves of [undefined, "{坏了"]) assert.equal((await check({ moves })).report.match(/没量成/g).length, geometry.MOVE_VIEWS.length);
  assert.match((await check({ moves: { isNew: true } })).report, /新模板,没有改前可以比/);
});

test("截图的宽度包含检查的全部宽度,量位置的宽度都会打开", () => {
  const shot = geometry.SHOT_VIEWS.flatMap((v) => v.langs.map((l) => `${v.width}-${l}`));
  for (const view of [...Object.values(VIEWS).flat(), ...geometry.MOVE_VIEWS, "768-zh", "1023-en", "1023-zh", "1152-en"]) assert.ok(shot.includes(view), view);
});

test("第 16、17、20、22 项不通过是红的,写出是哪句字", async () => {
  for (const [change, words] of [
    [{ 1280: { findings: [cut] } }, "文字被切:1280 中文「新闻」58.8px"],
    [{ 390: { findings: [edge(11.9)] } }, "正文贴边(小于 12px):390「Hi」11.9px"],
    [{ 1440: { placeholders: [{ kind: "placeholder-text", text: "Lorem ipsum" }] } }, "占位句没换:「Lorem ipsum」"],
    [{ 1440: { styles: [{ kind: "css-cut", line: 21, text: "/* nav * /" }] } }, "给用户复制的样式里注释没关好:App.tsx 第 21 行「/* nav * /」"],
    [{ 1440: { styles: [{ kind: "css-text", line: 2, text: "Load: x" }] } }, "给用户复制的样式里夹着普通文字:App.tsx 第 2 行「Load: x」"],
    [{ 1440: { styles: [{ kind: "css-known-fixed", line: 1, text: "" }] } }, "样式已修好,要从 copied-css-known.mjs 的名单里删掉"],
    [{ 1440: { styles: [{ kind: "css-missing", line: 1, text: "" }] } }, "App.tsx 里没有给用户复制的样式,或者取不出来:App.tsx 第 1 行"],
  ]) {
    const { code, report } = await check({ scan: () => rows(change) });
    assert.equal(code, 1);
    assert.ok(report.includes(`**不通过** ${words}`), report);
  }
});

test("主人同意放行的是绿的,写出原因;条目用不上或找不到元素是红的", async () => {
  const listed = { ...edge(8), allowed: "整站统一留 8px" };
  const ok = await check({ scan: () => rows({ 390: { findings: [listed, { type: "allow-near", check: "edge-gap", width: 390, lang: "en", text: "#box" }] } }) });
  assert.equal(ok.code, 0, ok.report);
  for (const words of ["- 提醒 正文贴边,主人同意放行:390「Hi」8px(整站统一留 8px)", "- 提醒 放行名单里的条目这次刚好没过线:390「#box」"]) assert.ok(ok.report.includes(words), ok.report);
  assert.equal((await check({ scan: () => rows({ 390: { findings: [listed, edge(7)] } }) })).code, 1, "同一页里没放行的照样不通过");
  for (const [f, words] of [
    [{ type: "allow-lost", amount: 2 }, "放行名单里的元素要刚好找到一个:390「#box」找到 2 个"],
    [{ type: "allow-unused" }, "放行名单里有用不上的条目,要删掉:390「#box」"],
  ]) {
    const { code, report } = await check({ scan: () => rows({ 390: { findings: [{ check: "edge-gap", width: 390, lang: "en", text: "#box", ...f }] } }) });
    assert.equal(code, 1);
    assert.ok(report.includes(`**不通过** ${words}`), report);
  }
});

test("没有结果、少一个宽度、出错、超时、没扫完、截图失败都是红的", async () => {
  const bad = {
    "没有结果": { scan: () => null },
    "没有结果:390": { scan: () => rows().filter((r) => r.width !== 390) },
    "检查出错:768 页面崩了": { scan: () => rows({ 768: { error: "页面崩了" } }) },
    "打开超时:768 超时 120s": { scan: () => rows({ 768: { error: "超时 120s" } }) },
    "页面超过 40 屏": { scan: () => rows({ 1366: { truncated: ["1366-en"] } }) },
    "整页截图没截全": { shots: 1 },
  };
  for (const [words, options] of Object.entries(bad)) {
    const { code, report } = await check(options);
    assert.equal(code, 1, words);
    assert.ok(report.includes(`**不通过** ${words}`), `${words}\n${report}`);
  }
});

test("一个模板出错,后面的照样查;一个都没分到、浏览器或字体不行时是红的", async () => {
  const { code, report, opened } = await check({ templates: ["bad", "good"], scan: (name) => (name === "bad" ? null : rows()) });
  assert.equal(code, 1);
  assert.deepEqual(opened, ["bad", "good"]);
  assert.match(report, /❌ bad[\s\S]*✅ good/);
  for (const options of [{ templates: [] }, { self: false }, { fonts: 1 }]) {
    const run = await check(options);
    assert.equal(run.code, 1);
    assert.deepEqual(run.opened, []);
    assert.match(run.log, /::error::/);
  }
});

const usesIn = (report) => report.split("\n").filter((l) => using.USES.some((u) => l.includes(` ${u.label}`)));

test("菜单和动效:三项都过时逐项写「过」", async () => {
  const { code, report } = await check({ templates: ["a", "b"] });
  assert.equal(code, 0);
  assert.deepEqual(usesIn(report), [0, 1].flatMap(() => using.USES.map((u) => `- 过 ${u.label}`)));
  assert.match(report, /### ✅ a\n/);
  assert.match(report, /- 没有问题/);
});

test("菜单和动效:没过的写清楚是哪里,检查仍是绿的,标题上看得出来", async () => {
  const { code, report } = await check({ use: (id) => (id === "tap" ? { state: "fail", lines: ["768 中文「打开菜单」里的「价格」被 div.bar 盖住"] } : { state: "pass", lines: [] }) });
  assert.equal(code, 0, report);
  assert.ok(report.includes("- **没过** 768 宽真点击菜单:768 中文「打开菜单」里的「价格」被 div.bar 盖住"), report);
  assert.match(report, /### ✅ one\(菜单和动效:没过 1 项\)/);
  assert.doesNotMatch(report, /没有问题/);
  assert.equal((await check({ scan: () => null })).code, 1, "别的项目不通过照样是红的");
});

test("菜单和动效:超时、报错、坏结果、自检不对、没认出按钮都写「没跑」,不会显示成「过」", async () => {
  for (const [words, options] of [
    ["到了时间上限还没跑完", { use: () => null }],
    ["没有留下结果(退出码 1)", { use: () => 1 }],
    ["没有留下结果(退出码 0)", { use: () => 0 }],
    ["没有留下结果(退出码 0)", { use: () => "{坏了" }],
    ["没有留下结果(退出码 0)", { use: () => ({ state: "ok", lines: [] }) }],
    ["768 英文 没认出菜单按钮", { use: () => ({ state: "none", lines: ["768 英文 没认出菜单按钮"] }) }],
  ]) {
    const { code, report } = await check(options);
    assert.equal(code, 0, words);
    assert.equal(usesIn(report).length, using.USES.length);
    for (const line of usesIn(report)) assert.ok(line.startsWith("- 没跑 ") && line.includes(words), `${words}\n${report}`);
    assert.match(report, /没跑 3 项/);
    assert.doesNotMatch(report, /没有问题/);
  }
  assert.equal(using.readUse(1, JSON.stringify({ state: "pass", lines: [] })).state, "none", "进程出错时,写了「过」也不算");
  for (const useSelf of [1, null]) {
    const { report, used } = await check({ templates: ["a", "b"], useSelf });
    assert.equal(report.match(/- 没跑 768 宽真点击菜单:自检没有通过/g).length, 2);
    assert.equal(report.match(/- 过 第 7 项/g).length, 2, "别的项目照跑");
    assert.equal(used.filter((u) => u === "--self").length, 1);
    assert.ok(!used.includes("tap"));
  }
});

test("菜单和动效:一个模板卡住,别的模板和别的项目照跑;时间用完的写「没跑」", async () => {
  const { report } = await check({ templates: ["stuck", "fine"], use: (id, name) => (name === "stuck" && id === "tap" ? null : { state: "pass", lines: [] }) });
  assert.equal(usesIn(report).filter((l) => l.startsWith("- 过 ")).length, 5);
  assert.equal(usesIn(report).filter((l) => l.startsWith("- 没跑 ")).length, 1);
  let clock = 0;
  const limits = [];
  const late = await check({ templates: ["a", "b", "c", "d", "e"], now: () => clock, use: (id, name, limit) => { limits.push(limit); clock += limit; return null; } });
  assert.ok(clock <= 36 * 60_000, `最晚停在 ${clock / 60_000} 分钟`);
  assert.equal(usesIn(late.report).length, 15);
  assert.match(late.report, /这一路的时间用完了/);
  assert.ok(limits.every((l) => l > 0));
});

test("几页合成一个结果:有一页没过算没过,有一页没跑不能算过", () => {
  const p = { state: "pass", lines: ["好"] }, f = { state: "fail", lines: ["坏"] }, n = { state: "none", lines: ["没中文"] };
  assert.deepEqual(using.combine([p, p]), { state: "pass", lines: ["好", "好"] });
  assert.deepEqual(using.combine([p, n]), { state: "none", lines: ["没中文"] });
  assert.deepEqual(using.combine([p, n, f]), { state: "fail", lines: ["坏", "没跑到:没中文"] });
  assert.equal(using.combine([]).state, "none");
});

test("菜单点击:点到了没用才算没过,没点成算没跑并带原因", () => {
  const slow = { landed: false, covered: false, why: "Timeout 8000ms exceeded." }, covered = { landed: false, covered: true, why: "Timeout" }, hit = { landed: true, covered: false, why: "" };
  assert.equal(using.clickProblem(hit), null);
  assert.equal(using.clickProblem({ ...slow, landed: true }), null, "报了超时但页面收到了点击,算点到");
  assert.deepEqual(using.clickProblem(covered), { state: "fail", text: "被别的东西挡住,点不到" });
  assert.deepEqual(using.clickProblem(slow), { state: "none", text: "没点成:Timeout 8000ms exceeded." });

  const button = { how: "再点菜单按钮" }, cross = { how: "点关闭按钮" }, esc = { how: "按 Esc ", key: true, closed: false };
  assert.deepEqual(using.closeResult([{ ...button, ...hit, closed: true }]), { state: "pass", text: "再点菜单按钮关上" });
  assert.deepEqual(using.closeResult([{ ...button, ...covered, closed: false }, { ...esc, closed: true }]), { state: "pass", text: "按 Esc 关上" });
  assert.deepEqual(using.closeResult([{ ...button, ...hit, closed: false }, esc], ["One", "Two"]), { state: "fail", text: "打开以后关不上:再点菜单按钮点到了,还看得见「One」「Two」" });
  assert.deepEqual(using.closeResult([{ ...button, ...slow, closed: false }, esc], ["One"]), { state: "none", text: "没试成关上:再点菜单按钮没点成:Timeout 8000ms exceeded." });
  assert.equal(using.closeResult([{ ...button, ...slow, closed: false }, { ...cross, ...covered, closed: false }, esc]).state, "fail", "被挡住仍是没过");
  assert.equal(using.closeResult([{ ...button, ...slow, closed: false }, { ...cross, ...hit, closed: false }, esc]).state, "fail", "有一次点到了还开着就是没过");
});

test("关卡第 14 项没跑的,这里也是「没跑」并带原因,不会变成「过」", () => {
  const skipped = { id: 14, name: "menu-button", pass: true, skip: true, details: ["没跑:390 和 1440 宽都没认出菜单按钮"] };
  assert.deepEqual(using.resultOf([skipped], 14), { state: "none", lines: ["390 和 1440 宽都没认出菜单按钮"] });
  assert.equal(using.resultOf([], 14).state, "none");
  assert.deepEqual(using.resultOf([{ id: 14, pass: true, details: [] }], 14), { state: "pass", lines: [] });
  assert.deepEqual(using.resultOf([{ id: 14, pass: false, details: ["没反应"] }], 14), { state: "fail", lines: ["没反应"] });
});

const workflow = (name) => readFile(path.join(repo, ".github/workflows", name), "utf8");

test("三个工作流:没有密钥,只读仓库,不留凭据,PR 里的名字不进命令", async () => {
  for (const name of ["template-checks.yml", "mobile-checks.yml", "login-shots.yml"]) {
    const text = await workflow(name);
    assert.doesNotMatch(text, /secrets\b|environment:|pull_request_target|: write/, name);
    assert.match(text, /^permissions:\n {2}contents: read$/m);
    assert.equal(text.match(/persist-credentials: false/g).length, text.match(/actions\/checkout/g).length, name);
    for (const [, command] of text.matchAll(/run: (\|\n(?: {10,}.*\n)+|.*)/g)) assert.doesNotMatch(command, /\$\{\{/, name);
  }
});

test("Unit tests 只由 PR 和手动运行触发:合并进 main 不跑,上线前手动跑一次", async () => {
  const on = (await workflow("unit-tests.yml")).match(/^on:\n((?:[ #].*\n|\n)+)/m)?.[1] ?? "";
  assert.deepEqual([...on.matchAll(/^ {2}["']?(\w+)["']?:/gm)].map((m) => m[1]).sort(), ["pull_request", "workflow_dispatch"]);
});

test("DB init:commit 必填,先核对提交,再装依赖和读密钥", async () => {
  const text = await workflow("db-init.yml");
  assert.match(text, /^ {4}inputs:\n {6}commit:\n(?: {8}.*\n)*? {8}required: true$/m);
  assert.doesNotMatch(text, /^[ -]*(if|continue-on-error):/m, "核对没过,后面的步骤都不能跑");
  const [head, ...steps] = text.split(/^ {6}- /m);
  const at = (pattern) => steps.findIndex((s) => pattern.test(s));
  const checked = at(/git rev-parse HEAD/);
  assert.ok(checked > at(/actions\/checkout/), "先拉代码再核对");
  assert.ok(checked < at(/pnpm install/), "核对在装依赖之前");
  assert.ok(checked < at(/secrets\b/), "核对在读密钥之前");
  assert.doesNotMatch(head, /secrets\b/);

  const [settings, script] = steps[checked].split(/^ {8}run: \|\n/m);
  assert.match(settings, /^ {10}COMMIT: \$\{\{ inputs\.commit \}\}$/m);
  assert.doesNotMatch(script, /\$\{\{/, "输入不能直接拼进命令");
  const dir = await newDir();
  const git = (...args) => execFileSync("git", ["-c", "user.name=t", "-c", "user.email=t@example.com", "-c", "commit.gpgsign=false", ...args], { cwd: dir, encoding: "utf8", stdio: "pipe" }).trim();
  git("init", "-q");
  git("commit", "-q", "--allow-empty", "-m", "checked");
  const old = git("rev-parse", "HEAD");
  git("commit", "-q", "--allow-empty", "-m", "main moves on");
  const head40 = git("rev-parse", "HEAD");
  const run = (COMMIT) => spawnSync("bash", ["-e", "-c", script], { cwd: dir, encoding: "utf8", env: { ...process.env, COMMIT } });
  assert.equal(run(head40).status, 0);
  for (const bad of [old, head40.slice(0, 7), "", "main", "HEAD", `${head40}\n`]) {
    const { status, stdout } = run(bad);
    assert.equal(status, 1, JSON.stringify(bad));
    assert.match(stdout, /^::error::.*什么都没改,从 .*「上线」第 2 步重来$/m);
  }
});

test("登录页截图的触发条件里,每个文件都还在", async () => {
  const listed = [...(await workflow("login-shots.yml")).matchAll(/^ {6}- "(.+)"$/gm)].map((m) => m[1]);
  assert.equal(listed.length, 4);
  for (const file of listed) assert.ok(existsSync(path.join(repo, file)), file);
});

test("App 用到的网站文件都写在 Mobile checks 的触发条件里", async () => {
  const lib = path.join(repo, "src/lib");
  const files = await readdir(path.join(repo, "mobile/src"), { recursive: true });
  const used = new Set();
  const visit = async (file) => {
    if (used.has(file)) return;
    used.add(file);
    for (const [, name] of (await readFile(path.join(lib, file), "utf8")).matchAll(/(?:from|import\()\s*["']\.\/([\w./-]+)["']/g)) await visit(name.endsWith(".ts") ? name : `${name}.ts`);
  };
  for (const file of files.filter((f) => /\.tsx?$/.test(f))) {
    for (const [, name] of (await readFile(path.join(repo, "mobile/src", file), "utf8")).matchAll(/["'](?:@site|(?:\.\.\/)+src\/lib)\/([\w./-]+)["']/g)) await visit(name.endsWith(".ts") ? name : `${name}.ts`);
  }
  const listed = [...(await workflow("mobile-checks.yml")).matchAll(/"src\/lib\/([\w./-]+)"/g)].map((m) => m[1]);
  assert.deepEqual(listed.sort(), [...used].sort());
});
