// 「Template checks」:改前改后,每个元素的位置差多少。只写进报告,不让检查变红:有的 PR 本来就要改手机。不需要浏览器,能单独测。
/** 截图的宽度和语言。比 finish-checks.mjs 的 VIEWS 多:768 中文、1023、1152,只截图,不查第 16–22 项 */
export const SHOT_VIEWS = [
  { width: 1440, height: 900, langs: ["en"] },
  { width: 1366, height: 768, langs: ["en"] },
  { width: 1280, height: 800, langs: ["en", "zh"] },
  { width: 1152, height: 800, langs: ["en"] },
  { width: 1023, height: 1366, langs: ["en", "zh"] },
  { width: 768, height: 1024, langs: ["en", "zh"] },
  { width: 390, height: 844, langs: ["en", "zh"] },
];
/** 手机和电脑,在这几页里比位置 */
export const MOVE_VIEWS = ["390-en", "390-zh", "1280-en", "1280-zh", "1440-en"];
const SHOWN = 8;
/** 小于半个像素的差看不出来 */
const TOLERANCE = 0.5;

/** 在页面里跑:每个元素的位置、大小、字号和颜色,按它在页面里的次序认 */
export function boxesOf() {
  const skip = /^(SCRIPT|STYLE)$/;
  const boxes = {};
  const visit = (el, key) => {
    const r = el.getBoundingClientRect(), c = getComputedStyle(el);
    boxes[key] = {
      box: [r.left + scrollX, r.top + scrollY, r.width, r.height].map((v) => Math.round(v * 10) / 10),
      style: `${c.fontSize} ${c.lineHeight} ${c.color} ${c.display}`,
      what: `${el.tagName.toLowerCase()}「${el.textContent.trim().replace(/\s+/g, " ").slice(0, 24)}」`,
    };
    [...el.children].filter((e) => !skip.test(e.tagName)).forEach((e, i) => visit(e, `${key}>${e.tagName}${i}`));
  };
  visit(document.body, "");
  return boxes;
}

const farthest = (a, b) => Math.max(...a.box.map((v, i) => Math.abs(v - b.box[i])));
const differs = (a, b) => farthest(a, b) > TOLERANCE || a.style !== b.style;

/** 同一个页面隔一会儿再量一次,两次不一样的是自己会动的 */
const restlessIn = (first, again) => new Set([...Object.keys(first), ...Object.keys(again)].filter((k) => !first[k] || !again[k] || differs(first[k], again[k])));

/** 改前改后各量两次。哪一边自己会动的都不比 */
export function compare(before, beforeAgain, after, afterAgain) {
  const restlessBefore = restlessIn(before, beforeAgain), restlessAfter = restlessIn(after, afterAgain);
  const still = Object.keys(before).filter((k) => !restlessBefore.has(k) && !restlessAfter.has(k));
  const compared = still.filter((k) => after[k]);
  const moved = compared.filter((k) => differs(before[k], after[k])).sort((a, b) => farthest(before[b], after[b]) - farthest(before[a], after[a]));
  return {
    compared: compared.length,
    restlessBefore: restlessBefore.size,
    restlessAfter: restlessAfter.size,
    moved: moved.length,
    max: Math.round(Math.max(0, ...compared.map((k) => farthest(before[k], after[k]))) * 10) / 10,
    added: Object.keys(after).filter((k) => !before[k] && !restlessBefore.has(k) && !restlessAfter.has(k)).length,
    gone: still.length - compared.length,
    examples: moved.slice(0, SHOWN).map((k) => `${before[k].what} ${before[k].box.join(",")} → ${after[k].box.join(",")}${before[k].style === after[k].style ? "" : `(${before[k].style} → ${after[k].style})`}`),
  };
}

/** 每个宽度一行。`moves` 是截图脚本写的结果,没有就是没量成,不能当成 0。 */
export function moveLines(moves) {
  if (moves?.isNew) return ["位置差:新模板,没有改前可以比"];
  return MOVE_VIEWS.map((view) => {
    const m = moves?.[view];
    if (!m || m.error || !m.compared) return `位置差 ${view}:没量成${m?.error ? `(${m.error})` : ""}`;
    return `位置差 ${view}:比了 ${m.compared} 个元素,动了 ${m.moved} 个,最大差 ${m.max}px,多了 ${m.added} 个,少了 ${m.gone} 个,自己会动的剔除:改前 ${m.restlessBefore} 个,改后 ${m.restlessAfter} 个${m.examples.length ? `。动得最多的:${m.examples.join(";")}` : ""}`;
  });
}
