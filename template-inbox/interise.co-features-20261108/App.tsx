import { createContext, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";

// Fonts (index.css): https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500&family=Noto+Sans+SC:wght@400;500&display=swap
// index.css also holds the .lang-switch rules and the zh-CN overrides from the prompt.

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Language": "语言",
  "Services": "服务内容",
  "Brand": "品牌",
  "Engineering": "开发",
  "Growth & Content": "增长与内容",
  "How we help": "我们怎么做",
  "What's included": "服务包含",
  "Our brand team turns a loose set of ideas into an identity people remember. We start with research and workshops, then shape the name, the voice, the logo and the visual system, and test every piece in real layouts before anything goes to print or to screen.": "品牌团队把一堆零散的想法，梳理成让人记得住的品牌形象。我们从调研和工作坊开始，接着打磨名称、语气、标志和视觉系统，每一处都先放进真实版面里检验，再交付印刷或上线。",
  "Each identity ships with plain-spoken guidelines and ready-to-use files, so your own team can keep the brand consistent long after our part is done.": "每套品牌都附带一份讲得明白的规范和可直接使用的文件。我们的工作结束后，你的团队也能让品牌始终保持一致。",
  "Naming & Brand Voice": "命名与品牌语气",
  "Logo & Identity Systems": "标志与识别系统",
  "Packaging": "包装设计",
  "Art Direction": "艺术指导",
  "Brand Guidelines": "品牌规范",
  "Our engineers build fast, accessible websites and web apps on top of a design system your team can extend. We write readable front-end code, connect it to the CMS you prefer and hold to a performance budget from the first commit to launch day.": "工程团队在一套可扩展的设计系统上，搭建加载快、无障碍的网站和网页应用。我们写易读的前端代码，接入你习惯的 CMS，从第一次提交到上线当天都守住性能预算。",
  "After launch we stay on to monitor, fix and improve, so the site keeps getting quicker instead of slowly wearing out.": "上线之后我们继续值守，监控、修复、优化，让网站越用越快，而不是慢慢老化。",
  "Front-end Builds": "前端开发",
  "Headless CMS Setup": "无头 CMS 搭建",
  "Design Systems": "设计系统",
  "Motion & Interaction": "动效与交互",
  "Performance Audits": "性能审查",
  "We help you find the people your product is for and give them a reason to stay. That means positioning work, a content plan built around real customer questions, and campaigns measured against numbers you already track.": "我们帮你找到产品真正的用户，并给他们留下来的理由：做好定位，围绕客户真实提出的问题规划内容，再用你已经在看的数据衡量每一次推广。",
  "Every quarter we review what worked, drop what didn't and plan the next round together with your team.": "每个季度，我们和你的团队一起复盘：保留有效的，砍掉无效的，再规划下一轮。",
  "Market Research": "市场调研",
  "Positioning": "品牌定位",
  "Content Strategy": "内容策略",
  "Campaign Planning": "推广规划",
  "Copywriting": "文案撰写",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
};

const rows = (t: T) => [
  {
    num: "01",
    title: t("Brand"),
    paragraphs: [
      t("Our brand team turns a loose set of ideas into an identity people remember. We start with research and workshops, then shape the name, the voice, the logo and the visual system, and test every piece in real layouts before anything goes to print or to screen."),
      t("Each identity ships with plain-spoken guidelines and ready-to-use files, so your own team can keep the brand consistent long after our part is done."),
    ],
    items: [t("Naming & Brand Voice"), t("Logo & Identity Systems"), t("Packaging"), t("Art Direction"), t("Brand Guidelines")],
  },
  {
    num: "02",
    title: t("Engineering"),
    paragraphs: [
      t("Our engineers build fast, accessible websites and web apps on top of a design system your team can extend. We write readable front-end code, connect it to the CMS you prefer and hold to a performance budget from the first commit to launch day."),
      t("After launch we stay on to monitor, fix and improve, so the site keeps getting quicker instead of slowly wearing out."),
    ],
    items: [t("Front-end Builds"), t("Headless CMS Setup"), t("Design Systems"), t("Motion & Interaction"), t("Performance Audits")],
  },
  {
    num: "03",
    title: t("Growth & Content"),
    paragraphs: [
      t("We help you find the people your product is for and give them a reason to stay. That means positioning work, a content plan built around real customer questions, and campaigns measured against numbers you already track."),
      t("Every quarter we review what worked, drop what didn't and plan the next round together with your team."),
    ],
    items: [t("Market Research"), t("Positioning"), t("Content Strategy"), t("Campaign Planning"), t("Copywriting")],
  },
];

const EASE_PANEL = [0.22, 1, 0.36, 1] as const;
const EASE_REVEAL = [0.65, 0, 0.35, 1] as const;
const label = "text-[14.4px] leading-[1.3] text-black lg:text-[16px]";

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div className="lang-switch" role="group" aria-label={t("Language")}>
      <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
      <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>中文</button>
    </div>
  );
}

function ServicesAccordion() {
  const t = useT();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<number | null>(0);
  const panelTransition = reduce ? { duration: 0 } : { duration: 0.5, ease: EASE_PANEL };

  return (
    <section className="relative mx-auto flex max-w-[1408px] flex-col gap-4">
      <LanguageSwitch />
      <h2 className="t-display text-[70.2px] leading-[0.9] font-medium text-black lg:text-[172.8px]">{t("Services")}</h2>
      <div>
        {rows(t).map((row, i) => {
          const isOpen = open === i;
          return (
            <motion.div
              key={row.num}
              className="border-t border-black/10"
              initial={reduce ? false : { opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: EASE_REVEAL }}
            >
              <h3>
                <button
                  type="button"
                  id={`acc-btn-${i}`}
                  aria-controls={`acc-panel-${i}`}
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="grid w-full cursor-pointer grid-cols-4 items-center gap-4 py-4 text-left lg:grid-cols-12 lg:py-6"
                >
                  <span className="hidden text-[48px] leading-[1.1] font-medium text-black lg:col-span-3 lg:block">{row.num}</span>
                  <span className="col-span-3 text-[24px] leading-[1.2] font-medium text-black lg:col-span-7 lg:text-[48px] lg:leading-[1.1]">{row.title}</span>
                  <span className="col-span-1 flex justify-end text-black lg:col-span-2">
                    <motion.span className="flex" animate={{ rotate: isOpen ? 45 : 0 }} transition={panelTransition}>
                      <Plus strokeWidth={1} className="-m-2.5 size-12 lg:-m-[11px] lg:size-[54px]" aria-hidden="true" />
                    </motion.span>
                  </span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="panel"
                    id={`acc-panel-${i}`}
                    role="region"
                    aria-labelledby={`acc-btn-${i}`}
                    className="overflow-hidden"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={panelTransition}
                  >
                    <div className="grid grid-cols-4 gap-x-4 gap-y-12 pt-8 pb-16 lg:grid-cols-12 lg:pt-16 lg:pb-32">
                      <div className="col-span-4 flex flex-col gap-2 lg:col-span-4 lg:col-start-4">
                        <div className={label}>{t("How we help")}</div>
                        <div className="h-px bg-black/10" />
                        <div className="flex flex-col gap-[1.3em] text-[14.4px] leading-[1.3] text-black lg:text-[16px]">
                          {row.paragraphs.map((p) => <p key={p}>{p}</p>)}
                        </div>
                      </div>
                      <div className="col-span-4 flex flex-col gap-2 lg:col-span-3 lg:col-start-10">
                        <div className={label}>{t("What's included")}</div>
                        <ul className="flex flex-col">
                          {row.items.map((item) => (
                            <li key={item}>
                              <a
                                href="#"
                                onClick={(e) => e.preventDefault()}
                                className="flex items-center justify-between border-t border-black/10 py-2 text-[14.4px] leading-[1.3] text-black lg:text-[16px]"
                              >
                                <span>{item}</span>
                                <span className="size-1.5 shrink-0 rounded-[20px] bg-black" aria-hidden="true" />
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

export default function App() {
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

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <main className="min-h-screen bg-white px-3 py-[10vh] font-sans text-black lg:px-4">
        <ServicesAccordion />
      </main>
    </LangContext.Provider>
  );
}
