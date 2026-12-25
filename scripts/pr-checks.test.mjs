// 「Template checks」「Mobile checks」「Login page shots」三个工作流。不需要密钥、网络和浏览器。
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, writeFileSync } from "node:fs";
import { mkdir, mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, test } from "node:test";
import { fileURLToPath } from "node:url";
import * as checker from "./pr-templates-check.mjs";
import * as geometry from "./pr-templates-moves.mjs";
import * as planner from "./pr-templates-plan.mjs";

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
async function check({ templates = ["one"], scan = () => rows(), shots = 0, sparse, moves, fonts = 0, self = true } = {}) {
  const dir = await newDir();
  const opened = [], log = [];
  const runNode = (args) => {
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
  const code = await checker.run({ names: templates, inbox: path.join(dir, "in"), baseInbox: path.join(dir, "base"), out, work: path.join(dir, "work"), log: (l) => log.push(l), runNode });
  const report = existsSync(path.join(out, "report.md")) ? await readFile(path.join(out, "report.md"), "utf8") : "";
  return { code, report, opened, log: log.join("\n") };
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
const measured = (after, again = page()) => Object.fromEntries(geometry.MOVE_VIEWS.map((v) => [v, geometry.compare(page(), again, after)]));

test("位置差:动了的写出来,不让检查变红;没动写 0", async () => {
  const { code, report } = await check({ moves: measured(page({ ">A0": el(14.5), ">P1": el(20, "p「Hi」", "18px"), ">B3": el(1, "b「新」") })) });
  assert.equal(code, 0, report);
  for (const view of geometry.MOVE_VIEWS) assert.ok(report.includes(`- 说明 位置差 ${view}:比了 4 个元素,动了 2 个,最大差 4.5px,多了 1 个,少了 0 个,自己会动的剔除 0 个。动得最多的:a「Work」 10,0,100,20 → 14.5,0,100,20;p「Hi」`), report);
  assert.match(report, /16px → 18px/);
  assert.match((await check({ moves: measured(page()) })).report, /位置差 390-zh:比了 4 个元素,动了 0 个,最大差 0px,多了 0 个,少了 0 个,自己会动的剔除 0 个\n/);
});

test("位置差:改前两次就不一样的不算,写出剔除了几个;元素不见了算少了", () => {
  const { restless, moved, compared, gone } = geometry.compare(page(), page({ ">DIV2": el(80) }), { "": el(0, "body"), ">A0": el(10), ">DIV2": el(300) });
  assert.deepEqual({ restless, moved, compared, gone }, { restless: 1, moved: 0, compared: 2, gone: 1 });
});

test("位置差没量成时写「没量成」,不能当成 0;新模板没有改前", async () => {
  const failed = { ...measured(page()), "390-en": { error: "改后没有量到" }, "1280-en": geometry.compare({}, {}, {}) };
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
