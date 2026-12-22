import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { motion, MotionConfig } from "motion/react";
import { ArrowRight, Mail, MapPin, Phone, X } from "lucide-react";

/* index.css: `@import "tailwindcss";` is optional. The component carries its own stylesheet and font link. */
const FONTS = "https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap";
const css = `
:root { --ink: #111417; --soft: #5b6268; --deep: #0b2b2c; --pad: clamp(20px, 2.2vw, 56px); --ease: cubic-bezier(.16,1,.3,1); }
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html, body { background: #fff; overflow-x: clip; }
body { color: var(--ink); font-family: "Plus Jakarta Sans", "Noto Sans SC", system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
a { color: inherit; text-decoration: none; }
ul { list-style: none; }
button { font: 400 14px/1 "Plus Jakarta Sans", "Noto Sans SC", system-ui, sans-serif; color: inherit; background: none; border: 0; cursor: pointer; }
img, svg { display: block; }
:focus-visible { outline: 2px solid currentColor; outline-offset: 4px; border-radius: 4px; }

/* one screen, two columns: copy on white, the photo in a rounded panel */
.hero { position: relative; display: grid; grid-template-columns: minmax(0,1fr) minmax(0,.92fr); gap: clamp(16px, 2.4vw, 64px); width: 100%; height: 100vh; height: 100svh; padding: var(--pad); overflow: hidden; }

/* photo panel */
.media { position: relative; order: 2; container-type: size; min-width: 0; overflow: hidden; border-radius: 26px 26px 0 26px; background: var(--deep); animation: slide 1.05s var(--ease) both; }
/* the scene keeps the photo's 3:4 shape and covers the panel, so the pins stay on what they name */
.scene { --w: max(104cqw, 78cqh); position: absolute; left: calc(50cqw - var(--w) * .5); top: calc(50cqh - var(--w) * .6667); width: var(--w); aspect-ratio: 3 / 4; animation: drift 26s ease-in-out 1.4s infinite alternate; }
.media:hover .scene { animation-play-state: paused; }
.scene img { width: 100%; height: 100%; object-fit: cover; animation: settle 1.35s var(--ease) .07s both; }
.pin { --r: 17px; --len: calc(var(--r) + 42px); --x: calc(var(--r) * .85 + 35px); --y: calc(var(--r) * .53 + 18px); position: absolute; color: var(--ink); }
.pin.swimmer { --r: max(24px, var(--w) * .051); left: 47.9%; top: 48.6%; }
.pin.kelp { left: 58%; top: 62%; }
.pin .line { position: absolute; left: 0; top: -1.5px; width: var(--len); height: 3px; border-radius: 2px; background: #fff; transform-origin: 0 50%; rotate: 212deg; clip-path: inset(0 0 0 var(--r)); animation: draw .55s var(--ease) 1.1s both; }
.pin.kelp .line { rotate: -32deg; animation-delay: 1.35s; }
.pin .dot { position: absolute; left: calc(var(--r) * -1); top: calc(var(--r) * -1); width: calc(var(--r) * 2); height: calc(var(--r) * 2); border: 4px solid #fff; border-radius: 50%; box-shadow: 0 2px 12px rgba(0,0,0,.28); cursor: pointer; transition: scale .4s var(--ease); animation: pop .62s var(--ease) 1s both; }
.pin.kelp .dot { animation-delay: 1.25s; }
.pin:hover .dot { scale: 1.15; }
.pin .label { position: absolute; right: var(--x); bottom: var(--y); padding: 10px 15px; border-radius: 18px; background: #fff; font-size: clamp(13px, .95vw, 20px); font-weight: 500; line-height: 16px; text-align: left; white-space: nowrap; box-shadow: 0 6px 20px rgba(0,0,0,.16); animation: rise .7s var(--ease) 1.2s both; }
.pin.kelp .label { right: auto; left: var(--x); animation-delay: 1.45s; }
.pin .more { display: grid; grid-template-rows: 0fr; opacity: 0; transition: grid-template-rows .5s var(--ease), opacity .25s; }
.pin .more span { width: max-content; max-width: 0; min-height: 0; overflow: hidden; font-weight: 400; line-height: 20px; color: var(--soft); transition: max-width .5s var(--ease); }
.pin:hover .more, .pin.on .more { grid-template-rows: 1fr; opacity: 1; }
.pin:hover .more span, .pin.on .more span { max-width: 15em; }

/* narrow panel: no room beside the rings, so the labels hang under them */
@container (max-width: 400px) {
  .pin .line { display: none; }
  .pin .label, .pin.kelp .label { left: auto; right: -52px; bottom: auto; top: calc(var(--r) + 8px); padding: 8px 12px; }
  .pin.swimmer .label { right: -66px; }
  .pin .more span { white-space: normal; text-wrap: balance; }
  .pin:hover .more span, .pin.on .more span { max-width: 8.4em; }
}
@container (max-width: 400px) and (max-height: 420px) {
  .pin.swimmer .label { top: auto; bottom: calc(var(--r) + 8px); }
  .pin.kelp .label { right: auto; left: calc(var(--r) + 8px); top: -16px; }
  .pin.kelp:hover .more span, .pin.kelp.on .more span { max-width: 6em; }
}

/* white corner cut into the panel, with a concave curve on both sides */
.corner { position: absolute; right: 0; bottom: 0; display: flex; gap: clamp(10px, 1.3vw, 30px); padding: clamp(8px, .9vw, 20px) 6px 0 clamp(16px, 1.7vw, 38px); border-top-left-radius: 36px; background: #fff; animation: fade .6s 1.5s both; }
.corner::before, .corner::after { content: ""; position: absolute; width: 26px; height: 26px; background: radial-gradient(circle at 0 0, transparent 25.5px, #fff 26px); }
.corner::before { right: 0; bottom: 100%; }
.corner::after { right: 100%; bottom: 0; }
.reach a { display: grid; place-items: center; width: 44px; height: 44px; transition: color .2s, translate .3s var(--ease); }
.reach a:hover { color: #1c7a62; translate: 0 -2px; }
.reach svg { width: clamp(20px, 1.5vw, 32px); height: clamp(20px, 1.5vw, 32px); }

/* copy column */
.copy { position: relative; order: 1; display: flex; flex-direction: column; min-width: 0; padding-left: clamp(4px, 1.6vw, 40px); }
.nav { display: flex; align-items: center; padding-top: clamp(0px, .4vw, 8px); }
.brand { font-size: clamp(14px, 1.15vw, 26px); font-weight: 700; letter-spacing: .06em; text-transform: uppercase; white-space: nowrap; animation: rise .82s var(--ease) .14s both; }
.links { display: flex; gap: clamp(16px, 2.3vw, 60px); margin: 0 auto 0 clamp(30px, 5.2vw, 130px); font-size: clamp(14px, 1.02vw, 23px); font-weight: 500; }
.links li { animation: rise .82s var(--ease) both; animation-delay: calc(.28s + var(--i) * .07s); }
.links a { display: block; padding: 8px 0; background: linear-gradient(currentColor, currentColor) 0 calc(100% - 5px) / 0 1.5px no-repeat; transition: background-size .4s var(--ease); }
.links a:hover { background-size: 100% 1.5px; }
.tools { display: flex; align-items: center; }
.lang { display: flex; margin-right: clamp(8px, 1.2vw, 24px); animation: fade .8s .5s both; }
.lang button { min-height: 36px; padding: 0 7px; color: var(--soft); }
.lang button[aria-pressed="true"] { color: var(--ink); font-weight: 500; text-decoration: underline; text-decoration-thickness: 1.5px; text-underline-offset: 6px; }
.burger { display: grid; align-content: center; gap: 6px; width: 38px; height: 36px; padding-left: 8px; animation: fade .8s .56s both; }
.burger i { display: block; width: 30px; height: 2px; border-radius: 2px; background: currentColor; transition: width .45s var(--ease); }
.burger:hover i:nth-child(2) { width: 20px; }

.words { margin-top: auto; padding: clamp(16px, 4svh, 60px) 0; }
h1 { font-size: clamp(34px, min(4.2vw, 7.2svh), 120px); font-weight: 600; line-height: 1.1; letter-spacing: -.022em; white-space: nowrap; }
h1 .ln { display: block; animation: rise .82s var(--ease) .64s both; }
h1 .ln + .ln { animation-delay: .72s; }
.chip { display: inline-block; margin: 0 .04em; padding: .06em .22em .14em; border-radius: .28em; color: #fff; background: var(--deep) url("https://images.pexels.com/photos/17697830/pexels-photo-17697830.jpeg?auto=compress&cs=tinysrgb&w=700") 50% 74% / 135% no-repeat; }
.text { max-width: 45ch; margin-top: clamp(14px, 3.2svh, 44px); font-size: clamp(15px, min(1.09vw, 1.9svh), 26px); line-height: 1.85; color: var(--soft); animation: rise .82s var(--ease) .8s both; text-wrap: pretty; }
.cta { display: inline-flex; align-items: center; gap: clamp(14px, 1.5vw, 30px); margin-top: clamp(16px, 5svh, 70px); font-size: clamp(15px, 1.1vw, 26px); font-weight: 500; animation: rise .82s var(--ease) .88s both; }
.cta i { display: grid; place-items: center; width: clamp(44px, 3.6vw, 84px); aspect-ratio: 1; border: 1.5px solid rgba(17,20,23,.55); border-radius: 50%; transition: background-color .25s, color .25s, translate .3s var(--ease); }
.cta:hover i { background: var(--ink); color: #fff; translate: 4px 0; }
.cta svg { width: 44%; height: 44%; }
.words .reach { display: none; }

/* drawer */
.veil { position: fixed; z-index: 60; inset: 0; background: rgba(5,20,20,.45); opacity: 0; pointer-events: none; transition: opacity .5s var(--ease); }
.veil.open { opacity: 1; pointer-events: auto; }
.drawer { position: fixed; z-index: 70; inset: 0 0 0 auto; display: flex; flex-direction: column; width: min(100%, 460px); padding: 20px 40px 40px; overflow: auto; color: #fff; background: var(--deep); visibility: hidden; transform: translateX(100%); transition: transform .6s var(--ease), visibility 0s .6s; }
.drawer.open { visibility: visible; transform: none; transition: transform .6s var(--ease); }
.shut { flex: none; align-self: flex-end; display: grid; place-items: center; width: 44px; height: 44px; margin-right: -12px; border-radius: 50%; transition: background-color .2s; }
.shut:hover { background: rgba(255,255,255,.12); }
.shut svg { width: 24px; height: 24px; }
.menu { display: grid; margin: clamp(12px, 4svh, 40px) 0 auto; border-top: 1px solid rgba(255,255,255,.16); }
.menu a { display: flex; align-items: baseline; justify-content: space-between; padding: clamp(10px, 2.2svh, 20px) 0; border-bottom: 1px solid rgba(255,255,255,.16); font-size: clamp(22px, 4svh, 34px); font-weight: 600; letter-spacing: -.02em; transition: padding-left .4s var(--ease); }
.menu a:hover { padding-left: 10px; }
.menu a span:last-child { font-size: 14px; font-weight: 400; letter-spacing: 0; color: rgba(255,255,255,.75); }
.meet { margin: 28px 0 22px; font-size: 15px; line-height: 1.7; color: rgba(255,255,255,.85); }
.join { align-self: flex-start; padding: 14px 24px; border-radius: 99px; color: var(--ink); background: #fff; font-size: 16px; font-weight: 600; transition: background-color .2s; }
.join:hover { background: #d5ece3; }

@keyframes rise { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
@keyframes fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes slide { from { opacity: 0; transform: translateX(28px); } to { opacity: 1; transform: none; } }
@keyframes settle { from { transform: scale(1.06); } to { transform: none; } }
@keyframes pop { from { opacity: 0; transform: scale(.72); } to { opacity: 1; transform: none; } }
@keyframes draw { from { transform: scaleX(0); } to { transform: none; } }
@keyframes drift { from { transform: none; } to { transform: translate(1.6%, -1.1%); } }

html[lang="zh-CN"] h1 { letter-spacing: 0; line-height: 1.24; font-weight: 700; }
html[lang="zh-CN"] .chip { padding: 0 .2em .04em; }
html[lang="zh-CN"] .text { max-width: 31.5em; }
html[lang="zh-CN"] .menu a { letter-spacing: 0; }

@media (max-width: 1080px) {
  .hero { grid-template-columns: minmax(0,1fr) minmax(0,.78fr); }
  .links { display: none; }
  .tools { margin-left: auto; }
  .pin.kelp { --r: 14px; }
  .pin .dot { border-width: 3px; }
}
/* phone: the photo fills the screen and the copy lies on its dark lower half */
@media (max-width: 768px) {
  .hero { display: block; padding: 0; color: #fff; }
  .media { position: absolute; inset: 0; border-radius: 0; }
  .media::after { content: ""; position: absolute; inset: 0; background: linear-gradient(rgba(4,24,24,.62), rgba(4,24,24,.12) 24%, rgba(4,24,24,.2) 42%, rgba(4,24,24,.86) 68%, rgba(4,24,24,.94)); }
  .scene { --w: max(104cqw, 88cqh); top: calc(35cqh - var(--w) * .648); }
  .pin, .corner { display: none; }
  .copy { height: 100%; padding: 14px 20px 20px; }
  .lang button, .lang button[aria-pressed="true"] { color: #fff; }
  .words { padding: 0; }
  h1 { font-size: clamp(30px, 9.7vw, 60px); line-height: 1.16; }
  .chip { box-shadow: inset 0 0 0 1px rgba(255,255,255,.28); }
  .text { max-width: 40ch; margin-top: 20px; font-size: 15px; line-height: 1.7; color: rgba(255,255,255,.88); }
  .cta { margin-top: 22px; font-size: 16px; }
  .cta i { border-color: rgba(255,255,255,.7); }
  .cta:hover i { background: #fff; color: var(--ink); }
  .words .reach { display: flex; gap: 12px; margin: 14px 0 0 -11px; animation: fade .8s 1s both; }
  .words .reach a:hover { color: #a9dcc9; }
  .drawer { padding: 14px 20px 32px; }
}
@media (max-height: 480px) and (min-width: 769px) {
  h1 { font-size: clamp(26px, 8.4svh, 40px); }
  .text { font-size: 14px; line-height: 1.6; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
  .pin .more { grid-template-rows: 1fr; opacity: 1; }
  .pin .more span { max-width: 15em; }
}
/* motion/react runs these entrances, so the CSS versions are off */
.media, .brand, .links li, h1 .ln, .text, .cta { animation: none; }
`;

const ZH: Record<string, string> = {
  "Slackwater · Guided sea swims": "Slackwater · 有人带队的海泳",
  "Main": "主导航",
  "Menu": "菜单",
  "Open menu": "打开菜单",
  "Close menu": "关闭菜单",
  "Language": "语言",
  "Swims": "海泳",
  "Tides": "潮汐",
  "Safety": "安全",
  "Journal": "日志",
  "One swimmer seen from above in a green channel between beds of kelp": "俯瞰海藻床之间的绿色水道，一个人正在游泳",
  "You, on day one": "第一天的你",
  "14 °C, about twelve minutes": "水温 14 °C，大约十二分钟",
  "Kelp bed": "海藻床",
  "Float over it, feet up": "抬起脚，漂过去",
  "Call us": "打电话",
  "Write to us": "写邮件",
  "Find the beach": "海滩位置",
  "Cold": "一片",
  "water,": "冷水，",
  "warm company": "一群热心人",
  "We lead small groups into the sea in the hour when the tide stands still. You bring a towel. We bring the safety kayak, a bright float and something hot for afterwards.": "潮水停住的那一小时，我们带着小队下海。你带毛巾就好，护航皮艇、醒目的浮标和上岸后的热饮，都由我们准备。",
  "Join a swim": "报名下水",
  "Five a week": "每周五场",
  "Slack at 07:40": "07:40 平潮",
  "One guide to six": "一名教练带六人",
  "Monthly": "每月一篇",
  "Meet at the blue hut, north end of the beach.": "在海滩北头的蓝色小屋集合。",
  "Kettle on from seven.": "七点起就有热水。"
};

type Lang = "en" | "zh";
const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = () => {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
};

const EASE = [0.16, 1, 0.3, 1] as const;
const PHOTO = "https://images.pexels.com/photos/17697830/pexels-photo-17697830.jpeg?auto=compress&cs=tinysrgb&w=1400";
const LINKS = ["Swims", "Tides", "Safety", "Journal"];
const NOTES = ["Five a week", "Slack at 07:40", "One guide to six", "Monthly"];
const PINS = [
  { id: "swimmer", label: "You, on day one", more: "14 °C, about twelve minutes" },
  { id: "kelp", label: "Kelp bed", more: "Float over it, feet up" },
];
const REACH = [
  { label: "Call us", href: "#call", Icon: Phone },
  { label: "Write to us", href: "#mail", Icon: Mail },
  { label: "Find the beach", href: "#map", Icon: MapPin },
];

/** Fade up 18px; `order` is the place in the 70ms stagger. */
const rise = (order: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.82, delay: order * 0.07, ease: EASE },
});

function Reach({ className }: { className: string }) {
  const t = useT();
  return (
    <div className={className}>
      {REACH.map(({ label, href, Icon }) => <a key={label} href={href} aria-label={t(label)}><Icon strokeWidth={1.8} aria-hidden /></a>)}
    </div>
  );
}

/** The photo and its pins share one box in the photo's own shape, so a pin never leaves what it names. */
function Panel() {
  const t = useT();
  const [active, setActive] = useState<string | null>(null);
  return (
    <motion.div className="media" initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.05, ease: EASE }}>
      <div className="scene">
        <img src={PHOTO} alt={t("One swimmer seen from above in a green channel between beds of kelp")} width={1400} height={1867} fetchPriority="high" />
        {PINS.map((pin) => (
          <div key={pin.id} className={`pin ${pin.id}${active === pin.id ? " on" : ""}`} onClick={() => setActive(active === pin.id ? null : pin.id)}>
            <i className="line" /><i className="dot" />
            <button className="label" type="button" aria-expanded={active === pin.id}>
              <span>{t(pin.label)}</span>
              <span className="more"><span>{t(pin.more)}</span></span>
            </button>
          </div>
        ))}
      </div>
      <Reach className="corner reach" />
    </motion.div>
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
        <button ref={shut} className="shut" type="button" aria-label={t("Close menu")} onClick={onClose}><X strokeWidth={1.6} aria-hidden /></button>
        <nav className="menu">
          {LINKS.map((label, i) => <a key={label} href={`#${label.toLowerCase()}`} onClick={onClose}><span>{t(label)}</span><span>{t(NOTES[i])}</span></a>)}
        </nav>
        <p className="meet">{t("Meet at the blue hut, north end of the beach.")}<br />{t("Kettle on from seven.")}</p>
        <a className="join" href="#join" onClick={onClose}>{t("Join a swim")}</a>
      </aside>
    </>
  );
}

function Page() {
  const t = useT();
  const { lang, setLang } = useContext(LangContext);
  const [open, setOpen] = useState(false);
  const burger = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);
  const close = useCallback(() => setOpen(false), []);
  useEffect(() => {
    if (wasOpen.current && !open) burger.current?.focus({ preventScroll: true });
    wasOpen.current = open;
  }, [open]);
  return (
    <>
      <section className="hero" inert={open}>
        <Panel />
        <div className="copy">
          <nav className="nav" aria-label={t("Main")}>
            <motion.a className="brand" href="#top" {...rise(2)}>Slackwater</motion.a>
            <ul className="links">
              {LINKS.map((label, i) => <motion.li key={label} {...rise(4 + i)}><a href={`#${label.toLowerCase()}`}>{t(label)}</a></motion.li>)}
            </ul>
            <div className="tools">
            <div className="lang" role="group" aria-label={t("Language")}>
              <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
              <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>中文</button>
            </div>
            <button ref={burger} className="burger" type="button" aria-label={t("Open menu")} aria-expanded={open} aria-controls="drawer" onClick={() => setOpen(true)}><i /><i /><i /></button>
            </div>
          </nav>
          <div className="words">
            <h1>
              <motion.span className="ln" {...rise(9)}>{t("Cold")} <span className="chip">{t("water,")}</span></motion.span>
              <motion.span className="ln" {...rise(10)}>{t("warm company")}</motion.span>
            </h1>
            <motion.p className="text" {...rise(11)}>
              {t("We lead small groups into the sea in the hour when the tide stands still. You bring a towel. We bring the safety kayak, a bright float and something hot for afterwards.")}
            </motion.p>
            <motion.a className="cta" href="#join" {...rise(12)}><span>{t("Join a swim")}</span><i><ArrowRight strokeWidth={1.8} aria-hidden /></i></motion.a>
            <Reach className="reach" />
          </div>
        </div>
      </section>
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
