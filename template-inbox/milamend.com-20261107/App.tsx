/* index.css
@import url("https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Fraunces:opsz,wght@9..144,500&family=Noto+Sans+SC:wght@400;500&family=Outfit:wght@400;500&display=swap");

@import "tailwindcss";
@theme inline {
  --font-sans: "Outfit", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "DM Mono", "Noto Sans SC", ui-monospace, monospace;
  --font-serif: "Fraunces", "Noto Sans SC", ui-serif, Georgia, serif;
  --color-cream: #fffbea;
  --color-lime: #ecffc9;
  --color-sprout: #def7b0;
  --color-leaf: #a8e06c;
  --color-forest: #00403a;
  --color-rust: #be4300;
  --color-rust-dark: #863d14;
  --color-ocean: #3e68a3;
  --color-butter: #fff4ca;
}
html { background: #fffbea; color: #00403a; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
body { margin: 0; background: #fffbea; font-family: var(--font-sans); font-weight: 500; }
h1, h2, h3 { font-weight: 500; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] h1, html[lang="zh-CN"] h2, html[lang="zh-CN"] .display { line-height: 1.3 !important; }
html[lang="zh-CN"] h1, html[lang="zh-CN"] h2, html[lang="zh-CN"] .display { text-wrap: balance; }
html[lang="zh-CN"] p { text-wrap: pretty; }

.essential-wash { background-image: linear-gradient(to left top, rgba(255,106,25,.2) 15%, rgba(236,255,201,.2) 80%, #fffbea 100%); }
.ritual-photo { display: block; aspect-ratio: 300 / 520; height: auto; object-fit: cover; border-radius: 28px; }
.peach-card { background-image: linear-gradient(135deg, #ffd3b0 0%, #fbe3b8 100%); }
.lime-fade { background-color: #ecffc9; background-image: linear-gradient(#fffbea, #ecffc9 22%); }
.card-shade { background-image: linear-gradient(rgba(0,0,0,0) 10%, rgba(0,0,0,.4) 65%); }
@keyframes marquee { to { transform: translateX(-50%); } }
.marquee-track { animation: marquee 50s linear infinite; }
@keyframes pill-pulse { 0%, 100% { opacity: 1; } 50% { opacity: .35; } }
.pill-dot { animation: pill-pulse 3s ease-in-out infinite; }
@keyframes rise { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
.rise { animation: rise .7s cubic-bezier(0,0,.2,1) both; }
.reveal { opacity: 0; transition: opacity .8s cubic-bezier(0,0,.2,1); }
.reveal.in { opacity: 1; }
@property --fill { syntax: "<number>"; inherits: false; initial-value: 0; }
.stat-ring { --fill: 0; border-radius: 9999px; background: conic-gradient(#a8e06c calc(var(--fill) * 1turn), rgba(168,224,108,.3) 0); transition: --fill 1.4s cubic-bezier(.22,1,.36,1); }
.stat-ring::after { content: ""; position: absolute; inset: 0; border-radius: inherit; background: radial-gradient(circle at 32% 28%, rgba(255,255,255,.55), rgba(255,255,255,0) 55%); }
.stat-hole { -webkit-mask: radial-gradient(circle, transparent 52%, #000 53%); mask: radial-gradient(circle, transparent 52%, #000 53%); }
.in .stat-ring { --fill: var(--to); }
.bar-fill { transform-origin: left center; transform: scaleX(0); transition: transform 1.4s cubic-bezier(.22,1,.36,1); }
.in .bar-fill { transform: scaleX(var(--to)); }
.lang-btn { height: 28px; padding: 0 9px; border-radius: 9999px; font-family: "DM Mono", "Noto Sans SC", monospace; font-size: 12px; font-weight: 500; color: rgba(255,255,255,.75); transition: background-color .3s, color .3s; }
.lang-btn[aria-pressed="true"] { background: #fff4ca; color: #00403a; }
@media (prefers-reduced-motion: reduce) {
  .marquee-track, .pill-dot, .rise { animation: none !important; }
  .reveal { opacity: 1; transition: none; }
  .stat-ring, .bar-fill { transition: none; }
}
*/

import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import {
  ArrowUpRight, BadgeCheck, ChevronLeft, ChevronRight, CircleCheck, Leaf, Menu,
  Plus, Quote, ShoppingBag, Star, User, X,
} from "lucide-react";

// ---------- Language ----------
type Lang = "en" | "zh";
type T = (s: string) => string;
const ZH: Record<string, string> = {
  "Ovelle · Daily hormone-balance drink for women": "Ovelle · 女性每日平衡饮",
  "Free shipping + a free tasting kit": "免运费，再送一份试饮装",
  "Claim offer": "领取优惠",
  "Ovelle home": "Ovelle 首页",
  "Shop": "选购",
  "Ingredients": "成分",
  "Journal": "专栏",
  "Our story": "品牌故事",
  "Account": "账户",
  "Language": "语言",
  "Cart (0)": "购物车 (0)",
  "Open menu": "打开菜单",
  "Close menu": "关闭菜单",
  "Your daily ritual for feeling at home in yourself.": "每天一杯，找回自在的自己。",
  "A hibiscus-berry drink mix with eleven researched ingredients, made to slot into the mornings of busy women.": "洛神花莓果风味冲饮，含十一种有研究依据的成分，轻松放进忙碌女性的每个早晨。",
  "Shop now": "立即选购",
  "Portrait of a woman": "女性肖像",
  "Pink smoothie bowls topped with berries": "铺满莓果的粉色奶昔碗",
  "Strawberry smoothie bowl with fresh flowers": "点缀鲜花的草莓奶昔碗",
  "Herbal tea steeping in a glass pot": "玻璃壶里正在泡的花草茶",
  "One simple, research-led formula for every stage of life": "一份简单、有研究依据的配方，陪你走过每个阶段",
  "Ovelle gives women in every season of life a simple daily routine for the days when hormones make things harder.": "无论处在人生哪个阶段，Ovelle 都给你一套简单的日常习惯，陪你度过激素让人不好过的日子。",
  "Hibiscus flower": "洛神花",
  "Myo-inositol": "肌醇",
  "Magnesium glycinate": "甘氨酸镁",
  "Vitamin B6": "维生素 B6",
  "Chromium": "铬",
  "Cinnamon bark": "肉桂皮",
  "Spearmint leaf": "留兰香叶",
  "Vitamin D3": "维生素 D3",
  "Zinc": "锌",
  "Folate": "叶酸",
  "Tart cherry": "酸樱桃",
  "Fresh raspberries": "新鲜覆盆子",
  "Hibiscus flower in bloom": "盛开的木槿花",
  "Hormone care, made simple": "激素养护，其实很简单",
  "Rated 4.8 out of 5": "评分 4.8 / 5",
  "Loved by 60,000+ members": "60,000+ 位会员的选择",
  "Why women stay with Ovelle": "她们为什么留在 Ovelle",
  "One glass a day, a short list of things to like. We test every batch with independent labs and print exactly what goes into each scoop, so nothing about your routine is a guess.": "每天一杯，喜欢的理由却不少。每一批都送独立实验室检测，每一勺放了什么都印得清清楚楚，你的日常不用靠猜。",
  "Show details": "查看详情",
  "Hide details": "收起详情",
  "Herbal tea in a glass pot": "玻璃壶里的花草茶",
  "Tested, then tested again": "检测，再检测",
  "Every batch is checked by an independent lab for purity and heavy metals before it ships. Results for each lot are published, and you can look yours up with the code on the pouch.": "每一批出厂前都由独立实验室检测纯度和重金属。各批次结果全部公开，用袋子上的批号就能查到你手里这一袋。",
  "Woman with a mug by the window": "窗边端着杯子的女人",
  "Built for real routines": "为真实的日常而设计",
  "Ovelle was designed with dietitians to fit a normal morning: stir into cold water, sip it on the way out, done. No pills to count and no extra steps on the busy days.": "Ovelle 和营养师一起设计，刚好放进普通的早晨：倒进凉水搅一搅，出门路上喝完就好。不用数药片，忙的日子也不多一道步骤。",
  "Iced hibiscus drinks with mint": "加了薄荷的冰镇洛神花饮",
  "One scoop, many ways": "一勺，多种喝法",
  "Mix it with sparkling water, blend it into a smoothie or pour it over ice. The hibiscus and berry flavour holds up to all three, and every pouch carries thirty servings.": "兑气泡水、打进奶昔或者直接加冰都行。洛神花和莓果的味道三种喝法都站得住，每袋三十份。",
  "The numbers behind the ritual": "这份习惯背后的数字",
  "From a twelve-week survey of 412 Ovelle members aged 21 to 48. Self-reported answers, not a clinical study.": "数据来自 412 位 21–48 岁会员为期十二周的问卷，均为自我报告，并非临床研究。",
  "said the ritual was easy to keep up every day": "表示这个习惯每天都能轻松坚持",
  "enjoyed the taste with no added sugar": "喜欢它不加糖的味道",
  "reordered after finishing their first pouch": "喝完第一袋后选择回购",
  "None of this would exist without the women who shaped it": "没有一路参与的她们，就没有今天的 Ovelle",
  "Woman holding a glass of red drink": "端着一杯红色饮品的女人",
  "Week 6 of my morning glass": "早晨一杯，第 6 周",
  "Person looking out over the sea": "眺望大海的人",
  "We started Ovelle with a few hundred women who were tired of choosing between being brushed off and taking something they could not stand.": "我们和几百位女性一起创办了 Ovelle。她们受够了只有两条路：要么被一句“没事”打发，要么吃自己根本受不了的东西。",
  "We wanted the in-between option to finally exist.": "我们想让中间那条路终于出现。",
  "— Ines, founder": "— Ines，创始人",
  "Woman sipping from a mug": "捧着杯子小口喝的女人",
  "My desk-drawer staple": "办公桌抽屉常备",
  "Hand holding an iced pink drink by the sea": "海边手里的一杯冰粉色饮品",
  "Iced, with lots of mint": "加冰，多放薄荷",
  "Woman in sunglasses at golden hour": "夕阳下戴墨镜的女人",
  "The one pouch I always reorder": "唯一一直回购的那一袋",
  "Previous": "上一位",
  "Next": "下一位",
  "Verified Ovelle member": "Ovelle 认证会员",
  "Founder": "创始人",
  "Reviewed by registered dietitians": "由注册营养师把关",
  "Woman reading at a table": "伏案阅读的女性",
  "“Ovelle is one of the few blends I have seen that thinks about the whole day, not a single ingredient.”": "“在我见过的配方里，Ovelle 是少数考虑一整天、而不只盯着某一种成分的。”",
  "Nutrition advisor": "营养顾问",
  "Dietitian pick": "营养师之选",
  "Chosen by 800+ practitioners": "800+ 位从业者推荐",
  "Made with care at every step": "每一步都用心",
  "A cup of hibiscus tea with a flower": "一杯点缀着小花的洛神花茶",
  "Third-party tested": "第三方检测",
  "From choosing suppliers who share their test results to checking every finished batch in an independent lab, we look closely at each stage so you never have to wonder what is in the pouch.": "从挑选愿意公开检测结果的供应商，到把每一批成品送进独立实验室，每个环节我们都盯得很紧，你永远不必猜袋子里装了什么。",
  "How we test": "检测流程",
  "Woman gathering plants in a sunny field": "在阳光田野里采草的女人",
  "Start your own morning ritual": "开始属于你的早晨习惯",
  "Join thousands of women who made one small habit part of their day.": "加入成千上万位女性，把一个小习惯放进每一天。",
  "Fresh raspberries up close": "新鲜覆盆子特写",
  "A cup of red tea": "一杯红色花草茶",
  "Coral flowers in bloom": "盛开的珊瑚色花朵",
  "Learn": "了解",
  "FAQ": "常见问题",
  "Wholesale": "批发合作",
  "Log in": "登录",
  "Help center": "帮助中心",
  "Contact": "联系我们",
  "*Ovelle is a food supplement. It is not intended to diagnose, treat, cure or prevent any condition. Talk to your clinician before starting a new supplement.": "*Ovelle 是膳食补充剂，不用于诊断、治疗、治愈或预防任何疾病。开始服用新的补充剂前，请先咨询你的医生。",
  "Get the Ovelle letter": "订阅 Ovelle 来信",
  "Recipes, ingredient deep-dives and early access to new flavours. Unsubscribe whenever you like.": "食谱、成分深度解读，新口味抢先尝。随时可以退订。",
  "Enter your email": "输入你的邮箱",
  "Email address": "邮箱地址",
  "Subscribe": "订阅",
  "Affiliate program": "推广合作",
  "Privacy": "隐私政策",
  "Terms": "服务条款",
  "© 2026 Ovelle Inc. All rights reserved.": "© 2026 Ovelle Inc. 保留所有权利。",
};
const TITLE = "Ovelle · Daily hormone-balance drink for women";
const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
};
function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      return localStorage.getItem("lang") === "zh" ? "zh" : "en";
    } catch {
      return "en";
    }
  });
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh" ? ZH[TITLE] : TITLE;
  }, [lang]);
  const setLang = (l: Lang) => {
    try {
      localStorage.setItem("lang", l);
    } catch {
      /* storage unavailable */
    }
    setLangState(l);
  };
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

// ---------- Shared ----------
const ease = "easeOut" as const;
function Reveal({ children, className, delay = 0, id }: { children: ReactNode; className?: string; delay?: number; id?: string }) {
  return (
    <motion.div id={id} className={className} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8, ease, delay }}>
      {children}
    </motion.div>
  );
}
const rise = (delay: number) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, ease, delay } });

function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <circle cx="16" cy="18" r="10" stroke="currentColor" strokeWidth="2.4" />
      <path d="M16 8c0-3.6 2.8-6 6.6-6-.3 3.8-3 6-6.6 6z" fill="currentColor" />
    </svg>
  );
}

const HERO_PHOTO = "https://images.unsplash.com/photo-1621797350488-fb28c9217e3b?w=640&h=1110&q=80&auto=format&fit=crop";
const CARD_PHOTO = "https://images.unsplash.com/photo-1504855328839-2f4baf9e0fd7?w=640&h=1110&q=80&auto=format&fit=crop";
const TEA_PHOTO = "https://images.unsplash.com/photo-1758221052535-8119e3a816b7?w=640&h=1110&q=80&auto=format&fit=crop";

function RitualPhoto({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const t = useT();
  return <img src={src} alt={t(alt)} className={`ritual-photo ${className ?? ""}`} />;
}


// Brand glyphs (drawn inline; current lucide-react no longer ships brand icons)
const SOCIAL_PATHS = {
  instagram: <><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></>,
  youtube: <><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" /><path d="m10 15 5-3-5-3z" /></>,
  facebook: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
};
function SocialIcon({ name, size }: { name: keyof typeof SOCIAL_PATHS; size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {SOCIAL_PATHS[name]}
    </svg>
  );
}

const btnRust = "inline-flex h-[52px] items-center gap-2 rounded-full bg-rust px-5 font-mono text-[16px] font-medium text-white transition-colors duration-500 hover:bg-rust-dark";
const navLinks = (t: T) => [
  { label: t("Shop"), href: "#shop" },
  { label: t("Ingredients"), href: "#ingredients" },
  { label: t("Journal"), href: "#journal" },
  { label: t("Our story"), href: "#story" },
];

// ---------- Promo + Header ----------
function PromoBar() {
  const t = useT();
  return (
    <div className="flex h-10 items-center justify-center gap-3 bg-lime px-4 text-[15px] text-forest md:h-10">
      <span>{t("Free shipping + a free tasting kit")}</span>
      <a href="#shop" className="inline-flex h-7 items-center gap-1.5 rounded-full border border-rust/20 bg-butter px-3.5 text-[#003b17] transition-opacity duration-150 hover:opacity-90">
        <span className="size-1.5 rounded-full bg-[#003b17]" />
        <small className="font-mono text-[12px] font-medium">{t("Claim offer")}</small>
      </a>
    </div>
  );
}

function Header() {
  const t = useT();
  const { lang, setLang } = useContext(LangContext);
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 -mb-[66px] h-[74px] md:-mb-[88px] md:h-24">
      <nav className="relative mx-auto flex h-full max-w-[984px] items-center px-3 py-2.5 md:px-8 md:py-4">
        <motion.div {...rise(0)} className="flex h-full w-full items-center justify-between rounded-full border border-white/15 bg-black/40 pl-5 pr-1.5 text-white backdrop-blur-[12px] md:pl-6 md:pr-1">
          <a href="#top" aria-label={t("Ovelle home")} className="flex items-center gap-2">
            <Logo className="hidden size-7 md:block" />
            <span className="font-serif text-[22px] tracking-[0.06em] md:text-[30px]">OVELLE</span>
          </a>
          <div className="hidden items-center gap-6 font-mono text-[16px] lg:flex">
            {navLinks(t).map((l) => (
              <a key={l.href} href={l.href} className="transition-colors duration-300 hover:text-lime">{l.label}</a>
            ))}
          </div>
          <div className="flex items-center gap-1.5 md:gap-2">
            <button type="button" aria-label={t("Account")} className="hidden size-11 place-items-center rounded-full text-[18px] font-medium transition-colors duration-300 hover:text-lime lg:grid">
              <User size={22} strokeWidth={1.5} />
            </button>
            <div role="group" aria-label={t("Language")} className="flex items-center rounded-full border border-white/15 p-0.5">
              <button type="button" data-lang="en" className="lang-btn" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
              <button type="button" data-lang="zh" className="lang-btn" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>中文</button>
            </div>
            <a href="#shop" className="inline-flex h-12 items-center gap-2 rounded-full bg-rust px-4 font-mono text-[16px] font-medium text-white transition-colors duration-500 hover:bg-rust-dark md:h-14 md:px-5">
              <span className="hidden lg:inline">{t("Cart (0)")}</span>
              <span className="lg:hidden">(0)</span>
              <ShoppingBag size={20} strokeWidth={1.5} />
            </a>
            <button type="button" aria-label={t(open ? "Close menu" : "Open menu")} aria-expanded={open} onClick={() => setOpen(!open)} className="grid size-11 place-items-center rounded-full bg-white/10 lg:hidden">
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </motion.div>
        {open && (
          <div className="absolute inset-x-3 top-[calc(100%-4px)] rounded-[24px] bg-forest p-5 text-lime lg:hidden">
            {navLinks(t).map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block py-2.5 font-mono text-[16px]">{l.label}</a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}

// ---------- Hero ----------
function Hero() {
  const t = useT();
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], reduce ? [0, 0] : [0, 180], { clamp: true });
  const rotate = useTransform(scrollY, [0, 600], reduce ? [4, 4] : [4, -6], { clamp: true });
  return (
    <section id="top" className="relative mx-2 flex flex-col overflow-hidden rounded-[24px] bg-ocean px-5 pt-[104px] pb-10 text-white md:rounded-[40px] md:px-16 md:pt-[136px] md:pb-16 xl:h-[844px] xl:flex-row xl:items-center xl:px-[max(120px,calc((100%_-_1200px)/2))] xl:py-0">
      <div className="relative z-10 max-w-[600px]">
        <motion.h1 {...rise(0.1)} className="display text-[28px] leading-[1.08] md:text-[54px]">{t("Your daily ritual for feeling at home in yourself.")}</motion.h1>
        <motion.p {...rise(0.2)} className="mt-5 max-w-[440px] text-[18px] leading-[1.375] text-white/80 md:mt-6 md:text-[21px]">
          {t("A hibiscus-berry drink mix with eleven researched ingredients, made to slot into the mornings of busy women.")}
        </motion.p>
        <motion.a {...rise(0.3)} href="#shop" className={`mt-8 md:mt-12 ${btnRust}`}>
          {t("Shop now")} <ChevronRight size={16} />
        </motion.a>
      </div>
      <div className="mx-auto mt-8 w-[180px] md:w-[300px] xl:absolute xl:right-[max(200px,calc((100%_-_1040px)/2))] xl:top-[150px] xl:mt-0">
        <motion.div style={{ y, rotate }}>
          <RitualPhoto src={HERO_PHOTO} alt="Pink smoothie bowls topped with berries" className="w-full drop-shadow-none" />
        </motion.div>
      </div>
      <img src="https://images.unsplash.com/photo-1536914629078-6fda32a00cd2?w=400&h=280&q=80&auto=format&fit=crop&crop=faces" alt={t("Portrait of a woman")} className="absolute bottom-4 right-4 hidden h-[140px] w-[200px] rounded-full object-cover md:block" />
    </section>
  );
}

// ---------- Essentials ----------
type MarqueeItem = { kind: "pill"; name: string } | { kind: "photo"; src: string; alt: string };
const marqueeItems = (t: T): MarqueeItem[] => {
  const pill = (name: string): MarqueeItem => ({ kind: "pill", name: t(name) });
  return [
    pill("Hibiscus flower"), pill("Myo-inositol"), pill("Magnesium glycinate"),
    { kind: "photo", src: "https://images.unsplash.com/photo-1530983820165-35b7aa38a105?w=320&h=240&q=80&auto=format&fit=crop", alt: t("Fresh raspberries") },
    pill("Vitamin B6"), pill("Chromium"), pill("Cinnamon bark"), pill("Spearmint leaf"), pill("Vitamin D3"),
    { kind: "photo", src: "https://images.unsplash.com/photo-1775807554280-c56902eda335?w=320&h=240&q=80&auto=format&fit=crop", alt: t("Hibiscus flower in bloom") },
    pill("Zinc"), pill("Folate"), pill("Tart cherry"),
  ];
};
function MarqueeGroup({ hidden }: { hidden?: boolean }) {
  const t = useT();
  return (
    <div className="flex shrink-0 items-center gap-2 pr-2" aria-hidden={hidden || undefined}>
      {marqueeItems(t).map((it, i) =>
        it.kind === "pill" ? (
          <div key={i} className="flex h-16 min-w-[168px] shrink-0 items-center justify-center gap-3 rounded-full border border-rust/40 bg-cream/10 px-6 text-[18px] text-rust backdrop-blur-[24px] md:h-[92px] md:px-[30px] md:text-[21px]">
            <span className="pill-dot h-2.5 w-1.5 rounded-full bg-rust" />
            <span>{it.name}</span>
          </div>
        ) : (
          <img key={i} src={it.src} alt={hidden ? "" : it.alt} className="h-[84px] w-[112px] shrink-0 rounded-full object-cover shadow-[0_8px_20px_rgba(190,67,0,0.2)] md:h-[120px] md:w-[160px]" />
        ),
      )}
    </div>
  );
}
function Essentials() {
  const t = useT();
  return (
    <section id="ingredients" className="essential-wash relative overflow-hidden py-16 md:py-[112px]">
      <Reveal className="relative z-10 px-5 md:px-10 lg:px-[max(120px,calc((100%_-_1200px)/2))]">
        <h2 className="display max-w-[640px] text-[36px] leading-[1.08] text-rust md:text-[54px]">{t("One simple, research-led formula for every stage of life")}</h2>
        <p className="mt-6 max-w-[440px] text-[18px] leading-[1.375] text-black/60 md:text-[21px]">
          {t("Ovelle gives women in every season of life a simple daily routine for the days when hormones make things harder.")}
        </p>
      </Reveal>
      <RitualPhoto src={TEA_PHOTO} alt="Herbal tea steeping in a glass pot" className="pointer-events-none absolute right-[max(180px,calc((100%_-_1080px)/2))] top-[40px] hidden w-[300px] -rotate-[8deg] opacity-90 xl:block" />
      <div className="relative z-10 mt-12 overflow-hidden md:mt-16">
        <div className="marquee-track flex w-max">
          <MarqueeGroup />
          <MarqueeGroup hidden />
        </div>
      </div>
    </section>
  );
}

// ---------- Hormone card ----------
function HormoneCard() {
  const t = useT();
  return (
    <Reveal id="shop" className="peach-card relative mx-2 mt-14 grid grid-cols-1 items-center gap-8 overflow-hidden rounded-[24px] px-5 py-12 md:mx-10 md:mt-20 md:h-[700px] md:grid-cols-2 md:rounded-[40px] md:px-16 md:py-0 lg:mx-[max(120px,calc((100%_-_1200px)/2))]">
      <div>
        <p role="heading" aria-level={2} className="display text-[36px] leading-[1.08] text-rust md:text-[54px]">{t("Hormone care, made simple")}</p>
        <div className="mt-6 flex flex-wrap items-center gap-2 font-mono text-[12px] uppercase text-rust">
          <span className="flex" role="img" aria-label={t("Rated 4.8 out of 5")}>
            {Array.from({ length: 5 }, (_, i) => <Star key={i} size={16} fill="currentColor" strokeWidth={0} />)}
          </span>
          <a href="#reviews" className="underline underline-offset-2">4.8</a>
          <span className="size-1 rounded-full bg-rust" />
          <a href="#reviews" className="underline underline-offset-2">{t("Loved by 60,000+ members")}</a>
        </div>
        <a href="#shop" className={`mt-9 ${btnRust}`}>{t("Shop now")} <ChevronRight size={16} /></a>
      </div>
      <RitualPhoto src={CARD_PHOTO} alt="Strawberry smoothie bowl with fresh flowers" className="mx-auto w-[200px] rotate-[-3deg] md:w-[320px]" />
    </Reveal>
  );
}

// ---------- Why ----------
const whyCards = (t: T) => [
  { n: "1", src: "https://images.unsplash.com/photo-1728320807529-ec4a80b5f33f?w=800&h=1200&q=80&auto=format&fit=crop", alt: t("Herbal tea in a glass pot"), title: t("Tested, then tested again"), back: t("Every batch is checked by an independent lab for purity and heavy metals before it ships. Results for each lot are published, and you can look yours up with the code on the pouch.") },
  { n: "2", src: "https://images.unsplash.com/photo-1545386673-7723f55e5490?w=800&h=1200&q=80&auto=format&fit=crop", alt: t("Woman with a mug by the window"), title: t("Built for real routines"), back: t("Ovelle was designed with dietitians to fit a normal morning: stir into cold water, sip it on the way out, done. No pills to count and no extra steps on the busy days.") },
  { n: "3", src: "https://images.unsplash.com/photo-1499638673689-79a0b5115d87?w=800&h=1200&q=80&auto=format&fit=crop", alt: t("Iced hibiscus drinks with mint"), title: t("One scoop, many ways"), back: t("Mix it with sparkling water, blend it into a smoothie or pour it over ice. The hibiscus and berry flavour holds up to all three, and every pouch carries thirty servings.") },
];
const cardBtn = "absolute bottom-8 right-8 grid h-11 w-14 place-items-center rounded-full border border-white/15 bg-white/[0.07] text-white backdrop-blur-[8px] transition-colors duration-300 hover:bg-white/20";
function WhyCard({ card, i }: { card: ReturnType<typeof whyCards>[number]; i: number }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  return (
    <Reveal delay={i * 0.08} className="relative h-[480px] text-left md:h-[560px]">
      <div className="absolute inset-0 overflow-hidden rounded-[24px] bg-lime/10">
        <img src={card.src} alt={card.alt} loading="lazy" className="absolute inset-0 size-full object-cover" />
        <div className="card-shade absolute inset-0" />
        <span className="absolute left-8 top-8 grid size-6 place-items-center rounded-full border border-white font-mono text-[12px] text-white">{card.n}</span>
        <h3 className="absolute inset-x-8 bottom-24 text-center text-[28px] leading-[1.08] text-white md:text-[34px]">{card.title}</h3>
        <button type="button" aria-label={t("Show details")} onClick={() => setOpen(true)} className={cardBtn}><Plus size={16} /></button>
      </div>
      <div className={`absolute inset-0 rounded-[24px] bg-forest p-8 transition-opacity duration-500 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}>
        <h3 className="text-[28px] leading-[1.08] text-lime md:text-[34px]">{card.title}</h3>
        <p className="mt-5 text-[18px] leading-[1.375] text-lime/80">{card.back}</p>
        <button type="button" aria-label={t("Hide details")} onClick={() => setOpen(false)} className={cardBtn}><X size={16} /></button>
      </div>
    </Reveal>
  );
}
function Why() {
  const t = useT();
  return (
    <section className="relative z-10 mt-14 rounded-[24px] bg-rust px-3 py-12 text-center md:mt-20 md:rounded-[40px] md:px-10 lg:px-[max(120px,calc((100%_-_1200px)/2))] md:py-16">
      <Reveal className="px-2">
        <h2 className="display text-[36px] leading-[1.08] text-butter md:text-[54px]">{t("Why women stay with Ovelle")}</h2>
        <p className="mx-auto mt-5 max-w-[680px] text-[18px] leading-[1.375] text-butter/80 md:text-[21px]">
          {t("One glass a day, a short list of things to like. We test every batch with independent labs and print exactly what goes into each scoop, so nothing about your routine is a guess.")}
        </p>
      </Reveal>
      <div className="mt-10 grid grid-cols-1 gap-2 md:mt-12 md:grid-cols-3">
        {whyCards(t).map((c, i) => <WhyCard key={c.n} card={c} i={i} />)}
      </div>
    </section>
  );
}

// ---------- Stats ----------
const v = (to: number) => ({ "--to": to }) as CSSProperties;
function Stats() {
  const t = useT();
  const rowRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rowRef, { once: true, margin: "-80px" });
  const card = "relative h-[320px] w-[85%] shrink-0 overflow-hidden rounded-[20px] bg-sprout p-6 text-left md:h-[420px] md:w-auto";
  const stats = [
    { value: "91%", label: t("said the ritual was easy to keep up every day"), visual: <div className="stat-ring relative size-[150px] md:size-[220px]" style={v(0.91)} /> },
    {
      value: "84%",
      label: t("enjoyed the taste with no added sugar"),
      visual: (
        <div className="w-[200px] space-y-3 md:w-[240px]">
          {[0.84, 0.62].map((to) => (
            <div key={to} className="h-12 overflow-hidden rounded-2xl bg-leaf/30 md:h-16"><div className="bar-fill h-full rounded-2xl bg-leaf" style={v(to)} /></div>
          ))}
        </div>
      ),
    },
    { value: "79%", label: t("reordered after finishing their first pouch"), visual: <div className="stat-ring stat-hole relative size-[150px] md:size-[220px]" style={v(0.79)} /> },
  ];
  return (
    <section id="science" className="-mt-10 bg-lime px-5 pt-24 pb-16 text-center md:px-10 lg:px-[max(120px,calc((100%_-_1200px)/2))] md:pt-[128px] md:pb-[88px]">
      <Reveal>
        <h2 className="display text-[36px] leading-[1.08] text-forest md:text-[54px]">{t("The numbers behind the ritual")}</h2>
        <p className="mx-auto mt-5 max-w-[640px] text-[18px] leading-[1.375] text-forest/80 md:text-[21px]">
          {t("From a twelve-week survey of 412 Ovelle members aged 21 to 48. Self-reported answers, not a clinical study.")}
        </p>
      </Reveal>
      <motion.div
        ref={rowRef}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease }}
        className={`mt-10 flex gap-2 overflow-x-auto md:mt-14 md:grid md:grid-cols-3 md:overflow-visible ${inView ? "in" : ""}`}
      >
        {stats.map((s) => (
          <div key={s.value} className={card}>
            <p className="text-[44px] leading-none text-forest md:text-[54px]">{s.value}</p>
            <p className="mt-2 max-w-[240px] text-[18px] leading-[1.375] text-forest/80">{s.label}</p>
            <div className="absolute bottom-6 right-6">{s.visual}</div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}

// ---------- Community ----------
type Slide = { name: string; role: string } & ({ kind: "photo"; src: string; alt: string; caption: string } | { kind: "note" });
const slides = (t: T): Slide[] => [
  { kind: "photo", name: "Maya R.", role: t("Verified Ovelle member"), src: "https://images.unsplash.com/photo-1604082196743-b651e6c3c83e?w=844&h=1124&q=80&auto=format&fit=crop", alt: t("Woman holding a glass of red drink"), caption: t("Week 6 of my morning glass") },
  { kind: "note", name: "Ines", role: t("Founder") },
  { kind: "photo", name: "Priya N.", role: t("Verified Ovelle member"), src: "https://images.unsplash.com/photo-1512767549576-fec05bcc5305?w=844&h=1124&q=80&auto=format&fit=crop", alt: t("Woman sipping from a mug"), caption: t("My desk-drawer staple") },
  { kind: "photo", name: "Jo L.", role: t("Verified Ovelle member"), src: "https://images.unsplash.com/photo-1613279060105-b851f33ca66b?w=844&h=1124&q=80&auto=format&fit=crop", alt: t("Hand holding an iced pink drink by the sea"), caption: t("Iced, with lots of mint") },
  { kind: "photo", name: "Camille D.", role: t("Verified Ovelle member"), src: "https://images.unsplash.com/photo-1762222378422-f0e3a236bc4a?w=844&h=1124&q=80&auto=format&fit=crop", alt: t("Woman in sunglasses at golden hour"), caption: t("The one pouch I always reorder") },
];
const arrowBtn = "grid h-[68px] w-11 place-items-center rounded-full border border-rust text-rust transition-colors duration-300 hover:bg-rust hover:text-white";
function Community() {
  const t = useT();
  const list = slides(t);
  const n = list.length;
  const [cur, setCur] = useState(2);
  const order = [-2, -1, 0, 1, 2].map((k) => (((cur + k) % n) + n) % n);
  const active = list[cur];
  return (
    <section id="reviews" className="bg-cream px-0 pt-16 pb-14 md:pt-[140px] md:pb-[120px]">
      <Reveal>
        <h2 className="display mx-auto max-w-[984px] px-5 text-center text-[36px] leading-[1.08] text-rust md:text-[54px]">{t("None of this would exist without the women who shaped it")}</h2>
      </Reveal>
      <Reveal className="mt-8 flex h-[380px] items-center justify-center gap-2 overflow-hidden md:mt-[60px] md:h-[562px]">
        {order.map((idx) => {
          const s = list[idx];
          const size = idx === cur ? "h-[380px] w-[280px] md:h-[562px] md:w-[422px]" : "h-[300px] w-[180px] opacity-90 md:h-[470px] md:w-[330px]";
          const base = `relative shrink-0 overflow-hidden rounded-[24px] transition-[width,height,opacity] duration-500 ease-out ${size}`;
          return s.kind === "photo" ? (
            <div key={s.name} className={base}>
              <img src={s.src} alt={s.alt} loading="lazy" className="absolute inset-0 size-full object-cover" />
              <p className="absolute inset-x-4 top-6 text-center text-[18px] leading-tight text-white md:top-8 md:text-[24px]">{s.caption}</p>
            </div>
          ) : (
            <div key={s.name} className={`${base} bg-butter p-5 md:p-6`}>
              <img src="https://images.unsplash.com/photo-1461468611824-46457c0e11fd?w=1120&h=744&q=80&auto=format&fit=crop" alt={t("Person looking out over the sea")} loading="lazy" className="aspect-[3/2] w-full rounded-[12px] object-cover" />
              <div className="mt-4 space-y-3 text-[13px] leading-snug text-rust md:text-[14px]">
                <Quote size={14} />
                <p>{t("We started Ovelle with a few hundred women who were tired of choosing between being brushed off and taking something they could not stand.")}</p>
                <p>{t("We wanted the in-between option to finally exist.")}</p>
              </div>
              <p className="absolute bottom-5 left-5 text-[13px] text-rust md:bottom-6 md:left-6">{t("— Ines, founder")}</p>
            </div>
          );
        })}
      </Reveal>
      <div className="mx-auto mt-4 flex w-[min(422px,calc(100%-40px))] items-center justify-between md:mt-6">
        <button type="button" aria-label={t("Previous")} onClick={() => setCur((cur - 1 + n) % n)} className={arrowBtn}><ChevronLeft size={16} /></button>
        <div className="text-center">
          <p className="text-[24px] text-rust md:text-[30px]">{active.name}</p>
          <p className="mt-1 flex items-center justify-center gap-1.5 text-[15px] text-rust"><BadgeCheck size={14} />{active.role}</p>
        </div>
        <button type="button" aria-label={t("Next")} onClick={() => setCur((cur + 1) % n)} className={arrowBtn}><ChevronRight size={16} /></button>
      </div>
    </section>
  );
}

// ---------- Trust ----------
function Trust() {
  const t = useT();
  return (
    <section className="lime-fade px-2 py-10 md:px-10 lg:px-[max(120px,calc((100%_-_1200px)/2))] md:py-[112px]">
      <div className="grid grid-cols-1 gap-2 xl:grid-cols-2">
        <Reveal className="flex flex-col items-center rounded-[24px] bg-forest px-5 py-10 text-center text-lime md:min-h-[765px] md:px-16">
          <h2 className="display text-[32px] leading-[1.08] md:text-[48px]">{t("Reviewed by registered dietitians")}</h2>
          <img src="https://images.unsplash.com/photo-1582079768381-0e81b88db423?w=750&h=520&q=80&auto=format&fit=crop" alt={t("Woman reading at a table")} loading="lazy" className="mt-9 h-[200px] w-[290px] rounded-[50%] object-cover md:h-[260px] md:w-[375px]" />
          <p className="mt-9 max-w-[460px] text-[18px] leading-[1.55]">{t("“Ovelle is one of the few blends I have seen that thinks about the whole day, not a single ingredient.”")}</p>
          <p className="mt-6 font-mono text-[12px]">Dana Whitcombe, RD</p>
          <p className="mt-1 font-mono text-[12px] text-lime/60">{t("Nutrition advisor")}</p>
          <div className="mt-8 flex items-center gap-2">
            <Leaf size={22} className="-scale-x-100" />
            <span className="font-serif text-[20px] leading-none">{t("Dietitian pick")}</span>
            <Leaf size={22} />
          </div>
          <p className="mt-2 flex items-center gap-1.5 text-[15px] text-lime/80">{t("Chosen by 800+ practitioners")} <CircleCheck size={16} /></p>
        </Reveal>
        <Reveal className="flex flex-col items-center rounded-[24px] border border-forest px-5 py-10 text-center text-forest md:min-h-[765px] md:px-16">
          <h2 className="display text-[32px] leading-[1.08] md:text-[48px]">{t("Made with care at every step")}</h2>
          <div className="relative mt-9 h-[200px] w-[290px] overflow-hidden rounded-[50%] md:h-[260px] md:w-[375px]">
            <img src="https://images.unsplash.com/photo-1757399905602-2ba223fffdba?w=750&h=520&q=80&auto=format&fit=crop" alt={t("A cup of hibiscus tea with a flower")} loading="lazy" className="size-full object-cover" />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-white/30 px-4 py-2 text-[14px] text-white backdrop-blur-[16px]">{t("Third-party tested")}</span>
          </div>
          <p className="mt-9 max-w-[500px] text-[18px] leading-[1.375] md:text-[21px]">
            {t("From choosing suppliers who share their test results to checking every finished batch in an independent lab, we look closely at each stage so you never have to wonder what is in the pouch.")}
          </p>
          <a href="#science" className="mt-9 inline-flex h-[53px] items-center gap-2 rounded-full bg-forest px-5 font-mono text-[16px] text-lime transition-colors duration-300 hover:bg-[#002b27]">
            {t("How we test")} <ChevronRight size={16} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

// ---------- Final CTA ----------
function FinalCta() {
  const t = useT();
  return (
    <section className="relative grid h-[420px] place-items-center overflow-hidden rounded-t-[24px] bg-forest px-5 text-center md:h-[480px] md:rounded-t-[40px]">
      <img src="https://images.unsplash.com/photo-1780298481643-bbab539236aa?w=1920&h=640&q=80&auto=format&fit=crop" alt={t("Woman gathering plants in a sunny field")} loading="lazy" className="absolute inset-0 size-full object-cover brightness-[0.7]" />
      <Reveal className="relative z-10 max-w-[440px]">
        <h2 className="display text-[24px] leading-[1.25] text-white md:text-[32px]">{t("Start your own morning ritual")}</h2>
        <p className="mt-4 text-[18px] leading-[1.55] text-white/80">{t("Join thousands of women who made one small habit part of their day.")}</p>
        <a href="#shop" className="btn-glass mt-8 inline-flex h-[53px] items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-5 font-mono text-[16px] text-white backdrop-blur-[12px] transition-colors duration-300 hover:bg-white/20">
          {t("Shop now")} <ChevronRight size={16} />
        </a>
      </Reveal>
    </section>
  );
}

// ---------- Footer ----------
const footerCols = (t: T) => [
  { title: t("Shop"), items: ["Daily Balance"] },
  { title: t("Learn"), items: [t("Ingredients"), t("Our story"), t("Journal"), t("FAQ"), t("Wholesale")] },
  { title: t("Account"), items: [t("Log in"), t("Help center"), t("Contact")] },
];
const tiles = (t: T) => [
  { src: "https://images.unsplash.com/photo-1577069861033-55d04cec4ef5?w=344&h=344&q=80&auto=format&fit=crop", alt: t("Fresh raspberries up close") },
  { src: "https://images.unsplash.com/photo-1563636680-28d36aeb83a4?w=344&h=344&q=80&auto=format&fit=crop", alt: t("A cup of red tea") },
  { src: "https://images.unsplash.com/photo-1523909693274-b57f4aea34cc?w=344&h=344&q=80&auto=format&fit=crop", alt: t("Coral flowers in bloom") },
];
const linkCls = "transition-colors duration-300 hover:text-white";
function Footer() {
  const t = useT();
  const [email, setEmail] = useState("");
  return (
    <footer className="relative -mt-6 grid grid-cols-1 rounded-t-[24px] bg-forest text-lime lg:-mt-10 lg:grid-cols-2 lg:rounded-t-[40px]">
      <Reveal className="flex flex-col justify-between gap-10 px-6 pt-12 pb-8 md:px-[62px] md:pt-16 lg:border-r lg:border-white/15">
        <Logo className="size-[110px] text-lime" />
        <div className="flex flex-wrap items-center gap-6">
          <div className="whitespace-nowrap">
            {tiles(t).map((tile) => (
              <span key={tile.src} className="mr-2 inline-block size-[72px] overflow-hidden rounded-[8px] align-middle md:size-[86px]">
                <img src={tile.src} alt={tile.alt} loading="lazy" className="size-full object-cover" />
              </span>
            ))}
            <span className="inline-grid size-[72px] place-items-center content-center gap-1 rounded-[8px] bg-rust/70 align-middle md:size-[86px]">
              <SocialIcon name="instagram" size={18} />
              <span className="text-[20px] leading-none">+99</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" aria-label="Instagram" className={linkCls}><SocialIcon name="instagram" size={20} /></a>
            <a href="#" aria-label="YouTube" className={linkCls}><SocialIcon name="youtube" size={20} /></a>
            <a href="#" aria-label="Facebook" className={linkCls}><SocialIcon name="facebook" size={20} /></a>
          </div>
        </div>
      </Reveal>
      <Reveal className="px-6 pb-10 md:px-[62px] lg:px-10 lg:pt-14">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3">
          {footerCols(t).map((c) => (
            <div key={c.title}>
              <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-lime/60">{c.title}</p>
              <ul className="mt-6 space-y-4 text-[15px]">
                {c.items.map((it) => <li key={it}><a href="#" className={linkCls}>{it}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-8 rounded-[8px] bg-white/[0.04] p-3 text-[14px] leading-[1.45] text-lime/70">
          {t("*Ovelle is a food supplement. It is not intended to diagnose, treat, cure or prevent any condition. Talk to your clinician before starting a new supplement.")}
        </p>
        <div className="mt-10 border-t border-white/15 pt-10">
          <h3 className="text-[21px]">{t("Get the Ovelle letter")}</h3>
          <p className="mt-4 max-w-[520px] text-[14px] leading-[1.45] text-lime/60">{t("Recipes, ingredient deep-dives and early access to new flavours. Unsubscribe whenever you like.")}</p>
          <form onSubmit={(e) => { e.preventDefault(); setEmail(""); }} className="mt-6 flex h-[54px] max-w-[500px] items-center rounded-full border border-white/15 bg-white/[0.04] pl-5 pr-1">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t("Enter your email")} aria-label={t("Email address")} className="min-w-0 flex-1 bg-transparent text-[15px] text-lime placeholder:text-lime/50 outline-none" />
            <button type="submit" className="inline-flex h-[46px] items-center gap-1.5 rounded-full border border-white/15 px-4 font-mono text-[14px] transition-colors duration-300 hover:bg-white/10">
              {t("Subscribe")} <ChevronRight size={14} />
            </button>
          </form>
        </div>
      </Reveal>
      <div className="grid gap-3 border-t border-white/15 px-6 py-6 text-[15px] md:grid-cols-2 md:px-[62px] lg:col-span-2">
        <a href="#affiliate" className={`inline-flex items-center gap-1 ${linkCls}`}>{t("Affiliate program")} <ArrowUpRight size={14} /></a>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 md:justify-end">
          <a href="#" className={linkCls}>{t("Privacy")}</a>
          <a href="#" className={linkCls}>{t("Terms")}</a>
          <span className="text-lime/70">{t("© 2026 Ovelle Inc. All rights reserved.")}</span>
        </div>
      </div>
    </footer>
  );
}

// ---------- Page ----------
export default function App() {
  return (
    <LangProvider>
      <main className="relative min-h-screen bg-cream font-sans font-medium text-forest">
        <PromoBar />
        <Header />
        <Hero />
        <Essentials />
        <HormoneCard />
        <Why />
        <Stats />
        <Community />
        <Trust />
        <FinalCta />
        <Footer />
      </main>
    </LangProvider>
  );
}
