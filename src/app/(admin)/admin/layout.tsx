import type { Metadata } from "next";
import { AdminSidebar } from "@/components/admin/sidebar";
import { Backdrop } from "@/components/backdrop";
import { LocaleProvider } from "@/components/locale";
import { requireAdmin } from "@/lib/auth";
import { getLocale, getMessages } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  await requireAdmin();
  const t = (await getMessages()).admin;
  return { title: { default: t.metaTitle, template: `%s · ${t.metaTitle}` }, robots: { index: false } };
}

// 不是站长一律 404(包括没登录):不跳登录页,访客无从知道这里有后台。站长在 /login 登录后会自动进入 /admin。
// 每个后台页面和它的 generateMetadata 也都要先 requireAdmin()(见 lib/auth.ts)
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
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
