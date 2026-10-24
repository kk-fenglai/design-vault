import type { Metadata } from "next";
import { UploadWizard } from "@/components/admin/upload-wizard";
import { PageHeader } from "@/components/admin/ui";

export const metadata: Metadata = { title: "上传网站" };

export default function UploadPage() {
  return (
    <>
      <PageHeader
        title="上传网站"
        description="三步完成:选来源、填信息、补提示词与源码。整站包和文件夹上传后才能预览,可以先存为草稿检查效果。"
      />
      <UploadWizard />
    </>
  );
}
