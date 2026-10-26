import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TemplateDetail } from "@/components/template-detail";
import { canAccess, currentUser, isAdmin } from "@/lib/auth";
import { categoryLabel, itemText, messages } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { getItem } from "@/lib/store";
import { fileUrl } from "@/lib/types";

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
  const image = item.cover && item.coverType === "image" ? fileUrl(item.id, item.cover) : undefined;
  return {
    title: text.title,
    description,
    robots: item.status === "draft" ? { index: false } : undefined,
    openGraph: { title: text.title, description, images: image ? [image] : undefined },
  };
}

export default async function TemplatePage({ params }: Props) {
  const item = await visibleItem((await params).id);
  if (!item) notFound();
  const user = await currentUser();
  if (canAccess(user, item.id)) return <TemplateDetail item={item} freeUnlocked={!user!.unlockedAll} />;

  // 没解锁:提示词和源码不发给浏览器,只告诉前端有哪些内容
  const { prompt, source, ...rest } = item;
  return (
    <TemplateDetail
      item={rest}
      lock={{
        hasPrompt: Boolean(prompt),
        hasSource: Boolean(source),
        loggedIn: Boolean(user),
        freeItemId: user?.freeItemId ?? null,
        inviteCode: user?.inviteCode ?? null,
      }}
    />
  );
}
