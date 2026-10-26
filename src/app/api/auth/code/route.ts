import { NextResponse } from "next/server";
import { clientIp } from "@/lib/auth";
import { apiError, getLocale } from "@/lib/locale";
import { AuthError, requestCode } from "@/lib/users";

/** 发送登录验证码:POST { email } */
export async function POST(req: Request) {
  const { email } = (await req.json().catch(() => ({}))) as { email?: unknown };
  try {
    await requestCode(email, clientIp(req), await getLocale());
  } catch (err) {
    if (err instanceof AuthError) return apiError(err.key, err.key === "codeCooldown" || err.key === "tooManyCodes" ? 429 : 400);
    throw err;
  }
  return NextResponse.json({ ok: true });
}
