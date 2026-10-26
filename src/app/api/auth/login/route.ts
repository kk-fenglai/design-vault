import { NextResponse } from "next/server";
import { clearFailures, clientIp, isLocked, recordFailure, startSession } from "@/lib/auth";
import { apiError } from "@/lib/locale";
import { passwordLogin } from "@/lib/users";

/** 邮箱 + 密码登录(站长也走这里):POST { email, password };失败和验证码共用同 IP 5 次锁 15 分钟 */
export async function POST(req: Request) {
  const ip = clientIp(req);
  if (await isLocked(ip)) return apiError("tooManyAttempts", 429);

  const { email, password } = (await req.json().catch(() => ({}))) as { email?: unknown; password?: unknown };
  const user = await passwordLogin(email, password, ip);
  if (!user) {
    await recordFailure(ip);
    return apiError("wrongPassword", 401);
  }

  await clearFailures(ip);
  await startSession(user.id);
  return NextResponse.json({ ok: true, isAdmin: user.isAdmin });
}
