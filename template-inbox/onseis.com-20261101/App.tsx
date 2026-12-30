/* index.css

@import url("https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500&family=Lekton:wght@400;700&family=Pinyon+Script&family=Noto+Serif+SC:wght@500&family=Noto+Sans+SC:wght@400&display=swap");
@import "tailwindcss";
@theme inline {
  --font-heading: "Plus Jakarta Sans", "Noto Serif SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Lekton", "Noto Sans SC", ui-monospace, monospace;
  --font-script: "Pinyon Script", "Noto Serif SC", cursive;
  --color-background: #f0e9dd;
  --color-text: #363636;
  --color-ink: #212121;
  --color-cream: #f6efe7;
  --color-card1: #c3c5ba;
  --color-card2: #0e5767;
  --color-card3: #a7a595;
  --color-card4: #333333;
}
html, body { overflow-x: clip; }
html { background: var(--color-background); color: var(--color-text); -webkit-font-smoothing: antialiased; }
html.lenis { height: auto; } .lenis.lenis-smooth { scroll-behavior: auto; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .font-mono { letter-spacing: 0.08em; }
html[lang="zh-CN"] .font-heading { line-height: 1.3; }
html[lang="zh-CN"] .justify-copy { text-align: left; }

@keyframes slide-half { to { transform: translateX(-50%); } }
.ticker-track { display: flex; width: max-content; animation: slide-half 28s linear infinite; }
.doodle-track { display: flex; width: max-content; gap: 15px; animation: slide-half 40s linear infinite; }
@media (prefers-reduced-motion: reduce) { .ticker-track, .doodle-track { animation: none; } }

.rule { border-bottom: 1px solid #212121; padding-bottom: 6px; margin-bottom: 6px; }
.justify-copy { text-align: justify; text-align-last: left; }
*/

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { motion, type PanInfo } from "motion/react";
import { ChevronDown, Globe, Menu, VolumeX, X } from "lucide-react";
import Lenis from "lenis";

// ---------- language ----------

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "NOW BOOKING · 2 OPEN SLOTS THIS SEASON": "本季档期开放预约 · 仅剩 2 个名额",
  Menu: "菜单",
  Home: "首页",
  Work: "作品",
  Studio: "工作室",
  Services: "服务",
  Journal: "日志",
  Contact: "联系",
  "Case studies": "案例",
  "start a project": "开始一个项目",
  "view project": "查看项目",
  "read case study": "阅读案例",
  "Every piece your brand needs": "品牌需要的每一件事",
  "made properly.": "都做得扎实。",
  "Fieldnote is a small studio shaping brands from the first sketch and growing them through identity, web and content.": "Fieldnote 是一间小型工作室，从第一张草图开始塑造品牌，再以形象、网站与内容陪它一路成长。",
  "We tell brands in pictures": "我们用画面讲述品牌",
  "Every brand carries its own story, audience, character and ambition. Our job is to find what makes it distinct, then build everything else from there.": "每个品牌都有自己的故事、受众、性格与抱负。我们的工作是找到它的独特之处，并由此出发。",
  "Personal brand": "个人品牌",
  "Interior design": "室内设计",
  Hospitality: "酒店与旅宿",
  "Food & beverage": "餐饮",
  Wellness: "健康生活",
  Communities: "社群",
  "Communities, wellness": "社群、健康生活",
  Retail: "零售",
  Photography: "摄影",
  Restaurant: "餐厅",
  "Arts & culture": "艺术与文化",
  "Brand identity, illustration, web": "品牌形象、插画、网站",
  "Brand identity, web design": "品牌形象、网页设计",
  "Brand identity, illustration": "品牌形象、插画",
  "Packaging, photography": "包装、摄影",
  "Brand identity, web design & development": "品牌形象、网页设计与开发",
  "Campaign, video, social": "推广活动、视频、社交内容",
  "Brand identity, consulting, illustration": "品牌形象、咨询、插画",
  "Brand identity, packaging, photography": "品牌形象、包装、摄影",
  "Brand identity, signage, web": "品牌形象、标识、网站",
  "Brand identity, print": "品牌形象、印刷品",
  "Menus, brand identity, photography": "菜单、品牌形象、摄影",
  "From the first idea to everything after it.": "从最初的想法，到之后的每一步。",
  "We work across brand, digital and content, pulling everything together under one creative direction.": "我们横跨品牌、数字与内容三个领域，用同一套创意方向把一切串起来。",
  Brand: "品牌",
  Digital: "数字",
  Content: "内容",
  Ongoing: "长期协作",
  "Strategy & positioning · Naming · Identity · Art direction · Packaging · Guidelines": "策略与定位 · 命名 · 品牌形象 · 艺术指导 · 包装 · 品牌规范",
  "Web design · Web development · E-commerce · UX/UI · Digital experiences · Ongoing optimisation": "网页设计 · 网站开发 · 电商 · UX/UI · 数字体验 · 持续优化",
  "Creative direction · Photography · Video · Campaigns · Social content · Print collateral": "创意指导 · 摄影 · 视频 · 推广活动 · 社交内容 · 印刷物料",
  "Creative support · Brand management · Web updates · Campaign support · Design & content · Consulting": "创意支持 · 品牌管理 · 网站更新 · 活动支持 · 设计与内容 · 咨询",
  "We're an independent studio bringing bold ideas to life for brands around the world.": "我们是一间独立工作室，为世界各地的品牌把大胆的想法变成现实。",
  "We explore. We question. We make things, take them apart, and bring them to life.": "我们探索，我们追问。我们动手去做，再拆开重来，直到它活起来。",
  "The studio": "工作室",
  "We keep the team close to the work because the best ideas happen when strategy, design, technology and content aren't kept in separate rooms.": "我们让团队贴着项目工作，因为最好的想法，往往诞生在策略、设计、技术与内容不被分隔在不同房间的时候。",
  "Good work. Good people.": "好作品，好伙伴。",
  "Every brand here started with a conversation. This is what the people behind them say about working with us.": "这里的每个品牌都始于一次对话。以下是它们背后的人对我们合作的评价。",
  "The team listened closely, brought ideas we hadn't considered, and turned our brand and website into something we're proud to send people to.": "团队听得很仔细，提出了我们没想到的点子，把品牌和网站做成了我们乐于分享给别人的样子。",
  "Fast, thoughtful and honest. Our packaging finally looks like the coffee tastes, and the launch ran without a hitch.": "高效、用心、坦诚。我们的包装终于和咖啡的味道相称，上市也顺利得没有一点波折。",
  "From naming to signage they handled everything, and kept us in the loop the whole way. We'd do it again tomorrow.": "从命名到门头标识他们全包了，全程让我们心里有数。明天再合作一次也乐意。",
  "They understood the quiet tone we wanted and built an identity that stays out of the way of the photographs.": "他们理解我们想要的那种安静，做出的品牌形象不会抢照片的风头。",
  "More than making things look good.": "不只是把东西做好看。",
  "We help brands decide what to say, how to look, and how all of it should come together in the real world.": "我们帮品牌想清楚该说什么、该长什么样，以及这一切如何在真实世界里落地。",
  "Growing the Deep Water universe": "拓展 Deep Water 的世界",
  "Have something good in mind?": "心里有个好点子？",
  "Whether you're starting from scratch, changing direction, or ready to make something better, we'd love to hear about it.": "无论你是从零开始、准备转向，还是想把现在的东西做得更好，我们都想听听。",
  Sitemap: "站点地图",
  "Get in touch": "联系我们",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });

function useT(): T {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
}

function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  useEffect(() => {
    try {
      if (localStorage.getItem("lang") === "zh") setLang("zh");
    } catch {
      /* storage unavailable */
    }
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    try {
      localStorage.setItem("lang", lang);
    } catch {
      /* storage unavailable */
    }
  }, [lang]);
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  return (
    <div role="group" aria-label="Language" className="flex items-center gap-1">
      {(["en", "zh"] as Lang[]).map((code) => (
        <button
          key={code}
          type="button"
          data-lang={code}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
          className={`h-7 whitespace-nowrap border-b px-2 font-mono text-[12px] uppercase leading-none text-ink ${lang === code ? "border-ink" : "border-transparent"}`}
        >
          {code === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

// ---------- copy ----------

type Work = { src: string; ratio: string; name: string; year: string; category: string; services: string; reelH: number };

const WORKS: Work[] = [
  { src: "https://picsum.photos/id/403/900/1200", ratio: "aspect-[3/4]", name: "Ferrule", year: "2026", category: "Personal brand", services: "Brand identity, illustration, web", reelH: 292 },
  { src: "https://picsum.photos/id/26/1200/900", ratio: "aspect-[4/3]", name: "Mono Supply", year: "2026", category: "Interior design", services: "Brand identity, web design", reelH: 165 },
  { src: "https://picsum.photos/id/78/960/1200", ratio: "aspect-[4/5]", name: "Casa Vela", year: "2025", category: "Hospitality", services: "Brand identity, illustration", reelH: 275 },
  { src: "https://picsum.photos/id/63/1360/800", ratio: "aspect-[17/10]", name: "Ember Roasters", year: "2025", category: "Food & beverage", services: "Packaging, photography", reelH: 130 },
  { src: "https://picsum.photos/id/370/1200/1050", ratio: "aspect-[8/7]", name: "Orchard Care", year: "2026", category: "Wellness", services: "Brand identity, web design & development", reelH: 193 },
  { src: "https://picsum.photos/id/195/1360/800", ratio: "aspect-[17/10]", name: "Night Market", year: "2026", category: "Communities", services: "Campaign, video, social", reelH: 130 },
  { src: "https://picsum.photos/id/239/960/1360", ratio: "aspect-[12/17]", name: "Seedhead", year: "2024", category: "Communities, wellness", services: "Brand identity, consulting, illustration", reelH: 311 },
  { src: "https://picsum.photos/id/326/900/1350", ratio: "aspect-[2/3]", name: "Hearth", year: "2024", category: "Food & beverage", services: "Brand identity, packaging, photography", reelH: 330 },
  { src: "https://picsum.photos/id/146/1200/1000", ratio: "aspect-[6/5]", name: "Corner Shop", year: "2024", category: "Retail", services: "Brand identity, signage, web", reelH: 184 },
  { src: "https://picsum.photos/id/123/960/1200", ratio: "aspect-[4/5]", name: "Still Studio", year: "2026", category: "Photography", services: "Brand identity, print", reelH: 280 },
  { src: "https://picsum.photos/id/73/900/1350", ratio: "aspect-[2/3]", name: "Table & Co", year: "2025", category: "Restaurant", services: "Menus, brand identity, photography", reelH: 330 },
  { src: "https://picsum.photos/id/384/1200/1200", ratio: "aspect-square", name: "Deep Water Foundation", year: "2025", category: "Arts & culture", services: "Brand identity, web design & development", reelH: 275 },
];

const SERVICE_GROUPS: [string, string][] = [
  ["Brand", "Strategy & positioning · Naming · Identity · Art direction · Packaging · Guidelines"],
  ["Digital", "Web design · Web development · E-commerce · UX/UI · Digital experiences · Ongoing optimisation"],
  ["Content", "Creative direction · Photography · Video · Campaigns · Social content · Print collateral"],
  ["Ongoing", "Creative support · Brand management · Web updates · Campaign support · Design & content · Consulting"],
];

type Card = { bg: string; fg: string; name: string; quote: string };
const CARDS: Card[] = [
  { bg: "#c3c5ba", fg: "#000000", name: "Mara Lindqvist – Orchard Care", quote: "The team listened closely, brought ideas we hadn't considered, and turned our brand and website into something we're proud to send people to." },
  { bg: "#0e5767", fg: "#f6efe7", name: "Tomas Reyes – Ember Roasters", quote: "Fast, thoughtful and honest. Our packaging finally looks like the coffee tastes, and the launch ran without a hitch." },
  { bg: "#a7a595", fg: "#000000", name: "Ines Duarte – Corner Shop", quote: "From naming to signage they handled everything, and kept us in the loop the whole way. We'd do it again tomorrow." },
  { bg: "#333333", fg: "#f6efe7", name: "Priya Nair – Still Studio", quote: "They understood the quiet tone we wanted and built an identity that stays out of the way of the photographs." },
];

const NAV_LINKS = ["Home", "Work", "Studio", "Services", "Journal"];
const FOOTER_LINKS = ["Home", "Work", "Studio", "Services", "Case studies", "Journal", "Contact"];

const DOODLES = [
  '<path d="M60 20c-30 20-40 60-10 100 40-20 50-70 10-100z"/><path d="M50 120c5-30 10-60 10-90"/>',
  '<path d="M50 20h20v18l8 12v80H42V50l8-12z"/><path d="M50 70c10 8 20-8 20 0"/>',
  '<path d="M30 60h60l-8 60H38z"/><path d="M90 70c15 0 15 25 0 25"/><path d="M45 45c0-8 8-8 8-16M62 45c0-8 8-8 8-16"/>',
  '<circle cx="60" cy="75" r="22" fill="#0e5767" stroke="none"/><path d="M60 30v10M60 110v10M20 75h10M90 75h10M32 47l7 7M81 96l7 7M88 47l-7 7M39 96l-7 7"/>',
  '<path d="M20 80l40-35 40 35v50H20z"/><path d="M50 130V95h20v35M60 45v-15"/><rect x="30" y="90" width="12" height="12"/>',
  '<path d="M50 130V60c0-14 20-14 20 0v70"/><path d="M50 95H36V75M70 85h14V65"/><path d="M40 130h40"/>',
  '<rect x="22" y="32" width="76" height="86" fill="#a7a595" stroke="none"/><path d="M22 32h76v86H22z" stroke-dasharray="4 6"/><path d="M30 95l20-25 15 15 10-10 15 20H30z" fill="#f0e9dd" stroke="none"/>',
  '<rect x="30" y="20" width="60" height="110"/><path d="M60 20v110M30 75h60"/><path d="M30 20c0-16 60-16 60 0"/>',
  '<path d="M45 130V75c0-6 10-6 10 0v18M55 85V60c0-6 10-6 10 0v33M65 85V65c0-6 10-6 10 0v28M75 90V75c0-6 10-6 10 0v30c0 18-12 28-28 28H45" fill="#c3c5ba"/>',
];

// ---------- shared pieces ----------

const CONTAINER = "mx-auto w-full max-w-[1296px] px-[72px] max-lg:px-6";
const H2 = "font-heading text-[17.28px] font-medium uppercase leading-none max-lg:text-[19.5px]";
const H3 = "font-heading text-[15.84px] font-medium uppercase leading-none";

function ScriptLink({ children, size = 20, color }: { children: ReactNode; size?: 18 | 20; color?: string }) {
  return (
    <a href="#" className={`inline-flex items-center gap-[10px] font-script ${size === 18 ? "text-[18px]" : "text-[20px]"} lowercase tracking-[0.5px] normal-case text-text`} style={color ? { color } : undefined}>
      <span className="size-[5px] rounded-full bg-card2" />
      {children}
    </a>
  );
}

function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 1, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}

function Stamp({ kind }: { kind: "leaf" | "sun" }) {
  return kind === "leaf" ? (
    <svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="#363636" strokeWidth="1.5">
      <circle cx="32" cy="32" r="30" />
      <path d="M32 12c-8 8-10 20 0 40 10-20 8-32 0-40z" />
      <path d="M32 20v24M24 30h16M26 38h12" />
    </svg>
  ) : (
    <svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="#363636" strokeWidth="1.5">
      <circle cx="32" cy="32" r="30" />
      <circle cx="32" cy="32" r="9" />
      <path d="M32 8v8M32 48v8M8 32h8M48 32h8M15 15l6 6M43 43l6 6M49 15l-6 6M21 43l-6 6" />
    </svg>
  );
}

// ---------- nav ----------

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
  const ticker = t("NOW BOOKING · 2 OPEN SLOTS THIS SEASON");
  return (
    <>
      <div className="relative h-8 w-full overflow-hidden bg-background text-[14px] text-text">
        <div className="ticker-track h-8 items-center">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className="px-10">
              {ticker}
            </span>
          ))}
        </div>
      </div>
      <header className={`fixed inset-x-0 top-8 z-40 h-[75px] ${open ? "bg-background" : "bg-transparent"}`}>
        <div className="flex h-full items-center justify-between px-[72px] max-lg:px-6">
          <a href="#" className="font-mono text-[20px] font-bold lowercase text-text">
            fieldnote
          </a>
          <div className="flex items-center">
            <nav className="hidden items-center gap-[30px] text-[14px] text-ink lg:flex">
              {NAV_LINKS.map((l) => (
                <span key={l} className="inline-flex items-center gap-1">
                  <a href="#">{t(l)}</a>
                  {l === "Journal" && (
                    <button type="button" aria-label="Toggle dropdown" className="text-[9px] leading-none">
                      <ChevronDown size={12} />
                    </button>
                  )}
                </span>
              ))}
            </nav>
            <button ref={button} type="button" aria-label={t("Menu")} aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)} className="flex size-11 items-center justify-center text-ink lg:hidden">
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
            <span className="ml-[30px] whitespace-nowrap max-lg:hidden">
              <ScriptLink size={18}>{t("start a project")}</ScriptLink>
            </span>
            <span className="ml-4">
              <LanguageSwitch />
            </span>
          </div>
        </div>
        {open && (
          <nav id="site-menu" aria-label={t("Menu")} className="absolute inset-x-0 top-full max-h-[calc(100dvh-100%-2rem)] overflow-y-auto border-b border-ink bg-background px-6 pb-8 text-ink lg:hidden">
            {NAV_LINKS.map((l) => (
              <a key={l} href="#" onClick={() => setOpen(false)} className="block border-b border-ink/20 py-4 text-[20px]">
                {t(l)}
              </a>
            ))}
            <div className="pt-6" onClick={() => setOpen(false)}>
              <ScriptLink>{t("start a project")}</ScriptLink>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}

// ---------- hero ----------

function MagneticCta({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy);
      if (d > 120) {
        setOffset((o) => (o.x || o.y ? { x: 0, y: 0 } : o));
        return;
      }
      const cap = (v: number) => Math.max(-56, Math.min(56, v * 0.45));
      setOffset({ x: cap(dx), y: cap(dy) });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);
  return (
    <motion.div ref={ref} animate={{ x: offset.x, y: offset.y }} transition={{ type: "spring", stiffness: 150, damping: 15 }} className="inline-block">
      {children}
    </motion.div>
  );
}

function Reel() {
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pointerX = window.innerWidth / 2;
    let parallax = 0;
    let drift = 0;
    let last = performance.now();
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      pointerX = e.clientX;
    };
    window.addEventListener("mousemove", onMove);
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      const half = el.scrollWidth / 2;
      if (!reduce) drift += 72 * dt;
      const desktop = window.innerWidth >= 1024;
      const target = desktop ? (pointerX - window.innerWidth / 2) * -0.15 : 0;
      parallax += (target - parallax) * 0.08;
      el.style.transform = `translateX(${-(drift % half) + parallax}px)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);
  const items = [...WORKS, ...WORKS];
  return (
    <div className="absolute left-0 top-[526px] h-[347px] w-full overflow-hidden max-lg:relative max-lg:top-0 max-lg:mt-12">
      <div ref={track} className="flex h-full w-max items-center gap-[15px] will-change-transform">
        {items.map((w, i) => (
          <div key={i} className="w-[220px] shrink-0" style={{ height: w.reelH }}>
            <img src={w.src} alt="" className="block h-full w-full object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}

function Hero() {
  const t = useT();
  return (
    <section className="relative h-[900px] pt-[211px] max-lg:h-auto max-lg:pb-16">
      <div className={`${CONTAINER} grid grid-cols-[160px_228px_1fr] justify-between gap-x-[135px] max-lg:grid-cols-1 max-lg:gap-6 max-lg:text-center`}>
        <h1 className="font-heading text-right text-[17.28px] font-medium uppercase leading-none max-lg:text-center max-lg:text-[19.5px]">{t("Every piece your brand needs")}</h1>
        <p className="justify-copy text-[16px] leading-none">{t("Fieldnote is a small studio shaping brands from the first sketch and growing them through identity, web and content.")}</p>
        <h1 className="font-heading text-left text-[17.28px] font-medium uppercase leading-none max-lg:text-center max-lg:text-[19.5px]">{t("made properly.")}</h1>
      </div>
      <div className="mt-[46px] flex justify-center">
        <MagneticCta>
          <ScriptLink>{t("start a project")}</ScriptLink>
        </MagneticCta>
      </div>
      <Reel />
    </section>
  );
}

// ---------- intro + work grid ----------

function Intro() {
  const t = useT();
  return (
    <Reveal className={`${CONTAINER} mt-[108px] flex items-start justify-between max-lg:flex-col max-lg:gap-6`}>
      <h2 className={H2}>{t("We tell brands in pictures")}</h2>
      <p className="justify-copy w-[252px] text-[14px] leading-[1.15] max-lg:w-full">{t("Every brand carries its own story, audience, character and ambition. Our job is to find what makes it distinct, then build everything else from there.")}</p>
    </Reveal>
  );
}

function CursorMedia({ src }: { src: string | null }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let px = -500, py = -500, x = px, y = py, raf = 0;
    const onMove = (e: MouseEvent) => {
      px = e.clientX + 24;
      py = e.clientY + 24;
    };
    window.addEventListener("mousemove", onMove);
    const tick = () => {
      x += (px - x) * 0.15;
      y += (py - y) * 0.15;
      el.style.transform = `translate(${x}px, ${y}px)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);
  return (
    <div ref={ref} className={`pointer-events-none fixed left-0 top-0 z-30 size-[400px] overflow-hidden transition-opacity duration-200 max-lg:hidden ${src ? "opacity-100" : "opacity-0"}`}>
      {src && <img src={src} alt="" className="block h-full w-full object-cover" />}
    </div>
  );
}

function WorkGrid() {
  const t = useT();
  const [hover, setHover] = useState<string | null>(null);
  return (
    <>
      <CursorMedia src={hover} />
      <section className={`${CONTAINER} mt-[62px] flex flex-wrap gap-x-[104px] gap-y-[135px] max-md:gap-y-16`}>
      {WORKS.map((w) => (
        <Reveal key={w.name} className="w-[calc((100%-208px)/3)] max-md:w-full">
          <a href="#" className="block cursor-none" onMouseEnter={() => setHover(w.src)} onMouseLeave={() => setHover(null)}>
            <div className={`${w.ratio} w-full`}>
              <img src={w.src} alt="" loading="lazy" className="block h-full w-full object-cover" />
            </div>
            <p className="rule mt-5 text-[14px]">
              {w.name}
              <span className="mx-2 align-middle text-[8px]">●</span>
              {w.year}
            </p>
            <p className="rule text-[12px]">{t(w.category)}</p>
            <p className="rule text-[12px]">{t(w.services)}</p>
          </a>
        </Reveal>
      ))}
      </section>
    </>
  );
}

// ---------- services / studio ----------

function Services() {
  const t = useT();
  return (
    <Reveal className={`${CONTAINER} grid grid-cols-[281px_216px_1fr] items-center gap-x-[72px] py-[108px] max-lg:grid-cols-1 max-lg:gap-y-12 max-lg:py-20`}>
      <div className="self-start">
        <h2 className={H2}>{t("From the first idea to everything after it.")}</h2>
        <p className="mt-4 text-[14px] leading-[1.15]">{t("We work across brand, digital and content, pulling everything together under one creative direction.")}</p>
      </div>
      <div className="aspect-[4/5] w-[216px] max-lg:mx-auto">
        <img src="https://picsum.photos/id/209/640/800?grayscale" alt="" loading="lazy" className="block h-full w-full object-cover" />
      </div>
      <div className="flex flex-col gap-y-[72px]">
        {SERVICE_GROUPS.map(([label, items]) => (
          <div key={label}>
            <p className="rule text-[14px] font-bold">{t(label)}</p>
            <p className="text-[14px] leading-[1.15]">{t(items)}</p>
          </div>
        ))}
      </div>
    </Reveal>
  );
}

function StudioSection() {
  const t = useT();
  const col = "flex flex-col items-center gap-[60px] text-center text-[14px] leading-[1.15]";
  return (
    <Reveal className={`${CONTAINER} flex items-center justify-between py-[144px] max-lg:flex-col max-lg:gap-y-12 max-lg:py-20`}>
      <div className={`${col} w-[260px] max-lg:w-full`}>
        <p>{t("We're an independent studio bringing bold ideas to life for brands around the world.")}</p>
        <Stamp kind="leaf" />
        <p>{t("We explore. We question. We make things, take them apart, and bring them to life.")}</p>
      </div>
      <div className="w-[583px] max-lg:w-full">
        <h2 className={`${H2} mb-3`}>{t("The studio")}</h2>
        <div className="relative aspect-[16/9] w-full bg-black">
          <img src="https://picsum.photos/id/202/1200/675" alt="" loading="lazy" className="block h-full w-full object-cover" />
          <button type="button" aria-label="Muted" className="absolute bottom-3 right-3 flex size-10 items-center justify-center rounded-full bg-black/55 text-cream">
            <VolumeX size={16} />
          </button>
        </div>
      </div>
      <div className={`${col} w-[260px] max-lg:w-full`}>
        <p>{t("We keep the team close to the work because the best ideas happen when strategy, design, technology and content aren't kept in separate rooms.")}</p>
        <Stamp kind="sun" />
      </div>
    </Reveal>
  );
}

// ---------- testimonials ----------

const BEHIND = [
  { scale: 1, rotate: 0, y: 0, opacity: 1 },
  { scale: 0.96, rotate: -3, y: 18, opacity: 1 },
  { scale: 0.92, rotate: 3, y: 36, opacity: 1 },
  { scale: 0.92, rotate: 3, y: 48, opacity: 0 },
];

function Testimonials() {
  const t = useT();
  const [order, setOrder] = useState([0, 1, 2, 3]);
  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 120) setOrder((o) => [...o.slice(1), o[0]]);
  };
  return (
    <Reveal className={`${CONTAINER} flex flex-col items-center py-[108px] max-lg:py-20`}>
      <h2 className={`${H2} text-center`}>{t("Good work. Good people.")}</h2>
      <p className="justify-copy mt-3 w-[360px] text-[14px] leading-[1.15] max-lg:w-full">{t("Every brand here started with a conversation. This is what the people behind them say about working with us.")}</p>
      <div className="relative mt-[90px] h-[338px] w-[671px] max-w-full">
        {order
          .map((cardIndex, pos) => ({ card: CARDS[cardIndex], pos }))
          .reverse()
          .map(({ card, pos }) => (
            <motion.div
              key={card.name}
              className="absolute inset-0 cursor-grab p-[72px] max-lg:p-8"
              style={{ backgroundColor: card.bg, color: card.fg, zIndex: 10 - pos }}
              animate={BEHIND[pos]}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              drag={pos === 0 ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.6}
              whileDrag={{ cursor: "grabbing" }}
              onDragEnd={pos === 0 ? onDragEnd : undefined}
            >
              <h3 className={H3}>{card.name}</h3>
              <p className="mt-4 max-w-[516px] text-[14px] leading-[1.4]">{t(card.quote)}</p>
              <div className="mt-8">
                <ScriptLink color={card.fg}>{t("view project")}</ScriptLink>
              </div>
            </motion.div>
          ))}
      </div>
    </Reveal>
  );
}

// ---------- case study / cta / footer ----------

function CaseStudy() {
  const t = useT();
  return (
    <Reveal className={`${CONTAINER} grid grid-cols-[minmax(325px,1fr)_minmax(0,648px)] gap-x-[72px] py-[108px] max-lg:grid-cols-1 max-lg:gap-y-8 max-lg:py-20`}>
      <div className="flex flex-col justify-between">
        <div>
          <p className="text-[14px]">{t("Case studies")}</p>
          <h2 className={`${H2} mt-3`}>{t("More than making things look good.")}</h2>
        </div>
        <p className="justify-copy w-[325px] text-[14px] leading-[1.15] max-lg:mt-8 max-lg:w-full">{t("We help brands decide what to say, how to look, and how all of it should come together in the real world.")}</p>
      </div>
      <div>
        <div className="flex items-start justify-between gap-6">
          <h3 className={H3}>{t("Growing the Deep Water universe")}</h3>
          <h3 className={`${H3} max-w-[190px] text-right`}>{t("Brand identity, web design & development")}</h3>
        </div>
        <div className="mt-6 aspect-square w-full">
          <img src="https://picsum.photos/id/295/1300/1300" alt="" loading="lazy" className="block h-full w-full object-cover" />
        </div>
        <div className="mt-6 flex justify-end">
          <ScriptLink>{t("read case study")}</ScriptLink>
        </div>
      </div>
    </Reveal>
  );
}

function ContactCta() {
  const t = useT();
  const doodles = [...DOODLES, ...DOODLES];
  return (
    <section className="relative overflow-hidden pt-[108px] max-lg:pt-20">
      <Reveal className={`${CONTAINER} flex flex-col items-center text-center`}>
        <h2 className={H2}>{t("Have something good in mind?")}</h2>
        <p className="justify-copy mt-3 w-[330px] text-[14px] leading-[1.15] max-lg:w-full">{t("Whether you're starting from scratch, changing direction, or ready to make something better, we'd love to hear about it.")}</p>
        <div className="mt-6">
          <ScriptLink>{t("start a project")}</ScriptLink>
        </div>
      </Reveal>
      <div className="mt-[72px] h-[225px] w-full overflow-hidden">
        <div className="doodle-track">
          {doodles.map((d, i) => (
            <div key={i} className="flex h-[225px] w-[150px] shrink-0 items-center justify-center">
              <svg viewBox="0 0 120 150" width="120" height="150" fill="none" stroke="#363636" strokeWidth="2" strokeLinecap="round" dangerouslySetInnerHTML={{ __html: d }} />
            </div>
          ))}
        </div>
      </div>
      <div className="relative h-[100px]">
        <svg className="absolute left-1/2 top-[40px] -translate-x-1/2" viewBox="0 0 140 140" width="140" height="140" fill="#363636" opacity="0.25">
          <circle cx="70" cy="70" r="10" />
          <path d="M70 0l8 50-8 10-8-10zM140 70l-50 8-10-8 10-8zM70 140l-8-50 8-10 8 10zM0 70l50-8 10 8-10 8zM119 21l-30 41-13-2 2-13zM119 119l-41-30 2-13 13 2zM21 119l30-41 13 2-2 13zM21 21l41 30-2 13-13-2z" />
        </svg>
      </div>
    </section>
  );
}

function Footer() {
  const t = useT();
  return (
    <footer className="relative isolate mt-[80px] overflow-hidden text-cream">
      <div className="absolute inset-0 -z-10">
        <img src="https://picsum.photos/id/72/1920/480?grayscale" alt="" loading="lazy" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-ink/[0.82]" />
      </div>
      <div className={`${CONTAINER} grid grid-cols-3 gap-x-12 py-[99px] max-md:grid-cols-1 max-md:gap-y-14`}>
        <div className="text-center">
          <h2 className={H2}>{t("We tell brands in pictures")}</h2>
          <div className="mt-6 flex items-center justify-center gap-7">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <path d="M12 2a10 10 0 0 0-3.6 19.3c-.1-.8-.2-2 0-2.9l1.3-5.3s-.3-.7-.3-1.6c0-1.5.9-2.7 2-2.7.9 0 1.4.7 1.4 1.6 0 1-.6 2.4-.9 3.7-.3 1.1.5 2 1.6 2 1.9 0 3.4-2 3.4-5 0-2.6-1.9-4.4-4.5-4.4-3.1 0-4.9 2.3-4.9 4.7 0 .9.4 1.9.8 2.5.1.1.1.2.1.3l-.3 1.3c0 .2-.2.3-.4.2-1.5-.7-2.4-2.8-2.4-4.6 0-3.7 2.7-7.1 7.8-7.1 4.1 0 7.3 2.9 7.3 6.8 0 4.1-2.6 7.4-6.1 7.4-1.2 0-2.3-.6-2.7-1.4l-.7 2.8c-.3 1-1 2.3-1.5 3.1A10 10 0 1 0 12 2z" />
            </svg>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect width="4" height="12" x="2" y="9" />
              <circle cx="4" cy="4" r="2" />
            </svg>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94" />
              <path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32" />
              <path d="M8.56 2.75c4.37 6 6 9.42 8 17.72" />
            </svg>
            <Globe size={20} />
          </div>
        </div>
        <div className="text-center">
          <h2 className={H2}>{t("Sitemap")}</h2>
          <div className="mt-5 grid grid-cols-2 gap-x-10 gap-y-3 text-center text-[14px]">
            {FOOTER_LINKS.map((l, i) => (
              <a key={l} href="#" className={i === FOOTER_LINKS.length - 1 ? "col-span-2" : ""}>
                {t(l)}
              </a>
            ))}
          </div>
        </div>
        <div className="text-center">
          <h2 className={H2}>{t("Get in touch")}</h2>
          <p className="mt-5 text-[14px]">hello@fieldnote.example</p>
        </div>
      </div>
    </footer>
  );
}

// ---------- app ----------

export default function App() {
  useEffect(() => {
    const setZoom = () => document.documentElement.style.setProperty("--page-zoom", String(Math.min(1.78, Math.max(1, window.innerWidth / 1440))));
    setZoom();
    window.addEventListener("resize", setZoom);
    const lenis = new Lenis({ duration: 1.2, lerp: 0.1 });
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      window.removeEventListener("resize", setZoom);
    };
  }, []);
  return (
    <LangProvider>
      <main className="relative min-h-screen bg-background font-mono uppercase leading-none text-text" style={{ zoom: "var(--page-zoom, 1)" }}>
        <Nav />
        <Hero />
        <Intro />
        <WorkGrid />
        <Services />
        <StudioSection />
        <Testimonials />
        <CaseStudy />
        <ContactCta />
        <Footer />
      </main>
    </LangProvider>
  );
}
