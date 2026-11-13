/* index.css
@import url("https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=IBM+Plex+Mono:wght@400&family=Noto+Sans+SC:wght@400&family=Noto+Serif+SC:wght@400&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Instrument Serif", "Noto Serif SC", ui-serif, Georgia, serif;
  --font-mono: "IBM Plex Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-night: #0e1527;
  --color-cream: #fffefb;
  --color-butter: #f5e3a3;
  --color-navy: #18306d;
  --color-ink: #1f2117;
}
html, body { background: #0e1527; color: #fffefb; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .cta-head { line-height: 1.4; }
.cta-accent { font-style: italic; }
html[lang="zh-CN"] .cta-accent { font-style: normal; }

.bar-field { position: fixed; inset: 0; z-index: 0; background: #0e1527; pointer-events: none; }
.bar-field::before {
  content: ""; position: absolute; inset: 0;
  background-image:
    repeating-linear-gradient(180deg, transparent 0 18px, #0e1527 18px 21px),
    repeating-linear-gradient(90deg, rgba(36, 62, 128, 0.34) 0 10px, transparent 10px 14px);
  -webkit-mask-image: radial-gradient(ellipse 42% 62% at 46% 58%, #000 0%, rgba(0, 0, 0, 0.45) 55%, transparent 82%);
          mask-image: radial-gradient(ellipse 42% 62% at 46% 58%, #000 0%, rgba(0, 0, 0, 0.45) 55%, transparent 82%);
}
@media (prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; } }
*/
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Ostra & Lind · Team Contact CTA": "Ostra & Lind · 团队联系 CTA",
  "Language": "语言",
  "Want to build a project with us?": "想和我们一起做个项目？",
  "Get in touch with Jonas, Ida or Selma.": "找 Jonas、Ida 或 Selma 聊聊。",
  "Send us a message": "给我们留言",
  "Portrait of Jonas Ostra": "Jonas Ostra 的肖像",
  "Portrait of Ida Lind": "Ida Lind 的肖像",
  "Portrait of Selma Varga": "Selma Varga 的肖像",
  "(Managing director)": "（总经理）",
  "(Commercial lead)": "（商务负责人）",
  "(Acting studio lead)": "（代理工作室负责人）",
  "(Visit us)": "（欢迎来访）",
  "Careers": "加入我们",
  "Explore what we work on": "看看我们做什么",
  "Public sector": "公共部门",
  "E-commerce": "电商",
  "Technology": "科技",
  "Nordic design": "北欧设计",
  "Venues": "场馆空间",
  "Food & drink": "餐饮",
  "Startups": "初创公司",
  "See all": "查看全部",
};

const TITLE = "Ostra & Lind · Team Contact CTA";
const EMAIL = "hello@ostralind.studio";

const team = [
  { img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&h=750&q=80&auto=format&fit=crop&crop=faces", alt: "Portrait of Jonas Ostra", name: "Jonas Ostra", role: "(Managing director)", email: "jonas@ostralind.studio", phone: "+47 401 00 101", tint: "rgba(8,135,194,0.067)" },
  { img: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=600&h=750&q=80&auto=format&fit=crop&crop=faces", alt: "Portrait of Ida Lind", name: "Ida Lind", role: "(Commercial lead)", email: "ida@ostralind.studio", phone: "+47 401 00 102", tint: "rgba(53,127,195,0.067)" },
  { img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&h=750&q=80&auto=format&fit=crop&crop=faces", alt: "Portrait of Selma Varga", name: "Selma Varga", role: "(Acting studio lead)", email: "selma@ostralind.studio", phone: "+47 401 00 103", tint: "rgba(5,101,204,0.067)" },
];
const socials = ["Instagram", "LinkedIn", "Careers"];
const topics = ["Public sector", "E-commerce", "Technology", "Nordic design", "Venues", "Food & drink", "Startups"];

const MONO_LABEL = "font-mono text-[11px] uppercase leading-[13.8px] tracking-[0.3px] md:text-[12px]";
const PILL = "inline-flex h-[30px] items-center gap-2 rounded-[40px] bg-navy px-[13px] font-mono text-[11px] uppercase tracking-[0.3px] text-cream transition-colors duration-150 hover:bg-black md:text-[12px]";

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
function useT(): T {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
}

/** Scroll reveal: opacity 0 / x 15 → visible, 0.25s, staggered by item order. */
function Reveal({ i, className, children }: { i: number; className?: string; children: ReactNode }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x: 15 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.25, ease: [0.39, 0.575, 0.565, 1], delay: i * 0.05 }}
    >
      {children}
    </motion.div>
  );
}

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  const btn = "h-6 rounded-[40px] border border-cream/60 px-2.5 leading-none text-cream/70 transition-colors duration-150 hover:text-cream aria-pressed:bg-cream aria-pressed:text-night";
  return (
    <div data-s2t-ignore role="group" aria-label={t("Language")} className="absolute right-5 top-0 flex items-center gap-1 font-mono text-[12px] uppercase">
      <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")} className={btn}>EN</button>
      <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")} className={btn}>中文</button>
    </div>
  );
}

function Header() {
  const t = useT();
  return (
    <div className="pt-[30px]">
      <Reveal i={0}>
        <h2 className="cta-head text-[28px] font-normal leading-[1.15] tracking-[-0.01em] md:text-[clamp(28px,2.7778vw,53.33px)] md:tracking-normal">
          <span className="block">{t("Want to build a project with us?")}</span>
          <span className="cta-accent block">{t("Get in touch with Jonas, Ida or Selma.")}</span>
        </h2>
      </Reveal>
      <Reveal i={1} className="mt-[15px]">
        <a
          href={`mailto:${EMAIL}`}
          className="cta-button inline-flex h-10 items-center gap-2.5 rounded-[40px] bg-butter px-[16.8px] font-mono text-[11px] uppercase tracking-[0.3px] text-black shadow-[0_4px_20px_rgba(69,69,61,0.04)] transition-colors duration-[250ms] hover:bg-cream hover:text-ink md:text-[12px]"
        >
          {t("Send us a message")}
          <ArrowRight size={14} strokeWidth={1.5} />
        </a>
      </Reveal>
    </div>
  );
}

function Portraits() {
  const t = useT();
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-10 md:w-[calc(66.6667%-7.23px)] md:flex-nowrap md:gap-x-[2%]">
      {team.map((p, i) => (
        <Reveal key={p.name} i={2 + i} className="w-[calc(50%-10px)] md:w-auto md:flex-1">
          <figure className="aspect-[4/5] overflow-hidden rounded-[10px]" style={{ background: p.tint }}>
            <img src={p.img} alt={t(p.alt)} loading="lazy" className="h-full w-full object-cover" />
          </figure>
          <div className="mt-2.5 text-[20px] leading-[1.3] md:text-[24px]">{p.name}</div>
          <div className="mt-1 font-mono text-[11px] uppercase leading-[18.6px] tracking-[0.3px] md:text-[12px]">
            <div className="caption">{t(p.role)}</div>
            <a href={`mailto:${p.email}`} className="block hover:underline">{p.email}</a>
            <a href={`tel:${p.phone.replace(/\s/g, "")}`} className="block hover:underline">{p.phone}</a>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

function SideColumn() {
  const t = useT();
  return (
    <div className="flex flex-col justify-between gap-10 md:flex-1 md:pl-[140px]">
      <Reveal i={5}>
        <h2 className={MONO_LABEL}>{t("(Visit us)")}</h2>
        <a href="#" className="mt-5 block text-[16px] leading-[1.4] hover:underline">
          Brinkvei 14
          <br />
          0461 Oslo ↗
        </a>
        <ul className={`mt-[18px] ${MONO_LABEL}`}>
          {socials.map((s) => (
            <li key={s} className="mr-5 inline-block md:mr-0 md:block">
              <a href="#" className="hover:underline">{t(s)} ↗</a>
            </li>
          ))}
        </ul>
      </Reveal>
      <Reveal i={6}>
        <h2 className={MONO_LABEL}>{t("Explore what we work on")}</h2>
        <div className="mt-5 flex flex-wrap gap-[5px]">
          {topics.map((s) => (
            <a key={s} href="#" className={PILL}>{t(s)}</a>
          ))}
          <a href="#" className={PILL}>
            {t("See all")}
            <ArrowRight size={14} strokeWidth={1.5} />
          </a>
        </div>
      </Reveal>
    </div>
  );
}

export default function App() {
  const [lang, setLangState] = useState<Lang>(() => {
    try { return localStorage.getItem("lang") === "zh" ? "zh" : "en"; } catch { return "en"; }
  });
  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("lang", l); } catch { /* storage blocked */ }
  };
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh" ? ZH[TITLE] : TITLE;
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <div data-s2t-ignore aria-hidden="true" className="bar-field" />
      <main className="relative z-10 py-[10vh] font-sans text-cream">
        <section className="relative">
          <div className="inner mx-auto max-w-[1920px] px-5">
            <Header />
            <div className="mt-20 flex flex-col gap-10 md:mt-[60px] md:flex-row md:gap-0">
              <Portraits />
              <SideColumn />
            </div>
            <LanguageSwitch />
          </div>
        </section>
      </main>
    </LangContext.Provider>
  );
}
