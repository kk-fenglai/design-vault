import { after, NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { announcePublished } from "@/lib/discord";
import { setStatus } from "@/lib/publish";
import { notifyPublished } from "@/lib/push";
import { apiError, errorText } from "@/lib/locale";
import { deleteItems, listItems, updateItems } from "@/lib/store";
import { hasBilingualText, type ItemSummary } from "@/lib/types";

/** 返回 true 表示这个模板是第一次发布 */
const ACTIONS: Record<string, (item: ItemSummary) => boolean | void> = {
  publish: (it) => setStatus(it, "published"),
  draft: (it) => setStatus(it, "draft"),
  feature: (it) => {
    it.featured = true;
  },
  unfeature: (it) => {
    it.featured = false;
  },
};

/** 批量操作(仅站长):{ ids: string[], action: "delete" | "publish" | "draft" | "feature" | "unfeature" } */
export async function POST(req: Request) {
  if (!(await isAdmin())) return apiError("loginRequired", 401);
  const { ids, action } = (await req.json().catch(() => ({}))) as { ids?: unknown; action?: unknown };
  if (!Array.isArray(ids) || !ids.every((i) => typeof i === "string") || ids.length === 0) {
    return apiError("selectItems", 400);
  }

  // 部分失败时 failed 是没删完的 id,error 是给站长看的说明
  if (action === "delete") {
    const { removed, failed } = await deleteItems(ids);
    const error = failed.length ? await errorText("deleteIncomplete", String(failed.length)) : undefined;
    return NextResponse.json({ count: removed.length, failed, error });
  }
  if (action === "publish") {
    const items = await listItems({ includeDrafts: true });
    if (items.some((i) => ids.includes(i.id) && i.status !== "published" && !hasBilingualText(i))) return apiError("bilingualRequired", 400);
  }
  const patch = typeof action === "string" ? ACTIONS[action] : undefined;
  if (!patch) return apiError("unknownAction", 400);
  const firstPublished: ItemSummary[] = [];
  const count = await updateItems(ids, (it) => {
    if (patch(it)) firstPublished.push(it);
  });
  if (firstPublished.length) after(() => Promise.all([announcePublished(firstPublished), notifyPublished(firstPublished)]));
  return NextResponse.json({ count });
}
