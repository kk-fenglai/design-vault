// 「Template checks」:减少动效、菜单按钮、768 宽真点击菜单这三项的名单、认法和报告写法。不需要浏览器,能单独测。
/** 顺序就是跑的次序,快的在前。`ms` 是一个模板跑这一项的上限 */
export const USES = [
  { id: "menu", label: "第 14 项 菜单按钮", ms: 2 * 60_000 },
  { id: "tap", label: "768 宽真点击菜单", ms: 3 * 60_000 },
  { id: "motion", label: "第 7 项 减少动态效果", ms: 4 * 60_000 },
];

const WORDS = { pass: "过", fail: "没过", none: "没跑" };
const SHOWN = 8;

/** 关卡的一项 → 这里的一种结果。关卡没跑的(`skip`)和结果里没有的都是没跑 */
export function resultOf(checks, id) {
  const check = checks.find((c) => c.id === id);
  if (!check) return { state: "none", lines: [`结果里没有第 ${id} 项`] };
  if (check.skip) return { state: "none", lines: check.details.map((d) => d.replace(/^没跑:/, "")) };
  return check.pass ? { state: "pass", lines: [] } : { state: "fail", lines: check.details };
}

/** 几页合成一个结果:有一页没过就是没过,有一页没跑就不能算过,一页都没有也是没跑 */
export function combine(pages) {
  const lines = (state) => pages.filter((p) => p.state === state).flatMap((p) => p.lines);
  const state = pages.some((p) => p.state === "fail") ? "fail" : pages.length && pages.every((p) => p.state === "pass") ? "pass" : "none";
  return { state, lines: state === "pass" ? lines("pass") : [...lines("fail"), ...lines("none").map((l) => (state === "fail" ? `没跑到:${l}` : l))] };
}

/**
 * 一次点击的结果。`landed` 由页面自己记:点击真的落在那个东西上。点到了返回 null;被盖住是没过;
 * 页面太慢这类没点成的是没跑,不能怪模板。
 */
export function clickProblem({ landed, covered, why }) {
  if (landed) return null;
  return covered ? { state: "fail", text: "被别的东西挡住,点不到" } : { state: "none", text: `没点成:${why || "点击没有落在它上面"}` };
}

/** 关菜单试过的几次合成一个结论。`left` 是最后还看得见的菜单链接。`key` 是按键(Esc),不算点到,它没关上说明不了什么 */
export function closeResult(tries, left = []) {
  const done = tries.find((t) => t.closed);
  if (done) return { state: "pass", text: `${done.how}关上` };
  const landed = tries.filter((t) => t.landed);
  if (landed.length) return { state: "fail", text: `打开以后关不上:${landed.map((t) => t.how).join("、")}点到了,还看得见${left.map((l) => `「${l}」`).join("")}` };
  const clicks = tries.filter((t) => !t.key).map((t) => ({ how: t.how, ...clickProblem(t) }));
  const worst = clicks.find((c) => c.state === "fail") ?? clicks[0];
  return { state: worst.state, text: `${worst.state === "fail" ? "打开以后关不上" : "没试成关上"}:${worst.how}${worst.text}` };
}

/** 子进程写的结果。只有正常退出并且写明是「过」的才算过,其余一律是没跑 */
export function readUse(status, text) {
  if (status === null) return { state: "none", lines: ["到了时间上限还没跑完,或者进程被中断"] };
  let result = null;
  try {
    result = JSON.parse(text);
  } catch {}
  if (status !== 0 || !Object.hasOwn(WORDS, result?.state) || !Array.isArray(result.lines)) return { state: "none", lines: [`没有留下结果(退出码 ${status})`] };
  return result;
}

export function useLine({ label, state, lines }) {
  const shown = lines.slice(0, SHOWN).join(";");
  return `${state === "fail" ? "**没过**" : WORDS[state]} ${label}${shown ? `:${shown}` : ""}${lines.length > SHOWN ? `;共 ${lines.length} 处` : ""}`;
}

/** 接在模板名后面,免得只看标题以为都过了 */
export const useCount = (uses) => ["fail", "none"].flatMap((state) => {
  const n = uses.filter((u) => u.state === state).length;
  return n ? [`${WORDS[state]} ${n} 项`] : [];
}).join(",");
