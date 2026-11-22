/* index.css
Google Fonts: https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+SC:wght@400;500;700&display=swap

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

.ticker-track { display: flex; width: max-content; animation: ticker 36s linear infinite; }
@keyframes ticker { to { transform: translateX(-50%); } }
@media (prefers-reduced-motion: reduce) { .ticker-track { animation: none; } }
*/

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { motion, MotionConfig, type Variants } from "motion/react";
import { Menu } from "lucide-react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Menu": "饮品",
  "Our story": "品牌故事",
  "Sourcing": "原料产地",
  "Find a cafe": "查找门店",
  "Open menu": "打开菜单",
  "Language": "语言",
  "Two hands clinking iced drinks against a blue sky": "蓝天下两只手碰杯的冰饮",
  "Slow steeped overnight • Poured over clear ice •": "整夜慢萃 • 倒在透亮冰块上 •",
  "Cold cups.": "冰凉一杯，",
  "Warm afternoons.": "暖暖午后。",
  "Single-origin beans, steeped for a full night and served over clear ice. Smooth, bright and ready when you are.": "单一产地咖啡豆，整夜冷萃，倒在透亮的冰块上。顺滑、明亮，随时等你来一杯。",
  "See the menu": "查看饮品",
  "Four cold cups,": "四杯冰饮，",
  "made to share": "适合分享",
  "View all drinks": "查看全部饮品",
  "Iced oat latte": "冰燕麦拿铁",
  "Double espresso over creamy oat milk and big ice. Toasty, round and easy to love.": "双份浓缩倒进绵密燕麦奶和大冰块。带一点烘烤香，圆润好入口。",
  "Iced latte in a tall glass": "高玻璃杯里的冰拿铁",
  "Iced matcha cloud": "冰抹茶云朵",
  "Ceremonial matcha whisked smooth and poured over cold milk. Calm, grassy focus.": "礼仪级抹茶细细打匀，倒在冰牛奶上。清新草本，安静提神。",
  "Layered iced matcha with a black straw": "插着黑吸管的分层冰抹茶",
  "Mango cold cream": "芒果冰奶霜",
  "Sun-ripe mango folded into chilled cream. Sweet, thick and a little bit tropical.": "熟透的芒果拌进冰凉奶霜。香甜浓稠，带一点热带风味。",
  "Mango drink with a striped straw": "插着条纹吸管的芒果饮",
  "Hibiscus berry fizz": "洛神莓果气泡",
  "Tart hibiscus and crushed berries topped with sparkling water. Bright and zippy.": "微酸洛神花配碾碎莓果，再加一层气泡水。明亮又爽口。",
  "Red berry drink with ice and a straw": "加冰插吸管的红色莓果饮",
  "A tall iced drink on a ledge above the sea": "海边矮墙上的一杯冰饮",
  "Steeped slowly,": "慢慢浸泡，",
  "poured for sunshine": "为晴天而倒",
  "kumo began on a hot balcony with one jar and a long wait. We still steep every batch cold and slow, so each glass comes out smooth, low in bitterness and gently sweet.": "kumo 起步于一个炎热的阳台：一个玻璃罐，一夜的等待。现在每一批依然低温慢萃，所以每一杯都顺滑、少苦涩，带着自然的回甘。",
  "We work with three small farms and roast in short runs, keeping the list of ingredients short too.": "我们只和三家小农场合作，小批量烘焙，配料表也一样短。",
  "Cold steep, every batch": "每批冷萃时长",
  "Partner farms we visit": "定期拜访的合作农场",
  "Added sugar in black brew": "黑咖啡里的添加糖",
  "Meet our farms": "认识我们的农场",
  "Iced drink with a striped straw on a sunny garden table": "阳光花园桌上插着条纹吸管的冰饮",
  "Clear ice. Honest beans.": "透亮冰块，诚实好豆，",
  "A better cold brew.": "一杯更好的冷萃。",
  "Learn more": "了解更多",
  "Cold brew made slowly, inspired by long summer afternoons": "慢慢做的冷萃，灵感来自漫长的夏日午后",
  "Newsletter": "订阅通讯",
  "Email address": "邮箱地址",
  "Subscribe": "订阅",
  "Drinks": "饮品",
  "Cold brew": "冷萃咖啡",
  "Company": "关于我们",
  "Contact": "联系我们",
  "Follow": "关注我们",
  "Brewed in small batches": "小批量酿造",
  "© 2026 kumo coffee": "© 2026 kumo 咖啡",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
};

function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    try {
      if (localStorage.getItem("lang") === "zh") setLangState("zh");
    } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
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

const IMG = {
  hero: "https://images.pexels.com/photos/8679624/pexels-photo-8679624.jpeg?auto=compress&cs=tinysrgb&w=1920",
  story: "https://images.pexels.com/photos/12652901/pexels-photo-12652901.jpeg?auto=compress&cs=tinysrgb&w=1800",
  cta: "https://images.unsplash.com/photo-1633379207988-01066ba8a55d?w=1920&q=80&auto=format&fit=crop",
};

const NAV_LINKS = ["Menu", "Our story", "Sourcing"];

const drinks = (t: T) => [
  {
    bg: "bg-peach",
    title: t("Iced oat latte"),
    body: t("Double espresso over creamy oat milk and big ice. Toasty, round and easy to love."),
    img: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=800&q=80&auto=format&fit=crop",
    alt: t("Iced latte in a tall glass"),
  },
  {
    bg: "bg-sage",
    title: t("Iced matcha cloud"),
    body: t("Ceremonial matcha whisked smooth and poured over cold milk. Calm, grassy focus."),
    img: "https://images.unsplash.com/photo-1749280447307-31a68eb38673?w=800&q=80&auto=format&fit=crop",
    alt: t("Layered iced matcha with a black straw"),
  },
  {
    bg: "bg-butter",
    title: t("Mango cold cream"),
    body: t("Sun-ripe mango folded into chilled cream. Sweet, thick and a little bit tropical."),
    img: "https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=800&q=80&auto=format&fit=crop",
    alt: t("Mango drink with a striped straw"),
  },
  {
    bg: "bg-blush",
    title: t("Hibiscus berry fizz"),
    body: t("Tart hibiscus and crushed berries topped with sparkling water. Bright and zippy."),
    img: "https://images.unsplash.com/photo-1560351520-48e05f3d7d16?w=800&q=80&auto=format&fit=crop",
    alt: t("Red berry drink with ice and a straw"),
  },
];

const stats = (t: T) => [
  { value: "16h", label: t("Cold steep, every batch") },
  { value: "3", label: t("Partner farms we visit") },
  { value: "0g", label: t("Added sugar in black brew") },
];

const footerCols = (t: T) => [
  { title: t("Drinks"), links: [t("Iced oat latte"), t("Iced matcha cloud"), t("Cold brew"), t("Find a cafe")] },
  { title: t("Company"), links: [t("Our story"), t("Sourcing"), t("Contact")] },
];

const SOCIAL: { label: string; paths: ReactNode }[] = [
  {
    label: "Instagram",
    paths: (
      <>
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </>
    ),
  },
  { label: "Facebook", paths: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /> },
  {
    label: "YouTube",
    paths: (
      <>
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3z" />
      </>
    ),
  },
];

function LangSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div role="group" aria-label={t("Language")} className="flex items-center rounded-[99px] bg-white/20 p-1 backdrop-blur-[2px]">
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

function Nav() {
  const t = useT();
  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE }}
      className="relative z-30 flex h-[72px] items-center justify-between px-5 text-white md:h-[88px] md:px-8 min-[1470px]:px-[60px]"
    >
      <a href="#" className="flex items-center gap-2">
        <svg viewBox="0 0 32 32" aria-hidden="true" className="size-7" fill="currentColor">
          <path d="M9 24a6 6 0 0 1-.6-11.97A8 8 0 0 1 23.6 10.2 7 7 0 0 1 23 24H9z" />
        </svg>
        <span className="text-[30px] font-bold leading-none tracking-[-0.04em]">kumo</span>
      </a>
      <nav className="absolute left-1/2 hidden -translate-x-1/2 gap-6 md:flex">
        {NAV_LINKS.map((l) => (
          <a key={l} href="#" className="text-base font-medium text-white transition-opacity duration-200 ease-[cubic-bezier(0.44,0,0.56,1)] hover:opacity-70">
            {t(l)}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-3">
        <LangSwitch />
        <a href="#" className={`${BTN_LIGHT} hidden md:inline-flex`}>
          <Roll label={t("Find a cafe")} />
        </a>
        <button type="button" aria-label={t("Open menu")} className="grid size-10 place-items-center text-white md:hidden">
          <Menu size={24} />
        </button>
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
  const phrase = t("Slow steeped overnight • Poured over clear ice •");
  return (
    <section className="relative h-[844px] overflow-hidden md:h-screen md:max-h-[900px] md:min-h-[700px] min-[1470px]:max-h-none">
      <Nav />
      <img src={IMG.hero} alt={t("Two hands clinking iced drinks against a blue sky")} className="absolute inset-0 size-full object-cover object-[50%_45%]" />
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
          {t("Cold cups.")}
          <br />
          {t("Warm afternoons.")}
        </motion.h1>
        <motion.div variants={heroChild} className="min-[1470px]:w-[520px]">
          <p className="mt-6 max-w-[440px] text-lg leading-[1.5] text-ink min-[1470px]:mt-0 min-[1470px]:max-w-none min-[1470px]:text-xl">
            {t("Single-origin beans, steeped for a full night and served over clear ice. Smooth, bright and ready when you are.")}
          </p>
          <a href="#" className={`${BTN_DARK} mt-8 min-[1470px]:mt-6`}>
            <Roll label={t("See the menu")} />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Products() {
  const t = useT();
  return (
    <section className="pt-[100px] min-[1470px]:pt-[120px]">
      <div className="mx-auto w-full max-w-[1350px] px-5 xl:px-0">
        <motion.div {...reveal(80)} className="flex items-end justify-between gap-6">
          <h2 className="text-[40px] font-bold leading-[1.05] tracking-[-0.03em] md:text-[52px] min-[1470px]:text-[64px]">
            {t("Four cold cups,")}
            <br />
            {t("made to share")}
          </h2>
          <a href="#" className={`${BTN_LIGHT} hidden shadow-[inset_0_0_0_1px_rgba(12,14,15,0.1)] sm:inline-flex`}>
            <Roll label={t("View all drinks")} />
          </a>
        </motion.div>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {drinks(t).map((d, i) => (
            <motion.article
              key={d.img}
              {...reveal(60, (i % 2) * 0.1)}
              className={`relative flex h-[560px] flex-col overflow-hidden rounded-[28px] px-8 pt-9 md:h-[640px] min-[1470px]:h-[760px] min-[1470px]:px-12 min-[1470px]:pt-12 ${d.bg}`}
            >
              <h3 className="text-2xl font-semibold leading-[1.2] tracking-[-0.01em] md:text-[28px] min-[1470px]:text-[32px]">{d.title}</h3>
              <p className="mt-4 max-w-[360px] text-base leading-[1.55] text-ink min-[1470px]:max-w-[400px]">{d.body}</p>
              <a href="#" className={`${BTN_LIGHT} mt-8`}>
                <Roll label={t("Find a cafe")} />
              </a>
              <div className="mx-auto mt-auto h-[300px] w-[240px] overflow-hidden rounded-t-[20px] md:h-[330px] md:w-[260px] min-[1470px]:h-[420px] min-[1470px]:w-[300px]">
                <img src={d.img} alt={d.alt} loading="lazy" className="size-full object-cover" />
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
    <section className="mt-[100px] bg-sky py-[60px] md:py-[100px]">
      <div className="mx-auto w-full max-w-[1350px] px-5 xl:px-0 min-[1470px]:grid min-[1470px]:grid-cols-2 min-[1470px]:items-center min-[1470px]:gap-24">
        <motion.div {...reveal(40)} className="relative aspect-[1.3/1] overflow-hidden rounded-[28px] md:aspect-[2.41/1] min-[1470px]:aspect-auto min-[1470px]:h-[760px]">
          <img src={IMG.story} alt={t("A tall iced drink on a ledge above the sea")} loading="lazy" className="absolute inset-0 size-full object-cover" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid select-none place-items-center text-[28vw] font-bold leading-none tracking-[-0.05em] text-ink/10 md:text-[240px] min-[1470px]:text-[211px]">
            kumo
          </div>
        </motion.div>
        <div className="mt-12 min-[1470px]:mt-0">
          <motion.div {...reveal(80)} className="max-w-[520px] min-[1470px]:max-w-none">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent min-[1470px]:text-[13px]">{t("Our story")}</p>
            <h2 className="mt-3 text-[40px] font-bold leading-[1.05] tracking-[-0.03em] md:text-[52px] min-[1470px]:text-[64px]">
              {t("Steeped slowly,")}
              <br />
              {t("poured for sunshine")}
            </h2>
            <p className="mt-6 max-w-[520px] text-lg leading-[1.5] text-muted min-[1470px]:text-xl">
              {t("kumo began on a hot balcony with one jar and a long wait. We still steep every batch cold and slow, so each glass comes out smooth, low in bitterness and gently sweet.")}
            </p>
            <p className="mt-4 max-w-[520px] text-lg leading-[1.5] text-muted min-[1470px]:text-xl">
              {t("We work with three small farms and roast in short runs, keeping the list of ingredients short too.")}
            </p>
          </motion.div>
          <div className="mt-12 h-px bg-accent/35" />
          <motion.div {...reveal(60)} className="mt-8 grid grid-cols-3 gap-4 md:gap-8">
            {stats(t).map((s) => (
              <div key={s.value}>
                <div className="text-[32px] font-semibold leading-none tracking-[-0.02em] md:text-[40px]">{s.value}</div>
                <div className="mt-2 text-sm text-muted">{s.label}</div>
              </div>
            ))}
          </motion.div>
          <a href="#" className={`${BTN_DARK} mt-10`}>
            <Roll label={t("Meet our farms")} />
          </a>
        </div>
      </div>
    </section>
  );
}

function PhotoCta() {
  const t = useT();
  return (
    <section className="relative h-[560px] overflow-hidden md:h-[640px] min-[1470px]:h-[820px]">
      <img src={IMG.cta} alt={t("Iced drink with a striped straw on a sunny garden table")} loading="lazy" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0" style={{ background: "linear-gradient(160deg, rgba(12,14,15,0.5) 0%, rgba(12,14,15,0.18) 35%, rgba(12,14,15,0) 60%)" }} />
      <motion.div {...reveal(80)} className="relative px-5 pt-12 md:px-10 md:pt-14 min-[1470px]:mx-auto min-[1470px]:max-w-[1350px] min-[1470px]:px-0 min-[1470px]:pt-[72px]">
        <h2 className="max-w-[560px] text-[32px] font-semibold leading-[1.1] tracking-[-0.025em] text-white md:text-[40px] min-[1470px]:max-w-[640px] min-[1470px]:text-[48px]">
          {t("Clear ice. Honest beans.")}
          <br />
          {t("A better cold brew.")}
        </h2>
        <a href="#" className={`${BTN_LIGHT} mt-8`}>
          <Roll label={t("Learn more")} />
        </a>
      </motion.div>
    </section>
  );
}

function Footer() {
  const t = useT();
  return (
    <footer className="bg-white px-5 pb-7 pt-16 md:px-10 min-[1470px]:px-[60px] min-[1470px]:pt-20">
      <motion.div {...reveal(60)} className="min-[1470px]:grid min-[1470px]:grid-cols-2">
        <div>
          <h3 className="max-w-[400px] text-2xl font-semibold leading-[1.2] tracking-[-0.01em] md:text-[28px] min-[1470px]:max-w-[380px] min-[1470px]:text-[32px]">
            {t("Cold brew made slowly, inspired by long summer afternoons")}
          </h3>
          <p className="mt-12 text-sm min-[1470px]:mt-9">{t("Newsletter")}</p>
          <form onSubmit={(e) => e.preventDefault()} className="mt-3 flex h-[52px] w-full max-w-[400px] items-center rounded-[99px] bg-field p-1 pl-5">
            <input type="email" placeholder="you@example.com" aria-label={t("Email address")} className="min-w-0 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-muted" />
            <button type="submit" className="h-full rounded-[99px] bg-white px-6 text-base font-semibold text-ink">
              {t("Subscribe")}
            </button>
          </form>
        </div>
        <div className="mt-14 grid gap-12 md:grid-cols-2 min-[1470px]:mt-0">
          {footerCols(t).map((col, i) => (
            <div key={col.title}>
              <h4 className="text-2xl font-semibold tracking-[-0.01em] md:text-[28px] min-[1470px]:text-[32px]">{col.title}</h4>
              <ul className="mt-6 flex flex-col gap-4 text-base">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="transition-opacity duration-200 hover:opacity-70">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
              {i === 1 && (
                <>
                  <p className="mt-8 text-sm">{t("Follow")}</p>
                  <div className="mt-3 flex gap-2">
                    {SOCIAL.map(({ label, paths }) => (
                      <a key={label} href="#" aria-label={label} className="grid size-10 place-items-center rounded-full bg-field text-ink">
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
      <svg viewBox="0 0 1000 290" aria-hidden="true" className="mt-16 block h-auto w-full select-none md:mt-20">
        <text x="500" y="276" textAnchor="middle" textLength="980" lengthAdjust="spacingAndGlyphs" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="360" fill="#0c0e0f">
          kumo
        </text>
      </svg>
      <div className="mt-10 flex items-center justify-between text-sm">
        <span>{t("© 2026 kumo coffee")}</span>
        <span>{t("Brewed in small batches")}</span>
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
          <Footer />
        </main>
      </MotionConfig>
    </LangProvider>
  );
}
