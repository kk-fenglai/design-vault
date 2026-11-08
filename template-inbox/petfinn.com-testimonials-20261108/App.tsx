/* index.css
Load: https://fonts.googleapis.com/css2?family=Outfit:wght@300;400&family=DM+Mono:wght@400&family=Noto+Sans+SC:wght@300;400&display=swap

@import "tailwindcss";
@theme inline {
  --font-sans: "Outfit", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "DM Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-navy: #161345;
  --color-cream: #ebebeb;
}
html { background: #161345; color: #ebebeb; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .t-head { line-height: 1.3; }
html[lang="zh-CN"] .t-quote { line-height: 1.6; }
@media (max-width: 767px) { html[lang="zh-CN"] .t-head { font-size: 42px; } }
*/
import { createContext, useContext, useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Tails Wagging,": "毛孩子摇尾巴，",
  "Vets Nodding": "兽医也点头",
  "“Thistlepaw is the first supplement line I recommend without a footnote. Clear doses, short labels, and chews my patients actually finish.”":
    "“Thistlepaw 是我第一个不用加注脚就敢推荐的营养品牌。剂量写得清楚，标签简短，病患真的会把咀嚼片吃完。”",
  "“My clinic dog tried the hip and joint chews for a month. She takes the stairs again, and I finally stopped hiding her pills in cheese.”":
    "“诊所的狗狗试吃了一个月髋关节咀嚼片，现在又能自己爬楼梯了，我也终于不用再把药片藏进奶酪里。”",
  "“We test every gut blend on our own clinic shelf before clients see it. Thistlepaw is the one both the cats and the front desk agreed on.”":
    "“每款肠胃配方上架前，我们都先在自己诊所试一轮。Thistlepaw 是唯一一款猫咪和前台同事都点头的。”",
  "Portrait of Dr. Mara Ellison": "Dr. Mara Ellison 的肖像",
  "Portrait of Dr. Owen Hartley": "Dr. Owen Hartley 的肖像",
  "Portrait of Dr. Elise Varga": "Dr. Elise Varga 的肖像",
  "Show testimonial 1": "查看第 1 条评价",
  "Show testimonial 2": "查看第 2 条评价",
  "Show testimonial 3": "查看第 3 条评价",
  "Next testimonial": "下一条评价",
  Language: "语言",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });

function useT(): T {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
}

const slides = (t: T) => [
  {
    id: 1027,
    alt: t("Portrait of Dr. Mara Ellison"),
    quote: t("“Thistlepaw is the first supplement line I recommend without a footnote. Clear doses, short labels, and chews my patients actually finish.”"),
    name: "Dr. Mara Ellison, DVM",
  },
  {
    id: 1012,
    alt: t("Portrait of Dr. Owen Hartley"),
    quote: t("“My clinic dog tried the hip and joint chews for a month. She takes the stairs again, and I finally stopped hiding her pills in cheese.”"),
    name: "Dr. Owen Hartley, DVM",
  },
  {
    id: 64,
    alt: t("Portrait of Dr. Elise Varga"),
    quote: t("“We test every gut blend on our own clinic shelf before clients see it. Thistlepaw is the one both the cats and the front desk agreed on.”"),
    name: "Dr. Elise Varga, DVM",
  },
];

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  const base =
    "h-8 cursor-pointer rounded-full border border-cream px-3 font-sans text-[13px] font-normal leading-none transition-[background-color,color] duration-200";
  return (
    <div role="group" aria-label={t("Language")} className="flex items-center gap-1">
      {(["en", "zh"] as const).map((l) => (
        <button
          key={l}
          type="button"
          data-lang={l}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`${base} ${lang === l ? "bg-cream text-navy" : "bg-transparent text-cream hover:bg-cream/15"}`}
        >
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

function Endorsements() {
  const t = useT();
  const items = slides(t);
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const show = (n: number) => setActive((n + items.length) % items.length);

  return (
    <section className="endorse relative bg-navy px-[25px] pb-20 text-cream md:px-[30px] md:pb-[150px]">
      <div data-s2t-ignore className="absolute right-[25px] top-4 z-20 md:right-[30px] md:top-6">
        <LanguageSwitch />
      </div>

      <div className="px-[10px] pt-16 md:px-5 md:pt-[70px]">
        <h2 className="t-head text-center text-[64px] font-light leading-none text-cream md:text-[133px]">
          <span className="block">{t("Tails Wagging,")}</span>
          <span className="block">{t("Vets Nodding")}</span>
        </h2>
      </div>

      <div className="relative mx-auto max-w-[1200px] overflow-hidden pt-[50px] md:pt-[60px]">
        <div className="grid">
          {items.map((s, i) => {
            const isActive = i === active;
            return (
              <motion.div
                key={s.id}
                aria-hidden={isActive ? undefined : true}
                initial={false}
                animate={{ x: isActive ? "0%" : i > active ? "100%" : "-100%", opacity: isActive ? 1 : 0 }}
                transition={reduce ? { duration: 0 } : { duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                className={`grid grid-cols-1 justify-items-center gap-y-10 [grid-area:1/1] md:grid-cols-[460px_1fr] md:items-center md:justify-items-stretch md:gap-x-[50px] ${
                  isActive ? "" : "pointer-events-none"
                }`}
              >
                <div className="flex justify-center">
                  <img
                    src={`https://picsum.photos/id/${s.id}/750/750`}
                    alt={s.alt}
                    width={375}
                    height={375}
                    className="size-[220px] rounded-full border border-cream object-cover md:size-[375px]"
                  />
                </div>
                <figure className="text-center md:text-left">
                  <p className="t-quote pb-[23px] text-[28px] font-light leading-[36px] md:pb-[66px] md:text-[36px] md:leading-[46px]">{s.quote}</p>
                  <figcaption className="border-t border-cream pt-[23px] font-mono text-[13px] uppercase leading-none tracking-[0.08em] md:border-0 md:pt-0">
                    {s.name}
                  </figcaption>
                </figure>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="mx-auto mt-8 flex max-w-[1200px] items-center justify-center gap-6 md:mt-0 md:justify-start md:gap-[18px] md:pl-[525px]">
        {items.map((s, i) => {
          const isActive = i === active;
          return (
            <button
              key={s.id}
              type="button"
              aria-label={t(`Show testimonial ${i + 1}`)}
              aria-current={isActive ? "true" : undefined}
              onClick={() => show(i)}
              className={`size-16 cursor-pointer overflow-hidden rounded-full border p-[3px] ${reduce ? "" : "transition-transform duration-300"} ${
                isActive ? "scale-[1.3] border-cream md:scale-[1.15]" : "border-transparent"
              }`}
            >
              <img
                src={`https://picsum.photos/id/${s.id}/160/160`}
                alt=""
                width={64}
                height={64}
                className={`size-full rounded-full object-cover transition-[filter] duration-300 ${isActive ? "grayscale-0" : "grayscale"}`}
              />
            </button>
          );
        })}
        <button
          type="button"
          aria-label={t("Next testimonial")}
          onClick={() => show(active + 1)}
          className="ml-[10px] hidden h-16 w-6 cursor-pointer items-center justify-center text-cream md:flex"
        >
          <ArrowRight size={20} strokeWidth={2} />
        </button>
      </div>
    </section>
  );
}

export default function App() {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      return typeof localStorage !== "undefined" && localStorage.getItem("lang") === "zh" ? "zh" : "en";
    } catch {
      return "en";
    }
  });
  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {
      /* storage unavailable */
    }
  };
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <div aria-hidden="true" data-s2t-ignore className="fixed inset-0 -z-10 bg-navy" />
      <main className="relative min-h-screen py-[10vh] font-sans">
        <Endorsements />
      </main>
    </LangContext.Provider>
  );
}
