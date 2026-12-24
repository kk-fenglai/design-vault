/*
  Make it your shop
  1. Words, shop name, prices, address, phone, hours: edit CONTENT below. English and Chinese sit side by side. The shop name is set once, in brand.
  2. To open in Chinese first, set defaultLang to "zh".
  3. Photos: change the addresses in PHOTOS. Keep the pictures on your own site; the current ones load from Unsplash and Pexels.
  4. Yours to connect: newsletterUrl and social. Until then Subscribe says that nothing was sent.

  index.css
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+SC:wght@400;500;700&display=swap");

@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-background: #ffffff;
  --color-ink: #0c0e0f;
  --color-muted: #5a5f66;
  --color-accent: #0a7cc4;
  --color-sky: #ddf2fd;
  --color-field: #f4f5f6;
  --color-peach: #f6e1d0;
  --color-sage: #e3ead2;
  --color-butter: #fbedcb;
  --color-blush: #f6dcdd;
}
html, body { overflow-x: clip; }
html { background: #ffffff; color: #0c0e0f; -webkit-font-smoothing: antialiased; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] h1, html[lang="zh-CN"] h2 { line-height: 1.3; }

@media (prefers-reduced-motion: no-preference) { html { scroll-behavior: smooth; } }

.ticker-track { display: flex; width: max-content; animation: ticker 36s linear infinite; }
@keyframes ticker { to { transform: translateX(-50%); } }
@media (prefers-reduced-motion: reduce) { .ticker-track { animation: none; } }
*/

import { createContext, useContext, useEffect, useRef, useState, type ImgHTMLAttributes, type ReactNode } from "react";
import { motion, MotionConfig, type Variants } from "motion/react";
import { Menu } from "lucide-react";

type Lang = "en" | "zh";
type Text = string | { en: string; zh: string };

const CONTENT = {
  // Language shown first when the visitor has not picked one: "en" or "zh".
  defaultLang: "en",
  // The shop name. Every {brand} below, the logo and the large wordmarks follow it.
  brand: { en: "kumo", zh: "kumo" },
  // Text on the browser tab.
  pageTitle: { en: "{brand} · Slow-steeped cold brew", zh: "{brand} · 慢萃冷咖啡" },
  // Sample number. The call button and the phone link both use it.
  phone: "000 0000 0000",
  // Form address from your newsletter service. While it is "", Subscribe says that nothing was sent.
  newsletterUrl: "",
  // Your own pages. Set one to "" to hide its icon.
  social: {
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
    youtube: "https://www.youtube.com/",
  },
  nav: {
    menu: { en: "Menu", zh: "饮品" },
    story: { en: "Our story", zh: "品牌故事" },
    sourcing: { en: "Sourcing", zh: "原料产地" },
    visit: { en: "Find a cafe", zh: "查找门店" },
    open: { en: "Open menu", zh: "打开菜单" },
    close: { en: "Close menu", zh: "关闭菜单" },
    language: { en: "Language", zh: "语言" },
  },
  hero: {
    photoAlt: { en: "Two hands clinking iced drinks against a blue sky", zh: "蓝天下两只手碰杯的冰饮" },
    ticker: { en: "Slow steeped overnight • Poured over clear ice •", zh: "整夜慢萃 • 倒在透亮冰块上 •" },
    title1: { en: "Cold cups.", zh: "冰凉一杯，" },
    title2: { en: "Warm afternoons.", zh: "暖暖午后。" },
    text: {
      en: "Single-origin beans, steeped for a full night and served over clear ice. Smooth, bright and ready when you are.",
      zh: "单一产地咖啡豆，整夜冷萃，倒在透亮的冰块上。顺滑、明亮，随时等你来一杯。",
    },
    button: { en: "See the menu", zh: "查看饮品" },
  },
  menu: {
    title1: { en: "Four cold cups,", zh: "四杯冰饮，" },
    title2: { en: "made to share", zh: "适合分享" },
    button: { en: "Hours and address", zh: "营业时间和地址" },
  },
  // Prices are samples.
  drinks: [
    {
      name: { en: "Iced oat latte", zh: "冰燕麦拿铁" },
      price: { en: "$0.00", zh: "¥00" },
      text: {
        en: "Double espresso over creamy oat milk and big ice. Toasty, round and easy to love.",
        zh: "双份浓缩倒进绵密燕麦奶和大冰块。带一点烘烤香，圆润好入口。",
      },
      photoAlt: { en: "Iced latte in a tall glass", zh: "高玻璃杯里的冰拿铁" },
    },
    {
      name: { en: "Iced matcha cloud", zh: "冰抹茶云朵" },
      price: { en: "$0.00", zh: "¥00" },
      text: {
        en: "Ceremonial matcha whisked smooth and poured over cold milk. Calm, grassy focus.",
        zh: "礼仪级抹茶细细打匀，倒在冰牛奶上。清新草本，安静提神。",
      },
      photoAlt: { en: "Layered iced matcha with a black straw", zh: "插着黑吸管的分层冰抹茶" },
    },
    {
      name: { en: "Mango cold cream", zh: "芒果冰奶霜" },
      price: { en: "$0.00", zh: "¥00" },
      text: {
        en: "Sun-ripe mango folded into chilled cream. Sweet, thick and a little bit tropical.",
        zh: "熟透的芒果拌进冰凉奶霜。香甜浓稠，带一点热带风味。",
      },
      photoAlt: { en: "Mango drink with a striped straw", zh: "插着条纹吸管的芒果饮" },
    },
    {
      name: { en: "Hibiscus berry fizz", zh: "洛神莓果气泡" },
      price: { en: "$0.00", zh: "¥00" },
      text: {
        en: "Tart hibiscus and crushed berries topped with sparkling water. Bright and zippy.",
        zh: "微酸洛神花配碾碎莓果，再加一层气泡水。明亮又爽口。",
      },
      photoAlt: { en: "Red berry drink with ice and a straw", zh: "加冰插吸管的红色莓果饮" },
    },
  ],
  story: {
    photoAlt: { en: "A tall iced drink on a ledge above the sea", zh: "海边矮墙上的一杯冰饮" },
    title1: { en: "Steeped slowly,", zh: "慢慢浸泡，" },
    title2: { en: "poured for sunshine", zh: "为晴天而倒" },
    text1: {
      en: "{brand} began on a hot balcony with one jar and a long wait. We still steep every batch cold and slow, so each glass comes out smooth, low in bitterness and gently sweet.",
      zh: "{brand}起步于一个炎热的阳台：一个玻璃罐，一夜的等待。现在每一批依然低温慢萃，所以每一杯都顺滑、少苦涩，带着自然的回甘。",
    },
    text2: {
      en: "We work with three small farms and roast in short runs, keeping the list of ingredients short too.",
      zh: "我们只和三家小农场合作，小批量烘焙，配料表也一样短。",
    },
    stats: [
      { value: "16h", label: { en: "Cold steep, every batch", zh: "每批冷萃时长" } },
      { value: "3", label: { en: "Partner farms we visit", zh: "定期拜访的合作农场" } },
      { value: "0g", label: { en: "Added sugar in black brew", zh: "黑咖啡里的添加糖" } },
    ],
  },
  cta: {
    photoAlt: { en: "Iced milk coffee with a straw on a sunlit wooden table outdoors", zh: "户外木桌上插着吸管的冰奶咖啡，阳光斜照" },
    title1: { en: "Clear ice. Honest beans.", zh: "透亮冰块，诚实好豆，" },
    title2: { en: "A better cold brew.", zh: "一杯更好的冷萃。" },
  },
  // Sample address and hours. Replace them, then set both languages of note to "" to hide it.
  visit: {
    title1: { en: "Come by,", zh: "来坐坐，" },
    title2: { en: "stay for a cold one", zh: "喝杯冰的" },
    note: {
      en: "Sample details. Replace the address, phone, hours and prices before you publish.",
      zh: "示例信息。发布前请换成你自己的地址、电话、营业时间和价格。",
    },
    button: { en: "Call the shop", zh: "打电话给门店" },
    addressLabel: { en: "Address", zh: "地址" },
    address: { en: "123 Sample Street, Your City", zh: "你的城市，示例路 123 号" },
    phoneLabel: { en: "Phone", zh: "电话" },
    hoursLabel: { en: "Hours", zh: "营业时间" },
    hours: [
      { days: { en: "Monday to Friday", zh: "周一至周五" }, time: "00:00 – 00:00" },
      { days: { en: "Saturday and Sunday", zh: "周六、周日" }, time: "00:00 – 00:00" },
    ],
  },
  footer: {
    text: { en: "Cold brew made slowly, inspired by long summer afternoons", zh: "慢慢做的冷萃，灵感来自漫长的夏日午后" },
    newsletter: { en: "Newsletter", zh: "订阅通讯" },
    email: { en: "Email address", zh: "邮箱地址" },
    subscribe: { en: "Subscribe", zh: "订阅" },
    notConnected: {
      en: "Sign-up is not connected yet, so nothing was sent.",
      zh: "订阅还没有接通，邮箱没有发送出去。",
    },
    drinks: { en: "Drinks", zh: "饮品" },
    company: { en: "Company", zh: "关于我们" },
    contact: { en: "Contact", zh: "联系我们" },
    follow: { en: "Follow", zh: "关注我们" },
    copyright: { en: "© 2026 {brand}", zh: "© 2026 {brand}" },
    tagline: { en: "Brewed in small batches", zh: "小批量酿造" },
  },
};

const PHOTOS = {
  hero: "https://images.pexels.com/photos/8679624/pexels-photo-8679624.jpeg?auto=compress&cs=tinysrgb&w=1920",
  drinks: [
    "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=800&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1749280447307-31a68eb38673?w=800&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=800&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1560351520-48e05f3d7d16?w=800&q=80&auto=format&fit=crop",
  ],
  story: "https://images.pexels.com/photos/12652901/pexels-photo-12652901.jpeg?auto=compress&cs=tinysrgb&w=1800",
  cta: "https://images.pexels.com/photos/34710476/pexels-photo-34710476.jpeg?auto=compress&cs=tinysrgb&w=1920",
};

const pick = (text: Text, lang: Lang) => (typeof text === "string" ? text : text[lang] || text.en);

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = () => {
  const { lang } = useContext(LangContext);
  return (text: Text) => pick(text, lang).replaceAll("{brand}", () => pick(CONTENT.brand, lang));
};

const asLang = (value: string | null): Lang | null => (value === "en" || value === "zh" ? value : null);

function firstLang(): Lang {
  let saved: string | null = null;
  try {
    saved = localStorage.getItem("lang");
  } catch {}
  return asLang(new URLSearchParams(location.search).get("lang")) ?? asLang(saved) ?? asLang(CONTENT.defaultLang) ?? "en";
}

function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(asLang(CONTENT.defaultLang) ?? "en");
  useEffect(() => setLangState(firstLang()), []);
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = pick(CONTENT.pageTitle, lang).replaceAll("{brand}", () => pick(CONTENT.brand, lang));
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  };
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

const EASE = [0.44, 0, 0.56, 1] as const;
const reveal = (y: number, delay = 0) => ({
  initial: { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, ease: EASE, delay },
});

const NAV_LINKS = [
  { href: "#menu", text: CONTENT.nav.menu },
  { href: "#story", text: CONTENT.nav.story },
  { href: "#sourcing", text: CONTENT.nav.sourcing },
];

const CARD_FILLS = ["bg-peach", "bg-sage", "bg-butter", "bg-blush"];

const FOOTER_COLS = [
  { title: CONTENT.footer.drinks, links: CONTENT.drinks.map((d, i) => ({ href: `#drink-${i + 1}`, text: d.name })) },
  {
    title: CONTENT.footer.company,
    links: [
      { href: "#story", text: CONTENT.nav.story },
      { href: "#sourcing", text: CONTENT.nav.sourcing },
      { href: "#visit", text: CONTENT.footer.contact },
    ],
  },
];

const TEL = `tel:${CONTENT.phone.replace(/[^\d+]/g, "")}`;

const SOCIAL = [
  {
    label: "Instagram",
    url: CONTENT.social.instagram,
    paths: (
      <>
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </>
    ),
  },
  { label: "Facebook", url: CONTENT.social.facebook, paths: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /> },
  {
    label: "YouTube",
    url: CONTENT.social.youtube,
    paths: (
      <>
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3z" />
      </>
    ),
  },
].filter((s) => s.url);

function LangSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div role="group" aria-label={t(CONTENT.nav.language)} className="flex items-center rounded-[99px] bg-white/20 p-1 backdrop-blur-[2px]">
      {(["en", "zh"] as const).map((l) => (
        <button
          key={l}
          type="button"
          data-lang={l}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`h-8 rounded-[99px] px-3 text-sm font-semibold ${lang === l ? "bg-white text-ink" : "text-white"}`}
        >
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

const BTN = "group inline-flex h-[62px] w-fit items-center rounded-[99px] px-10 text-base font-semibold transition-colors duration-300 ease-[cubic-bezier(0.44,0,0.56,1)]";
const BTN_DARK = `${BTN} bg-ink text-white hover:bg-accent`;
const BTN_LIGHT = `${BTN} bg-white text-ink hover:bg-field`;

function Roll({ label }: { label: string }) {
  return (
    <span className="block h-[19px] overflow-hidden leading-[19px]">
      <span className="flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.44,0,0.56,1)] group-hover:-translate-y-1/2">
        <span>{label}</span>
        <span aria-hidden="true">{label}</span>
      </span>
    </span>
  );
}

/** A photo that fails to load disappears, so the fill behind it shows instead of a broken-image icon. */
function Photo(props: ImgHTMLAttributes<HTMLImageElement>) {
  const [failed, setFailed] = useState(false);
  return <img {...props} onError={() => setFailed(true)} style={failed ? { visibility: "hidden" } : undefined} />;
}

const WORDMARK_FONT = 'Inter, "Noto Sans SC", sans-serif';

function measureWordmark(name: string) {
  const ctx = document.createElement("canvas").getContext("2d");
  if (!ctx) return null;
  ctx.font = `700 100px ${WORDMARK_FONT}`;
  const m = ctx.measureText(name);
  const width = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
  const height = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
  const scale = Math.min(980 / width, 276 / height);
  return {
    viewBox: `0 0 1000 ${Math.ceil(height * scale + 14)}`,
    fontSize: 100 * scale,
    x: (1000 - width * scale) / 2 + m.actualBoundingBoxLeft * scale,
    y: 7 + m.actualBoundingBoxAscent * scale,
  };
}

/** The shop name as large as the width allows, never cut off, for Latin and Chinese names of any length. */
function Wordmark({ className }: { className: string }) {
  const name = useT()(CONTENT.brand);
  const [fit, setFit] = useState<ReturnType<typeof measureWordmark>>(null);
  useEffect(() => {
    let current = true;
    const update = () => current && setFit(measureWordmark(name));
    update();
    document.fonts.load(`700 100px ${WORDMARK_FONT}`, name).then(update, () => {});
    return () => {
      current = false;
    };
  }, [name]);
  return (
    <svg viewBox={fit?.viewBox ?? "0 0 1000 290"} aria-hidden="true" className={`block h-auto select-none ${className}`}>
      {fit && (
        <text x={fit.x} y={fit.y} fontFamily={WORDMARK_FONT} fontWeight="700" fontSize={fit.fontSize}>
          {name}
        </text>
      )}
    </svg>
  );
}

function Nav() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE }}
      className="relative z-30 flex h-[72px] items-center justify-between gap-3 px-5 text-white md:h-[88px] md:px-8 min-[1470px]:px-[60px]"
    >
      <a href="#top" className="flex min-w-0 items-center gap-2 lg:max-w-[26vw]">
        <svg viewBox="0 0 32 32" aria-hidden="true" className="size-7 shrink-0" fill="currentColor">
          <path d="M9 24a6 6 0 0 1-.6-11.97A8 8 0 0 1 23.6 10.2 7 7 0 0 1 23 24H9z" />
        </svg>
        <span className="truncate text-[30px] font-bold leading-[1.3] tracking-[-0.04em]">{t(CONTENT.brand)}</span>
      </a>
      <nav className="absolute left-1/2 hidden -translate-x-1/2 gap-6 lg:flex">
        {NAV_LINKS.map((l) => (
          <a key={l.href} href={l.href} className="text-base font-medium text-white transition-opacity duration-200 ease-[cubic-bezier(0.44,0,0.56,1)] hover:opacity-70">
            {t(l.text)}
          </a>
        ))}
      </nav>
      <div className="flex shrink-0 items-center gap-3">
        <LangSwitch />
        <a href="#visit" className={`${BTN_LIGHT} hidden md:inline-flex`}>
          <Roll label={t(CONTENT.nav.visit)} />
        </a>
        <button
          ref={button}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={t(open ? CONTENT.nav.close : CONTENT.nav.open)}
          onClick={() => setOpen(!open)}
          className="grid size-10 place-items-center text-white lg:hidden"
        >
          <Menu size={24} />
        </button>
        <div id="mobile-menu" hidden={!open} className="absolute inset-x-5 top-full rounded-[28px] bg-white p-4 text-ink md:left-auto md:right-8 md:w-[320px] lg:hidden">
          {[...NAV_LINKS, { href: "#visit", text: CONTENT.nav.visit }].map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block px-4 py-3 text-lg font-semibold">
              {t(l.text)}
            </a>
          ))}
        </div>
      </div>
    </motion.header>
  );
}

const heroParent: Variants = { show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } } };
const heroChild: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

function Hero() {
  const t = useT();
  const phrase = t(CONTENT.hero.ticker);
  return (
    <section id="top" className="relative h-[844px] overflow-hidden bg-accent md:h-screen md:max-h-[900px] md:min-h-[700px] min-[1470px]:max-h-none">
      <Nav />
      <Photo src={PHOTOS.hero} alt={t(CONTENT.hero.photoAlt)} className="absolute inset-0 size-full object-cover object-[50%_45%]" />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-white/55 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-[15%] select-none overflow-hidden md:top-[21%] min-[1470px]:top-[33%]">
        <div className="ticker-track" aria-hidden="true">
          {[0, 1].map((i) => (
            <p key={i} className="whitespace-nowrap pr-8 text-[56px] font-bold uppercase leading-none tracking-[-0.04em] text-ink/10 md:text-[100px] min-[1470px]:text-[180px]">
              {phrase}
            </p>
          ))}
        </div>
      </div>
      <motion.div
        initial="hidden"
        animate="show"
        variants={heroParent}
        className="absolute inset-x-0 bottom-0 px-5 pb-10 md:px-8 md:pb-[60px] min-[1470px]:flex min-[1470px]:items-end min-[1470px]:justify-between min-[1470px]:px-[60px]"
      >
        <motion.h1 variants={heroChild} className="text-5xl font-bold leading-none tracking-[-0.04em] text-ink md:text-[72px] min-[1470px]:text-[96px]">
          {t(CONTENT.hero.title1)}
          <br />
          {t(CONTENT.hero.title2)}
        </motion.h1>
        <motion.div variants={heroChild} className="min-[1470px]:w-[520px]">
          <p className="mt-6 max-w-[440px] text-lg leading-[1.5] text-ink min-[1470px]:mt-0 min-[1470px]:max-w-none min-[1470px]:text-xl">
            {t(CONTENT.hero.text)}
          </p>
          <a href="#menu" className={`${BTN_DARK} mt-8 min-[1470px]:mt-6`}>
            <Roll label={t(CONTENT.hero.button)} />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Products() {
  const t = useT();
  return (
    <section id="menu" className="pt-[100px] min-[1470px]:pt-[120px]">
      <div className="mx-auto w-full max-w-[1414px] px-5 md:px-8">
        <motion.div {...reveal(80)} className="flex items-end justify-between gap-6">
          <h2 className="text-[40px] font-bold leading-[1.05] tracking-[-0.03em] md:text-[52px] min-[1470px]:text-[64px]">
            {t(CONTENT.menu.title1)}
            <br />
            {t(CONTENT.menu.title2)}
          </h2>
          <a href="#visit" className={`${BTN_LIGHT} hidden shadow-[inset_0_0_0_1px_rgba(12,14,15,0.1)] sm:inline-flex`}>
            <Roll label={t(CONTENT.menu.button)} />
          </a>
        </motion.div>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {CONTENT.drinks.map((d, i) => (
            <motion.article
              key={i}
              id={`drink-${i + 1}`}
              {...reveal(60, (i % 2) * 0.1)}
              className={`relative flex h-[560px] scroll-mt-6 flex-col overflow-hidden rounded-[28px] px-8 pt-9 md:h-[640px] min-[1470px]:h-[760px] min-[1470px]:px-12 min-[1470px]:pt-12 ${CARD_FILLS[i]}`}
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-2xl font-semibold leading-[1.2] tracking-[-0.01em] md:text-[28px] min-[1470px]:text-[32px]">{t(d.name)}</h3>
                <p className="shrink-0 text-lg font-semibold min-[1470px]:text-xl">{t(d.price)}</p>
              </div>
              <p className="mt-4 max-w-[360px] text-base leading-[1.55] text-ink min-[1470px]:max-w-[400px]">{t(d.text)}</p>
              <a href="#visit" className={`${BTN_LIGHT} mt-8`}>
                <Roll label={t(CONTENT.nav.visit)} />
              </a>
              <div className="mx-auto mt-auto h-[300px] w-[240px] overflow-hidden rounded-t-[20px] md:h-[330px] md:w-[260px] min-[1470px]:h-[420px] min-[1470px]:w-[300px]">
                <Photo src={PHOTOS.drinks[i]} alt={t(d.photoAlt)} loading="lazy" className="size-full object-cover" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Story() {
  const t = useT();
  return (
    <section id="story" className="mt-[100px] bg-sky py-[60px] md:py-[100px]">
      <div className="mx-auto w-full max-w-[1414px] px-5 md:px-8 min-[1470px]:grid min-[1470px]:grid-cols-2 min-[1470px]:items-center min-[1470px]:gap-24">
        <motion.div {...reveal(40)} className="relative aspect-[1.3/1] overflow-hidden rounded-[28px] bg-white md:aspect-[2.41/1] min-[1470px]:aspect-auto min-[1470px]:h-[760px]">
          <Photo src={PHOTOS.story} alt={t(CONTENT.story.photoAlt)} loading="lazy" className="absolute inset-0 size-full object-cover" />
          <div className="pointer-events-none absolute inset-0 grid place-items-center">
            <Wordmark className="w-[78%] max-w-[600px] fill-ink/10" />
          </div>
        </motion.div>
        <div className="mt-12 min-[1470px]:mt-0">
          <motion.div {...reveal(80)} className="max-w-[520px] min-[1470px]:max-w-none">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted min-[1470px]:text-[13px]">{t(CONTENT.nav.story)}</p>
            <h2 className="mt-3 text-[40px] font-bold leading-[1.05] tracking-[-0.03em] md:text-[52px] min-[1470px]:text-[64px]">
              {t(CONTENT.story.title1)}
              <br />
              {t(CONTENT.story.title2)}
            </h2>
            <p className="mt-6 max-w-[520px] text-lg leading-[1.5] text-muted min-[1470px]:text-xl">
              {t(CONTENT.story.text1)}
            </p>
            <p id="sourcing" className="mt-4 max-w-[520px] scroll-mt-8 text-lg leading-[1.5] text-muted min-[1470px]:text-xl">
              {t(CONTENT.story.text2)}
            </p>
          </motion.div>
          <div className="mt-12 h-px bg-accent/35" />
          <motion.div {...reveal(60)} className="mt-8 grid grid-cols-3 gap-4 md:gap-8">
            {CONTENT.story.stats.map((s) => (
              <div key={s.value}>
                <div className="text-[32px] font-semibold leading-none tracking-[-0.02em] md:text-[40px]">{s.value}</div>
                <div className="mt-2 text-sm text-muted">{t(s.label)}</div>
              </div>
            ))}
          </motion.div>
          <a href="#menu" className={`${BTN_DARK} mt-10`}>
            <Roll label={t(CONTENT.hero.button)} />
          </a>
        </div>
      </div>
    </section>
  );
}

function PhotoCta() {
  const t = useT();
  return (
    <section className="relative h-[560px] overflow-hidden bg-accent md:h-[640px] min-[1470px]:h-[820px]">
      <Photo src={PHOTOS.cta} alt={t(CONTENT.cta.photoAlt)} loading="lazy" className="absolute inset-0 size-full object-cover object-[50%_73%]" />
      <div className="absolute inset-0" style={{ background: "linear-gradient(160deg, rgba(12,14,15,0.5) 0%, rgba(12,14,15,0.36) 38%, rgba(12,14,15,0) 58%)" }} />
      <motion.div {...reveal(80)} className="relative mx-auto w-full max-w-[1414px] px-5 pt-12 md:px-8 md:pt-14 min-[1470px]:pt-[72px]">
        <h2 className="max-w-[560px] text-[32px] font-semibold leading-[1.1] tracking-[-0.025em] text-white md:text-[40px] min-[1470px]:max-w-[640px] min-[1470px]:text-[48px]">
          {t(CONTENT.cta.title1)}
          <br />
          {t(CONTENT.cta.title2)}
        </h2>
        <a href="#visit" className={`${BTN_LIGHT} mt-8`}>
          <Roll label={t(CONTENT.nav.visit)} />
        </a>
      </motion.div>
    </section>
  );
}

function Visit() {
  const t = useT();
  const { visit } = CONTENT;
  const row = "border-t border-ink/10 py-6";
  return (
    <section id="visit" className="py-[80px] md:py-[100px]">
      <div className="mx-auto grid w-full max-w-[1414px] gap-12 px-5 md:grid-cols-2 md:px-8">
        <motion.div {...reveal(80)}>
          <h2 className="text-[40px] font-bold leading-[1.05] tracking-[-0.03em] md:text-[52px] min-[1470px]:text-[64px]">
            {t(visit.title1)}
            <br />
            {t(visit.title2)}
          </h2>
          {t(visit.note) && <p className="mt-6 max-w-[440px] text-base leading-[1.55] text-muted">{t(visit.note)}</p>}
          <a href={TEL} className={`${BTN_DARK} mt-8`}>
            <Roll label={t(visit.button)} />
          </a>
        </motion.div>
        <motion.dl {...reveal(60)} className="text-lg leading-[1.5] min-[1470px]:text-xl">
          <div className={row}>
            <dt className="text-sm text-muted">{t(visit.addressLabel)}</dt>
            <dd className="mt-2 font-semibold">{t(visit.address)}</dd>
          </div>
          <div className={row}>
            <dt className="text-sm text-muted">{t(visit.phoneLabel)}</dt>
            <dd className="mt-2 font-semibold">
              <a href={TEL} className="transition-opacity duration-200 hover:opacity-70">
                {CONTENT.phone}
              </a>
            </dd>
          </div>
          <div className={row}>
            <dt className="text-sm text-muted">{t(visit.hoursLabel)}</dt>
            <dd className="mt-2 font-semibold">
              {visit.hours.map((h, i) => (
                <div key={i} className="flex flex-wrap justify-between gap-x-6">
                  <span>{t(h.days)}</span>
                  <span>{t(h.time)}</span>
                </div>
              ))}
            </dd>
          </div>
        </motion.dl>
      </div>
    </section>
  );
}

function Footer() {
  const t = useT();
  const [notConnected, setNotConnected] = useState(false);
  return (
    <footer className="bg-white px-5 pb-7 pt-16 md:px-8 min-[1470px]:px-[60px] min-[1470px]:pt-20">
      <motion.div {...reveal(60)} className="min-[1470px]:grid min-[1470px]:grid-cols-2">
        <div>
          <h3 className="max-w-[400px] text-2xl font-semibold leading-[1.2] tracking-[-0.01em] md:text-[28px] min-[1470px]:max-w-[380px] min-[1470px]:text-[32px]">
            {t(CONTENT.footer.text)}
          </h3>
          <p className="mt-12 text-sm min-[1470px]:mt-9">{t(CONTENT.footer.newsletter)}</p>
          <form
            method="post"
            action={CONTENT.newsletterUrl || undefined}
            onSubmit={(e) => {
              if (CONTENT.newsletterUrl) return;
              e.preventDefault();
              setNotConnected(true);
            }}
            className="mt-3 flex h-[52px] w-full max-w-[400px] items-center rounded-[99px] bg-field p-1 pl-5"
          >
            <input type="email" name="email" required placeholder="you@example.com" aria-label={t(CONTENT.footer.email)} className="min-w-0 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-muted" />
            <button type="submit" className="h-full rounded-[99px] bg-white px-6 text-base font-semibold text-ink">
              {t(CONTENT.footer.subscribe)}
            </button>
          </form>
          <p role="status" className="mt-3 max-w-[400px] text-sm">
            {notConnected && t(CONTENT.footer.notConnected)}
          </p>
        </div>
        <div className="mt-14 grid gap-12 md:grid-cols-2 min-[1470px]:mt-0">
          {FOOTER_COLS.map((col, i) => (
            <div key={i}>
              <h4 className="text-2xl font-semibold tracking-[-0.01em] md:text-[28px] min-[1470px]:text-[32px]">{t(col.title)}</h4>
              <ul className="mt-6 flex flex-col gap-4 text-base">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="transition-opacity duration-200 hover:opacity-70">
                      {t(l.text)}
                    </a>
                  </li>
                ))}
              </ul>
              {i === 1 && SOCIAL.length > 0 && (
                <>
                  <p className="mt-8 text-sm">{t(CONTENT.footer.follow)}</p>
                  <div className="mt-3 flex gap-2">
                    {SOCIAL.map(({ label, url, paths }) => (
                      <a key={label} href={url} target="_blank" rel="noreferrer" aria-label={label} className="grid size-10 place-items-center rounded-full bg-field text-ink">
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          {paths}
                        </svg>
                      </a>
                    ))}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </motion.div>
      <Wordmark className="mt-16 w-full fill-ink md:mt-20" />
      <div className="mt-10 flex items-center justify-between text-sm">
        <span>{t(CONTENT.footer.copyright)}</span>
        <span>{t(CONTENT.footer.tagline)}</span>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <LangProvider>
      <MotionConfig reducedMotion="user">
        <main className="relative min-h-screen bg-background font-sans text-ink">
          <Hero />
          <Products />
          <Story />
          <PhotoCta />
          <Visit />
          <Footer />
        </main>
      </MotionConfig>
    </LangProvider>
  );
}
