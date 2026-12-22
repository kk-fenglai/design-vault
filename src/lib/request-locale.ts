import { LOCALE_COOKIE, type Locale } from "./i18n.ts";

/** proxy.ts 和语言切换按钮写的是同一个 cookie;clientMessages() 要在浏览器里读它,所以不能设 httpOnly */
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
