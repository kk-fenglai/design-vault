// /llms.txt 与 /llms-full.txt 的内容(https://llmstxt.org):给 AI 读的 Markdown 站点说明。
// 固定用英文写,每个模板附中文标题,方便中文问答引擎也能匹配。
import { categoryLabel, itemText, messages } from "./i18n";
import { absoluteUrl, langName } from "./seo";
import { siteConfig } from "./site-config";
import { getItem, listItems } from "./store";
import { categoriesOf, type ItemSummary, type Scope } from "./types";

const t = messages.en;

function line(item: ItemSummary) {
  const text = itemText(item, "en");
  const zh = item.titleZh && item.titleZh !== item.title ? ` (中文:${item.titleZh})` : "";
  const desc = text.description ? `: ${text.description}` : "";
  const tags = text.tags.length ? ` Tags: ${text.tags.join(", ")}.` : "";
  return `- [${text.title}](${absoluteUrl(`/t/${item.id}`)})${zh}${desc}${tags}`;
}

function intro() {
  return [
    "# Design Vault",
    "",
    `> ${siteConfig.description.en}`,
    "",
    "Design Vault is a free, bilingual (English / 中文) library of front-end website templates. Every template page shows a live preview, a design prompt written so an AI model can rebuild the page from text alone, and reference source code (React + Tailwind CSS by default). Browsing and previews are open to everyone; signing up free with an email unlocks the prompt and source of 1 template, and inviting 1 friend unlocks every template. Unlocked templates can be copied or sent with the \"Build with AI\" button to Claude, Cursor, ChatGPT or DeepSeek.",
    "",
    "Templates come in two scopes:",
    `- ${t.scope.section} (${absoluteUrl("/sections")}): single page sections such as navbars, hero sections, feature grids, pricing tables, FAQs and footers, to combine into new pages.`,
    `- ${t.scope.site} (${absoluteUrl("/sites")}): complete one-page websites grouped by industry, such as e-commerce, AI, SaaS, fintech, portfolio, food & drink and real estate.`,
    "",
    "Chinese versions of every page are available by adding `?lang=zh` to the URL.",
    "",
    "## Key pages",
    "",
    `- [All templates](${absoluteUrl("/explore")}): featured and latest templates, plus an FAQ`,
    `- [Industry site templates](${absoluteUrl("/sites")})`,
    `- [Section templates](${absoluteUrl("/sections")})`,
    `- [Full text for LLMs](${absoluteUrl("/llms-full.txt")}): every template with its summary, tags and what it includes`,
    "",
  ];
}

function grouped(items: ItemSummary[], render: (item: ItemSummary) => string[]) {
  const out: string[] = [];
  for (const scope of ["site", "section"] as Scope[]) {
    const inScope = items.filter((i) => i.scope === scope);
    if (!inScope.length) continue;
    out.push(`## ${t.scope[scope]}`, "");
    for (const category of categoriesOf(scope)) {
      const inCat = inScope.filter((i) => i.category === category);
      if (!inCat.length) continue;
      out.push(`### ${categoryLabel(category, "en")}`, "");
      for (const item of inCat) out.push(...render(item));
      out.push("");
    }
  }
  return out;
}

export async function llmsTxt() {
  const items = await listItems();
  return [...intro(), ...grouped(items, (i) => [line(i)])].join("\n");
}

/** 完整版:每个模板的简介、标签和包含内容;提示词和源码全文要在网站上注册解锁,这里不放 */
export async function llmsFullTxt() {
  const summaries = await listItems();
  const full = new Map((await Promise.all(summaries.map((s) => getItem(s.id)))).filter(Boolean).map((i) => [i!.id, i!]));
  const body = grouped(summaries, (s) => {
    const item = full.get(s.id);
    const text = itemText(s, "en");
    const out = [`#### ${text.title}`, "", `URL: ${absoluteUrl(`/t/${s.id}`)}`];
    if (s.titleZh) out.push(`中文标题:${s.titleZh}`);
    if (text.description) out.push(`Summary: ${text.description}`);
    if (text.tags.length) out.push(`Tags: ${text.tags.join(", ")}`);
    if (item?.prompt) out.push("Design prompt: available on the template page after a free sign-up");
    if (item?.source) out.push(`Reference source: ${langName(item.source.lang)}, available on the template page after a free sign-up`);
    out.push("");
    return out;
  });
  return [...intro(), ...body].join("\n");
}

export function textResponse(body: string) {
  return new Response(body, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
