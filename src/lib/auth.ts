import { cookies, headers } from "next/headers";
import { notFound } from "next/navigation";
import { cache } from "react";
import { sql } from "./db";
import { signFilesSegment } from "./draft-files";
import { bearerToken, makeToken, safeEqual, signPayload, verifyToken } from "./session-token";
import { isFreeItem } from "./site-config";

export { safeEqual };

// 用户登录:邮箱 + 密码(注册时验证一次邮箱),忘记密码用邮箱验证码;会话为 HMAC 签名的令牌(<userId>.<过期时间>.<签名>),
// 网页放在 cookie 里,iOS App 放在 Authorization: Bearer 里(见 session-token.ts);
// 站长只有一个:ADMIN_EMAIL,密码是环境变量 ADMIN_PASSWORD(不走验证码,发信出问题也进得了后台)
const COOKIE = "dv_session";
const MAX_AGE = 30 * 24 * 60 * 60;
const MAX_FAILS = 5;
const LOCK_MS = 15 * 60 * 1000;

function secret() {
  const value = process.env.SESSION_SECRET;
  if (!value) throw new Error("缺少环境变量 SESSION_SECRET");
  return value;
}

export function sign(payload: string) {
  return signPayload(payload, secret());
}

/**
 * 规范化邮箱,防止用别名重复注册:小写;Gmail 去掉点和 +后缀;其他域名去掉 +后缀。
 * 不合法返回 null
 */
export function normalizeEmail(input: string) {
  const email = input.trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/.test(email)) return null;
  let [local, domain] = email.split("@");
  local = local.split("+")[0];
  if (domain === "gmail.com" || domain === "googlemail.com") {
    local = local.replaceAll(".", "");
    domain = "gmail.com";
  }
  return local ? `${local}@${domain}` : null;
}

/** 站长邮箱(规范化后);没配置时为 null,也就没有站长 */
export function adminEmail() {
  return normalizeEmail(process.env.ADMIN_EMAIL ?? "");
}

/** 站长邮箱 + 密码是否正确;邮箱或密码错都只返回 false,不区分 */
export function checkAdminLogin(email: unknown, password: unknown) {
  const admin = adminEmail();
  const expected = process.env.ADMIN_PASSWORD;
  if (!admin || !expected || typeof email !== "string" || typeof password !== "string") return false;
  const emailOk = normalizeEmail(email) === admin;
  return safeEqual(password, expected) && emailOk;
}

/** 写会话 cookie,并返回同一个令牌给 App 用(登录接口在请求带 client: "app" 时放进响应) */
export async function startSession(userId: string) {
  const expiresAt = Date.now() + MAX_AGE * 1000;
  const token = makeToken(userId, expiresAt, secret());
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
  return { token, expiresAt: new Date(expiresAt).toISOString() };
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

export interface SessionUser {
  id: string;
  email: string;
  isAdmin: boolean;
  /** 邀请成功,已全部解锁 */
  unlockedAll: boolean;
  /** 用免费次数解锁的模板 */
  freeItemId: string | null;
  inviteCode: string;
  marketingOptIn: boolean;
  /** 设置过登录密码(站长的密码在环境变量里,这里不算) */
  hasPassword: boolean;
}

/** 当前登录用户:先看 Authorization: Bearer(App),再看 cookie(网页);同一次请求里只查一次数据库 */
export const currentUser = cache(async () => {
  const bearer = bearerToken((await headers()).get("authorization"));
  return userFromToken(bearer ?? (await cookies()).get(COOKIE)?.value);
});

/** proxy.ts 用:请求进路由之前判断是不是站长(那里拿不到 next/headers 的 cookies()) */
export async function isAdminRequest(req: { cookies: { get(name: string): { value: string } | undefined } }) {
  return Boolean((await userFromToken(req.cookies.get(COOKIE)?.value))?.isAdmin);
}

async function userFromToken(token: string | undefined): Promise<SessionUser | null> {
  if (!process.env.SESSION_SECRET) return null;
  const id = verifyToken(token, secret());
  if (!id) return null;

  const [row] = await sql<{ email: string; email_display: string; unlocked_at: Date | null; free_item_id: string | null; invite_code: string; marketing_opt_in: boolean; has_password: boolean }[]>`
    select email, email_display, unlocked_at, free_item_id, invite_code, marketing_opt_in, password_hash is not null as has_password
    from users where id = ${id}`;
  if (!row) return null;
  const isAdmin = row.email === adminEmail();
  return {
    id,
    email: row.email_display,
    isAdmin,
    unlockedAll: isAdmin || Boolean(row.unlocked_at),
    freeItemId: row.free_item_id,
    inviteCode: row.invite_code,
    marketingOptIn: row.marketing_opt_in,
    hasPassword: row.has_password,
  };
}

export async function isAdmin() {
  return Boolean((await currentUser())?.isAdmin);
}

/**
 * 后台页面和它们的 generateMetadata 第一行都要调用:不是站长直接 404。
 * 只在 layout 里判断不够——Next 会同时渲染 layout 和 page,page 的输出(数据、标题)会混进返回给访客的内容
 */
export async function requireAdmin() {
  if (!(await isAdmin())) notFound();
}

/**
 * 站长预览草稿用的文件地址前缀,1–2 小时内有效(见 draft-files.ts)。自带站长检查;
 * 只能在 src/app/(admin) 的页面里调用,不能放进前台页面(draft-files.test.ts 会检查)
 */
export async function draftFilesBase(id: string) {
  await requireAdmin();
  return `/files/${id}/${signFilesSegment(id, secret())}`;
}

/**
 * 能不能拿走这个模板的提示词、源码和下载。
 * 免费样板对未登录访客也开放,并且不要求、不消耗免费解锁次数。
 */
export function canAccess(user: SessionUser | null, itemId: string) {
  return isFreeItem(itemId) || Boolean(user && (user.unlockedAll || user.freeItemId === itemId));
}

// 验证码校验失败计数(存数据库:无服务器环境下每次请求可能是不同的进程)
export async function isLocked(ip: string) {
  const [row] = await sql<{ locked: boolean }[]>`
    select locked_until is not null and locked_until > now() as locked from login_failures where ip = ${ip}`;
  return Boolean(row?.locked);
}

export async function recordFailure(ip: string) {
  // 第 MAX_FAILS 次失败时上锁并把计数清零
  await sql`insert into login_failures (ip, count) values (${ip}, 1)
    on conflict (ip) do update set
      count = case when login_failures.count + 1 >= ${MAX_FAILS} then 0 else login_failures.count + 1 end,
      locked_until = case when login_failures.count + 1 >= ${MAX_FAILS}
        then now() + ${LOCK_MS / 1000} * interval '1 second' else login_failures.locked_until end`;
}

export async function clearFailures(ip: string) {
  await sql`delete from login_failures where ip = ${ip}`;
}

export function clientIp(req: { headers: Pick<Headers, "get"> }) {
  return req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "local";
}
