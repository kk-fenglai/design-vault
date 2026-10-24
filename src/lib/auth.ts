import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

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

// 登录失败计数(进程内存,单机部署足够)
const failures = new Map<string, { count: number; until: number }>();

export function isLocked(ip: string) {
  const entry = failures.get(ip);
  return Boolean(entry && entry.until > Date.now());
}

export function recordFailure(ip: string) {
  const entry = failures.get(ip) ?? { count: 0, until: 0 };
  entry.count += 1;
  if (entry.count >= MAX_FAILS) {
    entry.until = Date.now() + LOCK_MS;
    entry.count = 0;
  }
  failures.set(ip, entry);
}

export function clearFailures(ip: string) {
  failures.delete(ip);
}

export function clientIp(req: Request) {
  return req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "local";
}
