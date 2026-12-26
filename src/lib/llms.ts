// /llms.txt 与 /llms-full.txt 的内容(https://llmstxt.org):给 AI 读的 Markdown 站点说明。
// 固定用英文写,每个模板附中文标题,方便中文问答引擎也能匹配。
import { categoryGuide } from "./category-guide";
import { categoryPagePath, isIndexed } from "./category-slugs";
import { categoryLabel, itemText, messages } from "./i18n";
import { bilingualRestriction, creditLine, licenseException } from "./license";
import { absoluteUrl, langName } from "./seo";
import { isFreeItem, siteConfig } from "./site-config";
import { getItem, listItems } from "./store";
import { traitSummary } from "./template-traits";
import { toolList } from "./tool-names";
import { type ItemSummary, type Scope, SCOPE_CATEGORIES, SCOPE_PATH, SCOPES } from "./types";

const t = messages.en;

function line(item: ItemSummary) {
  const text = itemText(item, "en");
  const zh = item.titleZh && item.titleZh !== item.title ? ` (中文:${item.titleZh})` : "";
  const desc = text.description ? `: ${text.description}` : "";
  const tags = text.tags.length ? ` Tags: ${text.tags.join(", ")}.` : "";
  return `- [${text.title}](${absoluteUrl(`/t/${item.id}`)})${zh}${desc}${tags}`;
}

/** 许可例外的一句话(英文 + 中文限制、原作署名);没有例外返回 null */
function licenseLine(id: string) {
  const ex = licenseException(id);
  return ex
    ? `License exception: ${bilingualRestriction(ex)}. The ${ex.reservedAsset.what.en} (${ex.reservedAsset.file}) is a likeness of ${ex.author}, all rights reserved. ${creditLine(ex)}.`
    : null;
}

const SCOPE_SUMMARY: Record<Scope, string> = {
  site: "complete one-page websites grouped by industry, such as e-commerce, AI, SaaS, fintech, portfolio, food & drink and real estate.",
  section: "single page sections such as navbars, hero sections, feature grids, pricing tables, FAQs and footers, to combine into new pages.",
  inner: "the product screens behind a landing page, such as an AI chat window, a dashboard, a data table or a settings page. One screen per template, with an interactive preview that needs no backend.",
};

function intro(items: ItemSummary[]) {
  const free = items.filter((item) => isFreeItem(item.id));
  const freeLine = free.length
    ? `Free sample, no sign-up required: ${free.map((item) => `[${itemText(item, "en").title}](${absoluteUrl(`/t/${item.id}`)})`).join(", ")}. Its design prompt, reference source and single-page HTML file are on that page. Opening it does not use a free unlock.`
    : "";
  const exceptions = items.map((item) => {
    const note = licenseLine(item.id);
    return note && `- [${itemText(item, "en").title}](${absoluteUrl(`/t/${item.id}`)}): ${note}`;
  }).filter((l): l is string => Boolean(l));
  return [
    "# Design Vault",
    "",
    `> ${siteConfig.description.en}`,
    "",
    `Design Vault is a free, bilingual (English / 中文) library of front-end website templates. Every template page shows a live preview, a design prompt written so an AI model can rebuild the page from text alone, and reference source code (React + Tailwind CSS by default). Browsing and previews are open to everyone. One sample template is fully open with no sign-up. Signing up free with an email unlocks the prompt and source of 1 other template, and inviting 1 friend unlocks every template. Unlocked templates can be copied piece by piece, or as one package from "Build with AI" to paste into ${toolList("en")}.`,
    ...(freeLine ? ["", freeLine] : []),
    ...(exceptions.length ? ["", "These templates are exceptions to the general terms:", ...exceptions] : []),
    "",
    `Templates come in ${SCOPES.length} scopes:`,
    ...SCOPES.map((s) => `- ${t.scope[s]} (${absoluteUrl(SCOPE_PATH[s])}): ${SCOPE_SUMMARY[s]}`),
    "",
    "Chinese versions of every page are available by adding `?lang=zh` to the URL.",
    "",
    "## Key pages",
    "",
    `- [All templates](${absoluteUrl("/explore")}): featured and latest templates, plus an FAQ`,
    ...SCOPES.map((s) => `- [${t.scope[s]}](${absoluteUrl(SCOPE_PATH[s])})`),
    `- [Terms of use](${absoluteUrl("/terms")}): personal and commercial end products are allowed; resale as templates, template packs or UI kits is not${exceptions.length ? "; template-specific exceptions are listed on that page" : ""}`,
    `- [Full text for LLMs](${absoluteUrl("/llms-full.txt")}): every template with its summary, tags and what it includes`,
    "",
  ];
}

function grouped(items: ItemSummary[], render: (item: ItemSummary) => string[]) {
  const out: string[] = [];
  for (const scope of SCOPES) {
    const inScope = items.filter((i) => i.scope === scope);
    if (!inScope.length) continue;
    out.push(`## ${t.scope[scope]}`, "");
    for (const category of SCOPE_CATEGORIES[scope]) {
      const inCat = inScope.filter((i) => i.category === category);
      if (!inCat.length) continue;
      out.push(`### ${categoryLabel(category, "en")}`, "");
      if (isIndexed(inCat.length)) out.push(`${categoryGuide({ scope, category }, "en").lead} Category page: ${absoluteUrl(categoryPagePath({ scope, category }))}`, "");
      for (const item of inCat) out.push(...render(item));
      out.push("");
    }
  }
  return out;
}

export async function llmsTxt() {
  const items = await listItems();
  return [...intro(items), ...grouped(items, (i) => [line(i)])].join("\n");
}

/** 完整版:每个模板的简介、标签和包含内容。提示词和源码全文不放这里,免费样板也只注明页面上免注册可看 */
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
    const design = traitSummary(s, "en");
    if (design) out.push(`Design: ${design}`);
    const free = isFreeItem(s.id);
    if (item?.prompt) {
      out.push(free ? "Design prompt: on the template page, no sign-up required (free sample)" : "Design prompt: available on the template page after a free sign-up");
    }
    if (item?.source) {
      out.push(
        free
          ? `Reference source: ${langName(item.source.lang)}, on the template page, no sign-up required (free sample)`
          : `Reference source: ${langName(item.source.lang)}, available on the template page after a free sign-up`,
      );
    }
    if (free && item?.file) out.push(`${item.kind === "site" ? "Full-site zip" : "File"} download: on the template page, no sign-up required`);
    if (free && item?.model) out.push("3D model: on the template page, no sign-up required");
    const license = licenseLine(s.id);
    if (license) out.push(license);
    out.push("");
    return out;
  });
  return [...intro(summaries), ...body].join("\n");
}

export function textResponse(body: string) {
  return new Response(body, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      // 不加 stale-while-revalidate:否则模板下架一天后,CDN 还可能先发一次旧列表
      "cache-control": "public, max-age=0, s-maxage=600",
    },
  });
}
