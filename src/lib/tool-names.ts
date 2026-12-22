// 「交给 AI」四个工具的显示名,全站只在这里写。工具改名时只改这个文件;内部键(统计、跳转)不变
import type { Locale } from "./i18n.ts";

export type Target = "claude" | "cursor" | "chatgpt" | "deepseek";

/** former:改名前的旧名,全名里会带上,让老用户认得出 */
export const TOOLS: Record<Target, { name: string; former?: string }> = {
  claude: { name: "Claude" },
  cursor: { name: "Grok Build", former: "Cursor" },
  chatgpt: { name: "ChatGPT" },
  deepseek: { name: "DeepSeek" },
};

/** 旧名说明:「（原 X）」/ "(formerly X)";没改过名的返回空字符串 */
export function formerNote(target: Target, locale: Locale) {
  const { former } = TOOLS[target];
  if (!former) return "";
  return locale === "zh" ? `（原 ${former}）` : `(formerly ${former})`;
}

/** 全名,一段话里第一次出现时用;后面重复时用 TOOLS[target].name */
export function toolName(target: Target, locale: Locale) {
  const note = formerNote(target, locale);
  return note ? `${TOOLS[target].name}${locale === "zh" ? "" : " "}${note}` : TOOLS[target].name;
}

/** 四个工具连成一句:「A、B、C 或 D」/ "A, B, C or D" */
export function toolList(locale: Locale) {
  const names = (Object.keys(TOOLS) as Target[]).map((target) => toolName(target, locale));
  const last = names.pop();
  return locale === "zh" ? `${names.join("、")} 或 ${last}` : `${names.join(", ")} or ${last}`;
}
