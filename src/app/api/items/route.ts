import { randomUUID } from "node:crypto";
import { after, NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { deletePrefix, itemPrefix } from "@/lib/blob";
import { announcePublished } from "@/lib/discord";
import { parseLang, parseTags } from "@/lib/form";
import { notifyIndexNow } from "@/lib/indexnow";
import { addedAt, setStatus } from "@/lib/publish";
import { notifyPublished } from "@/lib/push";
import { apiError, uploadError } from "@/lib/locale";
import { addItem, applyUploads, getItem, listItems } from "@/lib/store";
import { hasBilingualText, normalizeCategory, parseScope, summarize, type VaultItem } from "@/lib/types";
import type { UploadPlan } from "@/lib/upload-plan";

/**
 * 公开列表,只有 iOS App 在用(网站服务端直接 listItems())。
 * App 自己按 createdAt 排「最新」,所以这里的 createdAt 给的是发布时间。
 * 旧版 App 不认识内页类型,所以默认不返回内页;新版带 ?scopes=inner(逗号分隔)才返回
 */
export async function GET(req: Request) {
  const optIn = new Set((new URL(req.url).searchParams.get("scopes") ?? "").split(",").map(parseScope));
  const items = (await listItems()).filter((i) => i.scope !== "inner" || optIn.has("inner"));
  return NextResponse.json(items.map((i) => ({ ...summarize(i), createdAt: addedAt(i) })));
}

/** 取文本字段;textarea 的换行可能是 CRLF,统一成 LF */
function text(body: Record<string, unknown>, key: string) {
  const value = body[key];
  return typeof value === "string" ? value.replace(/\r\n/g, "\n").trim() : "";
}

/**
 * 新建模板(仅站长),JSON:
 * title、titleZh、scope、category、tags、tagsZh、description、descriptionZh、status(published|draft)、batch、
 * prompt、sourceCode、sourceLang、htmlCode(粘贴的 HTML),以及直传后的 itemId + plan(见 /api/uploads)。
 * 预览、提示词、源码至少提供一个。
 */
export async function POST(req: Request) {
  if (!(await isAdmin())) return apiError("loginRequired", 401);

  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const titleZh = text(body, "titleZh");
  const title = text(body, "title");
  const tagsZh = parseTags(text(body, "tagsZh"));
  if (!title) return apiError("titleRequired", 400);
  // 批量导入只建草稿,中英文到编辑页补;其余上传标题、简介、标签的中英两版都必填
  const batch = body.batch === true;
  const bilingual = { title, titleZh, description: text(body, "description"), descriptionZh: text(body, "descriptionZh"), tags: parseTags(text(body, "tags")), tagsZh };
  if (!batch && !hasBilingualText(bilingual)) return apiError("bilingualRequired", 400);

  const plan = body.plan && typeof body.plan === "object" ? (body.plan as UploadPlan) : undefined;
  const itemId = typeof body.itemId === "string" && /^[a-zA-Z0-9_-]+$/.test(body.itemId) ? body.itemId : undefined;
  if (plan && !itemId) return apiError("uploadFailed", 400);
  const htmlCode = text(body, "htmlCode");
  const prompt = text(body, "prompt");
  const code = text(body, "sourceCode");
  if (!plan?.kind && !htmlCode && !prompt && !code) {
    return apiError("previewRequired", 400);
  }

  const id = itemId ?? randomUUID().replace(/-/g, "").slice(0, 12);
  const scope = parseScope(text(body, "scope")) ?? "site";
  const now = new Date();
  const item: VaultItem = {
    id,
    title,
    description: text(body, "description"),
    titleZh: titleZh || undefined,
    descriptionZh: text(body, "descriptionZh") || undefined,
    tagsZh: tagsZh.length ? tagsZh : undefined,
    scope,
    category: normalizeCategory(scope, text(body, "category")),
    tags: parseTags(text(body, "tags")),
    kind: "snippet",
    prompt: prompt || undefined,
    source: code ? { code, lang: parseLang(text(body, "sourceLang")) } : undefined,
    status: "draft",
    featured: false,
    views: 0,
    createdAt: now.toISOString(),
  };
  const firstPublish = !batch && text(body, "status") !== "draft" && setStatus(item, "published", now);

  // 同 id 已存在(重复提交):不处理文件,也不清理,那些文件属于已有的模板
  if (await getItem(id)) return apiError("uploadFailed", 400);
  let inserted = false;
  try {
    await applyUploads(item, plan, { htmlCode });
    inserted = await addItem(item);
    if (!inserted) return apiError("uploadFailed", 400);
    if (firstPublish) after(() => Promise.all([announcePublished([item]), notifyPublished([item]), notifyIndexNow([item.id])]));
    return NextResponse.json(item, { status: 201 });
  } catch (err) {
    // 只有没建成时才清理这次上传的文件
    if (!inserted) await deletePrefix(itemPrefix(item.id)).catch(() => {});
    return uploadError(err, "uploadFailed");
  }
}
