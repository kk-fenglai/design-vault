import assert from "node:assert/strict";
import crypto from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { registerHooks, syncBuiltinESMExports } from "node:module";
import test, { beforeEach } from "node:test";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";
import { messages } from "./i18n.ts";

// 注册流程:跑真的发码、验证、登录接口和登录页;只换掉外部边界:数据库、SMTP、next 的请求上下文
type Row = Record<string, unknown>;
type User = { id: string; email: string; invite_code: string; invited_by: string | null; unlocked_at: Date | null; marketing: boolean; signup_ip: string | null; created: number; password_hash: string | null; free_item_id: string | null };
type Code = { code_hash: string; attempts: number; created: number; expires: number };
const world = {
  now: 0,
  users: [] as User[],
  codes: new Map<string, Code>(),
  sends: [] as { ip: string; at: number }[],
  failures: new Map<string, { count: number; until: number }>(),
  cookies: new Map<string, string>(),
  mail: [] as { to: string; subject: string; text: string }[],
  mailDown: false,
  paste: null as { into: string; text: string } | null,
  sql: Object.assign(query, { begin: (fn: (tx: unknown) => unknown) => fn(query) }),
};
(globalThis as Record<string, unknown>).__signup = world;

const S = 1000;
const DAY = 86_400 * S;
async function query(strings: TemplateStringsArray, ...values: unknown[]): Promise<Row[]> {
  const v = values as string[];
  const text = strings.join("?").replace(/\s+/g, " ").trim();
  const is = (start: string) => text.startsWith(start);
  if (is("select 1 from login_codes")) return (world.codes.get(v[0])?.created ?? -Infinity) > world.now - Number(v[1]) * S ? [{}] : [];
  if (is("select code_hash")) {
    const c = world.codes.get(v[0]);
    return c ? [{ ...c, expired: c.expires < world.now }] : [];
  }
  if (is("insert into login_codes")) {
    world.codes.set(v[0], { code_hash: v[1], attempts: 0, created: world.now, expires: world.now + Number(v[3]) * S });
    return [];
  }
  if (is("update login_codes set attempts")) {
    world.codes.get(v[0])!.attempts++;
    return [];
  }
  if (is("delete from login_codes")) {
    world.codes.delete(v[0]);
    return [];
  }
  if (is("select count(*)::int as count from code_sends")) return [{ count: world.sends.filter((s) => s.ip === v[0] && s.at > world.now - 3600 * S).length }];
  if (is("insert into code_sends")) {
    world.sends.push({ ip: v[0], at: world.now });
    return [];
  }
  if (is("delete from code_sends")) return [];
  if (is("select id from users where invite_code")) return world.users.filter((u) => u.invite_code === v[0]);
  if (is("select id, password_hash from users where email")) return world.users.filter((u) => u.email === v[0]);
  if (is("select count(*)::int as count from users where signup_ip")) return [{ count: world.users.filter((u) => u.signup_ip === v[0] && u.created > world.now - DAY).length }];
  if (is("update users set last_login_at = now() where email")) return world.users.filter((u) => u.email === v[0]);
  if (is("update users set last_login_at = now() where id")) return [];
  if (is("update users set password_hash")) {
    world.users.find((u) => u.id === v[1])!.password_hash = v[0];
    return [];
  }
  if (is("select email, email_display, unlocked_at")) return world.users.filter((u) => u.id === v[0]).map((u) => ({ ...u, email_display: u.email, has_password: u.password_hash !== null }));
  if (is("update users set unlocked_at")) {
    for (const u of world.users) if (u.id === v[0]) u.unlocked_at ??= new Date();
    return [];
  }
  if (is("update users set free_item_id")) {
    const free = world.users.filter((u) => u.id === v[1] && u.free_item_id === null && u.unlocked_at === null);
    for (const u of free) u.free_item_id = v[0];
    return free;
  }
  if (is("select unlocked_at, free_item_id from users")) return world.users.filter((u) => u.id === v[0]);
  if (is("insert into users") && text.includes("do update")) return [{ id: (world.users.find((u) => u.email === v[1]) ?? addUser(v[1], { id: v[0], invite_code: v[3], signup_ip: v[4] })).id }];
  if (is("insert into users")) {
    const u = addUser(v[1], { id: v[0], invite_code: v[3], invited_by: v[4], marketing: values[5] as boolean, signup_ip: v[7], password_hash: v[8] });
    return [{ id: u.id }];
  }
  if (is("select locked_until")) return [{ locked: (world.failures.get(v[0])?.until ?? 0) > world.now }];
  if (is("insert into login_failures")) {
    const f = world.failures.get(v[0]) ?? { count: 0, until: 0 };
    f.count++;
    if (f.count >= Number(v[1])) Object.assign(f, { count: 0, until: world.now + Number(v[3]) * S });
    world.failures.set(v[0], f);
    return [];
  }
  if (is("delete from login_failures")) {
    world.failures.delete(v[0]);
    return [];
  }
  throw new Error(`unexpected query: ${text}`);
}

function addUser(email: string, over: Partial<User> = {}) {
  const u: User = { id: `u${world.users.length}`, email, invite_code: "NNNNNNNN", invited_by: null, unlocked_at: null, marketing: false, signup_ip: null, created: world.now, password_hash: null, free_item_id: null, ...over };
  world.users.push(u);
  return u;
}

const STUBS: Record<string, string> = {
  "next/headers": `const w = globalThis.__signup;
    export const headers = async () => new Headers({ "x-forwarded-for": "10.0.0.1" });
    export const cookies = async () => ({ get: (k) => (w.cookies.has(k) ? { value: w.cookies.get(k) } : undefined), set: (k, v) => w.cookies.set(k, v), delete: (k) => w.cookies.delete(k) });`,
  "next/link": `import { createElement } from "react"; export default ({ href, children }) => createElement("a", { href }, children);`,
  "next/navigation": `export const useRouter = () => ({}); export const usePathname = () => "/login"; export const useSearchParams = () => new URLSearchParams();
    export const redirect = () => { throw new Error("redirect"); }; export const notFound = redirect;`,
  "@vercel/analytics": `export const track = () => {};`,
  db: `export const sql = globalThis.__signup.sql;`,
  nodemailer: `const w = globalThis.__signup;
    export default { createTransport: () => ({ sendMail: async ({ to, subject, text }) => { if (w.mailDown) throw new Error("smtp down"); w.mail.push({ to, subject, text }); } }) };`,
  // 模拟在输入框里粘贴:和浏览器一样先按 maxLength 截断,再触发 onChange
  "react/jsx-runtime": `import * as real from "react/jsx-runtime"; const w = globalThis.__signup;
    export const jsx = (type, props, key) => {
      if (type === "input" && w.paste && props.placeholder === w.paste.into) { const { text } = w.paste; w.paste = null; props.onChange({ target: { value: text.slice(0, props.maxLength) } }); }
      return real.jsx(type, props, key);
    };
    export const { jsxs, Fragment } = real;`,
  store: `export class StoreError extends Error {}
    export const getItem = async (id) => (/^tpl/.test(id) ? { id, title: id, status: "published", scope: "section", category: "FAQ", createdAt: "2026-11-01T00:00:00.000Z", prompt: "PROMPT" } : null);
    export const updateItem = async () => null; export const publishedIds = 0, deleteItems = updateItem;`,
};
const SRC = new URL("../", import.meta.url);
registerHooks({
  resolve(specifier, context, next) {
    const name = specifier.replace(/^(@\/lib|\.)\//, "").replace(/\.ts$/, "");
    if (STUBS[name] && context.parentURL?.startsWith(SRC.href)) return { url: `stub:${name}`, format: "module", shortCircuit: true };
    if (context.parentURL?.startsWith(SRC.href) && /^(@\/|\.)/.test(specifier) && !/\.ts$/.test(specifier)) {
      for (const ext of [".ts", ".tsx"]) {
        const url = specifier.startsWith("@/") ? new URL(specifier.slice(2) + ext, SRC) : new URL(specifier + ext, context.parentURL);
        if (existsSync(url)) return next(url.href, context);
      }
    }
    if (context.parentURL?.startsWith("stub:")) return next(specifier, { ...context, parentURL: import.meta.url });
    if (specifier === "next/server") return next("next/server.js", context);
    return next(specifier, context);
  },
  load(url, context, next) {
    if (url.startsWith("stub:")) return { format: "module", source: STUBS[url.slice(5)], shortCircuit: true };
    if (!url.startsWith(SRC.href)) return next(url, context);
    const { outputText } = ts.transpileModule(readFileSync(fileURLToPath(url), "utf8"), { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, jsx: ts.JsxEmit.ReactJSX } });
    return { format: "module", source: outputText, shortCircuit: true };
  },
});

const ADMIN = "owner@example.com";
Object.assign(process.env, { SESSION_SECRET: "signup-test-secret", ADMIN_EMAIL: ADMIN, ADMIN_PASSWORD: "admin-test-password", SMTP_USER: "mailer@example.com", SMTP_PASS: "smtp-test-password" });
const load = (path: string) => import(new URL(path.split("/").map(encodeURIComponent).join("/"), SRC).href);
const routes = {
  code: (await load("app/api/auth/code/route.ts")).POST,
  verify: (await load("app/api/auth/verify/route.ts")).POST,
  login: (await load("app/api/auth/login/route.ts")).POST,
};
const account = await load("app/api/account/route.ts");
const { AccountExists, LoginForm } = await load("components/login-form.tsx");
const { LocaleProvider } = await load("components/locale.tsx");
const LoginPage = (await load("app/(site)/login/page.tsx")).default;

const IP = "10.0.0.1";
const E = messages.en.errors;
const T = messages.en.login;
async function post(route: keyof typeof routes, body: object, ip = IP) {
  const res: Response = await routes[route](new Request(`http://x/api/auth/${route}`, { method: "POST", headers: { "x-forwarded-for": ip }, body: JSON.stringify(body) }));
  return { status: res.status, ...((await res.json()) as { error?: string; code?: string; isNew?: boolean; isAdmin?: boolean }) };
}
const lastCode = () => /\d{6}/.exec(world.mail.at(-1)!.text)![0];
const wrongCode = () => (lastCode() === "000000" ? "111111" : "000000");
const user = (id: string) => world.users.find((u) => u.id === id)!;
const canLogIn = async (email: string, password: string) => (await post("login", { email, password })).status === 200;
const savePassword = async (password: string) => (await account.PATCH(new Request("http://x/api/account", { method: "PATCH", body: JSON.stringify({ password }) }))).status;
/** 注册一个账号,过了发码冷却再返回 */
async function member(email: string, password?: string) {
  await post("code", { email });
  await post("verify", { email, code: lastCode(), password });
  world.cookies.clear();
  world.now += 61 * S;
}
const loginPage = async () => renderToStaticMarkup(await LoginPage({ searchParams: Promise.resolve({ mode: "signup" }) }));
const fillSignupQuota = () => ["q1", "q2", "q3"].forEach((n) => addUser(`${n}@example.com`, { signup_ip: IP }));

beforeEach(() => {
  Object.assign(world, { now: 1_800_000_000_000, users: [], codes: new Map(), sends: [], failures: new Map(), cookies: new Map(), mail: [], mailDown: false, paste: null });
  addUser("friend@example.com", { id: "friend", invite_code: "GDFRND22" });
});

test("a mistyped invite code is reported before any code is sent, and fixing it works at once", async () => {
  assert.deepEqual(await post("code", { email: "new@example.com", mode: "signup", invite: "WRNGCDE2" }), { status: 400, error: E.invalidInvite, code: "invalidInvite" });
  assert.equal(world.mail.length, 0);
  assert.equal((await post("code", { email: "new@example.com", mode: "signup", invite: " gdfrnd22 " })).status, 200);
  const done = await post("verify", { email: "new@example.com", code: lastCode(), invite: "GDFRND22", password: "password-1" });
  assert.deepEqual([done.status, done.isNew], [200, true]);
  assert.ok(world.users.find((u) => u.id === "friend")!.unlocked_at);
});

test("going back with a working code re-checks the invite code but sends nothing and skips the cooldown", async () => {
  await post("code", { email: "new@example.com", mode: "signup" });
  const again = { email: "new@example.com", mode: "signup", haveCode: true };
  assert.equal((await post("code", { ...again, invite: "WRNGCDE2" })).error, E.invalidInvite);
  assert.equal((await post("code", { ...again, invite: "GDFRND22" })).status, 200);
  assert.equal(world.mail.length, 1);
  assert.equal((await post("verify", { email: "new@example.com", code: lastCode(), invite: "GDFRND22", password: "password-1" })).isNew, true);
});

test("the final step still rejects a bad invite code and leaves the emailed code usable", async () => {
  await post("code", { email: "new@example.com" });
  assert.equal((await post("verify", { email: "new@example.com", code: lastCode(), invite: "WRNGCDE2", password: "password-1" })).error, E.invalidInvite);
  assert.equal((await post("verify", { email: "new@example.com", code: lastCode(), password: "password-1" })).isNew, true);
});

test("requests from the published iOS app behave as before", async () => {
  assert.deepEqual(await post("code", { email: "new@example.com" }), { status: 200, ok: true });
  assert.deepEqual(await post("code", { email: "new@example.com" }), { status: 429, error: E.codeCooldown, code: "codeCooldown" });
  assert.deepEqual(await post("code", { email: "new@example.com", haveCode: true }), { status: 429, error: E.codeCooldown, code: "codeCooldown" });
});

test("a full signup quota is announced before sending, in the same words for every address", async () => {
  fillSignupQuota();
  for (const email of ["new@example.com", "friend@example.com", ADMIN]) {
    assert.deepEqual(await post("code", { email, mode: "signup" }), { status: 429, error: E.signupLimitEarly, code: "signupLimitEarly" }, email);
  }
  assert.equal(world.mail.length, 0);
});

test("a full signup quota never blocks a member from signing in with a code", async () => {
  fillSignupQuota();
  assert.equal((await post("code", { email: "friend@example.com" })).status, 200);
  const done = await post("verify", { email: "friend@example.com", code: lastCode() });
  assert.deepEqual([done.status, done.isNew], [200, false]);
});

test("hitting the quota at the final step does not use up the code", async () => {
  await post("code", { email: "new@example.com", mode: "signup" });
  fillSignupQuota();
  const body = { email: "new@example.com", code: lastCode(), password: "password-1" };
  assert.deepEqual(await post("verify", body), { status: 429, error: E.signupLimit, code: "signupLimit" });
  world.users = world.users.filter((u) => u.signup_ip !== IP);
  assert.equal((await post("verify", body)).isNew, true);
});

test("a code works once", async () => {
  await post("code", { email: "new@example.com" });
  const body = { email: "new@example.com", code: lastCode() };
  assert.equal((await post("verify", body)).status, 200);
  assert.equal((await post("verify", body)).error, E.codeExpired);
});

test("signing up with a registered email signs in and leaves the account as it was", async () => {
  await member("old@example.com", "password-1");
  await post("code", { email: "old@example.com", mode: "signup" });
  const signup = await post("verify", { email: "old@example.com", code: lastCode(), password: "password-2", marketing: true, invite: "GDFRND22" });
  assert.deepEqual(signup, { status: 200, ok: true, isNew: false });
  assert.ok(world.cookies.get("dv_session"));
  assert.equal(await canLogIn("old@example.com", "password-1"), true);
  assert.equal(await canLogIn("old@example.com", "password-2"), false);
  assert.equal(world.users.find((u) => u.email === "old@example.com")!.marketing, false);
  assert.equal(user("friend").unlocked_at, null);
});

test("signing up with a registered email that never had a password does not set one", async () => {
  await member("old@example.com");
  await post("code", { email: "old@example.com", mode: "signup" });
  assert.equal((await post("verify", { email: "old@example.com", code: lastCode(), password: "password-2" })).isNew, false);
  assert.equal(await canLogIn("old@example.com", "password-2"), false);
  assert.equal(await savePassword("password-3"), 200);
  assert.equal(await canLogIn("old@example.com", "password-3"), true);
});

test("a new account keeps the password it signed up with", async () => {
  await member("new@example.com", "password-1");
  assert.equal(await canLogIn("new@example.com", "password-1"), true);
});

test("a forgotten password can be replaced: sign in with a code, then set a new one without the old one", async () => {
  await member("old@example.com", "forgotten-1");
  assert.equal(await savePassword("password-2"), 401);
  await post("code", { email: "old@example.com" });
  assert.equal((await post("verify", { email: "old@example.com", code: lastCode() })).isNew, false);
  assert.equal(await savePassword("password-2"), 200);
  assert.equal(await canLogIn("old@example.com", "password-2"), true);
  assert.equal(await canLogIn("old@example.com", "forgotten-1"), false);
});

test("the account-exists notice says the typed password was not saved and links to My account", () => {
  for (const locale of ["en", "zh"] as const) {
    const html = renderToStaticMarkup(createElement(LocaleProvider, { locale }, createElement(AccountExists, { onContinue: () => {} })));
    const t = messages[locale].login;
    assert.ok(html.includes(t.existsTitle), locale);
    assert.match(html, locale === "zh" ? /密码没有变.*没有保存/ : /password hasn.*t changed.*wasn.*t saved/, locale);
    assert.ok(html.includes('href="/account"'), locale);
  }
});

test("with a wrong emailed code, a right and a wrong invite code get the same answer and the miss counts", async () => {
  await post("code", { email: "new@example.com" });
  const attempt = (invite: string, code = wrongCode()) => post("verify", { email: "new@example.com", code, invite, password: "password-1" });
  assert.deepEqual(await attempt("WRNGCDE2"), { status: 400, error: E.wrongCode, code: "wrongCode" });
  assert.deepEqual(await attempt("GDFRND22"), { status: 400, error: E.wrongCode, code: "wrongCode" });
  for (let i = 0; i < 3; i++) await attempt("WRNGCDE2");
  assert.deepEqual(await attempt("WRNGCDE2", lastCode()), { status: 429, error: E.tooManyAttempts, code: "tooManyAttempts" });
  assert.deepEqual(await post("verify", { email: "new@example.com", code: lastCode(), password: "password-1" }, "10.0.0.2"), { status: 400, error: E.codeExpired, code: "codeExpired" });
});

test("without any emailed code, a right and a wrong invite code get the same answer", async () => {
  for (const invite of ["WRNGCDE2", "GDFRND22"]) {
    assert.deepEqual(await post("verify", { email: "new@example.com", code: "123456", invite, password: "password-1" }), { status: 400, error: E.codeExpired, code: "codeExpired" }, invite);
  }
});

test("a bad invite code at the final step does not count as a wrong emailed code", async () => {
  await post("code", { email: "new@example.com" });
  const attempt = (invite: string) => post("verify", { email: "new@example.com", code: lastCode(), invite, password: "password-1" });
  for (let i = 0; i < 4; i++) assert.deepEqual(await attempt("WRNGCDE2"), { status: 400, error: E.invalidInvite, code: "invalidInvite" });
  assert.equal(world.codes.get("new@example.com")!.attempts, 0);
  assert.equal((await attempt("GDFRND22")).isNew, true);
  assert.ok(user("friend").unlocked_at);
});

test("one emailed code cannot be used to keep guessing invite codes, and sign-up still goes through", async () => {
  await post("code", { email: "new@example.com" });
  const attempt = (invite: string) => post("verify", { email: "new@example.com", code: lastCode(), invite, password: "password-1" });
  for (let i = 0; i < 5; i++) assert.equal((await attempt("WRNGCDE2")).error, E.invalidInvite);
  assert.deepEqual(await attempt("WRNGCDE3"), { status: 200, ok: true, isNew: true });
  assert.equal((await attempt("GDFRND22")).error, E.codeExpired);
  assert.equal(world.users.find((u) => u.email === "new@example.com")!.invited_by, null);
});

test("misses before sending and at the final step share one limit", async () => {
  for (let i = 0; i < 5; i++) await post("code", { email: "new@example.com", mode: "signup", invite: "WRNGCDE2" });
  await post("code", { email: "new@example.com", mode: "signup", invite: "WRNGCDE2" });
  assert.equal((await post("verify", { email: "new@example.com", code: lastCode(), invite: "WRNGCDE2", password: "password-1" })).isNew, true);
});

test("before the code is proven, a registered email gets the same answer as a new one", async () => {
  const answers = [];
  for (const email of ["new@example.com", "friend@example.com"]) {
    answers.push([await post("code", { email, mode: "signup" }), await post("verify", { email, code: wrongCode(), password: "password-1" })]);
  }
  assert.deepEqual(answers[0], answers[1]);
});

test("the new sign-up checks answer the admin email like any other", async () => {
  for (const extra of [{}, { invite: "WRNGCDE2" }, { haveCode: true }, { haveCode: true, invite: "WRNGCDE2" }]) {
    const [member, admin] = [await post("code", { email: "friend@example.com", mode: "signup", ...extra }), await post("code", { email: ADMIN, mode: "signup", ...extra })];
    assert.deepEqual(admin, member, JSON.stringify(extra));
  }
});

test("guessing invite codes stops giving answers after 5 misses, without locking anyone out", async () => {
  for (let i = 0; i < 5; i++) await post("code", { email: "new@example.com", mode: "signup", invite: "WRNGCDE2" });
  const probe = (invite: string) => post("code", { email: "new@example.com", mode: "signup", haveCode: true, invite });
  assert.deepEqual(await probe("WRNGCDE2"), await probe("GDFRND22"));
  world.cookies.set("dv_ref", "GDFRND22");
  const real = await loginPage();
  world.cookies.set("dv_ref", "WRNGCDE2");
  assert.equal(await loginPage(), real);

  world.cookies.clear();
  assert.equal((await post("code", { email: "new@example.com", mode: "signup", invite: "GDFRND22" })).status, 200);
  assert.equal((await post("verify", { email: "new@example.com", code: lastCode(), invite: "GDFRND22", password: "password-1" })).isNew, true);
  assert.equal((await post("login", { email: "new@example.com", password: "password-1" })).status, 200);

  world.now += 16 * 60 * S;
  assert.equal((await probe("WRNGCDE2")).error, E.invalidInvite);
});

test("the login page only claims a friend's invite when the inviter still exists", async () => {
  world.cookies.set("dv_ref", "GDFRND22");
  const live = await loginPage();
  assert.ok(live.includes("friend&#x27;s invite link"));
  assert.ok(!live.includes(T.invite));

  world.users = [];
  const dead = await loginPage();
  assert.ok(!dead.includes("Opened from a friend"));
  assert.ok(dead.includes(T.invite), "invite field is there to fill in");
  assert.ok(dead.includes("no longer works"));
});

test("a dead invite link does not stop sign-up, and a typed code wins over it", async () => {
  world.cookies.set("dv_ref", "DEADCDE2");
  await post("code", { email: "new@example.com", mode: "signup", invite: "GDFRND22" });
  await post("verify", { email: "new@example.com", code: lastCode(), invite: "GDFRND22", password: "password-1" });
  assert.equal(world.users.find((u) => u.email === "new@example.com")!.invited_by, "friend");

  world.cookies.set("dv_ref", "DEADCDE2");
  await post("code", { email: "other@example.com", mode: "signup" });
  assert.equal((await post("verify", { email: "other@example.com", code: lastCode(), password: "password-1" })).isNew, true);
});

test("an error answer names the error in code, next to the unchanged text and status", async () => {
  const raw = async (body: object) => {
    const res: Response = await routes.code(new Request("http://x/api/auth/code", { method: "POST", headers: { "x-forwarded-for": IP }, body: JSON.stringify(body) }));
    return { status: res.status, cache: res.headers.get("cache-control"), body: await res.json() };
  };
  await raw({ email: "new@example.com" });
  assert.deepEqual(await raw({ email: "new@example.com" }), { status: 429, cache: "private, no-store", body: { error: E.codeCooldown, code: "codeCooldown" } });
  assert.deepEqual(await raw({ email: "nope" }), { status: 400, cache: "private, no-store", body: { error: E.invalidEmail, code: "invalidEmail" } });
  world.cookies.set("lang", "zh");
  assert.deepEqual((await raw({ email: "new@example.com" })).body, { error: messages.zh.errors.codeCooldown, code: "codeCooldown" });
});

test("the iOS app reads real answers right: it opens the code page during the cooldown, but not once the code is dead", async () => {
  // 用变量路径动态导入:mobile/ 不在网站的类型检查里
  const { createCodeRequest } = await import(new URL("../mobile/src/lib/code-request.ts", SRC).href);
  const failure = ({ status, error, code }: Awaited<ReturnType<typeof post>>) => ({ kind: "refused", status, message: error ?? null, code: code ?? null });
  const email = "new@example.com";
  const app = createCodeRequest(async () => {
    const answer = await post("code", { email });
    return answer.status === 200 ? { ok: true, data: {} } : { ok: false, failure: failure(answer) };
  });
  const askAgain = async () => (await app.request(email)).enterCode;
  const miss = async () => app.answered(email, failure(await post("verify", { email, code: wrongCode() })));

  assert.equal(await askAgain(), true);
  assert.equal(await askAgain(), true);
  for (let i = 0; i < 6; i++) await miss();
  assert.equal(await askAgain(), false);
  world.now += 61 * S;
  assert.equal(await askAgain(), true, "a new code was sent");
  assert.equal(await askAgain(), true, "and the cooldown after it leads to the code page again");
});

/** App 自己的请求函数接到真实的解锁和详情接口上;loseAnswer 让接口照常执行,但 App 收不到回答 */
async function appWithRealRoutes() {
  const api = await import(new URL("../mobile/src/lib/api.ts", SRC).href);
  const { detailLoad } = await import(new URL("../mobile/src/lib/detail.ts", SRC).href);
  const unlockRoute = await load("app/api/unlock/route.ts");
  const itemRoute = await load("app/api/items/[id]/route.ts");
  const net = { loseAnswer: false };
  const fetchRoutes = async (url: string | URL | Request, init?: RequestInit) => {
    const { pathname } = new URL(String(url));
    const req = new Request(`http://x${pathname}`, { method: init?.method, body: init?.body });
    const res: Response = pathname === "/api/unlock" ? await unlockRoute.POST(req) : await itemRoute.GET(req, { params: Promise.resolve({ id: pathname.split("/").at(-1) }) });
    if (net.loseAnswer) throw new TypeError("connection lost");
    return res;
  };
  const access = async (id: string) => detailLoad(await api.fetchItem(id), null, undefined).access?.status;
  return { net, fetchRoutes, unlock: api.unlockItem as (id: string) => Promise<{ ok: boolean; failure?: { kind: string; code?: string } }>, access };
}

test("an unlock whose answer got lost: the app shows it as unlocked, and tapping again spends nothing more", async (t) => {
  const { net, fetchRoutes, unlock, access } = await appWithRealRoutes();
  t.mock.method(globalThis, "fetch", fetchRoutes);
  await post("code", { email: "new@example.com" });
  await post("verify", { email: "new@example.com", code: lastCode(), password: "password-1" });
  const me = world.users.at(-1)!;
  assert.equal(await access("tplA"), "locked");
  net.loseAnswer = true;
  assert.equal((await unlock("tplA")).failure?.kind, "unreachable");
  assert.equal(me.free_item_id, "tplA", "the server did spend it");
  net.loseAnswer = false;
  assert.equal(await access("tplA"), "open");
  assert.equal((await unlock("tplA")).ok, true);
  assert.equal(me.free_item_id, "tplA");
  assert.equal((await unlock("tplB")).failure?.code, "freeUsed");
  assert.equal(await access("tplB"), "locked");
});

test("two unlock requests for one template at the same moment both succeed and spend one", async (t) => {
  const { fetchRoutes, unlock } = await appWithRealRoutes();
  t.mock.method(globalThis, "fetch", fetchRoutes);
  await post("code", { email: "new@example.com" });
  await post("verify", { email: "new@example.com", code: lastCode(), password: "password-1" });
  assert.deepEqual((await Promise.all([unlock("tplA"), unlock("tplA")])).map((r) => r.ok), [true, true]);
  assert.equal(world.users.at(-1)!.free_item_id, "tplA");
});

const REGISTERED = "friend@example.com";
const NEW = "new@example.com";
const ask = (email: string) => post("code", { email });
const miss = (email: string, ip = IP) => post("verify", { email, code: "wrong" }, ip);
async function times<T>(n: number, run: () => Promise<T>) {
  const answers: T[] = [];
  for (let i = 0; i < n; i++) answers.push(await run());
  return answers;
}
const many = (n: number, code: string) => Array<string>(n).fill(code);

/** 外人能对一个邮箱做的事,和每一步该得到的回答 */
const PROBES: Record<string, { run: (email: string) => Promise<Awaited<ReturnType<typeof post>>[]>; expected: string[] }> = {
  "asking for a code twice in a row": { run: (email) => times(2, () => ask(email)), expected: ["ok", "codeCooldown"] },
  "asking every 61 seconds until the hourly limit": {
    run: (email) => times(11, () => ((world.now += 61 * S), ask(email))),
    expected: [...many(10, "ok"), "tooManyCodes"],
  },
  "one wrong code": { run: async (email) => [await ask(email), await miss(email)], expected: ["ok", "wrongCode"] },
  "seven wrong codes, then one from another network": {
    run: async (email) => [await ask(email), ...(await times(7, () => miss(email))), await miss(email, "10.0.0.2")],
    expected: ["ok", ...many(5, "wrongCode"), ...many(2, "tooManyAttempts"), "codeExpired"],
  },
  "a wrong code after the code ran out": { run: async (email) => [await ask(email), ((world.now += 601 * S), await miss(email))], expected: ["ok", "codeExpired"] },
  "submitting without asking for a code": { run: async (email) => [await miss(email)], expected: ["codeExpired"] },
  "submitting a short password without asking for a code": {
    run: async (email) => [await post("verify", { email, code: "123456", password: "short" })],
    expected: ["passwordTooShort"],
  },
  "a wrong code with a wrong invite code": {
    run: async (email) => [await ask(email), await post("verify", { email, code: "wrong", invite: "WRNGCDE2", password: "password-1" })],
    expected: ["ok", "wrongCode"],
  },
  "the mail server failing, then asking and submitting again": {
    run: async (email) => {
      world.mailDown = true;
      const failed = [await ask(email), await miss(email)];
      world.mailDown = false;
      return [...failed, await ask(email)];
    },
    expected: ["mailFailed", "codeExpired", "ok"],
  },
};
for (const [name, { run, expected }] of Object.entries(PROBES)) {
  test(`the owner's, a registered and a new address get the same answers: ${name}`, async (t) => {
    t.mock.method(console, "error", () => {});
    const start = { ...world };
    const answers = [];
    for (const email of [NEW, REGISTERED, ADMIN]) {
      Object.assign(world, { ...start, users: [...start.users], codes: new Map(), sends: [], failures: new Map() });
      answers.push(await run(email));
    }
    const [fresh, registered, owner] = answers;
    assert.deepEqual(fresh.map((a) => a.code ?? "ok"), expected);
    assert.deepEqual(registered, fresh);
    assert.deepEqual(owner, fresh);
  });
}

test("even the right code does not sign the owner in or create an account, and reads as a wrong one", async (t) => {
  const random = t.mock.method(crypto, "randomInt", () => 123456);
  syncBuiltinESMExports();
  t.after(() => {
    random.mock.restore();
    syncBuiltinESMExports();
  });
  const enter = (email: string, extra = {}) => post("verify", { email, code: "123456", ...extra });
  await ask(NEW);
  assert.equal((await enter(NEW)).isNew, true, "123456 is the right code");
  world.cookies.clear();

  const refused = { status: 400, error: E.wrongCode, code: "wrongCode" };
  await ask(ADMIN);
  assert.deepEqual(await enter(ADMIN), refused);
  assert.deepEqual(await enter(ADMIN, { invite: "WRNGCDE2", password: "password-1" }), refused);
  assert.ok(!world.users.some((u) => u.email === ADMIN));
  addUser(ADMIN);
  assert.deepEqual(await enter(ADMIN, { client: "app" }), refused);
  assert.equal(world.cookies.has("dv_session"), false);
});

test("someone else missing the owner's code on another network does not stop the owner's password login", async () => {
  await ask(ADMIN);
  const stranger = await times(7, () => miss(ADMIN, "10.0.0.9"));
  assert.equal(stranger.at(-1)!.code, "tooManyAttempts");
  assert.deepEqual(await post("login", { email: ADMIN, password: "admin-test-password" }), { status: 200, ok: true, isAdmin: true });
  assert.ok(world.cookies.get("dv_session"));
});

test("the owner is told by email, in both languages and without a code, that someone asked for one", async () => {
  await ask(ADMIN);
  assert.equal(world.mail.length, 1);
  const { to, subject, text } = world.mail[0];
  assert.equal(to, ADMIN);
  assert.doesNotMatch(subject + text, /\d/);
  assert.match(subject, /^有人想用验证码登录.* \/ Someone tried to log in/);
  assert.match(text, /^有人在登录页输入了这个邮箱[^]*请用密码登录[^]*Someone entered this email[^]*log in with your password/);
});

test("the code login says it creates an account for an address that has none; the password login does not", () => {
  for (const locale of ["en", "zh"] as const) {
    const form = (initialMode: "code" | "signin") =>
      renderToStaticMarkup(createElement(LocaleProvider, { locale }, createElement(LoginForm, { next: "/account", initialMode, inviteLink: null }))).replaceAll("&#x27;", "'");
    const sentence = messages[locale].login.codeCreatesAccount;
    assert.ok(form("code").includes(sentence), locale);
    assert.ok(!form("signin").includes(sentence), locale);
  }
});

test("pasting a whole invite link into the invite box leaves the 8-character code", async () => {
  for (const text of ["https://design-vault.example/?ref=GDFRND22", "Join me: https://design-vault.example/?lang=en&ref=gdfrnd22", " gdfrnd22 "]) {
    world.paste = { into: T.invite, text };
    const html = await loginPage();
    assert.equal(world.paste, null, "the box is on the page");
    assert.match(html, /<input[^>]* value="GDFRND22"/, text);
  }
});
