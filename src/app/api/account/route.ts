import { NextResponse } from "next/server";
import { currentUser, endSession } from "@/lib/auth";
import { apiError } from "@/lib/locale";
import { AuthError, deleteUser, inviteCount, memberSince, setMarketing, setPassword } from "@/lib/users";

/** 当前账号(iOS App「我的」页用):未登录 401;按用户返回,不让任何缓存保存 */
export async function GET() {
  const user = await currentUser();
  if (!user) return apiError("loginRequired", 401);
  const [invited, createdAt] = await Promise.all([inviteCount(user.id), memberSince(user.id)]);
  return NextResponse.json(
    {
      email: user.email,
      inviteCode: user.inviteCode,
      invited,
      unlockedAll: user.unlockedAll,
      freeItemId: user.freeItemId,
      marketing: user.marketingOptIn,
      hasPassword: user.hasPassword,
      isAdmin: user.isAdmin,
      createdAt,
    },
    { headers: { "cache-control": "private, no-store" } },
  );
}

/** 修改账号设置:PATCH { marketing: boolean } 或 { password: string };站长的密码在环境变量里,不能在这里改 */
export async function PATCH(req: Request) {
  const user = await currentUser();
  if (!user) return apiError("loginRequired", 401);
  const { marketing, password } = (await req.json().catch(() => ({}))) as { marketing?: unknown; password?: unknown };
  if (typeof marketing === "boolean") {
    await setMarketing(user.id, marketing);
  } else if (password !== undefined && !user.isAdmin) {
    try {
      await setPassword(user.id, password);
    } catch (err) {
      if (err instanceof AuthError) return apiError(err.key, 400);
      throw err;
    }
  } else {
    return apiError("unknownAction", 400);
  }
  return NextResponse.json({ ok: true });
}

/** 删除自己的账号(网页和 iOS App 都用,App 审核要求能在应用内删号);站长账号不能删,成功后清掉会话 cookie */
export async function DELETE() {
  const user = await currentUser();
  if (!user) return apiError("loginRequired", 401);
  if (user.isAdmin) return apiError("adminCannotDelete", 403);
  await deleteUser(user.id);
  await endSession();
  return NextResponse.json({ ok: true });
}
