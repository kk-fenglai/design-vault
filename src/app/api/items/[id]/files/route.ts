import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { apiError, uploadError } from "@/lib/locale";
import { applyUploads, getItem, removeStale, updateItem, updateItemBytes } from "@/lib/store";
import type { UploadPlan } from "@/lib/upload-plan";

type Ctx = { params: Promise<{ id: string }> };

/** 替换预览文件、封面或 3D 模型(仅站长),JSON:{ plan?(直传后,见 /api/uploads), htmlCode?, clearCover?, clearModel? } */
export async function PUT(req: Request, { params }: Ctx) {
  if (!(await isAdmin())) return apiError("loginRequired", 401);
  const { id } = await params;
  const current = await getItem(id);
  if (!current) return apiError("notFound", 404);

  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const plan = body.plan && typeof body.plan === "object" ? (body.plan as UploadPlan) : undefined;
  const htmlCode = typeof body.htmlCode === "string" ? body.htmlCode.replace(/\r\n/g, "\n").trim() : "";
  const clearCover = body.clearCover === true;
  const clearModel = body.clearModel === true;
  if (!plan?.files?.length && !htmlCode && !clearCover && !clearModel) {
    return apiError("nothingToReplace", 400);
  }

  try {
    // 先在副本上处理文件,写回数据库成功后再删旧文件
    const draft = { ...current };
    const stale = await applyUploads(draft, plan, { htmlCode, clearCover, clearModel });
    const item = await updateItem(id, (it) => {
      it.kind = draft.kind;
      it.entry = draft.entry;
      it.file = draft.file;
      it.cover = draft.cover;
      it.coverType = draft.coverType;
      it.model = draft.model;
      it.modelName = draft.modelName;
    });
    await removeStale(id, stale);
    await updateItemBytes(id).catch((err) => console.error("updateItemBytes", id, err));
    return NextResponse.json(item);
  } catch (err) {
    return uploadError(err, "replaceFailed");
  }
}
