/* index.css
Load: https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;1,6..96,400&family=Syne:wght@400&family=Noto+Serif+SC:wght@400&display=swap

@import "tailwindcss";
@theme inline {
  --font-display: "Bodoni Moda", "Noto Serif SC", serif;
  --font-sans: "Syne", "Noto Serif SC", sans-serif;
  --color-paper: #eeede9;
  --color-ink: #000000;
}
html { background: #eeede9; color: #000000; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
body { font-optical-sizing: none; font-variation-settings: "opsz" 24; }
@media (pointer: fine) { html, body, a, button { cursor: none; } }
::selection { background: #000000; color: #eeede9; }

.name-a { letter-spacing: -0.11em; }
.name-b { letter-spacing: -0.05em; }
.intro .word { margin-right: 0.26em; }
html[lang="zh-CN"] .intro .word { margin-right: 0; }

.reveal { opacity: 0; transform: translateY(20px); transition: opacity 1s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 1s cubic-bezier(0.25, 0.46, 0.45, 0.94); }
.reveal.in { opacity: 1; transform: none; }

.cursor { position: fixed; left: 0; top: 0; z-index: 9999; width: 15px; height: 15px; pointer-events: none; transform: translate3d(-100px, -100px, 0); }
.cursor-dot { width: 15px; height: 15px; border-radius: 50%; background: #000000; transition: transform 0.3s cubic-bezier(0.075, 0.82, 0.165, 1), background-color 1.2s cubic-bezier(0.075, 0.82, 0.165, 1); }
.cursor.is-link .cursor-dot { transform: scale(0.66); }
@media (pointer: coarse) { .cursor, .peek { display: none; } }

.proj { transition: color 1.2s cubic-bezier(0.645, 0.045, 0.355, 1), opacity 0.1s cubic-bezier(0.645, 0.045, 0.355, 1); }
.proj:hover { opacity: 0; }
.peek { position: fixed; left: 0; top: 0; z-index: 5; width: 22vw; aspect-ratio: 4 / 5; pointer-events: none; opacity: 0; background: #000000; transition: opacity 0.3s cubic-bezier(0.645, 0.045, 0.355, 1); }
.peek.on { opacity: 1; }
.peek img { width: 100%; height: 100%; object-fit: cover; }

.lang button { opacity: 0.4; transition: opacity 0.3s cubic-bezier(0.645, 0.045, 0.355, 1); }
.lang button[aria-pressed="true"] { opacity: 1; }

html[lang="zh-CN"] { font-synthesis: none; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] .intro, html[lang="zh-CN"] .projects-title { line-height: 1.3; }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
  .reveal { opacity: 1; transform: none; }
}
*/

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
  type RefObject,
} from "react";
import { useReducedMotion } from "motion/react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const AWARDS: [string, string, string][] = [
  ["pressfold award winner 2025","","Low Tide Grocery"],
  ["gridlines","Independent of the year nominee 2022",""],
  ["linework annual","Digital craft","Coastal Field Guide"],
  ["type ledger","Site of the day","Halden Orchards"],
  ["sightline mag","Feature","Marlow Website"],
  ["open margin","Honorable mention","Gift Greetings"],
  ["fold & form","Shortlist","Editorial Work"],
  ["kerning club","Best typography","Savings Rounds"],
  ["pressfold honoree","Interactive","Dockside"],
  ["gridlines","Site of the day","North Shore"],
  ["foundry week","Developer site","Pay Cards"],
  ["sightline mag","Feature","Open House"],
  ["paper cut awards","Honorable mention","Slow Retail"],
  ["linework annual","Merit","Chair Library"],
  ["type ledger","Website of the year finalist","Low Tide Grocery"],
  ["open margin","Site of the day","Poster Run"],
  ["kerning club","Jury pick","Hold Steady"],
  ["gridlines","Honorable mention","Coastal Field Guide"],
  ["fold & form","Feature","Halden Orchards"],
  ["foundry week","Site of the day","Editorial Work"],
  ["paper cut awards","Developer site","Marlow Website"],
  ["sightline mag","Editor's pick","North Shore"],
  ["gridlines","Honorable mention","Dockside"],
  ["pressfold","Shortlist","Savings Rounds"],
  ["type ledger","Developer site","Gift Greetings"],
  ["kerning club","Feature","Open House"],
  ["open margin","Honorable mention","Pay Cards"],
  ["linework annual","Site of the day","Low Tide Grocery"],
  ["foundry week","Web picks","Slow Retail"],
  ["type ledger","Honorable mention","Hold Steady"],
  ["fold & form","Site of the day","Chair Library"],
  ["kerning club","Developer site","Poster Run"],
  ["sightline mag","Feature","Coastal Field Guide"],
  ["open margin","Best typography","Editorial Work"],
];

const PROJECTS: [string, string][] = [
  ["nyc","Low Tide Grocery"],
  ["vela","Coastal Field Guide"],
  ["collab","Halden Orchards"],
  ["vela","Marlow Website"],
  ["seasonal","Gift Greetings"],
  ["select","Editorial Work"],
  ["tally","Savings Rounds"],
  ["night owl","Dockside"],
  ["monoliths","North Shore"],
  ["tally app","Pay Cards"],
  ["first light","Open House"],
  ["vela","Slow Retail"],
  ["vela","Chair Library"],
  ["inkwell","Poster Run"],
  ["vela","Hold Steady"],
];

const INTRO: [string, string][] = [["Making","以"],["work","耐心"],["with","和"],["patience","胆量"],["and","做"],["nerve","设计"],["–","——"],["shaped","由"],["by","研究"],["research","与"],["and","手艺"],["craft.","塑造。"],["Queens,","纽约"],["New","皇后区。"],["York.",""]];

const ZH: Record<string, string> = {
  "Saga Ivenholm — Design & Art Direction": "Saga Ivenholm — 设计与艺术指导",
  "Language": "语言",
  "Studio mark 2026": "工作室标记 2026",
  "A pale antler and a dark scarf drifting across a black starfield": "黑色星空里飘过一支浅色鹿角和一条深色围巾",
  "A cliff face rising out of thick white mist": "浓白雾气中升起的一面崖壁",
  "Awards & features •": "奖项与报道 •",
  "pressfold award winner 2025": "pressfold 2025 获奖",
  "pressfold honoree": "pressfold 荣誉入选",
  "– Independent of the year nominee 2022 •": "– 2022 年度独立设计师提名 •",
  "– Digital craft –": "– 数字工艺 –",
  "– Site of the day –": "– 每日最佳网站 –",
  "– Feature –": "– 专题报道 –",
  "– Honorable mention –": "– 荣誉提名 –",
  "– Shortlist –": "– 入围 –",
  "– Best typography –": "– 最佳字体设计 –",
  "– Interactive –": "– 互动类 –",
  "– Developer site –": "– 开发者网站 –",
  "– Merit –": "– 优异奖 –",
  "– Website of the year finalist –": "– 年度网站决选 –",
  "– Jury pick –": "– 评审之选 –",
  "– Editor's pick –": "– 编辑之选 –",
  "– Web picks –": "– 网页精选 –",
  "Say hello!": "打个招呼！",
  "Selected": "精选",
  "Projects": "项目",
  "collab": "合作",
  "seasonal": "节日",
  "select": "精选",
  "night owl": "夜猫",
  "monoliths": "纪念碑",
  "first light": "破晓"
};

const PEEKS = [679, 983, 546, 828, 719].map((n) => `https://picsum.photos/id/${n}/640/800?grayscale`);
const ALIGN = ["text-left", "text-center", "text-right"];
const TITLE = "Saga Ivenholm — Design & Art Direction";

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const PeekContext = createContext<{ show: (src: string) => void; hide: () => void }>({ show: () => {}, hide: () => {} });

function useT(): T {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
}

/* One shared IntersectionObserver for every .reveal element */
let observer: IntersectionObserver | null = null;
function getObserver() {
  if (!observer && typeof IntersectionObserver !== "undefined") {
    observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            observer?.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -60px 0px" },
    );
  }
  return observer;
}

function Reveal({
  as: Tag = "span",
  className = "",
  style,
  children,
}: {
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduce) {
      el.classList.add("in");
      return;
    }
    const io = getObserver();
    io?.observe(el);
    return () => io?.unobserve(el);
  }, [reduce]);
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={style}>
      {children}
    </Tag>
  );
}

function Cursor({ cursorRef }: { cursorRef: RefObject<HTMLDivElement | null> }) {
  return (
    <div ref={cursorRef} className="cursor" aria-hidden="true">
      <div className="cursor-dot" />
    </div>
  );
}

function LangSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div
      role="group"
      aria-label={t("Language")}
      className="lang fixed right-4 top-4 z-30 flex items-center gap-1 bg-paper px-2 py-1 font-sans text-[11px] uppercase leading-none md:right-[104px] md:top-[40px] md:bg-transparent"
    >
      <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")}>
        EN
      </button>
      <span aria-hidden="true">/</span>
      <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>
        中文
      </button>
    </div>
  );
}

function Badge() {
  const t = useT();
  return (
    <a href="#" aria-label={t("Studio mark 2026")} className="fixed right-[17px] top-[12px] z-[2] hidden size-[70px] md:block">
      <svg viewBox="0 0 70 70" width="70" height="70" fill="none" aria-hidden="true">
        <text x="4" y="39" fontFamily="Syne, sans-serif" fontSize="9" fill="#000000">20</text>
        <text x="52" y="39" fontFamily="Syne, sans-serif" fontSize="9" fill="#000000">26</text>
        <circle cx="35" cy="24" r="8" fill="#000000" />
        <path d="M25 37h20M27 42h16M29 47h12" stroke="#000000" strokeWidth="1.5" />
        <rect x="29" y="52" width="12" height="10" rx="2" fill="#000000" />
      </svg>
    </a>
  );
}

function Hero() {
  const t = useT();
  return (
    <div className="relative z-[1] md:h-[200vh]">
      <div className="relative z-[2] p-4 md:absolute md:inset-x-0 md:top-0 md:flex md:h-screen md:items-center md:justify-center md:p-0">
        <div className="relative aspect-square w-full bg-ink md:w-[47.3vw]">
          <img
            className="absolute inset-0 h-full w-full object-cover"
            src="https://picsum.photos/id/891/1362/1362?grayscale"
            alt={t("A pale antler and a dark scarf drifting across a black starfield")}
          />
        </div>
      </div>
      <h1 className="relative -mt-2 text-[16px] leading-none md:sticky md:top-0 md:mt-0 md:flex md:h-screen md:flex-col md:justify-end md:pb-[3vw]">
        <span className="sr-only">Saga Ivenholm</span>
        <span aria-hidden="true" className="name-a block pl-[2vw] text-[15.2vw] lowercase leading-none">
          <i>ĭv–</i>en
        </span>
        <span aria-hidden="true" className="name-b flex justify-end pr-[2.3vw] text-[33.75vw] uppercase leading-[0.69]">
          {["h", "o", "l", "m"].map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </span>
      </h1>
    </div>
  );
}

function Intro() {
  const { lang } = useContext(LangContext);
  return (
    <div className="px-4 pt-1 md:px-[2vw] md:pt-[14px]">
      <p className="intro text-[6.9vw] uppercase leading-[1.23] md:text-[5vw] md:leading-[0.98]">
        {INTRO.map(([en, zh], i) => (
          <Reveal key={i} className="word inline-block" style={{ transitionDelay: `${(i * 0.04).toFixed(2)}s` }}>
            {lang === "zh" ? zh : en}
          </Reveal>
        ))}
      </p>
    </div>
  );
}

function Awards() {
  const t = useT();
  return (
    <Reveal as="div" className="hidden px-[2vw] pt-[27px] md:block">
      <p className="text-[16px] uppercase leading-6">
        {t("Awards & features •")}{" "}
        {AWARDS.map(([body, award, project], i) => (
          <span key={i}>
            <i className="lowercase">{t(body)}</i>
            {award ? (project ? ` ${t(`– ${award} –`)} ` : ` ${t(`– ${award} •`)} `) : project ? " – " : ""}
            {project && <span>{project}</span>}
            {project && i < AWARDS.length - 1 ? " • " : ""}
          </span>
        ))}
      </p>
    </Reveal>
  );
}

function Contact() {
  const t = useT();
  return (
    <div className="mt-8 px-4 md:mt-[110px] md:px-[6.5vw]">
      <div className="relative flex flex-col items-center md:block">
        <div className="mt-[37px] aspect-[150/669] w-[19.2vw] bg-ink md:mx-auto md:mt-0 md:w-[10.4vw]">
          <img
            className="h-full w-full object-cover"
            loading="lazy"
            src="https://picsum.photos/id/809/300/1338?grayscale"
            alt={t("A cliff face rising out of thick white mist")}
          />
        </div>
        <div className="mt-6 self-end text-right font-sans text-[3.4vw] uppercase leading-[1.4] tracking-[0.03em] md:absolute md:bottom-0 md:left-[calc(50%+5.2vw+13px)] md:mt-0 md:text-left md:text-[0.9vw]">
          {["Say hello!", "@sagaivenholm", "@lowtidegrocery"].map((line) => (
            <Reveal key={line} className="block">
              <a href="#">{t(line)}</a>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

function Projects() {
  const t = useT();
  const { show, hide } = useContext(PeekContext);
  return (
    <div className="mt-9 px-4 md:mt-[130px] md:px-[2vw]">
      <h2 className="projects-title text-[16vw] uppercase leading-[0.9] md:text-[11.25vw] md:leading-[0.8]">
        <Reveal className="block">{t("Selected")}</Reveal>
        <Reveal className="block text-right">{t("Projects")}</Reveal>
      </h2>
      <ol className="mt-[23px] leading-none md:mt-[63px]">
        {PROJECTS.map(([category, name], i) => (
          <li key={name} className={ALIGN[i % 3]}>
            <Reveal className="inline-block align-top">
              <a
                href="#"
                className="proj block text-[6.7vw] leading-[1.26] uppercase md:text-[5.7vw]"
                onPointerEnter={() => show(PEEKS[i % 5])}
                onPointerLeave={hide}
                onClick={(e) => e.preventDefault()}
              >
                <i className="lowercase">{t(category)}</i> {name}
              </a>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Footer() {
  return (
    <footer className="relative z-[-1] overflow-hidden md:mt-[45px]">
      <p className="whitespace-nowrap text-[28.1vw] leading-none md:text-[28.9vw] md:leading-[0.85]">
        <Reveal className="inline-block">
          20<i>26</i>©
        </Reveal>
      </p>
    </footer>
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
    document.title = lang === "zh" ? ZH[TITLE] ?? TITLE : TITLE;
  }, [lang]);

  const cursorRef = useRef<HTMLDivElement>(null);
  const peekRef = useRef<HTMLDivElement>(null);
  const [peekSrc, setPeekSrc] = useState(PEEKS[0]);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      const c = cursorRef.current;
      const p = peekRef.current;
      if (c) {
        c.style.transform = `translate3d(${e.clientX - 7.5}px, ${e.clientY - 7.5}px, 0)`;
        const target = e.target as Element | null;
        c.classList.toggle("is-link", !!target?.closest?.("a, button"));
      }
      if (p) p.style.transform = `translate3d(calc(${e.clientX}px - 50%), calc(${e.clientY}px - 50%), 0)`;
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  const peek = {
    show: (src: string) => {
      setPeekSrc(src);
      peekRef.current?.classList.add("on");
    },
    hide: () => peekRef.current?.classList.remove("on"),
  };

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <PeekContext.Provider value={peek}>
        <div className="min-h-screen bg-paper font-display text-ink">
          <Cursor cursorRef={cursorRef} />
          <div ref={peekRef} className="peek" aria-hidden="true">
            <img alt="" src={peekSrc} />
          </div>
          <LangSwitch />
          <Badge />
          <main className="relative">
            <Hero />
            <Intro />
            <Awards />
            <Contact />
            <Projects />
            <Footer />
          </main>
        </div>
      </PeekContext.Provider>
    </LangContext.Provider>
  );
}
