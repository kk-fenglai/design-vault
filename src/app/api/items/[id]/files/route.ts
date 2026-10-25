import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { MAX_UPLOAD_BYTES, text, upload } from "@/lib/form";
import { apiError, uploadError } from "@/lib/locale";
import { getItem, saveUploads, updateItem } from "@/lib/store";

type Ctx = { params: Promise<{ id: string }> };

/** 替换预览文件、封面或 3D 模型(仅站长):multipart,file / htmlCode / cover / clearCover=1 / model / clearModel=1 */
export async function PUT(req: Request, { params }: Ctx) {
  if (!(await isAdmin())) return apiError("loginRequired", 401);
  const { id } = await params;
  const current = await getItem(id);
  if (!current) return apiError("notFound", 404);

  const form = await req.formData();
  const file = upload(form, "file");
  const cover = upload(form, "cover");
  const htmlCode = text(form, "htmlCode");
  const clearCover = text(form, "clearCover") === "1";
  const model = upload(form, "model");
  const clearModel = text(form, "clearModel") === "1";
  if (!file && !cover && !htmlCode && !clearCover && !model && !clearModel) {
    return apiError("nothingToReplace", 400);
  }
  if ((file?.size ?? 0) + (cover?.size ?? 0) + (model?.size ?? 0) + htmlCode.length > MAX_UPLOAD_BYTES) {
    return apiError("tooLarge", 413);
  }

  try {
    // 先在副本上写文件,成功后再把文件相关字段写回数据库
    const draft = { ...current };
    await saveUploads(draft, { file, htmlCode, cover, clearCover, model, clearModel });
    const item = await updateItem(id, (it) => {
      it.kind = draft.kind;
      it.entry = draft.entry;
      it.file = draft.file;
      it.cover = draft.cover;
      it.coverType = draft.coverType;
      it.model = draft.model;
      it.modelName = draft.modelName;
    });
    return NextResponse.json(item);
  } catch (err) {
    return uploadError(err, "replaceFailed");
  }
}
