/* index.css
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Rubik:wght@300..900&family=Noto+Sans+SC:wght@400;700&family=ZCOOL+KuaiLe&display=swap");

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
.play-disc { transition: opacity 0.3s ease; }
.is-playing .play-disc { opacity: 0; }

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
  "Corgi sitting on the grass with its tongue out": "坐在草地上吐着舌头的柯基",
  "Grey cat wearing round sunglasses": "戴着圆框墨镜的灰猫",
  "Brown and white border collie panting outdoors": "在户外喘着气的棕白边牧",
  "Pug trotting across a grassy park": "在草地公园里小跑的巴哥犬",
  "Siamese cat curled up inside a straw hat": "蜷在草帽里的暹罗猫",
  "Pit bull panting with a wide grin": "咧着嘴喘气的比特犬",
  "Tabby and white cat getting a chin scratch": "被挠着下巴的花白猫",
  "Black and white border collie on a white backdrop": "白色背景前的黑白边牧",
  "Puppies eating together from one bowl": "挤在一个碗边吃饭的小狗",
  "Border collie looking straight into the camera": "直直盯着镜头的边牧",
  Language: "语言",
};

// Ten clips, in order: Mixkit video id + description. `#t=1` makes the browser show the frame at 1s before playback.
const CLIPS: { id: number; alt: string }[] = [
  { id: 45864, alt: "Corgi sitting on the grass with its tongue out" },
  { id: 49058, alt: "Grey cat wearing round sunglasses" },
  { id: 1548, alt: "Brown and white border collie panting outdoors" },
  { id: 45843, alt: "Pug trotting across a grassy park" },
  { id: 4103, alt: "Siamese cat curled up inside a straw hat" },
  { id: 50669, alt: "Pit bull panting with a wide grin" },
  { id: 1778, alt: "Tabby and white cat getting a chin scratch" },
  { id: 50686, alt: "Black and white border collie on a white backdrop" },
  { id: 33017, alt: "Puppies eating together from one bowl" },
  { id: 1552, alt: "Border collie looking straight into the camera" },
];
const clipSrc = (id: number) => `https://assets.mixkit.co/videos/${id}/${id}-720.mp4#t=1`;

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

// One 9:16 clip card: muted looping video; mouse hover plays it, click / tap toggles play and pause
function ClipCard({ id, alt, hover }: { id: number; alt: string; hover: string }) {
  const t = useT();
  const reduce = useReducedMotion();
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const play = () => { video.current?.play().catch(() => {}); };
  const pause = () => video.current?.pause();
  return (
    <a
      href="#clips"
      onClick={(e) => { e.preventDefault(); if (playing) pause(); else play(); }}
      onPointerEnter={(e) => { if (e.pointerType === "mouse" && !reduce) play(); }}
      onPointerLeave={(e) => { if (e.pointerType === "mouse") pause(); }}
      className={`relative block h-[533px] w-[300px] shrink-0 overflow-hidden rounded-[30px] border border-brand bg-black md:h-[576px] md:w-[324px] ${playing ? "is-playing" : ""} ${hover}`}
    >
      <video
        ref={video}
        src={clipSrc(id)}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={t(alt)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="pointer-events-none h-full w-full object-cover"
      />
      <span
        aria-label={t("Play clip")}
        className="play-disc absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[50%] bg-black/60"
      >
        <Play size={24} fill="white" strokeWidth={0} className="ml-0.5 text-white" />
      </span>
    </a>
  );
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
          {CLIPS.map((c) => (
            <ClipCard key={c.id} id={c.id} alt={c.alt} hover={hover} />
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
