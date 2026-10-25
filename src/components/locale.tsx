"use client";

import { Languages } from "lucide-react";
import { useRouter } from "next/navigation";
import { createContext, useContext } from "react";
import { LOCALE_COOKIE, type Locale, messages } from "@/lib/i18n";

// 前台和后台的布局都会包 Provider;没包时默认英文
const LocaleContext = createContext<Locale>("en");

export function LocaleProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

/** 当前语言和对应文案 */
export function useT() {
  const locale = useContext(LocaleContext);
  return { locale, t: messages[locale] };
}

/** 中 / EN 切换:写 cookie 后刷新服务端组件 */
export function LanguageSwitch() {
  const { locale, t } = useT();
  const router = useRouter();

  function toggle() {
    const next: Locale = locale === "zh" ? "en" : "zh";
    document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
    document.documentElement.lang = messages[next].htmlLang;
    // 地址里带 ?lang= 时它优先于 cookie,要一起改掉,否则切换不生效
    const url = new URL(window.location.href);
    if (url.searchParams.has("lang")) {
      url.searchParams.delete("lang");
      router.replace(url.pathname + url.search + url.hash);
    } else {
      router.refresh();
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t.switchTo}
      title={t.switchTo}
      className="flex items-center gap-1.5 rounded-full p-2 text-sm text-white/60 transition-colors hover:text-white"
    >
      <Languages className="size-5" />
      <span className="hidden sm:inline">{t.switchLabel}</span>
    </button>
  );
}
