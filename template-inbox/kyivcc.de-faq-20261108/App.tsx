/* index.css
Google Fonts: https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,800..900&family=Noto+Sans+SC:wght@700;900&display=swap

@import "tailwindcss";
@theme inline {
  --font-sans: "Archivo", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-forest: #347e3d;
  --color-ink: #000000;
  --color-paper: #ffffff;
}
html { background: #347e3d; color: #000000; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }

.faq-q { font-family: "Archivo", "Noto Sans SC", sans-serif; font-weight: 900; font-stretch: 80%; text-transform: uppercase; letter-spacing: -0.01em; }
.faq-a { font-family: "Archivo", "Noto Sans SC", sans-serif; font-weight: 900; font-stretch: 112%; }
.faq-panel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 0.45s ease-in-out; }
.faq-item.is-open .faq-panel { grid-template-rows: 1fr; }
.faq-plus { transition: transform 0.5s ease; }
.faq-item.is-open .faq-plus { transform: rotate(45deg); }
.faq-plus-path { fill: #000000; transition: fill 0.3s ease; }
@media (min-width: 1201px) { .faq-top:hover .faq-plus-path { fill: #ffffff; } }
.lang-btn { font-family: "Archivo", "Noto Sans SC", sans-serif; font-weight: 800; }
.lang-btn[aria-pressed="true"] { background: #000000; color: #347e3d; }
html[lang="zh-CN"] .faq-q { font-weight: 900; font-stretch: 100%; letter-spacing: 0; line-height: 1.3; text-wrap: pretty; }
@media (max-width: 1200px) { html[lang="zh-CN"] .faq-q { font-size: 7.4vw; } }
html[lang="zh-CN"] .faq-a { font-weight: 700; font-stretch: 100%; line-height: 1.4; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
@media (prefers-reduced-motion: reduce) { .faq-panel, .faq-plus, .faq-plus-path { transition: none; } }
*/
import { createContext, Fragment, useContext, useEffect, useState } from "react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Frequently asked questions": "常见问题",
  Language: "语言",
  "Who can become": "谁可以成为",
  "a member of Furrow Commons?": "Furrow Commons 的会员？",
  "Anyone aged 16 or over who lives in the city. No green thumb needed — we'll show you which end of the trowel to hold :)":
    "住在本市、年满 16 岁的人都可以加入。不会种地也没关系，我们会教你铲子该握哪一头 :)",
  "What does a yearly plot cost?": "一块地一年多少钱？",
  "€48 a year covers your plot, the shared tool shed and all the water you can carry. Students and pensioners pay half.":
    "每年 48 欧元，包含你的地块、共用工具棚和不限量的浇水。学生和退休人士半价。",
  "Do I need to bring my own tools and seeds?": "工具和种子要自己带吗？",
  "No. The shed is stocked with spades, forks and hoses, and every spring we hold a seed swap at the front gate.":
    "不用。工具棚里铁锹、草叉、水管一应俱全，每年春天我们还会在大门口办换种会。",
  "When does the season begin?": "种植季什么时候开始？",
  "The gates open on the first Saturday of March. Plot keys are handed out over coffee at the kick-off breakfast.":
    "三月的第一个星期六开园。开季早餐会上，边喝咖啡边领地块钥匙。",
  "Can I bring a friend along?": "可以带朋友一起来吗？",
  "Yes. Every member can bring up to two guests per visit — just sign them in on the board by the shed.":
    "可以。每位会员每次最多带两位客人，在工具棚旁的登记板上写个名字就行。",
  "Still curious? How do I reach the garden crew?": "还有别的问题？怎么联系园子里的人？",
  "Write to hello@furrowcommons.club or find us by the compost bins on Sunday mornings.":
    "写信到 hello@furrowcommons.club，或者周日上午来堆肥箱旁边找我们。",
};

/** Each question is a list of lines; lines after the first start after a forced <br />. */
const FAQS: { q: string[]; a: string }[] = [
  {
    q: ["Who can become", "a member of Furrow Commons?"],
    a: "Anyone aged 16 or over who lives in the city. No green thumb needed — we'll show you which end of the trowel to hold :)",
  },
  {
    q: ["What does a yearly plot cost?"],
    a: "€48 a year covers your plot, the shared tool shed and all the water you can carry. Students and pensioners pay half.",
  },
  {
    q: ["Do I need to bring my own tools and seeds?"],
    a: "No. The shed is stocked with spades, forks and hoses, and every spring we hold a seed swap at the front gate.",
  },
  {
    q: ["When does the season begin?"],
    a: "The gates open on the first Saturday of March. Plot keys are handed out over coffee at the kick-off breakfast.",
  },
  {
    q: ["Can I bring a friend along?"],
    a: "Yes. Every member can bring up to two guests per visit — just sign them in on the board by the shed.",
  },
  {
    q: ["Still curious? How do I reach the garden crew?"],
    a: "Write to hello@furrowcommons.club or find us by the compost bins on Sunday mornings.",
  },
];

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });

function useT(): T {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
}

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  const btn = (l: Lang, label: string) => (
    <button
      type="button"
      data-lang={l}
      aria-pressed={lang === l}
      onClick={() => setLang(l)}
      className="lang-btn rounded-full px-[10px] py-[5px] text-[12px] leading-none text-ink transition-colors duration-300"
    >
      {label}
    </button>
  );
  return (
    <div
      role="group"
      aria-label={t("Language")}
      data-s2t-ignore
      className="absolute right-[2.6667vw] top-[5.3333vw] flex items-center gap-[2px] rounded-full border-2 border-ink p-[3px] min-[1201px]:right-[2.7778vw] min-[1201px]:top-[2.2222vw]"
    >
      {btn("en", "EN")}
      {btn("zh", "中文")}
    </div>
  );
}

function FaqItem({ q, a, open, onToggle }: { q: string[]; a: string; open: boolean; onToggle: () => void }) {
  const t = useT();
  return (
    <div className={"faq-item mb-[5.3333vw] last:mb-0 min-[1201px]:mb-[4.1667vw]" + (open ? " is-open" : "")}>
      <button
        type="button"
        aria-expanded={open}
        onClick={onToggle}
        className="faq-top group flex w-full cursor-pointer items-start justify-between gap-[2.4vw] text-left min-[1201px]:gap-[1.3889vw]"
      >
        <span className="faq-q flex-1 text-[8.5333vw] leading-none min-[1201px]:text-[4.8611vw] min-[1201px]:leading-[0.9]">
          {q.map((line, i) => (
            <Fragment key={line}>
              {i > 0 && <br />}
              {t(line)}
            </Fragment>
          ))}
        </span>
        <svg
          className="faq-plus h-[8vw] w-[8vw] shrink-0 min-[1201px]:h-[5.5556vw] min-[1201px]:w-[5.5556vw]"
          viewBox="0 0 80 80"
          aria-hidden="true"
        >
          <path className="faq-plus-path" d="M33 10h14v23h23v14H47v23H33V47H10V33h23z" />
        </svg>
      </button>
      <div className="faq-panel">
        <div className="overflow-hidden">
          <p className="faq-a pb-[1.3333vw] pr-[10.4vw] pt-[1.8667vw] text-[5.3333vw] leading-[1.18] tracking-[-0.3px] min-[1201px]:w-[61.8vw] min-[1201px]:pb-[0.3472vw] min-[1201px]:pr-0 min-[1201px]:pt-[2.5vw] min-[1201px]:text-[2.0833vw] min-[1201px]:leading-none min-[1201px]:tracking-[-0.0694vw]">
            {t(a)}
          </p>
        </div>
      </div>
    </div>
  );
}

function Faq() {
  const t = useT();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <section
      aria-label={t("Frequently asked questions")}
      className="faq relative bg-forest pb-[5.8667vw] pl-[3.2vw] pr-[2.6667vw] pt-[17vw] min-[1201px]:p-[2.7778vw] min-[1201px]:pt-[6.6667vw]"
    >
      <div className="faq-list">
        {FAQS.map((item, i) => (
          <FaqItem
            key={item.a}
            q={item.q}
            a={item.a}
            open={openIndex === i}
            onToggle={() => setOpenIndex(openIndex === i ? null : i)}
          />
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
      if (saved === "zh" || saved === "en") setLangState(saved);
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
      <main className="relative min-h-screen py-[10vh] font-sans text-ink">
        <div aria-hidden="true" data-s2t-ignore className="fixed inset-0 -z-10 bg-forest" />
        <Faq />
      </main>
    </LangContext.Provider>
  );
}
