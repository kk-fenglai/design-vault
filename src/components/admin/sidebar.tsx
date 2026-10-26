"use client";

import { ArrowUpRight, LayoutDashboard, LayoutList, LogOut, UploadCloud, Users } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LanguageSwitch, useT } from "../locale";
import { Logo } from "../site-shell";

const NAV = [
  { href: "/admin", key: "overview", icon: LayoutDashboard },
  { href: "/admin/upload", key: "upload", icon: UploadCloud },
  { href: "/admin/templates", key: "templates", icon: LayoutList },
  { href: "/admin/users", key: "users", icon: Users },
] as const;

export function AdminSidebar() {
  const { t } = useT();
  const pathname = usePathname();
  const router = useRouter();
  const active = (href: string) => (href === "/admin" ? pathname === href : pathname.startsWith(href));

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  const item = (on: boolean) =>
    `flex shrink-0 items-center gap-3 rounded-2xl px-4 py-2.5 text-sm transition-colors ${
      on ? "bg-white/15 text-white" : "text-white/65 hover:bg-white/5 hover:text-white"
    }`;
  const iconButton = "rounded-full p-2 text-white/65 transition-colors hover:text-white lg:hidden";

  return (
    // 外层负责吸顶,.liquid-glass 的 position: relative 会覆盖同元素上的 sticky
    <div className="lg:sticky lg:top-6 lg:h-[calc(100dvh-3rem)] lg:w-60 lg:shrink-0">
      <aside className="liquid-glass glass-dark flex h-full flex-col gap-4 rounded-3xl p-3 lg:p-4">
        <div className="flex items-center justify-between px-2 pt-1">
          <Logo />
          <div className="flex items-center gap-1">
            <LanguageSwitch />
            {/* 手机和桌面侧边栏都放不下,只在中等宽度显示 */}
            <span className="hidden rounded-full bg-white/10 px-2 py-0.5 text-[10px] uppercase tracking-widest text-white/70 sm:inline lg:hidden">
              Admin
            </span>
            {/* 手机上的返回/退出:只显示图标 */}
            <Link href="/explore" aria-label={t.admin.nav.backToSite} title={t.admin.nav.backToSite} className={iconButton}>
              <ArrowUpRight className="size-5" />
            </Link>
            <button type="button" onClick={logout} aria-label={t.admin.nav.logout} title={t.admin.nav.logout} className={iconButton}>
              <LogOut className="size-5" />
            </button>
          </div>
        </div>

        {/* 手机上四等分,图标在上文字在下,不用横向滑动 */}
        <nav className="grid grid-cols-4 gap-1 lg:flex lg:flex-col">
          {NAV.map(({ href, key, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`${item(active(href))} max-lg:flex-col max-lg:gap-1 max-lg:px-1 max-lg:py-2 max-lg:text-center max-lg:text-xs`}
            >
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
      </aside>
    </div>
  );
}
