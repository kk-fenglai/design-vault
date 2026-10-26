import { NextResponse } from "next/server";
import { checkAdminLogin, clearFailures, clientIp, isLocked, recordFailure, startSession } from "@/lib/auth";
import { apiError } from "@/lib/locale";
import { adminUserId } from "@/lib/users";

/** 站长密码登录:POST { email, password };失败和验证码共用同 IP 5 次锁 15 分钟 */
export async function POST(req: Request) {
  const ip = clientIp(req);
  if (await isLocked(ip)) return apiError("tooManyAttempts", 429);

  const { email, password } = (await req.json().catch(() => ({}))) as { email?: unknown; password?: unknown };
  if (!checkAdminLogin(email, password)) {
    await recordFailure(ip);
    return apiError("wrongPassword", 401);
  }

  await clearFailures(ip);
  await startSession(await adminUserId(ip));
  return NextResponse.json({ ok: true });
}
