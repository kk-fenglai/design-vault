// 模板页有变化时通知 IndexNow(https://www.indexnow.org/documentation),由它转给 Bing 等搜索引擎。
// 只用带扩展名的相对导入:scripts/ 里的脚本在 Node 里直接导入本文件
import { siteUrl } from "./site-url.ts";
import type { ItemSummary, VaultItem } from "./types.ts";

const ENDPOINT = "https://api.indexnow.org/indexnow";
/** 协议规定一次最多 10,000 个网址 */
const BATCH = 10_000;
/** 协议要求能从本站读到 key。放在根目录,才能证明全站的网址都归我们 */
export const KEY_PATH = "/indexnow-key.txt";

const validKey = (key: string | undefined) => {
  const trimmed = key?.trim() ?? "";
  return /^[A-Za-z0-9-]{8,128}$/.test(trimmed) ? trimmed : null;
};

/** 环境变量里的 key;没填或格式不对都当作没开 */
export const configuredKey = () => validKey(process.env.INDEXNOW_KEY);

/** 只有生产环境、并且填了 https 的 SITE_URL 才返回地址。预览部署和本机不能替正式域名发通知 */
export function productionOrigin() {
  if (process.env.VERCEL_ENV !== "production" || !process.env.SITE_URL?.trim()) return null;
  try {
    const origin = siteUrl();
    return origin.startsWith("https://") ? origin : null;
  } catch {
    return null; // SITE_URL 写错了
  }
}

/** 脚本在 GitHub Actions 里跑,没有网站的环境变量:从线上读 key,顺便确认搜索引擎也读得到 */
export async function liveKey(origin: string) {
  try {
    const res = await fetch(origin + KEY_PATH, { signal: AbortSignal.timeout(10_000) });
    return res.ok ? validKey(await res.text()) : null;
  } catch {
    return null;
  }
}

/** 提交网址,返回每批的状态码;200 和 202 都算收到。网络出错会抛 */
export async function submitUrls(urls: string[], { origin, key }: { origin: string; key: string }) {
  const statuses: number[] = [];
  for (let i = 0; i < urls.length; i += BATCH) {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "content-type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: new URL(origin).host, key, keyLocation: origin + KEY_PATH, urlList: urls.slice(i, i + BATCH) }),
      signal: AbortSignal.timeout(10_000),
    });
    statuses.push(res.status);
  }
  return statuses;
}

type Page = Pick<ItemSummary, "status" | "title" | "titleZh" | "description" | "descriptionZh" | "tags" | "tagsZh" | "scope" | "category" | "kind" | "entry" | "cover" | "model"> & Partial<Pick<VaultItem, "prompt" | "source">>;

/** 访客和搜索引擎看得到的内容有没有变。草稿之间的改动、只改精选都不算,重复提交没变的网址会被 IndexNow 限制 */
export function pageChanged(before: Page, after: Page) {
  if (before.status !== "published" && after.status !== "published") return false;
  const visible = (i: Page) =>
    JSON.stringify([i.status, i.title, i.titleZh, i.description, i.descriptionZh, i.tags, i.tagsZh, i.scope, i.category, i.kind, i.entry, i.cover, i.model, Boolean(i.prompt), i.source?.lang]);
  return visible(before) !== visible(after);
}

/**
 * 通知这些模板页(中英文两个网址)有变化,发布、更新、下架、删除都用它。只传已发布或刚下架的模板。
 * 不是生产环境或没有 key 时什么都不做;失败只记日志,不抛错。网站里放在 after() 里调用
 */
export async function notifyIndexNow(ids: string[], key: string | null = configuredKey()) {
  const origin = productionOrigin();
  if (!origin || !key || !ids.length) return;
  try {
    const urls = ids.flatMap((id) => [`${origin}/t/${id}`, `${origin}/t/${id}?lang=zh`]);
    const failed = (await submitUrls(urls, { origin, key })).filter((s) => s !== 200 && s !== 202);
    if (failed.length) console.error(`IndexNow 通知失败: ${failed.join(", ")}`);
  } catch (err) {
    console.error("IndexNow 通知失败", err);
  }
}

/** 给 scripts/ 里直接改生产库的脚本用;同样不抛错 */
export async function notifyFromScript(ids: string[]) {
  const origin = productionOrigin();
  if (origin) await notifyIndexNow(ids, await liveKey(origin));
}
