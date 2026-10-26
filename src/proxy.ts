import { type NextRequest, NextResponse } from "next/server";

/**
 * ?lang=zh / ?lang=en:用地址指定语言(优先于 cookie)。
 * 爬虫和 AI 不带 cookie,没有这个就只能看到英文版;sitemap 和 hreflang 里的中文地址就是 ?lang=zh。
 */
export function proxy(req: NextRequest) {
  const lang = req.nextUrl.searchParams.get("lang");
  const headers = new Headers(req.headers);
  // 客户端自己伪造的 x-lang 一律丢掉,只认地址里的参数
  headers.delete("x-lang");
  if (lang === "zh" || lang === "en") headers.set("x-lang", lang);
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ["/((?!api/|files/|_next/|admin/(?!login)|favicon|robots.txt|sitemap.xml|llms).*)"],
};
