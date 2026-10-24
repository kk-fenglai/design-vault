import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { deleteItems, updateItems } from "@/lib/store";
import type { ItemSummary } from "@/lib/types";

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
  if (!(await isAdmin())) return NextResponse.json({ error: "请先登录" }, { status: 401 });
  const { ids, action } = (await req.json().catch(() => ({}))) as { ids?: unknown; action?: unknown };
  if (!Array.isArray(ids) || !ids.every((i) => typeof i === "string") || ids.length === 0) {
    return NextResponse.json({ error: "请选择模板" }, { status: 400 });
  }

  if (action === "delete") return NextResponse.json({ count: await deleteItems(ids) });
  const patch = typeof action === "string" ? ACTIONS[action] : undefined;
  if (!patch) return NextResponse.json({ error: "未知操作" }, { status: 400 });
  return NextResponse.json({ count: await updateItems(ids, patch) });
}
