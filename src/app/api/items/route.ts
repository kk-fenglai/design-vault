import { randomUUID } from "node:crypto";
import { promises as fs } from "node:fs";
import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { MAX_UPLOAD_BYTES, parseLang, parseTags, text, upload } from "@/lib/form";
import { apiError, uploadError } from "@/lib/locale";
import { addItem, itemDir, listItems, saveUploads } from "@/lib/store";
import { hasBilingualText, normalizeCategory, summarize, type VaultItem } from "@/lib/types";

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
  if (!(await isAdmin())) return apiError("loginRequired", 401);

  const form = await req.formData();
  const titleZh = text(form, "titleZh");
  const title = text(form, "title");
  const tagsZh = parseTags(text(form, "tagsZh"));
  if (!title) return apiError("titleRequired", 400);
  // 批量导入只建草稿,中英文到编辑页补;其余上传标题、简介、标签的中英两版都必填
  const batch = text(form, "batch") === "1";
  const bilingual = { title, titleZh, description: text(form, "description"), descriptionZh: text(form, "descriptionZh"), tags: parseTags(text(form, "tags")), tagsZh };
  if (!batch && !hasBilingualText(bilingual)) return apiError("bilingualRequired", 400);

  const file = upload(form, "file");
  const cover = upload(form, "cover");
  const model = upload(form, "model");
  const htmlCode = text(form, "htmlCode");
  const prompt = text(form, "prompt");
  const code = text(form, "sourceCode");
  if (!file && !htmlCode && !prompt && !code) {
    return apiError("previewRequired", 400);
  }
  if ((file?.size ?? 0) + (cover?.size ?? 0) + (model?.size ?? 0) + htmlCode.length > MAX_UPLOAD_BYTES) {
    return apiError("tooLarge", 413);
  }

  const scope = text(form, "scope") === "section" ? "section" : "site";
  const item: VaultItem = {
    id: randomUUID().replace(/-/g, "").slice(0, 12),
    title,
    description: text(form, "description"),
    titleZh: titleZh || undefined,
    descriptionZh: text(form, "descriptionZh") || undefined,
    tagsZh: tagsZh.length ? tagsZh : undefined,
    scope,
    category: normalizeCategory(scope, text(form, "category")),
    tags: parseTags(text(form, "tags")),
    kind: "snippet",
    prompt: prompt || undefined,
    source: code ? { code, lang: parseLang(text(form, "sourceLang")) } : undefined,
    status: batch || text(form, "status") === "draft" ? "draft" : "published",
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
    return uploadError(err, "uploadFailed");
  }
}
