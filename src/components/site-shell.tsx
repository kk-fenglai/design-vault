"use client";

import { Github, Instagram, LayoutDashboard, Search, Twitter, UserRound, Youtube } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/site-config";
import { Backdrop } from "./backdrop";
import { DiscordIcon } from "./discord-icon";
import { LanguageSwitch, useT } from "./locale";
import { SearchDialog } from "./search-dialog";
import { type SiteUser, ViewerProvider } from "./viewer";

const SOCIAL_ICON = { github: Github, twitter: Twitter, youtube: Youtube, instagram: Instagram };

export function SiteShell({ user, children }: { user: SiteUser | null; children: React.ReactNode }) {
  // 首页是纯落地页:背景清晰、没有页脚;其余页面是内容区:背景虚化压暗
  const isLanding = usePathname() === "/";
  const [searchOpen, setSearchOpen] = useState(false);
  const isAdmin = Boolean(user?.isAdmin);

  // 通过邀请链接(?ref=邀请码)进来的访客:记下邀请码 30 天,注册时算给邀请人
  useEffect(() => {
    const ref = new URLSearchParams(window.location.search).get("ref")?.toUpperCase();
    if (!user && ref && /^[A-Z0-9]{8}$/.test(ref)) {
      document.cookie = `dv_ref=${ref}; max-age=${30 * 24 * 60 * 60}; path=/; samesite=lax`;
    }
  }, [user]);

  // Ctrl/⌘ + K 打开搜索
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <ViewerProvider value={user}>
      <main
        className={`relative w-full ${isLanding ? "min-h-dvh" : "min-h-[115vh]"} overflow-x-hidden flex flex-col items-center font-sans selection:bg-white/20 selection:text-white`}
      >
        <Backdrop blurred={!isLanding} />

        {/* 手机上顶栏下方多一行导航胶囊,需要更多顶部留白 */}
        <div className="relative z-10 flex w-full max-w-7xl flex-1 flex-col px-4 pb-6 pt-30 sm:px-6 md:pt-18">
          <Navbar loggedIn={Boolean(user)} isAdmin={isAdmin} onSearch={() => setSearchOpen(true)} />
          {children}
          {/* 页脚始终压在底部;落地页不显示 */}
          {!isLanding && (
            <div className="mt-auto">
              <Footer />
            </div>
          )}
        </div>

        <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
      </main>
    </ViewerProvider>
  );
}

// compact:宽度小于 360 时只留图标,链接的名字由 aria-label 提供
export function Logo({ compact = false }: { compact?: boolean }) {
  const { t } = useT();
  return (
    <Link href="/" className="flex items-center gap-2" aria-label={`${siteConfig.name} ${t.site.home}`}>
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <defs>
          <linearGradient id="dv-logo" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#7cc4ff" />
            <stop offset=".5" stopColor="#b18cff" />
            <stop offset="1" stopColor="#ff8fb1" />
          </linearGradient>
        </defs>
        <rect x="3" y="3" width="26" height="26" rx="8" fill="url(#dv-logo)" />
        <path d="M10 11l6 11 6-11" fill="none" stroke="#121212" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className={`text-xl font-semibold tracking-tight ${compact ? "max-[360px]:hidden" : ""}`}>{siteConfig.name}</span>
    </Link>
  );
}

// 标签用短的 navShort,完整说明(nav)放在 title 里悬停可见
const NAV = [
  { href: "/explore", key: "explore" },
  { href: "/sections", key: "sections" },
  { href: "/sites", key: "sites" },
  { href: "/inner", key: "inner" },
] as const;

function Navbar({ loggedIn, isAdmin, onSearch }: { loggedIn: boolean; isAdmin: boolean; onSearch: () => void }) {
  const pathname = usePathname();
  const { locale, t } = useT();

  return (
    // main 的 overflow-x-hidden 会让 sticky 失效,所以顶栏用 fixed;
    // .liquid-glass 自带 position: relative 且优先级高于 Tailwind 工具类,fixed 只能放在外层。
    // bg-black/75!:浅色封面滚到后面时,glass-dark 的 42% 底色不够,菜单文字看不清
    <header className="fixed inset-x-4 top-4 z-40 mx-auto max-w-[calc(80rem-3rem)] sm:inset-x-6">
      <div className="liquid-glass glass-dark bg-black/75! flex h-14 items-center gap-1 rounded-full pl-4 pr-2 sm:gap-8 sm:pl-5">
        <Logo compact />
        <nav className="hidden items-center gap-7 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              title={t.nav[n.key]}
              className={`text-sm tracking-wide transition-colors ${
                pathname.startsWith(n.href) ? "text-white" : "text-white/60 hover:text-white"
              }`}
            >
              {t.navShort[n.key]}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center sm:gap-2">
          <LanguageSwitch />
          <button
            type="button"
            onClick={onSearch}
            className="flex items-center gap-2 rounded-full p-2 text-white/60 transition-colors hover:text-white"
            aria-label={t.nav.search}
          >
            <Search className="size-5" />
            <kbd className="hidden rounded-md border border-white/10 px-1.5 py-0.5 font-mono text-[11px] lg:inline">Ctrl K</kbd>
          </button>
          {/* 手机上顶栏太挤,Discord 只在电脑上显示(手机看页脚和 Explore 里的卡片) */}
          {siteConfig.discordInvite && (
            <a
              href={siteConfig.discordInvite}
              target="_blank"
              rel="noreferrer"
              aria-label={t.community.nav}
              title={t.community.nav}
              className="hidden rounded-full p-2 text-white/60 transition-colors hover:text-white md:block"
            >
              <DiscordIcon />
            </a>
          )}
          {loggedIn ? (
            <>
              {/* 退出登录在「我的账号」页 */}
              <Link
                href="/account"
                aria-label={t.nav.account}
                title={t.nav.account}
                className={`rounded-full p-2 transition-colors hover:text-white ${pathname === "/account" ? "text-white" : "text-white/60"}`}
              >
                <UserRound className="size-5" />
              </Link>
              {isAdmin && (
                <Link
                  href="/admin"
                  aria-label="Admin"
                  className="flex items-center gap-1.5 rounded-full bg-white p-2.5 text-sm font-medium text-black transition-opacity hover:opacity-90 sm:px-4 sm:py-2"
                >
                  {/* 手机上只显示图标 */}
                  <LayoutDashboard className="size-4" /> <span className="hidden sm:inline">Admin</span>
                </Link>
              )}
            </>
          ) : (
            <Link
              href={`/login?next=${encodeURIComponent(pathname)}`}
              className="whitespace-nowrap rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition-opacity hover:opacity-90"
            >
              {t.nav.signIn}
            </Link>
          )}
        </div>
      </div>
      {/* 手机上的导航。英文标签长,窄屏收小间距和字号,让文字离边框至少 8px(nav-fit.test.ts 检查) */}
      <nav className="mt-2 flex justify-center gap-1.5 max-[375px]:gap-0.5 sm:gap-2 md:hidden">
        {NAV.map((n) => (
          <Link
            key={n.href}
            href={n.href}
            title={t.nav[n.key]}
            className={`liquid-glass glass-dark bg-black/75! flex-auto whitespace-nowrap rounded-full px-1 py-1.5 text-center text-sm ${locale === "en" ? "max-[360px]:text-xs/5" : ""} sm:flex-none sm:px-4 ${pathname.startsWith(n.href) ? "text-white" : "text-white/60"}`}
          >
            {t.navShort[n.key]}
          </Link>
        ))}
      </nav>
    </header>
  );
}

function Footer() {
  const { locale, t } = useT();
  const socials = siteConfig.socials.filter((s) => s.href);
  return (
    <motion.footer
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
      className="liquid-glass w-full rounded-3xl p-6 md:p-10 text-white/70 mt-32 md:mt-64"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 mb-10">
        <div className="md:col-span-5">
          <div className="mb-4 text-white">
            <Logo />
          </div>
          <p className="text-sm leading-relaxed max-w-sm">{siteConfig.footerBlurb[locale]}</p>
        </div>

        <div className="md:col-span-7 grid grid-cols-3 gap-6">
          {siteConfig.footerLinks.map((group) => (
            <div key={group.title.zh}>
              <h4 className="text-sm uppercase tracking-wider text-white font-medium mb-4">{group.title[locale]}</h4>
              <ul className="text-xs space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      {...(link.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                      className="hover:text-white transition-colors"
                    >
                      {link.label[locale]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4">
        <p className="text-[10px] uppercase tracking-widest opacity-50">{siteConfig.copyright}</p>
        {(socials.length > 0 || siteConfig.discordInvite) && (
          <div className="flex items-center gap-4">
            <span className="text-[10px] uppercase tracking-widest opacity-50">{t.site.follow}</span>
            <div className="flex items-center gap-4">
              {siteConfig.discordInvite && (
                <a
                  href={siteConfig.discordInvite}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Discord"
                  className="opacity-70 hover:opacity-100 transition-colors hover:text-white"
                >
                  <DiscordIcon className="size-4" />
                </a>
              )}
              {socials.map(({ kind, href }) => {
                const Icon = SOCIAL_ICON[kind];
                return (
                  <a
                    key={kind}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={kind}
                    className="opacity-70 hover:opacity-100 transition-colors hover:text-white"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </motion.footer>
  );
}
