/* index.css
@import url("https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:ital,wght@0,400;0,600;1,800&family=Noto+Sans+SC:wght@400&family=Noto+Serif+SC:wght@400&display=swap");
@import "tailwindcss";
@theme inline {
  --font-display: "Instrument Serif", "Noto Serif SC", ui-serif, Georgia, serif;
  --font-sans: "DM Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-ink: #434343;
  --color-ink2: #272727;
  --color-mist: #d8d8d8;
  --color-sand: #e6e4e2;
  --color-graphite: #2f3135;
}
html {
  background-color: #d2d2d2;
  color: #434343;
  -webkit-font-smoothing: antialiased;
}
html, body { overflow-x: clip; margin: 0; }
html[lang="zh-CN"] [class*="tracking-"]:not(.kf-mark) { letter-spacing: 0; }
html[lang="zh-CN"] .kf-title { line-height: 1.3; }
html[lang="zh-CN"] .kf-sub { max-width: none; }

.kf-num { font-family: var(--font-display); font-weight: 400; font-size: 46px; line-height: 45px; letter-spacing: -0.02em; display: inline-flex; align-items: flex-start; white-space: nowrap; }
@media (min-width: 1024px) { .kf-num { font-size: 52px; } }
h2.kf-title { font-size: 40px; line-height: 0.95; letter-spacing: -0.035em; }
@media (min-width: 1024px) { h2.kf-title { font-size: 104px; line-height: 92px; } }
.kf-it { font-style: italic; }
.kf-pill { display: inline-block; width: 1.15em; height: 0.6em; margin: 0 0.14em 0 0.04em; border-radius: 999px; overflow: hidden; vertical-align: 0.02em; background: #bdbdbd; opacity: 0; transition: opacity .6s ease .3s; }
.kf-pill img { display: block; width: 100%; height: 100%; object-fit: cover; }
.kf-title.in .kf-pill { opacity: 1; }
.kf-ring { position: absolute; left: 50%; top: 50%; width: 184px; height: 184px; transform: translate(-50%, -50%); border-radius: 50%; object-fit: cover; }
.kf-card .kf-disc { width: 124px; height: 124px; }
@media (min-width: 1024px) { .kf-ring { width: 216px; height: 216px; } .kf-card .kf-disc { width: 150px; height: 150px; } }
.kf-avatars { position: absolute; left: 24px; top: 17px; display: flex; }
.kf-avatars img { width: 28px; height: 28px; border-radius: 50%; border: 2px solid #2f3135; object-fit: cover; }
.kf-avatars img + img { margin-left: -8px; }
@media (min-width: 1024px) { .kf-avatars { left: 36px; top: 29px; } }
.kf-mark.kf-serif { font-size: 29px; font-weight: 400; }
.kf-plus { font-size: 27px; line-height: 27px; letter-spacing: -0.06em; margin-left: 1px; }
.kf-digit { display: inline-block; height: 45px; overflow: hidden; }
.kf-col { display: flex; flex-direction: column; transition: transform 1.6s cubic-bezier(.22,1,.36,1); }
.kf-col > span { height: 45px; line-height: 45px; }
.kf-card { transform-origin: 50% 0%; backface-visibility: hidden; will-change: transform, opacity; transition: transform .6s cubic-bezier(.22,1,.36,1), opacity .6s cubic-bezier(.22,1,.36,1); }
.kf-badge { position: absolute; inset: 0; opacity: 0; transition: opacity .6s ease; }
.kf-badge.is-on { opacity: 1; }
@keyframes kf-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.kf-track { animation: kf-marquee 24s linear infinite; }
@media (min-width: 1024px) { .kf-track { animation: none; } }
.kf-scroller { scrollbar-width: none; }
.kf-scroller::-webkit-scrollbar { display: none; }
@media (prefers-reduced-motion: reduce) {
  .kf-track { animation: none; }
  .kf-card, .kf-col, .kf-badge, .kf-pill { transition: none; }
  .kf-pill { opacity: 1; }
}
*/
import { createContext, Fragment, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "At a glance": "一眼看懂",
  "A short look at our record and reach.": "我们的履历与影响力，一页看完。",
  "Press & honours": "媒体与奖项",
  "Recognised by design juries on four continents.": "获四大洲设计评审认可。",
  "Launches shipped": "已上线项目",
  "8 in 10 partners return for their next launch.": "八成合作方都会回头再合作。",
  "People in the studio": "工作室成员",
  "Many crafts.": "手艺各异，",
  "One bar.": "标准如一。",
  "Teams we partner with": "合作伙伴",
  "Person in a hooded coat looking out to sea": "穿连帽外套望向海面的人",
  "Portrait in soft window light": "窗光下的人像特写",
  Language: "语言",
  "Morrowfield · Flip-up Key Figure Cards": "Morrowfield · 翻起式数据卡片",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
};

const EASE = [0.22, 1, 0.36, 1] as const;
const START = [0.87, 0.78, 0.65];
const END = [0.4, 0.22, 0.02];

const CARD =
  "kf-card relative flex h-[340px] w-[78vw] shrink-0 snap-center flex-col overflow-hidden rounded-[6px] p-6 text-left lg:h-[439px] lg:w-full lg:max-w-[356px] lg:rounded-[7.2px] lg:p-9";
const LABEL = "relative font-sans text-[13px] uppercase leading-none tracking-[-0.02em] lg:text-[15.3px]";
const NOTE = "text-[15px] leading-[1.2] lg:text-[16.2px]";
const ITEM = "flex h-[34px] shrink-0 items-center border-l border-mist px-9 text-ink";
const photo = (id: string, w: number, h: number) => `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=75&auto=format`;
const PILL = photo("1695712551704-685891ef2c5c", 240, 128);
const RING = photo("1565371557106-c2abcc6fb36a", 440, 440);
const FACES = ["1612928414075-bc722ade44f1", "1653914900849-beb53df7f5ea", "1598897516650-e4dc73d8e417"].map((id) => photo(id, 96, 96));

const BADGES: ReactNode[] = [
  <><circle cx="20" cy="20" r="15" fill="none" stroke="currentColor" strokeWidth="3" /><circle cx="20" cy="20" r="4" /></>,
  <path d="M20 5 L36 34 H4 Z" />,
  <path d="M20 2 L24 16 L38 20 L24 24 L20 38 L16 24 L2 20 L16 16 Z" />,
  <><rect x="6" y="6" width="10" height="28" /><rect x="24" y="6" width="10" height="28" rx="5" /></>,
  <><path d="M4 28 A16 16 0 0 1 36 28 Z" /><rect x="4" y="31" width="32" height="4" /></>,
];

/* ---------- rolling-digit number ---------- */
function Odometer({ value, rolled }: { value: string; rolled: boolean }) {
  let k = 0;
  return (
    <span className="kf-num" aria-label={`${value}+`}>
      {Array.from(value).map((ch, i) => {
        if (!/\d/.test(ch)) return <span key={i} aria-hidden="true">{ch}</span>;
        const pos = k++;
        return (
          <span key={i} className="kf-digit" aria-hidden="true">
            <span
              className="kf-col"
              style={{ transform: `translateY(-${rolled ? Number(ch) * 45 : 0}px)`, transitionDelay: `${pos * 0.08}s` }}
            >
              {Array.from({ length: 10 }, (_, d) => <span key={d}>{d}</span>)}
            </span>
          </span>
        );
      })}
      <span className="kf-plus" aria-hidden="true">+</span>
    </span>
  );
}

/* ---------- title with per-letter reveal ---------- */
function Title() {
  const t = useT();
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const reduce = useReducedMotion();
  const [played, setPlayed] = useState(false);
  const text = t("At a glance");
  const chars = Array.from(text);
  const cut = chars.lastIndexOf(" ");
  // the photo pill sits before the last word (mid-title when there is no space, e.g. Chinese)
  const pillAt = cut >= 0 ? cut : Math.floor(chars.length / 2) - 1;
  useEffect(() => { if (inView) { const id = setTimeout(() => setPlayed(true), 1200); return () => clearTimeout(id); } }, [inView]);
  return (
    <h2 ref={ref} className={`kf-title${inView || reduce ? " in" : ""} font-display text-[30.5px] font-normal leading-[0.88] tracking-[-0.06em] text-ink lg:text-[85.5px] lg:leading-[81px]`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {chars.map((ch, i) => (
          <Fragment key={`${text}-${i}`}>
            <motion.span
              className={`inline-block${cut >= 0 && i > cut ? " kf-it" : ""}`}
              initial={{ opacity: reduce || played ? 1 : 0 }}
              animate={{ opacity: inView || reduce ? 1 : 0 }}
              transition={{ duration: played ? 0 : 0.5, ease: EASE, delay: played ? 0 : i * 0.04 }}
            >
              {ch === " " ? " " : ch}
            </motion.span>
            {i === pillAt && <span className="kf-pill"><img src={PILL} alt="" /></span>}
          </Fragment>
        ))}
      </span>
    </h2>
  );
}

/* ---------- cards ---------- */
function Cards() {
  const t = useT();
  const reduce = useReducedMotion();
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const [progress, setProgress] = useState([0, 0, 0]);
  const [rolled, setRolled] = useState([false, false, false]);
  const [badge, setBadge] = useState(0);

  useEffect(() => {
    const update = () => {
      const first = refs.current[0];
      if (!first) return;
      const vh = window.innerHeight;
      const top = first.getBoundingClientRect().top;
      const topAtMax = top + window.scrollY - (document.documentElement.scrollHeight - vh);
      const next = START.map((s, i) => {
        if (reduce) return 1;
        const start = s * vh;
        const end = Math.max(END[i] * vh, topAtMax);
        if (start <= end) return top <= end ? 1 : 0;
        return Math.min(1, Math.max(0, (start - top) / (start - end)));
      });
      setProgress(next);
      setRolled((r) => r.map((v, i) => v || next[i] >= 0.6));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, [reduce]);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setBadge((b) => (b + 1) % BADGES.length), 2400);
    return () => clearInterval(id);
  }, [reduce]);

  const flip = (i: number) => ({ transform: `rotateX(${-92 * (1 - progress[i])}deg)`, opacity: progress[i] });

  return (
    <div className="kf-scroller mt-[72px] flex snap-x snap-mandatory gap-[18px] overflow-x-auto px-[8.66vw] [perspective:1400px] lg:justify-center lg:gap-[22px] lg:overflow-visible lg:px-0">
      {/* Card 1 — photo */}
      <div ref={(el) => { refs.current[0] = el; }} style={flip(0)} className={`${CARD} bg-ink2 text-mist`}>
        <img className="absolute inset-0 h-full w-full object-cover" src="https://images.unsplash.com/photo-1650055679692-204bc4a243d7?w=720&h=880&fit=crop&q=75&auto=format" alt={t("Person in a hooded coat looking out to sea")} />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, rgba(39,39,39,0.6) 0%, rgba(39,39,39,0) 32%, rgba(39,39,39,0) 50%, rgba(39,39,39,0.9) 100%)" }}
        />
        <span className={LABEL}>{t("Press & honours")}</span>
        <div className="relative mt-auto">
          <div className="relative mb-5 h-[40px] w-[40px] text-white">
            {BADGES.map((m, i) => (
              <svg key={i} className={`kf-badge${i === badge ? " is-on" : ""}`} width="40" height="40" viewBox="0 0 40 40" fill="currentColor" aria-hidden="true">{m}</svg>
            ))}
          </div>
          <div className="flex items-end justify-between gap-4">
            <p className={`${NOTE} max-w-[200px]`}>{t("Recognised by design juries on four continents.")}</p>
            <Odometer value="60" rolled={rolled[0]} />
          </div>
        </div>
      </div>

      {/* Card 2 — disc */}
      <div ref={(el) => { refs.current[1] = el; }} style={flip(1)} className={`${CARD} items-center bg-sand text-center text-ink`}>
        <span className={LABEL}>{t("Launches shipped")}</span>
        <img className="kf-ring" src={RING} alt="" loading="lazy" />
        <div className="kf-disc absolute left-1/2 top-1/2 flex h-[150px] w-[150px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white lg:h-[180px] lg:w-[180px]">
          <Odometer value="1.2K" rolled={rolled[1]} />
        </div>
        <p className={`${NOTE} relative mt-auto max-w-[240px]`}>{t("8 in 10 partners return for their next launch.")}</p>
      </div>

      {/* Card 3 — portrait */}
      <div ref={(el) => { refs.current[2] = el; }} style={flip(2)} className={`${CARD} bg-graphite text-mist`}>
        <span className={`${LABEL} text-right`}>{t("People in the studio")}</span>
        <div className="kf-avatars" aria-hidden="true">{FACES.map((src) => (<img key={src} src={src} alt="" />))}</div>
        <div className="flex flex-1 items-center py-4 lg:py-[30px]">
          <img className="aspect-[296/219] w-full rounded-[3.6px] object-cover" src="https://images.unsplash.com/photo-1637325262485-5cf1abb98c05?w=600&h=450&fit=crop&q=75&auto=format" alt={t("Portrait in soft window light")} />
        </div>
        <div className="flex items-end justify-between gap-4">
          <p className={`${NOTE} max-w-[110px] text-mist/60`}><span className="block">{t("Many crafts.")}</span><span className="block">{t("One bar.")}</span></p>
          <Odometer value="24" rolled={rolled[2]} />
        </div>
      </div>
    </div>
  );
}

/* ---------- partner wordmarks ---------- */
function Wordmarks({ first }: { first: boolean }) {
  return (
    <>
      <div className={`${ITEM}${first ? " border-l-0" : ""}`}><span className="kf-mark kf-serif font-display italic lowercase tracking-[-0.04em]">quorra</span></div>
      <div className={ITEM}><span className="kf-mark font-sans text-[17px] font-semibold tracking-[0.2em]">HALDEN</span></div>
      <div className={ITEM}>
        <svg width="14" height="32" viewBox="0 0 14 32" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M7 1 V31" /><circle cx="7" cy="9" r="5" /></svg>
        <span className="kf-mark ml-2 text-left text-[12px] leading-[1.15] tracking-[0.18em]"><span className="block">TESSEL</span><span className="block">ATELIER</span></span>
      </div>
      <div className={ITEM}><span className="kf-mark text-[20px] font-extrabold italic tracking-[-0.03em]">nimbusrow</span></div>
      <div className={ITEM}>
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" strokeWidth="4" /></svg>
        <span className="kf-mark ml-2 font-sans text-[15px] font-semibold tracking-[0.08em]">OAKVALE</span>
      </div>
    </>
  );
}

function Partners() {
  const t = useT();
  return (
    <div className="mt-[108px]">
      <p className="font-sans text-[13px] uppercase leading-none tracking-[-0.02em] text-ink2 lg:text-[15.3px]">{t("Teams we partner with")}</p>
      <div className="mt-9 overflow-hidden lg:overflow-visible">
        <div className="kf-track flex w-max items-center lg:mx-auto">
          <Wordmarks first />
          <div className="flex lg:hidden" aria-hidden="true"><Wordmarks first={false} /></div>
        </div>
      </div>
    </div>
  );
}

/* ---------- language switch ---------- */
function LangSwitch() {
  const t = useT();
  const { lang, setLang } = useContext(LangContext);
  const base =
    "h-[30px] rounded-full border border-ink2 px-[14.4px] font-sans text-[14.4px] leading-none transition-colors duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]";
  const on = "bg-ink2 text-mist hover:bg-ink2/80";
  const off = "bg-transparent text-ink2 hover:bg-ink2/80 hover:text-mist";
  return (
    <div role="group" aria-label={t("Language")} data-s2t-ignore="" className="absolute right-4 top-4 flex gap-1.5 lg:right-9 lg:top-9">
      {(["en", "zh"] as const).map((l) => (
        <button key={l} type="button" data-lang={l} aria-pressed={lang === l} onClick={() => setLang(l)} className={`${base} ${lang === l ? on : off}`}>
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

/* ---------- page ---------- */
export default function App() {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try { if (localStorage.getItem("lang") === "zh") setLangState("zh"); } catch { /* storage blocked */ }
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh" ? ZH["Morrowfield · Flip-up Key Figure Cards"] : "Morrowfield · Flip-up Key Figure Cards";
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("lang", l); } catch { /* storage blocked */ }
  };

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <Page />
    </LangContext.Provider>
  );
}

function Page() {
  const t = useT();
  return (
    <main className="relative isolate min-h-screen py-[10vh] font-sans text-ink">
      <div
        aria-hidden="true"
        data-s2t-ignore=""
        className="absolute inset-0 -z-10"
        style={{ background: "linear-gradient(180deg, #d2d2d2 0%, #d2d2d2 50%, #ffffff 50%, #ffffff 100%)" }}
      />
      <section className="relative bg-[linear-gradient(180deg,#d2d2d2_0%,#ffffff_100%)] pt-[90px] pb-[80px] text-center lg:pb-[144px]">
        <div>
          <div className="px-6">
            <Title />
            <p className="kf-sub mx-auto mt-[22px] max-w-[175px] text-[15px] leading-[1.2] text-ink lg:text-[16.2px]">{t("A short look at our record and reach.")}</p>
          </div>
          <Cards />
          <Partners />
        </div>
        <LangSwitch />
      </section>
    </main>
  );
}
