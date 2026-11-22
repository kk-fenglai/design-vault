import { createHmac, timingSafeEqual } from "node:crypto";

// 会话令牌 <userId>.<过期毫秒>.<HMAC>:网页放在 cookie dv_session 里,App 放在 Authorization: Bearer 里,格式和校验完全相同

export function signPayload(payload: string, secret: string) {
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

export function safeEqual(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export function makeToken(userId: string, expiresAt: number, secret: string) {
  const payload = `${userId}.${expiresAt}`;
  return `${payload}.${signPayload(payload, secret)}`;
}

/** 合法且没过期时返回 userId,否则 null */
export function verifyToken(token: string | undefined | null, secret: string, now = Date.now()): string | null {
  if (!token) return null;
  const [id, expires, signature, extra] = token.split(".");
  if (!id || extra !== undefined || !(Number(expires) > now)) return null;
  return safeEqual(signature ?? "", signPayload(`${id}.${expires}`, secret)) ? id : null;
}

/** 取 Authorization: Bearer <token>;没有或格式不对返回 null */
export function bearerToken(header: string | null | undefined): string | null {
  const match = header?.match(/^Bearer\s+(\S+)\s*$/i);
  return match ? match[1] : null;
}
