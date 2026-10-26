import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth";
import { UploadWizard } from "@/components/admin/upload-wizard";
import { PageHeader } from "@/components/admin/ui";
import { getMessages } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  await requireAdmin();
  return { title: (await getMessages()).admin.nav.upload };
}

export default async function UploadPage() {
  await requireAdmin();
  const t = (await getMessages()).admin;
  return (
    <>
      <PageHeader title={t.nav.upload} description={t.upload.body} />
      <UploadWizard />
    </>
  );
}
