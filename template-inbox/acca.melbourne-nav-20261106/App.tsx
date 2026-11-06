/* index.css
Google Fonts: https://fonts.googleapis.com/css2?family=Albert+Sans:wght@400;600&family=Noto+Sans+SC:wght@400;600&display=swap

@import "tailwindcss";
@theme inline {
  --font-sans: "Albert Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-stage: #56a9d2;
  --color-filler: #4f9fc8;
  --color-ink: #043c59;
  --color-line: rgba(4, 60, 89, 0.22);
  --color-mark: rgba(4, 60, 89, 0.35);
}
html { background: #56a9d2; color: #043c59; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
body { font-size: 16px; }
@media (min-width: 768px) { body { font-size: 20.8px; } }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }

.side-panel {
  position: fixed; top: 50%; left: 50%; z-index: 30;
  transform: translate(-50%, -50%);
  width: 250px; height: min(900px, calc(100vh - 48px));
  background: #56a9d2;
  box-shadow: none;
  outline: 1px solid rgba(4, 60, 89, 0.22);
}
.search-input::placeholder { color: rgba(0, 0, 0, 0.3); opacity: 1; }
.lang-btn { opacity: 0.45; transition: opacity 150ms ease; }
.lang-btn:hover { opacity: 0.7; }
.lang-btn[aria-pressed="true"] { opacity: 1; text-decoration: underline; text-decoration-thickness: 1.5px; text-underline-offset: 4px; }
.stage-mark { position: absolute; width: 28px; height: 28px; border-color: rgba(4, 60, 89, 0.35); border-style: solid; border-width: 0; }
@media (max-width: 767px) { .stage-mark.is-top { top: 72px !important; } }
.drop { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 300ms ease; }
.drop[data-open="true"] { grid-template-rows: 1fr; }
.drop > div { overflow: hidden; }
@media (prefers-reduced-motion: reduce) { .drop, .lang-btn { transition: none; } }
*/
import { createContext, useContext, useEffect, useState, type CSSProperties } from "react";
import { Search } from "lucide-react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Kestrel Institute for Recent Art": "Kestrel 当代艺术研究院",
  "Institute for": "当代",
  "Recent": "艺术",
  "Art": "研究院",
  "Programme": "节目单",
  "Current Shows": "正在展出",
  "Learning": "学习",
  "Online Room": "线上展厅",
  "Listening": "收听",
  "Films": "影像",
  "Books & Prints": "图书与版画",
  "Artist Index": "艺术家索引",
  "Plan a Visit": "参观指南",
  "Accessibility": "无障碍",
  "Our Story": "关于我们",
  "Store": "商店",
  "Give": "支持我们",
  "Spaces to Hire": "场地租用",
  "Newsletter": "订阅通讯",
  "Search Kestrel": "搜索 Kestrel",
  "Open Wed–Sun": "周三至周日开放",
  "11am–6pm": "11:00–18:00",
  "Menu": "菜单",
  "Close": "关闭",
  "Open menu": "打开菜单",
  "Search": "搜索",
  "Submit search": "提交搜索",
  "Language": "语言",
  "Kestrel home": "Kestrel 首页",
  "Primary": "主导航",
  "Kestrel · Sidebar Nav": "Kestrel · 侧栏导航",
};

const GROUPS: string[][] = [
  ["Programme", "Current Shows", "Learning", "Online Room"],
  ["Listening", "Films", "Books & Prints", "Artist Index"],
  ["Plan a Visit", "Accessibility", "Our Story", "Store", "Give", "Spaces to Hire"],
  ["Newsletter"],
];
const FULL_NAME = ["Kestrel", "Institute for", "Recent", "Art"];

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
function useT(): T {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
}

const linkCls = "whitespace-nowrap hover:opacity-70 transition-opacity duration-150";

function Wordmark(props: { className?: string; width?: number; height?: number }) {
  return (
    <svg viewBox="0 0 67 27" fill="none" stroke="currentColor" strokeWidth={5.5} aria-hidden="true" {...props}>
      <path d="M2.75 0V27M2.75 19.5L14.5 8.5M7.6 15L15.5 27" />
      <path d="M19.5 2.75H25M22.25 8.5V27" />
      <path d="M31.25 8.5V27M31.25 16.5Q31.25 11 36.75 11H42.5" />
      <path d="M63.5 8.5V27M63.5 16.5Q63.5 11 58 11H51.5Q46 11 46 16.5V19Q46 24.25 51.5 24.25H58Q63.5 24.25 63.5 19" />
    </svg>
  );
}

function LangSwitch({ size }: { size: "desktop" | "mobile" }) {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div role="group" aria-label={t("Language")} className={`flex items-center gap-[6px] ${size === "desktop" ? "text-[20.8px]" : "text-[16px]"}`}>
      <button type="button" data-lang="en" aria-pressed={lang === "en"} className="lang-btn" onClick={() => setLang("en")}>EN</button>
      <span aria-hidden="true" className="opacity-[0.45]">/</span>
      <button type="button" data-lang="zh" aria-pressed={lang === "zh"} className="lang-btn" onClick={() => setLang("zh")}>中文</button>
    </div>
  );
}

function Groups({ listCls }: { listCls: string }) {
  const t = useT();
  return (
    <>
      {GROUPS.map((g, i) => (
        <ul key={i} className={listCls}>
          {g.map((label) => (
            <li key={label}><a href="#" className={linkCls}>{t(label)}</a></li>
          ))}
        </ul>
      ))}
    </>
  );
}

function SearchForm({ mobile }: { mobile?: boolean }) {
  const t = useT();
  return (
    <form role="search" onSubmit={(e) => e.preventDefault()} className={mobile ? "relative py-3 border-b-2 border-ink" : "relative mb-[20.8px] rounded-[2.6px]"}>
      <button type="submit" aria-label={t("Submit search")} className={`absolute left-0 ${mobile ? "top-[16px]" : "top-[4px]"} w-[20.8px] h-[20.8px] hover:opacity-70 transition-opacity duration-150`}>
        <Search size={18} strokeWidth={2} />
      </button>
      <input
        type="search"
        placeholder={t("Search Kestrel")}
        className={`search-input w-full bg-transparent rounded-[2.6px] py-[2.6px] pr-[5.2px] ${mobile ? "pl-[28px] text-[18px]" : "pl-[31.2px] text-[20.8px] leading-[24.96px]"} outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-ink`}
      />
    </form>
  );
}

function Hours() {
  const t = useT();
  return <p>{t("Open Wed–Sun")}<br />{t("11am–6pm")}</p>;
}

function DesktopSidebar() {
  const t = useT();
  return (
    <header className="side-panel hidden md:flex flex-col gap-[20.8px] overflow-auto pt-[15.6px] pb-[15.6px] pl-[15.6px] pr-0 text-ink text-[20.8px] leading-[24.96px]">
      <a href="#" aria-label={t("Kestrel home")} className="flex flex-col gap-[7.8px]">
        <Wordmark width={67} height={27} />
        <div className="font-semibold">
          {FULL_NAME.map((line, i) => (
            <span key={line}>{t(line)}{i < FULL_NAME.length - 1 && <br />}</span>
          ))}
        </div>
      </a>
      <nav aria-label={t("Primary")} className="flex-1 flex flex-col">
        <Groups listCls="max-w-[7rem] mb-[20.8px]" />
        <LangSwitch size="desktop" />
      </nav>
      <div className="flex flex-col">
        <SearchForm />
        <Hours />
      </div>
    </header>
  );
}

function MobileBar(props: { menuOpen: boolean; searchOpen: boolean; toggleMenu: () => void; toggleSearch: () => void }) {
  const t = useT();
  return (
    <header className="md:hidden fixed top-0 inset-x-0 z-30 bg-stage text-ink text-[16px] leading-[20px]">
      <div className="relative mx-3 h-12 flex items-center justify-between border-b-2 border-ink">
        <button type="button" aria-label={t("Open menu")} aria-expanded={props.menuOpen} aria-controls="m-menu" onClick={props.toggleMenu} className="hover:opacity-70 transition-opacity duration-150">
          <span className={props.menuOpen ? "hidden" : ""}>{t("Menu")}</span>
          <span className={props.menuOpen ? "" : "hidden"}>{t("Close")}</span>
        </button>
        <a href="#" aria-label={t("Kestrel home")} className="absolute left-1/2 -translate-x-1/2">
          <Wordmark className="h-5 w-auto" />
        </a>
        <div className="flex items-center gap-3">
          <LangSwitch size="mobile" />
          <button type="button" aria-label={t("Search")} aria-expanded={props.searchOpen} onClick={props.toggleSearch} className="hover:opacity-70 transition-opacity duration-150">
            <Search size={18} strokeWidth={2} />
          </button>
        </div>
      </div>
      <div className="drop mx-3" data-open={props.searchOpen}>
        <div><SearchForm mobile /></div>
      </div>
      <div id="m-menu" className="drop mx-3" data-open={props.menuOpen}>
        <div>
          <div className="py-3 border-b-2 border-ink text-[18px] leading-[1.5]">
            <Groups listCls="mb-4" />
            <Hours />
          </div>
        </div>
      </div>
    </header>
  );
}

const marks: CSSProperties[] = [
  { top: 32, left: 32, borderTopWidth: 1.5, borderLeftWidth: 1.5 },
  { top: 32, right: 32, borderTopWidth: 1.5, borderRightWidth: 1.5 },
  { bottom: 32, left: 32, borderBottomWidth: 1.5, borderLeftWidth: 1.5 },
  { bottom: 32, right: 32, borderBottomWidth: 1.5, borderRightWidth: 1.5 },
];

export default function App() {
  const [lang, setLangState] = useState<Lang>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    try { if (localStorage.getItem("lang") === "zh") setLangState("zh"); } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh" ? ZH["Kestrel · Sidebar Nav"] : "Kestrel · Sidebar Nav";
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("lang", l); } catch {}
  };

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <div className="font-sans text-ink">
        <DesktopSidebar />
        <MobileBar
          menuOpen={menuOpen}
          searchOpen={searchOpen}
          toggleMenu={() => { setMenuOpen((o) => !o); setSearchOpen(false); }}
          toggleSearch={() => { setSearchOpen((o) => !o); setMenuOpen(false); }}
        />
        <div data-s2t-ignore className="relative min-h-screen bg-stage" aria-hidden="true">
          {marks.map((style, i) => <span key={i} className={i < 2 ? "stage-mark is-top" : "stage-mark"} style={style} />)}
        </div>
        <div data-s2t-ignore className="h-[80vh] bg-filler" aria-hidden="true" />
      </div>
    </LangContext.Provider>
  );
}
