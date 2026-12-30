// SEO / GEO 公共工具:站点绝对地址、多语言地址、JSON-LD 片段。没有 "use client",只在服务端用。
import type { Metadata } from "next";
import { headers } from "next/headers";
import { categoryPagePath } from "./category-slugs";
import { categoryLabel, itemText, type Locale, messages } from "./i18n";
import { addedAt } from "./publish";
import { isFreeItem, siteConfig } from "./site-config";
import { traitSummary } from "./template-traits";
import { siteUrl } from "./site-url";
import { fileUrl, type ItemSummary, SCOPE_PATH, type VaultItem } from "./types";

export function absoluteUrl(path: string) {
  return new URL(path, `${siteUrl()}/`).toString();
}

/** 中文版地址:同一路径加 ?lang=zh(爬虫没有 cookie,靠这个才能抓到中文内容) */
export function zhPath(path: string) {
  return `${path}${path.includes("?") ? "&" : "?"}lang=zh`;
}

/** 本次请求是否通过 ?lang= 指定了语言(src/proxy.ts 写入的请求头) */
export async function urlLocale(): Promise<Locale | undefined> {
  const v = (await headers()).get("x-lang");
  return v === "zh" || v === "en" ? v : undefined;
}

/** canonical + hreflang:英文是默认版本,中文版是 ?lang=zh */
export async function alternatesFor(path: string) {
  const zh = (await urlLocale()) === "zh";
  return {
    canonical: zh ? zhPath(path) : path,
    languages: { en: path, "zh-CN": zhPath(path), "x-default": path },
    types: { "text/plain": [{ url: "/llms.txt", title: "llms.txt" }] },
  };
}

/** 默认分享图(src/app/og.png/route.tsx 生成) */
export const DEFAULT_OG_IMAGE = "/og.png";

/**
 * 页面元数据:title / description / canonical / hreflang / OG / Twitter 一次给齐。
 * (子页面的 openGraph、alternates 会整块覆盖根布局的,所以每页都要给全)
 */
export async function pageMeta(opts: { title?: string; description: string; path: string; image?: string; locale: Locale; type?: "website" | "article" }): Promise<Metadata> {
  const ogTitle = opts.title ? `${opts.title} · Design Vault` : siteConfig.title[opts.locale];
  const images = [opts.image ?? DEFAULT_OG_IMAGE];
  const alternates = await alternatesFor(opts.path);
  return {
    ...(opts.title ? { title: opts.title } : {}),
    description: opts.description,
    alternates,
    openGraph: {
      type: opts.type ?? "website",
      siteName: "Design Vault",
      title: ogTitle,
      description: opts.description,
      url: alternates.canonical,
      locale: opts.locale === "zh" ? "zh_CN" : "en_US",
      alternateLocale: opts.locale === "zh" ? ["en_US"] : ["zh_CN"],
      images,
    },
    twitter: { card: "summary_large_image", title: ogTitle, description: opts.description, images },
  };
}

export function coverImage(item: Pick<ItemSummary, "id" | "cover" | "coverType">) {
  return item.cover && item.coverType === "image" ? absoluteUrl(fileUrl(item.id, item.cover)) : undefined;
}

const PUBLISHER = () => ({ "@type": "Organization", name: "Design Vault", url: siteUrl() });

export function websiteLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Design Vault",
    alternateName: siteConfig.name,
    url: siteUrl(),
    description: siteConfig.description[locale],
    inLanguage: ["en", "zh-CN"],
    publisher: PUBLISHER(),
  };
}

/** 列表页:CollectionPage + ItemList */
export function collectionLd(opts: { name: string; description: string; path: string; items: ItemSummary[]; locale: Locale }) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: opts.name,
    description: opts.description,
    url: absoluteUrl(opts.path),
    inLanguage: messages[opts.locale].htmlLang,
    isPartOf: { "@type": "WebSite", name: "Design Vault", url: siteUrl() },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: opts.items.length,
      itemListElement: opts.items.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: absoluteUrl(`/t/${item.id}`),
        name: itemText(item, opts.locale).title,
      })),
    },
  };
}

export function breadcrumbLd(steps: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: steps.map(({ name, path }, i) => ({ "@type": "ListItem", position: i + 1, name, item: absoluteUrl(path) })),
  };
}

/** 模板详情:SoftwareSourceCode(提示词 + 源码)+ 面包屑 */
export function templateLd(item: VaultItem, locale: Locale) {
  const t = messages[locale];
  const text = itemText(item, locale);
  const scopeName = t.scope[item.scope];
  const category = categoryLabel(item.category, locale);
  const url = absoluteUrl(`/t/${item.id}`);
  return [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareSourceCode",
      name: text.title,
      description: text.description || t.detail.metaFallback(scopeName, category),
      abstract: traitSummary(item, locale) || undefined,
      url,
      image: coverImage(item),
      genre: `${scopeName} · ${category}`,
      keywords: text.tags.join(", ") || undefined,
      programmingLanguage: item.source ? langName(item.source.lang) : undefined,
      runtimePlatform: "Web browser",
      dateCreated: item.createdAt,
      datePublished: addedAt(item),
      inLanguage: t.htmlLang,
      // 只有免注册样板的源码是公开的;其余模板预览免费,提示词和源码仍要解锁
      isAccessibleForFree: isFreeItem(item.id),
      publisher: PUBLISHER(),
      isPartOf: { "@type": "WebSite", name: "Design Vault", url: siteUrl() },
      interactionStatistic: {
        "@type": "InteractionCounter",
        interactionType: "https://schema.org/ViewAction",
        userInteractionCount: item.views,
      },
    },
    breadcrumbLd([
      { name: "Design Vault", path: "/" },
      { name: scopeName, path: SCOPE_PATH[item.scope] },
      { name: category, path: categoryPagePath(item) },
      { name: text.title, path: `/t/${item.id}` },
    ]),
  ];
}

export function faqLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
}

export function langName(lang: string) {
  return { tsx: "React (TypeScript, Tailwind CSS)", jsx: "React (JavaScript, Tailwind CSS)", vue: "Vue", html: "HTML/CSS" }[lang] ?? lang;
}
