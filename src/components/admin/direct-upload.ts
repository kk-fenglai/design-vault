"use client";

import { unzipSync } from "fflate";
import type { UploadPlan } from "@/lib/upload-plan";
import { MAX_UNZIPPED_BYTES } from "@/lib/upload-plan";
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

function put(url: string, body: Blob, contentType: string, onBytes: (loaded: number) => void) {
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
    xhr.send(body);
  });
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
    let next = 0;
    const worker = async () => {
      while (next < files.length) {
        const f = files[next++];
        await put(urlOf.get(f.path)!, bodyOf(f.role, f.path), f.contentType, (n) => {
          loaded.set(f.path, n);
          report();
        });
        loaded.set(f.path, f.size);
        report();
      }
    };
    await Promise.all(Array.from({ length: Math.min(CONCURRENCY, files.length) }, worker));
  } catch (err) {
    // 新建失败:清掉已传的文件;替换失败:旧文件还在用,不动
    if (!itemId) await requestJson("/api/uploads/abort", "POST", { itemId: signed.itemId }).catch(() => {});
    throw err;
  }
  return { itemId: signed.itemId, plan: signed.plan };
}

/** 新建模板时文件已传完、但创建失败(如校验没过):清掉这次传的文件 */
export function abortUpload(itemId: string) {
  return requestJson("/api/uploads/abort", "POST", { itemId }).catch(() => {});
}
