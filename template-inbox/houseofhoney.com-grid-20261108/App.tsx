/* index.css
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400&family=Noto+Sans+SC:wght@400&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-cocoa: #331917;
  --color-blush: #edccbe;
}
html { background: #edccbe; color: #331917; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
*/
import { createContext, useContext, useEffect, useState } from "react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Lantern Nave": "灯影中殿",
  "Blue Hour Study": "蓝调书房",
  "Cloister Hall": "回廊长厅",
  "Whitewash Terrace": "白墙露台",
  "Slow Morning Suite": "慢早晨套房",
  "Spiral Gallery": "螺旋画廊",
  "45.5231° N, 122.6765° W": "北纬 45.5231°，西经 122.6765°",
  "47.6062° N, 122.3321° W": "北纬 47.6062°，西经 122.3321°",
  "43.7696° N, 11.2558° E": "北纬 43.7696°，东经 11.2558°",
  "36.4618° N, 25.3753° E": "北纬 36.4618°，东经 25.3753°",
  "40.7306° N, 73.9866° W": "北纬 40.7306°，西经 73.9866°",
  "40.7830° N, 73.9590° W": "北纬 40.7830°，西经 73.9590°",
  "Tall white nave with pointed arches and warm ceiling light": "尖拱高耸、顶光温暖的白色中殿",
  "Wooden chair by a curtained window at dusk": "黄昏时分窗帘边的一把木椅",
  "Vaulted stone hall with sunlight between the arches": "阳光穿过拱券的石砌长厅",
  "Whitewashed rooftop terrace with a wooden railing": "带木栏杆的白墙屋顶露台",
  "Unmade linen bed with a green mug on the nightstand": "床头放着绿色马克杯的亚麻床铺",
  "White spiral atrium under a glass dome": "玻璃穹顶下的白色螺旋中庭",
  "Language": "语言",
};

const PROJECTS = [
  { name: "Lantern Nave", coords: "45.5231° N, 122.6765° W", src: "https://picsum.photos/id/508/704/880", alt: "Tall white nave with pointed arches and warm ceiling light" },
  { name: "Blue Hour Study", coords: "47.6062° N, 122.3321° W", src: "https://picsum.photos/id/311/704/880", alt: "Wooden chair by a curtained window at dusk" },
  { name: "Cloister Hall", coords: "43.7696° N, 11.2558° E", src: "https://picsum.photos/id/546/704/880", alt: "Vaulted stone hall with sunlight between the arches" },
  { name: "Whitewash Terrace", coords: "36.4618° N, 25.3753° E", src: "https://picsum.photos/id/947/704/880", alt: "Whitewashed rooftop terrace with a wooden railing" },
  { name: "Slow Morning Suite", coords: "40.7306° N, 73.9866° W", src: "https://picsum.photos/id/691/704/880", alt: "Unmade linen bed with a green mug on the nightstand" },
  { name: "Spiral Gallery", coords: "40.7830° N, 73.9590° W", src: "https://picsum.photos/id/949/704/880", alt: "White spiral atrium under a glass dome" },
];

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
function useT(): T {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
}

function LangSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div role="group" aria-label={t("Language")} className="absolute right-4 top-4 z-20 flex gap-1 lg:right-6 lg:top-6">
      {(["en", "zh"] as const).map((l) => (
        <button
          key={l}
          type="button"
          data-lang={l}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`h-7 w-11 border border-cocoa text-[13px] leading-none transition-colors duration-300 ${
            lang === l ? "bg-cocoa text-blush" : "bg-blush text-cocoa hover:bg-cocoa/20"
          }`}
        >
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

function ProjectGrid() {
  const t = useT();
  return (
    <section className="relative bg-blush px-2 text-cocoa">
      <LangSwitch />
      <div className="grid grid-cols-1 gap-y-[60px] lg:grid-cols-3 lg:gap-x-2 lg:gap-y-24">
        {PROJECTS.map((p, i) => (
          <a key={p.name} href="#" className="group block">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src={p.src}
                alt={t(p.alt)}
                loading={i >= 3 ? "lazy" : undefined}
                className="h-full w-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.65,0.05,0.36,1)] group-hover:scale-[1.04]"
              />
            </div>
            <div className="flex flex-col gap-2 bg-blush pt-4 text-cocoa">
              <h3 className="truncate text-[16px] uppercase leading-[1.3] lg:text-[17.75px]">{t(p.name)}</h3>
              <p className="truncate text-[14px] leading-[1.3] opacity-60 lg:text-[15.75px]">{t(p.coords)}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export default function App() {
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
  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <main className="bg-blush py-[10vh] font-sans text-cocoa">
        <ProjectGrid />
      </main>
    </LangContext.Provider>
  );
}
