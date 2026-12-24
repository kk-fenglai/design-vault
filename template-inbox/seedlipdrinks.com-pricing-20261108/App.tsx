/* index.css
@import url("https://fonts.googleapis.com/css2?family=Libre+Caslon+Text:ital,wght@0,400;1,400&family=Montserrat:wght@600&family=Noto+Sans+SC:wght@600&family=Noto+Serif+SC:wght@400&display=swap");

@import "tailwindcss";
@theme inline {
  --font-serif: "Libre Caslon Text", "Noto Serif SC", ui-serif, Georgia, serif;
  --font-sans: "Montserrat", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-page: #fff1e4;
  --color-ink: #154734;
  --color-line: #d0d5cc;
}
html {
  min-height: 100%;
  background-color: #fff1e4;
  color: #154734;
  -webkit-font-smoothing: antialiased;
}
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .vol { font-style: normal; }
.no-scrollbar { scrollbar-width: none; }
.no-scrollbar::-webkit-scrollbar { display: none; }

.arch {
  opacity: 0;
  transition: opacity 1s cubic-bezier(0.4, 0, 0.2, 1);
}
.arch[data-in] { opacity: 1; }
.arch-photo {
  transform: translateY(8%);
  transition: transform 1s cubic-bezier(0.4, 0, 0.2, 1);
}
.arch[data-in] .arch-photo { transform: translateY(0); }
.arch[data-in]:hover .arch-photo { transform: translateY(-5%); }
.lang-btn { color: #154734; border-radius: 9999px; transition: background-color 0.2s ease, color 0.2s ease; }
.lang-btn[aria-pressed="true"] { background-color: #154734; color: #ffffff; }
@media (prefers-reduced-motion: reduce) {
  .arch, .arch-photo, .lang-btn { transition: none; }
  .arch { opacity: 1; }
  .arch-photo { transform: none; }
}
*/

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Botanical spirits": "草本蒸馏饮",
  "Language": "语言",
  "Hearth 27": "炉边 27",
  "Meadow 63": "草甸 63",
  "Orchard 11": "果园 11",
  "Tidepool 5": "潮池 5",
  ", 700ml": "，700ml",
  "A hand holding a small bottle against a peach wall": "桃粉色墙前，一只手举着一小瓶酒",
  "A small corked glass bottle among green leaves": "绿叶丛中的一只软木塞小玻璃瓶",
  "A hand holding a bottle of bright orange drink": "一只手握着一瓶亮橙色的饮料",
  "A blue glass bottle with botanicals inside": "装着草本的蓝色玻璃瓶",
  "Drawn from the warmth of a wood-fired kitchen. Toasted oak, pink peppercorn and dried peach meet a bright orange peel lift and a dry clove close.": "灵感来自柴火厨房的暖意。烘烤橡木、粉红胡椒与蜜桃干相遇，橙皮提亮香气，尾韵是干爽的丁香。",
  "Picked at the edge of a June field. Snap peas, lemon thyme and green basil, softened with a cool cucumber note and a crisp hay finish.": "采自六月的田埂边。甜豆、柠檬百里香和罗勒，叠上清凉的黄瓜香，收尾是爽脆的干草气息。",
  "A sunny citrus pour built on blood orange, yuzu and fresh ginger root. A pinch of grains of paradise keeps every sip lively and dry.": "以血橙、柚子和鲜姜调出一杯阳光般的柑橘风味，再添一撮天堂椒，让每一口都鲜活干爽。",
  "Sea fennel, white grapefruit and a whisper of juniper, cut with bergamot and salted lime leaf. Small batch, back in stock this spring—check back soon!": "海茴香、白葡萄柚和一丝杜松子，再以佛手柑与盐渍青柠叶提味。小批量酿制，春季补货，敬请留意！",
  "Buy now": "立即购买"
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });

function useT(): T {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
}

type Card = { name: string; gradient: string; photo: string; alt: string; description: string };

const cards = (t: T): Card[] => [
  {
    name: t("Hearth 27"),
    gradient: "linear-gradient(143deg, #f0bf9b 21.85%, #985746 100%)",
    photo: "https://images.unsplash.com/photo-1643373975689-3e4e89b9ee98?w=600&h=800&fit=crop&q=75&auto=format",
    alt: t("A hand holding a small bottle against a peach wall"),
    description: t("Drawn from the warmth of a wood-fired kitchen. Toasted oak, pink peppercorn and dried peach meet a bright orange peel lift and a dry clove close."),
  },
  {
    name: t("Meadow 63"),
    gradient: "linear-gradient(141deg, #e3e48d 21.33%, #6a8b31 101.9%)",
    photo: "https://images.unsplash.com/photo-1638273884251-b08d19baf743?w=600&h=800&fit=crop&q=75&auto=format",
    alt: t("A small corked glass bottle among green leaves"),
    description: t("Picked at the edge of a June field. Snap peas, lemon thyme and green basil, softened with a cool cucumber note and a crisp hay finish."),
  },
  {
    name: t("Orchard 11"),
    gradient: "linear-gradient(166deg, #fdd086 18.03%, #e35c2b 98.44%)",
    photo: "https://images.unsplash.com/photo-1566846128021-b940b0eec910?w=600&h=800&fit=crop&q=75&auto=format",
    alt: t("A hand holding a bottle of bright orange drink"),
    description: t("A sunny citrus pour built on blood orange, yuzu and fresh ginger root. A pinch of grains of paradise keeps every sip lively and dry."),
  },
  {
    name: t("Tidepool 5"),
    gradient: "linear-gradient(143deg, #b9d3dc 21.85%, #3d868e 100%)",
    photo: "https://images.unsplash.com/photo-1565195712699-0e12ad9d5ff9?w=600&h=800&fit=crop&q=75&auto=format",
    alt: t("A blue glass bottle with botanicals inside"),
    description: t("Sea fennel, white grapefruit and a whisper of juniper, cut with bergamot and salted lime leaf. Small batch, back in stock this spring—check back soon!"),
  },
];

function Arch({ card }: { card: Card }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px 0px" });
  return (
    <div
      ref={ref}
      data-in={inView ? "" : undefined}
      className="arch relative aspect-[3/4] w-full overflow-hidden rounded-t-full"
      style={{ backgroundImage: card.gradient }}
    >
      <img src={card.photo} alt={card.alt} loading="lazy" className="arch-photo absolute inset-x-0 top-0 h-[110%] w-full object-cover" />
    </div>
  );
}

function PriceCard({ card }: { card: Card }) {
  const t = useT();
  return (
    <li className="flex w-[272px] shrink-0 snap-center flex-col gap-y-4 lg:w-auto lg:flex-1 lg:gap-y-5">
      <Arch card={card} />
      <div>
        <h3 className="w-full text-center text-[20px] font-normal leading-[24px] lg:text-[26px] lg:leading-[31.2px]">
          {card.name}
          <span className="vol italic text-[18px] leading-[27px] lg:text-[22px] lg:leading-[33px]">{t(", 700ml")}</span>
        </h3>
        <p className="mx-auto my-2 max-w-[284px] border-y border-line py-2 text-center text-[16px] font-light leading-[24px] lg:my-3 lg:py-3 lg:text-[18px] lg:leading-[27px]">
          {card.description}
        </p>
        <p className="w-full text-center">
          <span className="text-[20px] leading-[30px] lg:text-[26px] lg:leading-[39px]">$29.50</span>
        </p>
      </div>
      <div className="mt-auto flex flex-col items-center">
        <button
          type="button"
          className="flex h-[45px] w-[170px] items-center justify-center rounded-[3px] bg-ink px-6 font-sans text-[14px] font-semibold uppercase leading-[1.2] tracking-[0.1em] text-white transition-colors duration-100 ease-linear lg:h-[51px] lg:w-[200px] lg:px-8 lg:text-[16px]"
        >
          {t("Buy now")}
        </button>
      </div>
    </li>
  );
}

function LangSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div
      role="group"
      aria-label={t("Language")}
      data-s2t-ignore
      className="absolute -top-[52px] right-[16px] z-20 flex items-center gap-[2px] rounded-full border border-ink p-[2px] font-sans text-[12px] font-semibold leading-none lg:right-[40px] xl:right-[80px]"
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

function PriceRow() {
  const t = useT();
  return (
    <section aria-label={t("Botanical spirits")} className="relative mx-auto w-full max-w-[1920px]">
      <ul className="no-scrollbar flex list-none snap-x snap-mandatory gap-[10vw] overflow-x-auto px-[15.5vw] pb-[8px] pt-[6px] lg:justify-center lg:gap-10 lg:overflow-visible lg:px-[40px] xl:gap-12 xl:px-[80px]">
        {cards(t).map((card) => (
          <PriceCard key={card.photo} card={card} />
        ))}
      </ul>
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
      <div aria-hidden="true" data-s2t-ignore className="fixed inset-0 -z-10 bg-page" />
      <main className="relative flex min-h-screen flex-col justify-center py-[10vh] font-serif text-ink">
        <PriceRow />
      </main>
    </LangContext.Provider>
  );
}
