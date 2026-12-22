import { canAccess, currentUser } from "@/lib/auth";
import { getObject, headObject, itemKey, presignGet } from "@/lib/blob";
import { fileAccess, splitFilesSegment } from "@/lib/draft-files";
import { mimeOf } from "@/lib/mime";
import { licenseException } from "@/lib/site-config";
import { storageFailure } from "@/lib/storage-error";
import { isOwnCover, itemStatus } from "@/lib/store";
import { safeRel } from "@/lib/upload-plan";
import { withLicenseFiles } from "@/lib/zip-license";

type Ctx = { params: Promise<{ id: string; path: string[] }> };

/** 超过这个大小的非 HTML 文件跳转到对象存储的签名地址(Vercel 函数响应不能超过 4.5MB) */
const PROXY_MAX_BYTES = 4 * 1024 * 1024;

function decode(segment: string) {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

/** 整站源码包和 3D 模型属于"拿走"的内容,要解锁才能下载;预览页面、站点资源、封面和媒体保持公开 */
const LOCKED = /^(source(-[a-z0-9]+)?\.zip|model(-[a-z0-9]+)?\.[a-z0-9]+)$/i;

/**
 * 缓存策略:
 * - HTML 每次都向服务器确认(ETag 没变就回 304,几乎不传数据),替换预览后立刻生效
 * - 封面每次上传都换新文件名,可以缓存一年
 * - 需要解锁的文件(源码包、3D 模型)只让浏览器缓存(private),不能让 CDN 缓存后发给没解锁的人
 * - 其他资源(站点里的图片、脚本、视频)缓存 1 小时,过期后再用 ETag 确认
 */
function cacheControl(rel: string, isHtml: boolean) {
  if (isHtml) return "no-cache";
  if (isOwnCover(rel) && rel.startsWith("cover-")) return "public, max-age=31536000, immutable";
  if (LOCKED.test(rel)) return "private, max-age=3600";
  return "public, max-age=3600, stale-while-revalidate=86400";
}

// 所有文件都带沙箱 CSP:HTML 和 SVG(可内嵌脚本)直接打开时也拿不到本站的同源权限;对图片、视频等无影响
const SANDBOX = "sandbox allow-scripts allow-forms allow-popups allow-modals allow-pointer-lock";

const DENIED = { 403: "Forbidden", 404: "Not found", 503: "Service unavailable" } as const;

/** 托管上传的文件:先判断能不能看(草稿只有站长能看,见 lib/draft-files.ts),再取文件 */
export async function GET(req: Request, { params }: Ctx) {
  const { id, path } = await params;
  const { segment, rest } = splitFilesSegment(path.map(decode));
  const rel = safeRel(rest.join("/"));
  if (!rel || !/^[a-zA-Z0-9_-]+$/.test(id)) return new Response("Not found", { status: 404 });
  const locked = LOCKED.test(rel);
  // 和状态查询同时发出,已发布的模板不用多等一个来回;没通过判断时结果直接丢掉
  const firstHead = headObject(itemKey(id, rel));
  firstHead.catch(() => {});
  const access = await fileAccess({
    id,
    segment,
    locked,
    secret: process.env.SESSION_SECRET,
    status: () => itemStatus(id),
    viewer: async () => {
      const user = await currentUser();
      return { isAdmin: Boolean(user?.isAdmin), canAccess: canAccess(user, id) };
    },
  });
  // 拒绝也必须是 private / no-store:公共缓存把 200 或 302 存下来再发给别人,就会把源码包和模型漏出去
  if (!access.ok) return new Response(DENIED[access.status], { status: access.status, headers: { "cache-control": "private, no-store", vary: "cookie" } });

  const res = await serveFile(req, id, rel, locked, firstHead);
  if (access.noStore) {
    res.headers.set("cache-control", "private, no-store");
    res.headers.set("vary", "cookie");
    // 预览页去取外站素材时,不把带签名的完整地址放进 Referer
    res.headers.set("referrer-policy", "strict-origin");
  }
  return res;
}

async function serveFile(req: Request, id: string, rel: string, lockedFile: boolean, firstHead: ReturnType<typeof headObject>) {
  try {
    let head = await firstHead;
    // 目录地址(如 site/about/)回退到其中的 index.html
    if (!head && !/\.[a-z0-9]+$/i.test(rel)) {
      rel = `${rel}/index.html`;
      head = await headObject(itemKey(id, rel));
    }
    if (!head) return new Response("Not found", { status: 404 });

    const name = rel.split("/").pop()!;
    const isHtml = /\.html?$/i.test(rel);
    const contentType = mimeOf(rel);

    // 有许可例外的模板(如仅限个人学习使用):整站 zip 现场加入 LICENSE / NOTICE 再返回。
    // 超过函数响应上限的 zip 只能走下面的跳转,拿到的是原包;详情页的许可说明里另有 LICENSE / NOTICE 单独下载
    if (/^source(-[a-z0-9]+)?\.zip$/i.test(name) && licenseException(id) && head.size <= PROXY_MAX_BYTES) {
      const original = new Uint8Array(await new Response(await getObject(itemKey(id, rel))).arrayBuffer());
      const zip = withLicenseFiles(id, original);
      if (zip) {
        const etag = `W/"lic-${(head.etag || `${head.size.toString(36)}-${head.lastModified.getTime().toString(36)}`).replace(/"/g, "")}"`;
        const headers: Record<string, string> = {
          "content-type": contentType,
          "cache-control": cacheControl(name, false),
          vary: "cookie",
          etag,
          "last-modified": head.lastModified.toUTCString(),
          "access-control-allow-origin": "*",
          "content-security-policy": SANDBOX,
        };
        if (req.headers.get("if-none-match") === etag) return new Response(null, { status: 304, headers });
        headers["content-length"] = String(zip.byteLength);
        return new Response(new Blob([zip]), { headers });
      }
    }

    // 大文件(视频、模型、大脚本)交给对象存储直接返回,Range 也由它处理
    if (!isHtml && head.size > PROXY_MAX_BYTES) {
      const redirectHeaders: Record<string, string> = {
        location: await presignGet(itemKey(id, rel), contentType),
        // 源码包和模型的跳转不能进共享缓存;签名地址本身一小时过期
        "cache-control": lockedFile ? "private, no-store" : "private, max-age=300",
        // 沙箱预览页(origin null)用 fetch / 模块脚本加载大文件时,跳转这一步也要过 CORS 检查
        "access-control-allow-origin": "*",
      };
      if (lockedFile) redirectHeaders.vary = "cookie";
      return new Response(null, { status: 302, headers: redirectHeaders });
    }

    const etag = head.etag || `"${head.size.toString(36)}-${head.lastModified.getTime().toString(36)}"`;
    const headers: Record<string, string> = {
      "content-type": contentType,
      "cache-control": cacheControl(name, isHtml),
      etag,
      "last-modified": head.lastModified.toUTCString(),
      "accept-ranges": "bytes",
      // 沙箱页面是 opaque origin,模块脚本/字体跨源加载需要 CORS
      "access-control-allow-origin": "*",
      "content-security-policy": SANDBOX,
    };
    // 预览用的模板 HTML 不进搜索结果(内容在 /t/<id> 详情页),避免重复的薄页面;图片等资源照常可抓
    if (isHtml) headers["x-robots-tag"] = "noindex";
    if (LOCKED.test(name)) headers.vary = "cookie";

    if (req.headers.get("if-none-match") === etag) {
      return new Response(null, { status: 304, headers });
    }

    const size = head.size;
    const range = req.headers.get("range")?.match(/bytes=(\d*)-(\d*)/);
    if (range && (range[1] || range[2])) {
      const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
      const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
      if (start >= size || start > end) {
        return new Response(null, { status: 416, headers: { "content-range": `bytes */${size}` } });
      }
      headers["content-range"] = `bytes ${start}-${end}/${size}`;
      headers["content-length"] = String(end - start + 1);
      return new Response(await getObject(itemKey(id, rel), { start, end }), { status: 206, headers });
    }

    headers["content-length"] = String(size);
    return new Response(await getObject(itemKey(id, rel)), { headers });
  } catch (err) {
    return storageFailure(err, itemKey(id, rel));
  }
}
