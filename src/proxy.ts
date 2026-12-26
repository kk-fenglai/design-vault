import { type NextRequest, NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import { LOCALE_COOKIE } from "@/lib/i18n";
import { LOCALE_COOKIE_OPTIONS, localeFromUrl } from "@/lib/request-locale";
import { legacyRedirect } from "@/lib/site-url";

/**
 * 0. 从旧的 vercel.app 域名打开页面:308 到 SITE_URL 的同一路径。/api/、/files/ 不经过这里,旧版手机 App 照常能用。
 *    浏览器只记 1 小时,以后再改域名时不会一直跳到上一个
 * 1. /admin…:不是站长就改写到一个不存在的地址,返回的 404 和随便乱输的地址一模一样,访客看不出这里有后台
 *    (只在后台布局里 notFound() 不够:那种 404 带着路由结构,能和普通 404 区分开)。后台页面里的 requireAdmin() 是第二道防线
 * 2. ?lang=zh / ?lang=en:用地址指定语言,并记进 cookie,之后的站内跳转、刷新、接口都用它(规则见 lib/request-locale.ts)。
 *    爬虫和 AI 不带 cookie 和浏览器语言,没有这个就只能看到英文版;sitemap 和 hreflang 里的中文地址就是 ?lang=zh。
 *    没有 ?lang 时这里什么都不写,由 getLocale() 按 cookie 和浏览器语言判断。
 *    /admin 也走同一套,否则带 ?lang 时它的 404 和乱输的地址语言不同。
 */
export async function proxy(req: NextRequest) {
  const { pathname, search, searchParams } = req.nextUrl;
  const moved = legacyRedirect(req.headers.get("host"), pathname + search);
  if (moved) return NextResponse.redirect(moved, { status: 308, headers: { "cache-control": "max-age=3600" } });

  const { locale, save } = localeFromUrl(searchParams.get("lang"), req.cookies.get(LOCALE_COOKIE)?.value, req.headers);
  const headers = new Headers(req.headers);
  // 客户端自己伪造的 x-lang 一律丢掉,只认地址里的参数
  headers.delete("x-lang");
  if (locale) headers.set("x-lang", locale);

  const isAdminPath = pathname === "/admin" || pathname.startsWith("/admin/");
  const hidden = isAdminPath && !(await isAdminRequest(req));
  const res = hidden ? NextResponse.rewrite(new URL("/__not-found", req.url), { request: { headers } }) : NextResponse.next({ request: { headers } });
  if (locale && save) {
    res.cookies.set(LOCALE_COOKIE, locale, LOCALE_COOKIE_OPTIONS);
    res.headers.set("cache-control", "private, no-store");
  }
  return res;
}

// og.png 是可以公开缓存的固定图片,不分语言,不能带上 Set-Cookie
export const config = {
  matcher: ["/admin", "/admin/:path*", "/((?!api/|files/|_next/|admin/|favicon|og.png|robots.txt|sitemap.xml|llms).*)"],
};
