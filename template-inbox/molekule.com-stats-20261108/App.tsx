/* index.css
Google Fonts:
https://fonts.googleapis.com/css2?family=Inter:wght@300;400;700&family=Newsreader:ital,opsz,wght@0,6..72,400;1,6..72,400&family=Noto+Sans+SC:wght@300;400;700&family=Noto+Serif+SC:wght@400&display=swap

@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Newsreader", "Noto Serif SC", ui-serif, Georgia, serif;
  --color-paper: #ffffff;
  --color-ink: #000000;
  --color-snow: #f9fbf9;
  --color-mist: #d4d5d4;
  --color-sage: #dce7db;
  --color-mint: #a4f4c9;
  --color-hair: #dfe0df;
}
html {
  min-height: 100%;
  background-color: #ffffff;
  color: #f9fbf9;
  -webkit-font-smoothing: antialiased;
}
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .hl-em { display: inline-block; font-style: normal; margin-left: 0; }
html[lang="zh-CN"] .hl { line-height: 1.3; }

.size-row {
  border-top: 1px solid rgba(152, 155, 151, 0.5);
  background-color: rgba(0, 0, 0, 0);
  transition: background-color 0.5s ease, border-color 0.5s ease;
}
.size-row[data-open] { background-color: rgba(0, 0, 0, 0.45); border-top-color: transparent; }
.size-trigger { color: #d4d5d4; opacity: 0.55; transition: opacity 0.4s ease, color 0.4s ease; }
.size-row[data-open] .size-trigger { color: #ffffff; opacity: 1; }
.size-name { font-weight: 400; }
.size-row[data-open] .size-name { font-weight: 700; }
.size-panel {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition: grid-template-rows 0.5s ease, opacity 0.5s ease;
}
.size-row[data-open] .size-panel { grid-template-rows: 1fr; opacity: 1; }
.size-bar { display: block; height: 2px; width: 0; min-width: 0; transition: width 0.5s ease; }
.size-row[data-open] .size-bar { width: calc(var(--ref) * var(--r)); min-width: 2px; }
.lang-btn { color: #d4d5d4; border-radius: 0; transition: background-color 0.2s ease, color 0.2s ease; }
.lang-btn[aria-pressed="true"] { background-color: #d4d5d4; color: #000000; border-radius: 9999px; }
@media (prefers-reduced-motion: reduce) {
  .size-row, .size-trigger, .size-panel, .size-bar, .lang-btn { transition: none; }
}
*/

import { createContext, useContext, useEffect, useState, type CSSProperties } from "react";
import { Pause } from "lucide-react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Particle sizes": "颗粒尺寸",
  "Language": "语言",
  "Layered capture": "分层捕集",
  "Filter what": "把看不见的",
  "slips past you.": "一并滤掉。",
  "Sunlight catches the dust on a windowsill—but most of what drifts indoors is far too fine to spot. Stillair units sense it, trap it, and break it down.": "阳光照得见窗台浮尘，飘进屋里的多数颗粒却细到看不见。Stillair 会感知、捕集并分解它们。",
  "Dandelion seed head held up against a dark background": "深色背景前举起的一朵蒲公英绒球",
  "Side by side:": "大小对比：",
  "Playback progress": "播放进度",
  "Pause": "暂停",
  "Pollen": "花粉",
  "12–90 microns": "12–90 微米",
  "Pollen rides in on jackets, pets and open windows, then settles into rugs and bedding. Its size makes it one of the first things a dense fiber layer pulls out of circulating air.": "花粉会跟着外套、宠物和敞开的窗户进屋，再落进地毯和床品里。它个头大，是致密纤维层最先从循环空气中拦下的颗粒之一。",
  "Pollen grain": "花粉粒",
  "Human hair": "头发丝",
  "Pet dander": "宠物皮屑",
  "1–9 microns": "1–9 微米",
  "Tiny flakes of skin shed by cats and dogs stay airborne for hours and cling to fabric. A sealed intake keeps them moving toward the filter instead of back onto the sofa.": "猫狗脱落的细小皮屑能在空气中飘上好几个小时，还爱粘在织物上。密封进风口让它们一路流向滤网，而不是落回沙发。",
  "Dander flake": "皮屑碎片",
  "Fine sand": "细沙粒",
  "Mold spores": "霉菌孢子",
  "3–12 microns": "3–12 微米",
  "Spores float through a room long before any patch appears on a wall. Continuous low-speed airflow lifts them from corners where damp air tends to linger.": "墙上还没长出霉斑，孢子早已在房间里飘荡。持续的低速气流会把它们从潮气聚集的角落里带出来。",
  "Mold spore": "单个孢子",
  "Skin cell": "皮肤细胞",
  "Bacteria": "细菌",
  "0.4–4 microns": "0.4–4 微米",
  "Airborne bacteria travel on droplets from coughs, cooking steam and shaken towels. The capture layer holds them in place so the reactive stage can break them apart.": "空气中的细菌搭着咳嗽飞沫、烹饪蒸汽和抖毛巾扬起的水汽四处移动。捕集层先把它们固定住，再交给反应层分解。",
  "Bacterium": "单个细菌",
  "Red blood cell": "红细胞",
  "Fine dust": "细颗粒物",
  "0.1–2.5 microns": "0.1–2.5 微米",
  "Smoke, traffic exhaust and the haze from a hot pan all land in this range. Particles this small slip deep into the lungs, so the sensor ramps the fan up the moment levels rise.": "烟雾、汽车尾气和热锅冒出的油烟都在这个范围。这么小的颗粒能深入肺部，所以浓度一升高，传感器就立刻调高风速。",
  "Smoke particle": "烟雾颗粒",
  "Viruses": "病毒",
  "0.02–0.3 microns": "0.02–0.3 微米",
  "Viruses move on the smallest droplets and can hang in still air for a long time. Steady air changes per hour keep them from collecting in shared rooms.": "病毒附着在最微小的飞沫上，能在静止的空气中滞留很久。稳定的每小时换气次数让它们无法在共用空间里积聚。",
  "Virus": "病毒颗粒",
  "VOCs": "挥发性有机物",
  "< 0.002 microns": "< 0.002 微米",
  "Volatile compounds are gases released by paint, solvents and new furniture. They are too small for any fiber to hold, so a catalytic stage breaks them down into harmless traces.": "挥发性化合物是油漆、溶剂和新家具释放的气体。它们小到任何纤维都拦不住，只能靠催化层分解成无害的微量物质。",
  "VOC molecule": "VOC 分子"
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });

function useT(): T {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
}

const PHOTO = "https://picsum.photos/id/239/1100/1400";

const rows = (t: T) => [
  {
    name: t("Pollen"),
    range: t("12–90 microns"),
    body: t("Pollen rides in on jackets, pets and open windows, then settles into rugs and bedding. Its size makes it one of the first things a dense fiber layer pulls out of circulating air."),
    a: { label: t("Pollen grain"), value: "12µm" },
    b: { label: t("Human hair"), value: "70µm" },
    ratio: 0.171,
  },
  {
    name: t("Pet dander"),
    range: t("1–9 microns"),
    body: t("Tiny flakes of skin shed by cats and dogs stay airborne for hours and cling to fabric. A sealed intake keeps them moving toward the filter instead of back onto the sofa."),
    a: { label: t("Dander flake"), value: "6µm" },
    b: { label: t("Fine sand"), value: "50µm" },
    ratio: 0.12,
  },
  {
    name: t("Mold spores"),
    range: t("3–12 microns"),
    body: t("Spores float through a room long before any patch appears on a wall. Continuous low-speed airflow lifts them from corners where damp air tends to linger."),
    a: { label: t("Mold spore"), value: "4µm" },
    b: { label: t("Skin cell"), value: "30µm" },
    ratio: 0.133,
  },
  {
    name: t("Bacteria"),
    range: t("0.4–4 microns"),
    body: t("Airborne bacteria travel on droplets from coughs, cooking steam and shaken towels. The capture layer holds them in place so the reactive stage can break them apart."),
    a: { label: t("Bacterium"), value: "1.5µm" },
    b: { label: t("Red blood cell"), value: "7µm" },
    ratio: 0.214,
  },
  {
    name: t("Fine dust"),
    range: t("0.1–2.5 microns"),
    body: t("Smoke, traffic exhaust and the haze from a hot pan all land in this range. Particles this small slip deep into the lungs, so the sensor ramps the fan up the moment levels rise."),
    a: { label: t("Smoke particle"), value: "0.8µm" },
    b: { label: t("Bacterium"), value: "3µm" },
    ratio: 0.267,
  },
  {
    name: t("Viruses"),
    range: t("0.02–0.3 microns"),
    body: t("Viruses move on the smallest droplets and can hang in still air for a long time. Steady air changes per hour keep them from collecting in shared rooms."),
    a: { label: t("Virus"), value: "0.1µm" },
    b: { label: t("Bacterium"), value: "1µm" },
    ratio: 0.1,
  },
  {
    name: t("VOCs"),
    range: t("< 0.002 microns"),
    body: t("Volatile compounds are gases released by paint, solvents and new furniture. They are too small for any fiber to hold, so a catalytic stage breaks them down into harmless traces."),
    a: { label: t("VOC molecule"), value: "0.001µm" },
    b: { label: t("Virus"), value: "0.1µm" },
    ratio: 0.01,
  },
];

function Label({ label, value }: { label: string; value: string }) {
  return (
    <span className="text-[14px] leading-[20px] tracking-[0.25px] text-snow">
      {label} <strong className="font-bold">{value}</strong>
    </span>
  );
}

function SizeList() {
  const t = useT();
  const [open, setOpen] = useState(0);
  return (
    <div className="relative bg-ink/20 [--ref:150px] md:w-1/2 md:[--ref:384px]">
      {rows(t).map((row, i) => {
        const isOpen = i === open;
        return (
          <div key={i} className="size-row" data-open={isOpen || undefined}>
            <h3 className="text-[16px] font-normal leading-[24px]">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(i)}
                className="size-trigger flex w-full flex-wrap items-baseline gap-x-[16px] px-[24px] py-[24px] text-left text-[24px] leading-[32px] md:px-[50px] md:py-[33px] md:text-[28px] md:leading-[36px]"
              >
                <span className="size-name">{row.name}</span>
                <span className="font-light">{row.range}</span>
              </button>
            </h3>
            <div className="size-panel">
              <div className="overflow-hidden">
                <div className="px-[24px] pb-[37px] md:pl-[50px] md:pr-[44px]">
                  <p className="text-[16px] leading-[24px] tracking-[0.5px] text-snow">{row.body}</p>
                  <p className="mt-[24px] text-[14px] font-bold uppercase leading-[20px] tracking-[0.5px] text-sage">{t("Side by side:")}</p>
                  <div className="mt-[16px]">
                    <div className="grid grid-cols-[auto_1fr] items-center gap-x-[22px]">
                      <span className="size-bar bg-mint" style={{ "--r": row.ratio } as CSSProperties} />
                      <Label {...row.a} />
                    </div>
                    <div className="grid grid-cols-[auto_1fr] items-center gap-x-[22px]">
                      <span className="size-bar bg-hair" style={{ "--r": 1 } as CSSProperties} />
                      <Label {...row.b} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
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
      className="absolute right-[16px] top-[16px] z-20 flex items-center gap-[2px] rounded-full border border-mist/60 p-[2px] text-[12px] leading-none md:right-[20px] md:top-[20px]"
    >
      <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")} className="lang-btn px-[10px] py-[5px]">
        EN
      </button>
      <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")} className="lang-btn px-[10px] py-[5px]">
        中文
      </button>
    </div>
  );
}

function ParticlePanel() {
  const t = useT();
  return (
    <section aria-label={t("Particle sizes")} className="relative mx-auto w-full max-w-[1300px] overflow-hidden rounded-[20px] bg-ink">
      <div className="flex flex-col md:flex-row">
        <div className="relative flex flex-col md:min-h-[936px] md:w-1/2">
          <div className="relative z-10 px-[24px] pt-[32px] md:px-[60px] md:pt-[76px]">
            <p className="text-[14px] font-bold uppercase leading-[20px] tracking-[0.5px] text-mint">{t("Layered capture")}</p>
            <h2 className="hl mt-[17px] font-serif text-[36px] font-normal leading-[44px] text-white md:text-[45px] md:leading-[52px]">
              <span>{t("Filter what")}</span>
              <em className="hl-em ml-[0.25em] italic">{t("slips past you.")}</em>
            </h2>
            <p className="mt-[22px] max-w-[531px] text-[16px] leading-[24px] tracking-[0.5px] text-snow md:text-[22px] md:leading-[28px] md:tracking-normal">
              {t("Sunlight catches the dust on a windowsill—but most of what drifts indoors is far too fine to spot. Stillair units sense it, trap it, and break it down.")}
            </p>
          </div>
          <div className="relative mt-[24px] h-[300px] md:absolute md:inset-x-0 md:bottom-0 md:top-[240px] md:mt-0 md:h-auto">
            <img src={PHOTO} alt={t("Dandelion seed head held up against a dark background")} className="absolute inset-0 h-full w-full object-cover object-[50%_15%]" />
            <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.96)_0%,rgba(0,0,0,0.3)_45%,rgba(0,0,0,0.3)_100%)]" />
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[30%] bg-[linear-gradient(to_top,#000000,rgba(0,0,0,0))] md:hidden" />
          </div>
        </div>
        <SizeList />
      </div>

      <div className="relative z-10 flex items-center justify-between px-[24px] pb-[28px] pt-[20px] md:absolute md:bottom-[37px] md:left-[60px] md:w-[calc(50%-100px)] md:p-0">
        <div
          role="progressbar"
          aria-label={t("Playback progress")}
          aria-valuenow={40}
          aria-valuemin={0}
          aria-valuemax={100}
          className="relative h-[4px] w-[120px] overflow-hidden rounded-[4px] bg-[rgba(220,231,219,0.37)]"
        >
          <span className="absolute inset-y-0 left-0 w-[40%] rounded-[4px] bg-sage" />
        </div>
        <button type="button" aria-label={t("Pause")} className="flex size-[32px] items-center justify-center rounded-[50%] border-[1.5px] border-mist text-mist">
          <Pause size={14} strokeWidth={2} />
        </button>
      </div>

      <LangSwitch />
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
    } catch {}
  };
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <div aria-hidden="true" className="fixed inset-0 -z-10 bg-paper" />
      <main className="relative flex min-h-screen flex-col justify-center px-[24px] py-[10vh] font-sans md:px-[70px]">
        <ParticlePanel />
      </main>
    </LangContext.Provider>
  );
}
