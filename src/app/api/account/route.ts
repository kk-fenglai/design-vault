import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth";
import { apiError } from "@/lib/locale";
import { AuthError, setMarketing, setPassword } from "@/lib/users";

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
