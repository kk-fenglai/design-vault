/* index.css
@import url("https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400&family=DM+Mono:wght@500&family=Noto+Serif+SC:wght@400&family=Noto+Sans+SC:wght@500&display=swap");
@import "tailwindcss";
@theme inline {
  --font-display: "Fraunces", "Noto Serif SC", ui-serif, Georgia, serif;
  --font-mono: "DM Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-cloud: #f9f5ee;
  --color-earth: #3a6443;
  --color-sand: #f4ebde;
  --color-vine: #29a45a;
}
html {
  background-color: #f9f5ee;
  color: #3a6443;
  font-family: var(--font-display);
  -webkit-font-smoothing: antialiased;
}
html, body { overflow-x: clip; margin: 0; }
.font-display { font-variation-settings: "WONK" 0; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .bc-title { line-height: 1.3; word-break: keep-all; }
html[lang="zh-CN"] .bc-q { line-height: 1.3; }
html[lang="zh-CN"] p { text-wrap: pretty; }

.bc-toggle { position: relative; flex: none; width: 36px; height: 36px; box-sizing: border-box; border: 1px solid currentColor; border-radius: 100%; transition: transform 0.3s ease-in-out; }
.bc-toggle::before, .bc-toggle::after { content: ""; position: absolute; left: 50%; top: 50%; width: 16px; height: 1px; margin: -0.5px 0 0 -8px; background: currentColor; }
.bc-toggle::after { transform: rotate(90deg); }
.bc-item.is-open .bc-toggle { transform: rotate(45deg); }
.bc-a { display: grid; grid-template-rows: 0fr; visibility: hidden; transition: grid-template-rows 0.3s ease-in-out, visibility 0.3s; }
.bc-item.is-open .bc-a { grid-template-rows: 1fr; visibility: visible; }
.bc-a > div { overflow: hidden; min-height: 0; }
.bc-photo img { opacity: 0; transition: opacity 0.3s ease-in-out; }
.bc-photo img.is-loaded { opacity: 1; }
.bc-lang[aria-pressed="true"] { background: #3a6443; color: #f9f5ee; }
@media (prefers-reduced-motion: reduce) { .bc-toggle, .bc-a, .bc-photo img { transition: none; } }
*/
import { createContext, useContext, useEffect, useState } from "react";
import { motion } from "motion/react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "How we choose": "我们怎么选",
  "Grown slowly. Poured with care.": "慢慢地种，用心地斟。",
  "Nothing added": "什么都不加",
  "Most bottles on the shelf carry added sulfites, sugar and lab-grown yeast. Ours ferment on wild yeast from the vineyard, with a whisper of sulfur at most, so what you taste is the fruit and the year.": "货架上的大多数酒都添加了亚硫酸盐、糖和人工培养的酵母。我们的酒只靠葡萄园里的野生酵母发酵，最多加一点点硫，你喝到的就是果实和那一年的风土。",
  "Family-run growers": "家族小酒农",
  "We buy only from small estates where the people who prune the vines also pick the grapes. Most make fewer than ten thousand bottles a year, and we visit each one before it joins a box.": "我们只向小酒庄采购：修剪葡萄藤的人，也是采摘葡萄的人。大多数酒庄一年产量不到一万瓶，每一家我们都亲自拜访过，才放进订阅盒。",
  "Certified organic fruit": "有机认证葡萄",
  "Every grape we pour is farmed without synthetic sprays or fertilisers. Cover crops, sheep and compost keep the soil alive, and each grower holds an organic or biodynamic certificate.": "我们倒出的每一颗葡萄都不用化学农药和化肥。覆盖作物、羊群和堆肥让土壤保持活力，每位酒农都持有有机或生物动力认证。",
  "Bottled unfiltered": "不过滤装瓶",
  "Big wineries fine, filter and flash-heat their wine until it tastes the same every year. Our growers skip all of that, so a little haze in the glass is a sign of a wine left alone.": "大酒厂会澄清、过滤、瞬间加热，让酒年年一个味道。我们的酒农把这些步骤都省了，杯中带一点浑浊，正说明这瓶酒没被打扰。",
  "Our process": "了解酿造方式",
  "A pair of hands holding a bunch of dark grapes": "一双手捧着一串深色葡萄",
  "Language": "语言",
  "Bramblecup — FAQ": "Bramblecup — 常见问题",
};

const PHOTO = "https://images.unsplash.com/photo-1423483641154-5411ec9c0ddf?w=1114&h=1404&fit=crop&q=75&auto=format"; // photo by Maja Petric on Unsplash

const faqs = (t: T) => [
  { q: t("Nothing added"), a: t("Most bottles on the shelf carry added sulfites, sugar and lab-grown yeast. Ours ferment on wild yeast from the vineyard, with a whisper of sulfur at most, so what you taste is the fruit and the year.") },
  { q: t("Family-run growers"), a: t("We buy only from small estates where the people who prune the vines also pick the grapes. Most make fewer than ten thousand bottles a year, and we visit each one before it joins a box.") },
  { q: t("Certified organic fruit"), a: t("Every grape we pour is farmed without synthetic sprays or fertilisers. Cover crops, sheep and compost keep the soil alive, and each grower holds an organic or biodynamic certificate.") },
  { q: t("Bottled unfiltered"), a: t("Big wineries fine, filter and flash-heat their wine until it tastes the same every year. Our growers skip all of that, so a little haze in the glass is a sign of a wine left alone.") },
];

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
};

function LangSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div role="group" aria-label={t("Language")} data-s2t-ignore className="absolute right-0 top-0 z-10 flex items-center gap-0.5 rounded-[20px] border border-earth bg-cloud p-0.5 lg:right-4 lg:top-4">
      {(["en", "zh"] as const).map((l) => (
        <button
          key={l}
          type="button"
          data-lang={l}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className="bc-lang rounded-[20px] px-2.5 py-1 font-mono text-[11px] font-medium uppercase leading-none tracking-[0.06em] text-earth transition-colors duration-200"
        >
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

function FaqItem({ id, q, a }: { id: string; q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`bc-item border-b border-earth py-6${open ? " is-open" : ""}`}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="bc-q flex w-full items-center justify-between gap-4 text-left font-display text-[32px] font-normal leading-[0.9] tracking-[-0.02em]"
      >
        <span>{q}</span>
        <span className="bc-toggle" aria-hidden="true" />
      </button>
      <div id={id} className="bc-a">
        <div>
          <p className="pr-9 pt-4 text-[16px] leading-[1.14] tracking-[-0.02em] lg:text-[24px]">{a}</p>
        </div>
      </div>
    </div>
  );
}

function Faq() {
  const t = useT();
  const [loaded, setLoaded] = useState(false);
  return (
    <section className="relative mx-[0.87rem] md:mx-6 min-[1920px]:mx-auto min-[1920px]:max-w-[1872px]">
      <div className="flex flex-col lg:flex-row lg:items-stretch">
        <div className="flex flex-col justify-center lg:w-3/5 lg:px-[116px] lg:py-[45px]">
          <h2 className="font-mono text-[0.87rem] font-medium uppercase leading-none tracking-[0.02em]">{t("How we choose")}</h2>
          <p className="bc-title mt-4 font-display text-[44px] font-normal leading-[0.89] tracking-[-0.02em] lg:text-[64px]">{t("Grown slowly. Poured with care.")}</p>
          <div className="mt-6">
            {faqs(t).map((f, i) => (
              <FaqItem key={i} id={`bc-a${i + 1}`} q={f.q} a={f.a} />
            ))}
          </div>
          <a
            href="#"
            className="mt-6 inline-flex h-[70px] min-w-[160px] items-center justify-center self-start rounded-[100%] border border-earth bg-cloud px-4 font-mono text-[0.87rem] font-medium uppercase leading-none tracking-[0.02em] text-earth transition-colors duration-300 ease-in-out hover:border-vine hover:bg-vine hover:text-cloud lg:h-20 lg:min-w-[192px] lg:px-5"
          >
            {t("Our process")}
          </a>
        </div>
        <div className="hidden lg:block lg:w-2/5">
          <figure className="bc-photo relative m-0 aspect-[557/702] overflow-hidden rounded-[20px] bg-sand">
            <motion.img
              src={PHOTO}
              alt={t("A pair of hands holding a bunch of dark grapes")}
              ref={(el) => { if (el?.complete && el.naturalWidth) setLoaded(true); }}
              onLoad={() => setLoaded(true)}
              initial={{ opacity: 0 }}
              animate={{ opacity: loaded ? 1 : 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </figure>
        </div>
      </div>
      <LangSwitch />
    </section>
  );
}

export default function App() {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      return localStorage.getItem("lang") === "zh" ? "zh" : "en";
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
    document.title = lang === "zh" ? ZH["Bramblecup — FAQ"] : "Bramblecup — FAQ";
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <main className="relative isolate min-h-screen py-[10vh] font-display text-earth">
        <div aria-hidden="true" data-s2t-ignore className="absolute inset-0 -z-10 bg-cloud" />
        <Faq />
      </main>
    </LangContext.Provider>
  );
}
