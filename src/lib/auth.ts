import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { sql } from "./db";

// 单站长鉴权:密码来自 ADMIN_PASSWORD,会话为 HMAC 签名的 cookie,不落库
const COOKIE = "dv_session";
const MAX_AGE = 7 * 24 * 60 * 60;
const MAX_FAILS = 5;
const LOCK_MS = 15 * 60 * 1000;

function secret() {
  const value = process.env.SESSION_SECRET;
  if (!value) throw new Error("缺少环境变量 SESSION_SECRET");
  return value;
}

function sign(payload: string) {
  return createHmac("sha256", secret()).update(payload).digest("base64url");
}

function safeEqual(a: string, b: string) {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}

export function checkPassword(input: string) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) throw new Error("缺少环境变量 ADMIN_PASSWORD");
  return safeEqual(input, expected);
}

export async function startSession() {
  const expires = Date.now() + MAX_AGE * 1000;
  const token = `${expires}.${sign(String(expires))}`;
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

export async function isAdmin() {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token || !process.env.SESSION_SECRET) return false;
  const [expires, signature] = token.split(".");
  return Number(expires) > Date.now() && safeEqual(signature ?? "", sign(expires));
}

// 登录失败计数(存数据库:无服务器环境下每次请求可能是不同的进程)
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

export function clientIp(req: Request) {
  return req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "local";
}
