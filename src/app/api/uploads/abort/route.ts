import { isAdmin } from "@/lib/auth";
import { deletePrefix, itemPrefix } from "@/lib/blob";
import { apiError } from "@/lib/locale";
import { getItem } from "@/lib/store";

/** 新建模板中途失败时清理已直传的文件(仅站长):{ itemId };模板已存在时什么都不做 */
export async function POST(req: Request) {
  if (!(await isAdmin())) return apiError("loginRequired", 401);
  const { itemId } = (await req.json().catch(() => ({}))) as { itemId?: unknown };
  if (typeof itemId !== "string" || !/^[a-zA-Z0-9_-]+$/.test(itemId)) return apiError("notFound", 404);
  if (!(await getItem(itemId))) await deletePrefix(itemPrefix(itemId));
  return new Response(null, { status: 204 });
}
