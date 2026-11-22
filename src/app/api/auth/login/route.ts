import { NextResponse } from "next/server";
import { clearFailures, clientIp, isLocked, recordFailure, startSession } from "@/lib/auth";
import { apiError } from "@/lib/locale";
import { passwordLogin } from "@/lib/users";

/**
 * 邮箱 + 密码登录(站长也走这里):POST { email, password, client? };失败和验证码共用同 IP 5 次锁 15 分钟。
 * client 为 "app" 时(iOS App)响应里多给 { token, expiresAt },App 之后用 Authorization: Bearer 带上
 */
export async function POST(req: Request) {
  const ip = clientIp(req);
  if (await isLocked(ip)) return apiError("tooManyAttempts", 429);

  const { email, password, client } = (await req.json().catch(() => ({}))) as { email?: unknown; password?: unknown; client?: unknown };
  const user = await passwordLogin(email, password, ip);
  if (!user) {
    await recordFailure(ip);
    return apiError("wrongPassword", 401);
  }

  await clearFailures(ip);
  const session = await startSession(user.id);
  return NextResponse.json({ ok: true, isAdmin: user.isAdmin, ...(client === "app" ? session : {}) });
}
