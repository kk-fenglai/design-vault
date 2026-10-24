import { promises as fs } from "node:fs";
import path from "node:path";
import { mimeOf } from "@/lib/mime";
import { isOwnCover, resolveInItem, streamItemFile } from "@/lib/store";

type Ctx = { params: Promise<{ id: string; path: string[] }> };

function decode(segment: string) {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

/**
 * 缓存策略:
 * - HTML 每次都向服务器确认(ETag 没变就回 304,几乎不传数据),替换预览后立刻生效
 * - 封面和 3D 模型每次上传都换新文件名,可以缓存一年
 * - 其他资源(站点里的图片、脚本、视频)缓存 1 小时,过期后再用 ETag 确认
 */
function cacheControl(rel: string, isHtml: boolean) {
  if (isHtml) return "no-cache";
  if (isOwnCover(rel) && rel.startsWith("cover-")) return "public, max-age=31536000, immutable";
  if (/^model-[a-z0-9]+\.[a-z0-9]+$/.test(rel)) return "public, max-age=31536000, immutable";
  return "public, max-age=3600, stale-while-revalidate=86400";
}

/** 托管上传的文件;HTML 以沙箱方式返回,即使直接打开也拿不到本站的同源权限 */
export async function GET(req: Request, { params }: Ctx) {
  const { id, path: parts } = await params;
  const rel = parts.map(decode).join("/");
  let file = resolveInItem(id, rel);
  if (!file) return new Response("Not found", { status: 404 });

  try {
    let stat = await fs.stat(file);
    if (stat.isDirectory()) {
      file = `${file}/index.html`;
      stat = await fs.stat(file);
    }
    const isHtml = /\.html?$/i.test(file);
    const etag = `"${stat.size.toString(36)}-${Math.floor(stat.mtimeMs).toString(36)}"`;
    const headers: Record<string, string> = {
      "content-type": mimeOf(file),
      "cache-control": cacheControl(path.basename(rel), isHtml),
      etag,
      "last-modified": stat.mtime.toUTCString(),
      "accept-ranges": "bytes",
      // 沙箱页面是 opaque origin,模块脚本/字体跨源加载需要 CORS
      "access-control-allow-origin": "*",
    };
    if (isHtml) {
      headers["content-security-policy"] =
        "sandbox allow-scripts allow-forms allow-popups allow-modals allow-pointer-lock";
    }

    if (req.headers.get("if-none-match") === etag) {
      return new Response(null, { status: 304, headers });
    }

    // 视频拖动进度需要 Range
    const size = stat.size;
    const range = req.headers.get("range")?.match(/bytes=(\d*)-(\d*)/);
    if (range && (range[1] || range[2])) {
      const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
      const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
      if (start >= size || start > end) {
        return new Response(null, { status: 416, headers: { "content-range": `bytes */${size}` } });
      }
      headers["content-range"] = `bytes ${start}-${end}/${size}`;
      headers["content-length"] = String(end - start + 1);
      return new Response(streamItemFile(file, { start, end }), { status: 206, headers });
    }

    headers["content-length"] = String(size);
    return new Response(streamItemFile(file), { headers });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
