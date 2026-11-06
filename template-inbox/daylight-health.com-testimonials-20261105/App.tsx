/* index.css
@import url("https://fonts.googleapis.com/css2?family=Newsreader:wght@300;400&family=DM+Sans:wght@400&family=Noto+Serif+SC:wght@300;400&family=Noto+Sans+SC:wght@400&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "DM Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Newsreader", "Noto Serif SC", ui-serif, Georgia, serif;
  --color-sun: #fffab4;
  --color-peach: #f6c389;
  --color-glow: #f7c02b;
  --color-pearl: #fffbf0;
  --color-ink: #1b1b1b;
}
html {
  min-height: 100%;
  background-color: #fffab4;
  background-image: linear-gradient(#f6c389 0 50%, #fffab4 50% 100%);
  color: #1b1b1b;
  -webkit-font-smoothing: antialiased;
}
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .serif-head { line-height: 1.3; }
.sun-fade {
  background-color: #f6c389;
  background-image: linear-gradient(#f6c389 22%, #fffab4 83%);
}
.pearl-card {
  background-color: rgba(255, 251, 240, 0.8);
  box-shadow: 0 0 8px 4px rgba(0, 0, 0, 0.05);
}
*/
import { createContext, useContext, useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Notes from people we walk with": "与我们同行的人这样说",
  "“I came in doubting that a weekly call could change much. Within a month I had a coach who remembered every detail, and I started sleeping through the night again.”":
    "“起初我不信每周一次通话能改变什么。不到一个月，教练已经记得我说过的每个细节，我也重新能一觉睡到天亮。”",
  "“I had tried counseling twice before and never felt heard. My Sunmere coach asked better questions than anyone had, and nudged me to take the small, hard steps I kept avoiding. I finally feel like myself at work and at home.”":
    "“之前我试过两次心理咨询，总觉得没人真正听懂我。Sunmere 的教练比谁都会提问，推着我迈出那些一直在躲的小而难的步子。现在无论在公司还是在家，我终于又像自己了。”",
  "“Six weeks in, the dread I used to wake up with is mostly gone. Having someone steady confirm that what I felt was real, and that it could change, made all the difference.”":
    "“六周过去，每天醒来时的那种恐慌几乎没了。有个稳当的人告诉我：我的感受是真实的，而且会好起来——这句话改变了一切。”",
  "“Sunmere gave me room to slow down and look at my life from a new angle. My coach helped me sort through the noise, kept me honest about my habits, and walked me through my options with my doctor.”":
    "“Sunmere 让我有空间慢下来，换个角度看自己的生活。教练帮我理清杂音，督促我对自己的习惯诚实，还陪我和医生一起把治疗选择过了一遍。”",
  "Maya, 31": "Maya，31 岁",
  "Sam, 33": "Sam，33 岁",
  "Clara, 27": "Clara，27 岁",
  "Mei, 45": "Mei，45 岁",
  Portland: "波特兰",
  Denver: "丹佛",
  Austin: "奥斯汀",
  Seattle: "西雅图",
  "Read more client stories": "阅读更多客户故事",
  Language: "语言",
  "Sunmere · Staggered Testimonials": "Sunmere · 错落气泡用户评价",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });

function useT(): T {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
}

const EASE = [0.215, 0.61, 0.355, 1] as const;

// Desktop offsets: cards 2 and 4 drop 164px and overlap their left neighbour.
const cards = (t: T) => [
  {
    quote: t("“I came in doubting that a weekly call could change much. Within a month I had a coach who remembered every detail, and I started sleeping through the night again.”"),
    name: t("Maya, 31"),
    city: t("Portland"),
    avatar: "https://picsum.photos/id/64/120/120",
    offset: "",
    y: 48,
  },
  {
    quote: t("“I had tried counseling twice before and never felt heard. My Sunmere coach asked better questions than anyone had, and nudged me to take the small, hard steps I kept avoiding. I finally feel like myself at work and at home.”"),
    name: t("Sam, 33"),
    city: t("Denver"),
    avatar: "https://picsum.photos/id/1005/120/120",
    offset: "lg:-ml-[1.52%] lg:mt-[164px]",
    y: 148,
  },
  {
    quote: t("“Six weeks in, the dread I used to wake up with is mostly gone. Having someone steady confirm that what I felt was real, and that it could change, made all the difference.”"),
    name: t("Clara, 27"),
    city: t("Austin"),
    avatar: "https://picsum.photos/id/1027/120/120",
    offset: "lg:ml-[1.74%]",
    y: 48,
  },
  {
    quote: t("“Sunmere gave me room to slow down and look at my life from a new angle. My coach helped me sort through the noise, kept me honest about my habits, and walked me through my options with my doctor.”"),
    name: t("Mei, 45"),
    city: t("Seattle"),
    avatar: "https://picsum.photos/id/832/120/120",
    offset: "lg:-ml-[1.52%] lg:mt-[164px]",
    y: 148,
  },
];

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div
      role="group"
      aria-label={t("Language")}
      className="absolute right-[15px] top-3 flex items-center gap-0.5 rounded-full bg-pearl/60 p-1 text-[11px] uppercase tracking-[2px] md:right-[2vw] md:top-5"
    >
      {(["en", "zh"] as const).map((l) => (
        <button
          key={l}
          type="button"
          data-lang={l}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`h-7 rounded-full px-3 transition-colors duration-300 ${lang === l ? "bg-pearl text-ink" : "text-ink/70 hover:text-ink"}`}
        >
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

function Testimonials() {
  const t = useT();
  const reduce = useReducedMotion();
  const reveal = (y: number, delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-80px" },
          transition: { duration: 0.8, ease: EASE, delay },
        };

  return (
    <section className="sun-fade relative pb-[61px] pt-[30px] md:pb-24 md:pt-16">
      <div className="mx-auto w-[calc(100%-30px)] max-w-[1600px] md:w-[96%]">
        <motion.div {...reveal(48)} className="pb-[30px] pt-[19px] text-center md:pb-8 md:pt-6">
          <h2 className="serif-head mx-auto max-w-[800px] font-serif text-[34px] font-light leading-[1.1] md:text-[56px]">
            {t("Notes from people we walk with")}
          </h2>
        </motion.div>

        <div className="mx-auto flex max-w-[640px] flex-col gap-6 lg:max-w-none lg:flex-row lg:items-start lg:justify-center lg:gap-0 lg:py-8">
          {cards(t).map((c, i) => (
            <motion.figure
              key={c.avatar}
              {...reveal(c.y, i * 0.1)}
              className={`pearl-card flex flex-col rounded-[16px] p-6 lg:w-[25.05%] lg:shrink-0 ${c.offset}`}
            >
              <p className="font-serif text-[19px] font-light leading-[1.44] md:text-[20px]">{c.quote}</p>
              <figcaption className="mt-6 flex items-center gap-2">
                <span className="block size-12 shrink-0 overflow-hidden rounded-[100px]">
                  <img className="size-12 rounded-[100px] border border-black/10 object-cover" src={c.avatar} width={48} height={48} alt="" />
                </span>
                <div>
                  <span className="block font-serif text-base font-light leading-[1.4]">{c.name}</span>
                  <span className="block text-[14.4px] leading-[1.4] opacity-70">{c.city}</span>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <motion.div {...reveal(48)} className="mt-[61px] flex justify-center md:mt-[65px]">
          <a
            href="#"
            className="cta-button inline-flex h-[50px] w-[295px] items-center justify-center rounded-full border border-transparent bg-pearl px-6 text-[12px] uppercase tracking-[2px] text-ink shadow-[0_0_8px_4px_rgba(0,0,0,0.05)] transition-[background-color,color,border-color] duration-300 ease-[cubic-bezier(0.215,0.61,0.355,1)] hover:border-glow hover:bg-white md:h-[51px] md:w-[270px]"
          >
            {t("Read more client stories")}
          </a>
        </motion.div>
      </div>

      <LanguageSwitch />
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
    document.title = lang === "zh" ? ZH["Sunmere · Staggered Testimonials"] : "Sunmere · Staggered Testimonials";
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  };

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <main className="py-[10vh] font-sans text-ink">
        <Testimonials />
      </main>
    </LangContext.Provider>
  );
}
