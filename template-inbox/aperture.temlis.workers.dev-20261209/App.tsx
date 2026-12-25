/* index.css
@import url("https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@500;600&family=Playfair+Display:wght@500&family=ZCOOL+QingKe+HuangYou&family=Noto+Sans+SC:wght@500;600&display=swap");
@import "tailwindcss";

@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Anton", "ZCOOL QingKe HuangYou", Impact, sans-serif;
  --font-serif: "Playfair Display", Georgia, serif;
  --color-ink: #131313;
  --color-cream: #fceece;
  --color-paper: #f0efed;
  --color-muted: #676767;
  --color-fog: #d5d5d5;
  --color-rule: #d9d9d9;
}

html { background: #000; color: #fceece; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html.lenis, html.lenis body { height: auto; }
.lenis.lenis-smooth { scroll-behavior: auto !important; }
:root { --vw: min(1vw, 14.4px); --pad: max(16px, calc(var(--vw) * 3.6)); }
.px-pad { padding-left: max(var(--pad), calc((100% - 1336px) / 2)); padding-right: max(var(--pad), calc((100% - 1336px) / 2)); }

.t-small { font-family: Inter, "Noto Sans SC", sans-serif; font-size: 14px; line-height: 1.43; font-weight: 600; letter-spacing: -0.04em; text-transform: uppercase; }
.t-display { font-family: Anton, "ZCOOL QingKe HuangYou", Impact, sans-serif; font-weight: 400; line-height: 1; letter-spacing: -0.02em; text-transform: uppercase; }
html[lang="zh-CN"] [class*="tracking-"], html[lang="zh-CN"] .t-small, html[lang="zh-CN"] .t-display { letter-spacing: 0; }
html[lang="zh-CN"] .t-display { line-height: 1.12; }
html[lang="zh-CN"] .wordmark { letter-spacing: -0.02em; line-height: 1; }

.ulink { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 3px; transition: opacity .2s ease; }
.ulink:hover { opacity: .6; }
.btn-cream { display: inline-flex; height: 44px; align-items: center; justify-content: center; padding: 0 24px; background: #fceece; color: #131313; transition: background-color .2s ease; }
.btn-cream:hover { background: #ffffff; }
.lang-btn { padding: 2px 6px; opacity: .55; transition: opacity .2s ease; }
.lang-btn[aria-pressed="true"] { opacity: 1; text-decoration: underline; text-underline-offset: 3px; }

.ch { display: inline-block; white-space: pre; transform-origin: 0% 100%; }
.clip-row { clip-path: inset(-0.3em -100vw 0 -100vw); }
.mask { clip-path: inset(-0.3em -100vw 0 -100vw); }

.glass { background: rgba(0,0,0,.12); backdrop-filter: blur(15px); -webkit-backdrop-filter: blur(15px); }
.field { width: 100%; background: transparent; border: 0; border-bottom: 1px solid #d9d9d9; padding: 17px 0 6px; font: 500 14px/1.43 Inter, "Noto Sans SC", sans-serif; letter-spacing: -0.04em; color: #fff; outline: none; border-radius: 0; }
.field::placeholder { color: rgba(255,255,255,.5); text-transform: uppercase; }
.field:focus { border-bottom-color: #fceece; }
*/

import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { motion, useReducedMotion } from "motion/react";
import Lenis from "lenis";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Halftone · Portrait Atelier": "Halftone · 人像工作室",
  About: "关于",
  Services: "服务",
  Works: "作品",
  Contact: "联系",
  Notes: "评价",
  "Halftone home": "Halftone 首页",
  Language: "语言",
  Main: "主导航",
  Footer: "页脚导航",
  Portrait: "人像",
  Atelier: "工作室",
  Method: "方法",
  Framed: "追光人",
  by: "定格",
  Lightcatchers: "每一个你",
  "Slow Process": "慢慢来",
  "Honest Frames": "真实的画面",
  "Halftone is a two-room portrait atelier built around window light, quiet direction and patient edits for people who want to look like themselves.":
    "Halftone 是一间只有两个房间的人像工作室，靠窗光、轻声引导和耐心修图，为想拍出自己本来样子的人拍照。",
  "Every sitting is planned around you, from wardrobe and posture to pace, so the lens stops feeling like a stranger in the room.":
    "从服装、姿态到节奏，每次拍摄都围着你来安排，让镜头不再像屋里的陌生人。",
  "Portrait of a man with a moustache in low warm light": "暖色暗光下留着小胡子的男人肖像",
  "Young man with crossed arms against a grey wall": "灰墙前双臂交叉的年轻男人",
  "View Works": "看作品",
  "Our Services": "我们的服务",
  We: "我们",
  Frame: "拍下",
  Portraits: "人像",
  "That Feel": "让你觉得",
  Like: "这就是",
  "Yourself.": "自己。",
  Every: "每一帧",
  "Frame (services)": "都很",
  Matters: "要紧",
  "We plan each sitting around you: wardrobe, light, posture and pace, so the camera stops feeling like a stranger and the frame starts to feel like home.":
    "每次拍摄都围着你安排：服装、光线、姿态和节奏都提前想好，让相机不再陌生，让画面像在家里一样自在。",
  "Guided Posing": "姿态引导",
  "Small cues that keep you relaxed from the first frame to the last.": "一句句小提示，让你从第一张到最后一张都放松。",
  "Shaped Light": "塑形光线",
  "Soft directional light built for faces, never flat and never harsh.": "为脸打造的柔和方向光，不平，也不硬。",
  "Honest Retouch": "真实修图",
  "Gentle edits that keep skin, lines and character intact.": "下手很轻，皮肤纹理、细纹和个性都留着。",
  "Quiet Hours": "安静时刻",
  "Salt & Silver": "盐与银",
  "Low Light": "低光",
  "The Long Look": "长久凝视",
  "North Window": "北窗",
  "Half Shadow": "半影",
  Recent: "近期",
  Frames: "作品",
  "Since 2017": "始于 2017",
  "Client Notes": "客户评价",
  "“They turned a nervous afternoon into an easy one. The photos look like us on our best day, not like strangers in good lighting.”":
    "“紧张的一个下午，被他们变得轻松自在。照片里是状态最好的我们，而不是打了好光的陌生人。”",
  True: "真心",
  Words: "话",
  "Step Into": "走进",
  "The Light": "光里",
  "Open Dates": "可约档期",
  "This Season?": "就在这一季？",
  "Email*": "邮箱*",
  "Message*": "留言*",
  "you@example.com": "you@example.com",
  "Tell us about your sitting": "说说你想拍什么",
  "Send Inquiry": "发送咨询",
  "Please add your email and a short message.": "请填写邮箱和简短留言。",
  "Thank you. We will reply within two days.": "谢谢，我们会在两天内回复。",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useLang = () => useContext(LangContext);
function useT(): T {
  const { lang } = useLang();
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
}

const px = (n: number) => `${n}px`;
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const easeOut = (x: number) => 1 - (1 - x) * (1 - x);
const easeOutCubic = (p: number) => 1 - Math.pow(1 - p, 3);
const EASE_STRETCH = [0.22, 1, 0.36, 1] as const;
const EASE_MASK = [0.625, 0.05, 0, 1] as const;
const EASE_OUT3 = [0.215, 0.61, 0.355, 1] as const;

const PEXELS = (id: number, w: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
const HERO_VIDEO = "https://videos.pexels.com/video-files/8328452/8328452-hd_1920_1080_25fps.mp4";
const HERO_POSTER = "https://images.pexels.com/videos/8328452/pexels-photo-8328452.jpeg?auto=compress&w=1600";
const WORKS = [
  { name: "Quiet Hours", photo: PEXELS(37105847, 1920) },
  { name: "Salt & Silver", photo: PEXELS(16762656, 1920) },
  { name: "Low Light", photo: PEXELS(16577924, 1920) },
  { name: "The Long Look", photo: PEXELS(12865900, 1920) },
  { name: "North Window", photo: PEXELS(39849785, 1920) },
  { name: "Half Shadow", photo: PEXELS(33681512, 1920) },
];
const REST = 2;
const SERVICES = [
  { name: "Guided Posing", num: "01", copy: "Small cues that keep you relaxed from the first frame to the last." },
  { name: "Shaped Light", num: "02", copy: "Soft directional light built for faces, never flat and never harsh." },
  { name: "Honest Retouch", num: "03", copy: "Gentle edits that keep skin, lines and character intact." },
];
const NAV = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Works", href: "#works" },
  { label: "Contact", href: "#contact" },
];
const FOOTER = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Works", href: "#works" },
  { label: "Notes", href: "#notes" },
  { label: "Contact", href: "#contact" },
];

function useMedia(query: string) {
  const [match, setMatch] = useState(() => typeof window !== "undefined" && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return match;
}

/** Scales font-size so the measured line fills the element's content width (capped at base × max). */
function useFit(ref: RefObject<HTMLElement | null>, selector: string, max: number, deps: unknown[]) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      el.style.fontSize = "";
      const base = parseFloat(getComputedStyle(el).fontSize);
      const line = el.querySelector(selector);
      const cs = getComputedStyle(el);
      const avail = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const w = line?.getBoundingClientRect().width ?? 0;
      if (w) el.style.fontSize = px(Math.min(base * max, (base * avail) / w));
    };
    fit();
    document.fonts.ready.then(fit);
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** Splits a word into letters. `hero` letters also get an inner span the scroll choreography transforms. */
function Letters({ text, from = "start", mode }: { text: string; from?: "start" | "end"; mode: "hero" | "stretch" | "slide" | "fly" }) {
  const chars = [...text];
  const n = chars.length;
  const reduce = useReducedMotion();
  return (
    <>
      {chars.map((c, i) => {
        const order = from === "start" ? i : n - 1 - i;
        if (mode === "hero")
          return (
            <motion.span
              key={i + c}
              className="ch"
              initial={reduce ? false : { y: "30%", scaleY: 0.2 }}
              animate={{ y: 0, scaleY: 1 }}
              transition={{ duration: 1, ease: EASE_STRETCH, delay: 0.15 + order * 0.05 }}
            >
              <span className="ch hero-ch">{c}</span>
            </motion.span>
          );
        if (mode === "stretch")
          return (
            <motion.span key={i + c} className="ch" variants={{ hidden: { y: "30%", scaleY: 0.2 }, show: { y: 0, scaleY: 1, transition: { duration: 1, ease: EASE_STRETCH, delay: i * 0.05 } } }}>
              {c}
            </motion.span>
          );
        if (mode === "slide")
          return (
            <motion.span key={i + c} className="ch" variants={{ hidden: { x: "100vw" }, show: { x: 0, transition: { duration: 1, ease: [0.165, 0.84, 0.44, 1], delay: 0.15 + (i * 0.2) / Math.max(1, n - 1) } } }}>
              {c}
            </motion.span>
          );
        const mid = (n - 1) / 2;
        return (
          <motion.span
            key={i + c}
            className="ch"
            style={{ transformOrigin: "50% 50%" }}
            variants={{
              hidden: { opacity: 0, scale: 10, x: `${(i - mid) * 50}%`, filter: "blur(10px)" },
              show: { opacity: 1, scale: 1, x: 0, filter: "blur(0px)", transition: { duration: 0.5, ease: [0.77, 0, 0.175, 1], delay: (i * 0.7) / Math.max(1, n - 1) } },
            }}
          >
            {c}
          </motion.span>
        );
      })}
    </>
  );
}

const inView = { initial: "hidden", whileInView: "show", viewport: { once: true, margin: "0px 0px -10% 0px" } } as const;
const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_OUT3, delay } },
});
const maskUp = (delay = 0) => ({ hidden: { y: "110%" }, show: { y: 0, transition: { duration: 0.8, ease: EASE_MASK, delay } } });

function Nav() {
  const t = useT();
  const { lang, setLang } = useLang();
  const fade = (i: number) => ({ initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.8, ease: EASE_OUT3, delay: 0.8 + i * 0.05 } });
  return (
    <header className="absolute inset-x-0 top-0 z-50 text-white">
      <nav className="px-pad relative flex flex-wrap items-center justify-between py-3 md:h-14 md:py-0" aria-label={t("Main")}>
        {NAV.slice(0, 2).map((l, i) => (
          <motion.a key={l.label} {...fade(i)} href={l.href} className="ulink t-small order-2 py-3 md:order-none">
            {t(l.label)}
          </motion.a>
        ))}
        <motion.a {...fade(2)} href="#top" aria-label={t("Halftone home")} className="order-1 flex w-full items-center justify-center gap-2 py-2 md:absolute md:left-1/2 md:w-auto md:-translate-x-1/2">
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
            <path d="M6 0 12 6 6 12 0 6Z" fill="currentColor" />
          </svg>
          <span className="font-serif text-[26.67px] font-medium leading-[1.2] tracking-[-0.05em]">Halftone</span>
        </motion.a>
        <motion.a {...fade(3)} href="#works" className="ulink t-small order-2 py-3 md:order-none">
          {t("Works")}
        </motion.a>
        <motion.div {...fade(4)} className="order-2 flex items-center gap-4 md:order-none">
          <a href="#contact" className="ulink t-small py-3">
            {t("Contact")}
          </a>
          <div role="group" aria-label={t("Language")} className="t-small flex items-center max-md:absolute max-md:right-[var(--pad)] max-md:top-[18px]">
            <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")} className="lang-btn">
              EN
            </button>
            <span className="opacity-40">/</span>
            <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")} className="lang-btn">
              中文
            </button>
          </div>
        </motion.div>
      </nav>
    </header>
  );
}

function Iris() {
  const reduce = useReducedMotion();
  const [done, setDone] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setDone(true), 1900);
    return () => clearTimeout(id);
  }, []);
  if (reduce || done) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[80] overflow-hidden">
      <motion.i
        className="absolute left-1/2 top-1/2 block"
        style={{ boxShadow: "0 0 0 200vmax #000", x: "-50%", y: "-50%" }}
        initial={{ width: 0, height: 0, rotate: 45 }}
        animate={{ width: "100vh", height: "100vw", rotate: 90 }}
        transition={{ duration: 1.8, ease: EASE_OUT3 }}
      />
    </div>
  );
}

function Intro({ pinned }: { pinned: boolean }) {
  const t = useT();
  const { lang } = useLang();
  const reduce = useReducedMotion();
  const introRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLVideoElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const labelsRef = useRef<HTMLDivElement>(null);
  const row1Ref = useRef<HTMLSpanElement>(null);
  const aboutLRef = useRef<HTMLDivElement>(null);
  const aboutRRef = useRef<HTMLDivElement>(null);
  const statementRef = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);
  const onRef = useRef(false);

  useFit(titleRef, ".hero-row:last-child > span", 1.1, [lang]);

  useEffect(() => {
    const hero = heroRef.current, media = mediaRef.current, intro = introRef.current, statement = statementRef.current;
    if (!hero || !media || !intro || !statement) return;
    const reset = () => {
      hero.style.clipPath = "";
      media.style.transform = "";
      hero.querySelectorAll<HTMLElement>(".hero-ch, .hero-labels > span, .hero-row:first-child > span").forEach((e) => {
        e.style.transform = "";
        e.style.opacity = "";
      });
      [aboutLRef.current, aboutRRef.current].forEach((e) => e && (e.style.cssText = ""));
      statement.style.removeProperty("--wipe");
    };
    if (!pinned) {
      reset();
      return;
    }
    let raf = 0;
    const frame = () => {
      const W = window.innerWidth, H = window.innerHeight, L = Math.min(W, 1440), D = L * 0.098;
      const span = intro.offsetHeight - H;
      const tt = clamp(-intro.getBoundingClientRect().top / span) * 3.5;
      const shape = easeOut(clamp(tt / 0.8)), size = clamp(tt / 2);
      const e = Math.min(W, H), r = (e / 2) * Math.pow(D / e, size), cx = W / 2, cy = H / 2;
      const from = [[-1, -1], [W + 1, -1], [W + 1, H + 1], [-1, H + 1]];
      const to = [[cx, cy - r], [cx + r, cy], [cx, cy + r], [cx - r, cy]];
      hero.style.clipPath = `polygon(${from.map(([x, y], i) => `${x + (to[i][0] - x) * shape}px ${y + (to[i][1] - y) * shape}px`).join(",")})`;
      media.style.transform = `scale(${Math.pow(Math.max((1.58 * D) / W, (1.02 * D) / H), size)})`;

      const s = clamp(tt / 0.8) * L * 0.0694;
      const labels = labelsRef.current ? [...labelsRef.current.children] as HTMLElement[] : [];
      const words = row1Ref.current ? [...row1Ref.current.children] as HTMLElement[] : [];
      [labels[0], words[0]].forEach((el) => el && (el.style.transform = `translateX(${-s}px)`));
      [labels[1], words[1]].forEach((el) => el && (el.style.transform = `translateX(${s}px)`));
      labels.forEach((l) => (l.style.opacity = String(1 - clamp(tt / 0.44))));

      hero.querySelectorAll<HTMLElement>(".hero-row").forEach((row) => {
        const chars = [...row.querySelectorAll<HTMLElement>(".hero-ch")];
        const n = chars.length;
        chars.forEach((c, j) => {
          const edge = Math.min(j, n - 1 - j) / Math.max(1, (n - 1) / 2);
          const p = clamp((tt - edge * 0.13) / 0.2);
          c.style.transform = p > 0 ? `translateY(${p * 30}%) scaleY(${1 - p})` : "";
        });
      });

      const conv = (1 - size) * L * 0.0694, aboutIn = String(clamp((tt - 0.28) / 0.5));
      if (aboutLRef.current) Object.assign(aboutLRef.current.style, { opacity: aboutIn, transform: `translateX(${-conv}px)` });
      if (aboutRRef.current) Object.assign(aboutRRef.current.style, { opacity: aboutIn, transform: `translateX(${conv}px)` });

      statement.style.setProperty("--wipe", String(1 - clamp((tt - 2.1) / 0.8)));
      const isOn = tt >= 2.7;
      if (isOn !== onRef.current) {
        onRef.current = isOn;
        setOn(isOn);
      }
      const after = clamp((window.scrollY - (intro.offsetTop + span)) / H);
      statement.style.setProperty("--dim", String(after * 0.6));
      statement.style.setProperty("--shift", `${after * 25}%`);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      reset();
    };
  }, [pinned, lang]);

  const layer = pinned ? "absolute inset-0" : "relative";
  const rise = (delay: number) => ({
    initial: false,
    animate: pinned ? (on ? { opacity: 1, y: "0%" } : { opacity: 0, y: "100%" }) : { opacity: 1, y: "0%" },
    transition: { duration: 0.6, ease: [0.645, 0.045, 0.355, 1] as const, delay },
  });
  const cta = {
    initial: false,
    animate: { opacity: pinned && !on ? 0 : 1 },
    transition: { duration: 0.5, ease: [0.455, 0.03, 0.515, 0.955] as const, delay: 0.1 },
  };
  const halfL = pinned ? { clipPath: "inset(0 0 calc(var(--wipe, 1) * 100%) 0)" } : undefined;
  const halfR = pinned ? { clipPath: "inset(calc(var(--wipe, 1) * 100%) 0 0 0)" } : undefined;
  const photoShift = { transform: "translateY(var(--shift, 0%))" };

  return (
    <div id="intro" ref={introRef} className={pinned ? "relative h-[450vh]" : "relative"}>
      <div className={pinned ? "sticky top-0 h-screen overflow-hidden" : ""}>
        <section ref={heroRef} className={`${layer} ${pinned ? "z-20" : ""} h-[100svh] overflow-hidden md:h-screen`} aria-labelledby="hero-title">
          <div className="absolute inset-x-0 top-0 h-[62%] overflow-hidden md:h-full">
            <motion.video
              ref={mediaRef}
              className="h-full w-full object-cover"
              src={HERO_VIDEO}
              poster={HERO_POSTER}
              autoPlay
              muted
              loop
              playsInline
              initial={reduce ? false : { filter: "brightness(2.1) contrast(.45) saturate(.35)", scale: 1.3 }}
              animate={{ filter: "brightness(1) contrast(1) saturate(1)", scale: 1 }}
              transition={{ duration: 1.6, ease: [0.455, 0.03, 0.515, 0.955] }}
            />
          </div>
          <div className="px-pad absolute inset-x-0 bottom-0 pb-10">
            <motion.div
              ref={labelsRef}
              className="hero-labels t-small flex justify-between text-cream"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, ease: EASE_OUT3, delay: 0.95 }}
            >
              <span>{t("Portrait")}</span>
              <span>{t("Atelier")}</span>
            </motion.div>
            <h1 id="hero-title" ref={titleRef} className="t-display text-[length:calc(var(--vw)*15.67)] tracking-[-0.02em] text-cream md:text-[length:calc(var(--vw)*15.83)]">
              <span ref={row1Ref} className="hero-row clip-row flex justify-between">
                <span key={`a${lang}`}><Letters text={t("Framed")} mode="hero" /></span>
                <span key={`b${lang}`}><Letters text={t("by")} mode="hero" /></span>
              </span>
              <span className="hero-row clip-row flex justify-between">
                <span key={`c${lang}`}><Letters text={t("Lightcatchers")} from="end" mode="hero" /></span>
              </span>
            </h1>
          </div>
        </section>

        <section
          id="about"
          className={`${layer} ${pinned ? "z-10 flex" : "flex"} flex-col justify-center gap-10 bg-black px-pad py-24 md:flex-row md:items-center md:justify-between md:py-0`}
          aria-label={t("About")}
        >
          <div ref={aboutLRef} className="max-w-[calc(var(--vw)*29.8)] max-md:max-w-none" style={pinned ? { opacity: 0 } : undefined}>
            <p className="t-small mb-3 flex justify-between"><span>{t("About")}</span><span>{t("Atelier")}</span></p>
            <h2 className="t-display text-[44px] md:text-[length:calc(var(--vw)*6.67)]">{t("Slow Process")}</h2>
            <p className="t-small mt-6">{t("Halftone is a two-room portrait atelier built around window light, quiet direction and patient edits for people who want to look like themselves.")}</p>
          </div>
          <div className="mx-auto aspect-square w-[calc(var(--vw)*40)] rotate-45 overflow-hidden md:hidden">
            <img src={PEXELS(7408085, 800)} alt="" className="h-full w-full -rotate-45 scale-150 object-cover" />
          </div>
          <div ref={aboutRRef} className="max-w-[calc(var(--vw)*29.8)] max-md:max-w-none" style={pinned ? { opacity: 0 } : undefined}>
            <p className="t-small mb-3 flex justify-between"><span>{t("Method")}</span><span>{t("Atelier")}</span></p>
            <h2 className="t-display text-[44px] md:text-[length:calc(var(--vw)*6.67)]">{t("Honest Frames")}</h2>
            <p className="t-small mt-6">{t("Every sitting is planned around you, from wardrobe and posture to pace, so the lens stops feeling like a stranger in the room.")}</p>
          </div>
        </section>

        <section ref={statementRef} className={`${layer} ${pinned ? "z-30" : ""} grid md:grid-cols-2`} aria-labelledby="statement-title">
          <div className="relative h-[85svh] overflow-hidden bg-rule md:h-auto" style={halfL}>
            <img src={PEXELS(30743729, 1400)} alt={t("Portrait of a man with a moustache in low warm light")} className="absolute inset-0 h-full w-full object-cover" style={photoShift} />
            <div className="absolute inset-0 bg-black" style={{ opacity: "var(--dim, 0)" }} />
            <motion.div {...cta} className="absolute inset-x-0 bottom-12 flex justify-center">
              <a href="#works" className="btn-cream t-small">{t("View Works")}</a>
            </motion.div>
          </div>
          <div className="relative h-[85svh] overflow-hidden bg-rule md:h-auto" style={halfR}>
            <img src={PEXELS(32321525, 1400)} alt={t("Young man with crossed arms against a grey wall")} className="absolute inset-0 h-full w-full object-cover" style={photoShift} />
            <div className="absolute inset-0 bg-black" style={{ opacity: "var(--dim, 0)" }} />
            <motion.div {...cta} className="absolute inset-x-0 bottom-12 flex justify-center">
              <a href="#services" className="btn-cream t-small">{t("Our Services")}</a>
            </motion.div>
          </div>
          <h2 id="statement-title" className="px-pad t-display pointer-events-none absolute inset-x-0 top-[134px] text-[length:calc(var(--vw)*9)] text-cream max-md:top-10 md:text-[length:calc(var(--vw)*6.67)]">
            <span className="clip-row flex items-start justify-between">
              <motion.span {...rise(0)}>{t("We")}</motion.span>
              <motion.span {...rise(0)} className="flex items-start gap-3">
                {t("Frame")}
                <span className="t-small mt-1">Halftone</span>
              </motion.span>
              <motion.span {...rise(0)}>{t("Portraits")}</motion.span>
            </span>
            <span className="clip-row flex items-start justify-between">
              <motion.span {...rise(0.05)}>{t("That Feel")}</motion.span>
              <motion.span {...rise(0.05)}>{t("Like")}</motion.span>
              <motion.span {...rise(0.05)}>{t("Yourself.")}</motion.span>
            </span>
          </h2>
        </section>
      </div>
    </div>
  );
}

function Services() {
  const t = useT();
  const { lang } = useLang();
  return (
    <section id="services" className="bg-paper py-[52px] text-black" aria-labelledby="services-title">
      <div className="px-pad">
        <motion.h2 key={lang} id="services-title" className="t-display flex justify-between text-[44px] md:text-[length:calc(var(--vw)*8.33)]" {...inView} viewport={{ once: true, margin: "0px 0px -10% 0px" }}>
          <span><Letters text={t("Every")} mode="stretch" /></span>
          <span><Letters text={lang === "zh" ? ZH["Frame (services)"] : "Frame"} mode="stretch" /></span>
          <span><Letters text={t("Matters")} mode="stretch" /></span>
        </motion.h2>
        <motion.p className="t-small mt-10 text-muted md:ml-auto md:w-[calc(var(--vw)*29.8)]" {...inView} variants={fadeUp(0.2)}>
          {t("We plan each sitting around you: wardrobe, light, posture and pace, so the camera stops feeling like a stranger and the frame starts to feel like home.")}
        </motion.p>
        <motion.ul className="mt-16 grid gap-10 md:mt-44 md:w-[calc(var(--vw)*53.4)] md:grid-cols-3" {...inView}>
          {SERVICES.map((s, i) => (
            <motion.li key={s.name} variants={fadeUp(i * 0.08)}>
              <div className="flex items-start justify-between gap-3">
                <h3 className="t-display text-[24px] md:text-[28px]">{t(s.name)}</h3>
                <span className="t-small text-muted">{s.num}</span>
              </div>
              <p className="t-small mt-2 text-muted">{t(s.copy)}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

function Works() {
  const t = useT();
  const { lang } = useLang();
  const reduce = useReducedMotion();
  const fine = useMedia("(hover: hover) and (pointer: fine)");
  const sectionRef = useRef<HTMLElement>(null);
  const markRef = useRef<HTMLSpanElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const photoRefs = useRef<(HTMLImageElement | null)[]>([]);
  const shownRef = useRef(REST);
  const zRef = useRef(10);
  const [active, setActive] = useState(REST);
  const [hovering, setHovering] = useState(false);
  const [entered, setEntered] = useState(false);
  const [markTop, setMarkTop] = useState(0);
  const [markLeft, setMarkLeft] = useState(0);

  useLayoutEffect(() => {
    const place = () => {
      const li = itemRefs.current[active];
      const link = li?.querySelector("a");
      if (!li || !link) return;
      setMarkTop(li.offsetTop + li.offsetHeight / 2 - 12);
      setMarkLeft(link.offsetLeft - 44);
    };
    place();
    document.fonts.ready.then(place);
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active, lang]);

  useEffect(() => {
    const i = active;
    if (i === shownRef.current) return;
    shownRef.current = i;
    const img = photoRefs.current[i], section = sectionRef.current, mark = markRef.current;
    if (!img || !section || !mark) return;
    img.style.zIndex = String(++zRef.current);
    img.style.opacity = "1";
    const hideOthers = () => photoRefs.current.forEach((p, j) => p && j !== i && (p.style.opacity = "0"));
    if (reduce) return hideOthers();
    const R = section.getBoundingClientRect(), M = mark.getBoundingClientRect();
    const x = M.left + M.width / 2 - R.left, y = M.top + M.height / 2 - R.top;
    const full = Math.max(x + y, R.width - x + y, x + R.height - y, R.width - x + R.height - y) + 2;
    img.animate([{ scale: "1.06" }, { scale: "1" }], { duration: 900, easing: "cubic-bezier(.215,.61,.355,1)" });
    const t0 = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / 600), rr = easeOutCubic(p) * full;
      img.style.clipPath = `polygon(${x}px ${y - rr}px, ${x + rr}px ${y}px, ${x}px ${y + rr}px, ${x - rr}px ${y}px)`;
      if (p < 1) raf = requestAnimationFrame(step);
      else {
        img.style.clipPath = "";
        if (shownRef.current === i) hideOthers();
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active, reduce]);

  return (
    <motion.section
      id="works"
      ref={sectionRef}
      className="relative h-screen min-h-[640px] overflow-hidden bg-black py-[52px] text-cream"
      aria-labelledby="works-title"
      onViewportEnter={() => setEntered(true)}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
    >
      <motion.div
        className="absolute inset-0"
        style={{ transformOrigin: "50% 0%" }}
        initial={false}
        animate={
          entered && !reduce
            ? { filter: ["brightness(0.12)", "brightness(1.3)", "brightness(1)"], y: [-40, -38, 0], scale: [1.1, 1.095, 1] }
            : { filter: "brightness(1)", y: 0, scale: 1 }
        }
        transition={{ duration: 1.2, times: [0, 0.04, 1], ease: [0.77, 0, 0.175, 1] }}
      >
        {WORKS.map((w, i) => (
          <img
            key={w.name}
            ref={(el) => {
              photoRefs.current[i] = el;
            }}
            src={w.photo}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            style={{ opacity: i === REST ? 1 : 0 }}
          />
        ))}
        <div className="absolute inset-0 bg-black/35 transition-opacity duration-[400ms] ease-[cubic-bezier(.25,.46,.45,.94)]" style={{ opacity: hovering ? 1 : 0 }} />
      </motion.div>

      <div className="px-pad relative flex justify-end">
        <div
          className="relative"
          onPointerLeave={() => {
            setHovering(false);
            setActive(REST);
          }}
        >
          <motion.span
            ref={markRef}
            aria-hidden="true"
            className="absolute block h-6 w-6 bg-cream transition-[top,left] duration-[350ms] ease-[cubic-bezier(.215,.61,.355,1)]"
            style={{ top: markTop, left: markLeft }}
            initial={{ scale: reduce ? 1 : 0 }}
            animate={{ scale: entered || reduce ? (hovering ? 1.5 : 1) : 0 }}
            transition={{ duration: 0.4, ease: EASE_OUT3, delay: entered && !hovering ? 1.1 : 0 }}
          />
          <ul className="t-display text-right text-[40px] md:text-[length:calc(var(--vw)*5)]">
            {WORKS.map((w, i) => {
              const isActive = i === active;
              const rolled = isActive && hovering;
              return (
                <li
                  key={w.name}
                  ref={(el) => {
                    itemRefs.current[i] = el;
                  }}
                  className="transition-opacity duration-[400ms] ease-[cubic-bezier(.165,.84,.44,1)]"
                  style={{ opacity: isActive ? 1 : hovering ? 0.3 : 0.5 }}
                  onPointerEnter={() => {
                    if (!fine) return;
                    setHovering(true);
                    setActive(i);
                  }}
                >
                  <a
                    href="#works"
                    className="inline-grid overflow-hidden"
                    onClick={(e) => {
                      e.preventDefault();
                      setActive(i);
                    }}
                  >
                    <span className="[grid-area:1/1] transition-transform duration-500 ease-[cubic-bezier(.19,1,.22,1)]" style={{ transform: rolled ? "translateY(-100%)" : "none" }}>
                      {t(w.name)}
                    </span>
                    <span aria-hidden="true" className="[grid-area:1/1] transition-transform duration-500 ease-[cubic-bezier(.19,1,.22,1)]" style={{ transform: rolled ? "none" : "translateY(100%)" }}>
                      {t(w.name)}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <motion.h2
        key={lang}
        id="works-title"
        className="px-pad t-display absolute inset-x-0 bottom-[52px] overflow-hidden text-justify text-[length:calc(var(--vw)*18)] [text-align-last:justify] md:text-[length:calc(var(--vw)*13.9)]"
        {...inView}
      >
        <span className="inline-flex items-start gap-4">
          <span><Letters text={t("Recent")} mode="slide" /></span>
          <span className="t-small mt-2">{t("Since 2017")}</span>
        </span>{" "}
        <span className="inline-flex items-start gap-4">
          <span><Letters text={t("Frames")} mode="slide" /></span>
          <span className="t-small mt-2">(120+)</span>
        </span>
      </motion.h2>
    </motion.section>
  );
}

function Notes() {
  const t = useT();
  const reduce = useReducedMotion();
  const desktop = useMedia("(min-width: 768px)");
  const bandRef = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);
  useEffect(() => {
    if (!desktop || reduce) return;
    let raf = 0;
    const frame = () => {
      const band = bandRef.current;
      if (band) {
        const r = band.getBoundingClientRect(), H = window.innerHeight;
        const start = H * 0.95, end = H * 0.65 - r.height / 2;
        setW(clamp((start - r.top) / (start - end)));
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [desktop, reduce]);
  const photoStyle = desktop && !reduce ? { width: `calc(var(--vw) * ${w * 24.7})`, opacity: w } : { width: "calc(var(--vw) * 24.7)" };
  return (
    <section id="notes" className="overflow-hidden bg-paper py-[52px] text-black" aria-labelledby="notes-title">
      <div className="px-pad">
        <motion.div className="gap-x-6 gap-y-6 md:grid md:grid-cols-12" {...inView}>
          <h2 id="notes-title" className="t-small md:col-span-4">{t("Client Notes")}</h2>
          <figure className="mt-6 md:col-span-5 md:col-start-5 md:mt-0">
            <blockquote className="t-display mask text-[32px] md:w-[calc(var(--vw)*40.7)] md:text-[length:calc(var(--vw)*3.33)]">
              <motion.span className="block" variants={maskUp()}>
                {t("“They turned a nervous afternoon into an easy one. The photos look like us on our best day, not like strangers in good lighting.”")}
              </motion.span>
            </blockquote>
            <figcaption className="t-small mask mt-8 text-muted">
              <motion.span className="block" variants={maskUp(0.08)}>Mara Ellison</motion.span>
            </figcaption>
          </figure>
        </motion.div>
        <div ref={bandRef} aria-hidden="true" className="t-display mt-[100px] flex items-center justify-center text-[length:calc(var(--vw)*16.3)] text-fog">
          <span>{t("True")}</span>
          <img src={PEXELS(7408085, 900)} alt="" className="h-[1em] object-cover" style={photoStyle} />
          <span>{t("Words")}</span>
        </div>
      </div>
    </section>
  );
}

function ContactForm() {
  const t = useT();
  const [status, setStatus] = useState("");
  return (
    <motion.form
      noValidate
      className="glass mt-[70px] flex w-full max-w-[340px] flex-col gap-4 p-6"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const inputs = [...form.querySelectorAll("input")];
        const bad = inputs.filter((i) => !i.value.trim() || !i.checkValidity());
        inputs.forEach((i) => i.toggleAttribute("aria-invalid", bad.includes(i)));
        if (bad.length) {
          setStatus("Please add your email and a short message.");
          bad[0].focus();
          return;
        }
        form.reset();
        setStatus("Thank you. We will reply within two days.");
      }}
    >
      <label className="font-display text-[24px] leading-none text-white">
        {t("Email*")}
        <input className="field" type="email" name="email" required placeholder={t("you@example.com")} />
      </label>
      <label className="font-display text-[24px] leading-none text-white">
        {t("Message*")}
        <input className="field" type="text" name="message" required placeholder={t("Tell us about your sitting")} />
      </label>
      <button type="submit" className="btn-cream t-small mt-6 w-full">{t("Send Inquiry")}</button>
      <p className="t-small min-h-[20px] text-cream" aria-live="polite">{status && t(status)}</p>
    </motion.form>
  );
}

function Closing() {
  const t = useT();
  const { lang } = useLang();
  const reduce = useReducedMotion();
  const closingRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);
  const wordRef = useRef<HTMLParagraphElement>(null);
  useFit(wordRef, ".wordmark-word", 1.05, [lang]);

  useEffect(() => {
    const closing = closingRef.current, photo = photoRef.current;
    if (!closing || !photo) return;
    if (reduce) {
      photo.style.clipPath = "none";
      return;
    }
    photo.style.clipPath = "polygon(0 0, 0 0, 0 0)";
    let raf = 0;
    const open = () => {
      const n = window.innerWidth < 768 ? 12 : 30, t0 = performance.now();
      const step = (now: number) => {
        const pts: string[] = [];
        let done = true;
        for (let i = 0; i < n; i++) {
          const p = clamp((now - t0 - (n - 1 - i) * 20) / 500);
          if (p < 1) done = false;
          if (p <= 0) continue;
          const c = ((i + 0.5) / n) * 100, h = (50 / n) * easeOutCubic(p) + 0.05;
          pts.push(`0% ${c - h}%`, `100% ${c - h}%`, `100% ${c + h}%`, `0% ${c + h}%`);
        }
        photo.style.clipPath = done ? "none" : pts.length ? `polygon(${pts.join(",")})` : "polygon(0 0, 0 0, 0 0)";
        if (!done) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) {
          open();
          io.disconnect();
        }
      }),
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(closing);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [reduce]);

  return (
    <div id="closing" ref={closingRef} className="relative overflow-hidden bg-black py-[52px] text-cream">
      <img ref={photoRef} src={PEXELS(696407, 1920)} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <section id="contact" className="px-pad relative flex flex-col items-center" aria-labelledby="contact-title">
        <motion.h2 id="contact-title" className="t-display w-max max-w-full whitespace-nowrap text-center text-[length:calc(var(--vw)*11)] md:text-[length:calc(var(--vw)*6.67)]" {...inView}>
          <span className="mask block">
            <motion.span className="block" variants={maskUp(0.15)}>
              <span className="flex justify-center gap-[0.5em]">
                <span className="relative pr-[110px] max-md:pr-0">
                  <span>{t("Step Into")}</span>
                  <span className="t-small absolute right-0 top-1 max-md:hidden">Halftone</span>
                </span>
                <span className="relative pr-[110px] max-md:pr-0">
                  <span>{t("The Light")}</span>
                  <span className="t-small absolute right-0 top-1 max-md:hidden">{t("Open Dates")}</span>
                </span>
              </span>
            </motion.span>
          </span>
          <span className="mask block">
            <motion.span className="block" variants={maskUp(0.23)}>{t("This Season?")}</motion.span>
          </span>
        </motion.h2>
        <ContactForm />
      </section>
      <footer className="px-pad relative mt-[60px]">
        <nav className="flex justify-between text-white" aria-label={t("Footer")}>
          {FOOTER.map((l) => (
            <a key={l.label} href={l.href} className="ulink t-small py-3">{t(l.label)}</a>
          ))}
        </nav>
        <motion.p ref={wordRef} className="wordmark t-display text-center text-[length:calc(var(--vw)*26.8)] leading-none" {...inView}>
          <span className="wordmark-word inline-block whitespace-nowrap">
            <Letters text="Halftone" mode="fly" />
          </span>
        </motion.p>
      </footer>
    </div>
  );
}

function Providers({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    try {
      if (localStorage.getItem("lang") === "zh") setLangState("zh");
    } catch {
      /* storage unavailable */
    }
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh" ? ZH["Halftone · Portrait Atelier"] : "Halftone · Portrait Atelier";
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {
      /* storage unavailable */
    }
  };
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

function Page() {
  const reduce = useReducedMotion();
  const desktop = useMedia("(min-width: 768px)");
  const pinned = desktop && !reduce;
  useEffect(() => {
    if (reduce) return;
    const lenis = new Lenis({ lerp: 0.1 });
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, [reduce]);
  return (
    <div className="bg-black font-sans text-cream">
      <Iris />
      <Nav />
      <main id="top">
        <Intro pinned={pinned} />
        <Services />
        <Works />
        <Notes />
        <Closing />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Providers>
      <Page />
    </Providers>
  );
}
