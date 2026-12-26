import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

// AI 搜索 / 问答引擎的爬虫:显式放行(GEO 的前提是它们能抓到内容)。
// robots.txt 里某个爬虫有专属规则时会忽略 * 规则,所以每组都要带上同样的 disallow。
const AI_BOTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
  "DuckAssistBot",
  "meta-externalagent",
  "Bytespider",
  "Baiduspider",
];

// 不列出 /admin:robots.txt 是公开的,写上等于告诉别人后台在哪;后台对非站长一律 404,本来也抓不到
const DISALLOW = ["/api/"];

// 每次请求现算:构建时(Docker、GitHub Actions)没有 SITE_URL,写死进去会变成 localhost
export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: DISALLOW },
      { userAgent: AI_BOTS, allow: "/", disallow: DISALLOW },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
