import { NextResponse } from "next/server";
import { checkPassword, clearFailures, clientIp, isLocked, recordFailure, startSession } from "@/lib/auth";
import { apiError } from "@/lib/locale";

export async function POST(req: Request) {
  const ip = clientIp(req);
  if (await isLocked(ip)) {
    return apiError("tooManyAttempts", 429);
  }

  const { password } = (await req.json().catch(() => ({}))) as { password?: unknown };
  if (typeof password !== "string" || !checkPassword(password)) {
    await recordFailure(ip);
    return apiError("wrongPassword", 401);
  }

  await clearFailures(ip);
  await startSession();
  return NextResponse.json({ ok: true });
}
