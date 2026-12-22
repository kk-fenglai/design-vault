import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { clearFailures, clientIp, isLocked, recordFailure, startSession } from "@/lib/auth";
import { apiError } from "@/lib/locale";
import { AuthError, verifyCode } from "@/lib/users";

/**
 * 校验验证码并登录(新邮箱即注册):POST { email, code, invite?, marketing?, password?, client? }。password 只对新账号有效,已有账号的密码不变。
 * 返回 { ok, isNew };isNew 为 false 说明这个邮箱已有账号。
 * client 为 "app" 时响应里多给 { token, expiresAt }
 */
export async function POST(req: Request) {
  const ip = clientIp(req);
  if (await isLocked(ip)) return apiError("tooManyAttempts", 429);

  const body = (await req.json().catch(() => ({}))) as { email?: unknown; code?: unknown; invite?: unknown; marketing?: unknown; password?: unknown; client?: unknown };
  const jar = await cookies();
  try {
    const { id, isNew } = await verifyCode(body.email, body.code, ip, {
      invite: typeof body.invite === "string" ? body.invite : undefined,
      inviteFromCookie: jar.get("dv_ref")?.value,
      marketing: body.marketing === true,
      password: body.password,
    });
    await clearFailures(ip);
    const session = await startSession(id);
    jar.delete("dv_ref");
    return NextResponse.json({ ok: true, isNew, ...(body.client === "app" ? session : {}) });
  } catch (err) {
    if (!(err instanceof AuthError)) throw err;
    if (err.key === "wrongCode") await recordFailure(ip);
    return apiError(err.key, err.key === "signupLimit" ? 429 : 400);
  }
}
