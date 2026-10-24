import { randomUUID } from "node:crypto";
import { promises as fs } from "node:fs";
import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { MAX_UPLOAD_BYTES, parseLang, parseTags, text, upload } from "@/lib/form";
import { addItem, itemDir, listItems, saveUploads } from "@/lib/store";
import { normalizeCategory, summarize, type VaultItem } from "@/lib/types";

export async function GET() {
  return NextResponse.json((await listItems()).map(summarize));
}

/**
 * 新建模板(仅站长),multipart 表单:
 * title、scope、category、tags、description、status(published|draft)、prompt、sourceCode、sourceLang、
 * file(html/zip/图片/视频)或 htmlCode(粘贴的 HTML)、cover、model(可下载的 3D 模型)。
 * 预览、提示词、源码至少提供一个。
 */
export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "请先登录" }, { status: 401 });

  const form = await req.formData();
  const title = text(form, "title");
  if (!title) return NextResponse.json({ error: "请填写标题" }, { status: 400 });

  const file = upload(form, "file");
  const cover = upload(form, "cover");
  const model = upload(form, "model");
  const htmlCode = text(form, "htmlCode");
  const prompt = text(form, "prompt");
  const code = text(form, "sourceCode");
  if (!file && !htmlCode && !prompt && !code) {
    return NextResponse.json({ error: "请提供预览(文件或 HTML 代码),或填写提示词/源码" }, { status: 400 });
  }
  if ((file?.size ?? 0) + (cover?.size ?? 0) + (model?.size ?? 0) + htmlCode.length > MAX_UPLOAD_BYTES) {
    return NextResponse.json({ error: "上传内容合计不能超过 100MB" }, { status: 413 });
  }

  const scope = text(form, "scope") === "section" ? "section" : "site";
  const item: VaultItem = {
    id: randomUUID().replace(/-/g, "").slice(0, 12),
    title,
    description: text(form, "description"),
    scope,
    category: normalizeCategory(scope, text(form, "category")),
    tags: parseTags(text(form, "tags")),
    kind: "snippet",
    prompt: prompt || undefined,
    source: code ? { code, lang: parseLang(text(form, "sourceLang")) } : undefined,
    status: text(form, "status") === "draft" ? "draft" : "published",
    featured: false,
    views: 0,
    createdAt: new Date().toISOString(),
  };

  try {
    await saveUploads(item, { file, htmlCode, cover, model });
    await addItem(item);
    return NextResponse.json(item, { status: 201 });
  } catch (err) {
    await fs.rm(itemDir(item.id), { recursive: true, force: true });
    const message = err instanceof Error ? err.message : "上传失败";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
