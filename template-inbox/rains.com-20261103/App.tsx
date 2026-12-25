/* index.css
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Noto+Sans+SC:wght@400;700&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-background: #ffffff;
  --color-surface: #efefef;
  --color-foreground: #10100f;
  --color-muted: #555554;
  --color-button: #26292a;
}
html, body { overflow-x: clip; }
html { background: #ffffff; color: #10100f; -webkit-font-smoothing: antialiased; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .scene-title { font-weight: 700; line-height: 1.15; }
html[lang="zh-CN"] .scene-sub, html[lang="zh-CN"] .panel-label { font-weight: 700; }

.pin-track { position: relative; height: 177.78vw; }
@media (min-width: 1024px) { .pin-track { height: 200vh; } }
.pin-track.pin-track--video { height: auto; aspect-ratio: 16 / 9; }
.pin-media { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.pin-overlay { position: absolute; top: 0; bottom: 0; left: 16px; right: 16px; }
.pin-stage { position: sticky; top: 0; z-index: 10; height: 100%; max-height: 100vh; display: flex; flex-direction: column; justify-content: flex-end; padding-bottom: 56px; }
@media (min-width: 1024px) { .pin-stage { padding-bottom: 64px; } }
.pill { background: rgba(227, 227, 227, 0.52); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); border-radius: 9999px; }
.rail { scrollbar-width: none; scroll-snap-type: x mandatory; }
.rail::-webkit-scrollbar { display: none; }
.lang-group { display: inline-flex; height: 36px; align-items: center; padding: 0 4px; }
.lang-group button { height: 28px; padding: 0 8px; border-radius: 9999px; font: 600 12px/1 "Inter", "Noto Sans SC", sans-serif; color: #10100f; background: transparent; cursor: pointer; transition: background-color 0.2s, color 0.2s; }
.lang-group button[aria-pressed="true"] { background: #26292a; color: #ffffff; }
.menu-button[aria-expanded="true"] { background: #26292a; color: #ffffff; }
@media (max-width: 1023.98px) {
  .site-nav.open { position: absolute; top: 52px; left: 8px; right: 8px; display: flex; flex-direction: column; align-items: stretch; gap: 0; height: auto; padding: 8px 16px; background: #ffffff; backdrop-filter: none; -webkit-backdrop-filter: none; border-radius: 0; }
  .site-nav.open a { padding: 8px 0; font-size: 24px; line-height: 28px; font-weight: 600; }
}
*/

import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Globe, Search, ShoppingBag } from "lucide-react";

// ---------- Language ----------
type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Galeward · Giant-Type Pinned Outerwear Store": "Galeward · 巨型字钉屏外套商店",
  "New In": "新品",
  "Women": "女装",
  "Men": "男装",
  "Bags": "包袋",
  "Footwear": "鞋履",
  "Accessories": "配饰",
  "Home": "家居",
  "Journal": "日志",
  "Menu": "菜单",
  "Search": "搜索",
  "Cart (0)": "购物袋（0）",
  "Language": "语言",
  "Figure looking over a city at dusk": "黄昏时俯瞰城市的身影",
  "Storm Season": "风暴季",
  "A collection built for whatever the weather brings.": "为任何天气而生的系列。",
  "Shop Women's Shell Jackets": "选购女款硬壳夹克",
  "Shop Men's Shell Jackets": "选购男款硬壳夹克",
  "Previous products": "上一组",
  "Next products": "下一组",
  "Fjord Puffer Jacket": "Fjord 羽绒夹克",
  "Fjord Puffer W Jacket": "Fjord 女款羽绒夹克",
  "Dune Bomber Puffer": "Dune 飞行员羽绒服",
  "Dune Long Puffer": "Dune 长款羽绒服",
  "Vale Rain Parka": "Vale 防雨派克",
  "Vale Rain Parka W": "Vale 女款防雨派克",
  "Woman behind a rain-streaked window": "雨痕玻璃后的女子",
  "Man facing the sea": "面向大海的男子",
  "Shop Women": "女装专区",
  "Shop Men": "男装专区",
  "Wooden pier in rain and fog": "雨雾中的木栈桥",
  "Raincoats": "雨衣",
  "Where the story began.": "一切从这里开始。",
  "Shop Women's Raincoats": "选购女款雨衣",
  "Shop Men's Raincoats": "选购男款雨衣",
  "Mist in a mountain gorge": "山谷里的雾气",
  "Daypacks": "日用背包",
  "Carry the city, rain or shine.": "晴雨无阻，装下整座城。",
  "Shop All Daypacks": "选购全部背包",
  "Concrete curves against the sky": "天空下的混凝土弧线",
  "Long-exposure night sky": "长曝光的夜空",
  "Shop Weekend Bags": "选购周末旅行包",
  "Shop Cabin Luggage": "选购登机箱",
  "Harbour Sessions": "港口现场",
  "Featuring Elin Mørk & The Quiet Tide.": "主演 Elin Mørk 与 The Quiet Tide 乐队。",
  "Watch the campaign": "观看大片",
  "Shop the look": "选购同款",
  "Wet cobblestone street between brick buildings": "砖楼之间湿漉漉的石板街",
  "Rain Boots": "雨靴",
  "The boot after the rain.": "雨后登场的靴子。",
  "Shop Women's Boots": "选购女款靴子",
  "Shop Men's Boots": "选购男款靴子",
  "Portrait of a woman in soft light": "柔光里的女子肖像",
  "Layering": "叠穿",
  "For the days in between.": "给寻常的每一天。",
  "Shop Women's Everyday": "选购女款日常系列",
  "Shop Men's Everyday": "选购男款日常系列",
  "Small house under an overcast sky": "阴天下的小屋",
  "AT HOME": "居家",
  "The kitchen, the Galeward way.": "Galeward 式的厨房日常。",
  "Explore the campaign": "探索企划",
  "Shop the collection": "选购系列",
  "Narrow alley opening onto the sea": "通向大海的窄巷",
  "Our Stores": "门店",
  "Step into the urban outdoors.": "走进城市里的户外。",
  "Find a store near you": "查找附近门店",
  "All orders ship within 24 hours.": "所有订单 24 小时内发货。",
  "2-year product warranty": "两年产品质保",
  "30-day free returns": "30 天免费退货",
  "Get the weekly Galeward letter.": "订阅 Galeward 每周来信。",
  "Early access, new drops, member offers and store events, straight to your inbox.": "抢先购买、新品上架、会员优惠与门店活动，直接送到你的收件箱。",
  "Sign up": "订阅",
  "Service": "服务",
  "Contact": "联系我们",
  "Shipping": "配送",
  "Returns": "退货",
  "Warranty": "质保",
  "Store locator": "门店查询",
  "Size guide": "尺码指南",
  "Gift cards": "礼品卡",
  "Company": "公司",
  "About": "关于",
  "Careers": "招聘",
  "Press": "媒体",
  "Sustainability": "可持续",
  "Social": "社交媒体",
  "Shipping to": "配送至",
  "Rest of the World": "其他国家与地区",
  "© 2026 Galeward ApS. All rights reserved.": "© 2026 Galeward ApS 版权所有。",
  "Terms & Conditions": "条款与条件",
  "Privacy Policy": "隐私政策",
  "Cookie Policy": "Cookie 政策",
  "Accessibility": "无障碍",
  "Sitemap": "网站地图",
  "Support": "帮助",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
};

function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      return localStorage.getItem("lang") === "zh" ? "zh" : "en";
    } catch {
      return "en";
    }
  });
  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {
      /* storage unavailable */
    }
  };
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh" ? ZH["Galeward · Giant-Type Pinned Outerwear Store"] : "Galeward · Giant-Type Pinned Outerwear Store";
  }, [lang]);
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

// ---------- Data ----------
const NAV_LINKS = ["New In", "Women", "Men", "Bags", "Footwear", "Accessories", "Home", "Journal"];

const PRODUCTS = [
  { img: "https://picsum.photos/id/758/600/900", name: "Fjord Puffer Jacket", price: "€389", swatches: ["#26292a", "#283344", "#3d4a3a", "#0a7a5a"] },
  { img: "https://picsum.photos/id/260/600/900", name: "Fjord Puffer W Jacket", price: "€389", swatches: ["#6b4a4d", "#bca596"] },
  { img: "https://picsum.photos/id/591/600/900", name: "Dune Bomber Puffer", price: "€369", swatches: ["#bca596", "#26292a"] },
  { img: "https://picsum.photos/id/607/600/900", name: "Dune Long Puffer", price: "€399", swatches: ["#6b4a4d", "#26292a", "#283344", "#3d4a3a", "#bca596"] },
  { img: "https://picsum.photos/id/806/600/900", name: "Vale Rain Parka", price: "€259", swatches: ["#283344", "#26292a", "#bca596"] },
  { img: "https://picsum.photos/id/873/600/900", name: "Vale Rain Parka W", price: "€259", swatches: ["#3d4a3a", "#26292a"] },
];

type Scene = { img: string; alt: string; title: string; sub: string; buttons: string[]; size: string; dark?: boolean; subMt?: string };

const SCENES: Record<string, Scene> = {
  storm: { img: "https://picsum.photos/id/550/1440/1800", alt: "Figure looking over a city at dusk", title: "Storm Season", sub: "A collection built for whatever the weather brings.", buttons: ["Shop Women's Shell Jackets", "Shop Men's Shell Jackets"], size: "text-[14.1vw] lg:text-[15vw]" },
  raincoats: { img: "https://picsum.photos/id/842/1440/1800", alt: "Wooden pier in rain and fog", title: "Raincoats", sub: "Where the story began.", buttons: ["Shop Women's Raincoats", "Shop Men's Raincoats"], size: "text-[15.4vw] lg:text-[17vw]" },
  daypacks: { img: "https://picsum.photos/id/735/1440/1800", alt: "Mist in a mountain gorge", title: "Daypacks", sub: "Carry the city, rain or shine.", buttons: ["Shop All Daypacks"], size: "text-[15.4vw] lg:text-[17vw]" },
  boots: { img: "https://picsum.photos/id/57/1440/1800", alt: "Wet cobblestone street between brick buildings", title: "Rain Boots", sub: "The boot after the rain.", buttons: ["Shop Women's Boots", "Shop Men's Boots"], size: "text-[15.4vw] lg:text-[17vw]" },
  layering: { img: "https://picsum.photos/id/1027/1440/1800", alt: "Portrait of a woman in soft light", title: "Layering", sub: "For the days in between.", buttons: ["Shop Women's Everyday", "Shop Men's Everyday"], size: "text-[14.9vw] lg:text-[15.9vw]" },
  home: { img: "https://picsum.photos/id/728/1440/1800", alt: "Small house under an overcast sky", title: "AT HOME", sub: "The kitchen, the Galeward way.", buttons: ["Explore the campaign", "Shop the collection"], size: "text-[15.4vw] lg:text-[17vw]", dark: true },
  stores: { img: "https://picsum.photos/id/1065/1440/1800", alt: "Narrow alley opening onto the sea", title: "Our Stores", sub: "Step into the urban outdoors.", buttons: ["Find a store near you"], size: "text-[15.4vw] lg:text-[17vw]" },
};

const FOOTER_COLUMNS = [
  { heading: "Service", items: ["Contact", "Shipping", "Returns", "Warranty", "Store locator", "Size guide", "Gift cards"] },
  { heading: "Company", items: ["About", "Careers", "Press", "Sustainability"] },
  { heading: "Social", items: ["Instagram", "Facebook", "Pinterest", "TikTok", "YouTube"] },
];
const FOOTER_LEGAL = ["Terms & Conditions", "Privacy Policy", "Cookie Policy", "Accessibility", "Sitemap", "Support"];

const BUTTON = "inline-flex h-10 w-full items-center justify-center rounded-full bg-button px-8 text-base font-bold text-white transition-colors duration-200 hover:bg-white hover:text-foreground lg:w-auto";
const LINK = "transition-all duration-200 hover:underline hover:underline-offset-2";

// ---------- Shared pieces ----------
// Fit-title: the vw size is a cap; when the text is wider than its stage, shrink it to span exactly the stage width.
function useFitTitle(deps: unknown[]) {
  const ref = useRef<HTMLHeadingElement>(null);
  useLayoutEffect(() => {
    const fit = () => {
      const el = ref.current;
      if (!el || !el.parentElement) return;
      el.style.fontSize = "";
      const cap = parseFloat(getComputedStyle(el).fontSize);
      const w = el.parentElement.clientWidth;
      const tw = el.scrollWidth;
      if (tw > w) el.style.fontSize = Math.floor(((cap * w) / tw) * 100) / 100 + "px";
    };
    fit();
    document.fonts?.ready.then(fit);
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return ref;
}

function Reveal({ src, alt, className }: { src: string; alt: string; className: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.img
      src={src}
      alt={alt}
      loading="lazy"
      className={className}
      initial={reduce ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1, ease: "easeInOut" }}
    />
  );
}

function Stage({ scene, lazy = true, first = false }: { scene: Scene; lazy?: boolean; first?: boolean }) {
  const t = useT();
  const { lang } = useContext(LangContext);
  const ref = useFitTitle([lang, scene.title]);
  const color = scene.dark ? "text-foreground" : "text-white";
  const Title = first ? "h1" : "h2";
  return (
    <section className="pin-track">
      {lazy ? (
        <Reveal src={scene.img} alt={t(scene.alt)} className="pin-media" />
      ) : (
        <img src={scene.img} alt={t(scene.alt)} loading="eager" className="pin-media" />
      )}
      <div className="pin-overlay">
        <div className="pin-stage">
          <Title ref={ref} className={`scene-title ${scene.size} font-semibold leading-[1.02] ${color} whitespace-nowrap`}>{t(scene.title)}</Title>
          <p className={`scene-sub ${scene.subMt ?? "mt-5"} text-2xl lg:text-5xl font-semibold leading-none ${color}`}>{t(scene.sub)}</p>
          <div className="mt-6 flex flex-col gap-2 lg:flex-row lg:gap-4">
            {scene.buttons.map((b) => (
              <a key={b} href="#" className={BUTTON}>
                {t(b)}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- Sections ----------
function Nav() {
  const t = useT();
  const { lang, setLang } = useContext(LangContext);
  const [open, setOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    nav.current?.querySelector("a")?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <header className="fixed inset-x-0 top-0 z-50 h-[52px] p-2">
      <div className="flex w-full items-center justify-between gap-1 lg:gap-2">
        <div className="flex items-center gap-1 lg:gap-2">
          <a href="#" className="pill inline-flex h-9 items-center gap-1.5 px-3 lg:px-4">
            <svg className="hidden size-4 lg:block" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M8 1.5 3 6.5v8h10v-8L8 1.5Z" stroke="#10100f" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M5.5 14.5v-4h5v4" stroke="#10100f" strokeWidth="1.5" />
            </svg>
            <span className="text-sm font-bold tracking-tight">GALEWARD</span>
          </a>
          <nav ref={nav} id="site-nav" className={`site-nav pill hidden h-9 items-center gap-8 px-4 lg:flex ${open ? "open" : ""}`}>
            {NAV_LINKS.map((l) => (
              <a key={l} href="#" onClick={() => setOpen(false)} className="text-sm font-normal uppercase tracking-tight transition-all duration-200 hover:underline hover:underline-offset-2">
                {t(l)}
              </a>
            ))}
          </nav>
          <button ref={menuButton} type="button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)} className="menu-button pill inline-flex h-9 items-center px-3 text-sm uppercase lg:hidden">
            {t("Menu")}
          </button>
        </div>
        <div className="flex items-center gap-1 lg:gap-2">
          <button type="button" className="pill inline-flex h-9 items-center gap-2 px-3 text-base font-bold lg:px-4">
            <Search size={16} />
            <span className="hidden lg:inline">{t("Search")}</span>
          </button>
          <button type="button" className="pill inline-flex h-9 items-center gap-2 px-3 text-base font-bold lg:px-4">
            <ShoppingBag size={16} />
            <span className="hidden lg:inline">{t("Cart (0)")}</span>
          </button>
          <div role="group" aria-label={t("Language")} className="pill lang-group">
            <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")}>
              EN
            </button>
            <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>
              中文
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

function ProductRail() {
  const t = useT();
  return (
    <section className="relative py-14">
      <div className="rail flex overflow-x-auto">
        {PRODUCTS.map((p) => (
          <div key={p.name} className="w-1/2 shrink-0 snap-start lg:w-1/4">
            <Reveal src={p.img} alt={t(p.name)} className="aspect-[2/3] w-full object-cover" />
            <div className="flex items-center justify-between px-4 pt-4 text-base font-semibold">
              <span>{t(p.name)}</span>
              <span>{p.price}</span>
            </div>
            <div className="flex gap-2 px-4 pt-2">
              {p.swatches.map((c, i) => (
                <span key={c} className={`size-2.5 rounded-full ${i === 0 ? "shadow-[0_0_0_1px_#ffffff,0_0_0_2px_rgba(16,16,15,0.2)]" : ""}`} style={{ background: c }} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute left-0 right-0 top-14 flex h-[540px] items-center justify-between px-4">
        <button type="button" aria-label={t("Previous products")} className="pointer-events-auto flex size-9 items-center justify-center rounded-full bg-white/80 text-foreground">
          <ChevronLeft size={20} />
        </button>
        <button type="button" aria-label={t("Next products")} className="pointer-events-auto flex size-9 items-center justify-center rounded-full bg-white/80 text-foreground">
          <ChevronRight size={20} />
        </button>
      </div>
    </section>
  );
}

function Categories() {
  const t = useT();
  const panels = [
    { img: "https://picsum.photos/id/978/700/900", alt: "Woman behind a rain-streaked window", label: "Shop Women" },
    { img: "https://picsum.photos/id/1009/700/900", alt: "Man facing the sea", label: "Shop Men" },
  ];
  return (
    <section className="py-14">
      <div className="flex flex-wrap">
        {panels.map((p) => (
          <a key={p.label} href="#" className="relative block h-[75vh] w-full lg:h-screen lg:flex-1">
            <Reveal src={p.img} alt={t(p.alt)} className="absolute inset-0 h-full w-full object-cover" />
            <span className="panel-label absolute left-4 top-1/2 -translate-y-1/2 text-5xl font-semibold text-white">{t(p.label)}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

function BagsGrid() {
  const t = useT();
  const cells = [
    { img: "https://picsum.photos/id/682/700/875", alt: "Concrete curves against the sky", label: "Shop Weekend Bags" },
    { img: "https://picsum.photos/id/1042/700/875", alt: "Long-exposure night sky", label: "Shop Cabin Luggage" },
  ];
  return (
    <section className="px-4 py-14">
      <div className="grid grid-cols-1 gap-2 lg:grid-cols-2">
        {cells.map((c) => (
          <a key={c.label} href="#" className="relative block">
            <Reveal src={c.img} alt={t(c.alt)} className="aspect-[4/5] w-full object-cover" />
            <span className="absolute bottom-4 left-4 text-base font-bold text-white">{t(c.label)}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

function VideoScene() {
  const t = useT();
  const { lang } = useContext(LangContext);
  const ref = useFitTitle([lang]);
  return (
    <section className="pin-track pin-track--video bg-foreground">
      <video className="pin-media" autoPlay loop muted playsInline poster="https://assets.mixkit.co/videos/2846/2846-thumb-1080-0.jpg">
        <source src="https://assets.mixkit.co/videos/2846/2846-720.mp4" type="video/mp4" />
      </video>
      <div className="pin-overlay">
        <div className="pin-stage">
          <h2 ref={ref} className="scene-title text-[10.2vw] lg:text-[10.9vw] font-semibold leading-[1.02] text-white whitespace-nowrap">{t("Harbour Sessions")}</h2>
          <p className="scene-sub mt-4 text-2xl lg:text-5xl font-semibold leading-none text-white">{t("Featuring Elin Mørk & The Quiet Tide.")}</p>
          <div className="mt-6 flex flex-col gap-2 lg:flex-row lg:gap-4">
            <a href="#" className={BUTTON}>{t("Watch the campaign")}</a>
            <a href="#" className={BUTTON}>{t("Shop the look")}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const t = useT();
  return (
    <footer className="mt-20 px-4 pb-4">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
        <div>
          <p className="text-xl font-semibold leading-tight">{t("All orders ship within 24 hours.")}</p>
          <p className="text-xl font-semibold leading-tight">{t("2-year product warranty")}</p>
          <p className="text-xl font-semibold leading-tight">{t("30-day free returns")}</p>
          <p className="mt-8 text-base font-semibold">{t("Get the weekly Galeward letter.")}</p>
          <p className="mt-2 max-w-md text-sm text-muted">{t("Early access, new drops, member offers and store events, straight to your inbox.")}</p>
          <a href="#" className="mt-5 inline-flex h-10 items-center justify-center rounded-full bg-button px-8 text-base font-bold text-white transition-colors duration-200 hover:bg-white hover:text-foreground">
            {t("Sign up")}
          </a>
        </div>
        <div className="grid grid-cols-2 gap-8 lg:col-span-2 lg:grid-cols-4">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <p className="text-sm font-semibold">{t(col.heading)}</p>
              <ul className="mt-4 flex flex-col gap-3 text-sm">
                {col.items.map((item) => (
                  <li key={item}>
                    <a href="#" className={LINK}>{t(item)}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="text-sm font-semibold">{t("Shipping to")}</p>
            <ul className="mt-4 flex flex-col gap-3 text-sm">
              <li>
                <a href="#" className="inline-flex items-center gap-1.5 underline underline-offset-2">
                  <Globe size={14} />
                  <span>{t("Rest of the World")}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="mt-16 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
        <span className="text-xs text-muted">{t("© 2026 Galeward ApS. All rights reserved.")}</span>
        {FOOTER_LEGAL.map((l) => (
          <a key={l} href="#" className="text-xs text-muted">{t(l)}</a>
        ))}
      </div>
      <div className="mt-6 overflow-hidden whitespace-nowrap text-[16vw] font-bold leading-[0.8] tracking-[-0.04em] text-foreground lg:text-[17vw]" aria-hidden="true">
        GALEWARD
      </div>
    </footer>
  );
}

// ---------- Page ----------
function Page() {
  return (
    <>
      <Nav />
      <main className="relative min-h-screen bg-background text-foreground font-sans">
        <Stage scene={SCENES.storm} lazy={false} first />
        <ProductRail />
        <Categories />
        <Stage scene={SCENES.raincoats} />
        <Stage scene={SCENES.daypacks} />
        <BagsGrid />
        <VideoScene />
        <Stage scene={SCENES.boots} />
        <Stage scene={SCENES.layering} />
        <Stage scene={SCENES.home} />
        <Stage scene={SCENES.stores} />
        <Footer />
      </main>
    </>
  );
}

export default function App() {
  return (
    <LangProvider>
      <Page />
    </LangProvider>
  );
}
