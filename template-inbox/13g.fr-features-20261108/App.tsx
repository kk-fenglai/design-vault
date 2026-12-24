/* index.css
@import url("https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Spline+Sans:wght@300;400&family=Noto+Serif+SC:wght@400;600&family=Noto+Sans+SC:wght@300;400&display=swap");

@import "tailwindcss";
@theme inline {
  --font-sans: "Spline Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-ink: #131313;
  --color-graphite: #2b2b2b;
  --color-rule: #424242;
  --color-fog: #bababa;
  --color-ash: #898989;
  --color-mint: #8ddd8d;
  --color-citron: #e0e055;
  --color-iris: #6066ee;
  --color-orchid: #faaafa;
}
html { background: #131313; color: #ffffff; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .t-head { line-height: 1.3; }
.t-head, .t-label { font-family: "Instrument Serif", "Noto Serif SC", ui-serif, Georgia, serif; font-weight: 400; }
.t-head { letter-spacing: -0.01em; }
.t-label { font-size: 24px; }
.t-em { font-style: italic; }
html[lang="zh-CN"] .t-head { font-weight: 600; }
html[lang="zh-CN"] .t-em { font-style: normal; font-weight: 400; }

.glow-field {
  background-color: #131313;
  background-image:
    radial-gradient(60% 75% at 0% 45%, rgba(81, 122, 81, 0.42) 0%, rgba(81, 122, 81, 0.12) 45%, rgba(19, 19, 19, 0) 75%),
    radial-gradient(40% 50% at 100% 0%, rgba(81, 122, 81, 0.10) 0%, rgba(19, 19, 19, 0) 70%);
}

.capsule {
  --disc: 89.6px;
  position: relative; display: flex; flex-direction: column; justify-content: flex-end; align-items: center; gap: 1.6px;
  width: 96px; height: 373px; padding: 3.2px 6.4px; border-radius: 55.52px; overflow: hidden; cursor: pointer;
  transform: rotate(18deg);
  outline: 3px solid var(--c); outline-offset: 0;
  background-color: var(--c);
  background-image:
    radial-gradient(90% 40% at 35% 8%, rgba(255, 255, 255, 0.28), rgba(255, 255, 255, 0) 70%),
    linear-gradient(180deg, var(--hi) 0%, var(--c) 42%, var(--c) 100%);
  box-shadow: inset 2px 4px 8px rgba(0, 0, 0, 0.5), inset -2px -3px 8px rgba(255, 255, 255, 0.3);
}
.capsule:focus-visible { outline-color: #ffffff; }
.capsule.mint { --c: #8ddd8d; --hi: #b4ecb4; }
.capsule.citron { --c: #e0e055; --hi: #eeee8a; }
.capsule.iris { --c: #6066ee; --hi: #8a8ff3; }
.capsule.orchid { --c: #faaafa; --hi: #fcc8fc; }
.disc {
  flex: none; display: flex; align-items: center; justify-content: center;
  width: var(--disc); height: var(--disc); border-radius: 50%; background: #131313; color: #ffffff;
  box-shadow: 2px 4px 8px rgba(0, 0, 0, 0.5), inset -1px 2px 6px rgba(255, 255, 255, 0.5);
  transform: translateY(calc(4 * (var(--disc) + 1.6px)));
  transition: transform 0.45s cubic-bezier(0.2, 0.7, 0.2, 1), opacity 0.3s ease-out;
}
.capsule[aria-pressed="true"] .disc { transform: translateY(0); }
.capsule[aria-pressed="true"] .disc.arrow { transform: translateY(-160px); opacity: 0; }
.capsule .disc:nth-child(3) { transition-delay: 0.04s; }
.capsule .disc:nth-child(4) { transition-delay: 0.08s; }
.capsule .disc:nth-child(5) { transition-delay: 0.12s; }
@media (max-width: 1023px) { .capsule { --disc: 72px; width: 80px; height: 300px; } }
@media (prefers-reduced-motion: reduce) { .disc { transition: none; } }
*/

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUp } from "lucide-react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Language": "语言",
  "Brand identity": "品牌形象",
  "in service of new ideas": "为创新而生",
  "For more than ten years we have helped innovators and B2B teams build the brand they actually need. Knowing how each of these markets works shapes the way we structure our offers, so every project ships as a complete, working identity rather than a loose set of files.": "十多年来，我们陪伴创新团队和 B2B 企业，打造他们真正需要的品牌。我们熟悉这些行业的运作方式，并以此规划服务内容，让每个项目交付的都是一套完整、能直接用起来的品牌形象，而不是一堆零散的文件。",
  "Sectors our clients work in:": "我们客户所在的行业：",
  "Growth": "增长",
  "Marketing": "营销",
  "Real estate": "房地产",
  "Consulting": "咨询",
  "AI": "人工智能",
  "Automation": "自动化",
  "Business tools": "企业工具",
  "Fintech": "金融科技",
  "Health": "医疗健康",
  "Mobility": "出行",
  "Climate": "气候",
  "Design": "设计",
  "Media": "媒体",
  "Events": "活动",
  "Recruiting": "招聘",
  "Education": "教育",
  "Energy": "能源",
  "Food": "食品",
  "Social impact": "社会影响",
  "SaaS": "SaaS",
  "Start-ups": "初创公司",
  "Agencies": "代理机构",
  "Impact firms": "使命企业",
  "Show SaaS clients": "查看 SaaS 客户",
  "Show Start-ups clients": "查看初创公司客户",
  "Show Agencies clients": "查看代理机构客户",
  "Show Impact firms clients": "查看使命企业客户"
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });

function LangProvider({ children }: { children: ReactNode }) {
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
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

function useT(): T {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
}

const capsules = (t: T) => [
  { color: "mint", label: t("SaaS"), aria: t("Show SaaS clients") },
  { color: "citron", label: t("Start-ups"), aria: t("Show Start-ups clients") },
  { color: "iris", label: t("Agencies"), aria: t("Show Agencies clients") },
  { color: "orchid", label: t("Impact firms"), aria: t("Show Impact firms clients") },
];

const tagSets = (t: T): Record<string, string[]> => ({
  none: [t("Growth"), t("Marketing"), t("Real estate"), t("Consulting")],
  "0": [t("AI"), t("Marketing"), t("Automation"), t("Growth"), t("Business tools")],
  "1": [t("Fintech"), t("Health"), t("Mobility"), t("Climate")],
  "2": [t("Design"), t("Media"), t("Events"), t("Recruiting")],
  "3": [t("Education"), t("Energy"), t("Food"), t("Social impact")],
});

// client marks: ring, triangle, plus, stacked bars
const MARKS = [
  <circle key="ring" cx="20" cy="20" r="13" />,
  <path key="tri" d="M20 7 L33 31 H7 Z" />,
  <path key="plus" d="M20 6 V34 M6 20 H34" />,
  <path key="bars" d="M8 12 H32 M8 20 H26 M8 28 H20" />,
];

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  const btn = (l: Lang, text: string) => (
    <button
      type="button"
      data-lang={l}
      aria-pressed={lang === l}
      onClick={() => setLang(l)}
      className={`h-9 rounded-[8.96px] px-3 text-[13px] font-light uppercase tracking-[0.04em] transition-colors duration-300 ${
        lang === l ? "bg-graphite text-white" : "bg-transparent text-fog hover:text-white"
      }`}
    >
      {text}
    </button>
  );
  return (
    <div
      role="group"
      aria-label={t("Language")}
      className="absolute right-3 top-3 z-10 flex gap-1 rounded-[12px] border border-graphite bg-ink/70 p-1 lg:right-6 lg:top-6"
    >
      {btn("en", "EN")}
      {btn("zh", "中文")}
    </div>
  );
}

function Features() {
  const t = useT();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<number | null>(null);

  const tilt = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, x: 33, y: 33, rotate: 0.93, scale: 1.023 },
          whileInView: { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 },
          viewport: { once: true, margin: "-80px" },
          transition: { duration: 0.8, ease: "easeOut" as const, delay },
        };

  const key = open === null ? "none" : String(open);
  const tags = tagSets(t)[key];

  return (
    <section className="glow-field relative overflow-hidden px-3 py-[85px] lg:px-[89px] lg:py-[89px]">
      <LanguageSwitch />
      <div className="flex flex-col gap-14 lg:flex-row lg:items-center lg:justify-between lg:gap-0">
        {/* left column */}
        <div className="w-full lg:w-[511px]">
          <motion.h2 {...tilt(0)} className="t-head text-[30.5px] leading-[1] font-normal lg:text-[44.48px]">
            {t("Brand identity")} <span className="t-em">{t("in service of new ideas")}</span>
          </motion.h2>
          <motion.p {...tilt(0.1)} className="mt-[26px] text-[14.8px] leading-[1.3] font-light text-fog lg:text-[16px]">
            {t(
              "For more than ten years we have helped innovators and B2B teams build the brand they actually need. Knowing how each of these markets works shapes the way we structure our offers, so every project ships as a complete, working identity rather than a loose set of files.",
            )}
          </motion.p>
          <motion.div {...tilt(0.2)} className="mt-[60px] lg:mt-[89px]">
            <div className="text-[13.28px] leading-[1.2] font-light uppercase text-fog">{t("Sectors our clients work in:")}</div>
            <div key={key} className="mt-[27px] flex max-w-[400px] flex-wrap gap-[10.67px]">
              {tags.map((tag, i) => (
                <motion.div
                  key={tag}
                  initial={reduce ? false : { opacity: 0 }}
                  {...(open === null
                    ? { whileInView: { opacity: 1 }, viewport: { once: true }, transition: { duration: 0.6, ease: "easeOut" as const, delay: i * 0.08 } }
                    : { animate: { opacity: 1 }, transition: { duration: 0.4, ease: "easeOut" as const, delay: i * 0.05 } })}
                  className="rounded-[8px] border border-rule px-[26.7px] py-[8px] text-[13.28px] leading-[1.2] font-light text-ash backdrop-blur-[2px]"
                >
                  {tag}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* right column */}
        <div className="w-full lg:w-1/2">
          <div className="grid grid-cols-2 justify-items-center gap-x-6 gap-y-12 lg:flex lg:justify-center lg:gap-16">
            {capsules(t).map((c, i) => (
              <div key={c.color} className="flex w-24 flex-col items-center lg:w-24">
                <button
                  type="button"
                  className={`capsule ${c.color}`}
                  aria-pressed={open === i}
                  aria-label={c.aria}
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  <span className="disc arrow">
                    <ArrowUp size={36} strokeWidth={2} />
                  </span>
                  {MARKS.map((m, j) => (
                    <span key={j} className="disc" aria-hidden="true">
                      <svg width="40" height="40" viewBox="0 0 40 40" stroke="#ffffff" strokeWidth="2.5" fill="none">
                        {m}
                      </svg>
                    </span>
                  ))}
                </button>
                <div className="mt-[33px] w-24 -translate-x-[min(40px,calc(25vw-60px))] border-t border-graphite pt-[10px] t-label leading-[1] text-white lg:-translate-x-[52px]">
                  {c.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <LangProvider>
      <main className="relative min-h-screen bg-ink py-[10vh] font-sans text-white">
        <Features />
      </main>
    </LangProvider>
  );
}
