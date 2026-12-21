/* index.css
@import "tailwindcss";
@import url("https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@6..96,500&family=Inter:wght@400;600&family=Noto+Sans+SC:wght@400;600&family=Noto+Serif+SC:wght@500&display=swap");
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Bodoni Moda", "Noto Serif SC", serif;
  --color-paper: #ECE3D1;
  --color-paper2: #E6DCC8;
  --color-ink: #43282A;
  --color-rust: #8F5230;
  --color-cream: #F4EDE0;
}
:root { --ink-2: rgba(67,40,42,.72); --rule: rgba(67,40,42,.16); }
html, body { overflow-x: clip; }
html { background: #ECE3D1; color: #43282A; -webkit-font-smoothing: antialiased; }
.serif { font-family: var(--font-serif); font-weight: 500; font-variation-settings: "opsz" 11; text-transform: uppercase; }
.label { font-size: 10.5px; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; line-height: 1.2; }
html[lang="zh-CN"] .label, html[lang="zh-CN"] .serif, html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .serif { line-height: 1.3; }
html[lang="zh-CN"] .label, html[lang="zh-CN"] .zh-12 { font-size: 12px !important; letter-spacing: .1em !important; }
html[lang="zh-CN"] .zh-15 { font-size: 15px !important; letter-spacing: .1em !important; }
html[lang="zh-CN"] .eyebrow { font-size: .8cqw !important; }
.grain { position: fixed; inset: 0; z-index: 60; pointer-events: none; mix-blend-mode: multiply; opacity: .38;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .55 0 0 0 0 .5 0 0 0 0 .45 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)'/%3E%3C/svg%3E"); }
.stage { width: max(100vw, 100svh * 1.3316); aspect-ratio: 2000 / 1502; container-type: inline-size; translate: -50% 0; }
.title-block { left: -16%; right: 0; }
html[lang="zh-CN"] .title-block { left: -22%; }
@media (max-width: 760px) {
  .stage { translate: -64% 0; }
  .title-block { top: 17% !important; left: 28%; }
  html[lang="zh-CN"] .title-block { left: 14%; }
  .hero-title { z-index: 4 !important; }
  html[lang="zh-CN"] .eyebrow { font-size: 12px !important; }
}
*/
import { createContext, useContext, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform, type Variants } from "motion/react";
import { ArrowRight, MapPin, Search } from "lucide-react";

const ZH: Record<string, string> = {
  "Marula Field Journeys · Giraffe": "Marula 野径旅行 · 长颈鹿",
  "Giraffa tippelskirchi": "马赛长颈鹿",
  Menu: "菜单",
  "Field Journeys": "野径旅行",
  Search: "搜索",
  "View sightings": "查看目击地图",
  "Giraffes of East Africa": "东非的长颈鹿",
  Giraffe: "长颈鹿",
  "5 minute film": "五分钟短片",
  "Most travellers first meet the Masai giraffe at a waterhole, front legs splayed wide so its head can reach the surface. It is the tallest of the four giraffe species and the one most at home in the acacia country of Kenya and Tanzania. Browsing the crowns of thorn trees, it prunes the woodland, carries seeds across the plains and keeps sightlines open for the herds grazing below. Its numbers have halved in thirty years, so every sighting our guides log is shared with field researchers.":
    "多数旅人第一次见到马赛长颈鹿，是在水塘边：它把前腿大大张开，才能把头低到水面。它是四种长颈鹿里最高的一种，也最适应肯尼亚和坦桑尼亚的金合欢林地。它啃食刺槐树冠，等于替林地修枝，又把种子带过整片草原，还让下面吃草的兽群视野开阔。三十年来它的数量减少了一半，所以向导记下的每一次目击，都会同步给野外研究人员。",
  "Habitat:": "栖息地：",
  "Acacia woodland and open plains": "金合欢林地与开阔草原",
  "Scientific name:": "学名：",
  "Adult height:": "成年身高：",
  "4.5 – 5.8 m": "4.5–5.8 米",
  "IUCN status:": "保护等级：",
  Endangered: "濒危",
  "A Masai giraffe standing in tall savanna grass below a green escarpment": "一只马赛长颈鹿站在高高的草丛里，身后是绿色的山崖",
  Language: "语言",
  "The tallest watcher on the savanna": "站得最高、看得最远的草原守望者",
  "A giraffe behind an acacia tree in amber evening light": "傍晚琥珀色的光里，一只长颈鹿站在金合欢树后",
  "Three giraffes looking over the green bush": "三只长颈鹿从绿色灌木丛上探出头来",
  "Field notes on the giraffe": "关于长颈鹿的野外笔记",
  "A giraffe's head in profile against a pale sky": "淡色天空下长颈鹿头部的侧影",
  GIRAFFE: "长颈鹿",
  "THE {0} TALLEST|WATCHER {1} ON|THE SAVANNA": "站得最高 {0}|看得最远 {1} 的|草原守望者",
  "FIELD|NOTES|ON THE|GIRAFFE": "长颈鹿|野外笔记",
  Footer: "页脚",
  Journeys: "行程",
  "Field notes": "野外笔记",
  Conservation: "保护计划",
  Contact: "联系我们",
  "© 2026 Marula Field Journeys": "© 2026 Marula 野径旅行",
};

const HERO_PHOTO = "https://images.unsplash.com/photo-1566198672579-b8bc88c028fd?w=2000&q=80&auto=format";
const DOTS = [
  { src: "https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=360&h=360&fit=crop&q=80&auto=format", alt: "A giraffe behind an acacia tree in amber evening light" },
  { src: "https://images.unsplash.com/photo-1506865529340-f533fd39958b?w=360&h=360&fit=crop&q=80&auto=format", alt: "Three giraffes looking over the green bush" },
];
const PORTRAIT = "https://images.unsplash.com/photo-1530824395616-b1ec7fac4aff?w=900&h=1350&fit=crop&crop=focalpoint&fp-x=.56&fp-y=.5&q=80&auto=format";
const FOOTER_LINKS = ["Journeys", "Field notes", "Conservation", "Contact"];
const FACTS: [string, string][] = [
  ["Habitat:", "Acacia woodland and open plains"],
  ["Scientific name:", "Giraffa tippelskirchi"],
  ["Adult height:", "4.5 – 5.8 m"],
  ["IUCN status:", "Endangered"],
];
const OUT = [0.25, 1, 0.5, 1] as const;
const INOUT = [0.76, 0, 0.24, 1] as const;

type Lang = "en" | "zh";
type T = (s: string) => string;
const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
function useT(): T {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
}

// Splits "LINE|LINE" into block lines of per-letter spans; "{n}" renders slot n (a round photo) in place.
function Split({ text, step, delay = 0, onLoad = false, slots = [] }: { text: string; step: number; delay?: number; onLoad?: boolean; slots?: ReactNode[] }) {
  const lines = text.split("|");
  let i = 0;
  const letter: Variants = onLoad
    ? { hidden: { opacity: 0, y: "0.18em", filter: "blur(10px)" }, show: (n: number) => ({ opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1, ease: OUT, delay: delay + n * step } }) }
    : { hidden: { opacity: 0, y: "0.55em", rotate: 4 }, show: (n: number) => ({ opacity: 1, y: 0, rotate: 0, transition: { duration: 0.9, ease: OUT, delay: delay + n * step } }) };
  return (
    <>
      {lines.map((line, li) => {
        const words = line.split(" ");
        const body = words.map((word, wi) => {
          const slot = word.match(/^\{(\d)\}$/);
          const prevSlot = wi > 0 && /^\{\d\}$/.test(words[wi - 1]);
          const space = wi > 0 && !slot && !prevSlot ? " " : "";
          if (slot) return <span key={wi}>{slots[Number(slot[1])]}</span>;
          return (
            <span key={wi}>
              {space}
              <span aria-hidden="true" className="inline-block whitespace-nowrap">
                {Array.from(word).map((c, ci) => (
                  <motion.span key={ci} custom={i++} variants={letter} className="inline-block" style={{ transformOrigin: "0 100%" }}>
                    {c}
                  </motion.span>
                ))}
              </span>
            </span>
          );
        });
        return lines.length > 1 ? <span key={li} className="block">{body}</span> : <span key={li}>{body}</span>;
      })}
    </>
  );
}

function useCutout(img: RefObject<HTMLImageElement | null>, canvas: RefObject<HTMLCanvasElement | null>) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const photo = img.current;
    const out = canvas.current;
    if (!photo || !out) return;
    const key = () => {
      const W = photo.naturalWidth, H = photo.naturalHeight, Y1 = Math.round(H * 0.36), X0 = Math.round(W * 0.45), X1 = Math.round(W * 0.86);
      const off = document.createElement("canvas");
      off.width = W;
      off.height = Y1;
      const ctx = off.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(photo, 0, 0);
      let p: Uint8ClampedArray;
      try {
        p = ctx.getImageData(0, 0, W, Y1).data;
      } catch {
        return;
      }
      const dist = new Float32Array(W * Y1), sky = new Uint8Array(W * Y1), queue: number[] = [];
      for (let y = 0; y < Y1; y++) {
        let r = 0, g = 0, b = 0, n = 0;
        for (let s = Math.round(W * 0.02); s < Math.round(W * 0.08); s++) {
          const o = (y * W + s) * 4;
          r += p[o]; g += p[o + 1]; b += p[o + 2]; n++;
        }
        r /= n; g /= n; b /= n;
        for (let x = 0; x < W; x++) {
          const j = (y * W + x) * 4;
          dist[y * W + x] = Math.hypot(p[j] - r, p[j + 1] - g, p[j + 2] - b);
        }
      }
      const push = (x: number, y: number) => {
        const j = y * W + x;
        if (!sky[j] && dist[j] < 56) { sky[j] = 1; queue.push(j); }
      };
      for (let x = 0; x < W; x++) push(x, 0);
      for (let y = 0; y < Y1; y++) { push(0, y); push(W - 1, y); }
      while (queue.length) {
        const j = queue.pop()!, x = j % W, y = (j - x) / W;
        if (x > 0) push(x - 1, y);
        if (x < W - 1) push(x + 1, y);
        if (y > 0) push(x, y - 1);
        if (y < Y1 - 1) push(x, y + 1);
      }
      const data = ctx.createImageData(W, Y1), d = data.data;
      for (let y = 0; y < Y1; y++) for (let x = X0; x < X1; x++) {
        const k = y * W + x, a = sky[k] ? Math.max(0, Math.min(1, (dist[k] - 26) / 30)) : 1;
        if (a > 0) { const m = k * 4; d[m] = p[m]; d[m + 1] = p[m + 1]; d[m + 2] = p[m + 2]; d[m + 3] = Math.round(a * 255); }
      }
      out.width = W;
      out.height = H;
      out.getContext("2d")?.putImageData(data, 0, 0);
      setReady(true);
    };
    if (photo.complete && photo.naturalWidth) key();
    else photo.addEventListener("load", key);
    return () => photo.removeEventListener("load", key);
  }, [img, canvas]);
  return ready;
}

function Nav() {
  const t = useT();
  const { lang, setLang } = useContext(LangContext);
  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: OUT, delay: 0.15 }}
      className="absolute inset-x-0 top-0 z-10 grid h-[76px] grid-cols-[1fr_auto_1fr] items-center px-[18px] text-ink min-[761px]:px-[34px]"
    >
      <a href="#" aria-label={t("Menu")} className="label inline-flex items-center gap-[10px]">
        <svg width="18" height="10" viewBox="0 0 18 10" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M1 2h16M1 8h11" /></svg>
        <span className="max-[760px]:hidden">{t("Menu")}</span>
      </a>
      <a href="#" className="flex flex-col items-center gap-[3px] text-center">
        <span className="text-[19px] leading-none" style={{ fontFamily: "var(--font-serif)", fontVariationSettings: '"opsz" 11' }}>Marula</span>
        <small className="text-[7.5px] font-semibold uppercase leading-none tracking-[.32em]">{t("Field Journeys")}</small>
      </a>
      <div className="flex items-center justify-self-end gap-3 min-[761px]:gap-[22px]">
        <a href="#" aria-label={t("Search")} className="label inline-flex items-center gap-[10px]">
          <Search size={14} aria-hidden="true" />
          <span className="max-[760px]:hidden">{t("Search")}</span>
        </a>
        <div role="group" aria-label={t("Language")} className="inline-flex rounded-full bg-[rgba(244,237,224,.94)] p-[3px]">
          {(["en", "zh"] as const).map((l) => (
            <button
              key={l}
              type="button"
              data-lang={l}
              aria-pressed={lang === l}
              onClick={() => setLang(l)}
              className={`rounded-full px-[10px] py-[7px] text-[10.5px] font-semibold leading-none tracking-[.12em] transition-colors duration-300 ${lang === l ? "bg-ink text-cream" : "text-ink"}`}
            >
              {l === "en" ? "EN" : "中文"}
            </button>
          ))}
        </div>
      </div>
    </motion.header>
  );
}

function Hero() {
  const t = useT();
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const p = useTransform(scrollY, (v) => (reduce ? 0 : Math.min(1, Math.max(0, v / (0.6 * window.innerHeight)))));
  const drift = useTransform(scrollY, (v) => (reduce ? 0 : v * 0.32));
  const blurPx = useTransform(p, (v) => v * 6);
  const blur = useMotionTemplate`blur(${blurPx}px)`;
  const meltHeight = useTransform(p, (v) => `calc(34% + ${v * 66}%)`);
  const img = useRef<HTMLImageElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const ready = useCutout(img, canvas);
  const [played, setPlayed] = useState(false);

  return (
    <section className="relative h-svh overflow-clip bg-paper">
      <motion.div className="stage absolute left-1/2 top-0" style={{ y: drift }}>
        <motion.div className="absolute inset-0" initial={reduce ? false : { scale: 1.06 }} animate={{ scale: 1 }} transition={{ duration: 2.2, ease: OUT }}>
          <motion.img
            ref={img}
            src={HERO_PHOTO}
            crossOrigin="anonymous"
            alt={t("A Masai giraffe standing in tall savanna grass below a green escarpment")}
            className="absolute inset-0 size-full object-cover"
            style={{ filter: blur }}
          />
          <div className="title-block absolute top-[19.2%] whitespace-nowrap text-center text-ink">
            <div className="inline-block">
            <motion.p
              className="label eyebrow relative z-[4] m-0 text-center max-[760px]:!text-[10px] max-[760px]:text-left"
              style={{ fontSize: "0.66cqw" }}
              initial={reduce ? false : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: OUT, delay: 0.15 }}
            >
              {t("Giraffa tippelskirchi")}
            </motion.p>
            <motion.h1
              aria-label={t("Giraffe")}
              className="serif hero-title relative z-[2] m-0 mt-[0.9cqw] text-[9.6cqw] leading-[.8] tracking-[.01em] max-[760px]:mt-[10px] max-[760px]:text-[15.6vw]"
              initial={reduce || played ? false : "hidden"}
              animate="show"
              onAnimationComplete={() => setPlayed(true)}
            >
              <Split text={t("GIRAFFE")} step={0.095} delay={0.35} onLoad />
            </motion.h1>
            </div>
          </div>
          <motion.canvas
            ref={canvas}
            aria-hidden="true"
            className="absolute inset-0 z-[3] size-full transition-opacity duration-300"
            style={{ filter: blur, opacity: ready ? 1 : 0 }}
          />
        </motion.div>
      </motion.div>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[4]"
        style={{ height: meltHeight, opacity: p, background: "linear-gradient(to bottom, rgba(236,227,209,0) 0%, rgba(236,227,209,.82) 46%, #ECE3D1 78%)" }}
      />
      <Nav />
      <motion.a
        href="#facts"
        className="label group absolute bottom-[26px] left-1/2 z-[3] inline-flex h-[34px] -translate-x-1/2 items-center gap-[14px] whitespace-nowrap rounded-full bg-[rgba(244,237,224,.94)] pl-[6px] pr-[14px] text-ink shadow-[0_1px_0_rgba(67,40,42,.06)] transition-colors duration-300 hover:bg-cream"
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: OUT, delay: 1.05 }}
      >
        <span className="grid size-[22px] place-items-center rounded-full border border-[rgba(67,40,42,.16)]">
          <MapPin size={12} aria-hidden="true" />
        </span>
        <span>{t("View sightings")}</span>
        <ArrowRight size={12} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-[3px]" />
      </motion.a>
    </section>
  );
}

function Dot({ src, alt }: { src: string; alt: string }) {
  const t = useT();
  return (
    <motion.span
      className="mx-[.16em] inline-block size-[.86em] overflow-hidden rounded-full align-[-.06em]"
      variants={{ hidden: { scale: 0 }, show: { scale: 1, transition: { duration: 0.9, ease: [0.34, 1.56, 0.64, 1], delay: 0.25 } } }}
    >
      <motion.img
        src={src}
        alt={t(alt)}
        className="size-full object-cover"
        variants={{ hidden: { scale: 1.5 }, show: { scale: 1, transition: { duration: 1.2, ease: OUT, delay: 0.25 } } }}
      />
    </motion.span>
  );
}

function Emblem() {
  return (
    <motion.svg
      width="66"
      height="66"
      viewBox="0 0 66 66"
      fill="none"
      stroke="#A86438"
      strokeWidth="1"
      aria-hidden="true"
      className="mt-14"
      variants={{ hidden: { rotate: -90, scale: 0.6, opacity: 0 }, show: { rotate: 0, scale: 1, opacity: 1, transition: { duration: 1.2, ease: OUT, delay: 0.5 } } }}
    >
      <circle cx="33" cy="33" r="32" />
      <circle cx="33" cy="33" r="28" strokeDasharray="1 2.4" />
      <path d="M27 50c1-8 2-15 4-21l-3-2c-2-1-2-3 0-4l4-1 2-4m0 0 1-4m-1 4 3-1m-2 5c3 0 6 1 8 3 1 1 0 3-2 3l-5-1c-1 6-1 13 0 22" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="35.5" cy="25" r=".9" fill="#A86438" stroke="none" />
    </motion.svg>
  );
}

function Statement() {
  const t = useT();
  const reduce = useReducedMotion();
  return (
    <motion.section
      className="flex flex-col items-center justify-center px-6 pb-16 pt-[150px] text-center max-[760px]:pb-14 max-[760px]:pt-28"
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.35 }}
    >
      <p className="label mb-10 mt-0 text-rust">{t("Giraffes of East Africa")}</p>
      <h2 aria-label={t("The tallest watcher on the savanna")} className="serif m-0 text-[clamp(40px,7.2vw,132px)] leading-[1.06] tracking-[.01em] max-[760px]:text-[8.6vw]">
        <Split text={t("THE {0} TALLEST|WATCHER {1} ON|THE SAVANNA")} step={0.026} slots={DOTS.map((d) => <Dot key={d.src} {...d} />)} />
      </h2>
      <Emblem />
    </motion.section>
  );
}

function Badge() {
  return (
    <div className="relative size-[84px] text-[rgba(67,40,42,.72)]" aria-hidden="true">
      <motion.svg viewBox="0 0 84 84" className="absolute inset-0" animate={{ rotate: 360 }} transition={{ duration: 16, ease: "linear", repeat: Infinity }}>
        {Array.from({ length: 48 }, (_, k) => {
          const a = (k / 48) * Math.PI * 2;
          return <line key={k} x1={42 + Math.cos(a) * 33} y1={42 + Math.sin(a) * 33} x2={42 + Math.cos(a) * 41} y2={42 + Math.sin(a) * 41} stroke="currentColor" strokeWidth="1.2" />;
        })}
      </motion.svg>
      <span className="absolute inset-0 grid place-items-center text-ink">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15a.6.6 0 0 0 .9.5l12-7.5a.6.6 0 0 0 0-1l-12-7.5a.6.6 0 0 0-.9.5z" /></svg>
      </span>
    </div>
  );
}

function FieldNotes() {
  const t = useT();
  const reduce = useReducedMotion();
  const frame = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "end start"] });
  const par = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["7%", "-7%"]);
  const rise: Variants = { hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: OUT } } };
  return (
    <section id="facts" className="flex flex-col px-6 pt-14 max-[760px]:px-5">
      <motion.div
        className="mx-auto mb-24 grid w-full max-w-[1180px] grid-cols-[1.12fr_1.12fr_.96fr] gap-16 border-t border-[rgba(67,40,42,.16)] pt-[54px] max-[760px]:mb-16 max-[760px]:grid-cols-1 max-[760px]:gap-10 max-[760px]:pt-10"
        initial={reduce ? false : "hidden"}
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div>
          <p className="zh-15 mb-[22px] mt-0 text-[14px] uppercase tracking-[.14em] text-rust">{t("Giraffe")}</p>
          <h2 aria-label={t("Field notes on the giraffe")} className="serif m-0 text-[clamp(34px,4.25vw,66px)] leading-[.92] tracking-[.01em] max-[760px]:text-[12vw]">
            <Split text={t("FIELD|NOTES|ON THE|GIRAFFE")} step={0.03} />
          </h2>
          <motion.div variants={rise} className="mt-11">
            <Badge />
          </motion.div>
          <motion.p variants={rise} className="zh-15 mb-0 mt-[14px] text-[14px] uppercase tracking-[.14em] text-rust">
            {t("5 minute film")}
          </motion.p>
        </div>
        <div>
          <motion.p variants={rise} className="m-0 max-w-[340px] text-[13.4px] leading-[1.72] text-[rgba(67,40,42,.72)] [text-wrap:pretty] max-[760px]:max-w-none">
            {t("Most travellers first meet the Masai giraffe at a waterhole, front legs splayed wide so its head can reach the surface. It is the tallest of the four giraffe species and the one most at home in the acacia country of Kenya and Tanzania. Browsing the crowns of thorn trees, it prunes the woodland, carries seeds across the plains and keeps sightlines open for the herds grazing below. Its numbers have halved in thirty years, so every sighting our guides log is shared with field researchers.")}
          </motion.p>
          <dl className="mb-0 mt-[30px] max-w-[370px] border-t border-[rgba(67,40,42,.16)] max-[760px]:max-w-none">
            {FACTS.map(([k, v], i) => (
              <motion.div
                key={k}
                className="flex justify-between gap-4 border-b border-[rgba(67,40,42,.16)] py-3"
                variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.7, ease: OUT, delay: 0.5 + i * 0.12 } } }}
              >
                <dt className="zh-12 text-[10.5px] font-semibold uppercase tracking-[.16em] text-ink">{t(k)}</dt>
                <dd className="zh-12 m-0 text-right text-[10.5px] font-semibold uppercase tracking-[.12em] text-rust">{t(v)}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
        <motion.div
          ref={frame}
          className="isolate aspect-[2/3] overflow-hidden rounded-[2px] bg-paper"
          variants={{ hidden: { clipPath: "inset(100% 0 0 0)" }, show: { clipPath: "inset(0% 0 0 0)", transition: { duration: 1.2, ease: INOUT } } }}
        >
          <motion.div className="-mt-[7%] h-[114%] w-full" style={{ y: par }}>
            <motion.img
              src={PORTRAIT}
              alt={t("A giraffe's head in profile against a pale sky")}
              loading="lazy"
              className="block size-full object-cover mix-blend-multiply [filter:sepia(.15)]"
              variants={{ hidden: { scale: 1.25 }, show: { scale: 1, transition: { duration: 1.2, ease: OUT } } }}
            />
          </motion.div>
        </motion.div>
      </motion.div>
      <div
        role="contentinfo"
        className="mx-auto flex w-full max-w-[1180px] items-center justify-between gap-6 border-t border-[rgba(67,40,42,.16)] pb-[30px] pt-[26px] zh-12 text-[10.5px] font-semibold uppercase leading-[1.2] tracking-[.2em] text-ink max-[760px]:flex-col max-[760px]:items-start max-[760px]:gap-4"
      >
        <span className="text-[19px] normal-case leading-none tracking-normal" style={{ fontFamily: "var(--font-serif)", fontVariationSettings: '"opsz" 11' }}>Marula</span>
        <nav aria-label={t("Footer")} className="flex gap-7 max-[760px]:grid max-[760px]:grid-cols-[repeat(2,auto)] max-[760px]:justify-start max-[760px]:gap-x-8 max-[760px]:gap-y-3">
          {FOOTER_LINKS.map((l) => (
            <a key={l} href="#" className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-300 hover:bg-[length:100%_1px]">
              {t(l)}
            </a>
          ))}
        </nav>
        <span className="font-normal text-[rgba(67,40,42,.72)]">{t("© 2026 Marula Field Journeys")}</span>
      </div>
    </section>
  );
}

export default function App() {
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
    document.title = lang === "zh" ? ZH["Marula Field Journeys · Giraffe"] : "Marula Field Journeys · Giraffe";
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <div className="bg-paper font-sans text-ink">
        <div className="grain" aria-hidden="true" />
        <main>
          <Hero />
          <Statement />
          <FieldNotes />
        </main>
      </div>
    </LangContext.Provider>
  );
}
