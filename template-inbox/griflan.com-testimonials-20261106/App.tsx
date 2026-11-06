/* index.css
@import url("https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;700&family=Noto+Serif+SC:wght@400&family=Noto+Sans+SC:wght@400;700&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Instrument Serif", "Noto Serif SC", ui-serif, Georgia, serif;
  --color-ink: #181616;
  --color-ember: #ff3831;
  --color-cream: #fffddb;
}
html {
  background: #181616;
  color: #fffddb;
  -webkit-font-smoothing: antialiased;
}
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .headline { line-height: 1.3; }
html[lang="zh-CN"] .headline em { font-style: normal; }
.band-scroller { scrollbar-width: none; }
.band-scroller::-webkit-scrollbar { display: none; }
*/
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Partner": "合作伙伴",
  "Admissions": "的真心话",
  "Language": "语言",
  "Client testimonials": "客户评价",
  "Rookery · Tilted Quote Card Band": "Rookery · 倾斜引文卡片带",
  "Rookery rebuilt our identity from the ground up and somehow made a fifty-year-old hardware chain feel brand new. Foot traffic is up, and our staff finally wear the uniforms with pride.": "Rookery 从零重塑了我们的品牌形象，硬是让一家开了五十年的五金连锁店焕然一新。进店客流涨了，店员也终于愿意骄傲地穿上制服。",
  "Pellow Hardware, Marketing Lead": "Pellow Hardware，市场负责人",
  "They asked better questions in the first workshop than our last agency asked in a year. The new site launched on time and demo requests doubled within a month.": "第一次工作坊上，他们问出的问题比我们上一家代理商一整年问的都到位。新网站按时上线，一个月内预约演示的人数翻了一倍。",
  "Tidegate, Head of Growth": "Tidegate，增长负责人",
  "Working with Rookery felt like adding a senior team overnight. They pushed back when we were wrong, listened when we were right, and the packaging they designed sold out its first run in nine days.": "和 Rookery 合作，就像一夜之间多了一支资深团队。我们错了，他们会直说；我们对了，他们会认真听。他们设计的包装，首批货九天就卖光了。",
  "Juniper Pantry, Founder": "Juniper Pantry，创始人",
  "Our donors kept telling us the old brand looked tired. Rookery gave us a voice that is warm, a little cheeky and impossible to ignore, and giving season beat every record we had.": "捐赠人总说我们的旧品牌显得疲惫。Rookery 给了我们一种温暖、带点俏皮、让人无法忽视的语气，年底募捐季刷新了所有纪录。",
  "Northfield Trust, Director of Development": "Northfield Trust，发展总监",
  "Fast, funny and frighteningly organized. Every deadline was met and every file was labeled exactly the way our developers wanted.": "又快又有趣，条理清楚得吓人。每个截止日期都按时交付，每个文件的命名都正合我们开发同事的心意。",
  "Since the relaunch, visitors stay on our product pages almost three times longer, and checkout drop-off has fallen by a third.": "改版上线以来，访客在商品页的停留时间涨到原来的近三倍，结账环节的流失率降低了三分之一。",
  "Brightfold, E-commerce Manager": "Brightfold，电商经理",
  "I have hired a lot of studios. Rookery is the first one I would hire again without a pitch. They understood the business before they ever opened a design file.": "我请过很多工作室，Rookery 是第一家我愿意不比稿就再次合作的。还没打开设计文件，他们就已经把我们的生意摸透了。",
  "Quayline Logistics, CEO": "Quayline Logistics，首席执行官",
  "The motion system they built for our launch film is now used across every channel we own, from billboards to the onboarding screens inside the app.": "他们为发布短片做的动态系统，现在用在了我们所有的渠道上，从户外广告牌一直到 App 里的新手引导页。",
  "Parcelle, Creative Director": "Parcelle，创意总监",
  "Rookery took a pile of half-finished ideas and turned them into a brand our whole team can explain in one sentence. That clarity has been worth more than any campaign.": "Rookery 把一堆没想完的点子，变成了全公司都能用一句话讲清楚的品牌。这份清晰，比任何一次营销活动都值钱。",
  "Bellhop Health, COO": "Bellhop Health，首席运营官",
  "Sharp strategy, generous people and not a single wasted meeting. Our investors noticed the new deck before they noticed the numbers.": "策略犀利，人也大方，没有一场会是白开的。投资人还没看数字，就先注意到了我们的新路演稿。",
  "Driftwell, Co-founder": "Driftwell，联合创始人",
  "From naming to signage, they handled every detail with care. On opening weekend the line went around the block.": "从起名到招牌，每个细节他们都用心打磨。开业那个周末，排队的人绕了整整一个街区。",
  "Café Solenne, Owner": "Café Solenne，店主",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });

function useT(): T {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
}

type Card = { tone: "cream" | "red"; row: "top" | "bottom"; deg: number; quote: string; name: string; role: string };

// Colors alternate cream / red; even cards sit in the top row, odd cards drop into the bottom row on desktop.
const cards = (t: T): Card[] => [
  { tone: "cream", row: "top", deg: -4, quote: t("Rookery rebuilt our identity from the ground up and somehow made a fifty-year-old hardware chain feel brand new. Foot traffic is up, and our staff finally wear the uniforms with pride."), name: "Dana Whitlock", role: t("Pellow Hardware, Marketing Lead") },
  { tone: "red", row: "bottom", deg: 4.2, quote: t("They asked better questions in the first workshop than our last agency asked in a year. The new site launched on time and demo requests doubled within a month."), name: "Marcus Oyelaran", role: t("Tidegate, Head of Growth") },
  { tone: "cream", row: "top", deg: -3.6, quote: t("Working with Rookery felt like adding a senior team overnight. They pushed back when we were wrong, listened when we were right, and the packaging they designed sold out its first run in nine days."), name: "Priya Castell", role: t("Juniper Pantry, Founder") },
  { tone: "red", row: "bottom", deg: 3.5, quote: t("Our donors kept telling us the old brand looked tired. Rookery gave us a voice that is warm, a little cheeky and impossible to ignore, and giving season beat every record we had."), name: "Owen Barraclough", role: t("Northfield Trust, Director of Development") },
  { tone: "cream", row: "top", deg: -4.3, quote: t("Fast, funny and frighteningly organized. Every deadline was met and every file was labeled exactly the way our developers wanted."), name: "@tessbuilds", role: "Lumen Forge" },
  { tone: "red", row: "bottom", deg: 4.8, quote: t("Since the relaunch, visitors stay on our product pages almost three times longer, and checkout drop-off has fallen by a third."), name: "Hugo Lindqvist", role: t("Brightfold, E-commerce Manager") },
  { tone: "cream", row: "top", deg: -5, quote: t("I have hired a lot of studios. Rookery is the first one I would hire again without a pitch. They understood the business before they ever opened a design file."), name: "Selma Arroyo", role: t("Quayline Logistics, CEO") },
  { tone: "red", row: "bottom", deg: 3.9, quote: t("The motion system they built for our launch film is now used across every channel we own, from billboards to the onboarding screens inside the app."), name: "Jonah Feld", role: t("Parcelle, Creative Director") },
  { tone: "cream", row: "top", deg: -3.2, quote: t("Rookery took a pile of half-finished ideas and turned them into a brand our whole team can explain in one sentence. That clarity has been worth more than any campaign."), name: "Amara Nwosu", role: t("Bellhop Health, COO") },
  { tone: "red", row: "bottom", deg: 4.4, quote: t("Sharp strategy, generous people and not a single wasted meeting. Our investors noticed the new deck before they noticed the numbers."), name: "Felix Marangoni", role: t("Driftwell, Co-founder") },
  { tone: "cream", row: "top", deg: -4.6, quote: t("From naming to signage, they handled every detail with care. On opening weekend the line went around the block."), name: "Ines Moreau", role: t("Caf\u00e9 Solenne, Owner") },
];

function QuoteMark({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" width="23" height="22" viewBox="0 0 24 22" fill="currentColor" className={className}>
      <path d="M0 6a5 5 0 1 1 10 0c0 7-4 12.5-9.5 15.5l-.9-1.8C3 17.6 4.6 14.8 5 11.9A5 5 0 0 1 0 6Zm13 0a5 5 0 1 1 10 0c0 7-4 12.5-9.5 15.5l-.9-1.8c3.4-1.9 5-4.7 5.4-7.6A5 5 0 0 1 13 6Z" />
    </svg>
  );
}

function QuoteCard({ card }: { card: Card }) {
  const tone = card.tone === "cream" ? "bg-cream text-ember" : "bg-ember text-cream";
  return (
    <figure style={{ rotate: `${card.deg}deg` }} className={`relative rounded-lg px-4 pb-8 pt-12 text-center md:px-11 md:pb-11 md:pt-12 ${tone}`}>
      <QuoteMark className={card.row === "top" ? "absolute right-[18px] top-[18px]" : "absolute bottom-[18px] left-[18px]"} />
      <blockquote className="text-[16px] leading-[22px] md:text-[17.6px]">{card.quote}</blockquote>
      <figcaption className="mt-5 flex flex-col items-center gap-y-0.5 text-[12px] leading-[18px]">
        <span className="font-bold">{card.name}</span>
        <span>{card.role}</span>
      </figcaption>
    </figure>
  );
}

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div className="absolute right-4 top-3 z-10 md:right-11 md:top-2">
      <div role="group" aria-label={t("Language")} className="flex items-center gap-1 rounded-[5px] bg-ember p-1">
        {(["en", "zh"] as const).map((l) => (
          <button
            key={l}
            type="button"
            data-lang={l}
            aria-pressed={lang === l}
            onClick={() => setLang(l)}
            className={`rounded-[4px] px-3 py-1.5 font-serif text-[18px] leading-none transition-colors duration-300 ${lang === l ? "bg-cream text-ember" : "text-cream hover:text-ink"}`}
          >
            {l === "en" ? "EN" : "中文"}
          </button>
        ))}
      </div>
    </div>
  );
}

function useDesktop() {
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const on = () => setDesktop(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return desktop;
}

function Testimonials() {
  const t = useT();
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const desktop = useDesktop();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const shift = useTransform(scrollYProgress, [0, 1], [0, -240]);
  const x = desktop && !reduce ? shift : 0;
  return (
    <section ref={sectionRef} aria-label={t("Client testimonials")} className="relative overflow-hidden bg-ink pb-10 pt-16 text-center md:pt-0">
      <h2 className="headline font-serif text-[48px] font-normal leading-[56px] text-cream md:text-[84px] md:leading-[98.8px]">
        {t("Partner")}
        <br />
        <em className="italic">{t("Admissions")}</em>
      </h2>
      <div className="band-scroller mt-8 overflow-x-auto md:mt-12 md:overflow-visible">
        <motion.div style={{ x }} className="flex w-max snap-x snap-mandatory items-start gap-4 px-6 py-8 md:snap-none md:gap-0 md:px-0 md:py-4 md:-ml-[120px]">
          {cards(t).map((c, i) => (
            <div key={i} className={`w-[320px] shrink-0 snap-center md:w-[438px] md:-mr-[123px] ${c.row === "bottom" ? "md:mt-[245px]" : ""}`}>
              <QuoteCard card={c} />
            </div>
          ))}
        </motion.div>
      </div>
      <LanguageSwitch />
    </section>
  );
}

function LangProvider({ children }: { children: ReactNode }) {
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
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export default function App() {
  return (
    <LangProvider>
      <main className="bg-ink py-[10vh] font-sans text-cream">
        <Testimonials />
      </main>
    </LangProvider>
  );
}
