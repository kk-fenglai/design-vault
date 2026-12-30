import { configuredKey } from "@/lib/indexnow";

export const dynamic = "force-dynamic";

/** 搜索引擎读它来确认 IndexNow 通知是本站发的。key 按协议就是公开的;没配时 404 */
export function GET() {
  const key = configuredKey();
  return new Response(key ?? "Not found", { status: key ? 200 : 404, headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });
}
