import { Plus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { TemplatesTable } from "@/components/admin/templates-table";
import { PageHeader } from "@/components/admin/ui";
import { listItems } from "@/lib/store";
import { summarize } from "@/lib/types";

export const metadata: Metadata = { title: "模板管理" };

export default async function TemplatesPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const items = (await listItems({ includeDrafts: true })).map(summarize);
  return (
    <>
      <PageHeader
        title="模板管理"
        description="搜索、筛选、批量发布或删除。点标题进入编辑页。"
        actions={
          <Link href="/admin/upload" className="apple-glass flex h-10 items-center gap-1.5 rounded-full px-5 text-sm font-medium">
            <Plus className="size-4" /> 上传网站
          </Link>
        }
      />
      <TemplatesTable items={items} initialStatus={status === "draft" || status === "published" ? status : undefined} />
    </>
  );
}
