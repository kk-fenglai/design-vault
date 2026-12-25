/* index.css
@import url("https://fonts.googleapis.com/css2?family=Bowlby+One&family=Lobster&family=Work+Sans:wght@400;600&family=JetBrains+Mono:wght@400;700&family=Noto+Sans+SC:wght@400;700;900&display=swap");
@import url("https://cdn.jsdelivr.net/npm/lxgw-wenkai-webfont@1.7.0/style.css");
@import "tailwindcss";
@theme inline {
  --font-sans: "Work Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Bowlby One", "Noto Sans SC", sans-serif;
  --font-script: "Lobster", "LXGW WenKai", cursive;
  --font-mono: "JetBrains Mono", "Noto Sans SC", monospace;
  --color-background: #9cc2ff;
  --color-sky: #9cc2ff;
  --color-peach: #ffe9de;
  --color-lime: #acff93;
  --color-ink: #000000;
  --color-coral: #ff8080;
  --color-butter: #fdd85e;
  --color-tangerine: #ffb040;
}
html, body { overflow-x: clip; }
html { background: #9cc2ff; color: #000000; -webkit-font-smoothing: antialiased; }
.font-display { text-transform: uppercase; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .font-display { font-weight: 900; letter-spacing: 0; line-height: 1.3; }
html[lang="zh-CN"] .font-script { font-family: "LXGW WenKai", sans-serif; font-weight: 700; line-height: 1.3; }

@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-100%); } }
.marquee { display: flex; overflow: hidden; white-space: nowrap; }
.marquee > ul { flex: 0 0 auto; display: flex; align-items: center; margin: 0; padding: 0; list-style: none; animation: marquee 50s linear infinite; }

.lang-group { display: inline-flex; border: 2px solid #000000; border-radius: 10px; overflow: hidden; }
.lang-group button { height: 36px; padding: 0 10px; white-space: nowrap; font: 400 16px/1 "Work Sans", "Noto Sans SC", sans-serif; color: #000000; background: transparent; cursor: pointer; transition: background-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), color 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
.lang-group button[aria-pressed="true"] { background: #000000; color: #9cc2ff; }

.line-art { fill: none; stroke: #000000; stroke-width: 7; stroke-linecap: round; stroke-linejoin: round; }
.line-art-peach { fill: none; stroke: #ffe9de; stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }
@media (prefers-reduced-motion: reduce) { .marquee > ul { animation: none; } }
*/

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowLeft, ArrowRight, Facebook, Instagram, Megaphone, Menu, Twitter, X, type LucideIcon } from "lucide-react";

/* ---------- language ---------- */

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Products": "产品",
  "Our Story": "品牌故事",
  "Recipes": "食谱",
  "Find Us": "门店",
  "Site links": "站内链接",
  "Language": "语言",
  "Close": "关闭",
  "BRING YOUR": "带上你的",
  "APPETITE.": "好胃口。",
  "Chopping board with red onion, herbs and peppercorns": "砧板上的红洋葱、香草与胡椒粒",
  "BOTH IS": "两样都要",
  "BETTER.": "才更好。",
  "We think a sausage can hold a whole garden. So we grind real meat with roasted vegetables and a heavy hand of spice, then let the two show off together. We started as one tiny market stall, and now we're in freezers across the country. Welcome in!": "我们觉得，一根香肠装得下整个菜园。于是把真材实料的肉和烤过的蔬菜一起绞碎，再下足香料，让两者同台亮相。从集市上的一个小摊起步，如今已走进全国的冷柜。欢迎光临！",
  "Big Flavor, Zero Fuss": "大味道，零麻烦",
  "SMOKY PEPPER": "烟熏甜椒",
  "Chicken Sausage": "鸡肉香肠",
  "MISO GINGER": "味噌生姜",
  "Grass-Fed Beef": "草饲牛肉",
  "LEMON FENNEL": "柠檬茴香",
  "Pork Sausage": "猪肉香肠",
  "BEET HARISSA": "甜菜哈里萨",
  "APPLE SAGE": "苹果鼠尾草",
  "Chicken Bratwurst": "鸡肉德式香肠",
  "Chopped salad in a clay bowl": "陶碗里的切拌沙拉",
  "Oats with strawberries": "草莓燕麦",
  "Hands holding black grapes": "双手捧着黑葡萄",
  "Crate of strawberries": "一箱草莓",
  "Almond cookies in a dark bowl": "深色碗里的杏仁饼干",
  "Previous products": "上一组产品",
  "Next products": "下一组产品",
  "Great on the grill, great in a pan.": "炉上烤得好，锅里煎得香。",
  "One bite and you're a fan.": "咬一口，就成粉丝。",
  "Shop all products": "浏览全部产品",
  "GRILL FACT": "烤架小知识",
  "Every link is half vegetables by weight. Half!": "每根香肠按重量算有一半是蔬菜。一半！",
  "Find Us In Store": "门店有售",
  "PILE IT ON": "多多益善",
  "More Veg": "更多蔬菜",
  "Half of every link is roasted vegetables.": "每根香肠有一半是烤蔬菜。",
  "More Spice": "更多香料",
  "Chili, miso, fennel and sage, never shy.": "辣椒、味噌、茴香、鼠尾草，从不手软。",
  "More Fun": "更多乐趣",
  "Dinner that tastes like a backyard party.": "吃起来像后院派对的晚餐。",
  "Hand resting on a bowl of ginger lemon tea": "手扶着一碗姜柠檬茶",
  "Cook something loud tonight": "今晚做点响亮的",
  "All recipes": "全部食谱",
  "Weeknight Skillet": "工作日平底锅",
  "Miso Smash Burger": "味噌碎肉汉堡",
  "Sheet-Pan Supper": "一盘烤晚餐",
  "Raspberries on a sunny windowsill": "阳光窗台上的树莓",
  "Bowl of raspberries": "一碗树莓",
  "Honey dipper in a stone jar": "石罐里的蜂蜜棒",
  "…or show us your plate!": "……或者晒出你的盘子！",
  "“I grilled the smoky pepper links for twelve skeptical relatives and nobody left a bite.”": "“我烤了烟熏甜椒香肠给十二个挑剔的亲戚，没人剩下一口。”",
  "“The miso ginger patties went into tacos, then a rice bowl, then straight from the pan. No regrets.”": "“味噌生姜肉饼先进了塔可，又进了饭碗，最后直接从锅里下肚。毫不后悔。”",
  "“My kids think they're eating plain sausage. They are not. Thank you.”": "“孩子们以为吃的是普通香肠。其实不是。谢谢你们。”",
  "Mug of milky coffee on a red table": "红桌上的一杯奶咖",
  "Dark grapes on the vine": "藤上的黑葡萄",
  "Two espresso cups on a long wooden table": "长木桌上的两杯浓缩咖啡",
  "Previous review": "上一条评价",
  "Next review": "下一条评价",
  "Pour-over coffee being brewed": "正在冲的手冲咖啡",
  "Hands making a heart against the sunset": "夕阳下比出的爱心手势",
  "Acorns on a mossy log": "苔藓木头上的橡果",
  "We blanch the vegetables first so they finish cooking right alongside the meat.": "蔬菜先焯水，才能和肉同时熟透。",
  "Contact": "联系我们",
  "FAQ": "常见问题",
  "JOIN THE COOKOUT!": "加入烧烤派对！",
  "Occasional emails with new flavors, recipes and the odd discount.": "偶尔发一封邮件：新口味、食谱，外加零星折扣。",
  "Email": "邮箱",
  "Subscribe": "订阅",
  "Privacy": "隐私",
  "Terms": "条款",
  "Accessibility": "无障碍",
  "© 2026 Grillfolk Foods. All rights reserved.": "© 2026 Grillfolk Foods 版权所有",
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

function LangSwitch({ className = "" }: { className?: string }) {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div className={`lang-group ${className}`} role="group" aria-label={t("Language")}>
      <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
      <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>中文</button>
    </div>
  );
}

/* ---------- motion helpers ---------- */

const FADE_EASE = [0.4, 0, 0.2, 1] as const;

function FadeImg({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  const t = useT();
  return (
    <motion.img
      src={src}
      alt={t(alt)}
      className={className}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: 0.075, ease: FADE_EASE }}
    />
  );
}

function Sticker({ number, text, color, className }: { number: string; text: string; color: "bg-coral" | "bg-butter"; className: string }) {
  const t = useT();
  return (
    <motion.div
      className={`${className} w-[320px] rounded-[49px] border-[3px] border-ink ${color} p-[28px] text-center text-ink max-md:w-[260px]`}
      initial={{ opacity: 0, scale: 0.1, y: 40 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      <div className="font-mono text-[16px] uppercase tracking-[0.04em]">{t("GRILL FACT")}</div>
      <div className="font-display text-[60px] leading-[60px]">{number}</div>
      <p className="mt-2 text-[16px] leading-[24px]">{t(text)}</p>
    </motion.div>
  );
}

/* ---------- data ---------- */

const NAV = ["Products", "Our Story", "Recipes", "Find Us"];
const PRODUCTS: { src: string; alt: string; name: string; sub: string }[] = [
  { src: "https://picsum.photos/id/488/900/900", alt: "Chopped salad in a clay bowl", name: "SMOKY PEPPER", sub: "Chicken Sausage" },
  { src: "https://picsum.photos/id/493/900/900", alt: "Oats with strawberries", name: "MISO GINGER", sub: "Grass-Fed Beef" },
  { src: "https://picsum.photos/id/674/900/900", alt: "Hands holding black grapes", name: "LEMON FENNEL", sub: "Pork Sausage" },
  { src: "https://picsum.photos/id/1080/900/900", alt: "Crate of strawberries", name: "BEET HARISSA", sub: "Grass-Fed Beef" },
  { src: "https://picsum.photos/id/835/900/900", alt: "Almond cookies in a dark bowl", name: "APPLE SAGE", sub: "Chicken Bratwurst" },
];
const RETAILERS: [string, string][] = [
  ["Northwind Market", "font-display text-[32px]"],
  ["Harvest Lane", "font-script text-[44px]"],
  ["GOOD CART", "font-mono text-[28px] font-bold"],
  ["Oak & Ember", "text-[34px] font-semibold"],
  ["Pantry Co.", "font-display text-[30px]"],
  ["Fresh Meridian", "font-script text-[40px]"],
  ["SUNDAY SUPPLY", "font-mono text-[26px] font-bold tracking-[0.1em]"],
  ["Copperfield Foods", "text-[30px] font-semibold"],
  ["Mercado Verde", "font-display text-[28px]"],
  ["Little Larder", "font-script text-[44px]"],
];
const FEATURES: [string, string][] = [
  ["More Veg", "Half of every link is roasted vegetables."],
  ["More Spice", "Chili, miso, fennel and sage, never shy."],
  ["More Fun", "Dinner that tastes like a backyard party."],
];
const RECIPES: { src: string; alt: string; title: string; color: string }[] = [
  { src: "https://picsum.photos/id/102/900/900", alt: "Raspberries on a sunny windowsill", title: "Weeknight Skillet", color: "bg-coral" },
  { src: "https://picsum.photos/id/429/900/900", alt: "Bowl of raspberries", title: "Miso Smash Burger", color: "bg-sky" },
  { src: "https://picsum.photos/id/312/900/900", alt: "Honey dipper in a stone jar", title: "Sheet-Pan Supper", color: "bg-tangerine" },
];
const REVIEWS: { src: string; alt: string; quote: string; name: string }[] = [
  { src: "https://picsum.photos/id/63/1000/1000", alt: "Mug of milky coffee on a red table", quote: "“I grilled the smoky pepper links for twelve skeptical relatives and nobody left a bite.”", name: "Dana in OR" },
  { src: "https://picsum.photos/id/75/1000/1000", alt: "Dark grapes on the vine", quote: "“The miso ginger patties went into tacos, then a rice bowl, then straight from the pan. No regrets.”", name: "Luis in TX" },
  { src: "https://picsum.photos/id/42/1000/1000", alt: "Two espresso cups on a long wooden table", quote: "“My kids think they're eating plain sausage. They are not. Thank you.”", name: "Priya in NJ" },
];
const PRESS: [string, string][] = [
  ["THE DAILY FORK", "font-display text-[36px]"],
  ["Grocer Weekly", "text-[40px] font-semibold"],
  ["Skillet", "font-script text-[46px]"],
  ["SNACK REPORT", "font-mono text-[30px] font-bold"],
  ["Table & Field", "text-[38px] font-semibold"],
  ["Pantry Post", "font-display text-[32px]"],
  ["The Morning Bite", "font-script text-[44px]"],
  ["FLAME", "font-mono text-[34px] font-bold tracking-[0.2em]"],
];
const INSTA: [string, string][] = [
  ["https://picsum.photos/id/1060/800/800", "Pour-over coffee being brewed"],
  ["https://picsum.photos/id/815/800/800", "Hands making a heart against the sunset"],
  ["https://picsum.photos/id/139/800/800", "Acorns on a mossy log"],
];
const FOOTER_LINKS: [string[], string[]] = [["Products", "Find Us", "Our Story"], ["Recipes", "Contact", "FAQ"]];
const SOCIAL: [string, LucideIcon][] = [["Facebook", Facebook], ["Twitter", Twitter], ["Instagram", Instagram]];

const ARROW_BTN = "grid size-[84px] shrink-0 place-items-center rounded-full border-[3px] border-ink bg-transparent text-ink transition-colors duration-300 hover:bg-ink";

/* ---------- sections ---------- */

function Logo() {
  return (
    <a href="#" className="flex items-center gap-2 text-ink">
      <svg className="size-11" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <rect x="6" y="20" width="36" height="16" rx="8" />
        <path d="M14 20v-3M24 20v-3M34 20v-3" />
        <path d="M24 6c-3 3-5 5-5 8a5 5 0 0 0 10 0c0-3-2-5-5-8z" />
      </svg>
      <span className="font-script text-[44px] leading-none max-md:text-[32px]">Grillfolk</span>
    </a>
  );
}

function Nav() {
  const t = useT();
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-40 h-[75px] bg-transparent text-ink max-md:h-[50px]">
      <div className="grid h-full grid-cols-[1fr_auto_1fr] items-center px-8 max-md:px-4">
        <div className="flex items-center gap-10 text-[20px] max-lg:hidden xl:gap-20">
          <a href="#" className="text-ink">{t("Products")}</a>
          <a href="#" className="text-ink">{t("Our Story")}</a>
        </div>
        <button type="button" aria-label={t("Site links")} onClick={() => setOpen(true)} className="grid size-10 place-items-center text-ink lg:hidden">
          <Menu size={28} strokeWidth={2.5} />
        </button>
        <Logo />
        <div className="flex items-center justify-end gap-10 text-[20px] max-lg:gap-0 xl:gap-20">
          <a href="#" className="text-ink max-lg:hidden">{t("Recipes")}</a>
          <a href="#" className="text-ink max-lg:hidden">{t("Find Us")}</a>
          <LangSwitch className="xl:ml-20" />
        </div>
      </div>
      {open && (
        <div className="fixed inset-0 z-50 bg-sky p-6">
          <button type="button" aria-label={t("Close")} onClick={() => setOpen(false)} className="absolute right-4 top-2 grid size-12 place-items-center text-ink">
            <X size={32} strokeWidth={2} />
          </button>
          <nav className="mt-20 flex flex-col gap-6">
            {NAV.map((item) => (
              <a key={item} href="#" onClick={() => setOpen(false)} className="font-display text-[40px] leading-[48px] uppercase text-ink">{t(item)}</a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

function Hero() {
  const t = useT();
  return (
    <section className="relative h-screen w-full overflow-hidden bg-sky">
      <motion.img
        src="https://picsum.photos/id/292/1440/894"
        alt={t("Chopping board with red onion, herbs and peppercorns")}
        className="absolute inset-0 h-full w-full object-cover"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.075 }}
      />
      <h1 className="absolute bottom-[30px] left-8 z-10 font-display text-[12.5vw] leading-[0.75] tracking-[-0.48px] text-ink max-md:inset-x-4 max-md:bottom-[120px] max-md:text-center max-md:text-[60px] max-md:leading-[45px]">
        {t("BRING YOUR")}<br />{t("APPETITE.")}
      </h1>
      <svg viewBox="0 0 200 120" className="line-art absolute bottom-4 right-8 z-10 w-[200px] max-md:hidden" style={{ strokeWidth: 5 }}>
        <path d="M20 70c20-40 80-50 120-30s40 60 0 70-100-10-80-40 90-40 120-20" />
      </svg>
      <ArrowDown size={48} strokeWidth={2} className="absolute bottom-10 inset-x-0 z-10 mx-auto text-ink md:hidden" />
    </section>
  );
}

function Story() {
  const t = useT();
  return (
    <section className="relative bg-sky pb-[112px] pt-[112px] max-md:pb-[80px] max-md:pt-[160px]">
      <div className="relative mx-auto w-full max-w-[1376px] px-8 max-md:px-4">
        <h2 className="font-display text-[12.5vw] leading-[0.8] tracking-[-0.48px] max-md:text-[60px] max-md:leading-[48px]">
          {t("BOTH IS")}<br />{t("BETTER.")}
        </h2>
        <motion.svg
          viewBox="0 0 420 480"
          className="line-art absolute right-8 top-0 w-[400px] md:max-lg:w-[240px] lg:max-xl:w-[280px] max-md:relative max-md:right-auto max-md:mx-auto max-md:mt-8 max-md:w-[220px]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.075, ease: FADE_EASE }}
        >
          <rect x="150" y="40" width="240" height="70" rx="35" transform="rotate(18 270 75)" />
          <path d="M200 60l6 8M240 70l6 8M280 80l6 8M320 92l6 8" />
          <path d="M210 150v250" />
          <path d="M190 110v40M210 110v40M230 110v40" />
          <path d="M190 150h40" />
          <path d="M150 300c-30 0-50 20-50 50s20 60 60 60h60c30 0 50-20 50-50v-30c0-20-15-30-35-30h-85z" />
          <path d="M160 330h60M160 360h60M160 390h50" />
          <path d="M270 330c20 0 30 10 30 30" />
        </motion.svg>
        <p className="mt-[120px] ml-[27%] max-w-[960px] text-[40px] leading-[44px] tracking-[-0.48px] max-md:ml-0 max-md:mt-10 max-md:text-[24px] max-md:leading-[26px]">
          {t("We think a sausage can hold a whole garden. So we grind real meat with roasted vegetables and a heavy hand of spice, then let the two show off together. We started as one tiny market stall, and now we're in freezers across the country. Welcome in!")}
        </p>
      </div>
    </section>
  );
}

function useIsMobile() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return mobile;
}

function Products() {
  const t = useT();
  const mobile = useIsMobile();
  const [index, setIndex] = useState(0);
  const max = mobile ? PRODUCTS.length - 1 : PRODUCTS.length - 3;
  const current = Math.min(index, max);
  const step = mobile ? "calc(100% - 24px + 24px)" : "calc((100% - 48px) / 3 + 24px)";
  return (
    <section className="relative bg-sky pb-[40px] overflow-hidden">
      <h2 className="text-center font-script text-[130px] leading-none max-md:text-[57px]">{t("Big Flavor, Zero Fuss")}</h2>
      <div className="relative mx-auto mt-6 w-full max-w-[1376px] overflow-hidden px-8 max-md:px-4">
        <div className="flex w-full gap-6 transition-transform duration-500" style={{ transform: `translateX(calc(-${current} * ${step}))` }}>
          {PRODUCTS.map((p) => (
            <a key={p.name} href="#" className="block w-[calc((100%-48px)/3)] shrink-0 text-center max-md:w-[calc(100%-24px)]">
              <FadeImg src={p.src} alt={p.alt} className="aspect-square w-full object-cover" />
              <div className="mt-6 font-display text-[28px] leading-[30px] tracking-[-0.9px] max-md:text-[22px]">{t(p.name)}</div>
              <div className="mt-1 text-[24px] leading-[32px] max-md:text-[18px]">{t(p.sub)}</div>
            </a>
          ))}
        </div>
      </div>
      <div className="mt-8 flex justify-center gap-6">
        <button type="button" aria-label={t("Previous products")} onClick={() => setIndex(Math.max(0, current - 1))} className={`${ARROW_BTN} hover:text-sky`}>
          <ArrowLeft size={36} strokeWidth={2} />
        </button>
        <button type="button" aria-label={t("Next products")} onClick={() => setIndex(Math.min(max, current + 1))} className={`${ARROW_BTN} hover:text-sky`}>
          <ArrowRight size={36} strokeWidth={2} />
        </button>
      </div>
    </section>
  );
}

function Tagline() {
  const t = useT();
  return (
    <section className="relative bg-sky px-4 pb-[167px] pt-[80px] text-center max-md:pb-[174px]">
      <p className="text-[36px] leading-[48px] tracking-[-0.48px] max-md:text-[22px] max-md:leading-[30px]">{t("Great on the grill, great in a pan.")}</p>
      <p className="text-[36px] leading-[48px] tracking-[-0.48px] max-md:text-[22px] max-md:leading-[30px]">{t("One bite and you're a fan.")}</p>
      <a href="#" className="mt-10 inline-flex h-[54px] items-center rounded-[10px] border-2 border-ink bg-ink px-6 text-[16px] font-normal text-sky transition-colors duration-300 hover:bg-sky hover:text-ink">{t("Shop all products")}</a>
      <Sticker number="#212" text="Every link is half vegetables by weight. Half!" color="bg-coral" className="absolute bottom-[-150px] left-8 z-20 md:max-xl:bottom-[-56px] max-md:left-4 max-md:bottom-[-120px]" />
    </section>
  );
}

function Retailers() {
  const t = useT();
  const track = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined}>
      {RETAILERS.map(([name, cls]) => (
        <li key={name} className="px-5">
          <a href="#" className={`flex h-[152px] w-[320px] items-center justify-center text-ink max-md:w-[220px] ${cls}`}>{name}</a>
        </li>
      ))}
    </ul>
  );
  return (
    <section className="relative bg-peach pb-[99px] pt-[80px] max-md:pb-[94px] max-md:pt-[86px]">
      <h2 className="mb-[120px] text-center font-script text-[72px] leading-[1.1] max-md:mb-16 max-md:text-[57px]">{t("Find Us In Store")}</h2>
      <div className="marquee h-[152px]">{track(false)}{track(true)}</div>
    </section>
  );
}

function PileItOn() {
  const t = useT();
  return (
    <section className="relative bg-peach pb-[80px] max-md:pb-16">
      <h2 className="px-8 font-display text-[12.5vw] leading-[0.8] tracking-[-0.48px] max-md:px-4 max-md:pt-10 max-md:text-[60px] max-md:leading-[48px]">{t("PILE IT ON")}</h2>
      <div className="flex w-full items-start max-md:flex-col">
        <div className="w-1/2 px-8 pt-[80px] max-md:w-full max-md:px-4 max-md:py-16">
          <div className="flex flex-col gap-[72px] text-center max-md:gap-16">
            {FEATURES.map(([title, body]) => (
              <div key={title} className="mx-auto max-w-[300px]">
                <div className="font-script text-[36px] leading-[44px]">{t(title)}</div>
                <p className="mt-3 text-[24px] leading-[32px] max-md:text-[18px] max-md:leading-[26px]">{t(body)}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="w-1/2 max-md:w-full">
          <FadeImg src="https://picsum.photos/id/326/1200/1200" alt="Hand resting on a bowl of ginger lemon tea" className="aspect-square w-full object-cover" />
        </div>
      </div>
    </section>
  );
}

function Recipes() {
  const t = useT();
  return (
    <section className="relative bg-lime px-8 pb-[80px] pt-[60px] max-md:px-3 max-md:pb-[80px]">
      <div className="mx-auto flex w-full max-w-[1376px] items-center justify-between gap-6 max-md:flex-col max-md:items-start">
        <h2 className="font-script text-[72px] leading-[1.1] max-md:text-[57px]">{t("Cook something loud tonight")}</h2>
        <a href="#" className="inline-flex h-[54px] shrink-0 items-center rounded-[10px] border-2 border-ink bg-ink px-6 text-[16px] font-normal text-lime transition-colors duration-300 hover:bg-lime hover:text-ink">{t("All recipes")}</a>
      </div>
      <div className="mx-auto mt-14 grid w-full max-w-[1376px] grid-cols-3 gap-6 max-lg:grid-cols-[repeat(3,44vw)] max-lg:overflow-x-auto max-md:grid-cols-[repeat(3,80vw)] max-md:gap-4">
        {RECIPES.map((r) => (
          <a key={r.title} href="#" className="block overflow-hidden rounded-t-[24px] border-[3px] border-ink">
            <FadeImg src={r.src} alt={r.alt} className="aspect-square w-full object-cover" />
            <div className={`flex h-[96px] items-center border-t-[3px] border-ink ${r.color} px-7 font-script text-[36px] leading-none max-md:text-[30px]`}>
              {t(r.title)}<span className="ml-3">→</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  const t = useT();
  const [index, setIndex] = useState(0);
  return (
    <section className="relative bg-lime px-8 pb-[106px] pt-[20px] max-md:px-3">
      <h2 className="mb-16 text-center font-script text-[72px] leading-[1.1] max-md:text-[57px]">{t("…or show us your plate!")}</h2>
      <div className="mx-auto flex w-full max-w-[1376px] items-center gap-8 max-md:gap-3">
        <button type="button" aria-label={t("Previous review")} onClick={() => setIndex(Math.max(0, index - 1))} className={`${ARROW_BTN} hover:text-lime max-md:size-12`}>
          <ArrowLeft size={36} strokeWidth={2} />
        </button>
        <div className="relative flex-1 overflow-hidden">
          <div className="flex w-full transition-transform duration-500" style={{ transform: `translateX(-${index * 100}%)` }}>
            {REVIEWS.map((r) => (
              <div key={r.name} className="grid w-full shrink-0 grid-cols-[516px_1fr] items-center gap-16 max-xl:grid-cols-1 max-xl:gap-8">
                <div className="overflow-hidden rounded-[30px] border-[3px] border-ink max-xl:mx-auto max-xl:w-full max-xl:max-w-[516px]">
                  <FadeImg src={r.src} alt={r.alt} className="aspect-square w-full object-cover" />
                </div>
                <div className="text-center">
                  <Megaphone size={64} strokeWidth={1.5} className="mx-auto -rotate-12" />
                  <p className="mt-6 text-[36px] leading-[48px] tracking-[-0.48px] max-md:text-[22px] max-md:leading-[30px]">{t(r.quote)}</p>
                  <a href="#" className="mt-10 inline-block font-mono text-[20px] underline underline-offset-4">{r.name}</a>
                </div>
              </div>
            ))}
          </div>
        </div>
        <button type="button" aria-label={t("Next review")} onClick={() => setIndex(Math.min(REVIEWS.length - 1, index + 1))} className={`${ARROW_BTN} hover:text-lime max-md:size-12`}>
          <ArrowRight size={36} strokeWidth={2} />
        </button>
      </div>
    </section>
  );
}

function Press() {
  const track = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined}>
      {PRESS.map(([name, cls]) => (
        <li key={name} className="px-16 max-md:px-8">
          <span className={`inline-flex h-[50px] items-center text-ink ${cls}`}>{name}</span>
        </li>
      ))}
    </ul>
  );
  return (
    <section className="relative bg-peach pb-[32px] pt-[93px] max-md:pt-[46px] max-md:pb-[46px]">
      <div className="marquee h-[50px]">{track(false)}{track(true)}</div>
    </section>
  );
}

function InstagramStrip() {
  return (
    <section className="relative bg-peach pb-[88px] pt-[46px] max-md:pb-[72px]">
      <div className="relative mx-auto grid w-full max-w-[1260px] grid-cols-3 gap-[28px] px-4 max-md:grid-cols-2 max-md:gap-4">
        {INSTA.map(([src, alt]) => (
          <a key={src} href="#" className="block">
            <FadeImg src={src} alt={alt} className="aspect-square w-full object-cover" />
          </a>
        ))}
        <div className="absolute left-[-30px] top-[90px] z-10 -rotate-[20deg] font-script text-[72px] leading-none text-ink max-md:left-2 max-md:top-6 max-md:text-[40px]">@grillfolk</div>
      </div>
      <Sticker number="#087" text="We blanch the vegetables first so they finish cooking right alongside the meat." color="bg-butter" className="absolute bottom-[-110px] left-8 z-20 max-md:left-4 max-md:bottom-[-90px]" />
    </section>
  );
}

function Footer() {
  const t = useT();
  return (
    <footer className="relative bg-ink px-8 pb-[36px] pt-[32px] text-peach max-md:px-4">
      <svg viewBox="0 0 1400 500" className="line-art-peach mx-auto block w-full max-w-[1100px] pt-[120px] max-md:pt-[100px]">
        <path d="M300 110c0-28 44-34 56-12 12-22 56-16 56 12 28 0 28 40 0 40H300c-28 0-28-40 0-40z" />
        <path d="M1040 70c0-24 40-30 50-10 10-20 50-14 50 10 24 0 24 36 0 36h-100c-24 0-24-36 0-36z" />
        <path d="M120 300c0-20 34-26 44-10 10-16 44-12 44 10 20 0 20 32 0 32H120c-20 0-20-32 0-32z" />
        <path d="M80 190l7 16 16 7-16 7-7 16-7-16-16-7 16-7z" />
        <path d="M520 160l7 16 16 7-16 7-7 16-7-16-16-7 16-7z" />
        <path d="M1180 290l7 16 16 7-16 7-7 16-7-16-16-7 16-7z" />
        <path d="M1340 400l7 16 16 7-16 7-7 16-7-16-16-7 16-7z" />
        <path d="M260 480V320h90v160M300 350h30v24h-30zM300 400h30v24h-30z" />
        <path d="M350 480V390h120v90M380 410h30v24h-30zM430 410h30v24h-30z" />
        <path d="M700 480V300h100v180M730 330h30v24h-30zM730 380h30v24h-30zM730 430h30v24h-30z" />
        <path d="M960 480V360h110v120M990 390h30v24h-30zM1040 390h30v24h-30z" />
        <path d="M1070 480V330h90v150M1100 360h30v24h-30zM1100 410h30v24h-30z" />
        <rect x="470" y="330" width="230" height="110" rx="55" />
        <circle cx="540" cy="375" r="9" />
        <circle cx="590" cy="375" r="9" />
        <path d="M540 405c15 14 40 14 55 0" />
        <path d="M500 345l8-10M560 338l8-10M630 345l8-10" />
        <path d="M880 480c-50-40-60-150-30-210 30 60 20 170-30 210" />
        <path d="M860 270c10-30 30-40 50-40-10 20-20 30-50 40z" />
        <circle cx="862" cy="340" r="7" />
        <circle cx="890" cy="340" r="7" />
        <path d="M865 370c8 8 18 8 26 0" />
        <path d="M200 480h1000" />
      </svg>
      <div className="mx-auto mt-10 grid w-full max-w-[1376px] grid-cols-12 gap-8 max-md:flex max-md:flex-col max-md:gap-6">
        <div className="col-span-5 grid grid-cols-2 gap-x-8 max-lg:col-span-8 max-md:col-span-12">
          {FOOTER_LINKS.map((col, i) => (
            <ul key={i}>
              {col.map((item) => (
                <li key={item} className="mb-6">
                  <a href="#" className="font-display text-[30px] leading-[30px] tracking-[-0.9px] text-peach">{t(item)}</a>
                </li>
              ))}
            </ul>
          ))}
        </div>
        <div className="col-span-3 flex gap-8 max-lg:col-span-4 max-md:col-span-12">
          {SOCIAL.map(([label, Icon]) => (
            <a key={label} href="#" aria-label={label} className="text-peach transition-opacity duration-300 hover:opacity-70">
              <Icon size={28} strokeWidth={2} />
            </a>
          ))}
        </div>
        <div className="col-span-4 max-lg:col-span-12">
          <h3 className="font-display text-[30px] leading-[30px] tracking-[-0.9px]">{t("JOIN THE COOKOUT!")}</h3>
          <p className="mt-3 text-[18px] leading-[26px]">{t("Occasional emails with new flavors, recipes and the odd discount.")}</p>
          <form className="mt-6 flex h-[54px] items-center border-[3px] border-peach pr-4" onSubmit={(e: { preventDefault: () => void }) => e.preventDefault()}>
            <input type="email" placeholder={t("Email")} className="h-full w-full bg-transparent px-4 text-[18px] text-peach placeholder:text-peach outline-none" />
            <button type="submit" aria-label={t("Subscribe")} className="grid size-10 place-items-center text-peach transition-opacity duration-300 hover:opacity-70">
              <ArrowRight size={32} strokeWidth={2} />
            </button>
          </form>
        </div>
      </div>
      <div className="mx-auto mt-16 flex w-full max-w-[1376px] flex-wrap items-center gap-x-12 gap-y-4 max-md:mt-10">
        {["Privacy", "Terms", "Accessibility"].map((item) => (
          <a key={item} href="#" className="font-mono text-[14px] uppercase tracking-[0.04em] text-peach">{t(item)}</a>
        ))}
        <span className="font-mono text-[14px] uppercase tracking-[0.04em] text-peach md:ml-auto">{t("© 2026 Grillfolk Foods. All rights reserved.")}</span>
      </div>
    </footer>
  );
}

/* ---------- app ---------- */

function Page() {
  const reduce = useReducedMotion();
  return (
    <main className={`relative min-h-screen bg-background text-ink font-sans ${reduce ? "motion-reduce" : ""}`}>
      <Nav />
      <Hero />
      <Story />
      <Products />
      <Tagline />
      <Retailers />
      <PileItOn />
      <Recipes />
      <Testimonials />
      <Press />
      <InstagramStrip />
      <Footer />
    </main>
  );
}

export default function App() {
  return (
    <LangProvider>
      <Page />
    </LangProvider>
  );
}
