/* index.css
Google Fonts: https://fonts.googleapis.com/css2?family=Manrope:wght@400;500&family=Noto+Sans+SC:wght@400;500&display=swap

@import "tailwindcss";
@theme inline {
  --font-sans: "Manrope", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-stage: #121212;
  --color-pill: #1d1d1d;
  --color-ink: #121212;
  --color-lime: #cefd54;
  --color-soft: #b8b8b8;
  --color-paper: #ffffff;
  --color-paper-2: #f6f6f6;
}
html { background: #121212; color: #ffffff; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }

.stage-glow { position: absolute; border-radius: 50%; pointer-events: none; background: radial-gradient(closest-side, rgba(206,253,84,.09), rgba(206,253,84,0)); }

// primary pill + secondary pill
.pill { background-color: #1d1d1d; transition: transform .75s cubic-bezier(.23,1,.32,1), background-color .3s cubic-bezier(.455,.03,.515,.955); }
.nav-expanded .pill { transform: translateY(8px); }
@media (min-width: 768px) { .nav-hidden .pill-primary { transform: translateY(calc(-100% - 32px)); } }

// menu buttons: dark pill wipes in from the right, chevron slides in
.menu-btn { position: relative; display: flex; align-items: center; height: 48px; font-size: 13.33px; padding: 0 20px; border-radius: 24px; color: #fff; transition: color .65s cubic-bezier(.16,1,.3,1); }
.menu-btn::before { content: ""; position: absolute; top: 0; right: -2px; width: 0; height: 100%; border-radius: 24px; background: #121212; transition: width .65s cubic-bezier(.16,1,.3,1), left .65s cubic-bezier(.16,1,.3,1), background-color .65s cubic-bezier(.16,1,.3,1); }
.menu-btn:hover::before, .menu-btn[aria-expanded="true"]::before { left: -2px; width: calc(100% + 4px); }
.menu-btn-text { position: relative; opacity: .7; transition: opacity .65s cubic-bezier(.16,1,.3,1); }
.menu-btn:hover .menu-btn-text, .menu-btn[aria-expanded="true"] .menu-btn-text { opacity: 1; }
.menu-btn-icon { position: relative; display: flex; width: 0; overflow: hidden; transition: width .65s cubic-bezier(.16,1,.3,1); }
.menu-btn-icon svg { flex: none; margin-left: 8px; opacity: 0; transition: opacity .65s cubic-bezier(.16,1,.3,1), transform .65s cubic-bezier(.16,1,.3,1); }
.menu-btn:hover .menu-btn-icon, .menu-btn[aria-expanded="true"] .menu-btn-icon { width: 20px; }
.menu-btn:hover .menu-btn-icon svg, .menu-btn[aria-expanded="true"] .menu-btn-icon svg { opacity: 1; }
.menu-btn[aria-expanded="true"] { color: #1d1d1d; }
.menu-btn[aria-expanded="true"]::before { background: #cefd54; }
.menu-btn[aria-expanded="true"] .menu-btn-icon svg { transform: rotate(-180deg); }

// CTA: lime wipes in from the left, text pill first, arrow disc 200ms later
.cta-part { position: relative; overflow: hidden; display: flex; align-items: center; justify-content: center; height: 48px; border-radius: 24px; background: #121212; color: #fff; transition: background-color .4s cubic-bezier(.455,.03,.515,.955), color .4s cubic-bezier(.455,.03,.515,.955); }
.cta-part::before { content: ""; position: absolute; top: -2px; left: -2px; width: 0; height: calc(100% + 4px); border-radius: 24px; background: #cefd54; transition: width .65s cubic-bezier(.16,1,.3,1); }
.cta-text::before { transition-delay: .45s; }
.cta-icon::before { transition-delay: .2s; }
.cta-part > * { position: relative; z-index: 1; }
@media (hover: hover) and (min-width: 768px) {
  .cta:hover .cta-part { color: #121212; }
  .cta:hover .cta-part::before { width: calc(100% + 4px); }
  .cta:hover .cta-text::before { transition-delay: 0s; }
}

// light theme (nav over a light section)
[data-theme="light"] .pill { background-color: #f6f6f6; }
[data-theme="light"] .menu-btn { color: #121212; }
[data-theme="light"] .menu-btn::before { background: #ffffff; }
[data-theme="light"] .menu-btn[aria-expanded="true"]::before { background: #cefd54; }
[data-theme="light"] .cta-part { background: #ffffff; color: #121212; }
@media (max-width: 767px) {
  [data-theme="light"] .mobile-bar { background-color: #f6f6f6; }
  [data-theme="light"] .burger { background-color: #ffffff; color: #121212; }
}

.menu-btn:focus { outline: none; }
.menu-btn:focus-visible, .cta:focus-visible, .burger:focus-visible { outline: 2px solid #cefd54; outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) {
  .pill, .menu-btn, .menu-btn::before, .menu-btn-icon, .menu-btn-icon svg, .cta-part, .cta-part::before { transition: none; }
}
*/

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";

const ZH: Record<string, string> = {
  "Platform": "平台",
  "Developers": "开发者",
  "Company": "公司",
  "Journal": "动态",
  "Talk to us": "联系我们",
  "Gridmoor home": "Gridmoor 首页",
  "Toggle menu": "展开或收起菜单",
  "Main": "主导航",
  "Language": "语言",
  "Run, sync and observe your services from one control plane.": "在同一个控制台里运行、同步和观测你的服务。",
  "Everything you need to ship your first deploy in minutes.": "几分钟内完成第一次部署所需的一切。",
  "A small team building the plumbing for fast-moving software.": "一支小团队，为快速迭代的软件铺设底层管线。",
  "Notes from our engineers, launches and field reports.": "工程师笔记、新品发布和一线实践。",
  "Edge runtime": "边缘运行时",
  "Data sync": "数据同步",
  "Observability": "可观测性",
  "Pricing": "价格",
  "Docs": "文档",
  "API reference": "API 参考",
  "Status": "服务状态",
  "Changelog": "更新日志",
  "About": "关于我们",
  "Careers": "加入我们",
  "Press": "媒体报道",
  "Contact": "联系方式",
  "Engineering": "工程",
  "Product news": "产品动态",
  "Case studies": "客户案例",
  "Events": "活动",
  "Gridmoor · Split Pill Nav": "Gridmoor · 双胶囊导航"
};

type Lang = "en" | "zh";
type T = (s: string) => string;
const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return useCallback((s: string) => (lang === "zh" ? ZH[s] ?? s : s), [lang]);
};

const MENU = [
  { label: "Platform", blurb: "Run, sync and observe your services from one control plane.", links: ["Edge runtime", "Data sync", "Observability", "Pricing"] },
  { label: "Developers", blurb: "Everything you need to ship your first deploy in minutes.", links: ["Docs", "API reference", "Status", "Changelog"] },
  { label: "Company", blurb: "A small team building the plumbing for fast-moving software.", links: ["About", "Careers", "Press", "Contact"] },
  { label: "Journal", blurb: "Notes from our engineers, launches and field reports.", links: ["Engineering", "Product news", "Case studies", "Events"] },
];
const SOCIAL = ["GitHub", "LinkedIn", "YouTube"];
const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function Logo() {
  return (
    <svg viewBox="0 0 48 48" fill="#121212" className="size-full">
      <rect x="14" y="14" width="7" height="20" rx="1" />
      <rect x="14" y="27" width="20" height="7" rx="1" />
      <circle cx="30" cy="18" r="4" />
    </svg>
  );
}

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div role="group" aria-label={t("Language")} className="flex items-center gap-0.5 rounded-full border border-white/25 bg-white/5 p-0.5">
      {(["en", "zh"] as const).map((l) => (
        <button
          key={l}
          type="button"
          data-lang={l}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={"h-7 rounded-full px-3 text-[12px] tracking-[0.24px] transition-colors duration-300 " + (lang === l ? "bg-white/15 text-white" : "text-white/60 hover:text-white")}
        >
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

function Nav({ fillerRef }: { fillerRef: React.RefObject<HTMLDivElement | null> }) {
  const t = useT();
  const headerRef = useRef<HTMLElement>(null);
  const [drop, setDrop] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [hidden, setHidden] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [maxHeight, setMaxHeight] = useState(400);
  const lastY = useRef(0);
  const openedAt = useRef(0);
  const anyOpen = openIndex !== null || mobileOpen;

  const closeAll = useCallback(() => {
    setOpenIndex(null);
    setMobileOpen(false);
  }, []);

  const fitPanel = useCallback(() => {
    const el = headerRef.current;
    if (el) setMaxHeight(Math.max(200, window.innerHeight - el.getBoundingClientRect().bottom - 12));
  }, []);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const md = window.innerWidth >= 768;
      const top = md ? 24 : 12;
      const h = md ? 56 : 60;
      const z = md && window.innerWidth > 1440 ? Math.min(window.innerWidth, 1920) / 1440 : 1;
      const stick = window.innerHeight / 2 - (h / 2 + top) * z;
      const y = window.scrollY;
      const d = Math.max(0, (stick - y) / z);
      setZoom(z);
      setDrop(d);
      if (d === 0) {
        if (y > lastY.current && y > stick + 200) setHidden(true);
        else if (y < lastY.current) setHidden(false);
      } else setHidden(false);
      const filler = fillerRef.current;
      setTheme(filler && filler.getBoundingClientRect().top < (top + d + h / 2) * z ? "light" : "dark");
      if (Math.abs(y - openedAt.current) > 40) closeAll();
      lastY.current = y;
      fitPanel();
    };
    const req = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", req, { passive: true });
    window.addEventListener("resize", req);
    return () => {
      window.removeEventListener("scroll", req);
      window.removeEventListener("resize", req);
      cancelAnimationFrame(raf);
    };
  }, [closeAll, fitPanel, fillerRef]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeAll();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeAll]);

  useEffect(() => {
    if (mobileOpen) fitPanel();
  }, [mobileOpen, fitPanel]);

  const toggle = (i: number) => {
    openedAt.current = window.scrollY;
    setOpenIndex((cur) => (cur === i ? null : i));
  };

  return (
    <>
      <div
        data-theme={theme}
        style={{ zoom, maxWidth: 1440, marginInline: "auto" }}
        className={"pointer-events-none fixed inset-x-0 top-3 z-50 px-3 md:top-6 md:px-12" + (hidden ? " nav-hidden" : "") + (openIndex !== null ? " nav-expanded" : "")}
      >
        <header
          ref={headerRef}
          style={{ transform: `translateY(${drop}px)` }}
          className={
            "mobile-bar pointer-events-auto relative flex h-[60px] items-center justify-between bg-pill p-1 transition-colors duration-300 md:h-14 md:rounded-none md:bg-transparent md:p-0 " +
            (mobileOpen ? "rounded-none" : "rounded-[34px]")
          }
        >
          <div className="pill pill-primary relative z-[3] flex items-center gap-1 rounded-[32px] md:p-1 max-md:!bg-transparent">
            <div className="relative block size-[52px] shrink-0 rounded-[26px] bg-lime md:size-12 md:rounded-[24px]">
              <a href="#" aria-label={t("Gridmoor home")} className="block size-full">
                <Logo />
              </a>
            </div>
            <nav aria-label={t("Main")} className="hidden items-center gap-1 md:flex">
              {MENU.map((m, i) => (
                <button key={m.label} type="button" className="menu-btn" aria-expanded={openIndex === i} onClick={() => toggle(i)}>
                  <span className="menu-btn-text text-[14px] leading-[1.4] tracking-[0.28px]">{t(m.label)}</span>
                  <span className="menu-btn-icon">
                    <ChevronDown size={12} strokeWidth={2} />
                  </span>
                </button>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-1">
            <a href="#" className="cta pill flex items-center gap-1 rounded-[32px] md:p-1 max-md:!bg-transparent">
              <span className="cta-part cta-text h-[52px] whitespace-nowrap px-[22px] text-[15px] tracking-[0.28px] md:h-12 md:px-5 md:text-[14px]">
                <span>{t("Talk to us")}</span>
              </span>
              <span className="cta-part cta-icon hidden w-12 md:flex">
                <ArrowRight size={14} strokeWidth={2} />
              </span>
            </a>
            <button
              type="button"
              aria-label={t("Toggle menu")}
              aria-expanded={mobileOpen}
              onClick={() => {
                openedAt.current = window.scrollY;
                setMobileOpen((o) => !o);
              }}
              className="burger grid size-[52px] place-items-center rounded-[26px] bg-ink text-white transition-colors duration-300 md:hidden"
            >
              {mobileOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
            </button>
          </div>

          {MENU.map((m, i) => {
            const open = openIndex === i;
            return (
              <motion.div
                key={m.label}
                initial={false}
                animate={open ? { opacity: 1, clipPath: "inset(0% 0% 0% 0% round 32px)" } : { opacity: 0, clipPath: "inset(0% 0% 100% 0% round 32px)" }}
                transition={{ duration: 0.65, ease: EASE }}
                className="absolute inset-x-0 top-[calc(100%+20px)] hidden rounded-[32px] bg-ink p-8 ring-1 ring-white/[.12] md:block"
                style={{ visibility: open ? "visible" : "hidden" }}
              >
                <div className="grid grid-cols-[1fr_1.4fr] gap-10">
                  <div>
                    <p className="text-[32px] leading-[1.2] tracking-[-0.32px] text-white">{t(m.label)}</p>
                    <p className="mt-3 max-w-[320px] text-[14px] leading-[1.4] text-soft">{t(m.blurb)}</p>
                  </div>
                  <ul className="grid grid-cols-2 gap-x-6">
                    {m.links.map((l) => (
                      <li key={l}>
                        <a href="#" className="flex items-center justify-between border-t border-white/[.12] py-3 text-[16px] text-white/70 transition-colors duration-300 hover:text-white">
                          {t(l)}
                          <ArrowRight size={14} />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-10 flex gap-8 text-[14px] text-soft">
                  {SOCIAL.map((s) => (
                    <a key={s} href="#" className="transition-colors duration-300 hover:text-white">
                      {s}
                    </a>
                  ))}
                </div>
              </motion.div>
            );
          })}

          <motion.div
            initial={false}
            animate={{ opacity: mobileOpen ? 1 : 0, y: mobileOpen ? 0 : -8 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="absolute inset-x-0 top-full overflow-y-auto bg-ink px-6 pb-6 pt-6 md:hidden"
            style={{ maxHeight, visibility: mobileOpen ? "visible" : "hidden" }}
          >
            {MENU.map((m) => (
              <a key={m.label} href="#" className="flex items-center justify-between py-1 text-[34px] leading-[1.2] text-soft">
                {t(m.label)}
                <ArrowRight size={18} className="text-white" />
              </a>
            ))}
            <ul className="mt-10">
              {SOCIAL.map((s) => (
                <li key={s}>
                  <a href="#" className="flex items-center justify-between border-t border-white/[.12] pb-2 pt-3.5 text-[15px] text-soft">
                    {s}
                    <ArrowUpRight size={16} />
                  </a>
                </li>
              ))}
            </ul>
            <div aria-hidden className="mt-8 flex h-16 items-end gap-3 overflow-hidden">
              <div className="h-full w-3 bg-lime" />
              <div className="h-full w-3 bg-lime" />
              <div className="h-full w-16 rounded-tl-[64px] bg-lime" />
              <div className="h-10 w-12 rounded-t-full bg-lime" />
              <div className="relative h-full w-16">
                <div className="absolute inset-x-0 top-1/2 h-4 -translate-y-1/2 bg-lime" />
                <div className="absolute inset-y-0 left-1/2 w-4 -translate-x-1/2 bg-lime" />
              </div>
            </div>
          </motion.div>
        </header>
      </div>

      <div
        aria-hidden
        onClick={closeAll}
        className={"fixed inset-0 z-40 bg-black transition-opacity duration-[550ms] " + (anyOpen ? "pointer-events-auto opacity-[.925]" : "pointer-events-none opacity-0")}
      />
    </>
  );
}

export default function App() {
  const [lang, setLangState] = useState<Lang>("en");
  const fillerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("lang");
      if (saved === "zh" || saved === "en") setLangState(saved);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);

  const ctx = useMemo(
    () => ({
      lang,
      setLang: (l: Lang) => {
        setLangState(l);
        try {
          localStorage.setItem("lang", l);
        } catch {}
      },
    }),
    [lang],
  );

  return (
    <LangContext.Provider value={ctx}>
      <div className="min-h-screen bg-stage font-sans text-white">
        <Nav fillerRef={fillerRef} />
        <div data-s2t-ignore className="relative min-h-screen overflow-hidden bg-stage">
          <div className="stage-glow right-[-160px] top-[-200px] size-[720px]" />
          <div className="stage-glow bottom-[-180px] left-[-120px] size-[560px]" />
          <div className="absolute right-4 top-4 z-10">
            <LanguageSwitch />
          </div>
        </div>
        <div ref={fillerRef} data-s2t-ignore className="h-screen bg-paper" />
      </div>
    </LangContext.Provider>
  );
}
