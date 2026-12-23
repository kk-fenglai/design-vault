"use client";

import { unzipSync } from "fflate";
import type { UploadPlan } from "@/lib/upload-plan";
import { checkZip, MAX_UNZIPPED_BYTES, PlanError } from "@/lib/upload-plan";
import { runPool } from "@/lib/upload-pool";
import { SKIP_ZIP_ENTRY } from "@/lib/zip-entry";
import { clientMessages, requestJson } from "./ui";

// 浏览器直传:向 /api/uploads 申请预签名地址,文件直接 PUT 到对象存储,不经过 Vercel 函数(单次请求上限 4.5MB)

const CONCURRENCY = 6;

export interface DirectInputs {
  preview?: File;
  cover?: File;
  model?: File;
}

type Signed = { itemId: string; plan: UploadPlan; urls: { path: string; url: string }[] };

function put(url: string, body: Blob, contentType: string, signal: AbortSignal, onBytes: (loaded: number) => void) {
  return new Promise<void>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("PUT", url);
    xhr.setRequestHeader("content-type", contentType);
    xhr.upload.onprogress = (e) => onBytes(e.loaded);
    xhr.onload = () =>
      xhr.status >= 200 && xhr.status < 300
        ? resolve()
        : reject(new Error(clientMessages().admin.uploadFailedStatus(xhr.status)));
    xhr.onerror = () => reject(new Error(clientMessages().admin.networkError));
    xhr.onabort = () => reject(signal.reason);
    signal.addEventListener("abort", () => xhr.abort(), { once: true });
    xhr.send(body);
  });
}

/** 有敏感文件就拒绝整个 zip,在上传任何东西之前 */
async function rejectSensitiveZip(file: File) {
  try {
    await checkZip(file.size, async (start, end) => new Uint8Array(await file.slice(start, end).arrayBuffer()));
  } catch (err) {
    if (err instanceof PlanError) throw new Error(clientMessages().errors[err.key].replace("{0}", () => err.param));
    throw err;
  }
}

/** 浏览器里解压 zip,返回 相对路径 → 内容 */
async function unzip(file: File) {
  let total = 0;
  return unzipSync(new Uint8Array(await file.arrayBuffer()), {
    filter: (f) => {
      if (SKIP_ZIP_ENTRY.test(f.name)) return false;
      total += f.originalSize;
      if (total > MAX_UNZIPPED_BYTES) throw new Error(clientMessages().errors.zipTooLarge);
      return true;
    },
  });
}

/**
 * 直传预览(html / zip / 媒体)、封面、3D 模型;itemId 不传表示新建。
 * 全部传完返回 { itemId, plan },交给 POST /api/items 或 PUT /api/items/[id]/files;没有文件返回 null。
 */
export async function uploadDirect(
  itemId: string | undefined,
  inputs: DirectInputs,
  onProgress?: (ratio: number) => void,
): Promise<{ itemId: string; plan: UploadPlan } | null> {
  const { preview, cover, model } = inputs;
  if (!preview && !cover && !model) return null;

  for (const file of [preview, model]) if (file && /\.zip$/i.test(file.name)) await rejectSensitiveZip(file);
  const isZip = preview && /\.zip$/i.test(preview.name);
  const entries = isZip ? await unzip(preview) : {};
  const signed = await requestJson<Signed>("/api/uploads", "POST", {
    itemId,
    preview: preview && { name: preview.name, size: preview.size },
    siteFiles: isZip ? Object.entries(entries).map(([path, data]) => ({ path, size: data.length })) : undefined,
    cover: cover && { name: cover.name, size: cover.size },
    model: model && { name: model.name, size: model.size },
  });

  // 计划里每个路径对应的内容
  const bodyOf = (role: string, path: string): Blob => {
    // site-<时间>/<zip 内路径>
    if (role === "site") return new Blob([entries[path.slice(path.indexOf("/") + 1)] as BlobPart]);
    if (role === "cover") return cover!;
    if (role === "model") return model!;
    return preview!;
  };
  const urlOf = new Map(signed.urls.map((u) => [u.path, u.url]));
  const files = signed.plan.files;
  const total = files.reduce((sum, f) => sum + f.size, 0) || 1;
  const loaded = new Map<string, number>();
  const report = () => onProgress?.([...loaded.values()].reduce((a, b) => a + b, 0) / total);

  try {
    await runPool(files, CONCURRENCY, async (f, signal) => {
      await put(urlOf.get(f.path)!, bodyOf(f.role, f.path), f.contentType, signal, (n) => {
        loaded.set(f.path, n);
        report();
      });
      loaded.set(f.path, f.size);
      report();
    });
  } catch (err) {
    // 只清这次新传的;替换时线上在用的旧文件由服务端保护(unusedUploads)
    await requestJson("/api/uploads/abort", "POST", { itemId: signed.itemId, files: files.map((f) => f.path) }).catch(() => {});
    throw err;
  }
  return { itemId: signed.itemId, plan: signed.plan };
}

/** 新建模板时文件已传完、但创建失败(如校验没过):清掉这次传的文件 */
export function abortUpload(itemId: string) {
  return requestJson("/api/uploads/abort", "POST", { itemId }).catch(() => {});
}
