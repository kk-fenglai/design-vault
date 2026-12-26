/** 换域名之前的正式地址。手机 App 和旧链接还在用,不能让它失效 */
const LEGACY_HOST = "design-vault-chi.vercel.app";

/** 站点对外地址的唯一来源:SITE_URL,没填时用 Vercel 的生产域名,本地是 localhost。漏写 https:// 也认 */
export function siteUrl() {
  const raw = process.env.SITE_URL?.trim() || process.env.VERCEL_PROJECT_PRODUCTION_URL || "http://localhost:3000";
  return new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`).origin;
}

/**
 * 从旧域名打开页面时要跳去的新地址;不用跳返回 null。
 * 只认完整的旧主机名:预览部署也是 *.vercel.app,不能跳。只看 SITE_URL:没填就是还没换域名
 */
export function legacyRedirect(host: string | null, pathAndQuery: string) {
  if (!process.env.SITE_URL?.trim() || host?.toLowerCase() !== LEGACY_HOST) return null;
  const site = siteUrl();
  return new URL(site).host === LEGACY_HOST ? null : site + pathAndQuery;
}
