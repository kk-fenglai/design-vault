import { NextResponse } from "next/server";
import { searchItems } from "@/lib/store";

/** 公开搜索:GET /api/search?q=关键词,返回最多 8 条已发布模板的标题、分类等;空查询返回最新 8 条 */
export async function GET(req: Request) {
  const q = new URL(req.url).searchParams.get("q") ?? "";
  return NextResponse.json(await searchItems(q.slice(0, 100)));
}
