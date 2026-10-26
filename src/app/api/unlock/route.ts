import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth";
import { apiError } from "@/lib/locale";
import { getItem } from "@/lib/store";
import { AuthError, spendFreeUnlock } from "@/lib/users";

/** 用免费次数永久解锁一个模板:POST { itemId } */
export async function POST(req: Request) {
  const user = await currentUser();
  if (!user) return apiError("loginRequired", 401);
  const { itemId } = (await req.json().catch(() => ({}))) as { itemId?: unknown };
  const item = typeof itemId === "string" ? await getItem(itemId) : null;
  if (!item || item.status !== "published") return apiError("notFound", 404);
  if (user.unlockedAll || user.freeItemId === item.id) return NextResponse.json({ ok: true });
  try {
    await spendFreeUnlock(user.id, item.id);
  } catch (err) {
    if (err instanceof AuthError) return apiError(err.key, 409);
    throw err;
  }
  return NextResponse.json({ ok: true });
}
