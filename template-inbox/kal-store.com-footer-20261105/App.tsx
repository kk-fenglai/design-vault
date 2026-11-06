/* index.css
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;900&family=Noto+Sans+SC:wght@400;500;900&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-page: #faf9f7;
  --color-panel: #242424;
  --color-ink: #faf9f7;
  --color-link: #d3d3d3;
  --color-soft: #b4b5b5;
  --color-label: #8d9090;
  --color-edge: #727272;
  --color-rule: #3d3d3d;
  --color-legal: #585a5a;
}
html { background: #faf9f7; color: #242424; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html { -webkit-text-size-adjust: 100%; text-size-adjust: 100%; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }

.wordmark-box { position: relative; height: 15.4vw; overflow: hidden; }
.wordmark-text {
  position: absolute; left: -0.045em; top: -0.06em;
  font-size: 20.6vw; line-height: 1; font-weight: 900;
  letter-spacing: -0.07em; color: #faf9f7; white-space: nowrap;
}
.wordmark-badge { position: absolute; right: 0.6vw; top: 0; width: 10.4vw; height: 10.4vw; }
*/

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { ArrowRight, Banknote, ChevronDown, Facebook, Instagram, Linkedin, MapPin, Minus, Plus, Youtube } from "lucide-react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Language": "语言",
  "Shop": "选购",
  "Wall planners": "挂墙计划表",
  "Refill packs": "替换内页",
  "Sketchbooks": "速写本",
  "Gift sets": "礼盒套装",
  "Our story": "品牌故事",
  "Journal": "随笔",
  "Partnerships": "品牌合作",
  "Help": "帮助",
  "Get in touch": "联系我们",
  "Delivery": "配送",
  "Returns": "退换货",
  "Follow us": "关注我们",
  "Newsletter": "订阅通讯",
  "Take 10% off your first order": "首单立减 10%",
  "One short letter a month. Nothing else, promise.": "每月只发一封短信，绝不打扰。",
  "Email": "邮箱",
  "Your email address": "你的邮箱地址",
  "Subscribe": "订阅",
  "I have read and accept the": "我已阅读并同意",
  "terms of sale": "销售条款",
  "and": "和",
  "privacy notice": "隐私声明",
  ".": "。",
  "Payment options": "支付方式",
  "Payment method": "支付方式图标",
  "Printed on": "内页采用",
  "replanted paper": "再植林纸张",
  "Designed by": "设计：",
  "Built by": "开发：",
  "Terms of sale": "销售条款",
  "Privacy notice": "隐私声明",
  "United Kingdom": "英国",
  "Weekfold · Cropped Wordmark Footer": "Weekfold · 截断字标页脚"
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
};

const LINK_COLUMNS = [
  { title: "Shop", links: ["Wall planners", "Refill packs", "Sketchbooks", "Gift sets"] },
  { title: "Weekfold", links: ["Our story", "Journal", "Partnerships"] },
  { title: "Help", links: ["Get in touch", "Delivery", "Returns"] },
];
const FOLLOW_LINKS = ["Facebook", "LinkedIn", "Instagram", "YouTube"];
const SOCIAL = [
  { label: "Facebook", Icon: Facebook },
  { label: "LinkedIn", Icon: Linkedin },
  { label: "Instagram", Icon: Instagram },
  { label: "YouTube", Icon: Youtube },
];

// 13 grey payment tiles (self-drawn marks, no real card brand logos)
const TILES: { fill: string; mark: ReactNode }[] = [
  { fill: "#5f5f5f", mark: (<><rect x="9" y="8" width="20" height="3" rx="1.5" fill="#d3d3d3" /><rect x="9" y="13" width="12" height="3" rx="1.5" fill="#d3d3d3" /></>) },
  { fill: "#faf9f7", mark: <circle cx="19" cy="12" r="6" fill="#242424" /> },
  { fill: "#faf9f7", mark: <rect x="8" y="10" width="22" height="4" rx="2" fill="#8d9090" /> },
  { fill: "#3a3a3a", mark: <path d="M12 8h6l-3 8h-6z M20 8h6l-3 8h-6z" fill="#d3d3d3" /> },
  { fill: "#faf9f7", mark: (<><circle cx="15" cy="12" r="4" fill="none" stroke="#727272" strokeWidth="2" /><rect x="21" y="10" width="8" height="4" rx="2" fill="#727272" /></>) },
  { fill: "#b4b5b5", mark: <rect x="9" y="9" width="20" height="6" rx="3" fill="#242424" /> },
  { fill: "#faf9f7", mark: (<><circle cx="16" cy="12" r="5" fill="#585a5a" /><circle cx="22" cy="12" r="5" fill="#b4b5b5" /></>) },
  { fill: "#2e2e2e", mark: (<><circle cx="16" cy="12" r="5" fill="#585a5a" /><circle cx="22" cy="12" r="5" fill="#d3d3d3" /></>) },
  { fill: "#faf9f7", mark: <rect x="12" y="6" width="14" height="12" rx="2" fill="none" stroke="#585a5a" strokeWidth="1.5" /> },
  { fill: "#faf9f7", mark: <path d="M15 6h6a4 4 0 0 1 0 8h-3l-1 4h-3z" fill="#585a5a" /> },
  { fill: "#5f5f5f", mark: <path d="M19 6l6 6-6 6-6-6z" fill="#faf9f7" /> },
  { fill: "#5f5f5f", mark: <rect x="9" y="10" width="20" height="4" rx="2" fill="#faf9f7" /> },
  { fill: "#727272", mark: (<><rect x="8" y="8" width="9" height="8" rx="1" fill="#d3d3d3" /><rect x="20" y="8" width="10" height="8" rx="1" fill="#b4b5b5" /></>) },
];

const labelClass = "text-[12px] font-medium uppercase leading-[15.6px] tracking-[1.2px]";

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  const btn = (active: boolean) =>
    `h-[24px] rounded-[6px] px-[10px] text-[12px] font-medium tracking-[1.2px] transition-colors duration-200 ${active ? "bg-ink text-panel" : "text-soft hover:text-ink"}`;
  return (
    <div role="group" aria-label={t("Language")} className="absolute right-[20px] top-[22px] z-10 flex rounded-[8px] border border-edge p-[3px] lg:right-[30px] lg:top-[30px]">
      <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")} className={btn(lang === "en")}>EN</button>
      <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")} className={btn(lang === "zh")}>中文</button>
    </div>
  );
}

function LinkColumn({ title, links }: { title: string; links: string[] }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  return (
    <div className="border-t border-rule lg:border-0">
      <h2 className={`hidden text-label lg:block ${labelClass}`}>{t(title)}</h2>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex h-[65px] w-full items-center justify-between text-[12px] font-medium uppercase tracking-[1.2px] text-label lg:hidden"
      >
        <span>{t(title)}</span>
        {open ? <Minus size={22} strokeWidth={1.25} className="text-ink" /> : <Plus size={22} strokeWidth={1.25} className="text-ink" />}
      </button>
      <ul className={`${open ? "block pb-[24px]" : "hidden"} space-y-[13.5px] lg:mt-[24px] lg:block lg:pb-0`}>
        {links.map((l) => (
          <li key={l}><a href="#" className="text-[14px] leading-[18px] text-link">{t(l)}</a></li>
        ))}
      </ul>
    </div>
  );
}

function Newsletter() {
  const t = useT();
  return (
    <div className="order-first pb-[30px] lg:order-none lg:col-span-2 lg:pb-0">
      <h2 className={`text-label ${labelClass}`}>{t("Newsletter")}</h2>
      <h3 className="mt-[18px] text-[25px] font-normal leading-[31.25px] tracking-[-0.5px] text-ink">{t("Take 10% off your first order")}</h3>
      <p className="mt-[8px] text-soft">{t("One short letter a month. Nothing else, promise.")}</p>
      <label htmlFor="nl-email" className="mt-[23px] block text-soft">{t("Email")}</label>
      <div className="relative mt-[6px]">
        <input
          id="nl-email"
          type="email"
          placeholder={t("Your email address")}
          className="h-[46px] w-full rounded-[8px] border border-edge bg-transparent pl-[20px] pr-[52px] text-[14px] text-ink placeholder:text-label focus:border-soft focus:outline-none"
        />
        <button type="button" aria-label={t("Subscribe")} className="absolute right-[14px] top-1/2 -translate-y-1/2 p-[4px] text-ink">
          <ArrowRight size={16} strokeWidth={1.5} />
        </button>
      </div>
      <label className="mt-[12px] flex items-start gap-[6px] text-soft">
        <input type="checkbox" className="mt-[4px] size-[12px] shrink-0 appearance-none rounded-[1px] border border-soft checked:bg-soft" />
        <span>
          {t("I have read and accept the")} <a href="#" className="underline underline-offset-2">{t("terms of sale")}</a> {t("and")}{" "}
          <a href="#" className="underline underline-offset-2">{t("privacy notice")}</a>{t(".")}
        </span>
      </label>
    </div>
  );
}

function Payments() {
  const t = useT();
  return (
    <div className="max-w-[950px] border-t border-rule py-[28px] lg:col-span-4 lg:border-0 lg:py-0">
      <h4 className={`text-link ${labelClass}`}>{t("Payment options")}</h4>
      <div className="mt-[16px] flex flex-wrap gap-[10px]">
        {TILES.map((tile, i) => (
          <svg key={i} role="img" aria-label={t("Payment method")} viewBox="0 0 38 24" className="h-[24px] w-[38px]">
            <rect width="38" height="24" rx="3" fill={tile.fill} />
            {tile.mark}
          </svg>
        ))}
      </div>
    </div>
  );
}

function InfoBlock() {
  const t = useT();
  return (
    <div className="border-t border-rule py-[28px] lg:col-span-2 lg:border-0 lg:pb-0 lg:pt-[16px]">
      <div className="flex items-center gap-[8px]">
        <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
          <circle cx="20" cy="20" r="19" fill="#b4b5b5" />
          <path d="M20 30c-6-3-8-8-6-14 4 1 7 4 6 9 1-6 4-10 9-11 1 7-2 13-9 16z" fill="#242424" />
        </svg>
        <div className="text-[11px] font-black uppercase leading-[12px] tracking-[0.4px] text-soft">
          <span className="block">{t("Printed on")}</span>
          <span className="block">{t("replanted paper")}</span>
        </div>
      </div>
      <p className="mt-[30px] text-[12px] leading-[15.6px] text-label">
        {t("Designed by")} <a href="#" className="underline underline-offset-2">AM &amp; JR</a>
        <span className="mx-[8px]">·</span>
        {t("Built by")} <a href="#" className="underline underline-offset-2">Studio Nine</a>
      </p>
    </div>
  );
}

function Wordmark() {
  return (
    <div aria-hidden className="wordmark-box -mx-[20px] mt-[26px] lg:-mx-[30px] lg:mt-[26px]">
      <span className="wordmark-text">Weekfold</span>
      <svg className="wordmark-badge" viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="45" stroke="#faf9f7" strokeWidth="7" />
        <path d="M38 72V28h15a12 12 0 0 1 0 24H38m15 0 13 20" stroke="#faf9f7" strokeWidth="7" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

function BottomBar() {
  const t = useT();
  return (
    <div className="flex flex-col bg-white px-[20px] text-[14px] text-legal lg:h-[51px] lg:flex-row lg:items-center lg:justify-between lg:px-[30px]">
      <div className="flex flex-col gap-[16px] py-[20px] lg:flex-row lg:gap-[24px] lg:py-0">
        <a href="#">{t("Terms of sale")}</a>
        <a href="#">{t("Privacy notice")}</a>
      </div>
      <div className="flex gap-[28px] border-t border-[#f0f0f0] py-[20px] lg:border-0 lg:py-0">
        <button type="button" className="flex items-center gap-[8px]">
          <MapPin size={16} strokeWidth={1.25} /> <span>{t("United Kingdom")}</span> <ChevronDown size={12} />
        </button>
        <button type="button" className="flex items-center gap-[8px]">
          <Banknote size={16} strokeWidth={1.25} /> <span>GBP £</span> <ChevronDown size={12} />
        </button>
      </div>
    </div>
  );
}

function Footer() {
  const t = useT();
  return (
    <footer className="relative overflow-hidden rounded-t-[16px] bg-panel">
      <LanguageSwitch />
      <section className="rounded-t-[16px] bg-panel px-[20px] pt-[30px] text-[14px] leading-[19.6px] text-link lg:px-[30px] lg:pt-[40px]">
        <div className="flex flex-col lg:grid lg:grid-cols-6 lg:gap-x-[30px] lg:gap-y-[44px]">
          {LINK_COLUMNS.map((c) => (
            <LinkColumn key={c.title} title={c.title} links={c.links} />
          ))}
          <div className="hidden lg:block">
            <h2 className={`text-label ${labelClass}`}>{t("Follow us")}</h2>
            <ul className="mt-[24px] space-y-[13.5px]">
              {FOLLOW_LINKS.map((l) => (
                <li key={l}><a href="#" className="text-[14px] leading-[18px] text-link">{l}</a></li>
              ))}
            </ul>
          </div>
          <div className="flex gap-[36px] border-t border-rule py-[28px] text-ink lg:hidden">
            {SOCIAL.map(({ label, Icon }) => (
              <a key={label} href="#" aria-label={label}><Icon size={20} strokeWidth={1.5} /></a>
            ))}
          </div>
          <Newsletter />
          <Payments />
          <InfoBlock />
        </div>
        <Wordmark />
      </section>
      <BottomBar />
    </footer>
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
  }, [lang]);
  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <div className="min-h-screen bg-page font-sans">
        <div data-s2t-ignore className="h-[10vh]" />
        <Footer />
      </div>
    </LangContext.Provider>
  );
}
