import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { AdminSidebar } from "@/components/admin/sidebar";
import { Backdrop } from "@/components/backdrop";
import { LocaleProvider } from "@/components/locale";
import { currentUser } from "@/lib/auth";
import { getLocale, getMessages } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const t = (await getMessages()).admin;
  return { title: { default: t.metaTitle, template: `%s · ${t.metaTitle}` }, robots: { index: false } };
}

// 登录页 /login 在 (site) 组里,不经过这个布局;已登录但不是站长的用户看到 404,不跳登录页(否则会循环)
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await currentUser();
  if (!user) redirect("/login?next=/admin");
  if (!user.isAdmin) notFound();
  const locale = await getLocale();

  return (
    <LocaleProvider locale={locale}>
      <main className="relative min-h-dvh font-sans text-white selection:bg-white/20">
        <Backdrop blurred />
        <div className="relative z-10 mx-auto flex max-w-[1500px] flex-col gap-6 p-4 sm:p-6 lg:flex-row">
          <AdminSidebar />
          <div className="min-w-0 flex-1 animate-fade-up">{children}</div>
        </div>
      </main>
    </LocaleProvider>
  );
}
