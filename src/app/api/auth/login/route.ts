import { NextResponse } from "next/server";
import { checkPassword, clearFailures, clientIp, isLocked, recordFailure, startSession } from "@/lib/auth";

export async function POST(req: Request) {
  const ip = clientIp(req);
  if (isLocked(ip)) {
    return NextResponse.json({ error: "尝试次数过多,请 15 分钟后再试" }, { status: 429 });
  }

  const { password } = (await req.json().catch(() => ({}))) as { password?: unknown };
  if (typeof password !== "string" || !checkPassword(password)) {
    recordFailure(ip);
    return NextResponse.json({ error: "密码错误" }, { status: 401 });
  }

  clearFailures(ip);
  await startSession();
  return NextResponse.json({ ok: true });
}
