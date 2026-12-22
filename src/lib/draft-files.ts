import { safeEqual, signPayload } from "./session-token.ts";
import type { Status } from "./types.ts";

// 草稿的文件(/files/<id>/…)只有站长能看。
// 后台预览是没有 allow-same-origin 的沙箱 iframe,页面自己请求的图片、脚本、字体、模型不带会话 cookie,
// 所以站长的预览地址在路径里加一段签名:/files/<id>/~<过期>.<签名>/site-…/index.html,相对路径的素材会自动带上它。

/** 过期时间取整到整点,同一小时内地址不变,页面刷新数据时 iframe 不会重新加载;实际有效 1–2 小时 */
const SLOT_MS = 60 * 60 * 1000;

const payload = (id: string, expires: string) => `draft-files:${id}:${expires}`;

export function signFilesSegment(id: string, secret: string, now = Date.now()) {
  const expires = ((Math.floor(now / SLOT_MS) + 2) * SLOT_MS).toString(36);
  return `~${expires}.${signPayload(payload(id, expires), secret)}`;
}

function segmentValid(segment: string, id: string, secret: string, now: number) {
  const [expires, signature, extra] = segment.slice(1).split(".");
  if (!expires || !signature || extra !== undefined || !(parseInt(expires, 36) > now)) return false;
  return safeEqual(signature, signPayload(payload(id, expires), secret));
}

/** 上传的文件名不会以 ~ 开头(见 upload-plan.ts),第一段是 ~ 就一定是签名 */
export function splitFilesSegment(parts: string[]) {
  return parts[0]?.startsWith("~") ? { segment: parts[0], rest: parts.slice(1) } : { segment: null, rest: parts };
}

export type FileAccess =
  /** noStore:草稿的内容,任何缓存都不能留 */
  | { ok: true; noStore: boolean }
  | { ok: false; status: 403 | 404 | 503 };

export interface FileAccessInput {
  id: string;
  /** 地址里的签名段,没有为 null */
  segment: string | null;
  /** 源码包和 3D 模型:要解锁才能下载 */
  locked: boolean;
  secret: string | undefined;
  now?: number;
  /** 只取状态;模板不存在返回 null */
  status: () => Promise<Status | null>;
  /** 当前登录的人;只在需要时才查 */
  viewer: () => Promise<{ isAdmin: boolean; canAccess: boolean }>;
}

/**
 * 能不能给这个文件。草稿对站长以外的人和不存在的模板一样是 404;查不到状态时不放行(503)。
 * 签名段无效一律 404;有效也只管预览素材,源码包和模型仍然要站长本人登录。
 */
export async function fileAccess({ id, segment, locked, secret, now = Date.now(), status, viewer }: FileAccessInput): Promise<FileAccess> {
  if (segment !== null && !(secret && segmentValid(segment, id, secret, now))) return { ok: false, status: 404 };
  try {
    const state = await status();
    if (state === "published") {
      if (locked && !(await viewer()).canAccess) return { ok: false, status: 403 };
      return { ok: true, noStore: segment !== null };
    }
    if (state === null) return { ok: false, status: 404 };
    if (segment !== null && !locked) return { ok: true, noStore: true };
    return (await viewer()).isAdmin ? { ok: true, noStore: true } : { ok: false, status: 404 };
  } catch (err) {
    console.error("fileAccess", id, err);
    return { ok: false, status: 503 };
  }
}
