import { after, NextResponse } from "next/server";
import { canAccess, currentUser, isAdmin } from "@/lib/auth";
import { announcePublished } from "@/lib/discord";
import { isVisible, itemForViewer } from "@/lib/item-access";
import { notifyIndexNow, pageChanged } from "@/lib/indexnow";
import { addedAt, setStatus } from "@/lib/publish";
import { notifyPublished } from "@/lib/push";
import { apiError } from "@/lib/locale";
import { deleteItems, getItem, publishedIds, updateItem } from "@/lib/store";
import { parseLang } from "@/lib/form";
import { hasBilingualText, normalizeCategory, parseScope } from "@/lib/types";

type Ctx = { params: Promise<{ id: string }> };

/**
 * 模板详情(公开,iOS App 用):草稿对非站长 404;没解锁时不含提示词和源码,带 locked: true。
 * createdAt 给的是发布时间,和列表接口一致。
 * 认 cookie 和 Authorization: Bearer 两种登录;按用户返回不同内容,所以不让共享缓存
 */
export async function GET(_req: Request, { params }: Ctx) {
  const { id } = await params;
  const [item, user] = await Promise.all([getItem(id), currentUser()]);
  if (!item || !isVisible(item, Boolean(user?.isAdmin))) return apiError("notFound", 404);
  return NextResponse.json({ ...itemForViewer(item, canAccess(user, id)), createdAt: addedAt(item) }, { headers: { "cache-control": "private, no-store" } });
}

/** 编辑元数据(仅站长):{ featured?, status?, title?, description?, scope?, category?, tags?, prompt?, source? } */
export async function PATCH(req: Request, { params }: Ctx) {
  if (!(await isAdmin())) return apiError("loginRequired", 401);
  const { id } = await params;
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;

  // 改标题 / 简介 / 标签时中英两版都必填;发布时条目必须两版齐全
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const list = (v: unknown) => (Array.isArray(v) ? v.filter((t): t is string => typeof t === "string" && t.trim() !== "") : []);
  const touchesText = ["title", "titleZh", "description", "descriptionZh", "tags", "tagsZh"].some((k) => k in body);
  if (touchesText) {
    const next = { title: str(body.title), titleZh: str(body.titleZh), description: str(body.description), descriptionZh: str(body.descriptionZh), tags: list(body.tags), tagsZh: list(body.tagsZh) };
    if (!hasBilingualText(next)) return apiError("bilingualRequired", 400);
  } else if (body.status === "published") {
    const current = await getItem(id);
    if (!current) return apiError("notFound", 404);
    if (current.status !== "published" && !hasBilingualText(current)) return apiError("bilingualRequired", 400);
  }

  let firstPublish = false;
  let changed = false;
  const item = await updateItem(id, (it) => {
    const before = { ...it };
    if (typeof body.featured === "boolean") it.featured = body.featured;
    if (body.status === "published" || body.status === "draft") firstPublish = setStatus(it, body.status);
    if (typeof body.title === "string" && body.title.trim()) it.title = body.title.trim();
    if (typeof body.description === "string") it.description = body.description.trim();
    if (typeof body.titleZh === "string") it.titleZh = body.titleZh.trim() || undefined;
    if (typeof body.descriptionZh === "string") it.descriptionZh = body.descriptionZh.trim() || undefined;
    if (Array.isArray(body.tagsZh)) {
      const zh = body.tagsZh.filter((t): t is string => typeof t === "string" && t.trim() !== "");
      it.tagsZh = zh.length ? zh : undefined;
    }
    const scope = parseScope(body.scope);
    if (scope) it.scope = scope;
    if (typeof body.category === "string" || body.scope) {
      it.category = normalizeCategory(it.scope, typeof body.category === "string" ? body.category : it.category);
    }
    if (Array.isArray(body.tags)) {
      it.tags = body.tags.filter((t): t is string => typeof t === "string" && t.trim() !== "");
    }
    if (typeof body.prompt === "string") it.prompt = body.prompt.replace(/\r\n/g, "\n").trim() || undefined;
    if (body.source === null) it.source = undefined;
    if (body.source && typeof body.source === "object") {
      const { code, lang } = body.source as { code?: unknown; lang?: unknown };
      if (typeof code === "string" && code.trim()) {
        it.source = {
          code: code.replace(/\r\n/g, "\n").trim(),
          lang: parseLang(lang),
        };
      } else {
        it.source = undefined;
      }
    }
    changed = pageChanged(before, it);
  });

  if (!item) return apiError("notFound", 404);
  // 只在第一次发布时通知 Discord 和 App
  if (firstPublish) after(() => Promise.all([announcePublished([item]), notifyPublished([item])]));
  if (changed) after(() => notifyIndexNow([id]));
  return NextResponse.json(item);
}

export async function DELETE(_req: Request, { params }: Ctx) {
  if (!(await isAdmin())) return apiError("loginRequired", 401);
  const { id } = await params;
  const wasPublic = (await publishedIds([id])).has(id);
  const { removed, failed } = await deleteItems([id]);
  // 没删完的也已转成草稿,访客同样打不开了
  if (wasPublic) after(() => notifyIndexNow([id]));
  if (failed.length) return apiError("deleteIncomplete", 500, "1");
  if (!removed.length) return apiError("notFound", 404);
  return new NextResponse(null, { status: 204 });
}
