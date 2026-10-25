import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { TemplateDetail } from "@/components/template-detail";
import { isAdmin } from "@/lib/auth";
import { categoryLabel, itemText, messages } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { getItem } from "@/lib/store";
import { coverImage, pageMeta, templateLd } from "@/lib/seo";

type Props = { params: Promise<{ id: string }> };

/** 草稿只有站长能看,访客一律 404 */
async function visibleItem(id: string) {
  const item = await getItem(id);
  if (!item || (item.status === "draft" && !(await isAdmin()))) return null;
  return item;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = await visibleItem((await params).id);
  if (!item) return {};
  const locale = await getLocale();
  const t = messages[locale];
  const text = itemText(item, locale);
  const description = text.description || t.detail.metaFallback(t.scope[item.scope], categoryLabel(item.category, locale));
  const meta = await pageMeta({ title: text.title, description, path: `/t/${item.id}`, image: coverImage(item), locale, type: "article" });
  return {
    ...meta,
    keywords: text.tags.length ? text.tags : undefined,
    robots: item.status === "draft" ? { index: false } : undefined,
  };
}

export default async function TemplatePage({ params }: Props) {
  const item = await visibleItem((await params).id);
  if (!item) notFound();
  const locale = await getLocale();
  return (
    <>
      {item.status === "published" && <JsonLd data={templateLd(item, locale)} />}
      <TemplateDetail item={item} />
    </>
  );
}
