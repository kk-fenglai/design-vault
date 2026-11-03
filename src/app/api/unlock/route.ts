import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth";
import { apiError } from "@/lib/locale";
import { isFreeItem } from "@/lib/site-config";
import { getItem } from "@/lib/store";
import { AuthError, spendFreeUnlock } from "@/lib/users";

/** 用免费次数永久解锁一个模板:POST { itemId }。免费样板直接成功,不登录、不写 free_item_id */
export async function POST(req: Request) {
  const { itemId } = (await req.json().catch(() => ({}))) as { itemId?: unknown };
  const item = typeof itemId === "string" ? await getItem(itemId) : null;
  if (!item || item.status !== "published") return apiError("notFound", 404);
  // 样板对匿名也幂等成功,必须放在登录检查之前,且绝不能 spendFreeUnlock
  if (isFreeItem(item.id)) return NextResponse.json({ ok: true });
  const user = await currentUser();
  if (!user) return apiError("loginRequired", 401);
  if (user.unlockedAll || user.freeItemId === item.id) return NextResponse.json({ ok: true });
  try {
    await spendFreeUnlock(user.id, item.id);
  } catch (err) {
    if (err instanceof AuthError) return apiError(err.key, 409);
    throw err;
  }
  return NextResponse.json({ ok: true });
}
