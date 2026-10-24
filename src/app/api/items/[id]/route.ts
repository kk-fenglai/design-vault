import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { deleteItem, updateItem } from "@/lib/store";
import { parseLang } from "@/lib/form";
import { normalizeCategory } from "@/lib/types";

type Ctx = { params: Promise<{ id: string }> };

/** 编辑元数据(仅站长):{ featured?, status?, title?, description?, scope?, category?, tags?, prompt?, source? } */
export async function PATCH(req: Request, { params }: Ctx) {
  if (!(await isAdmin())) return NextResponse.json({ error: "请先登录" }, { status: 401 });
  const { id } = await params;
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;

  const item = await updateItem(id, (it) => {
    if (typeof body.featured === "boolean") it.featured = body.featured;
    if (body.status === "published" || body.status === "draft") it.status = body.status;
    if (typeof body.title === "string" && body.title.trim()) it.title = body.title.trim();
    if (typeof body.description === "string") it.description = body.description.trim();
    if (body.scope === "section" || body.scope === "site") it.scope = body.scope;
    if (typeof body.category === "string" || body.scope) {
      it.category = normalizeCategory(it.scope, typeof body.category === "string" ? body.category : it.category);
    }
    if (Array.isArray(body.tags)) {
      it.tags = body.tags.filter((t): t is string => typeof t === "string" && t.trim() !== "");
    }
    if (typeof body.prompt === "string") it.prompt = body.prompt.replace(/\r\n/g, "\n").trim() || undefined;
    if (body.source === null) it.source = undefined;
    if (body.source && typeof body.source === "object") {
      const { code, lang } = body.source as { code?: unknown; lang?: unknown };
      if (typeof code === "string" && code.trim()) {
        it.source = {
          code: code.replace(/\r\n/g, "\n").trim(),
          lang: parseLang(lang),
        };
      } else {
        it.source = undefined;
      }
    }
  });

  if (!item) return NextResponse.json({ error: "模板不存在" }, { status: 404 });
  return NextResponse.json(item);
}

export async function DELETE(_req: Request, { params }: Ctx) {
  if (!(await isAdmin())) return NextResponse.json({ error: "请先登录" }, { status: 401 });
  const { id } = await params;
  if (!(await deleteItem(id))) {
    return NextResponse.json({ error: "模板不存在" }, { status: 404 });
  }
  return new NextResponse(null, { status: 204 });
}
