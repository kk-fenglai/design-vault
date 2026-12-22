import { after, NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { announcePublished } from "@/lib/discord";
import { notifyPublished } from "@/lib/push";
import { apiError, errorText } from "@/lib/locale";
import { deleteItems, listItems, updateItems } from "@/lib/store";
import { hasBilingualText, type ItemSummary } from "@/lib/types";

const ACTIONS: Record<string, (item: ItemSummary) => void> = {
  publish: (it) => {
    it.status = "published";
  },
  draft: (it) => {
    it.status = "draft";
  },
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
  // 这次真正从草稿变成已发布的模板,发布后通知 Discord 和 App
  let newlyPublished: ItemSummary[] = [];
  if (action === "publish") {
    const items = await listItems({ includeDrafts: true });
    newlyPublished = items.filter((i) => ids.includes(i.id) && i.status !== "published");
    if (newlyPublished.some((i) => !hasBilingualText(i))) return apiError("bilingualRequired", 400);
  }
  const patch = typeof action === "string" ? ACTIONS[action] : undefined;
  if (!patch) return apiError("unknownAction", 400);
  const count = await updateItems(ids, patch);
  if (newlyPublished.length) after(() => Promise.all([announcePublished(newlyPublished), notifyPublished(newlyPublished)]));
  return NextResponse.json({ count });
}
