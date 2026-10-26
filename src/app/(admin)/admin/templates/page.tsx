import { Plus } from "lucide-react";
import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth";
import Link from "next/link";
import { TemplatesTable } from "@/components/admin/templates-table";
import { PageHeader } from "@/components/admin/ui";
import { getMessages } from "@/lib/locale";
import { listItems } from "@/lib/store";
import { summarize } from "@/lib/types";

export async function generateMetadata(): Promise<Metadata> {
  await requireAdmin();
  return { title: (await getMessages()).admin.nav.templates };
}

export default async function TemplatesPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  await requireAdmin();
  const { status } = await searchParams;
  const items = (await listItems({ includeDrafts: true })).map(summarize);
  const t = (await getMessages()).admin;
  return (
    <>
      <PageHeader
        title={t.nav.templates}
        description={t.table.body}
        actions={
          <Link href="/admin/upload" className="apple-glass flex h-10 items-center gap-1.5 rounded-full px-5 text-sm font-medium">
            <Plus className="size-4" /> {t.nav.upload}
          </Link>
        }
      />
      <TemplatesTable items={items} initialStatus={status === "draft" || status === "published" ? status : undefined} />
    </>
  );
}
