/* index.css
Load: https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Rubik:wght@300..900&family=Noto+Sans+SC:wght@400;700&family=ZCOOL+KuaiLe&display=swap

@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-brand: #ff4b00;
}
html, body { overflow-x: clip; }
html { background: #ff4b00; color: #ff4b00; -webkit-font-smoothing: antialiased; }
body { margin: 0; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }

.display-black {
  font-family: "Rubik", "ZCOOL KuaiLe", ui-sans-serif, system-ui, sans-serif;
  font-weight: 400;
  font-variation-settings: "wght" 900;
}
html[lang="zh-CN"] .display-black { line-height: 1.3; }

.clip-scroller { scrollbar-width: none; cursor: grab; overscroll-behavior-x: contain; }
.clip-scroller::-webkit-scrollbar { display: none; }
.clip-scroller.is-dragging { cursor: grabbing; }
.clip-scroller.is-dragging a { pointer-events: none; }

.corner-tick { position: absolute; width: 24px; height: 24px; border-color: #ff4b00; border-style: solid; border-width: 0; pointer-events: none; }
.corner-tick.tl { top: 14px; left: 14px; border-top-width: 2px; border-left-width: 2px; }
.corner-tick.tr { top: 14px; right: 14px; border-top-width: 2px; border-right-width: 2px; }
.corner-tick.bl { bottom: 14px; left: 14px; border-bottom-width: 2px; border-left-width: 2px; }
.corner-tick.br { bottom: 14px; right: 14px; border-bottom-width: 2px; border-right-width: 2px; }
*/
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Play } from "lucide-react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Clips from the pack": "毛孩圈的小短片",
  "Short films our members shot at home this month.": "看看成员们这个月在家拍的小短片。",
  "See all clips": "查看全部短片",
  "Play clip": "播放短片",
  "Black puppy looking up from a wooden porch": "木地板上抬头看镜头的黑色小狗",
  "Pug wrapped in a plaid blanket on a forest path": "林间小路上裹着格子毯的巴哥犬",
  "Dog resting beside its owner in tall grass": "在高草丛里靠着主人休息的狗",
  "Young tiger lying on a sandy floor": "趴在沙地上的小老虎",
  "Coyote standing among dry branches": "站在枯枝间的郊狼",
  "Two dachshunds sniffing a sunny lawn": "在阳光草坪上嗅来嗅去的两只腊肠犬",
  Language: "语言",
};

const PHOTOS: Record<number, string> = {
  237: "Black puppy looking up from a wooden porch",
  1025: "Pug wrapped in a plaid blanket on a forest path",
  1012: "Dog resting beside its owner in tall grass",
  593: "Young tiger lying on a sandy floor",
  718: "Coyote standing among dry branches",
  169: "Two dachshunds sniffing a sunny lawn",
};
// Ten cards, in order (photo ids repeat after the sixth card)
const CLIPS = [237, 1025, 1012, 593, 718, 169, 1025, 237, 593, 1012].map((id) => ({
  src: `https://picsum.photos/id/${id}/648/1152`,
  alt: PHOTOS[id],
  href: "#clips",
}));

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
};

function LangSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div
      role="group"
      aria-label={t("Language")}
      data-s2t-ignore
      className="absolute right-6 top-6 z-20 flex overflow-hidden rounded-full border border-brand bg-white text-[12px] font-semibold text-brand"
    >
      {(["en", "zh"] as const).map((l) => (
        <button
          key={l}
          type="button"
          data-lang={l}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`h-6 px-2.5 transition-colors duration-200 ${lang === l ? "bg-brand text-white" : "hover:bg-brand/10"}`}
        >
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

// Mouse drag-to-scroll; touch and trackpad keep native horizontal scrolling
function useDragScroll() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let down = false, moved = false, startX = 0, startScroll = 0;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      down = true; moved = false; startX = e.clientX; startScroll = el.scrollLeft;
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 4) { moved = true; el.classList.add("is-dragging"); }
      if (moved) el.scrollLeft = startScroll - dx;
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      setTimeout(() => el.classList.remove("is-dragging"), 0);
    };
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);
  return ref;
}

function ClipsPanel() {
  const t = useT();
  const reduce = useReducedMotion();
  const scroller = useDragScroll();
  const hover = reduce
    ? ""
    : "transition-[transform,box-shadow] duration-500 ease-in-out hover:scale-[1.02] hover:shadow-[3px_2px_9px_rgba(255,75,0,0.2),-1px_0_10px_rgba(255,77,0,0.1)]";
  return (
    <section className="relative overflow-hidden rounded-[32px] bg-white pb-[22px] text-brand md:pb-[70px]">
      <span aria-hidden="true" className="corner-tick tl" />
      <span aria-hidden="true" className="corner-tick tr" />
      <span aria-hidden="true" className="corner-tick bl" />
      <span aria-hidden="true" className="corner-tick br" />

      <div className="pl-5 pr-24 pt-4 md:px-16 md:pt-14">
        <h2 className="display-black text-[28px] leading-[28px] md:text-[62px] md:leading-[62px]">{t("Clips from the pack")}</h2>
        <p className="mt-2 text-[16px] md:mt-4 md:text-[24px]">
          {t("Short films our members shot at home this month.")}
          <a href="#clips" aria-label={t("See all clips")} className="ml-3 inline-block text-[19.2px] font-bold transition-transform duration-200 hover:translate-x-1">
            &gt;
          </a>
        </p>
      </div>

      <div ref={scroller} className="clip-scroller mx-4 overflow-x-auto px-1 pt-4 md:mx-[60px] md:pt-14">
        <div className="flex w-max gap-10 md:gap-6">
          {CLIPS.map((c, i) => (
            <a
              key={i}
              href={c.href}
              className={`relative block h-[533px] w-[300px] shrink-0 overflow-hidden rounded-[30px] border border-brand bg-black md:h-[576px] md:w-[324px] ${hover}`}
            >
              <img draggable={false} src={c.src} alt={t(c.alt)} loading={i >= 4 ? "lazy" : undefined} className="h-full w-full object-cover" />
              <span
                aria-label={t("Play clip")}
                className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[50%] bg-black/60"
              >
                <Play size={24} fill="white" strokeWidth={0} className="ml-0.5 text-white" />
              </span>
            </a>
          ))}
        </div>
      </div>

      <LangSwitch />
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
      <main className="relative min-h-screen bg-brand font-sans text-brand">
        <div aria-hidden="true" data-s2t-ignore className="fixed inset-0 z-0 bg-brand" />
        <div className="relative z-10 mx-auto max-w-[1184px] px-4 py-[10vh]">
          <ClipsPanel />
        </div>
      </main>
    </LangContext.Provider>
  );
}
