/* index.css
@import url("https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@500&family=Roboto+Mono:wght@400&family=ZCOOL+QingKe+HuangYou&family=Noto+Sans+SC:wght@400&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Roboto Mono", "Noto Sans SC", ui-monospace, monospace;
  --font-display: "Pixelify Sans", "ZCOOL QingKe HuangYou", sans-serif;
  --color-paper: #e4e4e4;
  --color-surface: #f6f6f6;
  --color-line: #9e9e9e;
  --color-rule: #bebebe;
  --color-ink: #0e0e0e;
  --color-coal: #1b1b1b;
  --color-muted: #636363;
  --color-signal: #ff7120;
}
html { background: #e4e4e4; color: #0e0e0e; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .t-display { line-height: 1.3; letter-spacing: 0; }
html[lang="zh-CN"] .faq-mark { font-size: 32px; }
@media (min-width: 768px) { html[lang="zh-CN"] .faq-mark { font-size: 58px; } }

.notch { clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px); }
@media (min-width: 768px) { .notch { clip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px); } }
.reveal { opacity: 0; transition: opacity 0.6s ease; }
.reveal.in { opacity: 1; }
@media (prefers-reduced-motion: reduce) { .reveal { opacity: 1; transition: none; } }
.jack { position: relative; width: 112px; height: 112px; }
.jack .tube { position: absolute; left: 50%; top: 50%; width: 112px; height: 30px; margin: -15px 0 0 -56px; border-radius: 9999px; background: #f6f6f6; border: 1px solid #bebebe; display: flex; align-items: center; justify-content: space-between; padding: 0 4px; }
.jack .tube:nth-child(1) { transform: rotate(-20deg); }
.jack .tube:nth-child(2) { transform: rotate(40deg); }
.jack .tube:nth-child(3) { transform: rotate(100deg); }
.jack .cap { width: 20px; height: 20px; border-radius: 9999px; background: #f6f6f6; border: 5px solid #e4e4e4; }
*/

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useInView } from "motion/react";
import { Minus, Plus } from "lucide-react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Language": "语言",
  "FAQ": "常见问题",
  "Questions We Hear Most": "大家最常问的",
  "Short answers before you book a bench with us": "预约工位之前，先看看这些简短回答",
  "What does the Cogwright build residency include?": "Cogwright 驻场孵化包括哪些内容？",
  "The residency gives a founding team twelve weeks on our shop floor: a bench, CNC and print time, an electronics lab, and weekly reviews with engineers who have shipped hardware at scale. You leave with a working prototype, a costed bill of materials and a plan for your first pilot.": "驻场孵化让创始团队在我们的车间里待满十二周：专属工位、CNC 和 3D 打印机时、电子实验室，以及每周一次与量产过硬件的工程师一起评审。结业时，你会带走一台能运转的样机、一份算清成本的物料清单，以及第一场试点的落地计划。",
  "How is the scale-up track different?": "规模化计划有什么不同？",
  "Scale-up is for teams that already have a working unit and paying pilots. Over six months we help you move from hand-built batches to contract manufacturing: supplier introductions, design-for-manufacture reviews, certification planning and a follow-on check sized to your first run.": "规模化计划面向已经有可用样机、并且有付费试点客户的团队。六个月里，我们帮你从手工小批量走到代工量产：对接供应商、做可制造性评审、规划认证，并按首批产量追加一笔投资。",
  "Which hardware categories do you back?": "你们投哪些硬件方向？",
  "We focus on robotics, industrial automation, energy hardware and connected tools for the field. If your product has a motor, a sensor or a battery and solves a problem for people who work with their hands, we want to hear about it, even if it sits outside these four areas.": "我们专注机器人、工业自动化、能源硬件和一线作业用的联网工具。只要你的产品带电机、传感器或电池，并且在为动手干活的人解决问题，就算不在这四个方向里，我们也很想听听。",
  "What do you look for in a founding team?": "你们看重创始团队的什么？",
  "We look for teams that pair deep technical skill with a clear customer in mind. At least one founder should be able to build the product, and at least one should have spent time with the people who will buy it. We care more about how fast you learn than about your CV.": "我们想找技术扎实、又清楚客户是谁的团队。至少一位创始人能亲手把产品做出来，至少一位真正和未来的买家打过交道。比起履历，我们更在意你们学得有多快。",
  "At what stage do you write the first check?": "第一笔投资在什么阶段？",
  "Most first checks go in at pre-seed or seed, usually between $150K and $750K, often alongside the residency. We also lead or join seed rounds for teams that arrive with a working prototype, and we keep reserves to follow on when a pilot turns into a real order.": "第一笔投资大多在种子前或种子轮，通常在 15 万到 75 万美元之间，常和驻场孵化一起进行。带着可用样机来的团队，我们也会领投或跟投种子轮；试点一旦变成真实订单，我们留有储备资金继续追加。",
  "Who should apply for the residency or scale-up track?": "哪些团队适合申请驻场孵化或规模化计划？",
  "Apply if you are building a physical product and need space, tools or people who have done it before. Solo founders, university spin-outs and teams leaving larger companies are all welcome. If you are unsure which track fits, apply to the residency and we will route you.": "只要你在做实体产品，需要场地、设备或过来人的经验，就欢迎申请。单人创始人、高校衍生团队、从大公司出来创业的团队都可以。拿不准选哪个计划，就先申请驻场孵化，我们会帮你分配。",
  "How is Cogwright different from a typical venture fund?": "Cogwright 和一般的风投基金有什么不同？",
  "Most funds send a check and a calendar invite. We share a building with our founders: our partners are engineers and operators, the machines are on site, and our supplier network is open to every team. Capital is part of the deal, but the bench is why teams pick us.": "多数基金给完钱，再发个会议邀请就结束了。我们和创始人在同一栋楼里：合伙人都是工程师和运营老手，机器就在现场，供应商网络对每个团队开放。资金只是合作的一部分，团队选我们，是为了这张工作台。",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });

function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    try {
      if (localStorage.getItem("lang") === "zh") setLangState("zh");
    } catch {
      /* storage unavailable */
    }
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {
      /* storage unavailable */
    }
  };
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

function useT(): T {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
}

const faqs = (t: T) => [
  { q: t("What does the Cogwright build residency include?"), a: t("The residency gives a founding team twelve weeks on our shop floor: a bench, CNC and print time, an electronics lab, and weekly reviews with engineers who have shipped hardware at scale. You leave with a working prototype, a costed bill of materials and a plan for your first pilot.") },
  { q: t("How is the scale-up track different?"), a: t("Scale-up is for teams that already have a working unit and paying pilots. Over six months we help you move from hand-built batches to contract manufacturing: supplier introductions, design-for-manufacture reviews, certification planning and a follow-on check sized to your first run.") },
  { q: t("Which hardware categories do you back?"), a: t("We focus on robotics, industrial automation, energy hardware and connected tools for the field. If your product has a motor, a sensor or a battery and solves a problem for people who work with their hands, we want to hear about it, even if it sits outside these four areas.") },
  { q: t("What do you look for in a founding team?"), a: t("We look for teams that pair deep technical skill with a clear customer in mind. At least one founder should be able to build the product, and at least one should have spent time with the people who will buy it. We care more about how fast you learn than about your CV.") },
  { q: t("At what stage do you write the first check?"), a: t("Most first checks go in at pre-seed or seed, usually between $150K and $750K, often alongside the residency. We also lead or join seed rounds for teams that arrive with a working prototype, and we keep reserves to follow on when a pilot turns into a real order.") },
  { q: t("Who should apply for the residency or scale-up track?"), a: t("Apply if you are building a physical product and need space, tools or people who have done it before. Solo founders, university spin-outs and teams leaving larger companies are all welcome. If you are unsure which track fits, apply to the residency and we will route you.") },
  { q: t("How is Cogwright different from a typical venture fund?"), a: t("Most funds send a check and a calendar invite. We share a building with our founders: our partners are engineers and operators, the machines are on site, and our supplier network is open to every team. Capital is part of the deal, but the bench is why teams pick us.") },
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
      className={`-ml-px h-[30px] border border-line px-[10px] text-[12px] leading-none transition-colors duration-300 ${
        lang === l ? "bg-coal text-surface" : "bg-surface text-ink hover:bg-paper"
      }`}
    >
      {text}
    </button>
  );
  return (
    <div role="group" aria-label={t("Language")} className="absolute -top-[42px] right-0 z-30 flex md:right-3 md:top-3">
      {btn("en", "EN")}
      {btn("zh", "中文")}
    </div>
  );
}

function Jack() {
  return (
    <div className="jack scale-[0.7] md:scale-100" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <div key={i} className="tube">
          <span className="cap" />
          <span className="cap" />
        </div>
      ))}
    </div>
  );
}

function Faq() {
  const t = useT();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "0px 0px -8% 0px" });
  const [open, setOpen] = useState<number | null>(null);
  const reveal = (i: number) => ({
    className: `reveal${inView ? " in" : ""}`,
    style: { transitionDelay: `${i * 0.08}s` },
  });
  const r = [reveal(0), reveal(1), reveal(2)];

  return (
    <section ref={sectionRef} className="relative mx-[15px] border-x border-line md:mx-auto md:max-w-[1320px]">
      <LanguageSwitch />

      <div className="grid grid-cols-[2fr_1fr] border-y border-line md:h-[182px] md:grid-cols-[1fr_1fr_2fr]">
        <div style={r[0].style} className={`${r[0].className} flex items-center justify-center border-r border-line bg-surface px-[20px] py-[24px] md:py-[29.6px]`}>
          <h2 className="faq-mark t-display font-display text-[40px] uppercase leading-[0.91] tracking-[-0.06em] md:text-[72px]">{t("FAQ")}</h2>
        </div>
        <div style={r[1].style} className={`${r[1].className} flex justify-end`}>
          <div className="relative flex aspect-square w-full items-center justify-center border-line md:aspect-auto md:h-full md:w-[182px] md:border-l">
            <span className="absolute left-[15px] top-[15px] size-2 border-l-2 border-t-2 border-rule" />
            <span className="absolute right-[15px] top-[15px] size-2 border-r-2 border-t-2 border-rule" />
            <span className="absolute bottom-[15px] right-[15px] size-2 border-b-2 border-r-2 border-ink" />
            <span className="absolute bottom-[15px] left-[15px] size-2 border-b-2 border-l-2 border-ink" />
            <Jack />
          </div>
        </div>
        <div style={r[2].style} className={`${r[2].className} hidden justify-center border-l border-line p-4 pt-[43px] md:flex`}>
          <div className="relative pl-4">
            <span className="absolute left-0 top-[11px] size-2 bg-black" />
            <h3 className="text-[22px] leading-[1.4]">{t("Questions We Hear Most")}</h3>
            <div className="mt-[10px] text-[14px] leading-[1.6] tracking-[-0.01em] text-muted">
              {t("Short answers before you book a bench with us")}
            </div>
          </div>
        </div>
      </div>

      {faqs(t).map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i} className="border-b border-line">
            <h3 className="text-[12px] leading-[1.4] md:text-[18px]">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 px-[14px] py-[14px] text-left md:h-[90px] md:px-[44px] md:py-0"
              >
                <span>{item.q}</span>
                <span className="notch flex size-[28px] shrink-0 items-center justify-center bg-signal text-ink md:size-[50px]">
                  <span className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
                    {isOpen ? (
                      <Minus size={24} strokeWidth={1.5} className="size-4 md:size-6" />
                    ) : (
                      <Plus size={24} strokeWidth={1.5} className="size-4 md:size-6" />
                    )}
                  </span>
                </span>
              </button>
            </h3>
            <div className={`grid transition-[grid-template-rows] duration-500 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
              <div className="overflow-hidden">
                <p className="max-w-[1230px] px-[14px] pb-[20px] text-[12px] leading-[1.85] text-muted md:px-[44px] md:pb-[32px] md:text-[18px] md:leading-[1.4]">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}

export default function App() {
  return (
    <LangProvider>
      <main className="relative min-h-screen bg-paper py-[10vh] font-sans text-ink">
        <Faq />
      </main>
    </LangProvider>
  );
}
