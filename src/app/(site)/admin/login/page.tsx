import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/login-form";
import { isAdmin } from "@/lib/auth";
import { getMessages } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getMessages()).login.title, robots: { index: false } };
}

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");
  return (
    <div className="flex flex-1 items-center justify-center py-24">
      <LoginForm />
    </div>
  );
}
