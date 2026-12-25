/* index.css

@import url("https://fonts.googleapis.com/css2?family=Anton&family=Fraunces:opsz,wght@9..144,500&family=Inter:wght@400;500&family=Noto+Sans+SC:wght@400;900&family=Noto+Serif+SC:wght@500&display=swap");
@import "tailwindcss";
@theme inline {
  --font-display: "Anton", "Noto Sans SC", Impact, sans-serif;
  --font-serif: "Fraunces", "Noto Serif SC", Georgia, serif;
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-oxblood: #760000;
  --color-black: #020202;
  --color-cream: #eee3d1;
  --color-orange: #f85e34;
  --color-teal: #3b758b;
  --color-amber: #f8a351;
  --color-rust: #bd6623;
  --color-rail: #ce1f1a;
}
html, body { overflow-x: clip; }
html { background: var(--color-oxblood); color: var(--color-cream); -webkit-font-smoothing: antialiased; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .font-display { font-weight: 900; line-height: 1.05; }
html[lang="zh-CN"] .font-serif { line-height: 1.3; }

.pinstripe-dark { background-image: repeating-linear-gradient(115deg, transparent 0 38px, rgba(2, 2, 2, 0.35) 38px 39px); }
.pinstripe-cream { background-image: repeating-linear-gradient(115deg, transparent 0 38px, rgba(238, 227, 209, 0.12) 38px 39px); }

.track { position: relative; }
.track + .track { z-index: 1; }
.track:nth-of-type(3) { z-index: 2; } .track:nth-of-type(4) { z-index: 3; } .track:nth-of-type(5) { z-index: 4; } .track:nth-of-type(6) { z-index: 5; } .track:nth-of-type(7) { z-index: 6; } .track + footer.track { z-index: 6; }
.scene { position: sticky; top: 0; height: calc(100vh / var(--z, 1)); width: 100%; overflow: hidden; }
.rail-h { height: calc(100vh / var(--z, 1) - 30px); }
:root { --keep: max(1, 1 / var(--z, 1)); }
html [class~="text-[10.5px]"] { font-size: calc(10.5px * var(--keep)); }
html [class~="text-[12px]"] { font-size: calc(12px * var(--keep)); }
html [class~="text-[13px]"] { font-size: calc(13px * var(--keep)); }
html [class~="text-[15px]"] { font-size: calc(15px * var(--keep)); }
html[lang="zh-CN"] .hero-arrow { top: 470px; }
.rail-text { writing-mode: vertical-rl; }
@media (max-width: 1023px) { .track { height: auto !important; margin-top: 0 !important; } .scene { position: relative; height: auto; min-height: 0; } }

.vertical-h2 { writing-mode: vertical-rl; transform: rotate(180deg); }
*/

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Play } from "lucide-react";

// ---------- language ----------

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Scroll for more": "继续下滑",
  Television: "做让人",
  "that moves you": "心动的电视",
  Work: "作品",
  About: "关于",
  Team: "团队",
  Casting: "选角",
  Press: "新闻",
  Instagram: "Instagram",
  Vimeo: "Vimeo",
  LinkedIn: "LinkedIn",
  "Ready for TV that lands?": "准备好做一部打动人的节目了吗？",
  "Vistareel is where big stories meet careful storytelling.": "Vistareel 是大故事与细致讲述相遇的地方。",
  "From first pitch to final cut, we make television people remember.": "从第一次提案到最后一刀剪辑，我们做的是让人记住的电视。",
  Major: "重大",
  stories: "故事",
  "well told.": "讲得好。",
  "We chase the stories that matter and shape them with care, craft and nerve.": "我们追逐真正重要的故事，用心、手艺和胆量把它们讲出来。",
  "From script to screen we believe storytelling is a force, not a format. Great stories change rooms, change minds and reach everyone.": "从剧本到屏幕，我们相信讲故事是一种力量，而不是一种格式。好故事能改变房间里的气氛，改变想法，抵达每一个人。",
  "See our work": "看作品",
  "Desert born": "生于荒漠",
  "Rooted in a landscape that outlasts trends, we make stories built to stay.": "扎根于一片比潮流更长久的土地，我们做的是能留下来的故事。",
  "The desert isn't just where we live, it's how we think. Its contrast, scale and grit shape the way we tell stories: bold, direct and grounded in something real.": "荒漠不只是我们生活的地方，更是我们思考的方式。它的反差、尺度和粗粝塑造了我们讲故事的方式：大胆、直接，扎根于真实。",
  "About the studio": "关于工作室",
  "Great stories require great teams": "好故事需要好团队",
  "Get to know the team": "认识团队",
  President: "总裁",
  "SVP, Development": "高级副总裁，开发",
  CFO: "首席财务官",
  "VP, Production": "副总裁，制作",
  "Post Production Supervisor": "后期制作总监",
  "Co-founder": "联合创始人",
  "Big stories.": "大故事。",
  "Big buzz.": "大动静。",
  "The latest from Vistareel": "Vistareel 最新动态",
  "News, press and behind-the-scenes stories worth talking about.": "值得一聊的新闻、报道和幕后故事。",
  "Major press": "媒体报道",
  "Host Ada Lin on the season that changed everything": "主持人 Ada Lin 谈改变一切的那一季",
  '"Second Chance Homes" premieres this fall': "《重生之家》今秋首播",
  "Ready, set, serve: a kitchen show with heart": "预备，开始，上菜：一档有温度的厨房节目",
  '"Stand Tall" earns a daytime award nomination': "《挺直腰杆》获日间奖提名",
  Contact: "联系",
  "Get in touch with us": "和我们聊聊",
  "Send a note": "发个消息",
  "Pitch us": "提案",
  "Your ideas are welcome": "欢迎你的点子",
  "Pitch an idea": "提交点子",
  "Want to be on television?": "想上电视吗？",
  "Apply to cast": "报名选角",
  Address: "地址",
  Explore: "浏览",
  "Follow us": "关注我们",
  "Say hello": "打个招呼",
  "Copyright © Vistareel 2026": "版权所有 © Vistareel 2026",
  Privacy: "隐私",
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

function LanguageSwitch({ stacked }: { stacked?: boolean }) {
  const { lang, setLang } = useContext(LangContext);
  return (
    <div role="group" aria-label="Language" className={stacked ? "mt-6 flex flex-col gap-2" : "mr-4 flex gap-3"}>
      {(["en", "zh"] as Lang[]).map((code) => (
        <button
          key={code}
          type="button"
          data-lang={code}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
          className={`font-display text-[12px] uppercase leading-none ${lang === code ? "text-cream" : "text-cream/60"}`}
        >
          {code === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

// ---------- copy ----------

const NAV = ["Work", "About", "Team", "Casting", "Press"];
const SOCIAL = ["Instagram", "Vimeo", "LinkedIn"];
const LOGOS = ["NORTHCAST", "RIVERLINE", "PEAKVIEW", "BLUEFORK", "HOMEFRONT TV", "ATLAS+", "CANYON NETWORK", "OPENAIR"];
const MEMBERS: [string, string][] = [
  ["Mara Quill", "President"],
  ["Devin Okafor", "SVP, Development"],
  ["Lena Hartwell", "CFO"],
  ["Tomas Reyes", "VP, Production"],
  ["Priya Nair", "Post Production Supervisor"],
  ["Jonah Quill", "Co-founder"],
];
const STORIES: [string, string, string][] = [
  ["https://picsum.photos/id/319/878/600", "Host Ada Lin on the season that changed everything", "07.10.2026"],
  ["https://picsum.photos/id/355/878/600", '"Second Chance Homes" premieres this fall', "02.09.2026"],
  ["https://picsum.photos/id/342/878/600", "Ready, set, serve: a kitchen show with heart", "01.09.2026"],
  ["https://picsum.photos/id/367/878/600", '"Stand Tall" earns a daytime award nomination', "28.08.2026"],
];
const BANDS: { bg: string; fg: string; line1: string; line2: string; button: string }[] = [
  { bg: "bg-oxblood", fg: "text-orange", line1: "Contact", line2: "Get in touch with us", button: "Send a note" },
  { bg: "bg-teal", fg: "text-cream", line1: "Pitch us", line2: "Your ideas are welcome", button: "Pitch an idea" },
  { bg: "bg-amber", fg: "text-rust", line1: "Casting", line2: "Want to be on television?", button: "Apply to cast" },
];

const BIG = "font-display text-[180px] uppercase leading-[0.85] tracking-[-0.02em]";
const H = `${BIG} max-lg:text-[72px] md:max-lg:text-[120px]`;
const LEAD = "font-serif text-[39px] font-medium leading-none tracking-[-0.02em]";
const BODY = "font-sans text-[16.5px] leading-[1.2] tracking-[-0.02em]";

// ---------- shared marks ----------

function Arrow({ size, className }: { size: number; className?: string }) {
  return (
    <svg viewBox="0 0 187 181" width={size} height={Math.round(size * 0.97)} fill="currentColor" className={className}>
      <path d="M98 0l89 90-89 91-29-30 38-39H0V69h107L69 30z" />
    </svg>
  );
}

function Badge({ w, h, stroke }: { w: number; h: number; stroke: number }) {
  return (
    <svg viewBox="0 0 162 196" width={w} height={h} fill="none" stroke="currentColor" strokeWidth={stroke}>
      <rect x="10" y="10" width="142" height="176" rx="40" />
      <path d="M112 70a34 34 0 1 0 0 56" strokeLinecap="round" />
    </svg>
  );
}

function Button({ variant, children }: { variant: "orange" | "cream" | "black" | "teal"; children: ReactNode }) {
  const v = { orange: "bg-orange text-cream", cream: "bg-cream text-black", black: "bg-black text-cream", teal: "bg-teal text-cream" }[variant];
  return (
    <a href="#" className={`inline-flex h-[50px] items-center gap-3 px-6 font-display text-[18px] uppercase tracking-[-0.02em] ${v}`}>
      {children}
      <Arrow size={18} />
    </a>
  );
}

function Wordmark({ className }: { className: string }) {
  return (
    <span className={`font-display uppercase leading-[0.85] tracking-[-0.02em] ${className}`}>
      Vista
      <br />
      Reel
    </span>
  );
}

// ---------- scroll engine ----------

/** Each track registers a callback that receives its 0–1 progress on every frame (desktop only). */
type ProgressFn = (p: number) => void;
const tracks = new Map<HTMLElement, ProgressFn>();

function useTrack(onProgress: ProgressFn) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    tracks.set(el, onProgress);
    return () => {
      tracks.delete(el);
    };
  }, [onProgress]);
  return ref;
}

function useScrollEngine() {
  useEffect(() => {
    // fit the whole 1440x900 layout to the window, limited by height so nothing is cut off; below 1024 it stays at 1
    const fit = () => {
      const w = window.innerWidth;
      const k = w >= 1024 ? Math.max(0.7, Math.min(w / 1440, window.innerHeight / 900)) : 1;
      const d = document.documentElement;
      d.style.zoom = String(k);
      d.style.setProperty("--z", String(k));
    };
    fit();
    window.addEventListener("resize", fit);
    let raf = 0;
    const tick = () => {
      const desktop = window.innerWidth >= 1024;
      const vh = window.innerHeight;
      tracks.forEach((fn, el) => {
        if (!desktop) {
          fn(-1);
          return;
        }
        const r = el.getBoundingClientRect();
        const range = Math.max(1, r.height - vh);
        const p = Math.min(1, Math.max(0, -r.top / range));
        el.style.setProperty("--p", String(p));
        fn(p);
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", fit);
    };
  }, []);
}

const seg = (p: number, a: number, b: number) => Math.min(1, Math.max(0, (p - a) / (b - a)));
const lerp = (from: number, to: number, t: number) => from + (to - from) * t;

// ---------- right rail ----------

function RightRail() {
  const t = useT();
  const [time, setTime] = useState({ clock: "", zone: "" });
  useEffect(() => {
    const update = () => {
      const clock = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
      let zone = "";
      try {
        const part = new Intl.DateTimeFormat([], { timeZoneName: "short" }).formatToParts(new Date()).find((p) => p.type === "timeZoneName");
        zone = (part?.value ?? "").replace(/[^A-Za-z]/g, "").slice(0, 3).toUpperCase();
      } catch {
        zone = "";
      }
      setTime({ clock, zone });
    };
    update();
    const id = window.setInterval(update, 60000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div className="absolute right-[15px] top-0 hidden h-full w-[103px] flex-col justify-between py-[15px] text-cream lg:flex">
      <div className="flex justify-end gap-0">
        <span className="rail-text font-serif text-[16.5px]">{time.clock}</span>
        <span className="rail-text font-serif text-[16.5px]">{time.zone}</span>
      </div>
      <div className="flex justify-end gap-0 rotate-180">
        <span className="rail-text font-serif text-[16.5px]">{t("Television")}</span>
        <span className="rail-text font-serif text-[16.5px]">{t("that moves you")}</span>
      </div>
    </div>
  );
}

// ---------- nav ----------

function Nav() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const bars = (
    <button type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="relative flex h-[22px] w-[28px] flex-col justify-between">
      <span className={`block h-[3px] w-[28px] bg-cream transition-transform ${open ? "translate-y-[9.5px] rotate-45" : ""}`} />
      <span className={`block h-[3px] w-[28px] bg-cream transition-transform ${open ? "-translate-y-[9.5px] -rotate-45" : ""}`} />
    </button>
  );
  return (
    <header>
      <div className="fixed left-[15px] top-[15px] z-50 flex rail-h w-[66px] flex-col items-center justify-between bg-rail py-[15px] max-lg:hidden">
        <Wordmark className="text-center text-[13px] text-cream" />
        <div className="flex flex-col items-center">
          {bars}
          <LanguageSwitch stacked />
        </div>
        <span className="rail-text font-display text-[12px] uppercase text-cream">{t("Scroll for more")}</span>
      </div>
      <div className="fixed inset-x-0 top-0 z-50 flex h-[60px] items-center justify-between bg-rail px-6 lg:hidden">
        <Wordmark className="text-[13px] text-cream" />
        <div className="flex items-center">
          <LanguageSwitch />
          {bars}
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Menu"
            className="fixed inset-0 z-40 bg-orange text-cream"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: reduce ? 0 : 0.5, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex flex-col gap-2 pl-[102px] pt-[120px] max-lg:pl-6">
              {NAV.map((l) => (
                <a key={l} href="#" onClick={() => setOpen(false)} className="font-display text-[105px] uppercase leading-[0.85] max-lg:text-[56px] md:max-lg:text-[88px]">
                  {t(l)}
                </a>
              ))}
            </div>
            <div className="absolute bottom-[60px] left-[102px] flex gap-6 font-display text-[15px] uppercase max-lg:left-6">
              {SOCIAL.map((s) => (
                <a key={s} href="#" onClick={() => setOpen(false)}>
                  {t(s)}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ---------- scenes ----------

const poly = (pts: [number | string, number | string][]) => `polygon(${pts.map(([x, y]) => `${typeof x === "number" ? x + "%" : x} ${typeof y === "number" ? y + "%" : y}`).join(", ")})`;

function Hero() {
  const t = useT();
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const red = useRef<HTMLDivElement>(null);
  const redText = useRef<HTMLDivElement>(null);
  const orange = useRef<HTMLDivElement>(null);
  const orangeText = useRef<HTMLDivElement>(null);
  const sceneEl = useRef<HTMLDivElement>(null);
  const ref = useTrack((p) => {
    const els = [red.current, redText.current, orange.current, orangeText.current];
    const titles = sceneEl.current ? Array.from(sceneEl.current.querySelectorAll<HTMLElement>("h1")) : [];
    if (p < 0) {
      els.forEach((e) => e && (e.style.clipPath = ""));
      titles.forEach((h) => (h.style.transform = ""));
      return;
    }
    titles.forEach((h) => (h.style.transform = `translateY(${-p * 945}px)`));
    const k = seg(p, 0, 0.29);
    const redClip = poly([[0, 0], [lerp(35, 0, k), 0], [lerp(33, 0, k), 30], [lerp(54, 0, k), 100], [0, 100]]);
    const orangeClip = poly([[lerp(60, 100, k), 0], [100, 0], [100, 100], [lerp(80, 100, k), 100]]);
    if (red.current) red.current.style.clipPath = redClip;
    if (redText.current) redText.current.style.clipPath = redClip;
    if (orange.current) orange.current.style.clipPath = orangeClip;
    if (orangeText.current) orangeText.current.style.clipPath = orangeClip;
  });
  const headline = t("Ready for TV that lands?");
  const h1 = "absolute left-[102px] top-[15px] w-[1201px] " + H;
  return (
    <section ref={ref} className="track" style={{ height: 4050 }}>
      <div ref={sceneEl} className="scene bg-oxblood max-lg:hidden">
        <video className="absolute inset-0 h-full w-full object-cover" autoPlay={!reduce} muted loop playsInline poster="https://assets.mixkit.co/videos/2385/2385-thumb-1080-0.jpg">
          <source src="https://assets.mixkit.co/videos/2385/2385-720.mp4" type="video/mp4" />
        </video>
        <div ref={red} className="absolute inset-0 bg-oxblood" />
        <div ref={orange} className="absolute inset-0 bg-orange pinstripe-dark" />
        <h1 className={`${h1} text-cream`}>{headline}</h1>
        <div ref={redText} className="absolute inset-0">
          <h1 className={`${h1} text-orange`}>{headline}</h1>
        </div>
        <div ref={orangeText} className="absolute inset-0">
          <h1 className={`${h1} text-black`}>{headline}</h1>
        </div>
        <Arrow size={140} className="hero-arrow absolute left-[1091px] top-[359px] text-black" />
        <div className="absolute left-[218px] top-[674px] w-[331px]">
          <h2 className={`${LEAD} text-orange`}>{t("Vistareel is where big stories meet careful storytelling.")}</h2>
          <p className={`mt-[33px] ${BODY} text-orange`}>{t("From first pitch to final cut, we make television people remember.")}</p>
        </div>
        <RightRail />
      </div>
      <div className="lg:hidden">
        <div className="pinstripe-dark bg-orange px-6 pb-10 pt-[84px] text-black">
          <h1 className={H}>{headline}</h1>
          <div className="mt-6 flex justify-end">
            <Arrow size={72} />
          </div>
        </div>
        <div className="relative aspect-video bg-black">
          <video className="absolute inset-0 h-full w-full object-cover" muted loop playsInline autoPlay={!reduce} poster="https://assets.mixkit.co/videos/2385/2385-thumb-1080-0.jpg">
            <source src="https://assets.mixkit.co/videos/2385/2385-720.mp4" type="video/mp4" />
          </video>
          <span className="absolute left-1/2 top-1/2 flex size-[90px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-amber text-black">
            <Play size={28} />
          </span>
        </div>
        <div className="bg-oxblood px-6 py-10">
          <h2 className={`${LEAD} text-orange`}>{t("Vistareel is where big stories meet careful storytelling.")}</h2>
          <p className={`mt-[33px] ${BODY} text-orange`}>{t("From first pitch to final cut, we make television people remember.")}</p>
        </div>
      </div>
    </section>
  );
}

function Clients() {
  const t = useT();
  const scene = useRef<HTMLDivElement>(null);
  const reel = useRef<HTMLDivElement>(null);
  const ref = useTrack((p) => {
    if (p < 0) {
      if (scene.current) scene.current.style.clipPath = "";
      if (reel.current) reel.current.style.transform = "";
      return;
    }
    const l1 = lerp(100, 0, seg(p, 0, 0.27));
    const l2 = lerp(100, 0, seg(p, 0, 0.3));
    if (scene.current) scene.current.style.clipPath = poly([[l1, 0], [100, 0], [100, 100], [l2, 100]]);
    if (reel.current) reel.current.style.transform = `translateX(${lerp(1338, -1800, seg(p, 0.15, 0.73))}px)`;
  });
  const cells = LOGOS.map((l) => (
    <div key={l} className="flex h-[382px] w-[382px] shrink-0 items-center justify-center font-display text-[44px] uppercase tracking-[-0.02em] text-orange max-lg:h-[160px] max-lg:w-[160px] max-lg:text-[24px]">
      {l}
    </div>
  ));
  return (
    <section ref={ref} className="track" style={{ height: 5850, marginTop: -2475 }}>
      <div ref={scene} className="scene bg-oxblood text-orange max-lg:px-6 max-lg:py-16">
        <h2 className="absolute left-[102px] top-[15px] w-[880px] max-w-[808.5px] font-display text-[193.5px] uppercase leading-[0.85] tracking-[-0.02em] max-lg:static max-lg:w-auto max-lg:text-[72px] md:max-lg:text-[120px]">
          {t("Major")}
          <span className="ml-2 inline-block align-top max-lg:hidden">
            <Badge w={121} h={147} stroke={14} />
          </span>
          <br />
          {t("stories")}
          <br />
          {t("well told.")}
        </h2>
        <h3 className={`absolute left-[1009px] top-[36px] w-[356px] ${LEAD} max-lg:static max-lg:mt-8 max-lg:w-auto md:max-lg:max-w-[560px]`}>{t("We chase the stories that matter and shape them with care, craft and nerve.")}</h3>
        <p className={`absolute left-[1009px] top-[250px] w-[295px] ${BODY} max-lg:static max-lg:mt-6 max-lg:w-auto md:max-lg:max-w-[560px]`}>{t("From script to screen we believe storytelling is a force, not a format. Great stories change rooms, change minds and reach everyone.")}</p>
        <div className="absolute left-[1009px] top-[468px] max-lg:static max-lg:mt-8">
          <Button variant="orange">{t("See our work")}</Button>
        </div>
        <div className="absolute left-[102px] top-[518px] h-[382px] w-[1263px] overflow-hidden max-lg:static max-lg:mt-10 max-lg:h-auto max-lg:w-auto max-lg:overflow-x-auto">
          <div ref={reel} className="flex max-lg:gap-6">
            {cells}
          </div>
        </div>
        <RightRail />
      </div>
    </section>
  );
}

function AboutScene() {
  const t = useT();
  const scene = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  const ref = useTrack((p) => {
    if (!scene.current) return;
    if (p < 0) {
      scene.current.style.clipPath = "";
      if (photo.current) photo.current.style.transform = "";
      return;
    }
    const t0 = lerp(100, 0, seg(p, 0, 0.3));
    const t1 = lerp(100, 0, seg(p, 0, 0.25));
    const k = seg(p, 0, 0.3);
    scene.current.style.clipPath = poly([[0, t0], [lerp(27.7, 10, k), t1], [lerp(92.7, 75, k), t1], [100, t0], [100, 100], [0, 100]]);
    if (photo.current) photo.current.style.transform = `translateY(${-p * 225}px)`;
  });
  return (
    <section ref={ref} className="track" style={{ height: 5490, marginTop: -2250 }}>
      <div ref={scene} className="scene bg-black text-cream max-lg:min-h-[640px] max-lg:px-6 max-lg:py-16">
        <div ref={photo} className="absolute left-0 top-[-90px] h-[1080px] w-full max-lg:top-0 max-lg:h-full">
          <img src="https://picsum.photos/id/247/1600/1200" alt="" loading="lazy" className="block h-full w-full object-cover" />
        </div>
        <div className="absolute left-[485px] top-0 h-full w-px bg-cream/40 max-lg:hidden" />
        <div className="absolute left-0 top-[468px] h-px w-full bg-cream/40 max-lg:hidden" />
        <h2 className={`vertical-h2 absolute left-[96px] top-[120px] h-[669px] ${H} max-lg:static max-lg:h-auto max-lg:[writing-mode:horizontal-tb] max-lg:[transform:none]`}>{t("Desert born")}</h2>
        <h3 className={`absolute left-[485px] top-[305px] w-[590px] ${LEAD} max-lg:static max-lg:mt-8 max-lg:w-auto md:max-lg:max-w-[560px]`}>{t("Rooted in a landscape that outlasts trends, we make stories built to stay.")}</h3>
        <div className="absolute left-[997px] top-[494px] max-lg:hidden">
          <Badge w={127} h={154} stroke={12} />
        </div>
        <p className={`absolute left-[997px] top-[725px] w-[296px] ${BODY} max-lg:static max-lg:mt-6 max-lg:w-auto md:max-lg:max-w-[560px]`}>{t("The desert isn't just where we live, it's how we think. Its contrast, scale and grit shape the way we tell stories: bold, direct and grounded in something real.")}</p>
        <div className="absolute left-[485px] top-[814px] max-lg:static max-lg:mt-8">
          <Button variant="cream">{t("About the studio")}</Button>
        </div>
        <RightRail />
      </div>
    </section>
  );
}

function TeamScene() {
  const t = useT();
  const [hovered, setHovered] = useState<number | null>(null);
  const scene = useRef<HTMLDivElement>(null);
  const ref = useTrack((p) => {
    if (!scene.current) return;
    if (p < 0) {
      scene.current.style.clipPath = "";
      return;
    }
    const k = seg(p, 0, 0.3);
    const u = lerp(50.7, 0, k);
    const v = lerp(50.7, 100, k);
    scene.current.style.clipPath = poly([[0, u], [lerp(45.6, 35, k), u], [100, u], [100, v], [lerp(43, 30, k), v], [0, v]]);
  });
  return (
    <section ref={ref} className="track" style={{ height: 5472, marginTop: -2250 }}>
      <div ref={scene} className="scene bg-oxblood text-cream max-lg:px-6 max-lg:py-16">
        <h2 className={`absolute left-[227px] top-[53px] w-[591px] ${H} text-black max-lg:static max-lg:w-auto`}>{t("Great stories require great teams")}</h2>
        <div className="absolute left-[734px] top-[821px] max-lg:static max-lg:mt-10">
          <Button variant="black">{t("Get to know the team")}</Button>
        </div>
        <RightRail />
      </div>
      <div className="relative z-10 ml-[117px] mt-[1463px] w-[1248px] max-lg:mx-6 max-lg:mt-0 max-lg:w-auto max-lg:pb-16">
        <motion.div className="absolute left-0 top-[-245px] h-[225px] w-[180px] max-lg:hidden" animate={{ opacity: hovered === null ? 0 : 1, y: hovered === null ? 12 : 0 }} transition={{ duration: 0.25 }}>
          <img src="https://picsum.photos/id/91/480/600?grayscale" alt="" loading="lazy" className="block h-full w-full object-cover" />
        </motion.div>
        <ul onMouseLeave={() => setHovered(null)}>
          {MEMBERS.map(([name, role], i) => (
            <li
              key={name}
              onMouseEnter={() => setHovered(i)}
              className={`grid h-[37px] grid-cols-[40px_1fr_1fr] items-center font-sans text-[24px] leading-none tracking-[-0.02em] max-md:text-[18px] ${hovered !== null && hovered !== i ? "opacity-55" : "text-cream"}`}
            >
              <span>{i + 1}</span>
              <span>{name}</span>
              <span className="text-right">{t(role)}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function PressScene() {
  const t = useT();
  const scene = useRef<HTMLDivElement>(null);
  const ref = useTrack((p) => {
    if (!scene.current) return;
    if (p < 0) {
      scene.current.style.clipPath = "";
      return;
    }
    const s0 = lerp(100, 0, seg(p, 0.15, 0.45));
    const s1 = lerp(100, 0, seg(p, 0.12, 0.42));
    const s2 = lerp(100, 0, seg(p, 0.18, 0.48));
    const s3 = lerp(100, 0, seg(p, 0.14, 0.47));
    const s4 = lerp(100, 0, seg(p, 0.2, 0.5));
    scene.current.style.clipPath = poly([[0, s0], [25, s1], [50, s2], [75, s3], [100, s4], [100, 100], [0, 100]]);
  });
  return (
    <section ref={ref} className="track" style={{ height: 4608, marginTop: -2898 }}>
      <div ref={scene} className="scene bg-cream text-black max-lg:px-6 max-lg:py-16">
        <h2 className={`absolute left-[117px] top-[15px] w-[1127px] ${H} max-lg:static max-lg:w-auto`}>
          {t("Big stories.")}
          <span className="block text-right">{t("Big buzz.")}</span>
        </h2>
        <svg viewBox="0 0 331 188" width="248" height="141" fill="none" stroke="#3b758b" strokeWidth="16" className="absolute left-[117px] top-[189px] max-lg:static max-lg:mt-6 max-lg:h-[70px] max-lg:w-[124px]">
          <path d="M12 94c50-70 100-82 153-82s103 12 154 82c-51 70-101 82-154 82S62 164 12 94z" />
          <circle cx="165" cy="94" r="38" fill="#3b758b" stroke="none" />
        </svg>
        <h3 className={`absolute left-[117px] top-[443px] w-[295px] ${LEAD} max-lg:static max-lg:mt-8 max-lg:w-auto md:max-lg:max-w-[560px]`}>{t("The latest from Vistareel")}</h3>
        <p className={`absolute left-[117px] top-[557px] w-[295px] ${BODY} max-lg:static max-lg:mt-4 max-lg:w-auto md:max-lg:max-w-[560px]`}>{t("News, press and behind-the-scenes stories worth talking about.")}</p>
        <div className="absolute left-[555px] right-0 top-[443px] flex gap-9 overflow-x-auto pr-6 [scrollbar-width:none] max-lg:static max-lg:mt-10">
          {STORIES.map(([src, title, date]) => (
            <a key={title} href="#" className="block w-[439px] shrink-0 max-md:w-[300px]">
              <div className="h-[300px] w-[439px] max-md:h-[205px] max-md:w-[300px]">
                <img src={src} alt="" loading="lazy" className="block h-full w-full object-cover" />
              </div>
              <h3 className="mt-5 font-display text-[27px] uppercase leading-[0.85] tracking-[-0.02em]">{t(title)}</h3>
              <p className={`mt-3 ${BODY}`}>{date}</p>
            </a>
          ))}
        </div>
        <div className="absolute left-[117px] top-[814px] max-lg:static max-lg:mt-10">
          <Button variant="teal">{t("Major press")}</Button>
        </div>
        <RightRail />
      </div>
    </section>
  );
}

function ContactScene() {
  const t = useT();
  const scene = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState<number | null>(null);
  const ref = useTrack((p) => {
    if (!scene.current) return;
    if (p < 0) {
      scene.current.style.clipPath = "";
      if (content.current) content.current.style.transform = "";
      return;
    }
    const f = lerp(100, 0, seg(p, 0, 0.58));
    const k = seg(p, 0.58, 1) ** 2;
    if (content.current) content.current.style.transform = `translateY(${-360 * k}px) scale(${1 - 0.15 * k})`;
    scene.current.style.clipPath = poly([[0, f], [100, f], [100, 100], [0, 100]]);
  });
  return (
    <section ref={ref} className="track" style={{ height: 3600, marginTop: -2475 }}>
      <div ref={scene} className="scene">
        <div ref={content} className="flex h-full origin-center flex-col max-lg:h-auto" onMouseLeave={() => setExpanded(null)}>
          {BANDS.map((b, i) => (
            <motion.div
              key={b.line1}
              onMouseEnter={() => setExpanded(i)}
              className={`overflow-hidden ${b.bg} ${b.fg} max-lg:min-h-[200px] max-lg:py-10 md:max-lg:!basis-auto`}
              animate={{ flexBasis: expanded === i ? "773px" : "300px" }}
              transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            >
              <div className="relative h-[300px] max-lg:h-auto max-lg:px-6">
                <h2 className={`absolute left-[102px] top-[60px] ${H} max-lg:static`}>{t(b.line1)}</h2>
                <Arrow size={140} className="absolute right-[102px] top-[82px] max-lg:hidden" />
              </div>
              <div className="pb-[60px] pl-[102px] max-lg:px-6">
                <h3 className={`w-[1058px] ${BIG} max-lg:w-auto max-lg:text-[56px] md:max-lg:text-[88px]`}>{t(b.line2)}</h3>
                <div className="mt-10">
                  <Button variant="black">{t(b.button)}</Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <RightRail />
      </div>
    </section>
  );
}

function Footer() {
  const t = useT();
  const scene = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const ref = useTrack((p) => {
    if (!scene.current) return;
    if (p < 0) {
      scene.current.style.clipPath = "";
      if (content.current) content.current.style.transform = "";
      return;
    }
    const g0 = lerp(100, 0, seg(p, 0.45, 1));
    const g1 = lerp(100, 0, seg(p, 0.4, 0.95));
    const g2 = lerp(100, 0, seg(p, 0.5, 1));
    const g3 = lerp(100, 0, seg(p, 0.45, 1));
    scene.current.style.clipPath = poly([[0, g0], [33, g1], [66, g2], [100, g3], [100, 100], [0, 100]]);
    if (content.current) content.current.style.transform = `translateY(${g0 * 14.4}px)`;
  });
  const col = "mt-3 flex flex-col font-display text-[27px] uppercase leading-[0.85]";
  return (
    <footer ref={ref} className="track" style={{ height: 2025, marginTop: -2025 }}>
      <div ref={scene} className="scene pinstripe-cream bg-black text-[12px] text-cream max-lg:px-6 max-lg:py-16">
        <div ref={content} className="absolute inset-0 max-lg:static">
        <Wordmark className={`absolute left-[102px] top-[55px] text-[180px] max-lg:static max-lg:text-[72px] md:max-lg:text-[120px]`} />
        <div className="absolute left-[899px] top-[36px] w-[505px] max-lg:static max-lg:mt-10 max-lg:w-auto">
          <h3 className="font-sans text-[16.5px] font-normal">{t("Address")}</h3>
          <p className="mt-3 font-display text-[27px] uppercase leading-[0.85] tracking-[-0.02em]">410 West Canyon Road, Suite 200, Moab, UT 84532</p>
          <div className="mt-[70px] grid grid-cols-[215px_1fr] max-lg:mt-10 max-lg:grid-cols-2">
            <div>
              <h3 className="font-sans text-[16.5px] font-normal">{t("Explore")}</h3>
              <div className={col}>
                {NAV.map((l) => (
                  <a key={l} href="#">
                    {t(l)}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-sans text-[16.5px] font-normal">{t("Follow us")}</h3>
              <div className={col}>
                {SOCIAL.map((s) => (
                  <a key={s} href="#">
                    {t(s)}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="absolute left-[720px] top-[793px] max-lg:static max-lg:mt-10">
          <h3 className="font-sans text-[16.5px] font-normal">{t("Say hello")}</h3>
          <a href="#" className="font-display text-[54px] uppercase leading-[0.85] tracking-[-0.02em] max-md:text-[32px] md:max-lg:mt-3 md:max-lg:inline-block">
            hello@vistareel.example
          </a>
        </div>
        <div className="absolute bottom-[18px] left-[102px] flex gap-[75px] font-sans text-[10.5px] font-medium max-lg:static max-lg:mt-10 max-lg:gap-8">
          <span>{t("Copyright © Vistareel 2026")}</span>
          <a href="#">{t("Privacy")}</a>
        </div>
        </div>
        <RightRail />
      </div>
    </footer>
  );
}

// ---------- app ----------

function Page() {
  useScrollEngine();
  return (
    <main className="relative bg-oxblood font-sans text-cream">
      <Nav />
      <Hero />
      <Clients />
      <AboutScene />
      <TeamScene />
      <PressScene />
      <ContactScene />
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
