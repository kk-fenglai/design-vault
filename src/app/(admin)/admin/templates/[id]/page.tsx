import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TemplateEditor } from "@/components/admin/template-editor";
import { itemText } from "@/lib/i18n";
import { getLocale, getMessages } from "@/lib/locale";
import { getItem } from "@/lib/store";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [item, m, locale] = await Promise.all([getItem((await params).id), getMessages(), getLocale()]);
  return { title: item ? m.admin.editor.metaTitle(itemText(item, locale).title) : m.admin.editor.metaFallback };
}

export default async function EditTemplatePage({ params }: Props) {
  const item = await getItem((await params).id);
  if (!item) notFound();
  const t = (await getMessages()).admin.editor;
  return (
    <>
      <Link href="/admin/templates" className="mb-4 inline-flex items-center gap-1 text-sm text-white/60 hover:text-white">
        <ArrowLeft className="size-4" /> {t.back}
      </Link>
      <TemplateEditor item={item} />
    </>
  );
}
