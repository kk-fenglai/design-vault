import { isAdmin } from "@/lib/auth";
import { apiError } from "@/lib/locale";
import { discardUploads } from "@/lib/store";

/**
 * 直传中途失败时清理已传的文件(仅站长):{ itemId, files? }。
 * 模板还没建成:清掉整个目录。模板已存在(替换失败):只删 files 里它没在用的,不带 files 就什么都不删
 */
export async function POST(req: Request) {
  if (!(await isAdmin())) return apiError("loginRequired", 401);
  const { itemId, files } = (await req.json().catch(() => ({}))) as { itemId?: unknown; files?: unknown };
  if (typeof itemId !== "string" || !/^[a-zA-Z0-9_-]+$/.test(itemId)) return apiError("notFound", 404);
  await discardUploads(itemId, Array.isArray(files) ? files : []);
  return new Response(null, { status: 204 });
}
