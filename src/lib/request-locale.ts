import { LOCALE_COOKIE, LOCALES, type Locale, messages } from "./i18n.ts";

/** proxy.ts 和语言切换按钮写的是同一个 cookie;切换按钮在浏览器里写它,所以不能设 httpOnly */
export const LOCALE_COOKIE_OPTIONS = { path: "/", maxAge: 31536000, sameSite: "lax" } as const;

/**
 * 切换按钮:记住选择,去掉地址里的 ?lang=(否则刷新页面又变回去),再重新取整页。
 * refresh 传 router.refresh;router.replace 不会重新取外层布局,顶栏会停在旧语言
 */
export function switchLocale(next: Locale, page: { document: { cookie: string }; location: { href: string }; history: Pick<History, "replaceState"> }, refresh: () => void) {
  const { path, maxAge, sameSite } = LOCALE_COOKIE_OPTIONS;
  page.document.cookie = `${LOCALE_COOKIE}=${next}; path=${path}; max-age=${maxAge}; samesite=${sameSite}`;
  const url = new URL(page.location.href);
  if (url.searchParams.has("lang")) {
    url.searchParams.delete("lang");
    page.history.replaceState(null, "", url);
  }
  refresh();
}

const parseLocale = (value: string | null | undefined): Locale | null => (value === "zh" || value === "en" ? value : null);

const LANGUAGE_RANGE = /^(\*|[a-z]{1,8}(?:-[a-z0-9]{1,8})*)(?:\s*;\s*q=(0(?:\.\d*)?|1(?:\.0*)?))?$/i;

/** 浏览器语言(Accept-Language)里中文和英文谁排在前面;两种都没有返回 null。有一项写错就整个头不算 */
function localeFromBrowser(header: string | null): Locale | null {
  const wanted: { locale: Locale; q: number }[] = [];
  for (const part of (header ?? "").split(",")) {
    const range = part.trim();
    if (!range) continue;
    const match = LANGUAGE_RANGE.exec(range);
    if (!match) return null;
    const locale = parseLocale(match[1].split("-")[0].toLowerCase());
    const q = Number(match[2] ?? 1);
    if (locale && q > 0) wanted.push({ locale, q });
  }
  return wanted.sort((a, b) => b.q - a.q)[0]?.locale ?? null;
}

/**
 * 一次请求用什么语言,页面、接口报错、验证码邮件都用它:x-lang → cookie → 浏览器语言 → 英文。
 * x-lang 在页面请求里是 proxy 按地址 ?lang= 写的;接口不经过 proxy,是手机 App 自己带的界面语言。
 * 按浏览器语言判断的结果不要写进 cookie 或 x-lang:cookie 只记访客选过的,x-lang 会改掉 canonical
 */
export function pickLocale(headers: Headers, cookie: string | undefined): Locale {
  return parseLocale(headers.get("x-lang")) ?? parseLocale(cookie) ?? localeFromBrowser(headers.get("accept-language")) ?? "en";
}

/** 浏览器里取页面正在显示的语言。不能看 cookie:没选过语言的中文浏览器没有 cookie,页面却是中文 */
export function localeOfPage(page: { documentElement: { lang: string } }): Locale {
  return LOCALES.find((locale) => messages[locale].htmlLang === page.documentElement.lang) ?? "en";
}

/**
 * 地址里的 ?lang= 在这次请求里算不算数,要不要记进 cookie。
 * 人打开页面时以地址为准并记住;Next 的后台请求和浏览器预取以已有的选择为准,没选过才看地址。
 * proxy 里看不到 rsc / next-router-prefetch 请求头(Next 会先去掉),只能用 Sec-Fetch-Dest 区分,旧浏览器没有它就看 Accept。
 */
export function localeFromUrl(param: string | null, cookie: string | undefined, headers: Headers): { locale: Locale | null; save: boolean } {
  const wanted = parseLocale(param);
  const chosen = parseLocale(cookie);
  if (!wanted) return { locale: null, save: false };

  const dest = headers.get("sec-fetch-dest");
  const isDocument = dest ? dest === "document" : (headers.get("accept") ?? "").includes("text/html");
  const isPrefetch = (headers.get("sec-purpose") ?? headers.get("purpose") ?? "").includes("prefetch");
  if (chosen && (!isDocument || isPrefetch)) return { locale: null, save: false };
  return { locale: wanted, save: isDocument && wanted !== chosen };
}
