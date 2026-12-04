/* index.css
@import url("https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Figtree:wght@400&family=Noto+Sans+SC:wght@400&family=Noto+Serif+SC:wght@600&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Figtree", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-display: "DM Serif Display", "Noto Serif SC", Georgia, serif;
  --color-ink: #231f20;
  --color-paper: #ffffff;
  --color-flame: #ff5000;
}
html { background: #ffffff; color: #231f20; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .t-display { line-height: 1.3; font-weight: 600; }
.no-scrollbar { scrollbar-width: none; }
.no-scrollbar::-webkit-scrollbar { display: none; }
.pill { position: relative; isolation: isolate; overflow: hidden; display: inline-flex; align-items: center; justify-content: center; border-radius: 70px; padding: 16px 30px; font-size: 17px; line-height: 19px; color: #ffffff; transition: color 0.4s cubic-bezier(0.19, 1, 0.22, 1); }
@media (min-width: 768px) { .pill { border-radius: 110px; padding: 24px 42px; font-size: 19px; line-height: 21px; } }
.pill::before { content: ""; position: absolute; inset: 0; z-index: -2; border-radius: inherit; background: #ff5000; }
.pill-fill { position: absolute; left: -25%; top: 0; z-index: -1; width: 150%; height: 200%; border-radius: 50%; background: #ffffff; transform: translateY(-105%); transition: transform 0.6s cubic-bezier(0.19, 1, 0.22, 1); }
.pill:hover { color: #231f20; }
.pill:hover .pill-fill { transform: translateY(-25%); }
*/
import { createContext, useContext, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { MoveLeft, MoveRight } from "lucide-react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Exhibition": "展览",
  "A Season of Quiet Objects": "器物静默的一季",
  "Explore": "去看看",
  "Walk through forty hand-built pieces from the Ardent Archive, each one chosen for the way it quietly changes a room.": "走进 Ardent Archive 的四十件手作器物，每一件都因为能悄悄改变一个房间而被选中。",
  "Room two gathers chairs, vessels and stairwells drawn by makers whose names rarely made it onto the label.": "第二展厅汇集了椅子、器皿与楼梯间，它们的设计者，名字很少出现在展签上。",
  "Previous": "上一组",
  "Next": "下一组",
  "Language": "语言",
  "Red bentwood chair against a dark wall": "深色墙前的红色曲木椅",
  "Three hand-built clay vases on a plinth": "台座上的三只手捏陶瓶",
  "Stacked concrete blocks in hard light": "强光下堆叠的混凝土方块",
  "Small table lamp glowing on a pale surface": "浅色台面上亮着的小台灯",
  "Spiral staircase seen from below": "从下往上看的螺旋楼梯",
  "Ring-shaped ceramic vase on a sand backdrop": "沙色背景前的环形陶瓷花瓶",
  "Ribbed glasses casting long shadows": "投下长影的竖纹玻璃杯",
  "Orange dome lamp lit in a dark room": "暗室里亮着的橙色圆罩灯",
  "Ardent Archive · Exhibition Gallery": "Ardent Archive · 展览画廊",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
};

type Shot = { src: string; alt: string; aspect: string; offset: string };
type Slide = { caption: string; shots: Shot[] };

const SLIDES: Slide[] = [
  {
    caption: "Walk through forty hand-built pieces from the Ardent Archive, each one chosen for the way it quietly changes a room.",
    shots: [
      { src: "https://images.unsplash.com/photo-1626093037493-8af7163ac01b?w=900&h=1059&q=80&auto=format&fit=crop", alt: "Red bentwood chair against a dark wall", aspect: "aspect-[278/327]", offset: "md:mt-[15px]" },
      { src: "https://images.unsplash.com/photo-1631125915973-e0d155a14e4e?w=900&h=1123&q=80&auto=format&fit=crop", alt: "Three hand-built clay vases on a plinth", aspect: "aspect-[278/347]", offset: "mt-10 md:mt-[6px]" },
      { src: "https://images.unsplash.com/photo-1565626424178-c699f6601afd?w=900&h=1159&q=80&auto=format&fit=crop", alt: "Stacked concrete blocks in hard light", aspect: "aspect-[278/358]", offset: "mt-5 md:mt-0" },
      { src: "https://images.unsplash.com/photo-1769255119650-f658d3dbc397?w=900&h=599&q=80&auto=format&fit=crop", alt: "Small table lamp glowing on a pale surface", aspect: "aspect-[278/185]", offset: "mt-[60px] md:mt-[87px]" },
    ],
  },
  {
    caption: "Room two gathers chairs, vessels and stairwells drawn by makers whose names rarely made it onto the label.",
    shots: [
      { src: "https://images.unsplash.com/photo-1608590766866-ae8d39690bbf?w=900&h=971&q=80&auto=format&fit=crop", alt: "Spiral staircase seen from below", aspect: "aspect-[278/300]", offset: "md:mt-[40px]" },
      { src: "https://images.unsplash.com/photo-1643569556871-91ec60671ed7?w=900&h=1159&q=80&auto=format&fit=crop", alt: "Ring-shaped ceramic vase on a sand backdrop", aspect: "aspect-[278/358]", offset: "mt-10 md:mt-0" },
      { src: "https://images.unsplash.com/photo-1610821165783-f58cafc76571?w=900&h=777&q=80&auto=format&fit=crop", alt: "Ribbed glasses casting long shadows", aspect: "aspect-[278/240]", offset: "mt-5 md:mt-[70px]" },
      { src: "https://images.unsplash.com/photo-1621177555630-b861919c864f?w=900&h=1088&q=80&auto=format&fit=crop", alt: "Orange dome lamp lit in a dark room", aspect: "aspect-[278/336]", offset: "mt-[60px] md:mt-[12px]" },
    ],
  },
];

const EASE = [0.19, 1, 0.22, 1] as const;

function LangSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div role="group" aria-label={t("Language")} className="absolute right-5 top-5 z-20 flex gap-1 md:right-[30px] md:top-6">
      {(["en", "zh"] as const).map((l) => (
        <button
          key={l}
          type="button"
          data-lang={l}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`h-8 w-11 rounded-[110px] border border-paper text-[13px] leading-none transition-colors duration-300 ${lang === l ? "bg-paper text-ink" : "bg-ink text-paper"}`}
        >
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

function Gallery() {
  const t = useT();
  const reduce = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef({ on: false, x: 0, start: 0 });
  const [index, setIndex] = useState(0);
  const [dragging, setDragging] = useState(false);

  const go = (d: number) => {
    const el = track.current;
    if (el) el.scrollBy({ left: d * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
  };
  const onScroll = () => {
    const el = track.current;
    if (el) setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };
  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = track.current;
    if (!el || e.pointerType !== "mouse") return;
    drag.current = { on: true, x: e.clientX, start: el.scrollLeft };
    setDragging(true);
    el.setPointerCapture(e.pointerId);
  };
  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = track.current;
    if (!el || !drag.current.on) return;
    el.scrollLeft = drag.current.start - (e.clientX - drag.current.x);
  };
  const onUp = () => {
    const el = track.current;
    if (!el || !drag.current.on) return;
    drag.current.on = false;
    el.scrollTo({ left: Math.round(el.scrollLeft / el.clientWidth) * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
    window.setTimeout(() => setDragging(false), 500);
  };

  const arrow = "grid h-[38px] w-[46px] place-items-center text-[13px] text-paper transition-opacity duration-[400ms] ease-[cubic-bezier(0.19,1,0.22,1)] disabled:opacity-30 md:h-[53px] md:w-[60px]";

  return (
    <motion.div
      className="relative mt-[43px] md:mt-[105px]"
      initial={reduce ? false : { opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1, delay: 0.1, ease: EASE }}
    >
      <div
        ref={track}
        onScroll={onScroll}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        className={`no-scrollbar flex cursor-grab overflow-x-auto active:cursor-grabbing ${dragging ? "snap-none" : "snap-x snap-mandatory"}`}
      >
        {SLIDES.map((slide) => (
          <article key={slide.caption} className="w-full shrink-0 snap-start select-none">
            <div className="grid grid-cols-2 items-start gap-x-5 md:flex md:h-[358px] md:justify-between">
              {slide.shots.map((s) => (
                <figure key={s.src} className={`${s.offset} md:w-[calc((100%-270px)/4)]`}>
                  <img src={s.src} alt={t(s.alt)} draggable={false} className={`block w-full object-cover ${s.aspect}`} />
                </figure>
              ))}
            </div>
            <p className="mt-[100px] hidden max-w-[460px] text-[16px] leading-[28px] md:block">{t(slide.caption)}</p>
          </article>
        ))}
      </div>
      <div className="mt-[42px] flex items-center justify-between md:absolute md:bottom-0 md:right-0 md:mt-0 md:justify-end md:gap-[39px]">
        <button type="button" aria-label={t("Previous")} disabled={index <= 0} onClick={() => go(-1)} className={arrow}>
          <MoveLeft size={50} strokeWidth={1} className="h-[35px] w-[35px] md:h-[50px] md:w-[50px]" />
        </button>
        <button type="button" aria-label={t("Next")} disabled={index >= SLIDES.length - 1} onClick={() => go(1)} className={arrow}>
          <MoveRight size={50} strokeWidth={1} className="h-[35px] w-[35px] md:h-[50px] md:w-[50px]" />
        </button>
      </div>
    </motion.div>
  );
}

function Exhibition() {
  const t = useT();
  const reduce = useReducedMotion();
  return (
    <section className="relative overflow-hidden bg-ink px-5 pt-[63px] pb-[60px] text-paper md:px-[30px] md:pt-[85px] md:pb-[66px]">
      <LangSwitch />
      <div>
        <motion.div
          className="text-center"
          initial={reduce ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: EASE }}
        >
          <h2 className="text-[15px] uppercase leading-[20px] text-flame">{t("Exhibition")}</h2>
          <h3 className="t-display mt-[10px] font-display text-[50px] font-normal leading-[0.99] md:mt-[15px] md:text-[90px]">{t("A Season of Quiet Objects")}</h3>
          <div className="mt-[44px] md:mt-[52px]">
            <a href="#" className="pill">
              <span className="pill-fill" aria-hidden="true" />
              {t("Explore")}
            </a>
          </div>
        </motion.div>
        <Gallery />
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
    document.title = lang === "zh" ? ZH["Ardent Archive · Exhibition Gallery"] : "Ardent Archive · Exhibition Gallery";
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  };
  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <main className="relative min-h-screen bg-paper py-[10vh] font-sans text-ink">
        <Exhibition />
      </main>
    </LangContext.Provider>
  );
}
