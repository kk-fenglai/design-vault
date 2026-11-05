/* index.css
@import url("https://fonts.googleapis.com/css2?family=Geist:wght@400;500&family=Geist+Mono:wght@400&family=Noto+Sans+SC:wght@400;500&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Geist", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Geist Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-stage: #f1eee7;
  --color-filler: #232323;
  --color-frame: #000000;
  --color-panel: #232323;
  --color-ticker: #dedede;
  --color-ink: #232323;
  --color-accent: #ff9100;
}
html { background: #f1eee7; color: #232323; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }

.nav-frame {
  background-color: #000;
  background-image: repeating-conic-gradient(rgba(255,255,255,.22) 0% 25%, transparent 0% 50%);
  background-size: 4px 4px;
  box-shadow: 0 0 0 1px #000, 0 10px 15px -3px rgba(0,0,0,.1), 0 4px 6px -4px rgba(0,0,0,.1);
}
.stage-dots {
  background-color: #f1eee7;
  background-image: radial-gradient(rgba(35,35,35,.16) 1px, transparent 1.3px);
  background-size: 24px 24px;
  transition: background-color .4s ease;
}
.stage-dots[data-theme="dark"] { background-color: #232323; background-image: radial-gradient(rgba(255,255,255,.14) 1px, transparent 1.3px); }
@keyframes ticker-x { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.ticker-track { display: flex; width: max-content; animation: ticker-x var(--ticker-dur, 14.76s) linear infinite; }
@keyframes status-ping { 75%, 100% { transform: scale(2.5); opacity: 0; } }
.status-ping { animation: status-ping 1.8s cubic-bezier(0, 0, .2, 1) infinite; }
.roll-col { display: flex; flex-direction: column; transition: transform .52s cubic-bezier(.23, 1, .32, 1); }
.roll-link:hover .roll-col, .roll-link:focus-visible .roll-col { transform: translateY(-80%); }
@media (prefers-reduced-motion: reduce) {
  .ticker-track, .status-ping { animation: none; }
  .roll-col { transition: none; }
  .roll-link:hover .roll-col { transform: none; }
}
*/
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode, type Ref } from "react";
import { motion } from "motion/react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const LINKS = ["Toolkit", "Source", "Gallery", "Pricing", "Help", "Journal"];
const DOT_LINK = "Pricing";
const TICKER = "Version 2 ships with docs search";
const GLYPHS = "0123456789#/+*%&";

const ZH: Record<string, string> = {
  Toolkit: "工具包",
  Source: "源码",
  Gallery: "案例",
  Pricing: "价格",
  Help: "帮助",
  Journal: "日志",
  Menu: "菜单",
  "Toggle menu": "展开或收起菜单",
  "Quillstack home": "Quillstack 首页",
  "Switch stage theme": "切换舞台主题",
  Language: "语言",
  "Version 2 ships with docs search": "第 2 版内置文档搜索",
  "Quillstack · Ticker Nav": "Quillstack · 跑马灯导航",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });

function useT(): T {
  const { lang } = useContext(LangContext);
  return useCallback((s: string) => (lang === "zh" ? ZH[s] ?? s : s), [lang]);
}

function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    try {
      if (localStorage.getItem("lang") === "zh") setLangState("zh");
    } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh" ? ZH["Quillstack · Ticker Nav"] : "Quillstack · Ticker Nav";
    try {
      localStorage.setItem("lang", lang);
    } catch {}
  }, [lang]);
  return <LangContext.Provider value={{ lang, setLang: setLangState }}>{children}</LangContext.Provider>;
}

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  const items: { code: Lang; label: string }[] = [
    { code: "en", label: "EN" },
    { code: "zh", label: "中文" },
  ];
  return (
    <div role="group" aria-label={t("Language")} className="flex items-center gap-0.5">
      {items.map((it) => (
        <button
          key={it.code}
          type="button"
          data-lang={it.code}
          aria-pressed={lang === it.code}
          onClick={() => setLang(it.code)}
          className={`h-[22px] rounded-[4px] px-2 font-mono text-[12px] uppercase transition-colors duration-300 ${
            lang === it.code ? "bg-ticker text-ink" : "text-white/55 hover:text-white"
          }`}
        >
          {it.label}
        </button>
      ))}
    </div>
  );
}

function Logo({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 30 30" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" className={className}>
      <path d="M2 6Q5 5 6 2" />
      <path d="M2 10Q8 8 10 2" strokeDasharray="5 1.6" />
      <path d="M2 14Q10 11 14 2" />
      <path d="M2 18Q12 14 18 2" strokeDasharray="7 1.6" />
      <path d="M2 22Q14 16 22 2" />
      <path d="M2 26Q16 19 26 2" strokeDasharray="9 1.6" />
      <path d="M6 28Q18 22 28 6" />
      <path d="M10 28Q20 24 28 10" strokeDasharray="7 1.6" />
      <path d="M14 28Q22 26 28 14" />
      <path d="M18 28Q24 27 28 18" strokeDasharray="4 1.6" />
      <path d="M22 28Q26 28 28 22" />
    </svg>
  );
}

const randomGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

function RollLabel({ text }: { text: string }) {
  const letters = useMemo(() => Array.from(text).map((ch) => ({ ch, mid: [randomGlyph(), randomGlyph(), randomGlyph()] })), [text]);
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="flex items-center">
        {letters.map(({ ch, mid }, i) =>
          ch === " " ? (
            <span key={i} className="inline-block w-[0.6em]" />
          ) : (
            <span key={i} className="relative inline-block h-[1.25em] overflow-hidden align-baseline leading-[1.25em]">
              <span className="roll-col" style={{ transitionDelay: `${i * 28}ms` }}>
                <span>{ch}</span>
                {mid.map((g, j) => (
                  <span key={j}>{g}</span>
                ))}
                <span>{ch}</span>
              </span>
            </span>
          ),
        )}
      </span>
    </>
  );
}

function StatusDot() {
  return (
    <span className="pointer-events-none absolute right-1.5 top-1.5 flex size-1.5">
      <span className="status-ping absolute inline-flex size-full rounded-full bg-accent" />
      <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
    </span>
  );
}

function Ticker() {
  const t = useT();
  const groupRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const fit = () => {
      if (groupRef.current && trackRef.current) trackRef.current.style.setProperty("--ticker-dur", `${groupRef.current.offsetWidth / 40}s`);
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [t]);
  const group = (ref?: Ref<HTMLDivElement>) => (
    <div ref={ref} className="flex">
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className="whitespace-nowrap px-[18px]">
          {t(TICKER)}
        </span>
      ))}
    </div>
  );
  return (
    <div className="relative h-[18px] w-0 min-w-full overflow-hidden rounded-[2px] bg-ticker font-mono text-[12px] uppercase leading-[18px] text-ink">
      <div ref={trackRef} className="ticker-track">
        {group(groupRef)}
        <div aria-hidden>{group()}</div>
      </div>
    </div>
  );
}

function CornerTile({ onToggle }: { onToggle: () => void }) {
  const t = useT();
  return (
    <button
      type="button"
      aria-label={t("Switch stage theme")}
      onClick={onToggle}
      className="pointer-events-auto absolute right-2 top-2 aspect-video h-[44px] overflow-visible bg-panel ring-1 ring-white/15 transition-[filter] duration-300 hover:brightness-125 lg:right-4 lg:top-4 lg:h-[52px]"
    >
      <span className="absolute left-[14%] top-[30%] h-[3px] w-[48%] bg-white/50" />
      <span className="absolute left-[14%] top-[40%] h-[3px] w-[36%] bg-white/35" />
      <span className="absolute left-[34%] top-[62%] h-[3px] w-[20%] bg-white/35" />
      <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent to-accent/20" />
      <span className="absolute inset-x-0 bottom-0 h-px bg-accent" />
      <span className="absolute -bottom-[2px] -left-[2px] size-1 rounded-full bg-accent" />
      <span className="absolute -bottom-[2px] -right-[2px] size-1 rounded-full bg-accent" />
    </button>
  );
}

function Nav({ onToggleTheme }: { onToggleTheme: () => void }) {
  const t = useT();
  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [drop, setDrop] = useState(0);
  const [active, setActive] = useState(-1);
  const [open, setOpen] = useState(false);
  const [pill, setPill] = useState({ x: 0, w: 0 });

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const nav = navRef.current;
      if (!nav) return;
      const padTop = window.innerWidth >= 1024 ? 16 : 8;
      const stickPoint = Math.max(0, window.innerHeight / 2 - nav.offsetHeight / 2 - padTop);
      const y = window.scrollY;
      setDrop(Math.max(0, stickPoint - y));
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (y < stickPoint || maxScroll <= stickPoint) setActive(-1);
      else setActive(Math.min(LINKS.length - 1, Math.floor(((y - stickPoint) / (maxScroll - stickPoint)) * LINKS.length)));
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(raf);
    };
  }, []);

  useLayoutEffect(() => {
    const el = linkRefs.current[active];
    if (el) setPill({ x: el.parentElement!.offsetLeft, w: el.offsetWidth });
  }, [active, t]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center p-2 lg:p-4">
      <nav ref={navRef} style={{ transform: `translateY(${drop}px)` }} className="pointer-events-auto nav-frame rounded-[8px] p-[6px] lg:p-2">
        <div className="flex flex-col gap-1 rounded-[4px] bg-panel p-1 ring-1 ring-white/10">
          {/* desktop row */}
          <ul className="relative hidden items-center font-mono text-[13.75px] uppercase lg:flex">
            <span
              aria-hidden
              style={{ transform: `translateX(${pill.x}px)`, width: pill.w }}
              className={`absolute left-0 top-0 h-[30px] rounded-[2px] bg-white/10 ring-1 ring-white/10 transition-[transform,width,opacity] duration-300 ${active < 0 ? "opacity-0" : "opacity-100"}`}
            />
            <li className="mr-1">
              <a href="#" aria-label={t("Quillstack home")} className="flex size-[30px] items-center text-white">
                <Logo className="size-[30px]" />
              </a>
            </li>
            {LINKS.map((label, i) => (
              <li key={label} className="relative shrink-0">
                <a
                  ref={(el) => {
                    linkRefs.current[i] = el;
                  }}
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setActive(i);
                  }}
                  className={`roll-link relative z-[1] flex h-[30px] items-center whitespace-nowrap px-3 transition-colors duration-300 hover:text-white ${
                    active === i ? "text-white" : "text-white/55"
                  }`}
                >
                  <RollLabel text={t(label)} />
                </a>
                {label === DOT_LINK && <StatusDot />}
              </li>
            ))}
            <li className="ml-2">
              <LanguageSwitch />
            </li>
          </ul>

          {/* mobile row */}
          <div className="flex items-center font-mono text-[12px] lg:hidden">
            <a href="#" aria-label={t("Quillstack home")} className="flex items-center text-white">
              <Logo className="size-6" />
            </a>
            <button
              type="button"
              aria-label={t("Toggle menu")}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
              className="group flex flex-1 items-center justify-between gap-6 pl-3 text-white"
            >
              <span>{t("Menu")}</span>
            </button>
            <div className="ml-3">
              <LanguageSwitch />
            </div>
            <button
              type="button"
              aria-hidden
              tabIndex={-1}
              onClick={() => setOpen((o) => !o)}
              className="relative ml-2 grid size-6 shrink-0 place-items-center rounded-[2px] bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <span className="h-px w-2.5 bg-current" />
              <span className={`absolute h-2.5 w-px bg-current transition-transform duration-300 ${open ? "rotate-90 scale-y-0" : ""}`} />
            </button>
          </div>

          {/* mobile list */}
          <motion.ul
            initial={false}
            animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="overflow-hidden font-mono text-[12px] uppercase lg:hidden"
          >
            <li className="mb-1 mt-1 h-px bg-white/10" />
            {LINKS.map((label) => (
              <li key={label}>
                <a href="#" onClick={() => setOpen(false)} className="flex h-[27px] items-center gap-3 text-white/55 transition-colors hover:text-white">
                  {t(label)}
                  {label === DOT_LINK && <span className="size-1.5 rounded-full bg-accent" />}
                </a>
              </li>
            ))}
          </motion.ul>

          <Ticker />
        </div>
      </nav>
      <CornerTile onToggle={onToggleTheme} />
    </header>
  );
}

export default function App() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  return (
    <LangProvider>
      <main className="relative min-h-screen font-sans">
        <Nav onToggleTheme={() => setTheme((v) => (v === "light" ? "dark" : "light"))} />
        <div data-s2t-ignore data-theme={theme} className="stage-dots min-h-screen" />
        <div data-s2t-ignore className={`h-screen ${theme === "dark" ? "bg-stage" : "bg-filler"}`} />
      </main>
    </LangProvider>
  );
}
