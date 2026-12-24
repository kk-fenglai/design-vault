// 登录页截图和检查,由 .github/workflows/login-shots.yml 运行:
//   pnpm build && node scripts/login-shots.mjs <截图目录>
// 自己起 next start(只听 127.0.0.1),登录接口在浏览器里拦住回假的回答。不需要密钥和数据库。
// 浏览器依赖先在 .claude/skills/site-to-template/scripts 里 npm ci。
import { spawn } from "node:child_process";
import { randomBytes } from "node:crypto";
import { existsSync, mkdirSync } from "node:fs";
import { createServer } from "node:net";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { messages } from "../src/lib/i18n.ts";

const out = process.argv[2];
if (!out) throw new Error("用法: node scripts/login-shots.mjs <截图目录>");
mkdirSync(out, { recursive: true });

const EMAIL = "test@gmail.com";
const INVITE = "K7Q2M9XD";
const INVITE_LINK = `https://design-vault.example/?ref=${INVITE}`;
const LOCALES = ["zh", "en"];
const WIDTHS = [390, 1280];
const SHOTS = ["code-email", "code-enter", "signup-invite"];

const listen = () => new Promise((resolve) => { const s = createServer(); s.listen(0, "127.0.0.1", () => resolve(s)); });
const random = () => randomBytes(24).toString("hex");
const problems = [];
const check = (ok, what) => { if (!ok) { problems.push(what); console.log(`::error::${what}`); } };

// 假的数据库地址:没登录时登录页不该查库,有人连上来就算失败
let dbConnections = 0;
const db = await listen();
db.on("connection", (socket) => { dbConnections++; socket.destroy(); });

const free = await listen();
const { port } = free.address();
await new Promise((resolve) => free.close(resolve));
const base = `http://127.0.0.1:${port}`;

const next = fileURLToPath(new URL("../node_modules/next/dist/bin/next", import.meta.url));
const server = spawn(process.execPath, [next, "start", "-H", "127.0.0.1", "-p", String(port)], {
  cwd: fileURLToPath(new URL("..", import.meta.url)),
  detached: true,
  stdio: ["ignore", "inherit", "inherit"],
  env: {
    PATH: process.env.PATH,
    HOME: process.env.HOME,
    NODE_ENV: "production",
    NEXT_TELEMETRY_DISABLED: "1",
    SITE_URL: base,
    SESSION_SECRET: random(),
    ADMIN_EMAIL: "owner@example.com",
    ADMIN_PASSWORD: random(),
    DATABASE_URL: `postgres://fake:${random()}@127.0.0.1:${db.address().port}/fake`,
  },
});
let exited = false;
server.on("exit", () => { exited = true; });
const stopServer = () => { try { process.kill(-server.pid, "SIGKILL"); } catch {} };
process.on("exit", stopServer);

async function serverReady() {
  for (let i = 0; i < 60 && !exited; i++) {
    const res = await fetch(`${base}/login`, { signal: AbortSignal.timeout(5000) }).catch(() => null);
    if (res?.ok) return;
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error("网站没起来,或 /login 打不开");
}

async function shoot(browser, locale, width) {
  const t = messages[locale].login;
  const where = `${locale} ${width}`;
  const context = await browser.newContext({ viewport: { width, height: 844 }, reducedMotion: "reduce", permissions: ["clipboard-read", "clipboard-write"] });
  context.setDefaultTimeout(10_000);
  const sent = [];
  await context.route("**/*", (route) => {
    const req = route.request();
    const url = new URL(req.url());
    if (url.origin === base && url.pathname.startsWith("/api/auth/")) {
      sent.push({ path: url.pathname, body: req.postDataJSON() });
      return route.fulfill({ json: { ok: true } });
    }
    // 站内链接会预取别的页面,那些页面要查库,也拦掉
    const allowed = url.origin === base && (url.pathname === "/login" || url.pathname.startsWith("/_next/"));
    return allowed ? route.continue() : route.abort();
  });
  const page = await context.newPage();

  const open = async (query) => {
    await page.goto(`${base}/login?lang=${locale}${query}`);
    // React 接管之后才能操作,否则填的内容会丢
    await page.waitForFunction(() => { const el = document.querySelector('form input[type="email"]'); return el && Object.keys(el).some((k) => k.startsWith("__reactProps")); });
    await page.evaluate(() => document.fonts.ready);
  };
  const shot = async (name) => {
    const wide = await page.evaluate(() => {
      const width = document.documentElement.clientWidth;
      // main 设了 overflow-x-hidden,只看整页宽度查不出表单被切掉
      const cut = [...document.querySelectorAll("form, form *")].filter((el) => { const r = el.getBoundingClientRect(); return r.width > 0 && (r.left < -0.5 || r.right > width + 0.5); });
      return { scroll: document.documentElement.scrollWidth - width, cut: cut.map((el) => el.outerHTML.slice(0, 80)) };
    });
    check(wide.scroll <= 0 && wide.cut.length === 0, `${where} ${name}:页面左右放不下 ${JSON.stringify(wide)}`);
    await page.screenshot({ path: path.join(out, `${name}-${locale}-${width}.png`) });
  };
  const sentenceShown = async (name) => {
    const sentence = page.getByText(t.codeCreatesAccount, { exact: true });
    const seen = (await sentence.count()) === 1 && (await sentence.evaluate((el) => {
      const r = el.getBoundingClientRect();
      const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      return r.top >= 0 && r.bottom <= innerHeight && (top === el || el.contains(top)) && el.checkVisibility({ opacityProperty: true, visibilityProperty: true });
    }));
    check(seen, `${where} ${name}:看不到「${t.codeCreatesAccount}」`);
  };
  const submit = () => page.locator('form button[type="submit"]').click();

  try {
    await open("");
    await page.getByRole("button", { name: t.forgot, exact: true }).click();
    await page.getByRole("heading", { name: t.codeTitle, exact: true }).waitFor();
    await page.getByPlaceholder(t.email, { exact: true }).fill(EMAIL);
    await sentenceShown("code-email");
    await shot("code-email");
    await submit();
    await page.getByPlaceholder(t.code, { exact: true }).fill("123456");
    await sentenceShown("code-enter");
    await shot("code-enter");

    await open("&mode=signup");
    await page.getByPlaceholder(t.email, { exact: true }).fill(EMAIL);
    await page.getByPlaceholder(t.newPassword, { exact: true }).fill("test1234");
    await page.evaluate((text) => navigator.clipboard.writeText(text), INVITE_LINK);
    const invite = page.getByPlaceholder(t.invite, { exact: true });
    await invite.focus();
    await page.keyboard.press("Control+V");
    await page.waitForFunction((el) => el.value !== "", await invite.elementHandle());
    const value = await invite.inputValue();
    check(value === INVITE, `${where}:粘贴整条邀请链接后框里是「${value}」,应该是 ${INVITE}`);
    await shot("signup-invite");
    sent.length = 0;
    await submit();
    await page.getByPlaceholder(t.code, { exact: true }).waitFor();
    check(sent.length === 1 && sent[0].path === "/api/auth/code" && sent[0].body.invite === INVITE, `${where}:发出去的是 ${JSON.stringify(sent)},邀请码应该是 ${INVITE}`);
  } finally {
    await context.close();
  }
}

let browser;
try {
  await serverReady();
  const { launch } = await import("../.claude/skills/site-to-template/scripts/gate/launch.mjs");
  browser = await launch();
  for (const locale of LOCALES) {
    for (const width of WIDTHS) await shoot(browser, locale, width).catch((err) => check(false, `${locale} ${width}:${err.message}`));
  }
} catch (err) {
  check(false, err.message);
} finally {
  await browser?.close();
  stopServer();
  db.close();
}
const missing = LOCALES.flatMap((l) => WIDTHS.flatMap((w) => SHOTS.map((s) => `${s}-${l}-${w}.png`))).filter((file) => !existsSync(path.join(out, file)));
check(missing.length === 0, `少了截图:${missing.join("、")}`);
check(dbConnections === 0, `登录页连了 ${dbConnections} 次数据库`);
console.log(problems.length ? `不通过:${problems.length} 处` : "12 张截图,全部通过");
process.exit(problems.length ? 1 : 0);
