import type { Metadata } from "next";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/login-form";
import { clientIp, currentUser } from "@/lib/auth";
import { getMessages } from "@/lib/locale";
import { initialLoginMode, safeNext } from "@/lib/login-params";
import { checkInvite } from "@/lib/users";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getMessages()).login.title, robots: { index: false } };
}

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string | string[]; mode?: string | string[] }> }) {
  const params = await searchParams;
  const next = safeNext(params.next);
  if (await currentUser()) redirect(next);
  const ref = (await cookies()).get("dv_ref")?.value;
  const inviteLink = ref ? await checkInvite(ref, clientIp({ headers: await headers() })) : null;
  return (
    <div className="flex flex-1 items-center justify-center py-16 sm:py-24">
      <LoginForm next={next} initialMode={initialLoginMode(params.mode, Boolean(ref))} inviteLink={inviteLink} />
    </div>
  );
}
