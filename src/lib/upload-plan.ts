// 上传计划:根据要上传的文件算出它们在对象存储里的路径和条目字段。
// 浏览器先拿计划去直传,提交时服务器用 checkPlan 重新校验客户端交回的计划。
// 只用相对导入,方便单独测试。
import type { ErrorKey } from "./i18n";
import { extOf, mediaTypeOf, mimeOf, MODEL_EXTS } from "./mime";
import { pickEntry } from "./zip-entry";

export const MAX_UPLOAD_BYTES = 100 * 1024 * 1024;
export const MAX_UNZIPPED_BYTES = 300 * 1024 * 1024;
/** 单个 HTML 的上限:HTML 一律经函数返回(带沙箱 CSP),Vercel 函数响应不能超过 4.5MB */
export const MAX_HTML_BYTES = 4 * 1024 * 1024;

export interface UploadRequest {
  /** html / zip / 图片 / 视频 */
  preview?: { name: string; size: number };
  /** 浏览器解压出的 zip 条目(相对 zip 根) */
  siteFiles?: { path: string; size: number }[];
  cover?: { name: string; size: number };
  model?: { name: string; size: number };
}

export interface PlannedFile {
  role: "preview" | "site" | "cover" | "model";
  path: string;
  size: number;
  contentType: string;
}

export interface UploadPlan {
  files: PlannedFile[];
  /** 有 preview 时才有 */
  kind?: "html" | "site" | "media";
  entry?: string;
  file?: string;
  cover?: string;
  coverType?: "image" | "video";
  model?: string;
  modelName?: string;
}

/** 计划不合法;store 把它转成 StoreError,接口按访客语言翻译 */
export class PlanError extends Error {
  readonly key: ErrorKey;
  readonly param: string;
  constructor(key: ErrorKey, param = "") {
    super(key);
    this.key = key;
    this.param = param;
  }
}

/** 规范化相对路径;含 ..、.、空段、绝对路径、反斜杠时返回 null */
export function safeRel(rel: string): string | null {
  if (!rel || rel.startsWith("/") || rel.includes("\\")) return null;
  const parts = rel.split("/");
  if (parts.some((p) => p === "" || p === "." || p === "..")) return null;
  return rel;
}

const isHtml = (path: string) => /\.html?$/i.test(path);

function file(role: PlannedFile["role"], path: string, size: number): PlannedFile {
  if (isHtml(path) && size > MAX_HTML_BYTES) throw new PlanError("htmlTooLarge", path);
  return { role, path, size, contentType: mimeOf(path) };
}

export function planUploads(req: UploadRequest, now = Date.now()): UploadPlan {
  const { preview, siteFiles = [], cover, model } = req;
  if ((preview?.size ?? 0) + (cover?.size ?? 0) + (model?.size ?? 0) > MAX_UPLOAD_BYTES) throw new PlanError("tooLarge");
  const stamp = now.toString(36);
  const plan: UploadPlan = { files: [] };

  if (preview) {
    const ext = extOf(preview.name);
    const media = mediaTypeOf(preview.name);
    if (ext === "html" || ext === "htm") {
      plan.kind = "html";
      plan.entry = plan.file = "index.html";
      plan.files.push(file("preview", "index.html", preview.size));
    } else if (ext === "zip") {
      const names: string[] = [];
      let total = 0;
      for (const f of siteFiles) {
        const rel = safeRel(f.path);
        if (!rel) throw new PlanError("illegalPath", f.path);
        total += f.size;
        if (total > MAX_UNZIPPED_BYTES) throw new PlanError("zipTooLarge");
        names.push(rel);
        plan.files.push(file("site", `site/${rel}`, f.size));
      }
      const entry = pickEntry(names);
      if (!entry) throw new PlanError("zipNoHtml");
      plan.kind = "site";
      plan.file = "source.zip";
      plan.entry = `site/${entry}`;
      plan.files.push(file("preview", "source.zip", preview.size));
    } else if (media) {
      plan.kind = "media";
      plan.file = `media.${ext}`;
      plan.files.push(file("preview", plan.file, preview.size));
      // 没有单独封面时,媒体本身就是封面
      plan.cover = plan.file;
      plan.coverType = media;
    } else {
      throw new PlanError("unsupportedType", ext);
    }
  }

  if (cover) {
    const media = mediaTypeOf(cover.name);
    if (!media) throw new PlanError("coverType");
    // 每次换封面都用新文件名,浏览器可以长期缓存封面而不会看到旧图
    plan.cover = `cover-${stamp}.${extOf(cover.name)}`;
    plan.coverType = media;
    plan.files.push(file("cover", plan.cover, cover.size));
  }

  if (model) {
    const ext = extOf(model.name);
    if (!MODEL_EXTS.includes(ext)) throw new PlanError("modelType", MODEL_EXTS.join(" / "));
    plan.model = `model-${stamp}.${ext}`;
    plan.modelName = model.name;
    plan.files.push(file("model", plan.model, model.size));
  }
  return plan;
}

const FIXED: Record<Exclude<PlannedFile["role"], "site">, RegExp> = {
  preview: /^(index\.html|source\.zip|media\.[a-z0-9]+)$/,
  cover: /^cover-[a-z0-9]+\.[a-z0-9]+$/,
  model: /^model-[a-z0-9]+\.[a-z0-9]+$/,
};

/** 重新校验客户端交回的计划:路径合法、命名与角色相符、字段指向计划里的文件、大小限制 */
export function checkPlan(plan: UploadPlan): void {
  const paths = new Set<string>();
  let total = 0;
  let unzipped = 0;
  for (const f of plan.files) {
    const rel = safeRel(f.path);
    if (!rel) throw new PlanError("illegalPath", f.path);
    const ok = f.role === "site" ? rel.startsWith("site/") : FIXED[f.role]?.test(rel);
    if (!ok) throw new PlanError("illegalPath", f.path);
    if (!Number.isFinite(f.size) || f.size < 0) throw new PlanError("illegalPath", f.path);
    if (isHtml(rel) && f.size > MAX_HTML_BYTES) throw new PlanError("htmlTooLarge", rel);
    if (f.role === "site") unzipped += f.size;
    else total += f.size;
    paths.add(rel);
  }
  if (total > MAX_UPLOAD_BYTES) throw new PlanError("tooLarge");
  if (unzipped > MAX_UNZIPPED_BYTES) throw new PlanError("zipTooLarge");
  for (const ref of [plan.entry, plan.file, plan.cover, plan.model]) {
    if (ref !== undefined && !paths.has(ref)) throw new PlanError("illegalPath", ref);
  }
  if (plan.kind === "site" && (!plan.entry?.startsWith("site/") || plan.file !== "source.zip")) throw new PlanError("illegalPath", plan.entry ?? "");
  if (plan.cover && plan.coverType !== "image" && plan.coverType !== "video") throw new PlanError("coverType");
}
