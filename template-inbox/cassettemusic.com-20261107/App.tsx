/* index.css
@import url("https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@125,900&family=DM+Mono:wght@400&family=DM+Sans:wght@400;700&family=Noto+Sans+SC:wght@400;700&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "DM Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "DM Mono", "Noto Sans SC", ui-monospace, monospace;
  --font-display: "Archivo", "Noto Sans SC", sans-serif;
  --color-ink: #19181a;
  --color-cream: #f5f4f0;
  --color-sand: #d9d7ce;
  --color-line: #272727;
  --color-yellow: #f0e226;
  --color-blue: #2896f3;
  --color-pink: #fac4f0;
  --color-tangerine: #ff8461;
  --color-green: #0db55b;
}
html { background: #19181a; color: #f5f4f0; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
body { margin: 0; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] h1, html[lang="zh-CN"] h2 { line-height: 1.3 !important; }
.font-display { font-stretch: 125%; }

.grain { position: relative; isolation: isolate; }
.grain::after { content: ""; position: absolute; inset: 0; pointer-events: none; z-index: 1; opacity: 0.45; mix-blend-mode: multiply;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1.7 -0.6'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>"); }
.dust::before { content: ""; position: absolute; inset: 0; pointer-events: none; opacity: 0.18;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='260' height='260'><filter id='d'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='1' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 2.2 -1.55'/></filter><rect width='100%' height='100%' filter='url(%23d)'/></svg>"); }
.halftone { background-image: radial-gradient(rgba(25, 24, 26, 0.5) 1px, transparent 1.5px); background-size: 4px 4px; }
.torn-right { clip-path: polygon(0 0, 100% 0, 96% 7%, 99% 14%, 95% 23%, 98% 31%, 93% 42%, 97% 53%, 92% 63%, 96% 74%, 91% 86%, 95% 100%, 0 100%); }
.torn-paper { clip-path: polygon(0 6%, 18% 0, 41% 5%, 63% 1%, 100% 4%, 97% 34%, 100% 61%, 96% 100%, 70% 95%, 44% 100%, 21% 94%, 0 98%, 3% 62%, 0 31%); }
.ruled-red { background-color: #f5f4f0; background-image: repeating-linear-gradient(180deg, transparent 0 9px, #ff8461 9px 11px); }
.ruled-blue { background-color: #f5f4f0; background-image: repeating-linear-gradient(90deg, transparent 0 7px, #2896f3 7px 8px); }
.rings { background-image: repeating-radial-gradient(circle at 50% 44%, rgba(245, 244, 240, 0.035) 0 70px, transparent 70px 140px); }
.vertical { writing-mode: vertical-rl; }
@keyframes rotate-left { to { transform: rotate(-360deg); } }
.spin-left { animation: rotate-left 8s linear infinite; }
.eq-col { clip-path: inset(52.7% 0 0 0); animation: eq-a 2.4s steps(1) infinite; }
@keyframes eq-a { 0% { clip-path: inset(52.7% 0 0 0); } 25% { clip-path: inset(17.6% 0 0 0); } 50% { clip-path: inset(35.1% 0 0 0); } 75% { clip-path: inset(0 0 0 0); } }
@keyframes eq-b { 0% { clip-path: inset(17.6% 0 0 0); } 25% { clip-path: inset(52.7% 0 0 0); } 50% { clip-path: inset(0 0 0 0); } 75% { clip-path: inset(35.1% 0 0 0); } }
@keyframes eq-c { 0% { clip-path: inset(35.1% 0 0 0); } 25% { clip-path: inset(0 0 0 0); } 50% { clip-path: inset(70.2% 0 0 0); } 75% { clip-path: inset(17.6% 0 0 0); } }
.eq-b { animation-name: eq-b; animation-duration: 2s; }
.eq-c { animation-name: eq-c; animation-duration: 2.8s; }
.lang-btn { height: 24px; padding: 0 9px; border-radius: 100vh; border: 1px solid #f0e226; background: transparent; color: #f0e226;
  font: 400 12.5px/1 "DM Mono", "Noto Sans SC", monospace; text-transform: uppercase; cursor: pointer; transition: background-color 0.2s ease, color 0.2s ease; }
.lang-btn[aria-pressed="true"] { background: #f0e226; color: #000000; }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }

*/

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, AudioLines, Copyright, Disc3, Hand, Zap, type LucideIcon } from "lucide-react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Spindle — Sound Curation Studio": "Spindle — 空间声音策划工作室",
  "About": "关于",
  "Clients": "客户",
  "Team": "团队",
  "Services": "服务",
  "Contact": "联系",
  "Ethos": "理念",
  "Chicago": "芝加哥",
  "Miami": "迈阿密",
  "Berlin": "柏林",
  "Tokyo": "东京",
  "Menu": "菜单",
  "Music that sounds like you.": "让音乐，听起来就是你。",
  "About Spindle": "关于 Spindle",
  "A sound curation studio": "空间声音策划工作室",
  "Spindle tunes how brands are heard and remembered.": "Spindle 调校品牌被听见、被记住的方式。",
  "Playlists play it safe. We play it on purpose.": "算法歌单求稳，我们每一首都有用意。",
  "As a sound curation studio, our hand-built mixes give rooms a pulse. They set the pace, frame the moments that matter, and make places easy to remember.": "作为空间声音策划工作室，我们手工编排的曲目让空间有了心跳：定下节奏，衬托关键时刻，让一个地方叫人过耳不忘。",
  "Every set we build is picked by people, not feeds, to shift the mood and lift the visit. Our team spans three continents and brings years of work in records, hotels, interiors and brand strategy.": "每一套曲目都由真人挑选，而不是信息流推送，为的是调动情绪、提升到访体验。我们的团队分布在三大洲，在唱片、酒店、室内设计和品牌策略领域都有多年经验。",
  "That holds for any kind of room. Lobbies, dining rooms, flagship stores, spas, co-working floors, private clubs and more. We treat sound as a load-bearing part of how a space tells its story.": "无论什么空间都一样：大堂、餐厅、旗舰店、水疗馆、联合办公楼层、私人会所……我们把声音当作空间讲故事时承重的那一部分。",
  "Because it is not only about how the music sounds — it is about what the room becomes.": "因为重要的不只是音乐好不好听，而是空间因它变成了什么样。",
  "Why we listen": "我们为何倾听",
  "Our": "我们的",
  "Trusted by brands that know every note counts.": "懂得每个音符都重要的品牌，选择了我们。",
  "Crate diggers, brand builders and room tuners. The right ears for every room.": "淘碟人、品牌建设者、空间调音师——每个空间都配得上对的耳朵。",
  "Founder & Managing Director": "创始人兼董事总经理",
  "Mara has spent twenty years working out how music moves through a room. Before founding Spindle she ran brand partnerships for boutique hotel groups, late-night restaurants and members' clubs on two coasts. A former radio host and lifelong crate digger, she started her first background-music venture in 2011 and later sold it to a European audio firm, where she led North American operations for six years. In 2020 she started Spindle to build the studio she always wanted to hire — one that treats music as part of the design, identity and feeling of a space, not just noise in the background. She has seen enough rooms to know what works and what does not. That is what makes Spindle different.": "Mara 用了二十年琢磨音乐如何在空间里流动。创办 Spindle 之前，她在美国东西海岸为精品酒店集团、深夜餐厅和会员制会所负责品牌合作。她当过电台主持，也是资深淘碟人，2011 年创办了第一家背景音乐公司，后来将其出售给一家欧洲音频企业，并在那里主管北美业务六年。2020 年，她创办了 Spindle，做一家她自己一直想聘请的工作室：把音乐当作空间设计、品牌识别和氛围的一部分，而不只是背景噪音。她见过足够多的空间，知道什么管用、什么不管用。这正是 Spindle 的不同之处。",
  "Head of Product & Partner": "产品负责人兼合伙人",
  "Director of Operations": "运营总监",
  "Director of Music Programming": "音乐编排总监",
  "Product Engineer": "产品工程师",
  "Client Experience Lead": "客户体验负责人",
  "Senior Music Curator": "资深音乐策划",
  "Music Operations Coordinator": "音乐运营协调",
  "Board": "董事会",
  "Investor & Advisor": "投资人兼顾问",
  "Touring DJ & Producer": "巡演 DJ 兼制作人",
  "Sonic Identity Pioneer": "声音品牌先行者",
  "Engineering Advisor": "工程顾问",
  "We don’t “autoplay.”": "我们不搞“自动播放”。",
  "We give your room its soundtrack.": "我们为你的空间配上专属原声。",
  "Made-to-Measure Playlists": "量身定制的歌单",
  "Your sound, cut to fit.": "你的声音，按尺寸裁剪。",
  "Licensing, Handled": "版权，全部搞定",
  "Cleared for business. Zero legal noise.": "商用授权齐全，没有法律杂音。",
  "Playback That Never Drops": "从不掉线的播放",
  "Our own players, tuned for real rooms.": "自研播放设备，为真实空间调校。",
  "Steady, seamless and quietly reliable.": "稳定、无缝，默默可靠。",
  "Control in One Tap": "一点即控",
  "One app to see what is on.": "一个应用，随时看到正在播放什么。",
  "Love it or skip it — we adjust, refine, repeat.": "喜欢就留，不喜欢就跳——我们调整、打磨、再来。",
  "Real People, Around the Clock": "真人服务，全天候在线",
  "Support that speaks music, day and night.": "懂音乐的技术支持，日夜都在。",
  "Us": "我们",
  "Every visit begins with what people hear.": "每一次到访，都从耳朵开始。",
  "© 2026 Spindle Sound LLC": "© 2026 Spindle Sound LLC",
  "Built in-house in Chicago": "芝加哥团队自主设计开发",
  "Main": "主导航",
  "Spindle home": "Spindle 首页",
  "Language": "语言",
  "Open menu": "打开菜单"
};

const TITLE = "Spindle — Sound Curation Studio";

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });

function LangProvider({ children }: { children: ReactNode }) {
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
    document.title = lang === "zh" ? ZH[TITLE] : TITLE;
  }, [lang]);
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

function useT(): T {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
}

// ---------- data ----------
const NAV = [
  { label: "About", href: "#about" },
  { label: "Clients", href: "#clients" },
  { label: "Team", href: "#team" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
  { label: "Ethos", href: "#about" },
];
const CITIES = ["Chicago", "Miami", "Berlin", "Tokyo"];
const EQ = [
  { cls: "eq-col", delay: "-0.4s" },
  { cls: "eq-col eq-b", delay: "-1.1s" },
  { cls: "eq-col eq-c", delay: "-0.2s" },
  { cls: "eq-col", delay: "-1.6s" },
  { cls: "eq-col eq-b", delay: "-0.6s" },
  { cls: "eq-col eq-c", delay: "-2.1s" },
  { cls: "eq-col", delay: "-1.3s" },
  { cls: "eq-col eq-b", delay: "-0.9s" },
];
const ABOUT_PARAGRAPHS = [
  "Playlists play it safe. We play it on purpose.",
  "As a sound curation studio, our hand-built mixes give rooms a pulse. They set the pace, frame the moments that matter, and make places easy to remember.",
  "Every set we build is picked by people, not feeds, to shift the mood and lift the visit. Our team spans three continents and brings years of work in records, hotels, interiors and brand strategy.",
  "That holds for any kind of room. Lobbies, dining rooms, flagship stores, spas, co-working floors, private clubs and more. We treat sound as a load-bearing part of how a space tells its story.",
  "Because it is not only about how the music sounds — it is about what the room becomes.",
];
const TEAM = [
  ["Teo Marchetti", "Head of Product & Partner"],
  ["Priya Valdes", "Director of Operations"],
  ["Jonah Okafor", "Director of Music Programming"],
  ["Lucía Brandt", "Product Engineer"],
  ["Hana Morrow", "Client Experience Lead"],
  ["Felix Durand", "Senior Music Curator"],
  ["Ivy Castellanos", "Music Operations Coordinator"],
];
const BOARD = [
  ["Rowan Achebe", "Investor & Advisor"],
  ["Dell Hargrove", "Touring DJ & Producer"],
  ["Simone Krall", "Sonic Identity Pioneer"],
  ["Arlo Pennington", "Engineering Advisor"],
];
const FOUNDER_BIO =
  "Mara has spent twenty years working out how music moves through a room. Before founding Spindle she ran brand partnerships for boutique hotel groups, late-night restaurants and members' clubs on two coasts. A former radio host and lifelong crate digger, she started her first background-music venture in 2011 and later sold it to a European audio firm, where she led North American operations for six years. In 2020 she started Spindle to build the studio she always wanted to hire — one that treats music as part of the design, identity and feeling of a space, not just noise in the background. She has seen enough rooms to know what works and what does not. That is what makes Spindle different.";
const SERVICES: { bg: string; Icon: LucideIcon; title: string; lines: string[] }[] = [
  { bg: "bg-yellow", Icon: Disc3, title: "Made-to-Measure Playlists", lines: ["Your sound, cut to fit."] },
  { bg: "bg-blue", Icon: Copyright, title: "Licensing, Handled", lines: ["Cleared for business. Zero legal noise."] },
  { bg: "bg-pink", Icon: AudioLines, title: "Playback That Never Drops", lines: ["Our own players, tuned for real rooms.", "Steady, seamless and quietly reliable."] },
  { bg: "bg-tangerine", Icon: Zap, title: "Control in One Tap", lines: ["One app to see what is on.", "Love it or skip it — we adjust, refine, repeat."] },
  { bg: "bg-green", Icon: Hand, title: "Real People, Around the Clock", lines: ["Support that speaks music, day and night."] },
];
const CONTACTS = [
  { label: "hello@spindle.example", href: "mailto:hello@spindle.example" },
  { label: "+1 555 014 2290", href: "tel:+15550142290" },
  { label: "LinkedIn", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "Spotify", href: "#" },
];
const BELLWETHER = "BELLWETHER·HOTELS·GROUP".split("");

// ---------- shared pieces ----------
const PILL = "inline-flex items-center h-[32px] px-[13px] rounded-[100vh] bg-yellow text-black font-mono text-[12.5px] uppercase transition-colors duration-200 hover:bg-line hover:text-yellow";
const OUTLINE_PILL = "inline-flex items-center gap-[8px] h-[37px] px-[13px] rounded-[100vh] border border-yellow bg-yellow/0 text-yellow font-mono text-[12.5px] uppercase transition-colors duration-200 hover:bg-yellow hover:text-black";
const H2 = "text-[24px] leading-[1.2] md:text-[37.12px] md:leading-[1.2]";
const ROW = "grid md:grid-cols-[349px_1fr] items-center py-[11px] border-b border-line font-sans text-[15px]";

function Tag({ lines, className = "" }: { lines: [string, string]; className?: string }) {
  const t = useT();
  return (
    <div className={`w-fit font-mono text-[12.5px] leading-[24px] uppercase ${className}`}>
      {lines.map((l) => (
        <span key={l} className="block w-fit bg-cream text-ink px-[5px]">{t(l)}</span>
      ))}
    </div>
  );
}

function Asterisk({ size }: { size: number }) {
  return (
    <svg className="spin-left block" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <g fill="currentColor">
        <rect x="25" y="1" width="14" height="62" rx="7" />
        <rect x="25" y="1" width="14" height="62" rx="7" transform="rotate(60 32 32)" />
        <rect x="25" y="1" width="14" height="62" rx="7" transform="rotate(120 32 32)" />
      </g>
      <circle cx="32" cy="32" r="4.5" fill="#19181a" />
    </svg>
  );
}

function Wordmark() {
  return (
    <div className="relative z-[2] text-yellow" role="img" aria-label="Spindle">
      <svg className="block w-full h-auto" viewBox="0 0 1402 126" aria-hidden="true">
        <text x="0" y="123" textLength="1402" lengthAdjust="spacingAndGlyphs" fill="currentColor" style={{ fontFamily: "Archivo, sans-serif", fontWeight: 900, fontStretch: "125%", fontSize: 172 }}>
          SPINDLE
        </text>
      </svg>
    </div>
  );
}

function LangSwitch({ className = "" }: { className?: string }) {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div role="group" aria-label={t("Language")} className={`flex gap-[6px] ${className}`}>
      {(["en", "zh"] as const).map((l) => (
        <button key={l} type="button" data-lang={l} className="lang-btn" aria-pressed={lang === l} onClick={() => setLang(l)}>
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

function MemberRow({ name, role }: { name: string; role: string }) {
  const t = useT();
  return (
    <li className={ROW}>
      <span className="flex items-center gap-[10px]">
        <span className="inline-flex items-center justify-center size-[22px] rounded-[100vh] border border-yellow text-yellow">
          <ArrowRight size={14} strokeWidth={2.5} />
        </span>
        {name}
      </span>
      <span className="ml-[32px] md:ml-0 text-sand">{t(role)}</span>
    </li>
  );
}

// ---------- sections ----------
function PinnedMenu() {
  const t = useT();
  return (
    <div className="hidden md:block absolute left-[19.2px] top-[24.17vw] bottom-0 w-[420px] z-40 pointer-events-none">
      <nav aria-label={t("Main")} className="sticky top-[24px] flex items-start gap-[32px] pointer-events-auto">
        <a href="#top" aria-label={t("Spindle home")} className="block text-yellow">
          <Asterisk size={66} />
        </a>
        <div>
          <div className="flex flex-wrap gap-[8px] w-[250px]">
            {NAV.map((n) => (
              <a key={n.label} href={n.href} className={PILL}>{t(n.label)}</a>
            ))}
          </div>
          <LangSwitch className="mt-[10px]" />
        </div>
      </nav>
    </div>
  );
}

function Hero() {
  const t = useT();
  const [open, setOpen] = useState(false);
  return (
    <section id="top" className="grain relative flex flex-col h-[844px] md:h-screen md:min-h-[760px] px-[19.2px] pt-[19.2px] pb-[19.2px] bg-ink text-left md:text-right">
      <Wordmark />
      <div className="relative z-[2] mt-[8px] flex justify-between max-w-[calc(100vw-38.4px)] font-mono text-[12.5px] leading-[16.25px] uppercase text-cream">
        {CITIES.map((c) => (
          <span key={c}>{t(c)}</span>
        ))}
      </div>
      <div className="md:hidden relative z-[3] mt-[178px] flex items-center justify-between">
        <a href="#top" aria-label={t("Spindle home")} className="block text-yellow">
          <Asterisk size={48} />
        </a>
        <div className="flex items-center gap-[8px]">
          <LangSwitch />
          <button type="button" aria-label={t("Open menu")} aria-expanded={open} onClick={() => setOpen((o) => !o)} className={`${PILL} h-[48px] px-[22px]`}>
            {t("Menu")}
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden relative z-[3] mt-[12px] flex flex-wrap justify-end gap-[8px]">
          {NAV.map((n) => (
            <a key={n.label} href={n.href} onClick={() => setOpen(false)} className="inline-flex items-center h-[32px] px-[13px] rounded-[100vh] bg-yellow text-black font-mono text-[12.5px] uppercase">
              {t(n.label)}
            </a>
          ))}
        </div>
      )}
      <h1 className="relative z-[2] mt-[36px] md:mt-[12.36vw] md:ml-auto text-[46.8px] leading-[0.9] md:text-[60.48px] md:leading-[1.2] tracking-[-0.3px]">{t("Music that sounds like you.")}</h1>
      <div className="relative z-[2] mt-auto grid grid-cols-8 gap-x-[8px] md:gap-x-[1.458vw] items-end h-[80px] md:h-[min(17vw,calc(100vh-134px-21.4vw))] max-w-[calc(100vw-38.4px)]" aria-hidden="true">
        {EQ.map((c, i) => (
          <div key={i} className={`${c.cls} h-full flex flex-col justify-end gap-[4px] md:gap-[0.903vw]`} style={{ animationDelay: c.delay }}>
            {Array.from({ length: 6 }, (_, j) => (
              <i key={j} className="block flex-1 bg-yellow" />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  const t = useT();
  return (
    <section id="about" className="relative bg-ink md:min-h-[993px]">
      <div className="relative z-10 px-[20px] pt-[684px] pb-[72px] md:ml-[51%] md:pl-0 md:pr-[19.2px] md:pt-[24px] md:pb-[120px]">
        <div>
          <Tag lines={["About Spindle", "A sound curation studio"]} className="md:sticky md:top-[24px] z-10" />
          <h2 className={`mt-[56px] md:mt-[64px] md:w-[480px] ${H2}`}>{t("Spindle tunes how brands are heard and remembered.")}</h2>
          <div className="mt-[40px] md:w-[475px] space-y-[16.25px] font-mono text-[12.5px] leading-[16.25px] uppercase text-cream">
            {ABOUT_PARAGRAPHS.map((p) => (
              <p key={p}>{t(p)}</p>
            ))}
          </div>
          <a href="#services" className={`mt-[44px] ${PILL}`}>{t("Why we listen")}</a>
        </div>
      </div>
      <div className="absolute inset-x-0 top-0 h-[660px] grid grid-cols-[66px_1fr] md:block md:inset-0 md:h-auto overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute left-0 top-0 w-full md:w-[37%] h-[300px] md:h-[432px] bg-blue overflow-hidden">
          <img src="https://picsum.photos/id/38/1100/880" alt="" className="absolute inset-0 w-full h-full object-cover grayscale contrast-[1.1] mix-blend-multiply" />
          <svg className="absolute left-[27%] top-[30%] w-[46%] h-auto -rotate-[5deg]" viewBox="0 0 240 150">
            <rect x="4" y="4" width="232" height="142" rx="10" fill="rgba(245,244,240,0.32)" stroke="#f5f4f0" strokeWidth="3" />
            <rect x="18" y="16" width="204" height="22" rx="3" fill="rgba(245,244,240,0.5)" />
            <rect x="40" y="46" width="160" height="56" rx="28" fill="rgba(25,24,26,0.18)" stroke="#f5f4f0" strokeWidth="2" />
            <circle cx="76" cy="74" r="24" fill="#19181a" />
            <circle cx="76" cy="74" r="10" fill="#f5f4f0" />
            <circle cx="76" cy="74" r="4" fill="#2896f3" />
            <circle cx="164" cy="74" r="24" fill="#19181a" />
            <circle cx="164" cy="74" r="10" fill="#f5f4f0" />
            <circle cx="164" cy="74" r="4" fill="#2896f3" />
            <path d="M62 146 L78 120 H162 L178 146" fill="rgba(245,244,240,0.25)" stroke="#f5f4f0" strokeWidth="3" />
            <circle cx="96" cy="134" r="4" fill="#f5f4f0" />
            <circle cx="144" cy="134" r="4" fill="#f5f4f0" />
          </svg>
        </div>
        <div className="absolute left-0 top-[230px] md:top-[342px] w-[66px] md:w-[86px] h-[95px] bg-green" />
        <div className="grain absolute left-0 top-[325px] md:top-[437px] bottom-0 w-[66px] md:w-[86px] bg-yellow overflow-hidden">
          <span className="vertical absolute left-[2px] md:left-[6px] top-[30px] font-display font-black text-[60px] md:text-[76px] leading-none text-black">SIDE A</span>
        </div>
        <div className="grain torn-right absolute left-[66px] md:left-[86px] top-[300px] md:top-[432px] w-[230px] md:w-[298px] h-[240px] md:h-[293px] bg-pink overflow-hidden">
          <div className="absolute inset-0 bg-cover bg-center grayscale contrast-125 mix-blend-multiply opacity-80" style={{ backgroundImage: "url('https://picsum.photos/id/158/600/600')" }} />
          <div className="halftone absolute inset-0" />
          <div className="absolute right-[-36px] top-[34px] size-[150px] md:size-[176px] rounded-[100vh] bg-ink flex items-center justify-center">
            <span className="font-display font-black text-[84px] md:text-[100px] leading-none text-pink">B</span>
          </div>
        </div>
        <div className="torn-paper ruled-red absolute left-[34px] md:left-[44px] top-[290px] md:top-[412px] w-[64px] md:w-[76px] h-[48px] md:h-[56px] -rotate-[12deg]" />
      </div>
    </section>
  );
}

const CELL = "h-[126px] md:h-[150px] flex items-center justify-center border-b border-line";
const LOGOS: ReactNode[] = [
  <span className="block font-sans font-bold text-[20px] leading-[0.95] text-left">Harbor<br />&amp; Pine<br />Partners</span>,
  <span className="block text-center"><span className="block font-sans italic text-[24px] tracking-[-0.5px]">The Saltmarsh</span><span className="block font-mono text-[8px] tracking-[2px] uppercase">est. 1931</span></span>,
  <span className="block text-center"><span className="block font-display font-black text-[22px] tracking-[2px]">VELARO</span><span className="block font-mono text-[8px] tracking-[3px] uppercase">resorts &amp; casinos</span></span>,
  <span className="block text-center"><span className="block font-sans text-[16px] tracking-[3px] uppercase">Otis Lane <b className="px-[4px] border border-cream">Kitchens</b></span><span className="block mt-[4px] font-mono text-[8px] tracking-[4px] uppercase">· dining rooms ·</span></span>,
  <span className="block text-center font-sans text-[30px] italic font-bold tracking-[-1px]">Northgate</span>,
  <span className="flex gap-x-[6px] w-[300px] md:w-[230px] justify-center font-sans text-[13px] uppercase" aria-label="Bellwether Hotels Group">{BELLWETHER.map((c, i) => <i key={i} className="not-italic">{c}</i>)}</span>,
  <span className="block text-left"><span className="block size-[64px] border border-cream font-display font-black text-[26px] leading-[64px] text-center">41</span><span className="block mt-[4px] font-mono text-[8px] uppercase">Floor 41 kitchen group</span></span>,
  <span className="block text-center"><span className="block font-sans font-bold text-[22px] leading-none">Copperleaf</span><span className="block font-sans italic text-[15px]">eats &amp; drinks</span></span>,
  <span className="block text-center font-sans text-[17px] tracking-[1px] uppercase"><span className="block font-display font-black text-[20px]">⌂</span>Driftwood <b>Camps</b></span>,
  <span className="block text-center font-sans text-[18px] tracking-[3px] uppercase"><span className="block font-bold text-[22px] tracking-[0px]">||A</span>Atlas Lodging</span>,
  <span className="block font-sans text-[38px] tracking-[-1.5px]">Greyfield</span>,
  <span className="block font-sans font-bold text-[24px] tracking-[-0.5px] lowercase">bramble made</span>,
  <span className="block font-sans text-[17px] tracking-[1px] uppercase"><b className="font-display font-black">≡</b> Linden Tower</span>,
  <span className="block text-center font-display font-black text-[17px] leading-[1] uppercase">Corso<br />Swim<br />Club</span>,
  <span className="block font-display font-black italic text-[34px] tracking-[-1px]">TDW</span>,
  <span className="block text-center"><span className="block font-sans text-[22px] tracking-[3px] uppercase">Ridgeway</span><span className="block font-mono text-[8px] tracking-[3px] uppercase">realty trust</span></span>,
];

function Clients() {
  const t = useT();
  return (
    <section id="clients" className="relative pb-[60px] md:pb-[192px]">
      <div className="dust absolute inset-0 bg-black opacity-50" aria-hidden="true" />
      <div className="relative h-[144px] md:h-[130px] px-[20px] pt-[24px] md:pl-[51%] md:pr-[19.2px]">
        <Tag lines={["Our", "Clients"]} />
      </div>
      <div className="relative px-[20px] pt-[20px] md:px-[32px] md:pt-[54px]">
        <h2 className={H2}>{t("Trusted by brands that know every note counts.")}</h2>
      </div>
      <div className="relative mt-[32px] grid grid-cols-1 md:grid-cols-4 border-t border-line text-cream">
        {LOGOS.map((logo, i) => (
          <div key={i} className={`${CELL} ${(i + 1) % 4 === 0 ? "" : "md:border-r"}`}>{logo}</div>
        ))}
      </div>
    </section>
  );
}

function Team() {
  const t = useT();
  return (
    <section id="team" className="relative">
      <div className="dust absolute inset-0 bg-black opacity-50" aria-hidden="true" />
      <div className="relative md:absolute md:left-0 md:top-0 md:bottom-0 md:w-[41%]">
        <div className="grain md:sticky md:top-0 relative w-full aspect-square overflow-hidden bg-cream" aria-hidden="true">
          <img src="https://picsum.photos/id/1027/1200/1200" alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover grayscale contrast-[1.15]" />
          <div className="halftone absolute inset-0 opacity-60" />
          <i className="absolute left-[12%] top-[32%] w-[25%] h-[7%] bg-yellow mix-blend-multiply" />
          <i className="absolute left-[12%] top-[42%] w-[14%] h-[7%] bg-yellow mix-blend-multiply" />
          <i className="absolute left-[40%] top-[42%] w-[26%] h-[7%] bg-yellow mix-blend-multiply" />
          <i className="absolute left-[12%] top-[52%] w-[25%] h-[7%] bg-yellow mix-blend-multiply" />
          <i className="absolute left-[46%] top-[56%] w-[30%] h-[9%] bg-yellow mix-blend-multiply" />
          <div className="absolute left-[20%] top-[26%] w-[11%] h-[52%] bg-blue overflow-hidden">
            <span className="vertical absolute left-[8%] top-[6%] font-display font-black text-[clamp(28px,4vw,58px)] leading-none text-black">MARA</span>
          </div>
          <i className="torn-paper ruled-blue absolute left-[10%] top-[38%] w-[8%] h-[58%] -rotate-[6deg]" />
          <svg className="absolute left-0 bottom-[4%] w-full h-auto" viewBox="0 0 590 150">
            <path d="M8 140 C 60 110, 110 86, 170 92 C 150 112, 132 124, 120 140 C 200 96, 270 74, 330 80 C 310 98, 296 110, 288 124 C 380 84, 470 64, 570 60 L 566 74 C 480 82, 410 100, 330 132 C 344 112, 356 100, 368 92 C 300 96, 230 116, 150 146 C 160 128, 170 116, 182 106 C 120 108, 70 126, 14 150 Z" fill="#f5f4f0" />
          </svg>
        </div>
      </div>
      <div className="relative px-[20px] pt-[40px] pb-[80px] md:ml-[51%] md:pl-0 md:pr-[32px] md:pt-[24px] md:pb-[128px]">
        <Tag lines={["Our", "Team"]} className="md:sticky md:top-[24px] z-10" />
        <h2 className={`mt-[56px] md:mt-[64px] md:w-[480px] ${H2}`}>{t("Crate diggers, brand builders and room tuners. The right ears for every room.")}</h2>
        <p className="mt-[44px] pb-[10px] border-b border-line font-sans text-[15px] uppercase">{t("Team")}</p>
        <div className="grid md:grid-cols-[349px_1fr] gap-y-[12px] py-[14px] border-b border-line">
          <div>
            <p className="flex items-center gap-[10px] font-sans text-[15px]">
              <span className="inline-flex items-center justify-center size-[22px] rounded-[100vh] bg-yellow text-black">
                <ArrowDown size={14} strokeWidth={2.5} />
              </span>
              Mara Ellison
            </p>
            <a href="mailto:mara@spindle.example" className="block mt-[14px] ml-[32px] font-mono text-[12.5px] uppercase hover:text-yellow transition-colors duration-200">mara@spindle.example</a>
          </div>
          <div>
            <p className="font-sans text-[15px] text-sand">{t("Founder & Managing Director")}</p>
            <p className="mt-[14px] font-mono text-[12.5px] leading-[16.25px] uppercase text-sand">{t(FOUNDER_BIO)}</p>
          </div>
        </div>
        <ul>
          {TEAM.map(([name, role]) => (
            <MemberRow key={name} name={name} role={role} />
          ))}
        </ul>
        <p className="mt-[40px] pb-[10px] border-b border-line font-sans text-[15px] uppercase">{t("Board")}</p>
        <ul>
          {BOARD.map(([name, role]) => (
            <MemberRow key={name} name={name} role={role} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function Services() {
  const t = useT();
  return (
    <section id="services" className="relative bg-ink">
      <div className="relative px-[20px] pt-[24px] pb-[36px] md:pl-[51%] md:pr-[19.2px]">
        <Tag lines={["Our", "Services"]} />
        <h2 className={`mt-[56px] md:mt-[64px] ${H2}`}>
          {t("We don’t “autoplay.”")}
          <br />
          {t("We give your room its soundtrack.")}
        </h2>
      </div>
      {SERVICES.map(({ bg, Icon, title, lines }) => (
        <div key={title} className={`grain relative ${bg} text-black px-[20px] pt-[22px] pb-[30px] md:pl-[51%] md:pr-[19.2px]`}>
          <Icon size={32} strokeWidth={2.5} className="relative md:absolute md:left-[32px] md:top-[30px] mb-[28px] md:mb-0" aria-hidden="true" />
          <h2 className={`relative z-[2] ${H2}`}>{t(title)}</h2>
          <p className="relative z-[2] mt-[12px] font-mono text-[12.5px] leading-[16.25px] uppercase">
            {lines.map((l, i) => (
              <span key={l}>
                {i > 0 && <br />}
                {t(l)}
              </span>
            ))}
          </p>
        </div>
      ))}
    </section>
  );
}

function Contact() {
  const t = useT();
  return (
    <footer id="contact" className="grain relative flex flex-col min-h-[844px] md:h-screen md:min-h-[760px] px-[19.2px] pb-[19.2px] bg-ink text-center overflow-hidden">
      <div className="rings absolute inset-0" aria-hidden="true" />
      <div className="relative z-[2] pt-[24px] md:pl-[calc(51%-15px)] text-left">
        <Tag lines={["Contact", "Us"]} />
      </div>
      <div className="relative z-[2] my-auto pt-[48px] pb-[48px]">
        <h2 className="mx-auto w-[min(100%,600px)] text-[32px] leading-[1.15] md:text-[56px] md:leading-[1.2]">{t("Every visit begins with what people hear.")}</h2>
        <div className="mx-auto mt-[48px] w-[min(100%,420px)] flex flex-wrap justify-center gap-[12px]">
          {CONTACTS.map((c) => (
            <a key={c.label} href={c.href} className={OUTLINE_PILL}>
              {c.label} <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
      <Wordmark />
      <div className="relative z-[2] mt-[10px] flex flex-col items-center gap-[6px] md:flex-row md:justify-between max-w-[calc(100vw-38.4px)] font-mono text-[12.5px] leading-[16.25px] uppercase text-cream">
        <span>{t("© 2026 Spindle Sound LLC")}</span>
        <span>{t("Built in-house in Chicago")}</span>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <LangProvider>
      <div className="relative bg-ink text-cream font-sans">
        <PinnedMenu />
        <Hero />
        <About />
        <Clients />
        <Team />
        <Services />
        <Contact />
      </div>
    </LangProvider>
  );
}
