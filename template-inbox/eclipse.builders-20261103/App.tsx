/* index.css
@import url("https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;700&family=Instrument+Serif:ital@0;1&family=IBM+Plex+Mono:wght@400&display=swap");
@import url("https://fonts.googleapis.com/css2?family=ZCOOL+QingKe+HuangYou&family=Noto+Sans+SC:wght@300;400;500;700&display=swap");
@import "tailwindcss";
@theme inline {
  --font-display: "Barlow Condensed", "ZCOOL QingKe HuangYou", "Noto Sans SC", sans-serif;
  --font-serif: "Instrument Serif", "Noto Sans SC", serif;
  --font-mono: "IBM Plex Mono", "Noto Sans SC", monospace;
  --color-background: #000000;
  --color-surface: #ffffff;
  --color-foreground: #ffffff;
  --color-ink: #000000;
  --color-accent: #a1fea0;
  --color-line: #000000;
}
html { background: #000000; color: #ffffff; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
.serif-thin { font-family: var(--font-serif); font-weight: 100; }
html[lang="zh-CN"] .serif-thin { font-weight: 300; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] .h-display { line-height: 1.1; }
html[lang="zh-CN"] .font-mono { font-family: "Noto Sans SC", sans-serif; }

.marquee { display: flex; width: max-content; animation: marquee 20s linear infinite; }
@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }

.stars { position: absolute; inset: 0; background-image:
  radial-gradient(1.5px 1.5px at 12% 22%, #ffffff 50%, transparent 52%),
  radial-gradient(1px 1px at 48% 11%, #ffffff 50%, transparent 52%),
  radial-gradient(2px 2px at 73% 31%, #ffffff 50%, transparent 52%),
  radial-gradient(1px 1px at 88% 58%, #ffffff 50%, transparent 52%),
  radial-gradient(1.5px 1.5px at 31% 64%, #ffffff 50%, transparent 52%),
  radial-gradient(1px 1px at 62% 72%, #ffffff 50%, transparent 52%),
  radial-gradient(2px 2px at 8% 86%, #a1fea0 50%, transparent 52%);
  background-size: 420px 300px; opacity: .9; }
.corona { position: absolute; left: 50%; top: 64px; width: 350px; height: 290px; margin-left: -175px; border-radius: 50%; background: #000000;
  box-shadow: 14px -12px 34px 4px rgba(161,254,160,.9), 6px -5px 8px 1px #d9ffd8, -4px 6px 30px 0 rgba(161,254,160,.25); }
@media (min-width: 1024px) { .corona { top: -26px; width: 1134px; height: 1134px; margin-left: -567px; } }
@layer components { .cloud-row { position: absolute; left: -20px; right: -20px; bottom: 16px; display: flex; align-items: flex-end; } }
.cloud-row > span { flex: 1 0 0; margin: 0 -12px; border-radius: 50%; background: #a1fea0; border: 3px solid #000000; }
.cloud { position: absolute; border-radius: 50%; background: #a1fea0; border: 3px solid #000000; }
.play-ring { position: absolute; inset: -12px; border-radius: 50%; border: 2px dashed #ffffff; animation: spin 10s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }

.giant-news { font-family: var(--font-serif); font-style: italic; font-weight: 100; font-size: 560px; line-height: .77; letter-spacing: -.04em;
  background: linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,.75) 45%, rgba(255,255,255,0) 100%); -webkit-background-clip: text; background-clip: text; color: transparent; }
html[lang="zh-CN"] .giant-news { font-family: "ZCOOL QingKe HuangYou", "Noto Sans SC", sans-serif; font-style: normal; font-weight: 400; font-size: 432px; line-height: 1; }
@media (max-width: 1023px) { .giant-news { font-size: 150px; } html[lang="zh-CN"] .giant-news { font-size: 116px; } }
@media (min-width: 1024px) and (max-width: 1151px) { .giant-news { font-size: calc(75vw - 304px); line-height: 431px; } }

.focus { filter: blur(6px); animation: focus 9s linear infinite; }
.focus:hover { animation-play-state: paused; filter: blur(0); }
@keyframes focus { 0%, 22% { filter: blur(0); } 32%, 100% { filter: blur(6px); } }

.blob { background: #a1fea0; border-radius: 52% 48% 47% 53% / 55% 45% 55% 45%; }
.burst { position: absolute; top: 10px; left: max(calc(100% - 134px), calc(55vw + 68px)); width: min(230px, 59vw); height: min(230px, 59vw); border-radius: 50%; background: #a1fea0; }
@media (min-width: 1024px) { .burst { top: 0; left: max(calc(100% - 373px), 700px); width: 740px; height: 740px; } }
html[lang="zh-CN"] .bow-word { font-size: min(64px, 16.5vw); }
@media (min-width: 1024px) { html[lang="zh-CN"] .bow-word { font-size: min(64px, 5.4vw); } }
@media (prefers-reduced-motion: reduce) { .marquee, .play-ring, .focus { animation: none; } .focus { filter: blur(0); } }
*/

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { ArrowUpRight, ChevronDown, Instagram, Menu, MessageCircle, Play, Twitter, X, Youtube } from "lucide-react";

/* ---------------- Language (EN / 中文) ---------------- */

const ZH: Record<string, string> = {
    "About": "关于",
    "Builders": "开发者",
    "Careers": "招聘",
    "Ecosystem": "生态",
    "Start building": "开始构建",
    "Menu": "菜单",
    "Perigee home": "Perigee 首页",
    "Perigee is": "Perigee 就是",
    "on": "搭在",
    "Meridian's first VVM L2": "Meridian 上第一条 VVM 二层网络",
    "Bridge to Perigee": "跨链到 Perigee",
    "Build on Perigee": "在 Perigee 上构建",
    "Meridian's": "Meridian",
    "fastest": "最快的",
    "Layer 2": "二层网络",
    "Powered by": "由",
    "VVM": "VVM 驱动",
    "Play film": "播放影片",
    "Prioritize scale and UX": "把规模和体验放在第一位",
    "Velara's": "Velara 的",
    "speed": "速度",
    "The highest-throughput, production-proven execution environment in crypto, built for sustained TPS": "加密世界里吞吐量最高、经过生产验证的执行环境，为持续高 TPS 而生",
    "Learn more": "了解更多",
    "Build where the users and assets are": "去用户和资产所在的地方构建",
    "liquidity": "流动性",
    "Meridian holds $70B in stablecoins, $58B in TVL and the second-largest asset in crypto, MRD, with a market cap of $410B.": "Meridian 上有 700 亿美元稳定币、580 亿美元 TVL，以及市值 4100 亿美元、全加密第二大的资产 MRD。",
    "Push onchain": "把一切推上链",
    "with": "就用",
    "Defi": "Defi",
    "Gaming": "游戏",
    "Consumer": "消费应用",
    "$480B+": "4800 亿美元+",
    "Assets on Meridian": "Meridian 上的资产",
    "$0.0003": "0.0003 美元",
    "Est. transaction fee": "预估单笔手续费",
    "Onchain frameworks": "链上游戏框架",
    "Spin up on-chain games in days": "几天内上线一款链游",
    "Next-gen 2D engines": "新一代 2D 引擎",
    "Optimize for game quality and time to market": "为游戏品质和上线速度优化",
    "420K+": "42 万+",
    "Active Meridian addresses": "Meridian 活跃地址",
    "Existing identity layer": "现成的身份层",
    "Compatible with all ecosystems": "兼容所有生态",
    "Build": "构建",
    "Resources": "开发资源",
    "Perigee Network, a Meridian VVM L2, combines the best of Meridian and Velara. It's where the fastest execution environment meets the deepest liquidity.": "Perigee 网络是 Meridian 上的 VVM 二层，集 Meridian 与 Velara 之长：最快的执行环境，遇上最深的流动性。",
    "News": "新闻",
    "See all": "查看全部",
    "Announcements": "公告",
    "Updated $PRG tokenomics": "$PRG 代币经济更新",
    "PRG is the token of the Perigee network. We are announcing our updated tokenomics.": "PRG 是 Perigee 网络的代币，我们公布了更新后的代币经济模型。",
    "Everything Perigee (Ed. 12)": "Perigee 周报（第 12 期）",
    "Everything Perigee (Ed. 11)": "Perigee 周报（第 11 期）",
    "Everything Perigee (Ed. 10)": "Perigee 周报（第 10 期）",
    "Everything Perigee (Ed. 9)": "Perigee 周报（第 9 期）",
    "Everything Perigee (Ed. 8)": "Perigee 周报（第 8 期）",
    "Everything Perigee (Ed. 7)": "Perigee 周报（第 7 期）",
    "Everything Perigee (Ed. 6)": "Perigee 周报（第 6 期）",
    "Everything Perigee (Ed. 5)": "Perigee 周报（第 5 期）",
    "Everything Perigee (Ed. 4)": "Perigee 周报（第 4 期）",
    "Everything Perigee (Ed. 3)": "Perigee 周报（第 3 期）",
    "Everything Perigee (Ed. 2)": "Perigee 周报（第 2 期）",
    "Everything Perigee (Ed. 1)": "Perigee 周报（第 1 期）",
    "Perigee is Velara on Meridian, the best place for apps. The Everything Perigee newsletter keeps you up to date with the ecosystem.": "Perigee 是 Meridian 上的 Velara，最适合做应用的地方。Perigee 周报带你跟上生态的每一步。",
    "Mainnet upgrade: local fee markets": "主网升级：本地费用市场",
    "Hot accounts no longer price out the rest of the chain. Fees stay flat while one app spikes.": "热门账户不再挤占整条链，一个应用爆火时其他人的手续费依然平稳。",
    "$1M bug bounty is live": "100 万美元漏洞赏金上线",
    "Perigee Labs and an audit partner open a $1M bounty across the bridge, sequencer and prover.": "Perigee Labs 联合审计伙伴，面向跨链桥、排序器和证明器开放 100 万美元赏金。",
    "Creator program is open": "创作者计划开放申请",
    "Grants, co-marketing and office hours for teams shipping consumer apps on Perigee.": "为在 Perigee 上做消费应用的团队提供资助、联合推广和答疑时间。",
    "Perigee Labs raises $40M": "Perigee Labs 完成 4000 万美元融资",
    "A Series A led by Northline and Halcyon to scale the VVM rollup and its bridge.": "由 Northline 和 Halcyon 领投的 A 轮，用于扩展 VVM Rollup 及其跨链桥。",
    "Recording and notes from the monthly builder call: upgrades shipped, grants awarded and what comes next.": "每月开发者电话会的录音与纪要：已上线的升级、已发放的资助，以及接下来的计划。",
    "Backed by": "支持方",
    "Great investors": "优秀的投资机构",
    "& angels": "与天使投资人",
    "Perigee everything": "一切皆 Perigee",
    "Join the": "加入",
    "Community": "社区",
    "Blog": "博客",
    "Contact": "联系我们",
    "Terms": "条款",
    "Privacy policy": "隐私政策",
    "Cookie policy": "Cookie 政策",
    "Why Perigee?": "为什么选 Perigee？",
    "Onchain data": "链上数据",
    "Developer docs": "开发文档",
    "Brand kit": "品牌素材",
    "Hackathon": "黑客松",
    "( on )": "（搭在）",
    "© 2026 Perigee Labs": "© 2026 Perigee Labs",
    "Instagram": "Instagram",
    "YouTube": "YouTube",
    "Discord": "Discord",
    "X": "X",
    "Language": "语言",
    "Velara": "Velara",
    "Meridian": "Meridian",
    "Perigee": "Perigee"
  };
for (let n = 12; n >= 1; n--) ZH[`Everything Perigee (Ed. ${n})`] = `Perigee 周报（第 ${n} 期）`;
for (let n = 54; n >= 1; n--) ZH[`Community call #${n}`] = `社区电话会 #${n}`;

type Lang = "en" | "zh";
type T = (s: string) => string;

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
  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  };
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh" ? "Perigee — Meridian 上的 Velara" : "Perigee — Velara on Meridian";
  }, [lang]);
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  const base = "h-full rounded-[100px] px-3 font-display text-[12px] font-medium uppercase tracking-[0.13em] text-white transition-colors duration-300";
  return (
    <div role="group" aria-label={t("Language")} className="flex h-8 items-center rounded-[100px] border border-white p-[2px]">
      {(["en", "zh"] as const).map((l) => (
        <button key={l} type="button" data-lang={l} aria-pressed={lang === l} onClick={() => setLang(l)} className={`${base} ${lang === l ? "bg-white text-black" : ""}`}>
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

/* ---------------- Shared marks ---------------- */

const LETTERS: Record<string, string> = {
  P: "M11 100V11h32a22 22 0 0 1 0 44H11",
  E: "M62 11H11v89h51M11 55h41",
  R: "M11 100V11h32a22 22 0 0 1 0 44H11M40 55l24 45",
  I: "M35 11v89",
  G: "M62 11H11v89h51V58H40",
};

function Wordmark({ className, stretch, label }: { className?: string; stretch?: boolean; label?: string }) {
  return (
    <svg className={className} role={label ? "img" : undefined} aria-label={label} viewBox="0 0 660 100" preserveAspectRatio={stretch ? "none" : undefined} fill="none" stroke="currentColor" strokeWidth="22" strokeLinejoin="miter">
      <g transform="skewX(-12) translate(22 0)">
        <path d={LETTERS.P} />
        <path transform="translate(90 0)" d={LETTERS.E} />
        <path transform="translate(180 0)" d={LETTERS.R} />
        <path transform="translate(270 0)" d={LETTERS.I} />
        <path transform="translate(340 0)" d={LETTERS.G} />
        <path transform="translate(430 0)" d={LETTERS.E} />
        <path transform="translate(520 0)" d={LETTERS.E} />
      </g>
    </svg>
  );
}

const pill = "h-[41px] items-center justify-center rounded-[100px] px-[18px] text-[12px] font-medium uppercase tracking-[0.13em] transition-colors duration-300";
const fade = "hover:opacity-70 transition-opacity duration-200";

function Socials({ size, className }: { size: number; className: string }) {
  const t = useT();
  const icons = [
    { Icon: Instagram, label: "Instagram" },
    { Icon: Youtube, label: "YouTube" },
    { Icon: MessageCircle, label: "Discord" },
    { Icon: Twitter, label: "X" },
  ];
  return (
    <div className={className}>
      {icons.map(({ Icon, label }) => (
        <a key={label} href="#" aria-label={t(label)} className={fade}>
          <Icon size={size} />
        </a>
      ))}
    </div>
  );
}

/* ---------------- Nav ---------------- */

function Nav() {
  const t = useT();
  const [solid, setSolid] = useState(false);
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
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <nav className={`fixed inset-x-0 top-0 z-50 flex h-[71px] lg:h-[65px] items-center justify-between px-5 lg:px-9 transition-colors duration-300 ${solid || open ? "bg-black" : ""}`}>
      <div className="hidden lg:flex items-center gap-7 text-[12px] font-medium uppercase tracking-[0.13em] text-white">
        <a href="#" className={`flex items-center gap-1 ${fade}`}>{t("About")} <ChevronDown size={12} /></a>
        <a href="#" className={`flex items-center gap-1 ${fade}`}>{t("Builders")} <ChevronDown size={12} /></a>
        <a href="#" className={fade}>{t("Careers")}</a>
        <a href="#" className={fade}>{t("Ecosystem")}</a>
      </div>
      <a href="#" aria-label={t("Perigee home")} className="lg:absolute lg:left-1/2 lg:-translate-x-1/2 text-white">
        <Wordmark className="h-5 w-auto" />
      </a>
      <div className="flex items-center gap-4">
        <Socials size={18} className="hidden lg:flex items-center gap-[10px] text-white" />
        <LanguageSwitch />
        <a href="#" className={`hidden lg:inline-flex ${pill} bg-white text-black hover:bg-accent`}>{t("Start building")}</a>
        <button ref={button} type="button" aria-label={t("Menu")} aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)} className="-mr-2.5 flex size-11 items-center justify-center text-white lg:hidden">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <div id="site-menu" className="absolute inset-x-0 top-full max-h-[calc(100dvh-100%)] overflow-y-auto border-t border-white/20 bg-black px-5 pb-8 text-white lg:hidden">
          {["About", "Builders", "Careers", "Ecosystem"].map((l) => (
            <a key={l} href="#" onClick={() => setOpen(false)} className="block border-b border-white/20 py-5 text-[32px] font-bold uppercase leading-none tracking-[-0.03em]">{t(l)}</a>
          ))}
          <a href="#" onClick={() => setOpen(false)} className={`mt-6 inline-flex ${pill} bg-white text-black hover:bg-accent`}>{t("Start building")}</a>
        </div>
      )}
    </nav>
  );
}

/* ---------------- Hero ---------------- */

const stagger: Variants = { show: { transition: { staggerChildren: 0.08 } } };
const rise: Variants = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } };

const clouds = [
  { left: -120, bottom: -140, width: 520, height: 360 },
  { left: 220, bottom: -60, width: 260, height: 190 },
  { left: 60, bottom: -30, width: 200, height: 120 },
];

function Hero() {
  const t = useT();
  const reduce = useReducedMotion();
  const big = "block font-display text-[72px] lg:text-[182px] font-bold leading-[0.8] tracking-[-0.03em] uppercase";
  const mono = "font-mono text-[12px] lg:text-[18px] uppercase tracking-[0.2em] text-white";
  const heroBtn = "inline-flex h-[50px] lg:h-[41px] items-center justify-center gap-1 rounded-[100px] px-[18px] text-[16px] lg:text-[12px] font-medium uppercase tracking-[0.13em] text-black transition-colors duration-300";
  return (
    <header className="relative flex h-[618px] lg:h-[900px] items-start overflow-hidden bg-black pt-[88px] lg:pt-32">
      <div className="stars" />
      <div className="corona" />
      {clouds.map((c, i) => (
        <div key={`l${i}`} className="cloud hidden lg:block" style={{ left: c.left, bottom: c.bottom, width: c.width, height: c.height }} />
      ))}
      {clouds.map((c, i) => (
        <div key={`r${i}`} className="cloud hidden lg:block" style={{ right: c.left, bottom: c.bottom, width: c.width, height: c.height }} />
      ))}
      <div className="cloud-row lg:hidden">
        {[110, 70, 40, 70, 110].map((h, i) => (
          <span key={i} style={{ height: h }} />
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-0 h-10 bg-accent border-t-[3px] border-black" />

      <motion.div
        className="relative z-10 mx-auto w-full max-w-[1400px] px-5 lg:px-9 text-center"
        initial={reduce ? false : "hidden"}
        animate="show"
        variants={stagger}
      >
        <motion.div variants={rise} className={mono}>{t("Perigee is")}</motion.div>
        <h1 className="h-display mt-4 font-serif font-thin text-[44.8px] lg:text-[88px] leading-none">
          <motion.span variants={rise} className={big}>{t("Velara")}</motion.span>
          <motion.span variants={rise} className="serif-thin block text-[64px] lg:text-[120px] leading-[0.8] tracking-[-0.04em] uppercase">{t("on")}</motion.span>
          <motion.span variants={rise} className={big}>{t("Meridian")}</motion.span>
        </h1>
        <motion.div variants={rise} className={`mt-7 ${mono}`}>{t("Meridian's first VVM L2")}</motion.div>
        <motion.div variants={rise} className="mt-7 flex w-full flex-col items-stretch justify-center gap-4 lg:flex-row lg:items-center lg:gap-4">
          <a href="#" className={`${heroBtn} bg-white hover:bg-accent`}>{t("Bridge to Perigee")} <ArrowUpRight size={12} /></a>
          <a href="#" className={`${heroBtn} bg-accent hover:bg-white`}>{t("Build on Perigee")}</a>
        </motion.div>
      </motion.div>
    </header>
  );
}

/* ---------------- Marquee ---------------- */

function Marquee() {
  const t = useT();
  const word = "flex items-center whitespace-nowrap text-[24px] lg:text-[44px] font-bold leading-none tracking-[-0.02em] uppercase";
  const divider = <span className="mx-12 h-px w-[84px] shrink-0 bg-black" />;
  const group = (k: number) => (
    <span key={k} className="contents">
      <span className={word}>{t("Meridian's")} <i className="serif-thin not-italic mx-2 normal-case">{t("fastest")}</i> {t("Layer 2")}</span>
      {divider}
      <span className={word}>{t("Powered by")} <i className="serif-thin not-italic ml-2">{t("VVM")}</i></span>
      {divider}
    </span>
  );
  const track = [0, 1, 2].map(group);
  return (
    <section className="flex h-[70px] lg:h-[84px] items-center overflow-hidden bg-white text-black">
      <div className="marquee">
        <div className="flex shrink-0 items-center">{track}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">{track}</div>
      </div>
    </section>
  );
}

/* ---------------- Video ---------------- */

function Film() {
  const t = useT();
  const ref = useRef<HTMLVideoElement>(null);
  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) void v.play();
    else v.pause();
  };
  return (
    <section className="bg-black py-6">
      <div className="relative aspect-video w-full overflow-hidden">
        <video
          ref={ref}
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover"
          src="https://assets.mixkit.co/videos/20055/20055-720.mp4"
          poster="https://assets.mixkit.co/videos/20055/20055-thumb-720-0.jpg"
        />
        <button
          type="button"
          aria-label={t("Play film")}
          onClick={toggle}
          className={`absolute left-1/2 top-1/2 flex size-[120px] lg:size-[173px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white text-white ${fade}`}
        >
          <span className="play-ring" />
          <Play fill="currentColor" className="size-8 lg:size-14" />
        </button>
      </div>
    </section>
  );
}

/* ---------------- Chain bento ---------------- */

function TextCell({ eyebrow, word, serif, copy, className = "" }: { eyebrow: string; word: string; serif: string; copy: string; className?: string }) {
  const t = useT();
  return (
    <div className={`flex flex-col bg-accent px-5 py-10 text-black lg:min-h-[720px] lg:px-[52px] lg:pr-[140px] lg:py-[60px] ${className}`}>
      <div className="text-[12px] lg:text-[16px] font-medium uppercase tracking-[0.2em]">{t(eyebrow)}</div>
      <h2 className="h-display mt-6 lg:mt-[92px] text-[48px] lg:text-[120px] font-bold leading-[0.9] tracking-[-0.03em] uppercase">
        {t(word)} <span className="serif-thin block leading-[0.8] tracking-[-0.04em]">{t(serif)}</span>
      </h2>
      <div className="mt-8 lg:mt-[108px] font-mono text-[12px] lg:text-[16px] uppercase leading-[18.75px] lg:leading-[25px]">{t(copy)}</div>
      <a href="#" className={`mt-6 lg:mt-10 inline-flex w-fit ${pill} bg-black text-white hover:bg-white hover:text-black`}>{t("Learn more")}</a>
    </div>
  );
}

const logoCell = "block h-[273px] w-full bg-white p-[36px] lg:h-0 lg:min-h-full lg:p-[185px]";

function Bento() {
  const t = useT();
  return (
    <section className="grid grid-cols-1 gap-px bg-black lg:grid-cols-2">
      <TextCell
        eyebrow="Prioritize scale and UX"
        word="Velara's"
        serif="speed"
        copy="The highest-throughput, production-proven execution environment in crypto, built for sustained TPS"
      />
      <svg viewBox="0 0 360 360" className={logoCell} role="img" aria-label={t("Velara")}>
          <polygon points="30,70 92,70 198,290 150,290" fill="#a1fea0" />
          <polygon points="268,70 330,70 210,290 162,290" fill="#a1fea0" />
          <rect x="150" y="300" width="60" height="30" fill="#000000" />
      </svg>
      <svg viewBox="0 0 360 360" className={`order-4 lg:order-none ${logoCell}`} fill="none" role="img" aria-label={t("Meridian")}>
          <polygon points="180,20 318,100 318,260 180,340 42,260 42,100" fill="#a1fea0" />
          <ellipse cx="180" cy="180" rx="60" ry="150" stroke="#000000" strokeWidth="4" />
          <line x1="42" y1="180" x2="318" y2="180" stroke="#000000" strokeWidth="4" />
      </svg>
      <TextCell
        className="order-3 lg:order-none"
        eyebrow="Build where the users and assets are"
        word="Meridian's"
        serif="liquidity"
        copy="Meridian holds $70B in stablecoins, $58B in TVL and the second-largest asset in crypto, MRD, with a market cap of $410B."
      />
    </section>
  );
}

/* ---------------- Push ---------------- */

function Push() {
  const t = useT();
  return (
    <section className="relative flex items-start lg:block h-[249px] lg:h-[460px] overflow-hidden bg-white px-5 py-10 text-black lg:px-[52px] lg:py-[120px]">
      <h2 className="h-display text-[min(48px,12.3vw)] lg:text-[120px] font-bold leading-[0.9] tracking-[-0.03em] uppercase">
        {t("Push onchain")}
        <br />
        <span className="serif-thin tracking-[-0.04em]">{t("with")}</span> {t("Perigee")}
      </h2>
      <div className="burst">
        <svg viewBox="0 0 740 740" className="h-full w-full" fill="none" stroke="#ffffff" strokeWidth="6" strokeLinecap="round">
          <path d="M250 230 L150 90 M250 230 L330 60 M250 230 L420 170 M250 230 L440 320 M250 230 L300 440 M250 230 L140 400 M250 230 L60 250 M250 230 L420 450" />
        </svg>
      </div>
    </section>
  );
}

/* ---------------- Stats ---------------- */

const statCols = [
  { word: "Defi", stats: [["$480B+", "Assets on Meridian"], ["$0.0003", "Est. transaction fee"]] },
  { word: "Gaming", stats: [["Onchain frameworks", "Spin up on-chain games in days"], ["Next-gen 2D engines", "Optimize for game quality and time to market"]] },
  { word: "Consumer", stats: [["420K+", "Active Meridian addresses"], ["Existing identity layer", "Compatible with all ecosystems"]] },
];

function Stats() {
  const t = useT();
  return (
    <section className="grid grid-cols-1 gap-px bg-black lg:grid-cols-3">
      {statCols.map((col) => (
        <div key={col.word} className="flex flex-col bg-white text-black">
          <div className="flex h-[166px] lg:h-[256px] items-center justify-center px-4 pb-2 pt-6 lg:pb-10 lg:pt-16">
            <div className="relative flex h-[152px] w-full max-w-[447px] items-center justify-center">
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 447 152" fill="none" stroke="#000000" strokeWidth="1">
                <path d="M70 2C18 38 18 114 70 150" />
                <path d="M377 2c52 36 52 112 0 148" />
              </svg>
              <span className="bow-word serif-thin relative text-[64px] italic leading-[1.125] tracking-[-0.06em]">{t(col.word)}</span>
            </div>
          </div>
          {col.stats.map(([title, copy], i) => (
            <div key={title} className={`min-h-[160px] lg:min-h-[200px] px-4 text-center ${i === 0 ? "pt-6 lg:pt-12" : "pt-4 lg:pt-10"}`}>
              <h3 className="text-[32px] lg:text-[48px] font-bold leading-[1.2] tracking-[-0.03em] uppercase">{t(title)}</h3>
              <div className="mt-[15px] font-mono text-[12px] lg:text-[16px] uppercase leading-[25px]">{t(copy)}</div>
            </div>
          ))}
        </div>
      ))}
    </section>
  );
}

/* ---------------- Build ---------------- */

function Build() {
  const t = useT();
  return (
    <section className="grid grid-cols-1 gap-4 bg-white px-5 py-6 text-black lg:grid-cols-2 lg:px-[52px]">
      <div className="flex flex-col items-center justify-center text-center lg:items-start lg:text-left">
        <div role="heading" aria-level={2} className="h-display text-[64px] lg:text-[120px] font-bold leading-[0.9] tracking-[-0.03em] uppercase">
          {t("Build")}
          <span className="serif-thin block leading-[0.8] tracking-[-0.04em]">{t("on")}</span>
          {t("Perigee")}
        </div>
        <a
          href="#"
          className="mt-6 lg:mt-10 inline-flex h-[70px] w-full lg:w-auto items-center justify-center rounded-[100px] bg-accent px-10 text-[16px] font-medium uppercase tracking-[0.13em] text-black transition-colors duration-300 hover:bg-white hover:outline hover:outline-1 hover:outline-black"
        >
          {t("Resources")}
        </a>
      </div>
      <div className="flex items-center justify-center">
        <div className="blob flex h-[520px] w-full lg:h-[620px] lg:w-[660px] items-center justify-center p-10">
          <div className="max-w-[448px] text-center font-mono text-[12px] lg:text-[16px] uppercase leading-[18.75px] lg:leading-[25px]">
            {t("Perigee Network, a Meridian VVM L2, combines the best of Meridian and Velara. It's where the fastest execution environment meets the deepest liquidity.")}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- News ---------------- */

const ED = "Perigee is Velara on Meridian, the best place for apps. The Everything Perigee newsletter keeps you up to date with the ecosystem.";
const CALL = "Recording and notes from the monthly builder call: upgrades shipped, grants awarded and what comes next.";

const news: [string, string, string][] = [
  ["9.6.2026", "Updated $PRG tokenomics", "PRG is the token of the Perigee network. We are announcing our updated tokenomics."],
  ["17.7.2025", "Everything Perigee (Ed. 12)", ED],
  ["1.7.2025", "Everything Perigee (Ed. 11)", ED],
  ["12.6.2025", "Mainnet upgrade: local fee markets", "Hot accounts no longer price out the rest of the chain. Fees stay flat while one app spikes."],
  ["28.5.2025", "$1M bug bounty is live", "Perigee Labs and an audit partner open a $1M bounty across the bridge, sequencer and prover."],
  ["9.5.2025", "Creator program is open", "Grants, co-marketing and office hours for teams shipping consumer apps on Perigee."],
  ["22.4.2025", "Perigee Labs raises $40M", "A Series A led by Northline and Halcyon to scale the VVM rollup and its bridge."],
  ["3.4.2025", "Everything Perigee (Ed. 10)", ED],
  ...Array.from({ length: 9 }, (_, i): [string, string, string] => ["1.3.2025", `Everything Perigee (Ed. ${9 - i})`, ED]),
  ...Array.from({ length: 54 }, (_, i): [string, string, string] => ["1.3.2025", `Community call #${54 - i}`, CALL]),
];

function News() {
  const t = useT();
  return (
    <section className="bg-black px-5 pb-[72px] pt-[88px] text-white lg:px-9 lg:pt-[150px]">
      <div className="mx-auto max-w-[1400px]">
        <div className="relative h-[116px] lg:h-[432px] overflow-hidden text-center">
          <div className="giant-news select-none">{t("News")}</div>
          <a href="#" className={`absolute bottom-0 right-0 hidden lg:inline-flex ${pill} bg-white text-black hover:bg-accent`}>{t("See all")}</a>
        </div>
        <div className="flex flex-col gap-5 pb-2 lg:flex-row lg:overflow-x-auto [scrollbar-width:none]">
          {news.map(([date, title, excerpt], i) => (
            <a
              key={title}
              href="#"
              className={`${i > 2 ? "hidden lg:flex" : "flex"} h-[240px] w-full lg:h-[320px] lg:w-[380px] shrink-0 flex-col justify-between rounded-[25px] border border-black bg-white p-6 lg:p-8 text-black transition-opacity duration-200 hover:opacity-80`}
            >
              <div className="flex items-center justify-between font-mono text-[12px] uppercase leading-[19.2px]">
                <span className="flex items-center gap-2 opacity-70">
                  <svg className="size-2" viewBox="0 0 8 8" fill="#a1fea0">
                    <circle cx="4" cy="4" r="4" />
                  </svg>
                  {t("Announcements")}
                </span>
                <span className="opacity-40">{date}</span>
              </div>
              <div>
                <h3 className="serif-thin text-[20px] lg:text-[24px] leading-[1.16] tracking-[-0.03em]">{t(title)}</h3>
                <p className="mt-2 font-mono text-[12px] uppercase leading-[19.2px]">{t(excerpt)}</p>
              </div>
            </a>
          ))}
        </div>
        <div className="mt-5 flex justify-center lg:hidden">
          <a href="#" className={`inline-flex ${pill} bg-accent text-black hover:bg-white`}>{t("See all")}</a>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Investors ---------------- */

const investors = ["Northline", "Halcyon", "Tern Capital", "Oriel Ventures", "Basalt", "Quill Labs", "Ada Kerr", "Tomas Reyes", "Lin Okafor"];
const checker = [[0, 0], [16, 0], [32, 0], [8, 8], [24, 8], [0, 16], [16, 16], [32, 16], [8, 26], [24, 26]];

function Investors() {
  const t = useT();
  return (
    <section className="bg-white py-6 text-black">
      <h2 className="text-center font-mono text-[16px] uppercase tracking-[0.2em] leading-[25px]">
        {t("Backed by")}
        <span className="h-display mt-2 block font-display text-[40px] lg:text-[80px] font-bold leading-[0.8] tracking-[-0.02em]">
          {t("Great investors")}
          <br />
          {t("& angels")}
        </span>
      </h2>
      <svg className="mx-auto mt-4 block" viewBox="0 0 46 34" width="46" height="34" fill="#000000">
        {checker.map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="8" height="8" />
        ))}
      </svg>
      <div className="mt-[70px] grid grid-cols-1 gap-6 px-5 md:grid-cols-2 lg:grid-cols-3 lg:px-0">
        {investors.map((name, i) => (
          <div key={name} className="relative flex h-[152px] items-center justify-center">
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 464 152" fill="none" stroke="#000000" strokeWidth="1" preserveAspectRatio="none">
              <path d="M72 2C18 38 18 114 72 150" />
              <path d="M392 2c54 36 54 112 0 148" />
            </svg>
            <span className="focus serif-thin relative text-[46px] leading-none tracking-[-0.01em]" style={{ animationDelay: `${i}s` }}>
              {t(name)}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- CTA ---------------- */

function Cta() {
  const t = useT();
  return (
    <section className="flex h-[540px] lg:h-[640px] flex-col items-center justify-center bg-black px-5 text-center text-white">
      <div className="font-mono text-[16px] uppercase tracking-[0.2em] leading-[25px]">{t("Perigee everything")}</div>
      <h2 className="h-display mt-4 text-[64px] lg:text-[96px] font-bold leading-[0.83] tracking-[-0.03em] uppercase">{t("Join the")}</h2>
      <div className="my-6 flex items-center justify-center gap-0 text-accent" role="img" aria-label={t("Perigee")}>
        {"PERIGEE".split("").map((c, i) => (
          <svg key={i} className="h-[40px] w-[44px] lg:h-[72px] lg:w-[96px]" viewBox="0 0 92 100" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="22" strokeLinejoin="miter">
            <g transform="skewX(-12) translate(18 0)">
              <path d={LETTERS[c]} />
            </g>
          </svg>
        ))}
      </div>
      <div className="h-display text-[64px] lg:text-[96px] font-bold leading-[0.83] tracking-[-0.03em] uppercase">{t("Community")}</div>
      <div className="mt-14 flex items-center justify-center gap-8 text-accent">
        <a href="#" aria-label={t("X")} className={fade}><Twitter size={32} /></a>
        <a href="#" aria-label={t("Discord")} className={fade}><MessageCircle size={32} /></a>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */

const footCols = [
  ["Blog", "Contact", "Terms", "Privacy policy", "Cookie policy"],
  ["Why Perigee?", "Careers", "Onchain data", "Developer docs", "Brand kit", "Hackathon"],
];

function Footer() {
  const t = useT();
  return (
    <footer className="bg-accent p-5 text-black lg:p-12">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-9">
        {footCols.map((col, i) => (
          <div key={i} className="flex flex-col gap-[2px] text-[12px] font-bold uppercase tracking-[0.13em] leading-[19px]">
            {col.map((l) => (
              <a key={l} href="#" className={fade}>{t(l)}</a>
            ))}
          </div>
        ))}
        <div className="col-span-2 lg:col-span-7 flex flex-col items-start lg:items-end gap-4">
          <div className="text-[24px] lg:text-[32px] font-bold leading-none tracking-[-0.03em] uppercase">
            {t("Velara")} <span className="serif-thin normal-case tracking-[-0.03em]">{t("( on )")}</span> {t("Meridian")}
          </div>
          <Socials size={24} className="flex items-center gap-4" />
          <div className="font-mono text-[12px] uppercase">{t("© 2026 Perigee Labs")}</div>
        </div>
      </div>
      <Wordmark stretch label={t("Perigee")} className="mt-10 lg:mt-12 block h-[64px] w-full lg:h-[144px]" />
    </footer>
  );
}

/* ---------------- App ---------------- */

export default function App() {
  return (
    <LangProvider>
      <main className="relative min-h-screen bg-background text-foreground font-display">
        <Nav />
        <Hero />
        <Marquee />
        <Film />
        <Marquee />
        <Bento />
        <Push />
        <Stats />
        <Build />
        <News />
        <Investors />
        <Cta />
        <Footer />
      </main>
    </LangProvider>
  );
}
