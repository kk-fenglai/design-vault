import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

export { validPassword } from "./password-rules";

// 用户密码:scrypt(Node 自带)加盐哈希,存成 scrypt$<salt>$<key>
const scryptAsync = promisify(scrypt) as (password: string, salt: Buffer, keylen: number, options: object) => Promise<Buffer>;
const OPTIONS = { N: 16384, r: 8, p: 1 };
const KEY_LEN = 32;

export async function hashPassword(password: string) {
  const salt = randomBytes(16);
  const key = await scryptAsync(password.normalize("NFKC"), salt, KEY_LEN, OPTIONS);
  return `scrypt$${salt.toString("base64url")}$${key.toString("base64url")}`;
}

// 用户不存在或没设密码时也算一遍哈希,让响应时间一样,避免借此探测哪些邮箱注册过
const DUMMY = "scrypt$AAAAAAAAAAAAAAAAAAAAAA$AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA";

export async function verifyPassword(password: string, stored: string | null) {
  const [alg, salt, key] = (stored ?? DUMMY).split("$");
  if (alg !== "scrypt" || !salt || !key) return false;
  const actual = await scryptAsync(password.normalize("NFKC"), Buffer.from(salt, "base64url"), KEY_LEN, OPTIONS);
  const expected = Buffer.from(key, "base64url");
  return Boolean(stored) && expected.length === actual.length && timingSafeEqual(actual, expected);
}
