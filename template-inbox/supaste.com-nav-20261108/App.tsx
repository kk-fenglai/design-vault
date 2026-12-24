/* index.css
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Noto+Sans+SC:wght@400;500;600&display=swap");

@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-bar: #000000;
  --color-cta: #ffffff;
  --color-cta-hover: #e3e3e3;
  --color-burger: #757575;
  --color-filler: #ffffff;
}
html { background: #ffffff; color: #000000; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }

.stage {
  background: linear-gradient(180deg, #1a33b8 0%, #0670ef 22%, #3aa8ff 50%, #8cd9ff 82%, #a2dffc 100%);
}
.stage-glow { position: absolute; filter: blur(40px); pointer-events: none; }
.nav-dock {
  position: fixed; top: 0; left: 50%; z-index: 50;
  width: 710px; max-width: calc(100% - 40px);
  transform: translate(-50%, var(--dock, 0px));
}
.nav-dock.dock-ease { transition: transform 300ms ease; }
.tab::before, .tab::after {
  content: ""; position: absolute; top: 0; width: 20px; height: 20px; pointer-events: none;
}
.tab::before { left: -20px; background: radial-gradient(circle at 0 100%, transparent 19.5px, #000 20px); }
.tab::after { right: -20px; background: radial-gradient(circle at 100% 100%, transparent 19.5px, #000 20px); }
.nav-link { color: #ffffff; transition: color 250ms ease; }
.nav-link:hover { color: rgba(255, 255, 255, 0.8); }
.cta { background: #ffffff; transition: background-color 250ms ease; }
.cta:hover { background: #e3e3e3; }
.burger span { position: absolute; left: 10px; width: 20px; height: 2px; border-radius: 10px; background: #757575; transition: transform 250ms ease, opacity 250ms ease; }
.burger span:nth-child(1) { top: 12px; }
.burger span:nth-child(2) { top: 19px; }
.burger span:nth-child(3) { top: 26px; }
.burger[aria-expanded="true"] span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.burger[aria-expanded="true"] span:nth-child(2) { opacity: 0; }
.burger[aria-expanded="true"] span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
.menu-in { animation: menuIn 250ms ease both; }
@keyframes menuIn { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
.lang-pill { border: 1px solid rgba(255, 255, 255, 0.5); background: rgba(255, 255, 255, 0.12); overflow: hidden; }
.lang-btn { color: rgba(255, 255, 255, 0.85); transition: background-color 200ms ease, color 200ms ease; }
.lang-btn[aria-pressed="true"] { background: rgba(255, 255, 255, 0.92); color: #0b2fb8; }
@media (prefers-reduced-motion: reduce) { .nav-dock.dock-ease, .menu-in, .nav-link, .cta, .burger span { transition: none; animation: none; } }

.app-icon { background: linear-gradient(180deg, #7cc4ff 0%, #2f6bff 45%, #0a2fe6 100%); box-shadow: none; }
*/
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { Download } from "lucide-react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Clipnest home": "Clipnest 首页",
  "Primary": "主导航",
  "Features": "功能",
  "Shelf": "收纳架",
  "Changelog": "更新日志",
  "Recorder": "录屏",
  "Help": "帮助",
  "Pricing": "价格",
  "Get the app": "下载应用",
  "Toggle menu": "展开或收起菜单",
  "Language": "语言"
};

const LINKS = ["Features", "Shelf", "Changelog", "Recorder", "Help", "Pricing"];

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
function useT(): T {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
}

function AppIcon() {
  return (
    <span className="app-icon relative grid place-items-center w-[30px] h-[30px] rounded-[8px] shrink-0" aria-hidden="true">
      <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
        <rect x="0" y="0" width="22" height="7" rx="3.5" fill="#ffffff" fillOpacity="0.92" />
        <rect x="4" y="11" width="14" height="2.4" rx="1.2" fill="#ffffff" fillOpacity="0.75" />
        <rect x="4" y="16" width="9" height="2.4" rx="1.2" fill="#ffffff" fillOpacity="0.55" />
      </svg>
    </span>
  );
}

function Nav({ menuOpen, setMenuOpen }: { menuOpen: boolean; setMenuOpen: (v: boolean) => void }) {
  const t = useT();
  return (
    <nav aria-label={t("Primary")} className="tab relative bg-bar rounded-b-[18px] p-[10px] max-[809px]:px-[10px] max-[809px]:py-[5px]">
      <div className="flex items-center justify-between gap-[40px] h-[33px] max-[809px]:h-[40px]">
        <a href="#" aria-label={t("Clipnest home")} className="flex items-center gap-[10px] shrink-0">
          <AppIcon />
          <span className="text-white text-[16px] font-semibold tracking-[-0.32px] leading-none">Clipnest</span>
        </a>
        <ul className="hidden min-[810px]:flex items-center gap-[20px] opacity-60">
          {LINKS.map((l) => (
            <li key={l}>
              <a href="#" className="nav-link text-[14px] font-medium tracking-[-0.28px] whitespace-nowrap">{t(l)}</a>
            </li>
          ))}
        </ul>
        <a href="#" className="cta hidden min-[810px]:inline-flex items-center gap-[6px] h-[33px] px-[16px] rounded-[8px] text-black text-[12px] font-semibold whitespace-nowrap">
          <Download size={13} strokeWidth={2.5} />
          <span>{t("Get the app")}</span>
        </a>
        <button
          type="button"
          aria-label={t("Toggle menu")}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="burger relative w-10 h-10 min-[810px]:hidden"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      {menuOpen && (
        <div className="menu-in min-[810px]:hidden pt-[49px] pb-[5px]">
          <ul className="flex flex-col gap-[30px] pl-[30px] opacity-60">
            {LINKS.map((l) => (
              <li key={l}>
                <a href="#" onClick={() => setMenuOpen(false)} className="nav-link block text-[24px] leading-[29px] font-normal tracking-[-0.48px]">{t(l)}</a>
              </li>
            ))}
          </ul>
          <a href="#" onClick={() => setMenuOpen(false)} className="cta mt-[51px] flex items-center justify-center gap-[6px] h-[33px] w-full rounded-[8px] text-black text-[12px] font-semibold">
            <Download size={13} strokeWidth={2.5} />
            <span>{t("Get the app")}</span>
          </a>
        </div>
      )}
    </nav>
  );
}

function LangSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div role="group" aria-label={t("Language")} className="lang-pill absolute top-5 right-5 z-10 flex items-center rounded-full">
      <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")} className="lang-btn h-[28px] px-[12px] text-[12px] font-medium">EN</button>
      <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")} className="lang-btn h-[28px] px-[12px] text-[12px] font-medium">中文</button>
    </div>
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
  const [menuOpen, setMenuOpenState] = useState(false);
  const dockRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  };

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);

  const setMenuOpen = (v: boolean) => {
    const dock = dockRef.current;
    if (dock) {
      dock.classList.add("dock-ease");
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => dock.classList.remove("dock-ease"), 320);
    }
    setMenuOpenState(v);
  };

  // Fixed dock: starts in the center of the first screen, docks to top: 0 as you scroll.
  useEffect(() => {
    const place = () => {
      const closed = window.innerWidth >= 810 ? 53 : 50;
      const y = menuOpen ? 0 : Math.max(0, window.innerHeight / 2 - closed / 2 - window.scrollY);
      dockRef.current?.style.setProperty("--dock", `${y}px`);
    };
    const onResize = () => {
      if (window.innerWidth >= 810 && menuOpen) setMenuOpenState(false);
      place();
    };
    place();
    window.addEventListener("scroll", place, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", place);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <div className="font-sans">
        <div ref={dockRef} className="nav-dock">
          <Nav menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
        </div>
        <div data-s2t-ignore className="stage relative min-h-screen overflow-hidden">
          <span className="stage-glow" style={{ width: 640, height: 420, left: "4%", top: "12%", background: "radial-gradient(closest-side, rgba(120, 210, 255, 0.55), rgba(120, 210, 255, 0))" }} />
          <span className="stage-glow" style={{ width: 580, height: 400, right: "2%", top: "48%", background: "radial-gradient(closest-side, rgba(255, 255, 255, 0.45), rgba(255, 255, 255, 0))" }} />
          <LangSwitch />
        </div>
        <div data-s2t-ignore className="h-[80vh] bg-filler" aria-hidden="true" />
      </div>
    </LangContext.Provider>
  );
}
