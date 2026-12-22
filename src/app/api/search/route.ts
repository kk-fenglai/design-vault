import { NextResponse } from "next/server";
import { searchItems } from "@/lib/store";

/** 公开搜索:GET /api/search?q=关键词,返回 SearchResult(最多 8 条已发布模板、总数、推荐分类);空查询返回最新 8 条 */
export async function GET(req: Request) {
  const q = new URL(req.url).searchParams.get("q") ?? "";
  return NextResponse.json(await searchItems(q.slice(0, 100)));
}
