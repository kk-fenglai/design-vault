// What the owner lets through on purpose: gate/finish-allow.json. Adding an entry needs the owner's yes first; rules in references/gate.md.
export const ALLOWABLE = ["text-cut", "edge-gap"];
/**
 * This close to the line (px), found or not found says nothing about the template. The same unwrapped lines of Burlwood's review
 * slider sit up to 1.91px apart in Chrome and headless shell 159, which rounds letter widths to whole pixels (measured 2026-12-24).
 */
export const NEAR_LINE = 2;
/** A written margin only forgives fractions of a pixel. */
export const ROUNDING = 0.5;

const FIELDS = ["template", "check", "element", "margin", "text", "at", "reason", "approved"];
const filled = (value) => typeof value === "string" && value.trim() !== "";

/** @param views what can be scanned, like "1280-zh"  @param maxMargin from here on nothing needs an entry */
export function parseAllow({ entries }, { views, maxMargin }) {
  if (!Array.isArray(entries)) throw new Error("放行名单:没有 entries");
  return entries.map((entry, i) => {
    const need = (ok, what) => { if (!ok) throw new Error(`放行名单第 ${i + 1} 条(${entry.template ?? "没写模板"}):${what}`); };
    const extra = Object.keys(entry).filter((k) => !FIELDS.includes(k));
    need(!extra.length, `多了不认识的字段 ${extra.join("、")}`);
    need(filled(entry.template), "缺模板目录 template");
    need(ALLOWABLE.includes(entry.check), `check 只能是 ${ALLOWABLE.join(" 或 ")},不能放行「${entry.check}」`);
    need(Array.isArray(entry.at) && entry.at.length > 0, "缺宽度和语言 at");
    for (const at of entry.at) need(views.includes(at), `at 里的「${at}」不在检查的宽度和语言里`);
    need(filled(entry.reason), "缺原因 reason");
    need(/^主人，\d{4}-\d{2}-\d{2}$/.test(entry.approved), "缺 approved,写成「主人，年-月-日」");
    if ("margin" in entry) {
      need(entry.check === "edge-gap" && !("element" in entry), "边距条目只管 edge-gap,不写 element");
      need(typeof entry.margin === "number" && entry.margin > 0 && entry.margin < maxMargin, `margin 要大于 0、小于 ${maxMargin}`);
    } else need(filled(entry.element), "缺元素 element(整站统一窄边写 margin)");
    if (entry.check === "text-cut") need(filled(entry.text), "text-cut 要写明是哪段文字 text");
    else need(!("text" in entry), "只有 text-cut 写 text");
    return entry;
  });
}

const placeOf = (e) => ("margin" in e ? `整站边距 ${e.margin}px` : `${e.element}${e.text ? `「${e.text}」` : ""}`);

const covers = (e, i, f) => e.check === f.type
  && ("margin" in e ? f.amount >= e.margin - ROUNDING : f.inside.includes(i) && (e.check !== "text-cut" || e.text === f.text));
const blocks = (f, maxMargin) => !f.near && (f.type === "text-cut" || (f.type === "edge-gap" && f.amount < maxMargin));

/**
 * The reason this finding is let through, or undefined.
 * @param entries those for this template, width and language
 * @param f a finding; `inside` holds the indexes of the entries whose element, the only one of its kind, contains the text; `near` marks one just short of the line
 */
export const allowedFor = (entries, f, { maxMargin }) => (blocks(f, maxMargin) ? entries.find((e, i) => covers(e, i, f))?.reason : undefined);

/**
 * One finding for every entry that does not do its job at this width and language.
 * @param counts how many elements each entry's selector finds, in the same order; ignored for margins
 * @param found every finding there, the near ones too
 */
export function checkEntries(entries, counts, found, { maxMargin }) {
  return entries.flatMap((e, i) => {
    const say = (type, extra = {}) => [{ type, check: e.check, text: placeOf(e), ...extra }];
    if (!("margin" in e) && counts[i] !== 1) return say("allow-lost", { amount: counts[i] });
    const mine = found.filter((f) => covers(e, i, f));
    // A margin is written as measured: once nothing is that close any more, it would let through more than was agreed.
    if ("margin" in e) return mine.some((f) => f.amount <= e.margin + NEAR_LINE) ? [] : say("allow-unused");
    if (mine.some((f) => blocks(f, maxMargin))) return [];
    return say(mine.some((f) => (f.type === "text-cut" ? f.near : f.amount < maxMargin + NEAR_LINE)) ? "allow-near" : "allow-unused");
  });
}
