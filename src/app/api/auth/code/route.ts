import { NextResponse } from "next/server";
import { clientIp } from "@/lib/auth";
import { apiError, getLocale } from "@/lib/locale";
import { AuthError, requestCode } from "@/lib/users";

const LIMITS = new Set<string>(["codeCooldown", "tooManyCodes", "signupLimitEarly"]);

/**
 * 发送登录验证码:POST { email, mode?, invite?, haveCode? }。
 * mode 为 "signup" 时先检查注册名额和手填的邀请码;再带 haveCode: true 就只检查、不发码
 */
export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as { email?: unknown; mode?: unknown; invite?: unknown; haveCode?: unknown };
  const signup =
    body.mode === "signup" ? { invite: typeof body.invite === "string" ? body.invite : undefined, haveCode: body.haveCode === true } : undefined;
  try {
    await requestCode(body.email, clientIp(req), await getLocale(), signup);
  } catch (err) {
    if (err instanceof AuthError) return apiError(err.key, LIMITS.has(err.key) ? 429 : 400);
    throw err;
  }
  return NextResponse.json({ ok: true });
}
