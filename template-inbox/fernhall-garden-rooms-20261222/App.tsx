import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { motion, MotionConfig, useReducedMotion } from "motion/react";
import { X } from "lucide-react";

/* index.css: `@import "tailwindcss";` is optional. The component carries its own stylesheet and font link. */
const FONTS = "https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Noto+Sans+SC:wght@400;500;700&display=swap";
const css = `
:root { --ink: #171717; --soft: #5c5c58; --stone: #f0eeea; --ease: cubic-bezier(.16,1,.3,1); --arc: clamp(34px, 7.2svh, 84px); }
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html, body { background: #fff; overflow-x: clip; }
body { color: var(--ink); font-family: "Geist", "Noto Sans SC", system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
a { color: inherit; text-decoration: none; }
button { font: 400 14px/1 "Geist", "Noto Sans SC", system-ui, sans-serif; color: inherit; background: none; border: 0; cursor: pointer; }
img, svg { display: block; }
:focus-visible { outline: 2px solid var(--ink); outline-offset: 4px; }

/* one screen: copy, ribbon, copy. The ribbon takes whatever height is left */
.page { display: flex; flex-direction: column; height: 100vh; height: 100svh; min-height: 640px; overflow: hidden; background: #fff; }

.nav { position: fixed; z-index: 50; inset: 0 0 auto; display: flex; align-items: center; justify-content: space-between; padding: 20px 40px; }
.mark { display: flex; align-items: center; gap: 11px; font-size: 19px; font-weight: 600; letter-spacing: -.02em; }
.mark svg { width: 25px; height: 31px; }
.burger { position: absolute; left: 50%; top: 50%; display: grid; gap: 6px; padding: 14px 12px; transform: translate(-50%, -50%); }
.burger i { display: block; width: 26px; height: 2px; border-radius: 99px; background: var(--ink); transition: transform .3s var(--ease); }
.burger:hover i:first-child { transform: translateX(-4px); }
.burger:hover i:last-child { transform: translateX(4px); }
.side { display: flex; align-items: center; gap: 18px; }
.lang { display: flex; font-size: 14px; }
.lang button { min-height: 36px; padding: 0 7px; color: var(--soft); }
.lang button[aria-pressed="true"] { color: var(--ink); font-weight: 500; text-decoration: underline; text-decoration-thickness: 1.5px; text-underline-offset: 6px; }
.pill { display: inline-flex; align-items: center; height: 38px; padding: 0 20px; border-radius: 9999px; background: var(--ink); color: #fff; font-size: 14px; font-weight: 500; white-space: nowrap; transition: background-color .2s; }
.pill:hover { background: #3a4a35; }

.hero { position: relative; z-index: 3; flex: none; padding: clamp(80px, 10.6svh, 140px) 24px 0; text-align: center; }
h1 { max-width: 780px; margin: 0 auto; font-size: clamp(60px, min(6.3vw, 9.9svh), 150px); font-weight: 600; line-height: 1; letter-spacing: -.045em; white-space: nowrap; }
h1 .ln { display: block; overflow: hidden; padding-bottom: .14em; margin-bottom: -.14em; }
h1 .ln > span { display: block; animation: line 1.1s var(--ease) both; }
h1 .ln:nth-child(2) > span { animation-delay: .09s; }
.sub { max-width: 32em; margin: clamp(14px, 2.2svh, 30px) auto 0; font-size: clamp(16px, 2.22svh, 26px); line-height: 1.5; animation: rise .9s var(--ease) .35s both; text-wrap: balance; }

/* the ribbon: a drifting track with two white arcs lying over its edges */
.ribbon { position: relative; flex: 1 1 0; min-height: 300px; margin: calc(var(--arc) * -.42) 0 calc(var(--arc) * -.5); overflow: hidden; }
.arc { position: absolute; z-index: 2; left: -1px; right: -1px; height: var(--arc); pointer-events: none; }
.arc svg { width: 100%; height: 100%; }
.arc.top { top: -1px; transform-origin: 50% 0; animation: bend 1.5s var(--ease) .25s both; }
.arc.bottom { bottom: -1px; transform-origin: 50% 100%; animation: bend 1.5s var(--ease) .25s both; }
.track { display: flex; gap: 16px; width: max-content; height: 100%; cursor: grab; touch-action: pan-y; user-select: none; -webkit-user-select: none; will-change: transform; }
.track:active { cursor: grabbing; }
.slide { position: relative; flex: none; height: 100%; width: clamp(236px, min(24vw, 46svh), 520px); overflow: hidden; border-radius: 16px; background: var(--stone); }
.slide img { width: 100%; height: 100%; object-fit: cover; pointer-events: none; transition: transform 1.2s var(--ease); }
.slide:hover img { transform: scale(1.04); }

/* caption of the slide nearest the middle of the window */
.foot { flex: none; width: 100%; max-width: 780px; position: relative; z-index: 3; margin: 0 auto; padding: clamp(6px, 1.2svh, 18px) 24px clamp(20px, 3.6svh, 48px); text-align: center; }
.now { display: grid; justify-items: center; font-size: 14px; line-height: 20px; color: var(--soft); }
.now span { grid-area: 1 / 1; visibility: hidden; opacity: 0; transform: translateY(6px); transition: opacity .35s, transform .5s var(--ease), visibility 0s .35s; }
.now span.on { visibility: visible; opacity: 1; transform: none; transition: opacity .35s .1s, transform .5s var(--ease) .1s; }
.now b { font-weight: 500; color: var(--ink); }
.foot p { max-width: 32em; margin: clamp(12px, 2.4svh, 30px) auto 0; font-size: clamp(16px, 2.22svh, 26px); line-height: 1.45; text-wrap: balance; }
.links { margin-top: clamp(12px, 2.2svh, 28px); font-size: clamp(16px, 1.9svh, 20px); font-weight: 600; }
.links a { display: inline-block; margin: 0 16px; padding: 4px 0; text-decoration: underline; text-decoration-color: #a3a3a3; text-underline-offset: 5px; transition: text-decoration-color .2s; }
.links a:hover { text-decoration-color: var(--ink); }

/* drawer */
.veil { position: fixed; z-index: 60; inset: 0; background: rgba(0,0,0,.5); opacity: 0; pointer-events: none; transition: opacity .5s var(--ease); }
.veil.open { opacity: 1; pointer-events: auto; }
.drawer { position: fixed; z-index: 70; inset: 0 0 0 auto; display: flex; flex-direction: column; width: min(100%, 420px); padding: 20px 32px 36px; overflow: auto; background: #fff; visibility: hidden; transform: translateX(100%); transition: transform .6s var(--ease), visibility 0s .6s; }
.drawer.open { visibility: visible; transform: none; transition: transform .6s var(--ease); }
.shut { align-self: flex-end; display: grid; place-items: center; width: 44px; height: 44px; margin-right: -12px; border-radius: 50%; transition: background-color .2s; }
.shut:hover { background: var(--stone); }
.shut svg { width: 22px; height: 22px; }
.menu { display: grid; margin: 28px 0 auto; }
.menu a { display: flex; align-items: baseline; justify-content: space-between; padding: 15px 0; border-bottom: 1px solid #dedbd4; font-size: 32px; font-weight: 500; letter-spacing: -.03em; transition: padding-left .4s var(--ease); }
.menu a:hover { padding-left: 10px; }
.menu a span:last-child { font-size: 14px; letter-spacing: 0; color: var(--soft); }
.drawer address { margin: 32px 0 22px; font-size: 15px; font-style: normal; line-height: 1.6; }
.drawer .pill { align-self: flex-start; height: 42px; padding: 0 24px; }

@keyframes line { from { transform: translateY(112%); } to { transform: none; } }
@keyframes rise { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
@keyframes bend { from { transform: scaleY(0); } to { transform: none; } }

html[lang="zh-CN"] h1 { letter-spacing: -.01em; line-height: 1.12; font-weight: 700; font-size: clamp(50px, min(5.8vw, 9svh), 136px); }
html[lang="zh-CN"] .menu a { letter-spacing: 0; }

@media (max-width: 700px) {
  :root { --arc: 40px; }
  .nav { padding: 14px 18px; }
  .nav .pill { display: none; }
  .hero { padding: 92px 20px 0; }
  h1 { font-size: min(10.5vw, 48px); }
  html[lang="zh-CN"] h1 { font-size: min(10.4vw, 48px); }
  .sub { margin-top: 14px; font-size: 16px; }
  .ribbon { margin: 14px 0 0; }
  .track { gap: 12px; }
  .slide { width: 250px; }
  .foot { padding: 12px 20px 26px; }
  .foot p { margin-top: 14px; font-size: 16px; }
  .links { margin-top: 14px; font-size: 16px; }
}
@media (max-height: 560px) and (min-width: 701px) {
  .page { height: auto; } .ribbon { flex: 0 0 300px; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
  /* nothing drifts past, so all six names are listed */
  .now { display: block; } .now span { visibility: visible; opacity: 1; transform: none; }
  .now span + span::before { content: " · "; }
}
/* motion/react runs the entrances here, so the CSS versions are off */
h1 .ln > span, .sub, .arc.top, .arc.bottom { animation: none; }
`;

const ZH: Record<string, string> = {
  "Fernhall · Glasshouses and garden rooms": "Fernhall · 玻璃温室与花园房",
  "Open menu": "打开菜单",
  "Close menu": "关闭菜单",
  "Menu": "菜单",
  "Language": "语言",
  "Plan a visit": "预约看场地",
  "Rooms that": "让房间",
  "grow on you": "慢慢长大",
  "We build glasshouses for people who own too many plants.": "专为植物太多的人，造一间玻璃房。",
  "Drag to walk through six of our glasshouses": "拖动照片，逛逛我们建的六间玻璃房",
  "Wren Cottage": "鹪鹩小屋",
  ", palm house, 64 m²": "，棕榈温室，64 平方米",
  "Alder Yard": "桤木院",
  ", breakfast room, 22 m²": "，早餐房，22 平方米",
  "The Long Acre": "长亩园",
  ", fern dome, 90 m²": "，蕨类穹顶，90 平方米",
  "Number Nine": "九号宅",
  ", garden hall, 38 m²": "，花园门厅，38 平方米",
  "Saltmarsh House": "盐沼别墅",
  ", rotunda, 120 m²": "，圆形大温室，120 平方米",
  "Tanner’s Row": "制革巷",
  ", reading corner, 18 m²": "，读书角，18 平方米",
  "Each one starts with your light, your soil and the plant you refuse to give away. Built in oak and glass, by eleven people.": "每一间都从你家的光照、土壤和那盆舍不得送人的植物开始设计。橡木加玻璃，由十一个人亲手建成。",
  "See the houses": "看看建成的房子",
  "Houses": "作品",
  "Materials": "材料",
  "Workshop": "工坊",
  "Journal": "手记",
  "Oak & glass": "橡木与玻璃",
  "11 people": "11 人",
  "Monthly": "每月更新",
  "Fernhall Workshop": "Fernhall 工坊",
  "Unit 4, the old bus depot": "旧公交车库 4 号",
  "Open Thursday to Saturday, 10–16": "周四至周六 10–16 点开放",
  "Lush planting under an arched glass roof": "弧形玻璃屋顶下茂密的植物",
  "Table and bench under a glazed roof in full sun": "玻璃屋顶下洒满阳光的餐桌和长椅",
  "Banana leaves in front of a tall glazed dome": "高大玻璃穹顶前的芭蕉叶",
  "White arch and potted palms in a garden hall": "花园门厅里的白色拱门和盆栽棕榈",
  "White iron rotunda with palms": "种着棕榈的白色铁艺圆形温室",
  "Two pink armchairs beside a wall of plants": "植物墙旁的两把粉色扶手椅"
};

type Lang = "en" | "zh";
const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = () => {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
};

const EASE = [0.16, 1, 0.3, 1] as const;
const HOUSES = [
  { photo: 29676479, alt: "Lush planting under an arched glass roof", name: "Wren Cottage", detail: ", palm house, 64 m²" },
  { photo: 29077091, alt: "Table and bench under a glazed roof in full sun", name: "Alder Yard", detail: ", breakfast room, 22 m²" },
  { photo: 2448532, alt: "Banana leaves in front of a tall glazed dome", name: "The Long Acre", detail: ", fern dome, 90 m²" },
  { photo: 17962614, alt: "White arch and potted palms in a garden hall", name: "Number Nine", detail: ", garden hall, 38 m²" },
  { photo: 18408543, alt: "White iron rotunda with palms", name: "Saltmarsh House", detail: ", rotunda, 120 m²" },
  { photo: 14239634, alt: "Two pink armchairs beside a wall of plants", name: "Tanner’s Row", detail: ", reading corner, 18 m²" },
];
const MENU = [["Houses", "46"], ["Materials", "Oak & glass"], ["Workshop", "11 people"], ["Journal", "Monthly"]] as const;

const photoUrl = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=760&h=900`;

function Mark() {
  return (
    <svg viewBox="0 0 25 31" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M1 30V12.5a11.5 11.5 0 0 1 23 0V30Z" />
      <path d="M12.5 30V1M12.5 22C7 22 4.5 18.5 4.5 14.5 9.5 14.5 12.5 17.5 12.5 22ZM12.5 17c0-4.5 3-7.5 8-7.5 0 4-2.5 7.5-8 7.5Z" />
    </svg>
  );
}

/** Drift, drag with inertia and arrow keys; reports the slide nearest the middle of the window. */
function Ribbon({ onNear }: { onNear: (index: number) => void }) {
  const t = useT();
  const still = useReducedMotion();
  const ribbon = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const move = useRef<{ x: number; speed: number; held: { px: number; t: number } | null }>({ x: 0, speed: 0, held: null });

  useEffect(() => {
    let id = 0, near = -1, last = performance.now();
    const frame = (now: number) => {
      const el = track.current, box = ribbon.current, m = move.current;
      if (el && box) {
        const step = Math.min(now - last, 50) / 16.7;
        const slides = el.children as HTMLCollectionOf<HTMLElement>;
        const loop = slides[HOUSES.length].offsetLeft - slides[0].offsetLeft;
        if (!m.held) {
          m.x += (m.speed - (still ? 0 : 0.7)) * step;
          m.speed = Math.abs(m.speed) < 0.05 ? 0 : m.speed * 0.95 ** step;
        }
        m.x = ((m.x % loop) - loop) % loop;
        el.style.transform = `translate3d(${m.x}px,0,0)`;
        const index = Math.floor((box.clientWidth / 2 - m.x + 8) / (loop / HOUSES.length)) % HOUSES.length;
        if (index !== near) { near = index; onNear(index); }
      }
      last = now;
      id = requestAnimationFrame(frame);
    };
    id = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(id);
  }, [still, onNear]);

  const release = () => { move.current.held = null; };
  const bend = { initial: { scaleY: 0 }, animate: { scaleY: 1 }, transition: { duration: 1.5, delay: 0.25, ease: EASE } };
  return (
    <section ref={ribbon} className="ribbon" tabIndex={0} role="group" aria-label={t("Drag to walk through six of our glasshouses")}
      onKeyDown={(e) => { if (e.key === "ArrowLeft") move.current.speed = 16; if (e.key === "ArrowRight") move.current.speed = -16; }}>
      <motion.div className="arc top" style={{ originY: 0 }} aria-hidden="true" {...bend}>
        <svg viewBox="0 0 1440 100" preserveAspectRatio="none"><path fill="#fff" d="M0 0H1440Q720 200 0 0Z" /></svg>
      </motion.div>
      <div ref={track} className="track"
        onPointerDown={(e) => { move.current.held = { px: e.clientX, t: performance.now() }; move.current.speed = 0; e.currentTarget.setPointerCapture(e.pointerId); }}
        onPointerMove={(e) => {
          const m = move.current;
          if (!m.held) return;
          const now = performance.now(), dx = e.clientX - m.held.px;
          m.x += dx;
          m.speed = (dx / Math.max(now - m.held.t, 1)) * 16.7;
          m.held = { px: e.clientX, t: now };
        }}
        onPointerUp={release} onPointerCancel={release}>
        {[...HOUSES, ...HOUSES].map((h, i) => {
          const copy = i >= HOUSES.length;
          return (
            <div className="slide" key={i} aria-hidden={copy || undefined}>
              <img src={photoUrl(h.photo)} alt={copy ? "" : t(h.alt)} width={760} height={900} draggable={false} />
            </div>
          );
        })}
      </div>
      <motion.div className="arc bottom" style={{ originY: 1 }} aria-hidden="true" {...bend}>
        <svg viewBox="0 0 1440 100" preserveAspectRatio="none"><path fill="#fff" d="M0 100H1440Q720 -100 0 100Z" /></svg>
      </motion.div>
    </section>
  );
}

function Drawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const t = useT();
  const shut = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    shut.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  return (
    <>
      <div className={`veil${open ? " open" : ""}`} onClick={onClose} />
      <aside className={`drawer${open ? " open" : ""}`} id="drawer" role="dialog" aria-modal="true" aria-label={t("Menu")}>
        <button ref={shut} className="shut" type="button" aria-label={t("Close menu")} onClick={onClose}><X strokeWidth={1.5} aria-hidden /></button>
        <nav className="menu">
          {MENU.map(([label, note]) => <a key={label} href={`#${label.toLowerCase()}`} onClick={onClose}><span>{t(label)}</span><span>{t(note)}</span></a>)}
        </nav>
        <address>{t("Fernhall Workshop")}<br />{t("Unit 4, the old bus depot")}<br />{t("Open Thursday to Saturday, 10–16")}</address>
        <a className="pill" href="#visit" onClick={onClose}>{t("Plan a visit")}</a>
      </aside>
    </>
  );
}

function Page() {
  const t = useT();
  const { lang, setLang } = useContext(LangContext);
  const [open, setOpen] = useState(false);
  const [near, setNear] = useState(0);
  const burger = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);
  const close = useCallback(() => setOpen(false), []);
  useEffect(() => {
    if (wasOpen.current && !open) burger.current?.focus({ preventScroll: true });
    wasOpen.current = open;
  }, [open]);
  return (
    <>
      <div className="page" inert={open}>
        <header className="nav">
          <a className="mark" href="#top"><Mark /><span>Fernhall</span></a>
          <button ref={burger} className="burger" type="button" aria-label={t("Open menu")} aria-expanded={open} aria-controls="drawer" onClick={() => setOpen(true)}><i /><i /></button>
          <div className="side">
            <div className="lang" role="group" aria-label={t("Language")}>
              <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
              <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>中文</button>
            </div>
            <a className="pill" href="#visit">{t("Plan a visit")}</a>
          </div>
        </header>
        <section className="hero">
          <h1>
            {["Rooms that", "grow on you"].map((line, i) => (
              <span className="ln" key={line}>
                <motion.span initial={{ y: "112%" }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: i * 0.09, ease: EASE }}>{t(line)}</motion.span>
              </span>
            ))}
          </h1>
          <motion.p className="sub" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.35, ease: EASE }}>
            {t("We build glasshouses for people who own too many plants.")}
          </motion.p>
        </section>
        <Ribbon onNear={setNear} />
        <section className="foot">
          <div className="now">{HOUSES.map((h, i) => <span key={h.name} className={i === near ? "on" : undefined}><b>{t(h.name)}</b>{t(h.detail)}</span>)}</div>
          <p>{t("Each one starts with your light, your soil and the plant you refuse to give away. Built in oak and glass, by eleven people.")}</p>
          <div className="links"><a href="#visit">{t("Plan a visit")}</a><a href="#houses">{t("See the houses")}</a></div>
        </section>
      </div>
      <Drawer open={open} onClose={close} />
    </>
  );
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => { try { return localStorage.getItem("lang") === "zh" ? "zh" : "en"; } catch { return "en"; } });
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    try { localStorage.setItem("lang", lang); } catch { /* storage is blocked in some frames */ }
  }, [lang]);
  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <link rel="stylesheet" href={FONTS} />
      <style>{css}</style>
      <MotionConfig reducedMotion="user"><Page /></MotionConfig>
    </LangContext.Provider>
  );
}
