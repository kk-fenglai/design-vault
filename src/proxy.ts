import { type NextRequest, NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";

/**
 * 1. /admin…:不是站长就改写到一个不存在的地址,返回的 404 和随便乱输的地址一模一样,访客看不出这里有后台
 *    (只在后台布局里 notFound() 不够:那种 404 带着路由结构,能和普通 404 区分开)。后台页面里的 requireAdmin() 是第二道防线
 * 2. ?lang=zh / ?lang=en:用地址指定语言(优先于 cookie)。
 *    爬虫和 AI 不带 cookie,没有这个就只能看到英文版;sitemap 和 hreflang 里的中文地址就是 ?lang=zh。
 */
export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    if (await isAdminRequest(req)) return NextResponse.next();
    return NextResponse.rewrite(new URL("/__not-found", req.url));
  }

  const lang = req.nextUrl.searchParams.get("lang");
  const headers = new Headers(req.headers);
  // 客户端自己伪造的 x-lang 一律丢掉,只认地址里的参数
  headers.delete("x-lang");
  if (lang === "zh" || lang === "en") headers.set("x-lang", lang);
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/((?!api/|files/|_next/|admin/|favicon|robots.txt|sitemap.xml|llms).*)"],
};
