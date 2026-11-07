/* index.css
Google Fonts: https://fonts.googleapis.com/css2?family=Inter:wght@400..700&family=JetBrains+Mono:wght@400;500&family=Noto+Sans+SC:wght@400;500;700&display=swap

@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-ink: #001d21;
  --color-accent: var(--accent);
}
@property --accent { syntax: "<color>"; inherits: true; initial-value: #fb8569; }
@property --n { syntax: "<integer>"; inherits: false; initial-value: 0; }
html, body { background: #ffffff; overflow-x: clip; -webkit-font-smoothing: antialiased; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] h1, html[lang="zh-CN"] h2, html[lang="zh-CN"] .display { line-height: 1.3; font-weight: 500; }

.dot-grid { background-image: radial-gradient(circle, var(--accent) 1px, transparent 1.5px); background-size: 16px 16px; background-position: 8px 8px; }
.dot-grid-soft { position: relative; }
.dot-grid-soft::before { content: ""; position: absolute; inset: 0; background-image: radial-gradient(circle, var(--accent) 1px, transparent 1.5px); background-size: 16px 16px; background-position: 8px 8px; opacity: .45; pointer-events: none; }
.dot-grid-soft > * { position: relative; }

.brackets { position: relative; }
.brackets::before, .brackets::after { content: ""; position: absolute; top: 0; bottom: 0; width: 7px; border: 1.5px solid currentColor; pointer-events: none; }
.brackets::before { left: 0; border-right: 0; }
.brackets::after { right: 0; border-left: 0; }
.nav-link::before { content: "[\00a0"; opacity: 0; transition: opacity 150ms; }
.nav-link::after { content: "\00a0]"; opacity: 0; transition: opacity 150ms; }
.nav-link:hover::before, .nav-link:hover::after, .nav-link.is-active::before, .nav-link.is-active::after { opacity: 1; }
.lang-btn { font-size: 16px; line-height: 1; padding: 5px 6px; transition: background-color 150ms, color 150ms; }
.lang-btn[aria-pressed="true"] { background: var(--accent); color: #001d21; }

.row-fill { position: relative; isolation: isolate; transition: color 240ms cubic-bezier(.55,.045,.37,.96); }
.row-fill::before { content: ""; position: absolute; inset: 0; z-index: -1; background: var(--accent); clip-path: polygon(0 100%, 100% 100%, 100% 100%, 0 100%); transition: clip-path 240ms cubic-bezier(.55,.045,.37,.96); }
.row-fill:hover { color: #001d21; }
.row-fill:hover::before { clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%); }

@keyframes swipe-up { from { clip-path: inset(100% -5% -30% -5%); transform: translateY(30%); } to { clip-path: inset(-20% -5% -30% -5%); transform: none; } }
.swipe-load > span { display: block; animation: swipe-up .8s cubic-bezier(.77,0,.18,1) both; }
.swipe-load > span:nth-child(2) { animation-delay: .12s; }
.swipe > span { display: block; clip-path: inset(100% -5% -30% -5%); transform: translateY(30%); transition: clip-path .8s cubic-bezier(.77,0,.18,1), transform .8s cubic-bezier(.77,0,.18,1); }
.swipe > span:nth-child(2) { transition-delay: .12s; }
.swipe.in > span { clip-path: inset(-20% -5% -30% -5%); transform: none; }
.fade-late { animation: fade-in .6s ease-out .3s both; }
@keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }

.digit { counter-reset: n var(--n); transition: --n 2s cubic-bezier(.2,.8,.3,.97); }
.digit::after { content: counter(n); }
.in .digit { --n: var(--to); }
.odo-col { display: inline-block; height: 1em; overflow: hidden; vertical-align: top; text-align: center; font-variant-numeric: tabular-nums; }
.odo-strip { display: block; transition: transform 2s cubic-bezier(.2,.8,.3,.97); }
.odo-strip > span { display: block; height: 1em; }
.in .odo-strip { transform: translateY(calc(var(--d) * -1em)); }
.in .odo-col:nth-child(2) .odo-strip { transition-delay: .15s; }
.in .odo-col:nth-child(3) .odo-strip { transition-delay: .3s; }

.tab-fill { transform: scaleX(0); transform-origin: left; }
.tab-fill.is-running { animation: tab-progress 5s linear forwards; }
@keyframes tab-progress { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
  .swipe > span { clip-path: none; transform: none; }
}

*/
import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { motion, useInView } from "motion/react";
import { ArrowUpRight, Instagram, Linkedin, Play, Twitter } from "lucide-react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Cairnfield · The Year Tallied 2025": "Cairnfield · 2025 年度盘点",
  "Language": "语言",
  "2025 in review": "2025 年度回顾",
  "Intro": "开篇",
  "Numbers": "数据",
  "Launches": "发布",
  "Summit": "峰会",
  "Ahead": "展望",
  "Careers": "加入我们",
  "The Year": "年度",
  "Tallied": "盘点",
  "Mapping": "绘出",
  "New Ground": "新的版图",
  "Twelve months of building": "回看 Cairnfield",
  "at Cairnfield, in review": "埋头建设的十二个月",
  "Numbers & signals": "数据与信号",
  "Part [01]": "第 [01] 部分",
  "Part [02]": "第 [02] 部分",
  "Part [03]": "第 [03] 部分",
  "Part [04]": "第 [04] 部分",
  "Cairnfield": "Cairnfield",
  "in figures": "数字里的一年",
  "2025 was a year of compounding for Cairnfield. We kept laying down the rails that move capital between founders, funds and the people who back them.": "2025 年，Cairnfield 在复利中成长。我们继续铺设资金流动的轨道，连接创始人、基金，以及支持他们的出资人。",
  "We pushed on two fronts: sharpening the products our customers already rely on, and shipping new software for every seat at the private-markets table.": "这一年我们同时推进两件事：把客户每天依赖的产品打磨得更好，并为私募市场里的每一个角色推出新的软件。",
  "Total capital on platform": "平台资金总额",
  "Capital under": "托管管理",
  "administration": "资产规模",
  "Companies backed in 2025": "2025 年获投公司",
  "“From first-time angels to century-old endowments, the people on our platform have never been more varied — or more ambitious.”": "“从第一次出手的天使投资人，到百年历史的捐赠基金，平台上的用户从未如此多元，也从未如此雄心勃勃。”",
  "Priya Ramanathan, Head of LP Partnerships": "Priya Ramanathan，LP 合作负责人",
  "“Every release this year started with a conversation with a fund manager who was tired of spreadsheets.”": "“今年的每一次发布，都始于和一位受够了电子表格的基金经理的一次长谈。”",
  "Owen Halloran, Director of Product": "Owen Halloran，产品总监",
  "“We measure the year in founders funded, not features shipped. Both numbers went up.”": "“我们用获投的创始人数量来衡量这一年，而不是上线了多少功能。好在两个数字都涨了。”",
  "Maya Okonjo, Chief Operating Officer": "Maya Okonjo，首席运营官",
  "What we shipped": "这一年",
  "this year": "我们发布了什么",
  "In 2025 the team shipped 212 product releases. For the first time we also launched seven standalone tools built for funds of every size and structure.": "2025 年，团队共完成 212 次产品发布；我们也第一次推出了七款独立工具，适配各种规模和架构的基金。",
  "Each launch came from the same place: listening to venture and growth firms, founders and LPs, then removing one more manual step from their week.": "每一次发布都出自同一个起点：倾听创投与成长基金、创始人和 LP 的声音，再从他们的一周里拿掉一个手工步骤。",
  "[ Launches ]": "[ 次发布 ]",
  "Investor Hub : a branded home for every LP update": "Investor Hub：为每一份 LP 报告打造品牌主页",
  "Ledgerbot : AI bookkeeping that reads your inbox": "Ledgerbot：读懂收件箱的 AI 记账助手",
  "Vault : permissioned file rooms for your next raise": "Vault：为下一轮募资准备的权限文件室",
  "Onramp : guided LP onboarding in minutes": "Onramp：几分钟完成 LP 引导入驻",
  "Reserve : one view of every capital account": "Reserve：一屏看清所有资本账户",
  "Forecast : scenario planning for fund portfolios": "Forecast：基金组合的情景推演",
  "Ask Cap : a chat assistant for your cap table": "Ask Cap：股权结构表的对话助手",
  "Reconcile : AI checks for cap table drift": "Reconcile：用 AI 核对股权表偏差",
  "Grant Flow : issue options in a few clicks": "Grant Flow：点几下就能发放期权",
  "Tax document tracker for limited partners": "LP 税务文件追踪",
  "Back office for management companies : books, payroll & tax": "管理公司后台：账务、薪酬与税务",
  "Faster SPV setup and LP transfers": "更快的 SPV 设立与 LP 份额转让",
  "Deal review checklists for follow-on rounds": "跟投轮次的交易审查清单",
  "And plenty more…": "还有更多……",
  "[Investor relations]": "[投资者关系]",
  "[Portfolio ops]": "[组合运营]",
  "[Treasury]": "[资金管理]",
  "[Equity]": "[股权管理]",
  "[Fund services]": "[基金服务]",
  "Open": "打开",
  "“Working here feels like running a small company inside a big one — real ownership, sharp colleagues and customers who keep us honest.”": "“在这里工作，就像在大公司里经营一家小公司：真正的主人翁感，敏锐的同事，还有让我们保持清醒的客户。”",
  "Lena Voss, Engineering Lead": "Lena Voss，工程负责人",
  "“The best part of the year was watching a tool we sketched in March become something three thousand funds use every week.”": "“这一年最棒的时刻，是看着三月份还只是草图的工具，变成三千家基金每周都在用的产品。”",
  "Darius Cole, Design Lead": "Darius Cole，设计负责人",
  "Cairnfield Summit": "Cairnfield 峰会",
  "Our annual gathering": "一年一度的聚会",
  "Our ninth annual Summit nearly doubled in size, bringing roughly 4,800 fund managers, LPs and founders together.": "第九届年度峰会规模接近翻倍，汇聚了约 4,800 位基金经理、LP 和创始人。",
  "For the first time we streamed every session live from our Brooklyn studio, with 25+ guest speakers — institutional allocators, emerging managers, AI founders and long-time partners.": "我们第一次从布鲁克林的演播室全程直播每一场分享，25 位以上的嘉宾里，有机构配置人、新锐基金经理、AI 创始人，也有多年的合作伙伴。",
  "Watch the replay": "观看回放",
  "Opening keynote": "开幕主题演讲",
  "Where fund operations quietly lose money": "基金运营在哪些地方悄悄亏钱",
  "How LPs read a first-time fund deck": "LP 如何看首支基金的路演材料",
  "You closed a fund in a down market. Now what?": "在下行市场募完了基金，接下来呢？",
  "[June Alcott, CEO]": "[June Alcott，CEO]",
  "[Northwind VC, Bramble Capital, Oakrest]": "[Northwind VC、Bramble Capital、Oakrest]",
  "[Harbor LP, Fenway Trust, Alder & Co]": "[Harbor LP、Fenway Trust、Alder & Co]",
  "[Glasswing Fund, Tideline, Meridian Seed]": "[Glasswing Fund、Tideline、Meridian Seed]",
  "Play": "播放",
  "Partners": "合作伙伴",
  "Leading private-market service firms — fund administrators, auditors, law firms and banks — plug straight into Cairnfield, so your operations run through the providers you already trust.": "基金管理人、审计机构、律所和银行等私募市场服务商直接接入 Cairnfield，让你的运营继续交给已经信任的伙伴。",
  "Become a partner": "成为合作伙伴",
  "See open roles": "查看在招职位",
  "The Cairnfield suite": "Cairnfield 产品家族",
  "Explore more": "进一步了解",
  "of Cairnfield": "Cairnfield",
  "Fund Administration": "基金行政管理",
  "Full back-office support for venture funds, rolling funds and syndicates — 60+ services in one place.": "为创投基金、滚动基金和联合投资提供完整后台支持，60 多项服务一站搞定。",
  "Private Markets Toolkit": "私募市场工具箱",
  "Standalone software for venture and private equity teams at any stage, with any administrator.": "面向各阶段创投与私募股权团队的独立软件，搭配任何基金管理人都能用。",
  "Cap Table Software": "股权管理软件",
  "Equity management built for fast-growing companies.": "为快速成长的公司打造的股权管理工具。",
  "[ Cairnfield · 2025 in review ]": "[ Cairnfield · 2025 年度回顾 ]",
  "[Say hello]": "[打个招呼]",
  "Terms": "条款",
  "Privacy": "隐私",
  "Disclosures": "披露",
  "Cookie settings": "Cookie 设置",
  "© 2026 Cairnfield Advisors LLC": "© 2026 Cairnfield Advisors LLC",
  "Figures are as of December 31, 2025 and are illustrative. “Capital on platform” means the total amount deployed by fund managers using Cairnfield software and does not represent assets held by Cairnfield. Quotes reflect the personal views of employees and are not investment advice or an endorsement of any service.": "数据截至 2025 年 12 月 31 日，仅作示意。“平台资金总额”指使用 Cairnfield 软件的基金经理所部署的资金总额，并不代表 Cairnfield 持有的资产。引言仅代表员工个人观点，不构成投资建议，也不代表对任何服务的背书。"
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
function useT(): T {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
}

const accentStyle = (accent: string) => ({ "--accent": accent }) as CSSProperties;
const SALMON = "#fb8569";
const LAVENDER = "#9b99ff";
const LIME = "#f4fcc0";

const reveal = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, ease: [0.2, 0.8, 0.3, 0.97] as const },
};

const H2 = "text-[28px] font-[550] leading-[1.1] md:text-[45px]";
const P = "mt-6 text-[15px] leading-[1.25] md:mt-8 md:max-w-[480px] md:pl-[42px] md:text-[20px]";
const P2 = "mt-5 text-[15px] leading-[1.25] md:max-w-[480px] md:pl-[42px] md:text-[20px]";
const RULE = "flex items-center justify-between border-t border-accent pt-3 text-[11px] uppercase tracking-[0.08em] md:text-[13px]";
const ROW = "row-fill flex flex-col gap-3 border-b border-accent px-2 py-4 md:min-h-[96px] md:flex-row md:items-center md:justify-between md:gap-6 md:px-4 md:py-0";
const CARD = "reveal relative flex h-[346px] flex-col overflow-hidden rounded-[20px] border-2 border-accent md:h-[650px]";
const BTN = "brackets inline-flex items-center gap-2 px-4 py-2 text-[13px] uppercase tracking-[0.08em] transition-colors duration-[240ms] hover:bg-accent hover:text-ink";
const ICON = "brackets inline-flex size-[34px] items-center justify-center";
const DISP = "display text-[56px] font-[550] leading-none tracking-[-0.02em] md:text-[96px]";
const SUP = "ml-2 align-top font-mono text-[11px] font-normal tracking-[0.08em]";
const PCARD = "reveal flex flex-col gap-10 overflow-hidden rounded-[20px] border-2 border-accent p-6 md:flex-row md:items-center md:justify-between md:px-[110px] md:py-[72px]";

/* ---------- shared pieces ---------- */

function Swipe({ lines, className = "" }: { lines: [string, string]; className?: string }) {
  const t = useT();
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <h2 ref={ref} className={`swipe ${H2} ${inView ? "in" : ""} ${className}`}>
      <span>{t(lines[0])}</span>
      <span>{t(lines[1])}</span>
    </h2>
  );
}

function PartRule({ left, right }: { left: string; right: string }) {
  const t = useT();
  return (
    <div className={RULE}>
      <span>{t(left)}</span>
      <span>{t(right)}</span>
    </div>
  );
}

/** A motion card that also gets the class `in` once it is in view (starts CSS counters / odometer). */
function RevealBox({ className, children, ...rest }: { className: string; children: ReactNode; "aria-label"?: string }) {
  const [on, setOn] = useState(false);
  return (
    <motion.div {...reveal} onViewportEnter={() => setOn(true)} className={`${className} ${on ? "in" : ""}`} {...rest}>
      {children}
    </motion.div>
  );
}

const Digit = ({ to }: { to: number }) => <span className="digit" style={{ "--to": to } as CSSProperties} />;

function Row({ title, tag, icon, label, href }: { title: string; tag?: string; icon?: "open" | "play"; label?: string; href: string }) {
  const t = useT();
  return (
    <li className={ROW}>
      <span className="text-[16px] font-[550] leading-[1.15] md:text-[28px]">{t(title)}</span>
      {tag && (
        <span className="flex items-center gap-3 md:shrink-0">
          <span className="flex-1 font-mono text-[11px] uppercase tracking-[0.04em] md:flex-none">{t(tag)}</span>
          {icon && (
            <a href={href} aria-label={t(label ?? "Open")} className={ICON}>
              {icon === "open" ? <ArrowUpRight size={14} /> : <Play size={14} />}
            </a>
          )}
        </span>
      )}
    </li>
  );
}

function QuoteCard({ accent, slides }: { accent: string; slides: [string, string][] }) {
  const t = useT();
  const [cur, setCur] = useState(0);
  const [run, setRun] = useState(0); // bump to restart the fill animation
  const go = (i: number) => { setCur((i + slides.length) % slides.length); setRun((r) => r + 1); };
  return (
    <div className="mx-auto max-w-[1440px] px-4 py-[100px] text-accent md:px-12 md:py-[180px]" style={accentStyle(accent)}>
      <motion.div {...reveal} className="reveal rounded-[20px] border-2 border-accent px-6 pt-16 pb-10 md:px-[110px] md:py-[100px]">
        <div className="grid">
          {slides.map(([q, a], i) => (
            <blockquote key={q} className={`col-start-1 row-start-1 transition-[opacity,visibility] duration-[400ms] ${i === cur ? "" : "invisible opacity-0"}`}>
              <p className="-indent-[0.45em] text-[24px] font-[550] leading-[1.1] md:text-[45px]">{t(q)}</p>
              <cite className="mt-6 block text-[11px] not-italic uppercase tracking-[0.08em] md:mt-8 md:text-[13px]">{t(a)}</cite>
            </blockquote>
          ))}
        </div>
        <div role="tablist" className="mt-10 flex w-full gap-3 md:mt-12">
          {slides.map((_, i) => (
            <button key={i} role="tab" aria-selected={i === cur} onClick={() => go(i)} className="w-[84px] text-left text-[16px]">
              <span className="relative block h-[3px]">
                <span className="absolute inset-0 bg-accent opacity-30" />
                <span
                  key={i === cur ? `run-${run}` : "idle"}
                  className={`tab-fill absolute inset-0 bg-accent ${i === cur ? "is-running" : ""}`}
                  onAnimationEnd={() => i === cur && go(cur + 1)}
                />
              </span>
              <span className={`mt-3 block font-mono text-[11px] tracking-[0.08em] ${i === cur ? "" : "opacity-35"}`}>[ 0{i + 1} ]</span>
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

/* ---------- header ---------- */

const PARTS = ["intro", "numbers", "launches", "summit", "ahead"] as const;
const PART_ACCENT: Record<(typeof PARTS)[number], string> = { intro: SALMON, numbers: SALMON, launches: LAVENDER, summit: LIME, ahead: SALMON };

function Header() {
  const t = useT();
  const { lang, setLang } = useContext(LangContext);
  const [active, setActive] = useState<(typeof PARTS)[number]>("intro");
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setProgress(max > 0 ? Math.min(1, scrollY / max) : 0);
      let a: (typeof PARTS)[number] = "intro";
      for (const id of PARTS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) a = id;
      }
      setActive(a);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  const links: [string, (typeof PARTS)[number]][] = [["Intro", "intro"], ["Numbers", "numbers"], ["Launches", "launches"], ["Summit", "summit"], ["Ahead", "ahead"]];
  return (
    <header className="fixed inset-x-0 top-0 z-50 h-[50px] bg-ink text-accent" style={{ ...accentStyle(PART_ACCENT[active]), transition: "--accent .6s" } as CSSProperties}>
      <div className="flex h-full w-full items-center justify-between gap-6 px-4 text-[13px] uppercase tracking-[0.08em] md:px-12">
        <div className="flex items-center gap-3">
          <a href="#intro" className="flex items-center gap-2 text-[16px] font-[550] normal-case tracking-[-0.01em]">
            <svg viewBox="0 0 20 20" className="size-[18px]" fill="currentColor" aria-hidden="true"><rect x="6" y="2" width="8" height="4" rx="2" /><rect x="4" y="8" width="12" height="4" rx="2" /><rect x="2" y="14" width="16" height="4" rx="2" /></svg>
            <span>Cairnfield</span>
          </a>
          <span className="hidden opacity-60 sm:inline">/</span>
          <a href="#intro" className="hidden sm:inline">{t("2025 in review")}</a>
        </div>
        <nav className="hidden flex-1 items-center justify-around md:flex">
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} className={`nav-link transition-opacity ${active === id ? "is-active" : ""}`}>{t(label)}</a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <div role="group" aria-label={t("Language")} className="flex items-center gap-1 font-mono">
            <button type="button" data-lang="en" className="lang-btn" aria-pressed={lang === "en"} onClick={() => setLang("en")}><span className="text-[12px]">EN</span></button>
            <button type="button" data-lang="zh" className="lang-btn" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}><span className="text-[12px]">中文</span></button>
          </div>
          <a href="#ahead" className="bg-accent px-2 py-[4px] text-ink transition-colors">{t("Careers")}</a>
        </div>
      </div>
      <span className="absolute inset-x-0 bottom-0 h-px bg-accent opacity-20" />
      <span className="absolute bottom-0 left-0 h-px w-full origin-left bg-accent" style={{ transform: `scaleX(${progress})` }} />
    </header>
  );
}

/* ---------- parts ---------- */

function Intro() {
  const t = useT();
  return (
    <div id="intro" className="text-accent" style={accentStyle(SALMON)}>
      <div className="dot-grid-soft px-4 pt-[120px] pb-[96px] md:px-[max(48px,calc((100vw_-_1344px)/2))] md:pt-[160px] md:pb-[150px]">
        <h1 className="swipe-load text-[min(16.4vw,236px)] font-[550] leading-[0.84] tracking-[-0.02em]">
          <span>{t("The Year")}</span>
          <span>
            {t("Tallied")}
            <span className="fade-late ml-[0.25em] inline-block align-middle font-mono text-[13px] font-normal tracking-[0.08em] md:text-[32px]">[ 2025 ]</span>
          </span>
        </h1>
      </div>
      <div className="mx-auto max-w-[1440px] px-4 md:px-12">
        <div className="overflow-hidden rounded-[20px] border-2 border-accent">
          <div className="flex flex-col gap-4 p-5 md:flex-row md:items-start md:justify-between md:p-10">
            <Swipe lines={["Mapping", "New Ground"]} />
            <svg viewBox="0 0 60 60" className="hidden size-[60px] md:block" stroke="currentColor" strokeWidth="2" aria-hidden="true"><line x1="2" y1="58" x2="58" y2="2" /></svg>
            <Swipe lines={["Twelve months of building", "at Cairnfield, in review"]} className="md:text-right" />
          </div>
          <svg viewBox="0 0 1340 800" className="block h-auto w-full text-accent" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
<defs><pattern id="dots-h" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.4" fill="currentColor" stroke="none"/></pattern></defs>
<path d="M430 560 A240 240 0 0 1 910 560 Z" fill="currentColor" stroke="none"/>
<line x1="0" y1="560" x2="1340" y2="560"/>
<path d="M670 560 L250 800 M670 560 L1090 800" opacity=".45"/>
<path d="M150 260 L143.1 256 L143.1 146 L150 150 Z" fill="#001d21"/>
<path d="M150 260 L170.8 248 L170.8 138 L150 150 Z" fill="#001d21"/>
<path d="M150 150 L170.8 138 L163.9 134 L143.1 146 Z" fill="#001d21"/>
<circle cx="120" cy="200" r="20" fill="currentColor" stroke="none"/>
<path d="M330 700 L104.8 570 L104.8 320 L330 450 Z" fill="#001d21"/>
<path d="M330 700 L364.6 680 L364.6 430 L330 450 Z" fill="#001d21"/>
<path d="M330 700 L364.6 680 L364.6 430 L330 450 Z" fill="url(#dots-h)"/>
<path d="M330 450 L364.6 430 L139.5 300 L104.8 320 Z" fill="#001d21"/>
<path d="M140 520 L290 607 M140 548 L290 635 M140 576 L240 634" strokeWidth="10"/>
<path d="M470 600 L409.4 565 L409.4 495 L470 530 Z" fill="#001d21"/>
<path d="M470 600 L530.6 565 L530.6 495 L470 530 Z" fill="#001d21"/>
<path d="M470 530 L530.6 495 L470 460 L409.4 495 Z" fill="#001d21"/>
<path d="M640 800 L588 770 L588 540 L640 570 Z" fill="currentColor"/>
<path d="M640 800 L692 770 L692 540 L640 570 Z" fill="#001d21"/>
<path d="M640 800 L692 770 L692 540 L640 570 Z" fill="url(#dots-h)"/>
<path d="M640 570 L692 540 L640 510 L588 540 Z" fill="#001d21"/>
<path d="M760 640 L737.5 627 L737.5 357 L760 370 Z" fill="#001d21"/>
<path d="M760 640 L737.5 627 L737.5 357 L760 370 Z" fill="url(#dots-h)"/>
<path d="M760 640 L1019.8 490 L1019.8 220 L760 370 Z" fill="#001d21"/>
<path d="M760 370 L1019.8 220 L997.3 207 L737.5 357 Z" fill="#001d21"/>
<path d="M800 520 L800 600 M830 503 L830 583" strokeWidth="2"/>
<rect x="880" y="430" width="70" height="40" transform="skewY(-30) translate(0 510)" />
<path d="M1080 520 L1060.9 509 L1060.9 269 L1080 280 Z" fill="#001d21"/>
<path d="M1080 520 L1270.5 410 L1270.5 170 L1080 280 Z" fill="#001d21"/>
<path d="M1080 520 L1270.5 410 L1270.5 170 L1080 280 Z" fill="url(#dots-h)"/>
<path d="M1080 280 L1270.5 170 L1251.5 159 L1060.9 269 Z" fill="#001d21"/>
<path d="M1180 780 L1102.1 735 L1102.1 645 L1180 690 Z" fill="#001d21"/>
<path d="M1180 780 L1257.9 735 L1257.9 645 L1180 690 Z" fill="#001d21"/>
<path d="M1180 690 L1257.9 645 L1180 600 L1102.1 645 Z" fill="currentColor"/>
<path d="M90 800 L72.7 790 L72.7 730 L90 740 Z" fill="#001d21"/>
<path d="M90 800 L193.9 740 L193.9 680 L90 740 Z" fill="#001d21"/>
<path d="M90 740 L193.9 680 L176.6 670 L72.7 730 Z" fill="#001d21"/>
</svg>
        </div>
      </div>
    </div>
  );
}

function Numbers() {
  const t = useT();
  const line = <div className="my-3 h-[40px] w-[2px] bg-accent md:my-6 md:h-[90px]" />;
  const tile = (d: number) => <span className="inline-block w-[1.1em] border-l-2 border-accent py-[0.2em] text-center"><Digit to={d} /></span>;
  return (
    <div id="numbers" className="mx-auto max-w-[1440px] px-4 pt-[120px] text-accent md:px-12 md:pt-[180px]" style={accentStyle(SALMON)}>
      <PartRule left="Numbers & signals" right="Part [01]" />
      <div className="grid grid-cols-1 gap-8 pt-[60px] md:grid-cols-2">
        <div className="md:sticky md:top-[80px] md:self-start">
          <Swipe lines={["Cairnfield", "in figures"]} />
          <p className={P}>{t("2025 was a year of compounding for Cairnfield. We kept laying down the rails that move capital between founders, funds and the people who back them.")}</p>
          <p className={P2}>{t("We pushed on two fronts: sharpening the products our customers already rely on, and shipping new software for every seat at the private-markets table.")}</p>
        </div>
        <div className="flex flex-col gap-4 md:gap-5">
          <RevealBox className={`${CARD} items-center justify-center`}>
            <p className="font-mono text-[13px] tracking-[0.08em]">2025</p>
            {line}
            <div aria-label="$138B" className="whitespace-nowrap overflow-hidden rounded-[8px] border-2 border-accent font-mono text-[32px] font-medium leading-none md:text-[64px]">
              <span className="inline-block w-[1.1em] bg-accent py-[0.2em] text-center text-ink">$</span>{tile(1)}{tile(3)}{tile(8)}<span className="dot-grid inline-block w-[1.1em] border-l-2 border-accent py-[0.2em] text-center">B</span>
            </div>
            {line}
            <p className="text-center text-[13px] uppercase tracking-[0.08em] md:text-[20px]">{t("Total capital on platform")}</p>
          </RevealBox>
          <RevealBox className={CARD}>
            <div className="relative h-[48%] border-b-2 border-accent">
              <svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMax meet" className="absolute inset-x-0 bottom-0 h-full w-full text-accent" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
<defs><pattern id="dots-a" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.1" fill="currentColor" stroke="none"/></pattern></defs>
<path d="M24 300 A276 276 0 0 1 576 300 L536 300 A236 236 0 0 0 64 300 Z" fill="url(#dots-a)" stroke="none"/>
<path d="M24 300 A276 276 0 0 1 576 300"/>
<path d="M64 300 A236 236 0 0 1 536 300 Z" fill="currentColor" stroke="none"/>
</svg>
              <span className="absolute bottom-[6px] left-1/2 -translate-x-1/2 font-mono text-[10px] text-ink">[2025]</span>
            </div>
            <div className="flex flex-1 flex-col items-center justify-center">
              <p aria-label="$21.4B+" className="text-[44px] font-[550] leading-none md:text-[88px]">$<Digit to={2} /><Digit to={1} />.<Digit to={4} />B+</p>
              <p className="mt-3 text-center text-[13px] uppercase leading-[1.25] tracking-[0.08em] md:mt-4 md:text-[20px]"><span className="block">{t("Capital under")}</span><span className="block">{t("administration")}</span></p>
            </div>
          </RevealBox>
          <RevealBox className={CARD}>
            <div className="relative h-[48%] border-b-2 border-accent">
              <svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMax meet" className="absolute inset-x-0 bottom-0 h-full w-full text-accent" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
<defs><pattern id="dots-c" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="currentColor" stroke="none"/></pattern></defs>
<path d="M300 262 L246.3 231 L246.3 61 L300 92 Z" fill="#001d21"/>
<path d="M300 262 L246.3 231 L246.3 61 L300 92 Z" fill="url(#dots-c)"/>
<path d="M300 262 L353.7 231 L353.7 61 L300 92 Z" fill="#001d21"/>
<path d="M300 262 L353.7 231 L353.7 61 L300 92 Z" fill="url(#dots-c)"/>
<path d="M300 92 L353.7 61 L300 30 L246.3 61 Z" fill="currentColor"/>
<path d="M215 300 L161.3 269 L161.3 159 L215 190 Z" fill="#001d21"/>
<path d="M215 300 L161.3 269 L161.3 159 L215 190 Z" fill="url(#dots-c)"/>
<path d="M215 300 L268.7 269 L268.7 159 L215 190 Z" fill="#001d21"/>
<path d="M215 300 L268.7 269 L268.7 159 L215 190 Z" fill="url(#dots-c)"/>
<path d="M215 190 L268.7 159 L215 128 L161.3 159 Z" fill="currentColor"/>
<path d="M385 300 L331.3 269 L331.3 134 L385 165 Z" fill="#001d21"/>
<path d="M385 300 L331.3 269 L331.3 134 L385 165 Z" fill="url(#dots-c)"/>
<path d="M385 300 L438.7 269 L438.7 134 L385 165 Z" fill="#001d21"/>
<path d="M385 300 L438.7 269 L438.7 134 L385 165 Z" fill="url(#dots-c)"/>
<path d="M385 165 L438.7 134 L385 103 L331.3 134 Z" fill="currentColor"/>
</svg>
            </div>
            <div className="flex flex-1 flex-col items-center justify-center">
              <p aria-label="5,280" className="font-mono text-[48px] font-medium leading-none md:text-[96px]"><Digit to={5} />,<Digit to={2} /><Digit to={8} /><Digit to={0} /></p>
              <p className="mt-3 text-center text-[13px] uppercase tracking-[0.08em] md:mt-4 md:text-[20px]">{t("Companies backed in 2025")}</p>
            </div>
          </RevealBox>
        </div>
      </div>
    </div>
  );
}

const releases = (): [string, string | undefined, boolean][] => [
  ["Investor Hub : a branded home for every LP update", "[Investor relations]", true],
  ["Ledgerbot : AI bookkeeping that reads your inbox", "[Portfolio ops]", true],
  ["Vault : permissioned file rooms for your next raise", "[Investor relations]", true],
  ["Onramp : guided LP onboarding in minutes", "[Investor relations]", true],
  ["Reserve : one view of every capital account", "[Treasury]", true],
  ["Forecast : scenario planning for fund portfolios", "[Portfolio ops]", true],
  ["Ask Cap : a chat assistant for your cap table", "[Equity]", true],
  ["Reconcile : AI checks for cap table drift", "[Equity]", true],
  ["Grant Flow : issue options in a few clicks", "[Equity]", true],
  ["Tax document tracker for limited partners", "[Fund services]", false],
  ["Back office for management companies : books, payroll & tax", "[Fund services]", false],
  ["Faster SPV setup and LP transfers", "[Fund services]", false],
  ["Deal review checklists for follow-on rounds", "[Fund services]", false],
  ["And plenty more…", undefined, false],
];

function Launches() {
  const t = useT();
  return (
    <div id="launches" className="mx-auto max-w-[1440px] px-4 pt-[60px] text-accent md:px-12 md:pt-[120px]" style={accentStyle(LAVENDER)}>
      <PartRule left="Launches" right="Part [02]" />
      <div className="pt-[48px] md:w-1/2">
        <Swipe lines={["What we shipped", "this year"]} />
        <p className={P}>{t("In 2025 the team shipped 212 product releases. For the first time we also launched seven standalone tools built for funds of every size and structure.")}</p>
        <p className={P2}>{t("Each launch came from the same place: listening to venture and growth firms, founders and LPs, then removing one more manual step from their week.")}</p>
      </div>
      <RevealBox className="reveal relative mt-10 text-right md:mt-6 md:pr-[120px]">
        <div aria-label="212" className="inline-block text-[110px] font-[550] leading-none tracking-[-0.03em] md:text-[300px]">
          {[2, 1, 2].map((d, i) => (
            <span key={i} className="odo-col">
              <span className="odo-strip" style={{ "--d": d } as CSSProperties}>
                {Array.from({ length: 10 }, (_, n) => <span key={n}>{n}</span>)}
              </span>
            </span>
          ))}
        </div>
        <span className="absolute right-0 top-0 font-mono text-[11px] uppercase tracking-[0.08em] md:text-[13px]">{t("[ Launches ]")}</span>
      </RevealBox>
      <ul className="mt-10 border-t border-accent md:mt-12">
        {releases().map(([title, tag, icon]) => <Row key={title} title={title} tag={tag} icon={icon ? "open" : undefined} href="#launches" />)}
      </ul>
    </div>
  );
}

const talks = (): [string, string][] => [
  ["Opening keynote", "[June Alcott, CEO]"],
  ["Where fund operations quietly lose money", "[Northwind VC, Bramble Capital, Oakrest]"],
  ["How LPs read a first-time fund deck", "[Harbor LP, Fenway Trust, Alder & Co]"],
  ["You closed a fund in a down market. Now what?", "[Glasswing Fund, Tideline, Meridian Seed]"],
];

function Summit() {
  const t = useT();
  const rings = [100, 76, 58, 44, 32, 22];
  return (
    <div id="summit" className="mx-auto max-w-[1440px] px-4 pt-[60px] text-accent md:px-12 md:pt-[120px]" style={accentStyle(LIME)}>
      <PartRule left="Summit" right="Part [03]" />
      <div className="pt-[48px] md:w-1/2">
        <Swipe lines={["Cairnfield Summit", "Our annual gathering"]} />
        <p className={P}>{t("Our ninth annual Summit nearly doubled in size, bringing roughly 4,800 fund managers, LPs and founders together.")}</p>
        <p className={P2}>{t("For the first time we streamed every session live from our Brooklyn studio, with 25+ guest speakers — institutional allocators, emerging managers, AI founders and long-time partners.")}</p>
        <a href="#summit" className={`${BTN} mt-8 md:ml-[42px]`}>{t("Watch the replay")} <ArrowUpRight size={14} /></a>
      </div>
      <ul className="mt-12 border-t border-accent md:mt-16">
        {talks().map(([title, tag]) => <Row key={title} title={title} tag={tag} icon="play" label="Play" href="#summit" />)}
      </ul>
      <div className="dot-grid-soft -mx-4 mt-[100px] px-4 pt-[100px] md:-mx-12 md:mt-[140px] md:px-12 md:pt-[140px]">
        <div className="flex flex-col gap-4 md:gap-5">
          <motion.div {...reveal} className={PCARD}>
            <div className="md:w-[48%]">
              <h2 className={DISP}>{t("Partners")}<sup className={SUP}>[40+]</sup></h2>
              <p className="mt-5 text-[15px] leading-[1.3] md:text-[18px]">{t("Leading private-market service firms — fund administrators, auditors, law firms and banks — plug straight into Cairnfield, so your operations run through the providers you already trust.")}</p>
              <a href="#summit" className={`${BTN} mt-6`}>{t("Become a partner")} <ArrowUpRight size={14} /></a>
            </div>
            <div className="grid grid-cols-4 gap-5 self-center">
              {Array.from({ length: 12 }, (_, i) => <span key={i} className="block size-[44px] rounded-full border-2 border-accent md:size-[52px]" />)}
            </div>
          </motion.div>
          <motion.div {...reveal} className={PCARD}>
            <div className="md:w-[48%]">
              <h2 className={DISP}>{t("Careers")}<sup className={SUP}>[14]</sup></h2>
              <a href="#ahead" className={`${BTN} mt-6`}>{t("See open roles")} <ArrowUpRight size={14} /></a>
            </div>
            <div className="relative mx-auto size-[260px] md:mx-0 md:size-[340px]">
              {rings.map((d) => (
                <span key={d} className="absolute rounded-full border-2 border-accent" style={{ left: `calc(42% - ${d / 2}%)`, top: `calc(50% - ${d / 2}%)`, width: `${d}%`, height: `${d}%` }} />
              ))}
              <span className="absolute size-[28px] rounded-full bg-accent" style={{ left: "calc(36% - 14px)", top: "calc(50% - 14px)" }} />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

const suite = (): [string, string][] => [
  ["Fund Administration", "Full back-office support for venture funds, rolling funds and syndicates — 60+ services in one place."],
  ["Private Markets Toolkit", "Standalone software for venture and private equity teams at any stage, with any administrator."],
  ["Cap Table Software", "Equity management built for fast-growing companies."],
];

function Ahead() {
  const t = useT();
  const social = [
    { label: "LinkedIn", Icon: Linkedin },
    { label: "X", Icon: Twitter },
    { label: "Instagram", Icon: Instagram },
  ];
  return (
    <div id="ahead" className="mx-auto max-w-[1440px] px-4 pt-[120px] pb-6 text-accent md:px-12 md:pt-[180px]" style={accentStyle(SALMON)}>
      <PartRule left="The Cairnfield suite" right="Part [04]" />
      <Swipe lines={["Explore more", "of Cairnfield"]} className="mt-12" />
      <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
        {suite().map(([title, desc]) => (
          <a key={title} href="#ahead" className="group flex h-[240px] flex-col justify-between rounded-[20px] border-2 border-accent p-5 transition-colors duration-[240ms] hover:bg-accent hover:text-ink md:h-[340px] md:p-6">
            <span className={`${ICON} self-end`}><ArrowUpRight size={14} /></span>
            <span className="block">
              <span className="block text-[30px] font-[550] leading-[1.1] md:text-[45px]">{t(title)}</span>
              <span className="mt-3 block text-[14px] leading-[1.3] transition-[opacity,max-height] duration-[250ms] md:max-h-0 md:overflow-hidden md:opacity-0 md:group-hover:max-h-40 md:group-hover:opacity-100">{t(desc)}</span>
            </span>
          </a>
        ))}
      </div>
      <div className="mt-[100px] flex justify-end border-t border-accent pt-3 font-mono text-[11px] uppercase tracking-[0.08em] md:mt-[140px] md:text-[13px]">{t("[ Cairnfield · 2025 in review ]")}</div>
      <motion.p {...reveal} className="reveal display mt-[120px] whitespace-nowrap text-center text-[min(19.5vw,281px)] font-[550] leading-[0.95] tracking-[-0.03em] md:mt-[220px]">{t("[Say hello]")}</motion.p>
      <footer className="mt-10 border-t border-accent text-[13px] md:mt-14">
        <div className="flex flex-col gap-4 py-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="text-[16px] font-[550]">Cairnfield</span>
            {["Terms", "Privacy", "Disclosures", "Cookie settings"].map((l) => <a key={l} href="#ahead" className="transition-opacity hover:opacity-70">{t(l)}</a>)}
            <span>{t("© 2026 Cairnfield Advisors LLC")}</span>
          </div>
          <div className="flex gap-2">
            {social.map(({ label, Icon }) => (
              <a key={label} href="#ahead" aria-label={label} className={`${ICON} transition-colors duration-[240ms] hover:bg-accent hover:text-ink`}><Icon size={14} /></a>
            ))}
          </div>
        </div>
        <p className="border-t border-accent py-4 text-[11px] leading-[1.5] opacity-80">{t("Figures are as of December 31, 2025 and are illustrative. “Capital on platform” means the total amount deployed by fund managers using Cairnfield software and does not represent assets held by Cairnfield. Quotes reflect the personal views of employees and are not investment advice or an endorsement of any service.")}</p>
      </footer>
    </div>
  );
}

/* ---------- page ---------- */

export default function App() {
  const [lang, setLangState] = useState<Lang>(() => {
    try { return localStorage.getItem("lang") === "zh" ? "zh" : "en"; } catch { return "en"; }
  });
  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("lang", l); } catch { /* storage blocked */ }
  };
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh" ? "Cairnfield · 2025 年度盘点" : "Cairnfield · The Year Tallied 2025";
  }, [lang]);
  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <Header />
      <main className="relative bg-ink font-sans text-accent">
        <Intro />
        <Numbers />
        <QuoteCard accent={SALMON} slides={[
          ["“From first-time angels to century-old endowments, the people on our platform have never been more varied — or more ambitious.”", "Priya Ramanathan, Head of LP Partnerships"],
          ["“Every release this year started with a conversation with a fund manager who was tired of spreadsheets.”", "Owen Halloran, Director of Product"],
          ["“We measure the year in founders funded, not features shipped. Both numbers went up.”", "Maya Okonjo, Chief Operating Officer"],
        ]} />
        <Launches />
        <QuoteCard accent={LAVENDER} slides={[
          ["“Working here feels like running a small company inside a big one — real ownership, sharp colleagues and customers who keep us honest.”", "Lena Voss, Engineering Lead"],
          ["“The best part of the year was watching a tool we sketched in March become something three thousand funds use every week.”", "Darius Cole, Design Lead"],
        ]} />
        <Summit />
        <Ahead />
      </main>
    </LangContext.Provider>
  );
}
