// 把线上 sitemap 里的全部网址(含中文版)一次提交给 IndexNow。默认只列出来,加 --send 才真的发。
// 正式用法是 GitHub Actions 的「IndexNow submit all」;不连数据库,key 从线上的 /indexnow-key.txt 读。
import { liveKey, productionOrigin, submitUrls } from "../src/lib/indexnow.ts";

/** sitemap 里的网址:<loc> 和 hreflang 的 href,去重;别的域名说明 SITE_URL 不对,直接报错 */
export function sitemapUrls(xml, origin) {
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>|<xhtml:link\b[^>]*\bhref="([^"]+)"/g)].map((m) => (m[1] ?? m[2]).trim().replaceAll("&amp;", "&"));
  const foreign = urls.find((url) => new URL(url).origin !== origin);
  if (foreign) throw new Error(`sitemap 里有别的域名的网址:${foreign}`);
  return [...new Set(urls)];
}

/** 返回退出码 */
export async function run({ send, log }) {
  const origin = productionOrigin();
  if (!origin) return log("没有提交:要在生产环境运行,并填好 https 开头的 SITE_URL"), 1;
  const key = await liveKey(origin);
  if (!key) return log(`没有提交:${origin}/indexnow-key.txt 读不到有效的 key。先在 Vercel 填 INDEXNOW_KEY 并重新部署`), 1;
  const res = await fetch(`${origin}/sitemap.xml`, { signal: AbortSignal.timeout(30_000) });
  if (!res.ok) return log(`没有提交:sitemap.xml 返回 ${res.status}`), 1;
  const urls = sitemapUrls(await res.text(), origin);
  if (!urls.length) return log("没有提交:sitemap.xml 里没有网址"), 1;
  log(`${urls.length} 个网址,例如 ${urls.slice(0, 3).join(" ")}`);
  if (!send) return log("只是预览,没有提交"), 0;
  const statuses = await submitUrls(urls, { origin, key });
  log(`IndexNow 返回 ${statuses.join(", ")}(200、202 都表示已收到)`);
  return statuses.every((s) => s === 200 || s === 202) ? 0 : 1;
}

if (import.meta.main) process.exitCode = await run({ send: process.argv.includes("--send"), log: console.log });
