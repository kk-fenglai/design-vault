import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { itemKey, presignPut } from "@/lib/blob";
import { apiError, uploadError } from "@/lib/locale";
import { getItem, StoreError } from "@/lib/store";
import { PlanError, planUploads, type UploadRequest } from "@/lib/upload-plan";

/**
 * 申请直传地址(仅站长):body { itemId?, preview?, siteFiles?, cover?, model? }(见 UploadRequest)。
 * 不带 itemId 时为新建模板生成 id。返回 { itemId, plan, urls: [{ path, url }] },
 * 浏览器把文件 PUT 到各 url(content-type 用 plan 里的值),再把 plan 交给 POST /api/items 或 PUT /api/items/[id]/files。
 */
export async function POST(req: Request) {
  if (!(await isAdmin())) return apiError("loginRequired", 401);
  const body = (await req.json().catch(() => ({}))) as UploadRequest & { itemId?: unknown };

  let itemId: string;
  if (typeof body.itemId === "string") {
    if (!(await getItem(body.itemId))) return apiError("notFound", 404);
    itemId = body.itemId;
  } else {
    itemId = randomUUID().replace(/-/g, "").slice(0, 12);
  }

  try {
    const plan = planUploads({ preview: body.preview, siteFiles: body.siteFiles, cover: body.cover, model: body.model });
    const urls = await Promise.all(
      plan.files.map(async (f) => ({ path: f.path, url: await presignPut(itemKey(itemId, f.path), f.contentType, f.size) })),
    );
    return NextResponse.json({ itemId, plan, urls });
  } catch (err) {
    return uploadError(err instanceof PlanError ? new StoreError(err.key, err.param) : err, "uploadFailed");
  }
}
