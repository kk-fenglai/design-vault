import { randomBytes, randomInt } from "node:crypto";
import { adminEmail, checkAdminLogin, isLocked, normalizeEmail, recordFailure, safeEqual, sign } from "./auth";
import { sql } from "./db";
import type { ErrorKey, Locale } from "./i18n";
import { CODE_TTL_S, RESEND_COOLDOWN_S } from "./login-code";
import { sendLoginCode } from "./mail";
import { hashPassword, validPassword, verifyPassword } from "./password";

/** 登录/注册/解锁失败的原因,接口按语言翻译成提示 */
export class AuthError extends Error {
  constructor(public key: ErrorKey) {
    super(key);
  }
}

const CODE_MAX_ATTEMPTS = 5;
const CODES_PER_IP_HOUR = 10;
const SIGNUPS_PER_IP_DAY = 3;

// 常见一次性邮箱域名
const DISPOSABLE = new Set([
  "mailinator.com", "guerrillamail.com", "guerrillamail.net", "sharklasers.com", "10minutemail.com", "10minutemail.net",
  "tempmail.com", "temp-mail.org", "temp-mail.io", "tempmail.dev", "tempmailo.com", "throwawaymail.com", "yopmail.com",
  "yopmail.net", "getnada.com", "nada.email", "dispostable.com", "maildrop.cc", "mailnesia.com", "trashmail.com",
  "fakeinbox.com", "emailondeck.com", "mintemail.com", "mohmal.com", "moakt.com", "mail.tm", "mail.gw", "burnermail.io",
  "tempr.email", "discard.email", "spamgourmet.com", "mytemp.email", "inboxkitten.com", "1secmail.com", "1secmail.net",
  "emailfake.com", "linshiyouxiang.net", "bccto.me", "chacuo.net", "027168.com",
]);

// 邀请码:去掉容易看错的 0/O/1/I
const INVITE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function inviteCode() {
  return Array.from(randomBytes(8), (b) => INVITE_ALPHABET[b % INVITE_ALPHABET.length]).join("");
}

function codeHash(email: string, code: string) {
  return sign(`login-code:${email}:${code}`);
}

function parseEmail(input: unknown) {
  const email = typeof input === "string" ? normalizeEmail(input) : null;
  if (!email) throw new AuthError("invalidEmail");
  return { email, display: (input as string).trim().toLowerCase() };
}

/**
 * 发送登录验证码。signup:用户在走「注册」,发码前先说清楚名额已满、邀请码不存在。
 * 这些检查只看 IP 和邀请码、不看邮箱,对已注册的邮箱和站长邮箱回答也一样;最后仍以 verifyCode 为准。
 * haveCode:用户返回修改后接着用手里的验证码,只检查、不发码
 */
export async function requestCode(input: unknown, ip: string, locale: Locale, signup?: { invite?: string; haveCode: boolean }) {
  const { email, display } = parseEmail(input);
  if (DISPOSABLE.has(email.split("@")[1])) throw new AuthError("disposableEmail");

  if (signup) {
    if (await signupQuotaUsed(ip)) throw new AuthError("signupLimitEarly");
    if (signup.invite?.trim() && (await checkInvite(signup.invite, ip)) === "invalid") throw new AuthError("invalidInvite");
    if (signup.haveCode) return;
  }

  const [recent] = await sql`select 1 from login_codes where email = ${email}
    and created_at > now() - ${RESEND_COOLDOWN_S} * interval '1 second'`;
  if (recent) throw new AuthError("codeCooldown");
  const [{ count }] = await sql<{ count: number }[]>`select count(*)::int as count from code_sends
    where ip = ${ip} and created_at > now() - interval '1 hour'`;
  if (count >= CODES_PER_IP_HOUR) throw new AuthError("tooManyCodes");

  // 站长只用密码登录:看起来和发码成功一样,但不存也不发,别人无法借此认出站长邮箱
  if (email === adminEmail()) {
    await sql`insert into code_sends (ip) values (${ip})`;
    return;
  }

  const code = String(randomInt(0, 1_000_000)).padStart(6, "0");
  await sql`insert into login_codes (email, code_hash, ip, attempts, expires_at, created_at)
    values (${email}, ${codeHash(email, code)}, ${ip}, 0, now() + ${CODE_TTL_S} * interval '1 second', now())
    on conflict (email) do update set code_hash = excluded.code_hash, ip = excluded.ip, attempts = 0,
      expires_at = excluded.expires_at, created_at = excluded.created_at`;
  await sql`insert into code_sends (ip) values (${ip})`;
  await sql`delete from code_sends where created_at < now() - interval '1 day'`;

  try {
    await sendLoginCode(display, code, locale);
  } catch (err) {
    console.error(err);
    await sql`delete from login_codes where email = ${email}`;
    throw new AuthError("mailFailed");
  }
}

/**
 * 校验验证码:老用户直接登录,新邮箱建账号(= 注册完成)。
 * 注册时带着密码一起提交,只有新账号才保存;老用户带了密码也不改,原来没设过密码的也不设,要改去「我的账号」。
 * 新账号带了有效邀请码时,邀请人永久解锁全部模板。
 * 先查验证码再查邀请码:验证码不对时不透露邀请码对不对。检查都通过后才作废验证码
 */
export async function verifyCode(
  input: unknown,
  code: unknown,
  ip: string,
  { invite, inviteFromCookie, marketing, password }: { invite?: string; inviteFromCookie?: string; marketing: boolean; password?: unknown },
) {
  const { email, display } = parseEmail(input);
  // 站长只能用密码登录(配置之前留下的验证码也不认);提示和验证码失效一样,不透露这是站长邮箱
  if (email === adminEmail()) throw new AuthError("codeExpired");
  // 密码不合格要在用掉验证码之前提示
  if (password !== undefined && !validPassword(password)) throw new AuthError("passwordTooShort");

  const [row] = await sql<{ code_hash: string; attempts: number; expired: boolean }[]>`
    select code_hash, attempts, expires_at < now() as expired from login_codes where email = ${email}`;
  if (!row || row.expired || row.attempts >= CODE_MAX_ATTEMPTS) throw new AuthError("codeExpired");
  if (typeof code !== "string" || !safeEqual(codeHash(email, code.trim()), row.code_hash)) {
    await sql`update login_codes set attempts = attempts + 1 where email = ${email}`;
    throw new AuthError("wrongCode");
  }

  // 手动填的邀请码无效要提示;cookie 里的无效就忽略。查错太多次后不再提示、注册照常:对的仍然算数,错的当没填
  const typed = invite?.trim();
  if (typed && (await checkInvite(typed, ip)) === "invalid") throw new AuthError("invalidInvite");
  const inviterId = await inviterOf(typed || inviteFromCookie || "");

  const [existing] = await sql<{ id: string }[]>`update users set last_login_at = now() where email = ${email} returning id`;
  if (!existing && (await signupQuotaUsed(ip))) throw new AuthError("signupLimit");
  await sql`delete from login_codes where email = ${email}`;
  if (existing) return { id: existing.id, isNew: false };

  const hash = password === undefined ? null : await hashPassword(password as string);
  const id = randomBytes(6).toString("hex");
  return sql.begin(async (tx) => {
    const [created] = await tx<{ id: string }[]>`
      insert into users (id, email, email_display, invite_code, invited_by, marketing_opt_in, marketing_opt_in_at, signup_ip, last_login_at, password_hash)
      values (${id}, ${email}, ${display}, ${inviteCode()}, ${inviterId}, ${marketing}, ${marketing ? new Date() : null}, ${ip}, now(), ${hash})
      on conflict (email) do nothing returning id`;
    // 同一邮箱并发注册:另一个请求已经建好了,当作登录
    if (!created) {
      const [other] = await tx<{ id: string }[]>`select id from users where email = ${email}`;
      return { id: other.id, isNew: false };
    }
    if (inviterId) await tx`update users set unlocked_at = coalesce(unlocked_at, now()) where id = ${inviterId}`;
    return { id, isNew: true };
  });
}

/**
 * 邮箱 + 密码登录,成功返回用户 id 和是否站长;邮箱不存在、没设密码、密码错都返回 null,不区分。
 * 站长的密码是环境变量 ADMIN_PASSWORD
 */
export async function passwordLogin(input: unknown, password: unknown, ip: string) {
  const email = typeof input === "string" ? normalizeEmail(input) : null;
  if (!email || typeof password !== "string") return null;

  // 站长和普通用户走一样的步骤(查一次库 + 算一遍哈希),响应时间相同,不让人从快慢认出站长邮箱
  const [row] = await sql<{ id: string; password_hash: string | null }[]>`select id, password_hash from users where email = ${email}`;
  if (email === adminEmail()) {
    await verifyPassword(password, null);
    return checkAdminLogin(email, password) ? { id: await adminUserId(ip), isAdmin: true } : null;
  }
  if (!(await verifyPassword(password, row?.password_hash ?? null))) return null;
  await sql`update users set last_login_at = now() where id = ${row.id}`;
  return { id: row.id, isAdmin: false };
}

export async function setPassword(userId: string, password: unknown) {
  if (!validPassword(password)) throw new AuthError("passwordTooShort");
  await sql`update users set password_hash = ${await hashPassword(password)} where id = ${userId}`;
}

/** 站长密码登录成功后取站长账号,第一次登录时建好(邀请码等字段和普通用户一样) */
async function adminUserId(ip: string) {
  const email = adminEmail()!;
  const [row] = await sql<{ id: string }[]>`
    insert into users (id, email, email_display, invite_code, signup_ip, last_login_at)
    values (${randomBytes(6).toString("hex")}, ${email}, ${email}, ${inviteCode()}, ${ip}, now())
    on conflict (email) do update set last_login_at = now() returning id`;
  return row.id;
}

async function signupQuotaUsed(ip: string) {
  const [{ count }] = await sql<{ count: number }[]>`select count(*)::int as count from users
    where signup_ip = ${ip} and created_at > now() - interval '1 day'`;
  return count >= SIGNUPS_PER_IP_DAY;
}

/**
 * 告诉用户邀请码能不能用(发码前、登录页、验证码通过后)。同一 IP 查错 5 次后 15 分钟内只答 "unknown",防止批量试码;
 * 计数和登录失败分开记(键加 invite: 前缀)。"unknown" 不拦人,注册照常进行
 */
export async function checkInvite(input: string, ip: string): Promise<"valid" | "invalid" | "unknown"> {
  const key = `invite:${ip}`;
  if (await isLocked(key)) return "unknown";
  if (await inviterOf(input)) return "valid";
  await recordFailure(key);
  return "invalid";
}

async function inviterOf(input: string) {
  const code = input.trim().toUpperCase();
  if (!/^[A-Z0-9]{8}$/.test(code)) return null;
  const [row] = await sql<{ id: string }[]>`select id from users where invite_code = ${code}`;
  return row?.id ?? null;
}

/** 用掉唯一一次免费解锁。重试时上一次请求可能刚好写完:已经用在这个模板上,或已全部解锁,都算成功 */
export async function spendFreeUnlock(userId: string, itemId: string) {
  const [row] = await sql`update users set free_item_id = ${itemId}
    where id = ${userId} and free_item_id is null and unlocked_at is null returning id`;
  if (row) return;
  const [now] = await sql<{ unlocked_at: Date | null; free_item_id: string | null }[]>`select unlocked_at, free_item_id from users where id = ${userId}`;
  if (!now?.unlocked_at && now?.free_item_id !== itemId) throw new AuthError("freeUsed");
}

export async function setMarketing(userId: string, optIn: boolean) {
  await sql`update users set marketing_opt_in = ${optIn}, marketing_opt_in_at = ${optIn ? new Date() : null} where id = ${userId}`;
}

/**
 * 删除账号(用户自己在账号页或 iOS App 里操作):删 users 行和这个邮箱的验证码;
 * 被他邀请的人保留账号,invited_by 由外键 on delete set null 置空。站长账号由调用方拒绝
 */
export async function deleteUser(userId: string) {
  return sql.begin(async (tx) => {
    const [row] = await tx<{ email: string }[]>`delete from users where id = ${userId} returning email`;
    if (!row) return false;
    await tx`delete from login_codes where email = ${row.email}`;
    return true;
  });
}

export async function inviteCount(userId: string) {
  const [{ count }] = await sql<{ count: number }[]>`select count(*)::int as count from users where invited_by = ${userId}`;
  return count;
}

/** 注册时间,App「我的」页的「加入于」用 */
export async function memberSince(userId: string) {
  const [row] = await sql<{ created_at: Date }[]>`select created_at from users where id = ${userId}`;
  return row ? row.created_at.toISOString() : null;
}

export interface UserRow {
  id: string;
  email: string;
  createdAt: string;
  invitedBy: string | null;
  invites: number;
  unlockedAt: string | null;
  freeItemId: string | null;
  marketingOptIn: boolean;
}

/** 后台用户列表(最近 500 个) */
export async function listUsers(): Promise<UserRow[]> {
  const rows = await sql<{ id: string; email_display: string; created_at: Date; inviter: string | null; invites: number; unlocked_at: Date | null; free_item_id: string | null; marketing_opt_in: boolean }[]>`
    select u.id, u.email_display, u.created_at, i.email_display as inviter, u.unlocked_at, u.free_item_id, u.marketing_opt_in,
      (select count(*)::int from users c where c.invited_by = u.id) as invites
    from users u left join users i on i.id = u.invited_by
    order by u.created_at desc limit 500`;
  return rows.map((r) => ({
    id: r.id,
    email: r.email_display,
    createdAt: r.created_at.toISOString(),
    invitedBy: r.inviter,
    invites: r.invites,
    unlockedAt: r.unlocked_at?.toISOString() ?? null,
    freeItemId: r.free_item_id,
    marketingOptIn: r.marketing_opt_in,
  }));
}

export async function userStats() {
  const [s] = await sql<{ total: number; week: number; invited: number; unlocked: number; inviters: number; optIn: number }[]>`
    select count(*)::int as total,
      count(*) filter (where created_at > now() - interval '7 days')::int as week,
      count(*) filter (where invited_by is not null)::int as invited,
      count(*) filter (where unlocked_at is not null)::int as unlocked,
      count(distinct invited_by)::int as inviters,
      count(*) filter (where marketing_opt_in)::int as "optIn"
    from users`;
  return s;
}

/** 同意接收邮件的用户(导出 CSV 用) */
export async function marketingList() {
  return sql<{ email: string; opted_in_at: Date | null; created_at: Date }[]>`
    select email_display as email, marketing_opt_in_at as opted_in_at, created_at from users
    where marketing_opt_in order by created_at`;
}
