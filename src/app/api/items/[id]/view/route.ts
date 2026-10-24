import { NextResponse } from "next/server";
import { addView } from "@/lib/store";

type Ctx = { params: Promise<{ id: string }> };

/** 公开的浏览计数(内存累加,store 定时落盘) */
export async function POST(_req: Request, { params }: Ctx) {
  const { id } = await params;
  const views = await addView(id);
  if (views === null) return NextResponse.json({ error: "模板不存在" }, { status: 404 });
  return NextResponse.json({ views });
}
