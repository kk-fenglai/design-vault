import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TemplateEditor } from "@/components/admin/template-editor";
import { getItem } from "@/lib/store";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = await getItem((await params).id);
  return { title: item ? `编辑 · ${item.title}` : "编辑模板" };
}

export default async function EditTemplatePage({ params }: Props) {
  const item = await getItem((await params).id);
  if (!item) notFound();
  return (
    <>
      <Link href="/admin/templates" className="mb-4 inline-flex items-center gap-1 text-sm text-white/60 hover:text-white">
        <ArrowLeft className="size-4" /> 返回模板管理
      </Link>
      <TemplateEditor item={item} />
    </>
  );
}
