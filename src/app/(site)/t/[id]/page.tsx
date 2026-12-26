import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { DesignTraits, RelatedTemplates } from "@/components/template-design";
import { TemplateDetail } from "@/components/template-detail";
import { canAccess, currentUser, isAdmin } from "@/lib/auth";
import { isPhone } from "@/lib/device";
import { categoryLabel, itemText, messages } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { coverImage, pageMeta, templateLd } from "@/lib/seo";
import { freeItemIds, isFreeItem } from "@/lib/site-config";
import { getItem, itemStatus, listItems, publishedIds } from "@/lib/store";
import { relatedTemplates, traitRows } from "@/lib/template-traits";

type Props = { params: Promise<{ id: string }> };

// 提示词和源码按当前访客下发。布局已经是动态的;这里再声明一次,避免以后改布局时把详情页静态化,公共缓存把解锁内容发给别人
export const dynamic = "force-dynamic";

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
  const [user, locale, requestHeaders, published] = await Promise.all([currentUser(), getLocale(), headers(), listItems({ scope: item.scope })]);
  const initialDevice = isPhone(requestHeaders) ? "mobile" : "desktop";
  // 结构化数据只用标题、简介、源码语言等公开信息,不含提示词和源码
  const ld = item.status === "published" && <JsonLd data={templateLd(item, locale)} />;
  const freeSample = isFreeItem(item.id);
  const design = <DesignTraits rows={traitRows(item, locale)} locale={locale} />;
  const related = <RelatedTemplates items={relatedTemplates(item, published)} locale={locale} />;
  if (canAccess(user, item.id)) {
    return (
      <>
        {ld}
        <TemplateDetail
          item={item}
          freeSample={freeSample}
          initialDevice={initialDevice}
          // 样板不占免费次数,也不要显示「已用免费次数解锁」
          freeUnlocked={Boolean(user && !user.unlockedAll && !freeSample && user.freeItemId === item.id)}
          design={design}
        />
        {related}
      </>
    );
  }

  // 没解锁:提示词和源码不发给浏览器,只告诉前端有哪些内容
  const { prompt, source, ...rest } = item;
  const freeItemId = user?.freeItemId ?? null;
  const [freeItemStatus, samples] = await Promise.all([freeItemId && itemStatus(freeItemId), publishedIds([...freeItemIds])]);
  return (
    <>
      {ld}
      <TemplateDetail
        item={rest}
        lock={{
          hasPrompt: Boolean(prompt),
          hasSource: Boolean(source),
          sourceLang: source?.lang ?? null,
          loggedIn: Boolean(user),
          freeItemId,
          freeItemWithdrawn: freeItemId !== null && freeItemStatus !== "published",
          inviteCode: user?.inviteCode ?? null,
          sampleId: freeItemIds.find((id) => samples.has(id)) ?? null,
        }}
        initialDevice={initialDevice}
        design={design}
      />
      {related}
    </>
  );
}
