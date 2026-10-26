import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/login-form";
import { currentUser } from "@/lib/auth";
import { getMessages } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getMessages()).login.title, robots: { index: false } };
}

/** 只允许站内跳转,防止 ?next= 被拿来跳到外站 */
function safeNext(next: string | string[] | undefined) {
  // "//x" 和 "/\x" 浏览器都会当成外站地址;回到 /login 会循环跳转
  return typeof next === "string" && /^\/(?![/\\])/.test(next) && !next.startsWith("/login") ? next : "/account";
}

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string | string[] }> }) {
  const next = safeNext((await searchParams).next);
  if (await currentUser()) redirect(next);
  const fromInvite = Boolean((await cookies()).get("dv_ref")?.value);
  return (
    <div className="flex flex-1 items-center justify-center py-16 sm:py-24">
      <LoginForm next={next} fromInvite={fromInvite} />
    </div>
  );
}
