/* index.css
@import url("https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;700&family=Noto+Sans+SC:wght@400;500;700&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter Tight", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-bark: #291a02;
  --color-linen: #ece9e4;
}
html { background: #ece9e4; color: #291a02; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .t-head { line-height: 1.3; }
html[lang="zh-CN"] .t-quote { line-height: 1.45; }
.dither { position: relative; height: 76px; overflow: hidden; }
@media (min-width: 768px) { .dither { height: 123px; } }
.dither > i { position: absolute; inset: 0; display: block; --px: conic-gradient(at 3px 3px, transparent 75%, #ece9e4 0); background-image: var(--px), var(--px), var(--px), var(--px), var(--px), var(--px); }
.dither > .d1 { background-size: 42px 42px, 57px 33px, 45px 39px, 36px 51px, 48px 36px, 42px 42px; background-position: 24px 39px, 42px 21px, 27px 9px, 24px 45px, 15px 3px, 6px 3px; -webkit-mask-image: linear-gradient(transparent 0.0%, #000 0.0%); mask-image: linear-gradient(transparent 0.0%, #000 0.0%); }
.dither > .d2 { background-size: 78px 66px, 54px 96px, 84px 63px, 60px 87px, 78px 66px, 60px 87px; background-position: 66px 60px, 36px 84px, 57px 60px, 0px 78px, 3px 3px, 21px 57px; -webkit-mask-image: linear-gradient(transparent 6.2%, #000 6.2%); mask-image: linear-gradient(transparent 6.2%, #000 6.2%); }
.dither > .d3 { background-size: 36px 72px, 51px 51px, 45px 57px, 36px 72px, 60px 42px, 72px 36px; background-position: 21px 30px, 18px 48px, 12px 45px, 3px 42px, 39px 24px, 6px 33px; -webkit-mask-image: linear-gradient(transparent 12.5%, #000 12.5%); mask-image: linear-gradient(transparent 12.5%, #000 12.5%); }
.dither > .d4 { background-size: 45px 57px, 54px 48px, 54px 48px, 39px 66px, 39px 66px, 36px 72px; background-position: 36px 21px, 0px 6px, 9px 36px, 12px 36px, 0px 63px, 9px 3px; -webkit-mask-image: linear-gradient(transparent 18.8%, #000 18.8%); mask-image: linear-gradient(transparent 18.8%, #000 18.8%); }
.dither > .d5 { background-size: 51px 48px, 36px 69px, 63px 39px, 39px 63px, 69px 36px, 42px 60px; background-position: 36px 39px, 30px 18px, 24px 15px, 15px 0px, 9px 6px, 3px 0px; -webkit-mask-image: linear-gradient(transparent 25.0%, #000 25.0%); mask-image: linear-gradient(transparent 25.0%, #000 25.0%); }
.dither > .d6 { background-size: 30px 54px, 48px 33px, 42px 39px, 33px 48px, 30px 54px, 27px 60px; background-position: 21px 15px, 18px 21px, 33px 36px, 30px 36px, 18px 18px, 12px 0px; -webkit-mask-image: linear-gradient(transparent 31.2%, #000 31.2%); mask-image: linear-gradient(transparent 31.2%, #000 31.2%); }
.dither > .d7 { background-size: 30px 39px, 39px 30px, 48px 24px, 30px 39px, 45px 27px, 27px 42px; background-position: 18px 27px, 3px 0px, 18px 21px, 27px 15px, 18px 3px, 9px 27px; -webkit-mask-image: linear-gradient(transparent 37.5%, #000 37.5%); mask-image: linear-gradient(transparent 37.5%, #000 37.5%); }
.dither > .d8 { background-size: 39px 30px, 33px 33px, 27px 42px, 36px 30px, 39px 30px, 42px 27px; background-position: 0px 27px, 27px 21px, 21px 39px, 18px 6px, 12px 9px, 9px 9px; -webkit-mask-image: linear-gradient(transparent 43.8%, #000 43.8%); mask-image: linear-gradient(transparent 43.8%, #000 43.8%); }
.dither > .d9 { background-size: 24px 36px, 39px 21px, 21px 42px, 24px 36px, 36px 24px, 30px 27px; background-position: 9px 30px, 21px 12px, 0px 3px, 12px 9px, 18px 12px, 27px 21px; -webkit-mask-image: linear-gradient(transparent 50.0%, #000 50.0%); mask-image: linear-gradient(transparent 50.0%, #000 50.0%); }
.dither > .d10 { background-size: 27px 30px, 21px 39px, 33px 24px, 24px 33px, 21px 39px, 24px 33px; background-position: 6px 3px, 9px 24px, 27px 3px, 9px 0px, 9px 21px, 0px 6px; -webkit-mask-image: linear-gradient(transparent 56.2%, #000 56.2%); mask-image: linear-gradient(transparent 56.2%, #000 56.2%); }
.dither > .d11 { background-size: 21px 24px, 18px 30px, 33px 15px, 27px 21px, 18px 30px, 30px 18px; background-position: 12px 6px, 3px 21px, 30px 12px, 6px 12px, 0px 21px, 12px 0px; -webkit-mask-image: linear-gradient(transparent 62.5%, #000 62.5%); mask-image: linear-gradient(transparent 62.5%, #000 62.5%); }
.dither > .d12 { background-size: 15px 27px, 15px 27px, 15px 27px, 21px 21px, 15px 27px, 18px 24px; background-position: 0px 21px, 6px 15px, 0px 3px, 6px 15px, 3px 15px, 15px 21px; -webkit-mask-image: linear-gradient(transparent 68.8%, #000 68.8%); mask-image: linear-gradient(transparent 68.8%, #000 68.8%); }
.dither > .d13 { background-size: 24px 12px, 24px 12px, 18px 18px, 15px 21px, 15px 21px, 21px 15px; background-position: 18px 0px, 0px 9px, 0px 12px, 0px 15px, 6px 9px, 9px 12px; -webkit-mask-image: linear-gradient(transparent 75.0%, #000 75.0%); mask-image: linear-gradient(transparent 75.0%, #000 75.0%); }
.dither > .d14 { background-size: 18px 15px, 12px 24px, 18px 15px, 15px 18px, 21px 12px, 15px 18px; background-position: 9px 12px, 0px 12px, 9px 0px, 0px 9px, 15px 9px, 0px 6px; -webkit-mask-image: linear-gradient(transparent 81.2%, #000 81.2%); mask-image: linear-gradient(transparent 81.2%, #000 81.2%); }
.dither > .d15 { background-size: 12px 15px, 12px 15px, 15px 12px, 15px 12px, 15px 12px, 15px 12px; background-position: 3px 12px, 6px 9px, 3px 6px, 6px 3px, 3px 3px, 12px 6px; -webkit-mask-image: linear-gradient(transparent 87.5%, #000 87.5%); mask-image: linear-gradient(transparent 87.5%, #000 87.5%); }
.dither > .d16 { background: #ece9e4; -webkit-mask-image: linear-gradient(transparent 93.8%, #000 93.8%); mask-image: linear-gradient(transparent 93.8%, #000 93.8%); }
*/
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "What equipment rental and field service teams say about running on Crewbase.": "设备租赁与外勤服务团队，聊聊在 Crewbase 上跑业务的感受。",
  "“Crewbase pulled our depots, vans and invoices into one view. Dispatch stopped guessing, billing stopped chasing paperwork, and month-end close went from nine days to three.”": "“Crewbase 把我们的仓库、车辆和账单收进同一个视图。调度不用再靠猜，开票不用再追单据，月结从九天缩短到三天。”",
  "“We had outgrown spreadsheets and a patchwork of apps that never agreed with each other. Crewbase gave us one system that grows with every new branch and every new fleet, without adding people just to keep it running.”": "“表格和一堆互不相通的零散应用早就撑不住了。Crewbase 让我们只用一套系统，每开一家分店、每添一支车队都能跟上，不必为了维护它再加人手。”",
  "“Their consultants pick up the phone, know our equipment by name and fix issues before we even spot them. Two years in, they still feel like part of our own team, not a vendor we call when something breaks.”": "“他们的顾问随叫随到，叫得出我们每台设备的名字，问题往往在我们察觉之前就解决了。合作两年，他们依然像自己团队的一员，而不是出了故障才打电话的供应商。”",
  "“No other partner we met came close on both the functional and the technical side. They mapped every depot process before touching a single setting, trained each branch manager in person, and go-live landed on the exact date they promised. Our crews barely noticed the switch.”": "“我们接触过的合作方里，没有谁能在业务和技术两方面都做到这么深。动任何配置之前，他们先把每个仓库的流程摸了一遍，又挨个当面培训分店经理，上线就在承诺的那一天。现场团队几乎没感觉到切换。”",
  "Head of Operations, Tidewell Hire": "运营负责人，Tidewell Hire",
  "Finance Director, Northgate Plant Co.": "财务总监，Northgate Plant Co.",
  "CEO, Ridgeback Lifts": "首席执行官，Ridgeback Lifts",
  "IT Systems Lead, Halvard Tools": "IT 系统主管，Halvard Tools",
  "Show testimonial 1": "查看第 1 条评价",
  "Show testimonial 2": "查看第 2 条评价",
  "Show testimonial 3": "查看第 3 条评价",
  "Show testimonial 4": "查看第 4 条评价",
  "Language": "语言"
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });

function useT(): T {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
}

// Slide data: quotes and roles go through t(); names and company names stay in English.
const slides = (t: T) => [
  { quote: t("“Crewbase pulled our depots, vans and invoices into one view. Dispatch stopped guessing, billing stopped chasing paperwork, and month-end close went from nine days to three.”"), name: "Mara Okonkwo", role: t("Head of Operations, Tidewell Hire") },
  { quote: t("“We had outgrown spreadsheets and a patchwork of apps that never agreed with each other. Crewbase gave us one system that grows with every new branch and every new fleet, without adding people just to keep it running.”"), name: "Julian Ferre", role: t("Finance Director, Northgate Plant Co.") },
  { quote: t("“Their consultants pick up the phone, know our equipment by name and fix issues before we even spot them. Two years in, they still feel like part of our own team, not a vendor we call when something breaks.”"), name: "Priya Sandhu", role: t("CEO, Ridgeback Lifts") },
  { quote: t("“No other partner we met came close on both the functional and the technical side. They mapped every depot process before touching a single setting, trained each branch manager in person, and go-live landed on the exact date they promised. Our crews barely noticed the switch.”"), name: "Tomas Lindqvist", role: t("IT Systems Lead, Halvard Tools") }
];

const AUTO_ADVANCE_MS = 6000;

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  const base =
    "h-8 cursor-pointer rounded-[80px] border-[1.5px] border-linen px-3 text-[14px] font-medium leading-none transition-[background-color,color] duration-200";
  return (
    <div
      role="group"
      aria-label={t("Language")}
      className="absolute right-[clamp(13px,calc(5.94px+1.81vw),32px)] top-3 z-20 flex items-center gap-1 md:top-6"
    >
      {(["en", "zh"] as const).map((l) => (
        <button
          key={l}
          type="button"
          data-lang={l}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`${base} ${lang === l ? "bg-linen text-bark" : "bg-transparent text-linen hover:bg-linen/15"}`}
        >
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

function Testimonials() {
  const t = useT();
  const items = slides(t);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [cycle, setCycle] = useState(0); // bumping this restarts the 6 s timer after a dot click

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setActive((i) => (i + 1) % items.length), AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, [reduce, cycle, items.length]);

  const go = useCallback((i: number) => {
    setActive(i);
    setCycle((c) => c + 1);
  }, []);

  return (
    <section className="testimonials relative overflow-hidden bg-bark text-linen">
      <div className="mx-auto max-w-[1440px] px-[clamp(13px,calc(5.94px+1.81vw),32px)] pb-12 pt-12 md:pb-20 md:pt-20">
        <div className="grid grid-cols-1 gap-x-5 gap-y-6 md:grid-cols-[repeat(auto-fit,minmax(200px,1fr))]">
          <h2 className="t-head text-pretty text-[clamp(36px,calc(19.88px+4.175vw),80px)] font-bold leading-[1.1] tracking-[-0.01em]">
            {t("What equipment rental and field service teams say about running on Crewbase.")}
          </h2>
          <div>
            <div className="flex">
              {items.map((s, i) => {
                const on = i === active;
                return (
                  <motion.figure
                    key={s.name}
                    aria-hidden={on ? undefined : true}
                    initial={false}
                    animate={{ opacity: on ? 1 : 0 }}
                    transition={{ duration: reduce ? 0 : 0.6, ease: "easeInOut" }}
                    style={{ transform: `translateX(-${i * 100}%)` }}
                    className={`w-full shrink-0 ${on ? "" : "pointer-events-none"}`}
                  >
                    <blockquote>
                      <p className="t-quote mb-12 text-[clamp(16px,calc(11.72px+1.27vw),30px)] font-bold leading-[1.1] tracking-[-0.01em]">
                        {s.quote}
                      </p>
                    </blockquote>
                    <figcaption>
                      <h3 className="mb-3 text-[clamp(16px,calc(11.72px+1.27vw),30px)] font-bold leading-[1.1] tracking-[-0.01em]">
                        {s.name}
                      </h3>
                      <p className="text-[18px] font-normal leading-[1.3] tracking-[0.02em] md:text-[21px]">{s.role}</p>
                    </figcaption>
                  </motion.figure>
                );
              })}
            </div>
            <div className="mt-10 flex gap-2">
              {items.map((s, i) => (
                <button
                  key={s.name}
                  type="button"
                  aria-label={t(`Show testimonial ${i + 1}`)}
                  aria-current={i === active ? "true" : undefined}
                  onClick={() => go(i)}
                  className={`h-4 w-4 cursor-pointer rounded-[80px] bg-linen transition-opacity duration-200 ${
                    i === active ? "opacity-100" : "opacity-50"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="dither" aria-hidden="true">
        {Array.from({ length: 16 }, (_, i) => (
          <i key={i} className={`d${i + 1}`} />
        ))}
      </div>
      <LanguageSwitch />
    </section>
  );
}

export default function App() {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("lang");
      if (saved === "en" || saved === "zh") setLangState(saved);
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
      <main className="min-h-screen bg-linen py-[10vh] font-sans">
        <Testimonials />
      </main>
    </LangContext.Provider>
  );
}
