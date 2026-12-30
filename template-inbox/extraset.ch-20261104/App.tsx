/* index.css
@import url("https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,62..125,100..900;1,62..125,700&family=Courier+Prime:ital,wght@0,700;1,700&family=Fraunces:ital,wght@0,400;0,600;0,700;1,600;1,900&family=Inter+Tight:ital,wght@0,400;0,500;0,600;1,500&family=Noto+Sans+SC:wght@400;500&family=Nunito:wght@400;700&family=Outfit:wght@700&family=Space+Grotesk:wght@500;700&family=Space+Mono&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter Tight", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-background: #f9eadc;
  --color-red: #ff0600;
  --color-line: rgba(0, 0, 0, 0.3);
  --color-muted: #7a7068;
}
html { background: #f9eadc; color: #000000; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }

.ff-type  { font-family: "Courier Prime", monospace; }
.ff-wide  { font-family: "Archivo", "Noto Sans SC", sans-serif; }
.ff-grot  { font-family: "Inter Tight", "Noto Sans SC", sans-serif; }
.ff-serif { font-family: "Fraunces", serif; }
.ff-mono  { font-family: "Space Mono", monospace; }
.ff-kur   { font-family: "Space Grotesk", sans-serif; }
.ff-round { font-family: "Nunito", sans-serif; }
.ff-geo   { font-family: "Outfit", sans-serif; }

.card { container-type: inline-size; }
.spec { position: relative; display: block; overflow: hidden; white-space: nowrap; }
.bar { display: inline-block; width: 0.075em; height: 1.2em; margin: 0 0.06em; vertical-align: -0.3em; background: currentColor; }
.slant .bar { transform: skewX(-14deg); }
.parallax { display: block; will-change: transform; }

@keyframes follow { from { transform: translateX(0); } to { transform: translateX(-25%); } }
.follow { animation: follow 8s linear infinite; }

.lang-group { display: inline-flex; align-items: center; gap: 1px; padding: 1px; border: 1px solid #000000; border-radius: 100px; }
.lang-group button { height: 18px; padding: 0 8px; border-radius: 100px; font-size: 12px; line-height: 1; color: #000000; background: transparent; cursor: pointer; transition: color .15s, background-color .15s; }
.lang-group button[aria-pressed="true"] { background: #000000; color: #f9eadc; }

html[lang="zh-CN"] [class*="tracking-"]:not(.spec) { letter-spacing: 0; }
html[lang="zh-CN"] .zh-tight { line-height: 1.12; }
@media (prefers-reduced-motion: reduce) { .follow { animation: none; } }
*/

import { createContext, useContext, useEffect, useRef, useState, type MouseEvent, type ReactNode, type RefObject } from "react";
import { useReducedMotion } from "motion/react";
import { ArrowUp, Pointer, X } from "lucide-react";

/* ---------------- language ---------------- */
type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Halbfett — Independent Type Foundry": "Halbfett — 独立字体厂牌",
  Typefaces: "字体",
  Contact: "联系",
  Studio: "工作室",
  Licences: "授权",
  Info: "须知",
  "Bag CHF 0.00 (0 items)": "购物袋 CHF 0.00（0 件）",
  Language: "语言",
  "Open menu": "打开菜单",
  New: "新",
  Single: "单款",
  Family: "全家族",
  "Full family": "完整家族",
  Explore: "查看",
  "Headline cut": "标题专用",
  "16 styles, 4 sets": "16 款，4 套",
  "14 styles, 9 sets": "14 款，9 套",
  "8 styles, 12 sets": "8 款，12 套",
  "48 styles, 6 sets": "48 款，6 套",
  "20 styles, 4 sets": "20 款，4 套",
  "16 styles, 10 sets": "16 款，10 套",
  "16 styles, 8 sets": "16 款，8 套",
  "16 styles, 3 sets": "16 款，3 套",
  "1 style, 2 sets": "1 款，2 套",
  "4 styles, 20 sets": "4 款，20 套",
  "16 styles, 11 sets": "16 款，11 套",
  "1 style, 6 sets": "1 款，6 套",
  "18 styles, 12 sets": "18 款，12 套",
  "8 styles, 6 sets": "8 款，6 套",
  "20 styles, 10 sets": "20 款，10 套",
  Social: "社交",
  Elsewhere: "别处见",
  "Follow us": "关注我们",
  "On Instagram": "Instagram 上",
  "On Are.na": "Are.na 上",
  Schools: "学生价",
  "Back to class!": "开学啦！",
  "Every family at": "所有字体家族",
  "half price for students": "学生一律半价",
  "Show your card": "出示学生证",
  Details: "详情",
  Gifts: "礼品卡",
  "HF Gift Cards": "HF 礼品卡",
  "Any amount": "金额随意",
  "Sent by email": "邮件发送",
  "within minutes": "几分钟送达",
  "Treat someone": "送给朋友",
  "Buy a card": "购买礼品卡",
  Licensing: "授权许可",
  "HF Licensing": "HF 授权",
  "Desktop, web,": "桌面、网页、",
  "apps & broadcast": "应用与广播",
  "Pick a licence": "选择授权",
  "Read the terms": "阅读条款",
  Feature: "字体",
  Field: "特性",
  Guide: "指南",
  "HF Guide": "HF 指南",
  "OpenType features": "OpenType 特性",
  explained: "逐项讲解",
  "Free PDF": "免费 PDF",
  "Read it": "去阅读",
  Back: "回到",
  "to top": "顶部",
  "Up we go!": "一键回顶！",
  "Back to top": "回到顶部",
  FAQ: "常见问题",
  Bag: "购物袋",
  Imprint: "版本信息",
  Newsletter: "订阅通讯",
  Email: "邮箱",
  "Sign up": "订阅",
  "I agree to the terms & privacy notice": "我已阅读并同意条款与隐私说明",
  "©2026 Halbfett Type Foundry": "©2026 Halbfett 字体厂牌",
  "All rights reserved": "保留所有权利",
  "Follow Halbfett on Instagram & Are.na": "在 Instagram 和 Are.na 关注 Halbfett",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
function useT(): T {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
}

/* ---------------- 2s hard-cut cycle ---------------- */
const TickContext = createContext(0);
function useSteps(base: string, steps: string[]) {
  const tick = useContext(TickContext);
  return `${base} ${steps[tick % steps.length]}`;
}

/* ---------------- data ---------------- */
const NAV = ["Typefaces", "Contact", "Studio", "Licences", "Info"];
const MOBILE_NAV = ["Typefaces", "Studio", "Info", "Contact", "Licences"];
const FOOTER_TOP = ["FAQ", "Bag", "Licences", "Imprint"];

type Line = string | { link: string };

/* ---------------- shared pieces ---------------- */
const ROW = "flex flex-wrap gap-x-[14px] gap-y-[24px] px-[14px] pb-[36px]";
const HALF = "card w-full md:w-[calc(50%-7px)]";
const COLW = "flex w-full flex-col gap-[20px] md:w-[calc(50%-7px)]";
const CAP = "mt-[10px] grid grid-cols-3 gap-x-[14px] text-[10px] leading-[1.1] md:mt-[20px] md:text-[14px]";
const BADGE =
  "absolute z-10 grid size-[6.8cqw] place-items-center rounded-[100px] text-white ff-wide font-[800] [font-stretch:62%] text-[length:3.4cqw] leading-none -rotate-[8deg]";

function Col({ lines }: { lines: Line[] }) {
  const t = useT();
  return (
    <div>
      {lines.map((l, i) =>
        typeof l === "string" ? (
          <p key={i}>{t(l)}</p>
        ) : (
          <p key={i}>
            <a href="#" className="underline underline-offset-[2px]">
              {t(l.link)}
            </a>
          </p>
        ),
      )}
    </div>
  );
}

function FreeCaption({ cols }: { cols: [Line[], Line[], Line[]] }) {
  return (
    <div className={CAP}>
      {cols.map((c, i) => (
        <Col key={i} lines={c} />
      ))}
    </div>
  );
}

function TypeCaption({
  name,
  sets,
  single,
  family,
  note = "Full family",
  className = CAP,
}: {
  name: string;
  sets: string;
  single: number;
  family: number | "–";
  note?: string;
  className?: string;
}) {
  const t = useT();
  return (
    <div className={className}>
      <Col lines={[name, sets]} />
      <div className="grid grid-cols-[auto_1fr] gap-x-[12px]">
        <p>{t("Single")}</p>
        <p>CHF {single}</p>
        <p>{t("Family")}</p>
        <p>CHF {family}</p>
      </div>
      <Col lines={[note, { link: "Explore" }]} />
    </div>
  );
}

function Lines({ items, cls = "block" }: { items: (string | [string, string])[]; cls?: string }) {
  return (
    <>
      {items.map((it, i) =>
        typeof it === "string" ? (
          <span key={i} className={cls}>
            {it}
          </span>
        ) : (
          <span key={i} className={`${cls} ${it[1]}`}>
            {it[0]}
          </span>
        ),
      )}
    </>
  );
}

function LangSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div role="group" aria-label={t("Language")} className="lang-group">
      <button data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")}>
        EN
      </button>
      <button data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>
        中文
      </button>
    </div>
  );
}

/* ---------------- 5. navigation ---------------- */
function LogoTab() {
  return (
    <h1 className="fixed left-[3px] top-[14px] z-50 m-0 text-[19.6px] font-normal leading-none">
      <a href="#top" className="block bg-black px-[3px] py-[6px] text-background [writing-mode:vertical-rl] rotate-180">
        Halbfett
      </a>
    </h1>
  );
}

function Header() {
  const t = useT();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 0);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const link = "transition-colors duration-150 hover:text-red";
  return (
    <header
      className={`sticky top-0 z-40 ml-[28px] hidden h-[57px] items-start justify-between border-b bg-background pl-[16px] pr-[10px] pt-[13px] text-[14px] leading-[1.1] transition-colors duration-150 md:flex ${
        scrolled ? "border-black" : "border-transparent"
      }`}
    >
      <nav aria-label="Main" className="grid grid-flow-col grid-rows-2 grid-cols-[120px_120px_120px]">
        {NAV.map((n) => (
          <a key={n} href="#" className={link}>
            {t(n)}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-[14px]">
        <LangSwitch />
        <a href="#" className={link}>
          {t("Bag CHF 0.00 (0 items)")}
        </a>
      </div>
    </header>
  );
}

function MobileBar() {
  const t = useT();
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="fixed right-[14px] top-[14px] z-50 flex items-center gap-[12px] md:hidden">
        <LangSwitch />
        <button
          aria-label={t("Open menu")}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="flex h-[30px] w-[44px] flex-col justify-between py-[3px]"
        >
          {open ? (
            <X size={30} strokeWidth={2} />
          ) : (
            <>
              <span className="block h-[4px] w-full bg-black" />
              <span className="block h-[4px] w-full bg-black" />
              <span className="block h-[4px] w-full bg-black" />
            </>
          )}
        </button>
      </div>
      {open && (
        <nav aria-label="Mobile" className="fixed inset-0 z-40 bg-background px-[14px] pt-[108px] md:hidden">
          {MOBILE_NAV.map((n) => (
            <a key={n} href="#" onClick={() => setOpen(false)} className="block text-[36px] leading-[1.1]">
              {t(n)}
            </a>
          ))}
        </nav>
      )}
    </>
  );
}

/* ---------------- inline SVGs ---------------- */
const Burst = () => (
  <svg viewBox="0 0 120 120" fill="none" stroke="#000" strokeWidth="7" aria-hidden="true">
    <circle cx="60" cy="60" r="10" fill="#000" stroke="none" />
    <path d="M60 4v36M47 27l13 13 13-13M60 116V80M47 93l13-13 13 13M4 60h36M27 47l13 13-13 13M116 60H80M93 47L80 60l13 13" />
  </svg>
);
const Gift = () => (
  <svg viewBox="0 0 120 80" fill="none" stroke="#000" strokeWidth="4" aria-hidden="true">
    <rect x="6" y="24" width="108" height="50" />
    <path d="M6 42h108M60 24v50M60 24C46 4 26 8 36 24M60 24C74 4 94 8 84 24M60 24L44 38M60 24l16 14" />
  </svg>
);
const Bird = () => (
  <svg viewBox="0 0 60 40" aria-hidden="true">
    <path fill="#000" d="M6 24C12 12 28 7 40 13l14-5-7 9c2 9-6 17-19 17l-6 6-2-6C14 33 8 30 6 24Z" />
    <circle cx="41" cy="16" r="1.8" fill="#f9eadc" />
  </svg>
);
const Swash = () => (
  <svg viewBox="0 0 300 120" fill="none" aria-hidden="true">
    <path d="M6 108C70 30 170 4 294 26" stroke="#000" strokeWidth="9" strokeLinecap="round" />
  </svg>
);

/* ---------------- rows ---------------- */
function Row0() {
  const t = useT();
  const spec = useSteps("spec h-[17.2cqw] ff-type font-bold text-[length:13cqw] leading-none pt-[0.9cqw] text-center", [
    "text-black",
    "text-red",
    "text-red italic slant",
  ]);
  const badge = useSteps(`${BADGE} right-[2.2cqw] top-[-4cqw]`, ["bg-red", "bg-black", "bg-black"]);
  const bar = <i className="bar" />;
  return (
    <div className="card relative mb-[15px] px-[14px] pb-[12px]">
      <a href="#" aria-label="Loft Mono" className={spec}>
        {bar}L{bar}o{bar}f{bar}t{bar}
        <span className="inline-block w-[0.6em]" />
        {bar}M{bar}o{bar}n{bar}o{bar}
      </a>
      <span className={badge}>{t("New")}</span>
      <TypeCaption name="HF Loft Mono" sets="16 styles, 4 sets" single={60} family={480} />
    </div>
  );
}

function Row1() {
  const t = useT();
  return (
    <div className={ROW}>
      <div className={HALF}>
        <a href="#" className="spec h-[27.6cqw] border-[0.86cqw] border-black">
          <span className="absolute left-[2.6cqw] top-[2.2cqw] ff-grot font-[500] text-[length:11.4cqw] leading-[0.9] tracking-[-0.02em]">
            <span className="block">HF</span>
            <span className="block">{t("Social")}</span>
          </span>
          <span className="absolute right-[6cqw] top-1/2 block w-[19cqw] -translate-y-1/2">
            <Burst />
          </span>
        </a>
        <FreeCaption cols={[["Halbfett", "Elsewhere"], ["Follow us", { link: "On Instagram" }], ["Follow us", { link: "On Are.na" }]]} />
      </div>
      <div className={HALF}>
        <a href="#" className="spec h-[27.6cqw] ff-wide font-[800] text-[length:23.6cqw] leading-[0.8] tracking-[-0.03em]">
          Verbund
        </a>
        <TypeCaption name="HF Verbund" sets="14 styles, 9 sets" single={60} family={420} />
      </div>
    </div>
  );
}

function Row2() {
  const bloc = useSteps("spec h-[38.2cqw] ff-wide text-[length:32cqw] leading-[0.8] tracking-[-0.02em]", [
    "font-[900] [font-stretch:125%]",
    "font-[700] [font-stretch:100%]",
  ]);
  const akte = useSteps("spec h-[38.2cqw] ff-wide text-[length:15cqw] leading-[0.86] tracking-[-0.02em]", ["font-[600]", "font-[800]"]);
  return (
    <div className={ROW}>
      <div className={HALF}>
        <a href="#" className={bloc}>
          Bloc
        </a>
        <TypeCaption name="HF Bloc" sets="8 styles, 12 sets" single={60} family={300} />
      </div>
      <div className={HALF}>
        <a href="#" className={akte}>
          <Lines items={[["Akte Cond", "[font-stretch:62%]"], ["Akte Std", "[font-stretch:100%]"], ["Akte Wide", "[font-stretch:125%]"]]} />
        </a>
        <TypeCaption name="HF Akte" sets="48 styles, 6 sets" single={60} family={940} />
      </div>
    </div>
  );
}

function Row3() {
  const t = useT();
  const muse = useSteps("spec h-[37.2cqw] ff-serif font-[600] text-[length:38.6cqw] leading-[0.9] tracking-[-0.03em]", ["italic", "not-italic"]);
  return (
    <div className={ROW}>
      <div className={HALF}>
        <a href="#" className={muse}>
          Muse
        </a>
        <TypeCaption name="HF Muse" sets="20 styles, 4 sets" single={60} family={640} />
      </div>
      <div className={HALF}>
        <a href="#" className="flex h-[37.2cqw] items-center gap-[2cqw]">
          <span className="grid size-[37cqw] shrink-0 place-items-center rounded-full border-[0.86cqw] border-black ff-grot font-[500] text-[length:11cqw]">
            50%
          </span>
          <span className="grid h-[35.4cqw] flex-1 place-items-center rounded-[6cqw] bg-black text-background ff-grot font-[500] text-[length:11cqw]">
            {t("Schools")}
          </span>
        </a>
        <FreeCaption cols={[["Back to class!"], ["Every family at", "half price for students"], ["Show your card", { link: "Details" }]]} />
      </div>
    </div>
  );
}

function Row4() {
  const t = useT();
  const ruhig = useSteps("spec h-[42.5cqw] ff-grot font-[500] text-[length:20.5cqw] leading-[0.88] tracking-[-0.02em]", ["text-black", "text-red"]);
  return (
    <div className={ROW}>
      <div className={HALF}>
        <a href="#" className="flex h-[42.5cqw] gap-[1.2cqw]">
          <span className="block w-[42cqw] bg-black pl-[4cqw] pt-[3cqw] text-background ff-grot font-[600] text-[length:24cqw] leading-none">HF</span>
          <span className="relative block flex-1 border-[0.86cqw] border-black">
            <span className="absolute left-[14%] top-[5%] block w-[72%]">
              <Gift />
            </span>
            <span className="absolute bottom-[3cqw] left-0 right-0 text-center ff-grot font-[500] text-[length:9cqw] leading-none zh-tight">
              {t("Gifts")}
            </span>
          </span>
        </a>
        <FreeCaption cols={[["HF Gift Cards", "Any amount"], ["Sent by email", "within minutes"], ["Treat someone", { link: "Buy a card" }]]} />
      </div>
      <div className={HALF}>
        <a href="#" className={ruhig}>
          <Lines items={["Ruhig", "Grotesk"]} />
        </a>
        <TypeCaption name="HF Ruhig Grotesk" sets="16 styles, 10 sets" single={60} family={480} />
      </div>
    </div>
  );
}

function Row5() {
  return (
    <div className={ROW}>
      <div className={HALF}>
        <a href="#" className="spec h-[51.8cqw] ff-grot font-[500] text-[length:10.4cqw] leading-[0.98] tracking-[-0.02em]">
          <Lines items={["Ruhig", ["Тихо", "pl-[42cqw]"], ["Ήσυχα", "pl-[42cqw]"], "Grotesk", ["Polyglot", "pl-[42cqw]"]]} />
        </a>
        <TypeCaption name="HF Ruhig Polyglot" sets="16 styles, 10 sets" single={100} family={720} />
      </div>
      <div className={COLW}>
        <div className="card w-full">
          <a href="#" className="spec h-[19cqw] ff-mono text-[length:10cqw] leading-[0.95]">
            <Lines items={["Ruhig", "Grotesk Mono"]} />
          </a>
          <TypeCaption name="HF Ruhig Mono" sets="16 styles, 8 sets" single={60} family={480} />
        </div>
        <div className="card w-full">
          <a href="#" className="spec h-[19cqw] ff-mono text-[length:10cqw] leading-[0.95]">
            <Lines items={["Ruhig", "Kurrent Mono"]} />
          </a>
          <TypeCaption name="HF Ruhig Kurrent Mono" sets="16 styles, 3 sets" single={60} family={420} />
        </div>
      </div>
    </div>
  );
}

function Row6() {
  return (
    <div className={ROW}>
      <div className={HALF}>
        <a href="#" className="spec h-[104cqw] ff-wide font-[900] [font-stretch:62%] text-[length:60cqw] leading-[0.74] tracking-[-0.02em]">
          <span className="block origin-top scale-y-[2.3]">Halt</span>
        </a>
        <TypeCaption name="HF Halt" sets="1 style, 2 sets" single={40} family="–" note="Headline cut" />
      </div>
      <div className={COLW}>
        <div className="card w-full">
          <a href="#" className="spec h-[44cqw] ff-kur font-[500] text-[length:19cqw] leading-[0.9] tracking-[-0.02em]">
            <Lines items={["Ruhig", "Kurrent"]} />
          </a>
          <TypeCaption name="HF Ruhig Kurrent" sets="16 styles, 3 sets" single={60} family={420} />
        </div>
        <div className="card w-full">
          <a href="#" className="spec h-[44cqw] ff-kur font-[700] text-[length:19cqw] leading-[0.9] tracking-[-0.02em]">
            <Lines items={["Ruhig", "Plakat"]} />
          </a>
          <TypeCaption name="HF Ruhig Plakat" sets="4 styles, 20 sets" single={60} family={200} />
        </div>
      </div>
    </div>
  );
}

function Row7() {
  const kamm = useSteps("spec h-[31.6cqw] ff-round text-[length:16.5cqw] leading-[0.92]", ["font-[700]", "font-[400]"]);
  return (
    <div className={ROW}>
      <div className={HALF}>
        <a href="#" className={kamm}>
          <Lines items={["Kamm", "Rounded"]} />
        </a>
        <TypeCaption name="HF Kamm Rounded" sets="16 styles, 11 sets" single={60} family={480} />
      </div>
      <div className={HALF}>
        <a href="#" className="spec h-[31.6cqw] ff-serif font-[700] text-[length:34cqw] leading-[0.92] pt-[1cqw]">
          Hain
          <span className="absolute left-[25cqw] top-[1cqw] block w-[9cqw]">
            <Bird />
          </span>
        </a>
        <TypeCaption name="HF Hain" sets="16 styles, 4 sets" single={60} family={480} />
      </div>
    </div>
  );
}

function Row8() {
  return (
    <div className={ROW}>
      <div className={HALF}>
        <a href="#" className="spec h-[37.9cqw] ff-geo font-[700] text-[length:32cqw] leading-[0.82] tracking-[-0.03em]">
          Kamm
        </a>
        <TypeCaption name="HF Kamm" sets="16 styles, 11 sets" single={60} family={480} />
      </div>
      <div className={HALF}>
        <a href="#" className="spec h-[37.9cqw] ff-serif italic font-[900] text-[length:36cqw] leading-[0.86] pl-[2cqw]">
          Opal
          <span className="absolute left-[30cqw] top-[2cqw] block w-[66cqw]">
            <Swash />
          </span>
        </a>
        <TypeCaption name="HF Opal" sets="1 style, 6 sets" single={60} family="–" note="Headline cut" />
      </div>
    </div>
  );
}

/* pointer parallax for rows 9–10: x += ((pointerX − innerWidth/2) × depth − x) × 0.1 per frame */
function useParallax(root: RefObject<HTMLElement | null>, off: boolean) {
  useEffect(() => {
    if (off || !root.current) return;
    const layers = Array.from(root.current.querySelectorAll<HTMLElement>(".parallax")).map((el) => ({
      el,
      d: parseFloat(el.dataset.depth || "0"),
      x: 0,
    }));
    let px = window.innerWidth / 2;
    const move = (e: PointerEvent) => {
      if (e.pointerType === "mouse") px = e.clientX;
    };
    let raf = 0;
    const loop = () => {
      const cx = window.innerWidth / 2;
      layers.forEach((l) => {
        l.x += ((px - cx) * l.d - l.x) * 0.1;
        l.el.style.transform = `translateX(${l.x.toFixed(2)}px)`;
      });
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, [root, off]);
}

function ParallaxSpec({ cls, depth, items }: { cls: string; depth: string; items: string[] }) {
  return (
    <a href="#" className={`spec h-[30.2cqw] ff-wide ${cls}`}>
      <span className="parallax" data-depth={depth}>
        <Lines items={items} />
      </span>
    </a>
  );
}

function Row9And10() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  useParallax(ref, Boolean(reduce));
  return (
    <div ref={ref} className="contents">
      <div className={ROW}>
        <div className={HALF}>
          <ParallaxSpec cls="font-[900] text-[length:15.6cqw] leading-[0.8] tracking-[-0.04em]" depth="-0.024" items={["Weite", "Grotesque"]} />
          <TypeCaption name="HF Weite Grotesque" sets="18 styles, 12 sets" single={60} family={560} />
        </div>
        <div className={HALF}>
          <ParallaxSpec cls="font-[100] text-[length:17cqw] leading-[0.8] tracking-[-0.02em]" depth="0.029" items={["Weite", "Alte"]} />
          <TypeCaption name="HF Weite Alte" sets="18 styles, 12 sets" single={60} family={560} />
        </div>
      </div>
      <div className={ROW}>
        <div className={HALF}>
          <ParallaxSpec cls="font-[200] text-[length:17cqw] leading-[0.8] tracking-[-0.02em]" depth="0.0245" items={["Weite", "Volato"]} />
          <TypeCaption name="HF Weite Volato" sets="18 styles, 12 sets" single={60} family={560} />
        </div>
        <div className={HALF}>
          <ParallaxSpec cls="font-[900] [font-stretch:88%] text-[length:17cqw] leading-[0.8] tracking-[-0.03em]" depth="-0.0189" items={["Weite", "Revista"]} />
          <TypeCaption name="HF Weite Revista" sets="18 styles, 12 sets" single={60} family={560} />
        </div>
      </div>
    </div>
  );
}

const V_LINES = ["left-0", "left-[16.666%]", "left-[33.333%]", "left-1/2", "left-[66.666%]", "left-[83.333%]", "right-0"];
const H_LINES = ["top-0", "top-1/2", "bottom-0"];

function Row11() {
  const t = useT();
  const raster = useSteps("spec h-[41.6cqw] ff-wide italic font-[700] text-[length:15cqw] leading-[0.86]", [
    "[font-stretch:112%]",
    "[font-stretch:62%]",
    "[font-stretch:125%]",
  ]);
  return (
    <div className={ROW}>
      <div className={HALF}>
        <a href="#" className="relative block h-[41.6cqw] bg-black text-background">
          <span className="absolute left-[3cqw] top-[3cqw] border-[0.6cqw] border-background px-[1.4cqw] pt-[0.6cqw] ff-grot font-[500] text-[length:9cqw] leading-none">
            HF
          </span>
          <span className="absolute left-[46cqw] top-[3.6cqw] ff-grot font-[400] text-[length:9cqw] leading-none">{t("Licensing")}</span>
        </a>
        <FreeCaption cols={[["HF Licensing"], ["Desktop, web,", "apps & broadcast"], ["Pick a licence", { link: "Read the terms" }]]} />
      </div>
      <div className={HALF}>
        <a href="#" className={raster}>
          <Lines items={["Raster", "Variable"]} />
          <span className="absolute right-[1cqw] top-[1cqw] block h-[16cqw] w-[42cqw]" aria-hidden="true">
            {V_LINES.map((p) => (
              <span key={p} className={`absolute top-0 h-full w-px bg-line ${p}`} />
            ))}
            {H_LINES.map((p) => (
              <span key={p} className={`absolute left-0 h-px w-full bg-line ${p}`} />
            ))}
          </span>
        </a>
        <TypeCaption name="HF Raster Variable" sets="8 styles, 6 sets" single={40} family={300} />
      </div>
    </div>
  );
}

function Row12() {
  const t = useT();
  const line = "block text-justify [text-align-last:justify]";
  return (
    <>
      <div className="card relative px-[14px]">
        <a href="#" className="spec h-[25.2cqw] ff-grot font-[500] text-[length:7.6cqw] leading-[0.82] tracking-[-0.03em]">
          <Lines
            cls={line}
            items={["Zwischenraum Zwischenraum", ["Zwischenraum Zwischenraum", "italic"], "Zwischenraum Zwischenraum", ["Zwischenraum Zwischenraum", "italic"]]}
          />
        </a>
        <span className={`${BADGE} right-[2.4cqw] top-[-0.8cqw] bg-red`}>{t("New")}</span>
      </div>
      <div className="mb-[43px] mt-[18px] px-[14px] md:mt-[34px]">
        <div className="md:w-[calc(50%-7px)]">
          <TypeCaption
            name="HF Zwischenraum"
            sets="20 styles, 10 sets"
            single={60}
            family={480}
            className={CAP.replace("mt-[10px]", "mt-0").replace("md:mt-[20px]", "md:mt-0")}
          />
        </div>
      </div>
    </>
  );
}

function Row13() {
  const t = useT();
  const toTop = (e: MouseEvent) => {
    e.preventDefault();
    window.scrollTo(0, 0);
  };
  return (
    <div className={ROW}>
      <div className={HALF}>
        <a href="#" className="relative block h-[42.9cqw] border-[0.86cqw] border-black">
          <span className="absolute left-[2.4cqw] top-[1.4cqw] ff-grot font-[500] text-[length:11cqw] leading-[0.95] tracking-[-0.02em] zh-tight">
            <span className="block">{t("Feature")}</span>
            <span className="block">{t("Field")}</span>
            <span className="block">{t("Guide")}</span>
          </span>
          <span className="absolute bottom-0 right-0 top-0 block w-[39cqw] border-l-[0.86cqw] border-black">
            <span className="absolute inset-x-0 top-[1cqw] text-center ff-serif font-[400] text-[length:32cqw] leading-none">g</span>
            <span className="absolute inset-x-0 bottom-[11cqw] block h-px bg-black" />
          </span>
        </a>
        <FreeCaption cols={[["HF Guide"], ["OpenType features", "explained"], ["Free PDF", { link: "Read it" }]]} />
      </div>
      <div className={HALF}>
        <div className="flex h-[42.9cqw] gap-[2cqw]">
          <a
            href="#top"
            onClick={toTop}
            className="grid h-full w-[55cqw] place-items-center rounded-[7cqw] border-[0.86cqw] border-black text-center ff-grot font-[500] text-[length:11cqw] leading-[0.9] zh-tight"
          >
            <span>
              <span className="block">{t("Back")}</span>
              <span className="block">{t("to top")}</span>
            </span>
          </a>
          <span className="grid flex-1 place-items-center border-[0.86cqw] border-black">
            <Pointer className="h-[30cqw] w-[30cqw]" strokeWidth={1.25} />
          </span>
        </div>
        <div className={CAP}>
          <Col lines={["Halbfett", "Up we go!"]} />
          <div />
          <div />
        </div>
      </div>
    </div>
  );
}

/* ---------------- 21. footer ---------------- */
function Footer() {
  const t = useT();
  const follow = t("Follow Halbfett on Instagram & Are.na");
  return (
    <footer className="bg-white px-[14px] pt-[14px] text-[14px] leading-[1.1]">
      <div className="relative grid max-w-[1398px] grid-cols-4">
        {FOOTER_TOP.map((n) => (
          <a key={n} href="#">
            {t(n)}
          </a>
        ))}
        <a href="#top" aria-label={t("Back to top")} className="absolute right-0 top-0" onClick={(e) => { e.preventDefault(); window.scrollTo(0, 0); }}>
          <ArrowUp size={14} />
        </a>
      </div>
      <div className="mt-[110px] flex flex-col gap-[28px] md:mt-[150px] xl:flex-row xl:items-end xl:justify-between">
        <form onSubmit={(e) => e.preventDefault()}>
          <h3 className="text-[35.6px] font-normal leading-none">{t("Newsletter")}</h3>
          <label htmlFor="nl-email" className="mt-[8px] block text-[12px] text-muted">
            {t("Email")}
          </label>
          <div className="mt-[4px] flex">
            <input
              id="nl-email"
              type="email"
              placeholder="you@example.com"
              className="h-[34px] w-[260px] border border-black bg-transparent px-[8px] text-[14px] outline-none placeholder:text-[#9ca3af]"
            />
            <button type="submit" className="h-[34px] bg-black px-[8px] text-[14px] text-white">
              {t("Sign up")}
            </button>
          </div>
          <label className="mt-[8px] flex items-center gap-[8px]">
            <input type="checkbox" className="size-[18px] appearance-none rounded-[100px] bg-line checked:bg-black" />
            {t("I agree to the terms & privacy notice")}
          </label>
        </form>
        <div className="flex flex-col gap-[16px] md:flex-row md:justify-between xl:justify-start xl:gap-[200px]">
          <nav aria-label="Footer" className="grid grid-flow-col grid-rows-2 grid-cols-[100px_100px_100px] md:grid-cols-[120px_120px_120px]">
            {NAV.map((n) => (
              <a key={n} href="#">
                {t(n)}
              </a>
            ))}
          </nav>
          <p>
            {t("©2026 Halbfett Type Foundry")}
            <br />
            {t("All rights reserved")}
          </p>
        </div>
      </div>
      <div className="-mx-[14px] mt-[12px] overflow-hidden" aria-hidden="true">
        <div className="follow flex w-max">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="whitespace-nowrap pr-[22px] text-[35.6px] leading-[1.15]">
              {follow}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}

/* ---------------- app ---------------- */
function Providers({ children }: { children: ReactNode }) {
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
      /* storage blocked */
    }
  };
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    const title = "Halbfett — Independent Type Foundry";
    document.title = lang === "zh" ? ZH[title] : title;
  }, [lang]);

  const reduce = useReducedMotion();
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setTick((n) => n + 1), 2000);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <TickContext.Provider value={reduce ? 0 : tick}>{children}</TickContext.Provider>
    </LangContext.Provider>
  );
}

export default function App() {
  return (
    <Providers>
      <LogoTab />
      <Header />
      <MobileBar />
      <main id="top" className="pt-[108px] font-sans text-black md:pt-[75px]">
        <Row0 />
        <Row1 />
        <Row2 />
        <Row3 />
        <Row4 />
        <Row5 />
        <Row6 />
        <Row7 />
        <Row8 />
        <Row9And10 />
        <Row11 />
        <Row12 />
        <Row13 />
      </main>
      <Footer />
    </Providers>
  );
}
