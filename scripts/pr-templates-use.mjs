// 「Template checks」:减少动效、菜单按钮、768 宽真点击菜单这三项的名单、认法和报告写法。不需要浏览器,能单独测。
/** 顺序就是跑的次序,快的在前。`ms` 是一个模板跑这一项的上限 */
export const USES = [
  { id: "menu", label: "第 14 项 菜单按钮", ms: 2 * 60_000 },
  { id: "tap", label: "768 宽真点击菜单", ms: 3 * 60_000 },
  { id: "motion", label: "第 7 项 减少动态效果", ms: 4 * 60_000 },
];

const WORDS = { pass: "过", fail: "没过", none: "没跑" };
const SHOWN = 8;

/** 和 gate/usability-checks.mjs 的 markMenuButtons 同一个认法。那边没有导出,由测试核对两处一样 */
export const MENU_NAMES = [/^(open|toggle|show|main|site)?\s*(the\s+)?(main|site|mobile)?\s*(menu|navigation)$/i, /^(打开|展开)?(主)?菜单$/];

/** 几页合成一个结果:有一页没过就是没过,有一页没跑就不能算过,一页都没有也是没跑 */
export function combine(pages) {
  const lines = (state) => pages.filter((p) => p.state === state).flatMap((p) => p.lines);
  const state = pages.some((p) => p.state === "fail") ? "fail" : pages.length && pages.every((p) => p.state === "pass") ? "pass" : "none";
  return { state, lines: state === "pass" ? lines("pass") : [...lines("fail"), ...lines("none").map((l) => (state === "fail" ? `没跑到:${l}` : l))] };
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
