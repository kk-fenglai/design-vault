/* index.css
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;560&display=swap");
@import url("https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-page: #dbdbdb;
  --color-cell: #f2f2f2;
  --color-cream: #f9ffc6;
  --color-mint: #28ffc0;
  --color-lime: #dbfe71;
  --color-ink: #33353a;
}
html { background: #dbdbdb; color: #33353a; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
body { margin: 0; font-family: var(--font-sans); }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] .ticker-word { line-height: 1.3; }

.skip { position: absolute; left: 0; top: 0; z-index: 60; transform: translateX(-100%); background: #ffffff; border: 1px solid #000000; padding: 5px 10px; font-size: 14px; line-height: 20px; color: #33353a; }
.skip:focus { transform: none; }
.wall { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1px; }
@media (min-width: 768px) { .wall { grid-template-columns: repeat(5, minmax(0, 1fr)); grid-auto-rows: calc((100vw - 6px) / 5); grid-auto-flow: dense; } }
@media (min-width: 1280px) { .wall { grid-template-columns: repeat(7, minmax(0, 1fr)); grid-template-rows: repeat(26, calc((100vw - 8px) / 7)) auto; grid-auto-rows: auto; } }
.media { width: var(--wm); }
@media (min-width: 768px) { .media { width: var(--w); } }
.mock { container-type: inline-size; }
.mark { background-image: linear-gradient(to right, #dbfe71, #dbfe71); background-repeat: no-repeat; background-size: 0% 100%; transition: background-size 0.3s ease-out; }
.mark.in { background-size: 100% 100%; }
.fade { opacity: 0; transition: opacity 0.3s ease; }
.fade.in { opacity: 1; }
@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.ticker { animation: marquee 100s linear infinite; }
@keyframes sway { from { transform: rotate(-8deg); } to { transform: rotate(8deg); } }
.sway { animation: sway 4s ease-in-out infinite alternate; }
@keyframes spin { to { transform: rotate(360deg); } }
.spin-slow { animation: spin 24s linear infinite; }
.lang-btn { height: 40px; padding: 0 14px; border-radius: 9999px; font-size: 16px; line-height: 24px; color: #33353a; background: transparent; transition: background-color 0.3s ease, color 0.3s ease; }
.lang-btn[aria-pressed="true"] { background: #000000; color: #ffffff; }
@media (prefers-reduced-motion: reduce) {
  .ticker, .sway, .spin-slow { animation: none; }
  .fade { opacity: 1; transition: none; }
  .mark { background-size: 100% 100%; transition: none; }
}
*/

import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { motion } from "motion/react";
import { ChevronRight, Menu, Search, X } from "lucide-react";

const ZH: Record<string, string> = {
  "Office of Fine Signals — Design & Technology Studio": "Office of Fine Signals — 设计与技术工作室",
  "Skip to main content": "跳到主要内容",
  "Skip to primary navigation": "跳到主导航",
  "Office of Fine Signals is an independent design and technology studio.": "Office of Fine Signals 是独立的设计与技术工作室。",
  "We shape useful, digitally native brands for culture and commerce.": "我们为文化与商业机构打造好用、生于数字时代的品牌。",
  "Home": "首页",
  "Work": "作品",
  "Jobs": "招聘",
  "About Us": "关于我们",
  "Primary": "主导航",
  "Language": "语言",
  "Menu": "菜单",
  "Identity and website for a knitwear label": "针织品牌的视觉识别与网站",
  "Ceramics and homeware website": "陶瓷与家居用品网站",
  "Website": "网站",
  "Motion designers wanted": "招聘动效设计师",
  "Read the brief →": "查看职位说明 →",
  "IN BRIEF": "简讯",
  "Late-night radio for people who work while the city sleeps": "献给城市入睡后仍在工作的人的深夜电台",
  "LISTEN NOW": "立即收听",
  "14 March 2026": "2026 年 3 月 14 日",
  "How to start a ceramics practice from scratch": "从零开始做陶艺，要从哪里入手",
  "Clay": "陶土",
  "Glaze": "釉料",
  "Property compliment slip": "地产公司致意卡",
  "Looking for a studio residency?": "想来工作室驻留吗？",
  "Apply now →": "立即申请 →",
  "Announcing the first Paperhouse Reading Prize": "首届 Paperhouse 阅读奖正式公布",
  "Website design and build": "网站设计与开发",
  "E-commerce website": "电商网站",
  "Look slowly, together.": "一起，慢慢看。",
  "→ Visit the collection": "→ 浏览馆藏",
  "Study in Three Circles, 1974": "《三个圆的习作》，1974",
  "Art foundation website": "艺术基金会网站",
  "Real estate website": "房地产网站",
  "STAGE": "舞台",
  "Stories": "故事",
  "How three potters found their first studio": "三位陶艺人如何找到第一间工作室",
  "New makers": "新手匠人",
  "Studios": "工作室",
  "See every project": "看看全部项目",
  "All work →": "全部作品 →",
  "Branding": "品牌设计",
  "Apply here": "在这里申请",
  "Clients span culture, craft and commerce": "客户横跨文化、手工艺与商业",
  "Harbour Museum of Making, Ostra Kiln, Linden Concert Hall, Guild of Makers, Paperhouse Journal, The Wren Collection, Halyard Radio, Okto Cycling Club, Ferro Goods, Ashby & Rowe, Field & Hearth, Halden Knit Co., Northfield School of Craft, The Kite Awards": "Harbour Museum of Making、Ostra Kiln、Linden Concert Hall、Guild of Makers、Paperhouse Journal、The Wren Collection、Halyard Radio、Okto Cycling Club、Ferro Goods、Ashby & Rowe、Field & Hearth、Halden Knit Co.、Northfield School of Craft、The Kite Awards",
  "Contact": "联系",
  "Unit 4, 19 Ropewalk Yard": "Ropewalk Yard 19 号 4 单元",
  "Bristol": "布里斯托尔",
  "United Kingdom": "英国",
  "Newsletter": "订阅通讯",
  "Submit": "提交",
  "Links": "链接",
  "About": "关于",
  "© Office of Fine Signals 2026": "© Office of Fine Signals 2026",
  "Email address": "电子邮箱",
  "Close-up of a cat's nose and whiskers": "猫鼻子和胡须的特写",
  "Glazed stone stack sculpture": "上釉的叠石雕塑",
  "Silhouettes of people in a tall glass hall": "高大玻璃大厅里的人影",
  "Woman in sunglasses holding wild daisies in a field": "田野里戴墨镜、手捧野雏菊的女子",
  "Carved wooden doorway in an old stone facade": "老石墙上的雕花木门",
  "A mountain road, repeated three times": "重复三次的山间公路",
  "Ferro Goods monogram": "Ferro Goods 字母标志",
  "Painting of three nested circles": "三个同心圆的画作",
  "Line drawing of a desk lamp": "台灯线稿",
  "Honey dripping into a ceramic pot": "蜂蜜滴进陶罐",
  "The Kite Awards flower mark": "The Kite Awards 花形标志"
};

type Lang = "en" | "zh";
type T = (s: string) => string;

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });

function useT(): T {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
}

const TITLE = "Office of Fine Signals — Design & Technology Studio";

function LangProvider({ children }: { children: ReactNode }) {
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
    document.title = lang === "zh" ? ZH[TITLE] : TITLE;
  }, [lang]);
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

/* ---------- data ---------- */

const NAV = [
  { label: "Home", href: "#top" },
  { label: "Work", href: "#work" },
  { label: "Jobs", href: "#jobs" },
  { label: "About Us", href: "#contact" },
];

const CLIENTS =
  "Harbour Museum of Making, Ostra Kiln, Linden Concert Hall, Guild of Makers, Paperhouse Journal, The Wren Collection, Halyard Radio, Okto Cycling Club, Ferro Goods, Ashby & Rowe, Field & Hearth, Halden Knit Co., Northfield School of Craft, The Kite Awards";

const SEAT_COLORS = ["#6a8fe0", "#7fd08a", "#d9736b", "#b59ae0", "#f0a35e"];

// 24 rows × 19 columns; columns 4 and 14 are aisles. null = aisle, "" = empty seat, otherwise the fill colour.
const SEATS: (string | null)[] = Array.from({ length: 24 * 19 }, (_, i) => {
  const r = Math.floor(i / 19);
  const c = i % 19;
  if (c === 4 || c === 14) return null;
  const v = (r * 7 + c * 13 + r * c) % 11;
  const band = c < 4 || c > 14 ? 0 : r < 8 ? 2 : r < 16 ? 1 : 3;
  return v < 3 ? "" : SEAT_COLORS[(band + (v === 10 ? 4 : 0)) % 5];
});

const fadeIn = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, margin: "0px 0px -10% 0px" },
  transition: { duration: 0.3, ease: "easeInOut" as const },
};

const CAPTION = "px-5 pb-5 pt-4 text-base leading-6 md:pb-6 xl:px-10 xl:pb-10";
const SLOT = "flex flex-1 items-center justify-center px-5 pt-5 md:pt-[50px]";
const BLACK_BUTTON = "inline-flex h-12 items-center rounded-[24px] bg-black px-[30px] text-base text-white";
const cq = (n: number) => ({ fontSize: `${n}cqw` });
const media = (w: string, wm: string, extra: CSSProperties = {}) => ({ "--w": w, "--wm": wm, ...extra }) as CSSProperties;

/* ---------- pieces ---------- */

function Caption({ type, client }: { type: string; client: string }) {
  const t = useT();
  return (
    <figcaption className={CAPTION}>
      <p>{t(type)}</p>
      <p>{t(client)}</p>
    </figcaption>
  );
}

function Cell({ place, className = "", children }: { place: string; className?: string; children: ReactNode }) {
  return (
    <a href="#work" className={`relative flex flex-col rounded bg-cell ${className} ${place}`}>
      <figure className="flex h-full flex-col">{children}</figure>
    </a>
  );
}

function LabelCell({ id, href, place, label, button }: { id?: string; href: string; place: string; label: string; button: string }) {
  const t = useT();
  return (
    <a id={id} href={href} className={`flex min-h-[212px] flex-col items-center justify-center gap-5 rounded bg-cell ${place}`}>
      <p className="mark text-[18px] leading-[1.4]">{t(label)}</p>
      <span className={BLACK_BUTTON}>{t(button)}</span>
    </a>
  );
}

/* ---------- header ---------- */

function Header() {
  const t = useT();
  const { lang, setLang } = useContext(LangContext);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="rounded bg-cream pb-6 pt-[92px] md:pb-[45px] md:pt-[30px]">
      <h1 className="px-5 text-[48px] font-[560] leading-[0.96] tracking-[-0.01em] md:px-10 md:text-[120px] xl:text-[138.5px] min-[1800px]:text-[200px]">
        {t("Office of")}
        <br />
        {t("Fine Signals")}
      </h1>
      <div className="mt-5 max-w-[1080px] px-5 text-[18px] leading-[1.2] md:mt-10 md:flow-root md:px-10 md:text-[25px] xl:text-[27px] min-[1800px]:max-w-[1500px] min-[1800px]:text-[35px]">
        <p className="md:float-left md:w-1/2 md:pr-5">{t("Office of Fine Signals is an independent design and technology studio.")}</p>
        <p className="mt-3 md:float-left md:mt-0 md:w-1/2 md:pl-5">{t("We shape useful, digitally native brands for culture and commerce.")}</p>
      </div>

      <div className="fixed right-5 top-5 z-50 whitespace-nowrap text-right md:right-10 md:top-10">
        <nav id="menu" aria-label={t("Primary")} className={`${open ? "inline" : "hidden"} align-middle`}>
          {NAV.map((n) => (
            <a key={n.label} href={n.href} onClick={() => setOpen(false)} className="mr-1 inline-flex h-12 items-center rounded-full bg-white px-[30px] text-base">
              {t(n.label)}
            </a>
          ))}
        </nav>
        <div role="group" aria-label={t("Language")} className="inline-flex h-12 items-center rounded-full bg-white p-1 align-middle">
          {(["en", "zh"] as const).map((l) => (
            <button key={l} type="button" className="lang-btn" data-lang={l} aria-pressed={lang === l} onClick={() => setLang(l)}>
              {l === "en" ? "EN" : "中文"}
            </button>
          ))}
        </div>
        <button
          id="menu-button"
          type="button"
          aria-label={t("Menu")}
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((o) => !o)}
          className={`ml-1 inline-grid size-12 place-items-center rounded-full align-middle transition-colors duration-300 ${open ? "bg-black text-white" : "bg-white text-ink"}`}
        >
          {open ? (
            <X size={22} strokeWidth={1.5} />
          ) : (
            <svg width="20" height="10" viewBox="0 0 20 10" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M1 1h18M1 9h18" />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
}

/* ---------- work wall ---------- */

function Wall() {
  const t = useT();
  const ref = useRef<HTMLElement>(null);

  // lime highlighter sweeps in once per label
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    ref.current?.querySelectorAll(".mark").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <main id="work" ref={ref} className="wall mt-px">
      {/* 1 */}
      <Cell place="md:col-span-2 md:row-span-3 xl:[grid-column:1/span_2] xl:[grid-row:1/span_3]">
        <div className={SLOT}>
          <div className="media grid aspect-square place-items-center rounded-[10px] bg-[#ebebeb]" style={media("80%", "84%")}>
            <svg className="sway w-[40%]" viewBox="0 0 100 100" aria-hidden="true">
              <path d="M14 54a36 36 0 0 1 72 0z" fill="#000" />
              <rect x="14" y="62" width="72" height="10" fill="#000" />
              <circle cx="50" cy="86" r="8" fill="#000" />
            </svg>
          </div>
        </div>
        <Caption type="Identity and website for a knitwear label" client="Halden Knit Co." />
      </Cell>

      {/* 2 */}
      <Cell place="overflow-hidden md:col-span-4 md:row-span-3 xl:[grid-column:3/span_4] xl:[grid-row:1/span_3]">
        <motion.img
          {...fadeIn}
          src="https://picsum.photos/id/40/1642/936"
          alt={t("Close-up of a cat's nose and whiskers")}
          className="aspect-[821/468] w-full object-cover md:aspect-auto md:h-[76%]"
        />
        <div className="mt-auto">
          <Caption type="Ceramics and homeware website" client="Ostra Kiln" />
        </div>
      </Cell>

      {/* 3 */}
      <Cell place="md:col-span-4 md:row-span-4 xl:[grid-column:1/span_4] xl:[grid-row:4/span_4]">
        <div className={SLOT}>
          <div className="media aspect-square" style={media("72%", "80%")}>
            <svg viewBox="0 0 300 300" className="h-full w-full" role="img" aria-label={t("Glazed stone stack sculpture")}>
              <defs>
                <radialGradient id="glaze" cx="35%" cy="30%" r="75%">
                  <stop offset="0" stopColor="#ffffff" />
                  <stop offset="0.6" stopColor="#e2e2e2" />
                  <stop offset="1" stopColor="#a8a8a8" />
                </radialGradient>
                <radialGradient id="ground" cx="50%" cy="50%" r="50%">
                  <stop offset="0" stopColor="#000" stopOpacity="0.18" />
                  <stop offset="1" stopColor="#000" stopOpacity="0" />
                </radialGradient>
              </defs>
              <ellipse cx="150" cy="266" rx="100" ry="12" fill="url(#ground)" />
              <ellipse cx="150" cy="226" rx="80" ry="38" fill="url(#glaze)" />
              <ellipse cx="144" cy="164" rx="58" ry="30" fill="url(#glaze)" />
              <ellipse cx="154" cy="114" rx="40" ry="22" fill="url(#glaze)" />
              <circle cx="150" cy="76" r="18" fill="url(#glaze)" />
            </svg>
          </div>
        </div>
        <Caption type="Website" client="Harbour Museum of Making" />
      </Cell>

      {/* 4 */}
      <LabelCell
        id="jobs"
        href="#jobs"
        place="md:col-span-3 md:row-span-2 xl:[grid-column:5/span_3] xl:[grid-row:4/span_2]"
        label="Motion designers wanted"
        button="Read the brief →"
      />

      {/* 5 */}
      <Cell place="md:col-span-3 md:row-span-4 xl:[grid-column:5/span_3] xl:[grid-row:6/span_4]">
        <div className={SLOT}>
          <div className="media mock flex flex-col overflow-hidden rounded-[10px] bg-white text-[#333333]" style={media("66%", "84%", { aspectRatio: "404/623" })}>
            <div className="relative h-[11%] shrink-0 px-[6%] pt-[3.6%]">
              <span className="font-[560] tracking-[-0.02em]" style={cq(6)}>
                HALYARD<span className="font-normal">radio</span>
              </span>
              <span className="absolute right-[6%] top-1/2 flex -translate-y-1/2 items-center gap-[4cqw]" aria-hidden="true">
                <Search size={14} />
                <Menu size={16} />
              </span>
            </div>
            <motion.img {...fadeIn} src="https://picsum.photos/id/192/808/600" alt={t("Silhouettes of people in a tall glass hall")} className="h-[34%] w-full shrink-0 object-cover" />
            <div className="relative flex-1 pl-[20%] pr-[8%] pt-[8%]">
              <span className="absolute left-[7%] top-[8%] tracking-[0.2em] [writing-mode:vertical-rl]" style={cq(3)}>
                {t("IN BRIEF")}
              </span>
              <p className="uppercase leading-[1.05]" style={cq(7)}>
                {t("Late-night radio for people who work while the city sleeps")}
              </p>
              <span className="mt-[8%] inline-flex items-center gap-[2cqw] bg-[#f5fcb8] px-[4cqw] py-[2.5cqw] tracking-[0.15em]" style={cq(3)}>
                {t("LISTEN NOW")} <ChevronRight size={10} />
              </span>
            </div>
          </div>
        </div>
        <Caption type="Website" client="Halyard Radio" />
      </Cell>

      {/* 6 */}
      <Cell place="md:col-span-3 md:row-span-3 xl:[grid-column:1/span_3] xl:[grid-row:8/span_3]">
        <div className={SLOT}>
          <div className="media mock flex flex-col overflow-hidden rounded-[10px] bg-[#ff8a5c] p-[7%]" style={media("38%", "62%", { aspectRatio: "236/418" })}>
            <p style={cq(5)}>{t("14 March 2026")}</p>
            <p className="mt-[5%] leading-[1.1]" style={cq(11)}>
              {t("How to start a ceramics practice from scratch")}
            </p>
            <div className="mt-[6%] flex w-max gap-[3cqw]" style={cq(5.4)}>
              {["Clay", "Glaze"].map((tag) => (
                <span key={tag} className="rounded-full bg-white px-[5cqw] py-[2cqw]">
                  {t(tag)}
                </span>
              ))}
            </div>
            <motion.img {...fadeIn} src="https://picsum.photos/id/64/440/400" alt={t("Woman in sunglasses holding wild daisies in a field")} className="mt-[7%] min-h-0 w-full flex-1 object-cover" />
          </div>
        </div>
        <Caption type="Website" client="Northfield School of Craft" />
      </Cell>

      {/* 7 */}
      <Cell place="md:col-span-3 md:row-span-3 xl:[grid-column:4/span_3] xl:[grid-row:10/span_3]">
        <div className={SLOT}>
          <div className="media mock flex flex-col bg-white p-[6%]" style={media("48%", "66%", { aspectRatio: "295/418" })}>
            <motion.img {...fadeIn} src="https://picsum.photos/id/78/520/440" alt={t("Carved wooden doorway in an old stone facade")} className="h-[62%] w-full object-cover" />
            <div className="mt-[7%] flow-root">
              <p className="float-left w-[42%] font-serif font-bold uppercase leading-[1.05] tracking-[0.04em]" style={cq(6)}>
                Ashby &amp; Rowe
              </p>
              <div className="ml-[48%] space-y-[2cqw] pt-[1cqw]" aria-hidden="true">
                {["w-full", "w-[90%]", "w-[95%]", "w-[60%]"].map((w) => (
                  <div key={w} className={`h-[1.6cqw] ${w} bg-[#33353a]/50`} />
                ))}
                <div className="h-[1.2cqw] w-[45%] bg-[#33353a]/25" />
              </div>
            </div>
          </div>
        </div>
        <Caption type="Property compliment slip" client="Ashby & Rowe" />
      </Cell>

      {/* 8 */}
      <LabelCell
        href="#jobs"
        place="md:col-span-3 md:row-span-2 xl:[grid-column:1/span_3] xl:[grid-row:11/span_2]"
        label="Looking for a studio residency?"
        button="Apply now →"
      />

      {/* 9 */}
      <Cell place="overflow-hidden md:col-span-5 md:row-span-2 xl:[grid-column:1/span_5] xl:[grid-row:13/span_2]">
        <motion.div
          {...fadeIn}
          role="img"
          aria-label={t("A mountain road, repeated three times")}
          className="relative ml-auto w-full rounded-bl-[10px] bg-repeat-x md:w-[74%]"
          style={{ aspectRatio: "759/322", backgroundImage: "url(https://picsum.photos/id/191/506/644)", backgroundSize: "auto 100%" }}
        >
          <span className="absolute left-[24%] top-[8%] bg-[#ff5b14] px-2 py-1 text-[13px] font-[560] tracking-[0.06em] text-white">OKTO</span>
        </motion.div>
        <div className="mt-auto">
          <Caption type="Website" client="Okto Cycling Club" />
        </div>
      </Cell>

      {/* 10 */}
      <Cell place="md:col-span-3 md:row-span-3 xl:[grid-column:1/span_3] xl:[grid-row:15/span_3]">
        <div className={SLOT}>
          <div className="media mock flex aspect-square flex-col rounded-[10px] bg-[#c8f53c] p-[11%]" style={media("68%", "84%")}>
            <p className="leading-[1.06]" style={cq(8.6)}>
              {t("Announcing the first Paperhouse Reading Prize")}
            </p>
            <div className="relative mt-auto h-px w-full bg-[#33353a]/30">
              <span className="absolute -top-[3px] left-0 size-[7px] rounded-full bg-[#33353a]" />
            </div>
          </div>
        </div>
        <Caption type="Website design and build" client="Paperhouse Journal" />
      </Cell>

      {/* 11 */}
      <Cell place="md:col-span-2 md:row-span-2 xl:[grid-column:4/span_2] xl:[grid-row:15/span_2]">
        <div className="flex flex-1 items-center justify-center px-5 pt-5 md:pt-[40px]">
          <div className="media grid aspect-square place-items-center bg-black" style={media("59%", "60%")}>
            <svg className="w-[46%]" viewBox="0 0 100 100" role="img" aria-label={t("Ferro Goods monogram")}>
              <path d="M22 84V42a24 24 0 0 1 24-24h34v20H48a6 6 0 0 0-6 6v40z" fill="#fff" />
              <rect x="42" y="50" width="30" height="14" fill="#fff" />
            </svg>
          </div>
        </div>
        <Caption type="E-commerce website" client="Ferro Goods" />
      </Cell>

      {/* 12 */}
      <Cell place="md:col-span-3 md:row-span-4 xl:[grid-column:4/span_3] xl:[grid-row:17/span_4]">
        <div className={SLOT}>
          <div className="media mock relative flex flex-col rounded-[10px] bg-white p-[8%]" style={media("71%", "84%", { aspectRatio: "437/623" })}>
            <p className="font-serif leading-[1.1]" style={cq(7.6)}>
              {t("Look slowly, together.")}
            </p>
            <p className="mt-[3%]" style={cq(3.2)}>
              {t("→ Visit the collection")}
            </p>
            <div className="mt-[8%] grid aspect-square w-full place-items-center bg-[#e9e3d6]" role="img" aria-label={t("Painting of three nested circles")}>
              <div className="grid size-[72%] place-items-center rounded-full bg-[#f2a65a]">
                <div className="grid size-[62%] place-items-center rounded-full bg-[#f6e7b4]">
                  <div className="size-[46%] rounded-full bg-[#e8553d]" />
                </div>
              </div>
            </div>
            <div className="relative mt-[6%]">
              <p className="font-serif" style={cq(3.4)}>
                Ines Marlow
              </p>
              <p className="font-serif italic" style={cq(3.4)}>
                {t("Study in Three Circles, 1974")}
              </p>
              <span className="absolute right-0 top-1/2 flex -translate-y-1/2 gap-[2cqw]" aria-hidden="true">
                <span className="grid size-[7cqw] place-items-center rounded-full border border-[#33353a]">
                  <Search size={10} />
                </span>
                <span className="grid size-[7cqw] place-items-center rounded-full border border-[#33353a]">
                  <Menu size={10} />
                </span>
              </span>
            </div>
          </div>
        </div>
        <Caption type="Art foundation website" client="The Wren Collection" />
      </Cell>

      {/* 13 */}
      <Cell place="overflow-hidden md:col-span-3 md:row-span-2 xl:[grid-column:1/span_3] xl:[grid-row:18/span_2]">
        <div className="grid aspect-square w-full place-items-center rounded-bl-[10px] bg-[#efebe4] md:ml-auto md:w-[52%]">
          <svg className="w-[42%]" viewBox="0 0 100 100" fill="none" stroke="#33353a" strokeWidth="2.4" strokeLinejoin="round" role="img" aria-label={t("Line drawing of a desk lamp")}>
            <path d="M30 88h40M50 88V70M50 70l-18-26M32 44l20-18" />
            <path d="M48 22l16 16-6 6-16-16z" />
            <path d="M58 40l12 12" />
            <circle cx="32" cy="44" r="3" />
            <circle cx="50" cy="70" r="3" />
          </svg>
        </div>
        <div className="mt-auto">
          <Caption type="Real estate website" client="Field & Hearth" />
        </div>
      </Cell>

      {/* 14 */}
      <Cell place="md:col-span-3 md:row-span-4 xl:[grid-column:1/span_3] xl:[grid-row:20/span_4]">
        <div className={SLOT}>
          <div className="media mock relative flex flex-col bg-white p-[6%]" style={media("69%", "84%", { aspectRatio: "423/623" })}>
            <span className="absolute right-[4%] top-[3%] grid size-[11cqw] place-items-center rounded-full bg-[#3ee6a8] font-[560]" style={cq(5.5)}>
              L
            </span>
            <div className="flex w-max gap-[5cqw]" style={cq(2.6)}>
              {[
                ["#6a8fe0", "£18"],
                ["#7fd08a", "£26"],
                ["#d9736b", "£34"],
              ].map(([c, p]) => (
                <span key={p} className="inline-flex items-center gap-[1.5cqw]">
                  <i className="size-[2.6cqw]" style={{ background: c }} />
                  {p}
                </span>
              ))}
            </div>
            <div className="mx-auto mt-[5%] w-[44%] border border-[#33353a]/30 py-[2cqw] text-center tracking-[0.2em]" style={cq(2.4)}>
              {t("STAGE")}
            </div>
            <div className="mt-[5%] grid flex-1 grid-cols-[repeat(19,minmax(0,1fr))] content-start gap-[0.7cqw]" aria-hidden="true">
              {SEATS.map((s, i) =>
                s === null ? <i key={i} /> : s === "" ? <i key={i} className="aspect-square border border-[#33353a]/25" /> : <i key={i} className="aspect-square" style={{ background: s }} />,
              )}
            </div>
          </div>
        </div>
        <Caption type="Website" client="Linden Concert Hall" />
      </Cell>

      {/* 15 */}
      <Cell place="md:col-span-4 md:row-span-3 xl:[grid-column:4/span_4] xl:[grid-row:21/span_3]">
        <div className={SLOT}>
          <div className="media mock flex flex-col rounded-[10px] bg-white p-[6%]" style={media("29%", "62%", { aspectRatio: "236/418" })}>
            <motion.img {...fadeIn} src="https://picsum.photos/id/312/440/460" alt={t("Honey dripping into a ceramic pot")} className="h-[56%] w-full object-cover" />
            <p className="mt-[6%]" style={cq(4.4)}>
              {t("Stories")}
            </p>
            <p className="mt-[3%] leading-[1.3]" style={cq(6.2)}>
              {t("How three potters found their first studio")}
            </p>
            <div className="mt-[6%] flex w-max gap-[2cqw]" style={cq(3.8)}>
              {["New makers", "Studios"].map((tag) => (
                <span key={tag} className="bg-[#f2f2f2] px-[3cqw] py-[1.5cqw]">
                  {t(tag)}
                </span>
              ))}
            </div>
          </div>
        </div>
        <Caption type="Website" client="Guild of Makers" />
      </Cell>

      {/* 16 */}
      <LabelCell
        href="#work"
        place="md:col-span-3 md:row-span-3 xl:[grid-column:1/span_3] xl:[grid-row:24/span_3]"
        label="See every project"
        button="All work →"
      />

      {/* 17 */}
      <Cell place="md:col-span-3 md:row-span-3 xl:[grid-column:4/span_3] xl:[grid-row:24/span_3]">
        <div className={SLOT}>
          <div className="media grid aspect-square place-items-center rounded-[10px] bg-[#5b2ef5]" style={media("68%", "84%")}>
            <svg className="spin-slow w-[46%]" viewBox="0 0 100 100" role="img" aria-label={t("The Kite Awards flower mark")}>
              <path
                d="M50 8a20 20 0 0 1 20 20 20 20 0 0 1 22 22 20 20 0 0 1-22 22 20 20 0 0 1-20 20 20 20 0 0 1-20-20A20 20 0 0 1 8 50a20 20 0 0 1 22-22A20 20 0 0 1 50 8z"
                fill="#ff5b14"
              />
            </svg>
          </div>
        </div>
        <Caption type="Branding" client="The Kite Awards" />
      </Cell>

      <Ticker />
    </main>
  );
}

/* ---------- ticker ---------- */

function Ticker() {
  const t = useT();
  const word = "ticker-word whitespace-nowrap pl-10 pr-12 text-[56px] font-[560] leading-[0.93] md:text-[100px]";
  const half = (hidden: boolean) =>
    [0, 1].flatMap((k) => [
      <li key={`w${hidden}${k}`} className={word} aria-hidden={hidden || undefined}>
        {t("Motion designers wanted")}
      </li>,
      <li key={`b${hidden}${k}`} className="pr-10" aria-hidden={hidden || undefined}>
        <a href="#jobs" tabIndex={hidden ? -1 : undefined} className={`${BLACK_BUTTON} whitespace-nowrap`}>
          {t("Apply here")}
        </a>
      </li>,
    ]);
  return (
    <div className="col-span-full overflow-hidden bg-mint py-[30px] xl:[grid-row:27]">
      <ul className="ticker flex w-max items-center">
        {half(false)}
        {half(true)}
      </ul>
    </div>
  );
}

/* ---------- footer ---------- */

function Footer() {
  const t = useT();
  return (
    <footer id="contact" className="mt-px flex flex-col gap-px">
      <div className="rounded bg-cell px-5 pb-10 pt-5 md:px-10 md:py-[60px]">
        <div className="flex flex-col gap-5 md:flex-row md:gap-0">
          <h2 className="text-base font-normal leading-[1.4] tracking-[0.03em] md:w-[45%] md:text-[18px]">{t("Clients span culture, craft and commerce")}</h2>
          <p className="text-base leading-[1.4] md:w-[55%] md:text-[18px]">{t(CLIENTS)}</p>
        </div>
      </div>
      <div className="flex flex-col gap-12 rounded bg-cell px-5 py-5 md:min-h-[497px] md:flex-row md:gap-0 md:px-10 md:py-[60px]">
        <div className="flex flex-col text-base leading-[1.4] md:w-[45%] md:text-[18px]">
          <p>{t("Contact")}</p>
          <a href="#contact" className="mt-6 w-max">
            hello@finesignals.studio
          </a>
          <a href="#contact" className="w-max">
            +44 (0)20 7946 0321
          </a>
          <p className="mt-6">{t("Unit 4, 19 Ropewalk Yard")}</p>
          <p>{t("Bristol")}</p>
          <p>BS1 6QF</p>
          <p>{t("United Kingdom")}</p>
          <p className="mt-12 text-[56px] font-[560] leading-none tracking-[-0.02em] md:mt-auto md:text-[96px]">FineSignals</p>
        </div>
        <div className="flex flex-col text-base leading-[1.4] md:w-[55%] md:text-[18px]">
          <p>{t("Newsletter")}</p>
          <form className="mt-6 flex items-end gap-5" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder={t("Email address")}
              aria-label={t("Email address")}
              className="min-w-0 flex-1 border-b border-ink bg-transparent pb-2.5 text-base placeholder:text-[#33353a]/50 focus:outline-none md:text-[18px]"
            />
            <button type="submit" className="pb-2.5 text-base md:text-[18px]">
              {t("Submit")}
            </button>
          </form>
          <p className="mt-10">{t("Links")}</p>
          <div className="mt-6 flex w-full">
            <ul className="w-[186px]">
              <li><a href="#work">{t("Work")}</a></li>
              <li><a href="#contact">{t("About")}</a></li>
              <li><a href="#jobs">{t("Jobs")}</a></li>
            </ul>
            <ul className="w-[186px]">
              <li><a href="#contact">Instagram</a></li>
              <li><a href="#contact">LinkedIn</a></li>
            </ul>
          </div>
          <p className="mt-12 md:mt-auto">{t("© Office of Fine Signals 2026")}</p>
        </div>
      </div>
    </footer>
  );
}

/* ---------- page ---------- */

function Page() {
  const t = useT();
  return (
    <div className="min-h-screen bg-page font-sans text-ink">
      <a className="skip" href="#work">
        {t("Skip to main content")}
      </a>
      <a className="skip" href="#menu-button">
        {t("Skip to primary navigation")}
      </a>
      <div className="p-px">
        <Header />
        <Wall />
        <Footer />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <LangProvider>
      <Page />
    </LangProvider>
  );
}
