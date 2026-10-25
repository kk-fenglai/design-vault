"use client";

import { ArrowUpRight, LayoutDashboard, LayoutList, LogOut, UploadCloud } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LanguageSwitch, useT } from "../locale";
import { Logo } from "../site-shell";

const NAV = [
  { href: "/admin", key: "overview", icon: LayoutDashboard },
  { href: "/admin/upload", key: "upload", icon: UploadCloud },
  { href: "/admin/templates", key: "templates", icon: LayoutList },
] as const;

export function AdminSidebar() {
  const { t } = useT();
  const pathname = usePathname();
  const router = useRouter();
  const active = (href: string) => (href === "/admin" ? pathname === href : pathname.startsWith(href));

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  const item = (on: boolean) =>
    `flex shrink-0 items-center gap-3 rounded-2xl px-4 py-2.5 text-sm transition-colors ${
      on ? "bg-white/15 text-white" : "text-white/65 hover:bg-white/5 hover:text-white"
    }`;

  return (
    // 外层负责吸顶,.liquid-glass 的 position: relative 会覆盖同元素上的 sticky
    <div className="lg:sticky lg:top-6 lg:h-[calc(100dvh-3rem)] lg:w-60 lg:shrink-0">
      <aside className="liquid-glass glass-dark flex h-full flex-col gap-4 rounded-3xl p-3 lg:p-4">
        <div className="flex items-center justify-between px-2 pt-1">
          <Logo />
          <div className="flex items-center gap-1">
            <LanguageSwitch />
            <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] uppercase tracking-widest text-white/70">
              Admin
            </span>
          </div>
        </div>

        <nav className="no-scrollbar flex gap-1 overflow-x-auto lg:flex-col">
          {NAV.map(({ href, key, icon: Icon }) => (
            <Link key={href} href={href} className={item(active(href))}>
              <Icon className="size-4" /> {t.admin.nav[key]}
            </Link>
          ))}
        </nav>

        <div className="mt-auto hidden flex-col gap-1 border-t border-white/10 pt-3 lg:flex">
          <Link href="/explore" className={item(false)}>
            <ArrowUpRight className="size-4" /> {t.admin.nav.backToSite}
          </Link>
          <button type="button" onClick={logout} className={item(false)}>
            <LogOut className="size-4" /> {t.admin.nav.logout}
          </button>
        </div>
        {/* 手机上的返回/退出 */}
        <div className="flex gap-1 lg:hidden">
          <Link href="/explore" className={item(false)}>
            <ArrowUpRight className="size-4" /> {t.admin.nav.backShort}
          </Link>
          <button type="button" onClick={logout} className={item(false)}>
            <LogOut className="size-4" /> {t.admin.nav.logoutShort}
          </button>
        </div>
      </aside>
    </div>
  );
}
