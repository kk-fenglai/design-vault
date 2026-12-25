/* index.css
@import url("https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,400;1,14..32,400&family=JetBrains+Mono:wght@400&family=Noto+Sans+SC:wght@400&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-background: #0a0a0a;
  --color-surface: #121212;
  --color-code: #050505;
  --color-foreground: #ffffff;
  --color-muted: #b8b8b8;
  --color-dim: #8c8c8c;
  --color-faint: #5a5a5a;
  --color-accent: #6ef0dc;
  --color-accent-dim: #4fb8a8;
  --color-rule: #232323;
}
html { background: #0a0a0a; color: #ffffff; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
body { margin: 0; font-family: var(--font-sans); font-weight: 400; letter-spacing: -0.004em; }
h1, h2, h3 { font-weight: 400; margin: 0; }
.caption { font-size: 11px; line-height: 1; letter-spacing: 0.14em; text-transform: uppercase; }
html[lang="zh-CN"] [class*="tracking-"], html[lang="zh-CN"] .caption { letter-spacing: 0 !important; }
html[lang="zh-CN"] h1, html[lang="zh-CN"] h2 { line-height: 1.3 !important; }
html[lang="zh-CN"] h3 { line-height: 1.35 !important; }
html[lang="zh-CN"] .sp { display: none; }
html[lang="zh-CN"] .hl-a { display: block; }
html[lang="zh-CN"] .hl-b { white-space: nowrap; }
html[lang="zh-CN"] .zh-h1 { font-size: clamp(48px, 7.8vw, 116px) !important; }
html[lang="zh-CN"] .zh-h2 { font-size: clamp(36px, 4.4vw, 64px) !important; }
html[lang="zh-CN"] h1 em, html[lang="zh-CN"] h2 em { padding-right: 0 !important; }
.hairline { background: rgba(110, 240, 220, 0.18); border: 1px solid rgba(110, 240, 220, 0.18); gap: 1px; }
.hairline > * { background: #0a0a0a; }
.hairline > .bg-code { background: #050505; }
.breathe-glow::before, .glow-layer { content: ""; position: absolute; inset: 0; pointer-events: none; background: radial-gradient(60% 55% at 78% 70%, rgba(110, 240, 220, 0.07), rgba(110, 240, 220, 0) 70%), radial-gradient(40% 40% at 12% 20%, rgba(110, 240, 220, 0.035), rgba(110, 240, 220, 0) 70%); animation: breatheGlow 7s cubic-bezier(0.65, 0, 0.35, 1) infinite alternate; }
.glow-layer.slow { animation-duration: 14s; background: radial-gradient(70% 60% at 50% 100%, rgba(110, 240, 220, 0.06), rgba(110, 240, 220, 0) 70%); }
@keyframes breatheGlow { from { opacity: 0.55; } to { opacity: 1; } }
.pulse-dot { width: 8px; height: 8px; border-radius: 9999px; background: #6ef0dc; animation: pulseDot 2.2s cubic-bezier(0.22, 1, 0.36, 1) infinite; }
@keyframes pulseDot { 0% { box-shadow: 0 0 0 0 rgba(110, 240, 220, 0.45); } 100% { box-shadow: 0 0 0 8px rgba(110, 240, 220, 0); } }
.breathe { display: inline-block; animation: breathe 5.2s cubic-bezier(0.65, 0, 0.35, 1) infinite alternate; transform-origin: 30% 60%; }
@keyframes breathe { from { scale: 1; } to { scale: 1.0175; } }
@media (prefers-reduced-motion: reduce) { .breathe, .breathe-glow::before, .glow-layer, .pulse-dot { animation: none; } }
*/

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Team": "团队",
  "Validators": "验证节点",
  "Notes": "文章",
  "Open source": "开源",
  "Press": "媒体报道",
  "Careers": "加入我们",
  "Open menu": "打开菜单",
  "Language": "语言",
  "Redrawing the limits of on‑chain": "改写链上",
  "speed": "速度",
  "hero-tail": "的极限。",
  "An independent research lab working where market microstructure, consensus networking and applied cryptography meet. Low-latency engineers shipping production systems for validators, trading desks and the protocols that come next.": "一家独立研究实验室，站在市场微观结构、共识网络与应用密码学的交汇处。我们是做低延迟的工程师，为验证节点、交易团队和下一代协议交付生产级系统。",
  "Explore Slipstream": "了解 Slipstream",
  "Read the notes": "阅读文章",
  "The shortest, steadiest path to": "即使全网拥堵，",
  "settle": "结算",
  "orders under live load.": "依旧快而稳。",
  "Made for bots, market makers, routers and desks that need inclusion to stay predictable when every block is contested.": "为机器人、做市商、路由器和交易团队而做：每个区块都在争抢时，上链结果依然可以预期。",
  "Try Slipstream": "试用 Slipstream",
  "Learn more": "了解更多",
  "# Submit a signed order through Slipstream": "# 通过 Slipstream 提交一笔已签名的订单",
  "# median: same block · p90: +1 block": "# 中位数：同一区块 · p90：晚 1 个区块",
  "Papers, field notes & engineering": "论文、现场笔记与工程",
  "teardowns": "拆解",
  "notes-tail": "。",
  "Browse all notes": "查看全部文章",
  "Featured": "精选",
  "economics": "经济",
  "research": "研究",
  "postmortem": "复盘",
  "Blockspace Is a Product. Right Now the Market Prices It at Almost Zero.": "区块空间是一种商品，而眼下市场几乎没给它定价。",
  "Our protocol lead has written up the complete argument for a fee floor on scarce execution. A full hour of contested compute can clear for less than a sandwich, and the essay traces what that underpricing does downstream: quoting desks burning budget just to stay visible, arbitrage bots capturing spreads at no real cost, and programs with zero incentive to get leaner.": "我们的协议负责人完整写下了为稀缺执行资源设定费用下限的理由。一整个小时的竞争性算力，成交价可能还不如一个三明治。文章顺着这种低估往下追：报价团队烧预算只为保持可见，套利机器人几乎零成本拿走价差，链上程序则毫无动力变得更精简。",
  "Sep 12, 2026": "2026 年 9 月 12 日",
  "Aug 28, 2026": "2026 年 8 月 28 日",
  "Mar 03, 2026": "2026 年 3 月 3 日",
  "Nov 18, 2025": "2025 年 11 月 18 日",
  "Fees Should Track Contention, Not Bytes. A Proposal for Metered Execution.": "费用应该跟着拥堵走，而不是跟着字节走：一份按量计费的执行方案。",
  "Deterministic Ordering Through Sealed Batch Auctions (SBAs)": "用密封批量拍卖（SBA）实现确定性排序",
  "Signature Verification Drift: A Root Cause Walkthrough": "签名校验漂移：一次根因排查全记录",
  "Start a conversation.": "和我们聊聊。",
  "Docs": "文档"
};

// English values for keys that are not English text (headline tails)
const EN: Record<string, string> = { "hero-tail": ".", "notes-tail": "." };

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : EN[s] ?? s);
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

/** The `.sp` space is only rendered in English; Chinese headlines run without spaces. */
function Sp() {
  const { lang } = useContext(LangContext);
  return lang === "en" ? <span className="sp"> </span> : null;
}

const EASE = [0.22, 1, 0.36, 1] as const;
const NAV_LINKS = ["Team", "Slipstream", "Validators", "Notes", "Open source", "Press"];
const NOTES = [
  { tag: "economics", date: "Aug 28, 2026", title: "Fees Should Track Contention, Not Bytes. A Proposal for Metered Execution.", author: "Ines Calder" },
  { tag: "research", date: "Mar 03, 2026", title: "Deterministic Ordering Through Sealed Batch Auctions (SBAs)", author: "Ines Calder & Tomas Reyna" },
  { tag: "postmortem", date: "Nov 18, 2025", title: "Signature Verification Drift: A Root Cause Walkthrough", author: "Tomas Reyna" },
];
const FOOTER_LINKS = ["X", "LinkedIn", "GitHub", "Docs"];

const primary = "inline-flex items-center gap-2 bg-accent text-background transition-colors duration-[120ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-accent-dim";
const secondary = "inline-flex items-center gap-2 border border-white text-white transition-colors duration-[120ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white hover:text-background";

function Logo({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M5 2h14l-3 5H2z" />
      <path d="M8 9.5h14l-3 5H5z" opacity=".7" />
      <path d="M5 17h14l-3 5H2z" opacity=".4" />
    </svg>
  );
}

/** Scroll reveal: opacity 0 + y → 0, 0.72s cubic-bezier(0.22,1,0.36,1), once. */
function Reveal({ children, className = "", y = 32, delay = 0 }: { children: ReactNode; className?: string; y?: number; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.72, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Sizes a canvas to its box (devicePixelRatio-aware) and calls draw(ctx, w, h, seconds) every frame. */
function useCanvasLoop(draw: (x: CanvasRenderingContext2D, w: number, h: number, t: number) => void) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    let w = 0, h = 0, raf = 0;
    const fit = () => {
      const r = c.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = Math.max(1, r.width * dpr);
      c.height = Math.max(1, r.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      w = r.width;
      h = r.height;
      if (reduce) draw(ctx, w, h, 0);
    };
    fit();
    window.addEventListener("resize", fit);
    const frame = (ms: number) => {
      draw(ctx, w, h, ms / 1000);
      raf = requestAnimationFrame(frame);
    };
    if (!reduce) raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", fit);
    };
  }, [draw, reduce]);
  return ref;
}

// 5200 jittered points on a Fibonacci sphere
const SPHERE_N = 5200;
const SPHERE = Array.from({ length: SPHERE_N }, (_, i) => {
  const y = 1 - (2 * (i + 0.5)) / SPHERE_N;
  const r = Math.sqrt(1 - y * y);
  const th = i * 2.39996;
  const j = () => (Math.random() - 0.5) * 0.024;
  return [Math.cos(th) * r + j(), y + j(), Math.sin(th) * r + j()];
});
const TILT = 0.35;
function drawSphere(x: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const R = 0.46 * Math.min(w, h), cx = w / 2, cy = h / 2;
  const a = t * 0.08, ca = Math.cos(a), sa = Math.sin(a), ct = Math.cos(TILT), st = Math.sin(TILT);
  x.clearRect(0, 0, w, h);
  for (const p of SPHERE) {
    const X = p[0] * ca + p[2] * sa;
    const Z0 = -p[0] * sa + p[2] * ca;
    const Y = p[1] * ct - Z0 * st;
    const Z = p[1] * st + Z0 * ct;
    x.fillStyle = `rgba(110,240,220,${(0.22 + (0.68 * (Z + 1)) / 2).toFixed(3)})`;
    x.fillRect(cx + X * R, cy + Y * R, 1.5, 1.5);
  }
}
function drawWave(x: CanvasRenderingContext2D, w: number, h: number, t: number) {
  x.clearRect(0, 0, w, h);
  for (let j = 0; j < 46; j++) {
    const z = 4 - j * (3.8 / 45), k = z + 0.9, s = 1.6 / k;
    x.fillStyle = `rgba(110,240,220,${(0.85 * (1 - z / 4.4)).toFixed(3)})`;
    for (let i = 0; i < 90; i++) {
      const X = -1.6 + i * (3.2 / 89);
      const hh = 0.28 * Math.sin(1.7 * X + t * 0.6) * Math.cos(1.1 * z - t * 0.4) + 0.12 * Math.sin(2.3 * z + X);
      x.fillRect(w / 2 + (X * w * 0.62) / k, h * 0.3 + ((0.55 - hh) * h * 0.62) / k, s, s);
    }
  }
}

function LangSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  const btn = (l: Lang, label: string) => (
    <button
      type="button"
      data-lang={l}
      aria-pressed={lang === l}
      onClick={() => setLang(l)}
      className={`h-8 px-2.5 text-[15px] leading-none transition-colors duration-[120ms] ${lang === l ? "bg-accent text-background" : "text-dim hover:text-white"}`}
    >
      {label}
    </button>
  );
  return (
    <div role="group" aria-label={t("Language")} className="flex border border-rule">
      {btn("en", "EN")}
      {btn("zh", "中文")}
    </div>
  );
}

function Nav() {
  const t = useT();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.54, ease: EASE }}
      className={`fixed inset-x-0 top-0 z-50 h-[68px] border-b transition-[background-color,border-color] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled ? "border-[rgba(110,240,220,0.14)] bg-[rgba(10,10,10,0.86)]" : "border-transparent bg-transparent"
      }`}
    >
      <div className="relative mx-auto flex h-full max-w-[1440px] items-center justify-between px-6 lg:px-12">
        <a href="#" className="flex items-center gap-2.5 text-white">
          <Logo className="size-[22px]" />
          <span className="text-[19px] tracking-[-0.02em]">Epochline</span>
        </a>
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-12 lg:flex">
          {NAV_LINKS.map((l) => (
            <a key={l} href="#" className="caption text-muted transition-colors duration-[120ms] hover:text-accent">
              {t(l)}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-6">
          <a href="#" className="caption hidden items-center gap-2 text-muted transition-colors duration-[120ms] hover:text-accent lg:inline-flex">
            {t("Careers")} <ArrowRight size={12} />
          </a>
          <LangSwitch />
          <button
            type="button"
            className="grid size-10 place-items-center text-white lg:hidden"
            aria-label={t("Open menu")}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="fixed inset-x-0 top-[68px] border-b border-[rgba(110,240,220,0.14)] bg-[rgba(10,10,10,0.96)] px-6 py-6 lg:hidden">
          {[...NAV_LINKS, "Careers"].map((l) => (
            <a key={l} href="#" onClick={() => setOpen(false)} className="block py-3 text-[13px] uppercase tracking-[0.14em] text-muted transition-colors duration-[120ms] hover:text-accent">
              {t(l)}
            </a>
          ))}
        </div>
      )}
    </motion.header>
  );
}

function Hero() {
  const t = useT();
  const reduce = useReducedMotion();
  const sphere = useCanvasLoop(drawSphere);
  const em = useRef<HTMLElement>(null);
  // the italic word follows the pointer: factor 0.002, ±4px, rotate ±0.6deg, lerp 0.1
  useEffect(() => {
    if (reduce) return;
    let px = window.innerWidth / 2, py = window.innerHeight / 2, ex = 0, ey = 0, er = 0, raf = 0;
    const move = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
    };
    const clamp = (v: number) => Math.max(-4, Math.min(4, v));
    const tick = () => {
      const cx = window.innerWidth / 2, cy = window.innerHeight / 2;
      ex += (clamp((px - cx) * 0.002) - ex) * 0.1;
      ey += (clamp((py - cy) * 0.002) - ey) * 0.1;
      er += (((px - cx) / cx) * 0.6 - er) * 0.1;
      if (em.current) {
        em.current.style.transform = `translate(${ex.toFixed(2)}px, ${ey.toFixed(2)}px) rotate(${er.toFixed(3)}deg)`;
      }
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, [reduce]);
  const child = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.72, ease: EASE } } };
  return (
    <section className="relative overflow-hidden">
      <canvas
        ref={sphere}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[520px] w-full opacity-60 lg:inset-x-auto lg:right-0 lg:top-0 lg:h-full lg:w-[56%] lg:opacity-100"
      />
      <div className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-6 pb-24 pt-[160px] lg:grid-cols-2 lg:px-12 lg:pt-[192px]">
        <motion.div initial={reduce ? false : "hidden"} animate="show" variants={{ show: { transition: { staggerChildren: 0.08 } } }}>
          <motion.h1 variants={child} className="zh-h1 text-[clamp(64px,9vw,144px)] leading-[0.95] tracking-[-0.035em] text-white lg:w-[min(760px,48.6vw)]">
            <span className="hl-a">{t("Redrawing the limits of on‑chain")}</span>
            <Sp />
            <span className="hl-b">
              <em ref={em} className="breathe pr-[0.06em] italic text-accent">
                {t("speed")}
              </em>
              <span>{t("hero-tail")}</span>
            </span>
          </motion.h1>
          <motion.p variants={child} className="mt-12 max-w-[660px] text-[20px] leading-[1.6] text-muted">
            {t("An independent research lab working where market microstructure, consensus networking and applied cryptography meet. Low-latency engineers shipping production systems for validators, trading desks and the protocols that come next.")}
          </motion.p>
          <motion.div variants={child} className="mt-12 flex flex-wrap gap-3">
            <a href="#slipstream" className={`${primary} h-[51px] px-7 text-[17px]`}>
              {t("Explore Slipstream")} <ArrowRight size={16} />
            </a>
            <a href="#notes" className={`${secondary} h-[51px] px-7 text-[17px]`}>
              {t("Read the notes")}
            </a>
          </motion.div>
        </motion.div>
        <div className="hidden lg:block" />
      </div>
    </section>
  );
}

function Product() {
  const t = useT();
  return (
    <section id="slipstream" className="breathe-glow relative overflow-hidden py-24 lg:py-[192px]">
      <div className="relative mx-auto max-w-[1440px] px-6 lg:px-12">
        <Reveal y={40} delay={0.12} className="flex items-center gap-3 text-[15px] text-accent">
          <span className="pulse-dot" />
          Slipstream
        </Reveal>
        <div className="hairline mt-10 grid grid-cols-1 shadow-[0_0_60px_rgba(110,240,220,0.06),0_0_120px_rgba(110,240,220,0.04)] lg:grid-cols-2">
          <div className="px-6 py-14 sm:p-12">
            <Reveal y={40} delay={0.18}>
              <h2 className="zh-h2 text-[clamp(40px,5vw,72px)] leading-none tracking-[-0.03em] text-white">
                <span className="hl-a">{t("The shortest, steadiest path to")}</span>
                <Sp />
                <span className="hl-b">
                  <em className="italic text-accent">{t("settle")}</em>
                  <Sp />
                  {t("orders under live load.")}
                </span>
              </h2>
            </Reveal>
            <Reveal y={40} delay={0.24}>
              <p className="mt-8 max-w-[560px] text-[20px] leading-[1.6] text-muted">
                {t("Made for bots, market makers, routers and desks that need inclusion to stay predictable when every block is contested.")}
              </p>
            </Reveal>
            <Reveal y={40} delay={0.3} className="mt-10 flex flex-wrap gap-3">
              <a href="#" className={`${primary} h-[42px] px-5 text-[15px]`}>
                {t("Try Slipstream")} <ArrowRight size={14} />
              </a>
              <a href="#" className={`${secondary} h-[42px] px-5 text-[15px]`}>
                {t("Learn more")}
              </a>
            </Reveal>
          </div>
          <Reveal delay={0.18} className="bg-code flex min-h-[380px] flex-col">
            <div className="flex h-10 items-center border-b border-rule px-4">
              <span className="flex gap-2">
                <span className="size-[7px] rounded-full bg-faint" />
                <span className="size-[7px] rounded-full bg-faint" />
                <span className="size-[7px] rounded-full bg-faint" />
              </span>
              <span className="ml-4 flex-1 text-[12px] text-dim">slipstream.toml</span>
            </div>
            <pre className="overflow-x-auto p-6 font-mono text-[12px] leading-[1.65] text-[#e5e5e5] sm:p-8 sm:text-[13px]">
              <span className="italic text-faint">{t("# Submit a signed order through Slipstream")}</span>
              {"\n$ slip submit --endpoint "}
              <span className="text-accent">https://relay.example/v1</span>
              {" \\\n    --key $SLIP_KEY --tx ./order.bin \\\n    --priority "}
              <span className="text-accent">auto</span>
              {" --region fra1\n\n"}
              <span className="italic text-faint">{t("# median: same block · p90: +1 block")}</span>
              {"\n> "}
              <span className="text-accent">accepted ✓</span>
              {"  id: 7Qm2…aZ4\n> block "}
              <span className="text-accent">18_204_377</span>
              {"\n> roundtrip "}
              <span className="text-accent">39ms</span>
            </pre>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Notes() {
  const t = useT();
  const wave = useCanvasLoop(drawWave);
  return (
    <section id="notes" className="px-6 pb-[160px] pt-24 lg:px-12 lg:pb-[224px] lg:pt-[128px]">
      <div className="notes-preview mx-auto flex max-w-[1344px] flex-col gap-8 pb-12 sm:flex-row sm:items-end sm:justify-between">
        <Reveal>
          <p className="caption text-dim">{t("Notes")}</p>
          <h2 className="mt-6 max-w-[600px] text-[clamp(28px,3.2vw,48px)] leading-[1.1] tracking-[-0.02em] text-white">
            {t("Papers, field notes & engineering")}
            <Sp />
            <span className="hl-b">
              <em className="pr-[0.04em] italic text-accent">{t("teardowns")}</em>
              <span>{t("notes-tail")}</span>
            </span>
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <a href="#" className="inline-flex items-center gap-2 text-[15px] text-muted transition-colors duration-[120ms] hover:text-accent">
            {t("Browse all notes")} <ArrowRight size={14} />
          </a>
        </Reveal>
      </div>
      <article className="notes-preview hairline mx-auto grid max-w-[1344px] grid-cols-1 lg:grid-cols-[1.1fr_1fr]">
        <div className="px-6 py-12 sm:px-12 sm:py-20">
          <Reveal className="flex gap-3">
            <span className="caption bg-accent px-3 py-1.5 text-background">{t("Featured")}</span>
            <span className="border border-[rgba(110,240,220,0.5)] px-2.5 py-1 text-[13px] leading-none text-accent">{t("economics")}</span>
          </Reveal>
          <Reveal>
            <h3 className="mt-6 text-[clamp(28px,3.2vw,48px)] leading-[1.1] tracking-[-0.02em] text-white">
              {t("Blockspace Is a Product. Right Now the Market Prices It at Almost Zero.")}
            </h3>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="mt-6 text-[20px] leading-[1.6] text-muted">
              {t("Our protocol lead has written up the complete argument for a fee floor on scarce execution. A full hour of contested compute can clear for less than a sandwich, and the essay traces what that underpricing does downstream: quoting desks burning budget just to stay visible, arbitrage bots capturing spreads at no real cost, and programs with zero incentive to get leaner.")}
            </p>
          </Reveal>
          <Reveal delay={0.12} className="mt-10 flex items-center gap-3 text-[15px] text-accent">
            <span>{t("Sep 12, 2026")}</span>
            <span className="text-faint">/</span>
            <span>Ines Calder</span>
          </Reveal>
        </div>
        <div className="relative min-h-[360px] overflow-hidden">
          <motion.canvas
            ref={wave}
            aria-hidden="true"
            className="absolute inset-0 size-full"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.72, ease: EASE, delay: 0.18 }}
          />
        </div>
      </article>
      <ul className="notes-preview hairline mx-auto mt-12 grid max-w-[1344px] grid-cols-1 lg:grid-cols-3">
        {NOTES.map((n, i) => (
          <motion.li
            key={n.title}
            className="flex min-h-[260px] flex-col p-8"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.72, ease: EASE, delay: i * 0.08 }}
          >
            <div className="flex items-center gap-3">
              <span className="border border-[rgba(110,240,220,0.5)] px-2 py-0.5 text-[12px] text-accent">{t(n.tag)}</span>
              <span className="text-[15px] text-accent">{t(n.date)}</span>
            </div>
            <h3 className="mt-5 text-[clamp(20px,2vw,28px)] leading-[1.1] tracking-[-0.01em] text-white">{t(n.title)}</h3>
            <p className="mt-auto pt-8 text-[15px] text-accent">{n.author}</p>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

function Footer() {
  const t = useT();
  return (
    <footer className="relative overflow-hidden border-t border-[rgba(110,240,220,0.14)]">
      <div className="glow-layer slow" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1280px] px-6 pb-20 pt-32 lg:px-12 lg:pb-[100px] lg:pt-[200px]">
        <p className="text-[15px] text-accent">{t("Start a conversation.")}</p>
        <a href="#" className="mt-6 inline-flex items-center gap-[0.25em] text-[clamp(20px,6.4vw,92px)] leading-none tracking-[-0.03em] text-white transition-colors duration-[120ms] hover:text-accent">
          team@epochline.example
          <ArrowRight size="0.8em" strokeWidth={1.5} />
        </a>
        <div aria-hidden="true" className="mt-16 flex items-center gap-[0.18em] text-[clamp(52px,16.4vw,236px)] leading-[0.9] tracking-[-0.04em] text-accent lg:mt-24">
          <Logo className="h-[0.86em] w-[0.86em] shrink-0" />
          <span>Epochline</span>
        </div>
      </div>
      <div className="relative border-t border-[rgba(110,240,220,0.14)]">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-6 py-6 lg:px-12">
          <div className="flex gap-6 text-[15px] text-muted">
            {FOOTER_LINKS.map((l) => (
              <a key={l} href="#" className="transition-colors duration-[120ms] hover:text-white">
                {t(l)}
              </a>
            ))}
          </div>
          <p className="text-[15px] text-faint">©2026 Epochline</p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <LangProvider>
      <Nav />
      <main className="relative min-h-screen bg-background font-sans text-foreground">
        <Hero />
        <Product />
        <Notes />
      </main>
      <Footer />
    </LangProvider>
  );
}
