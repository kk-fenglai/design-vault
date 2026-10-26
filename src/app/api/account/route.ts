import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth";
import { apiError } from "@/lib/locale";
import { setMarketing } from "@/lib/users";

/** 修改账号设置:PATCH { marketing: boolean } */
export async function PATCH(req: Request) {
  const user = await currentUser();
  if (!user) return apiError("loginRequired", 401);
  const { marketing } = (await req.json().catch(() => ({}))) as { marketing?: unknown };
  if (typeof marketing !== "boolean") return apiError("unknownAction", 400);
  await setMarketing(user.id, marketing);
  return NextResponse.json({ ok: true });
}
