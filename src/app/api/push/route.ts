import { NextResponse } from "next/server";
import { clientIp, currentUser } from "@/lib/auth";
import { sql } from "@/lib/db";
import { apiError } from "@/lib/locale";
import { isExpoPushToken } from "@/lib/push";

/** 同一 IP 每小时最多登记这么多个新令牌;已登记的令牌重复提交(换语言、登录退出)不算 */
const NEW_TOKENS_PER_IP_HOUR = 20;

/**
 * iOS App 登记推送令牌(公开):POST { token, locale }。重复提交只更新语言和账号:
 * 带 Bearer 登录时记下 user_id,没登录时清空,所以 App 在登录、退出、换语言后各提交一次
 */
export async function POST(req: Request) {
  const { token, locale } = (await req.json().catch(() => ({}))) as { token?: unknown; locale?: unknown };
  if (!isExpoPushToken(token)) return apiError("invalidPushToken", 400);
  const lang = locale === "zh" ? "zh" : "en";
  const ip = clientIp(req);
  const user = await currentUser();

  const [known] = await sql`select 1 from push_tokens where token = ${token}`;
  if (!known) {
    const [{ count }] = await sql<{ count: number }[]>`select count(*)::int as count from push_tokens
      where ip = ${ip} and created_at > now() - interval '1 hour'`;
    if (count >= NEW_TOKENS_PER_IP_HOUR) return apiError("tooManyPushTokens", 429);
  }
  await sql`insert into push_tokens (token, user_id, locale, ip) values (${token}, ${user?.id ?? null}, ${lang}, ${ip})
    on conflict (token) do update set user_id = excluded.user_id, locale = excluded.locale, last_seen_at = now()`;
  return NextResponse.json({ ok: true });
}

/** 关闭新模板通知:DELETE { token } */
export async function DELETE(req: Request) {
  const { token } = (await req.json().catch(() => ({}))) as { token?: unknown };
  if (!isExpoPushToken(token)) return apiError("invalidPushToken", 400);
  await sql`delete from push_tokens where token = ${token}`;
  return NextResponse.json({ ok: true });
}
