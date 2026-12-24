/* index.css
@import url("https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;1,400&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400&family=Noto+Serif+SC:wght@400&family=Noto+Sans+SC:wght@300;400;600&display=swap");

@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Playfair Display", "Noto Serif SC", Georgia, serif;
  --font-mono: "JetBrains Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-navy: #0d1b2e;
  --color-ink: #12172f;
  --color-indigo: #1e264c;
  --color-slate: #3f476a;
  --color-mist: #6b7394;
  --color-haze: #9aa0ba;
  --color-paper: #f4f6f8;
  --color-panel: #f6f7fa;
  --color-line: #e4e6ef;
  --color-band: #2b3467;
  --color-positive: #0e9f5e;
  --color-lavender: #a9b0e6;
}
html { background: #0d1b2e; color: #ffffff; -webkit-font-smoothing: antialiased; scroll-behavior: smooth; }
html, body { overflow-x: clip; }
body { margin: 0; font-family: var(--font-sans); }
h1, h2, h3 { margin: 0; font-weight: 400; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] h1, html[lang="zh-CN"] h2 { line-height: 1.3 !important; }
html[lang="zh-CN"] h3 { line-height: 1.35 !important; }
html[lang="zh-CN"] em { font-style: normal; }
html[lang="zh-CN"] h1, html[lang="zh-CN"] h2, html[lang="zh-CN"] h3 { text-wrap: balance; }
html[lang="zh-CN"] .wordmark { letter-spacing: 0.22em !important; }

.hero-grid { position: absolute; inset: 0; pointer-events: none; background-image: linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px); background-size: 80px 80px; }
.hero-glow { position: absolute; inset: 0; pointer-events: none; background: radial-gradient(circle 560px at 88% 14%, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0) 65%); }
.cta-rings::before { content: ""; position: absolute; inset: 0; pointer-events: none; background: repeating-radial-gradient(ellipse 60% 50% at 50% 55%, rgba(0,0,0,0) 0 64px, rgba(0,0,0,0.12) 64px 66px); -webkit-mask-image: radial-gradient(ellipse 55% 60% at 50% 55%, #000 30%, transparent 75%); mask-image: radial-gradient(ellipse 55% 60% at 50% 55%, #000 30%, transparent 75%); }
.hv-wrap { position: relative; display: grid; gap: 56px; }
@media (min-width: 1100px) { .hv-wrap { grid-template-columns: minmax(0, 1fr) 430px; align-items: center; gap: 48px; } .hv-wrap h1 { font-size: clamp(56px, 5.9vw, 88px); } }
.hv-stats { display: flex; flex-wrap: wrap; gap: 28px 0; margin-top: 40px; padding-top: 28px; border-top: 1px solid rgba(255,255,255,0.1); max-width: 560px; }
.hv-stat { padding-right: 28px; margin-right: 28px; border-right: 1px solid rgba(255,255,255,0.1); }
.hv-stat:last-child { border-right: 0; margin-right: 0; padding-right: 0; }
.hv-stat b { display: block; font-family: "Playfair Display", "Noto Serif SC", Georgia, serif; font-size: 30px; font-weight: 400; line-height: 1; color: #ffffff; }
.hv-stat span { display: block; margin-top: 8px; font-size: 12px; line-height: 1.4; color: rgba(255,255,255,0.5); }
.hv-visual { position: relative; width: 100%; max-width: 430px; aspect-ratio: 430 / 540; justify-self: center; }
.hv-orbit { position: absolute; left: -16%; top: -12%; width: 132%; height: 124%; pointer-events: none; color: rgba(169,176,230,0.22); }
.hv-orbit .hv-spin { transform-origin: 50% 50%; animation: hvSpin 60s linear infinite; }
.hv-card { position: absolute; border-radius: 16px; border: 1px solid rgba(255,255,255,0.12); background: linear-gradient(160deg, rgba(40,51,95,0.92) 0%, rgba(20,32,58,0.94) 100%); box-shadow: 0 30px 60px -20px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.06); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); }
.hv-main { left: 6%; right: 4%; top: 13%; padding: 22px 22px 64px; }
.hv-paths { right: -2%; top: 0; width: 56%; padding: 14px 16px; animation: hvFloat 7s ease-in-out infinite; }
.hv-rate { left: -4%; bottom: 0; width: 50%; padding: 14px 16px; animation: hvFloat 8s ease-in-out 1.2s infinite; }
.hv-label { font-size: 10px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; color: rgba(255,255,255,0.55); }
.hv-chip { display: inline-flex; align-items: center; gap: 6px; height: 22px; padding: 0 9px; border-radius: 9999px; background: rgba(127,212,168,0.12); color: #9fe3bf; font-size: 10px; font-weight: 600; white-space: nowrap; }
.hv-chip::before { content: ""; width: 6px; height: 6px; border-radius: 9999px; background: #7fd4a8; box-shadow: 0 0 0 3px rgba(127,212,168,0.18); }
.hv-date { margin-top: 10px; font-family: "Playfair Display", "Noto Serif SC", Georgia, serif; font-size: 46px; line-height: 1; letter-spacing: -0.01em; }
.hv-sub { margin-top: 6px; font-size: 12px; color: rgba(255,255,255,0.55); }
.hv-chart { display: block; width: 100%; height: 108px; margin-top: 14px; overflow: visible; }
.hv-chart .hv-line { stroke-dasharray: 520; stroke-dashoffset: 520; animation: hvDraw 1.8s cubic-bezier(0.22,1,0.36,1) 0.5s forwards; }
.hv-pulse { transform-box: fill-box; transform-origin: center; animation: hvPulse 2.4s ease-out infinite; }
.hv-bar { height: 6px; margin-top: 8px; border-radius: 9999px; background: rgba(255,255,255,0.1); overflow: hidden; }
.hv-bar i { display: block; height: 100%; width: 16%; border-radius: inherit; background: linear-gradient(90deg, #a9b0e6, #b9c2ff); }
.hv-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.hv-path { margin-top: 10px; display: flex; align-items: center; justify-content: space-between; gap: 10px; font-size: 11px; color: rgba(255,255,255,0.6); }
.hv-path strong { font-size: 13px; font-weight: 600; color: #ffffff; white-space: nowrap; }
.hv-path.alt strong { color: #b9c2ff; }
.hv-gain { margin-top: 10px; padding-top: 10px; border-top: 1px dashed rgba(255,255,255,0.14); font-size: 11px; font-weight: 600; color: #9fe3bf; }
.hv-gauge { display: flex; align-items: flex-end; gap: 4px; height: 34px; margin-top: 10px; }
.hv-gauge i { flex: 1; border-radius: 2px; background: rgba(255,255,255,0.14); }
.hv-gauge i.on { background: #a9b0e6; }
@keyframes hvFloat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
@keyframes hvSpin { to { transform: rotate(360deg); } }
@keyframes hvDraw { to { stroke-dashoffset: 0; } }
@keyframes hvPulse { 0% { transform: scale(1); opacity: 0.6; } 100% { transform: scale(3.2); opacity: 0; } }
@media (max-width: 640px) { .hv-visual { aspect-ratio: 390 / 600; } .hv-visual { margin-bottom: 64px; } .hv-main { top: 27%; left: 4%; right: 2%; } .hv-rate { bottom: -64px; } .hv-paths { width: 64%; } .hv-rate { width: 58%; } .hv-date { font-size: 38px; } .hv-stat b { font-size: 26px; } }
.fi-range { -webkit-appearance: none; appearance: none; width: 100%; height: 22px; background: transparent; cursor: pointer; }
.fi-range::-webkit-slider-runnable-track { height: 4px; border-radius: 9999px; background: linear-gradient(90deg, #1e264c var(--p), #ced2e0 var(--p)); }
.fi-range::-moz-range-track { height: 4px; border-radius: 9999px; background: linear-gradient(90deg, #1e264c var(--p), #ced2e0 var(--p)); }
.fi-range::-webkit-slider-thumb { -webkit-appearance: none; width: 18px; height: 18px; margin-top: -7px; border-radius: 9999px; background: #1e264c; border: 3px solid #f4f6f8; box-shadow: 0 0 0 1.5px #1e264c; }
.fi-range::-moz-range-thumb { width: 14px; height: 14px; border-radius: 9999px; background: #1e264c; border: 3px solid #f4f6f8; box-shadow: 0 0 0 1.5px #1e264c; }
@keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
*/
import { createContext, useContext, useEffect, useMemo, useState, type CSSProperties, type ReactNode } from "react";
import { motion } from "motion/react";
import { Linkedin, Menu, X } from "lucide-react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Farlight · Financial Independence Date Planner": "Farlight · 财务自由日期规划",
  "How it works": "运作方式",
  "Calculator": "计算器",
  "Features": "功能",
  "Sign in": "登录",
  "See my date": "算出我的日期",
  "Open menu": "打开菜单",
  "Language": "语言",
  "Independence planner": "财务自由规划",
  "2 min": "2 分钟",
  "to your first date": "算出第一个日期",
  "2 paths": "2 条路线",
  "compared side by side": "并排对比",
  "0 figures": "0 条数据",
  "shared with anyone": "外传给任何人",
  "Freedom date": "自由日期",
  "On track": "进度正常",
  "Target $1.92M": "目标 192 万美元",
  "$310k of $1.92M": "31 万 / 192 万美元",
  "Two paths": "两条路线",
  "Save $8k more a year": "每年多存 8 千美元",
  "MAR": "3 月",
  "3 yrs 6 mo sooner": "提前 3 年 6 个月",
  "Within the safe range": "处在稳健区间",
  "Pin down the year": "算准那一年：",
  "work turns optional.": "工作从此变成可选项。",
  "An honest freedom date built from numbers you control. Tweak a figure, weigh two paths, and watch how every decision moves the finish line.": "一个诚实的自由日期，完全由你掌握的数字算出。改一个数、比两条路，看清每个决定怎样推动终点线。",
  "Set up a private workspace in about two minutes. No planner sign-off needed.": "大约两分钟建好私人工作台，无需理财顾问审批。",
  "Your figures stay yours—never passed to an advisor, bank or broker.": "你的数字只属于你——不会交给顾问、银行或券商。",
  "The method": "方法",
  "Three numbers.": "三个数字，",
  "One honest plan.": "一份诚实的计划。",
  "Where you stand": "你的起点",
  "Invested today": "已投资金额",
  "Saved per year": "每年储蓄",
  "Start from today.": "从今天出发。",
  "Add what you've invested, what you spend each year and what you put aside. Nothing is tucked out of view.": "填入已投资的金额、每年的开销和储蓄额。每一项都摆在明处。",
  "Growth curve": "增长曲线",
  "6.0% growth": "年增长 6.0%",
  "Pick your assumptions.": "选定你的假设。",
  "Set growth and drawdown rates, then line up the routes they open—every formula stays on the table.": "设定增长率和提取率，把它们带来的路径并排比较——每条公式都摊开给你看。",
  "Freedom year": "自由之年",
  "SEP": "9 月",
  "15 years, 10 months to go": "还有 15 年 10 个月",
  "Plan the next step.": "规划下一步。",
  "See your date, the figure that unlocks it, and a plan to return to whenever life or markets shift.": "看到你的日期、解锁它的那个数字，以及一份生活或市场变化时随时可以回看的计划。",
  "Try it live": "现场试算",
  "Set your numbers.": "填好你的数字，",
  "See the year land.": "看年份落定。",
  "Move any slider and compare outcomes. Results refresh on the spot, with every input and output in plain sight.": "拖动任意滑块，比较不同结果。数字即时刷新，每项输入和结果都一目了然。",
  "Current investments": "当前投资",
  "Yearly spending (goal)": "每年开销（目标）",
  "Yearly savings": "每年储蓄",
  "Assumed annual growth": "假设年增长率",
  "Drawdown rate": "提取率",
  "For illustration only—not financial advice. Assumes steady nominal growth and reflects only the figures you enter.": "仅作示意，不构成理财建议。模型假设名义增长率恒定，只反映你输入的数字。",
  "Your target": "你的目标",
  "Your year": "你的年份",
  "Time to go": "剩余时间",
  "Progress to target": "目标进度",
  "Projection": "走势预测",
  "From your assumptions": "基于你的假设",
  "Made for the long game": "为长远打算",
  "Look past": "看得比",
  "your freedom date.": "自由日期更远。",
  "Follow the trend, test the decisions ahead of you, and see how retirement income might hold up for decades.": "跟踪趋势，检验眼前的决定，看看退休收入能否撑过几十年。",
  "What-if planner": "假设规划",
  "Try the paths you're weighing.": "试走你正在权衡的路。",
  "Set your current course beside the moves you're considering—saving harder, stopping earlier—without losing the original plan.": "把当前路线和你考虑中的选择放在一起——多存一点、早点停下——原计划始终保留。",
  "Current plan": "当前计划",
  "What-if": "假设方案",
  "Baseline": "基准",
  "Today's course": "现在的路线",
  "Stop by 2036": "2036 年前停工",
  "Monthly saving needed": "每月需储蓄",
  "Wealth timeline": "资产时间线",
  "Watch your net worth climb.": "看着净资产一路向上。",
  "Record balances over time and follow the holdings, debts and long-run trend behind your figure.": "定期记录余额，追踪数字背后的持仓、负债和长期走势。",
  "Net worth": "净资产",
  "+7.2% over 12 months": "近 12 个月 +7.2%",
  "Drawdown runway": "提取跑道",
  "Plan past the first year off.": "规划退休第一年之后。",
  "Map withdrawals, portfolio balance and income across retirement—not only the moment you cross the line.": "铺开整个退休期的提取额、组合余额和收入——不只是越过终点线的那一刻。",
  "Expected drawdown runway": "预计可提取年限",
  "38+ years": "38 年以上",
  "First year off": "退休第一年",
  "Long horizon": "长期视角",
  "Income mix": "收入构成",
  "Withdrawals + pension": "提取 + 养老金",
  "Public pension": "公共养老金",
  "See the whole retirement picture.": "看清完整的退休图景。",
  "Fold an estimate of state pension income into your freedom math and your retirement cash-flow view.": "把国家养老金的估算并入你的自由测算和退休现金流视图。",
  "Retirement income mix": "退休收入构成",
  "Portfolio withdrawals": "组合提取",
  "State pension estimate": "国家养老金估算",
  "Plan backwards…": "倒推规划…",
  "Turn a target year into a saving plan.": "把目标年份变成储蓄计划。",
  "Pick the age or year you care about, then see what you'd need to set aside each month to reach it.": "选一个你在意的年龄或年份，看看每月要存多少才能按时到达。",
  "Planning illustrations only. Pension estimates are not financial advice or a promise of future income.": "以上仅为规划示意。养老金估算不构成理财建议，也不保证未来收入。",
  "FAQ": "常见问题",
  "Straight answers before you run the numbers.": "开算之前，先把问题讲清楚。",
  "Does Farlight link to my bank?": "Farlight 会连接我的银行账户吗？",
  "No. You type in the balances yourself, so no login details are stored and nothing syncs in the background.": "不会。余额由你自己填写，不保存任何登录信息，也不会在后台同步。",
  "Is Farlight giving financial advice?": "Farlight 提供理财建议吗？",
  "No. It is a planning tool that shows the arithmetic behind your inputs. Talk to a licensed adviser before acting on any result.": "不提供。它是规划工具，只展示你输入背后的算式。依据结果行动前，请先咨询持牌顾问。",
  "Who is Farlight built for?": "Farlight 适合谁？",
  "Anyone saving toward the point where investments cover living costs, from first-year savers to people a few years out.": "适合所有为「投资收益覆盖生活开销」而储蓄的人，无论刚起步还是只差几年。",
  "How is a freedom date worked out?": "自由日期是怎么算出来的？",
  "Your target is yearly spending divided by your drawdown rate. We grow today's balance and savings at your assumed rate until it reaches that figure.": "目标金额等于每年开销除以提取率。我们按你假设的增长率滚动今天的余额和储蓄，直到达到这个数字。",
  "What counts as invested assets?": "哪些算作投资资产？",
  "Money you hold for the long term and could draw on later: brokerage and retirement accounts, index funds and similar holdings.": "你长期持有、日后可以动用的钱：证券账户、退休账户、指数基金及类似资产。",
  "Swap the guesswork for a date.": "告别猜测，拿到日期。",
  "© 2026 Farlight. Freedom, plotted in plain sight.": "© 2026 Farlight。把自由清楚地画出来。",
  "About": "关于",
  "Journal": "专栏",
  "Privacy": "隐私",
  "Terms": "条款",
  "Contact": "联系我们"
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useLang = () => useContext(LangContext);
function useT(): T {
  const { lang } = useLang();
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
}

const NAV_LINKS = [
  { label: "How it works", href: "#method" },
  { label: "Calculator", href: "#calculator" },
  { label: "Features", href: "#features" },
];
const NOTES = [
  "Set up a private workspace in about two minutes. No planner sign-off needed.",
  "Your figures stay yours—never passed to an advisor, bank or broker.",
];
const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

const primaryBtn = "inline-flex h-[52px] items-center justify-center rounded-[4px] bg-white px-9 text-base font-semibold text-navy transition-opacity duration-200 hover:opacity-85";

function Logo({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className}>
      <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2" />
      <path d="M16 6 L18.2 13.8 L26 16 L18.2 18.2 L16 26 L13.8 18.2 L6 16 L13.8 13.8 Z" fill="currentColor" />
    </svg>
  );
}

function Eyebrow({ children, tone }: { children: ReactNode; tone: "dark" | "light" }) {
  return tone === "light" ? (
    <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.18em] text-indigo">
      <span className="h-px w-7 bg-indigo" />
      {children}
    </p>
  ) : (
    <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.18em] text-white/60">
      <span className="h-px w-6 bg-white/30" />
      {children}
    </p>
  );
}

function CardLabel({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.16em] text-white/65">
      <span className="h-px w-6 bg-white/40" />
      {children}
    </p>
  );
}

function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <div role="group" aria-label={useT()("Language")} className="flex overflow-hidden rounded-[4px] border border-white/20">
      {(["en", "zh"] as Lang[]).map((l) => (
        <button
          key={l}
          type="button"
          data-lang={l}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`h-7 px-2.5 text-[12px] font-semibold leading-none transition-colors duration-200 ${lang === l ? "bg-white text-navy" : "text-white/55 hover:text-white"}`}
        >
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

function Nav() {
  const t = useT();
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0d1b2e]/[0.92] backdrop-blur-[12px]">
      <div className="flex h-[65px] items-center justify-between px-5 md:h-[85px] md:px-14">
        <a href="#" className="flex items-center gap-2.5 text-white">
          <Logo className="size-[26px] md:size-[30px]" />
          <span className="text-[18px] wordmark font-semibold tracking-[0.22em] md:text-[21px]">FARLIGHT</span>
        </a>
        <nav className="hidden items-center gap-10 text-[13px] text-white/55 md:flex">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors duration-200 hover:text-white">{t(l.label)}</a>
          ))}
        </nav>
        <div className="flex items-center gap-4 md:gap-5">
          <a href="#" className="hidden text-[13px] text-white/55 transition-colors duration-200 hover:text-white md:inline">{t("Sign in")}</a>
          <LangSwitch />
          <a href="#calculator" className="hidden h-9 items-center rounded-[4px] bg-white px-[22px] text-[13px] font-semibold tracking-[0.04em] text-navy transition-opacity duration-200 hover:opacity-85 md:inline-flex">{t("See my date")}</a>
          <button type="button" aria-label={t("Open menu")} aria-expanded={open} onClick={() => setOpen(!open)} className="text-white md:hidden">
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-white/10 bg-navy px-5 pb-6 pt-2 md:hidden">
          {[...NAV_LINKS, { label: "Sign in", href: "#" }].map((l) => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="block py-3 text-[15px] text-white/70">{t(l.label)}</a>
          ))}
          <a href="#calculator" onClick={() => setOpen(false)} className="mt-3 flex h-12 w-full items-center justify-center rounded-[4px] bg-white text-[15px] font-semibold text-navy">{t("See my date")}</a>
        </div>
      )}
    </header>
  );
}

const rise = (delay: number, duration = 0.8) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration, delay, ease: "easeOut" as const },
});

const HERO_STATS = [["2 min","to your first date"],["2 paths","compared side by side"],["0 figures","shared with anyone"]];
const HERO_LINE = "M4 98 C40 96 70 92 100 86 C130 80 150 70 175 60 C205 48 230 34 255 24 C270 18 282 16 292 14";
const HERO_AREA = HERO_LINE + " L292 108 L4 108 Z";
const HERO_GAUGE = [0.3,0.42,0.55,0.68,0.8,0.92,1,0.86,0.7,0.56];

function Hero() {
  const t = useT();
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-navy px-5 pb-12 pt-[100px] md:min-h-screen md:px-14 md:pb-20 md:pt-[140px]">
      <div className="hero-grid" />
      <div className="hero-glow" />
      <div className="hv-wrap">
      <div className="relative max-w-[900px]">
        <motion.p {...rise(0)} className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.18em] text-white/55">
          <span className="h-px w-7 bg-white/30" />
          {t("Independence planner")}
        </motion.p>
        <motion.h1 {...rise(0.1, 0.9)} className="mt-6 font-serif text-[52px] leading-[1.02] tracking-[-0.005em] md:text-[96px]">
          {t("Pin down the year")} <em className="italic text-white/60">{t("work turns optional.")}</em>
        </motion.h1>
        <motion.p {...rise(0.2, 0.9)} className="mt-8 max-w-[480px] text-base font-light leading-[1.7] text-white/60">
          {t("An honest freedom date built from numbers you control. Tweak a figure, weigh two paths, and watch how every decision moves the finish line.")}
        </motion.p>
        <motion.a {...rise(0.3)} href="#calculator" className={`mt-12 w-full md:w-auto ${primaryBtn}`}>{t("See my date")}</motion.a>
        <motion.div {...rise(0.4)} className="mt-5 space-y-0.5 text-[12px] leading-[1.6] text-white/45">
          {NOTES.map((n) => <p key={n}>{t(n)}</p>)}
        </motion.div>
        <motion.div {...rise(0.4)} className="hv-stats">
          {HERO_STATS.map(([v, l]) => (
            <div key={v} className="hv-stat"><b>{t(v)}</b><span>{t(l)}</span></div>
          ))}
        </motion.div>
      </div>
      <motion.div {...rise(0.2, 0.9)} className="hv-visual" aria-hidden="true">
        <svg className="hv-orbit" viewBox="0 0 400 400" fill="none" aria-hidden="true"><g className="hv-spin"><circle cx="200" cy="200" r="190" stroke="currentColor" strokeDasharray="2 6"/><circle cx="390" cy="200" r="3" fill="#a9b0e6"/></g><circle cx="200" cy="200" r="140" stroke="currentColor"/><circle cx="200" cy="200" r="92" stroke="currentColor" opacity="0.6"/><path d="M200 168 L206 194 L232 200 L206 206 L200 232 L194 206 L168 200 L194 194 Z" fill="rgba(169,176,230,0.18)"/></svg>
        <div className="hv-card hv-main">
          <div className="hv-row"><p className="hv-label">{t("Freedom date")}</p><span className="hv-chip">{t("On track")}</span></div>
          <p className="hv-date">{t("SEP")} 2042</p>
          <p className="hv-sub">{t("15 years, 10 months to go")}</p>
          <svg className="hv-chart" viewBox="0 0 300 108" preserveAspectRatio="none" fill="none">
            <defs>
              <linearGradient id="hvFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b9c2ff" stopOpacity="0.32" /><stop offset="1" stopColor="#b9c2ff" stopOpacity="0" /></linearGradient>
            </defs>
            <line x1="0" y1="14" x2="300" y2="14" stroke="rgba(255,255,255,0.28)" strokeDasharray="4 5" />
            <text x="0" y="9" fill="rgba(255,255,255,0.5)" fontSize="9" fontFamily="JetBrains Mono, monospace">{t("Target $1.92M")}</text>
            <path d={HERO_AREA} fill="url(#hvFill)" />
            <path className="hv-line" d={HERO_LINE} stroke="#b9c2ff" strokeWidth="2" strokeLinecap="round" />
            <circle className="hv-pulse" cx="292" cy="14" r="4" fill="#b9c2ff" />
            <circle cx="292" cy="14" r="4" fill="#ffffff" />
          </svg>
          <div className="hv-row" style={{ marginTop: 14 }}><p className="hv-label">{t("Progress to target")}</p><p style={{ fontSize: 12, fontWeight: 600 }}>16%</p></div>
          <div className="hv-bar"><i /></div>
          <p className="hv-sub">{t("$310k of $1.92M")}</p>
        </div>
        <div className="hv-card hv-paths">
          <p className="hv-label">{t("Two paths")}</p>
          <div className="hv-path"><span>{t("Current plan")}</span><strong>{t("SEP")} 2042</strong></div>
          <div className="hv-path alt"><span>{t("Save $8k more a year")}</span><strong>{t("MAR")} 2039</strong></div>
          <p className="hv-gain">{t("3 yrs 6 mo sooner")}</p>
        </div>
        <div className="hv-card hv-rate">
          <div className="hv-row"><p className="hv-label">{t("Drawdown rate")}</p><p style={{ fontSize: 13, fontWeight: 600 }}>3.75%</p></div>
          <div className="hv-gauge">
            {HERO_GAUGE.map((h, k) => <i key={k} className={k <= 5 ? "on" : undefined} style={{ height: `${Math.round(h * 100)}%` }} />)}
          </div>
          <p className="hv-sub">{t("Within the safe range")}</p>
        </div>
      </motion.div>
      </div>
    </section>
  );
}

const methodCards = (t: T) => [
  {
    step: "01",
    bg: "linear-gradient(145deg, #28335f 0%, #1a2347 100%)",
    title: t("Start from today."),
    text: t("Add what you've invested, what you spend each year and what you put aside. Nothing is tucked out of view."),
    screen: (
      <>
        <p className="text-[10px] font-medium text-white/70">{t("Where you stand")}</p>
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          {[["Invested today", "$310k"], ["Saved per year", "$44k"]].map(([k, v]) => (
            <div key={k} className="rounded-md bg-white/[0.08] px-2.5 py-2">
              <p className="ui-caption text-[8px] text-white/55">{t(k)}</p>
              <p className="mt-1 text-[13px] font-semibold">{v}</p>
            </div>
          ))}
        </div>
      </>
    ),
  },
  {
    step: "02",
    bg: "linear-gradient(145deg, #1f4556 0%, #182844 100%)",
    title: t("Pick your assumptions."),
    text: t("Set growth and drawdown rates, then line up the routes they open—every formula stays on the table."),
    screen: (
      <>
        <div className="flex items-baseline justify-between">
          <p className="text-[10px] font-medium text-white/70">{t("Growth curve")}</p>
          <p className="text-[12px] font-semibold">{t("6.0% growth")}</p>
        </div>
        <svg className="mt-2 h-[70px] w-full" viewBox="0 0 300 70" preserveAspectRatio="none">
          <path d="M20 62 C60 60 80 58 105 57 C130 56 140 46 160 44 C180 42 190 47 205 40 C225 30 235 24 250 22 C262 21 270 20 280 20 L280 70 L20 70 Z" fill="rgba(185,194,255,0.18)" />
          <path d="M20 62 C60 60 80 58 105 57 C130 56 140 46 160 44 C180 42 190 47 205 40 C225 30 235 24 250 22 C262 21 270 20 280 20" fill="none" stroke="#b9c2ff" strokeWidth="2" />
        </svg>
      </>
    ),
  },
  {
    step: "03",
    bg: "linear-gradient(145deg, #34325f 0%, #211f46 100%)",
    title: t("Plan the next step."),
    text: t("See your date, the figure that unlocks it, and a plan to return to whenever life or markets shift."),
    screen: (
      <>
        <p className="text-[10px] font-medium text-white/70">{t("Freedom year")}</p>
        <div className="mt-2 grid grid-cols-[auto_1fr] items-end gap-4">
          <p className="text-[24px] font-bold leading-[0.85] tracking-[-0.02em]">
            <span className="block">{t("SEP")}</span>
            <span className="block">2042</span>
          </p>
          <p className="ui-caption text-[8px] text-white/55">{t("15 years, 10 months to go")}</p>
        </div>
      </>
    ),
  },
];

function Method() {
  const t = useT();
  return (
    <section id="method" className="bg-paper px-5 py-20 text-ink md:px-14 md:py-[120px]">
      <div className="max-w-[640px]">
        <Eyebrow tone="light">{t("The method")}</Eyebrow>
        <h2 className="mt-5 font-serif text-[36px] leading-[1.1] md:text-[48px]">
          {t("Three numbers.")}<br /><em className="italic text-mist">{t("One honest plan.")}</em>
        </h2>
      </div>
      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {methodCards(t).map((c) => (
          <div key={c.step} className="flex flex-col rounded-2xl border border-white/[0.12] p-8 text-white" style={{ background: c.bg }}>
            <p className="flex items-center gap-3 text-[11px] tracking-[0.12em] text-white/70"><span className="h-px w-6 bg-white/40" />{c.step}</p>
            <div className="mt-8 rounded-[10px] border border-white/[0.12] p-4">{c.screen}</div>
            <h3 className="mt-7 font-serif text-[30px] leading-[1.05] tracking-[-0.035em]">{c.title}</h3>
            <p className="mt-8 text-[15px] font-light leading-[1.6] text-white/75">{c.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const SLIDERS = [
  { label: "Current investments", min: 0, max: 2000000, step: 10000, def: 310000, fmt: (v: number) => `$${Math.round(v / 1000)}K` },
  { label: "Yearly spending (goal)", min: 20000, max: 250000, step: 1000, def: 72000, fmt: (v: number) => `$${Math.round(v / 1000)}K` },
  { label: "Yearly savings", min: 0, max: 200000, step: 1000, def: 44000, fmt: (v: number) => `$${Math.round(v / 1000)}K` },
  { label: "Assumed annual growth", min: 1, max: 12, step: 0.1, def: 6, fmt: (v: number) => `${v.toFixed(1)}%` },
  { label: "Drawdown rate", min: 2.5, max: 6, step: 0.05, def: 3.75, fmt: (v: number) => `${v.toFixed(2)}%` },
];
const short = (v: number) => (v >= 1e6 ? `$${(v / 1e6).toFixed(2)}M` : `$${Math.round(v / 1000)}k`);

function Calculator() {
  const t = useT();
  const { lang } = useLang();
  const zh = lang === "zh";
  const [vals, setVals] = useState(SLIDERS.map((s) => s.def));
  const [a, s, v, g, w] = vals;

  const r = useMemo(() => {
    const target = s / (w / 100);
    const rate = Math.pow(1 + g / 100, 1 / 12) - 1;
    const pts = [a];
    let b = a, m = 0;
    while (b < target && m < 600) { b = b * (1 + rate) + v / 12; m++; pts.push(b); }
    const idx = 10 + m; // months counted from November 2026
    return { target, pts, m, mon: idx % 12, yr: 2026 + Math.floor(idx / 12) };
  }, [a, s, v, g, w]);

  const dateTxt = zh ? `${r.yr} 年 ${r.mon + 1} 月` : `${MONTHS[r.mon]} ${r.yr}`;
  const yrs = Math.floor(r.m / 12), mos = r.m % 12;
  const pct = Math.min(100, (a / r.target) * 100);

  const X0 = 64, X1 = 736, Y0 = 20, Y1 = 236, yMax = r.target * 1.1, n = Math.max(1, r.pts.length - 1);
  const px = (i: number) => X0 + (i / n) * (X1 - X0);
  const py = (val: number) => Y1 - (Math.min(val, yMax) / yMax) * (Y1 - Y0);
  const line = r.pts.map((p, i) => `${i ? "L" : "M"}${px(i).toFixed(1)} ${py(p).toFixed(1)}`).join(" ");
  const ty = py(r.target), ex = px(n), ey = py(r.pts[n]);

  return (
    <section id="calculator" className="bg-paper px-5 py-20 text-ink md:px-14 md:py-[120px]">
      <div className="grid gap-14 lg:grid-cols-[424px_1fr]">
        <div>
          <Eyebrow tone="light">{t("Try it live")}</Eyebrow>
          <h2 className="mt-5 font-serif text-[36px] leading-[1.1] md:text-[48px]">
            {t("Set your numbers.")}<br /><em className="italic text-mist">{t("See the year land.")}</em>
          </h2>
          <p className="mt-5 max-w-[320px] text-[14px] leading-[1.65] text-slate">{t("Move any slider and compare outcomes. Results refresh on the spot, with every input and output in plain sight.")}</p>
          <div className="mt-10 space-y-5">
            {SLIDERS.map((sl, i) => (
              <div key={sl.label}>
                <div className="flex items-baseline justify-between">
                  <label htmlFor={`r${i}`} className="text-[11px] font-medium uppercase tracking-[0.14em] text-slate">{t(sl.label)}</label>
                  <span className="text-[16px] font-semibold text-indigo">{sl.fmt(vals[i])}</span>
                </div>
                <input
                  id={`r${i}`}
                  type="range"
                  className="fi-range mt-2"
                  min={sl.min}
                  max={sl.max}
                  step={sl.step}
                  value={vals[i]}
                  style={{ "--p": `${((vals[i] - sl.min) / (sl.max - sl.min)) * 100}%` } as CSSProperties}
                  onChange={(e: { target: { value: string } }) => setVals((prev) => prev.map((x, j) => (j === i ? Number(e.target.value) : x)))}
                />
              </div>
            ))}
          </div>
          <p className="mt-10 text-[12px] leading-[1.6] text-haze">{t("For illustration only—not financial advice. Assumes steady nominal growth and reflects only the figures you enter.")}</p>
        </div>

        <div className="space-y-5">
          <div className="grid overflow-hidden rounded-[10px] border border-line bg-white sm:grid-cols-3">
            <div className="px-5 py-6">
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-mist">{t("Your target")}</p>
              <p className="mt-2 text-[22px] font-semibold text-indigo">${Math.round(r.target).toLocaleString("en-US")}</p>
            </div>
            <div className="bg-indigo px-5 py-6">
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-white/60">{t("Your year")}</p>
              <p className="mt-2 text-[22px] font-semibold text-white">{dateTxt}</p>
            </div>
            <div className="px-5 py-6">
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-mist">{t("Time to go")}</p>
              <p className="mt-2 text-[22px] font-semibold text-indigo">{zh ? `${yrs} 年 ${mos} 个月` : `${yrs}y ${mos}m`}</p>
            </div>
          </div>

          <div className="rounded-[10px] border border-line bg-white p-6">
            <div className="flex items-baseline justify-between">
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-mist">{t("Progress to target")}</p>
              <p className="text-[14px] font-semibold text-indigo">{pct.toFixed(1)}%</p>
            </div>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#edeef4]">
              <div className="h-full rounded-full bg-indigo" style={{ width: `${pct}%` }} />
            </div>
            <div className="mt-2 flex justify-between font-mono text-[10px] text-mist">
              <span>{zh ? `今天 ${short(a)}` : `${short(a)} today`}</span>
              <span>{zh ? `目标 ${short(r.target)}` : `${short(r.target)} target`}</span>
            </div>
          </div>

          <div className="rounded-[10px] border border-line bg-white p-5">
            <div className="flex items-baseline justify-between">
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-mist">{t("Projection")}</p>
              <p className="text-[12px] text-mist">{t("From your assumptions")}</p>
            </div>
            <svg className="mt-4 w-full" viewBox="0 0 760 270">
              <defs>
                <linearGradient id="fiArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#1e264c" stopOpacity="0.14" />
                  <stop offset="1" stopColor="#1e264c" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[0, 1, 2, 3, 4].map((i) => {
                const yy = Y1 - (i / 4) * (Y1 - Y0);
                return (
                  <g key={i}>
                    <line x1={X0} x2={X1} y1={yy} y2={yy} stroke="#e4e6ef" />
                    <text x={52} y={yy + 4} textAnchor="end" fontSize={11} fill="#9aa0ba">${((yMax * i) / 4 / 1e6).toFixed(1)}M</text>
                  </g>
                );
              })}
              {[0, 1, 2, 3].map((i) => (
                <text key={i} x={X0 + (i / 3) * (X1 - X0)} y={258} textAnchor={i === 0 ? "start" : i === 3 ? "end" : "middle"} fontSize={11} fill="#9aa0ba">
                  {Math.round(2026 + ((r.yr - 2026) * i) / 3)}
                </text>
              ))}
              <path d={`${line} L${X1} ${Y1} L${X0} ${Y1} Z`} fill="url(#fiArea)" />
              <path d={line} fill="none" stroke="#1e264c" strokeWidth={2.5} />
              <line x1={X0} x2={X1} y1={ty} y2={ty} stroke="#9aa0ba" strokeDasharray="3 4" />
              <text x={X1} y={ty - 10} textAnchor="end" fontSize={11} fontWeight={600} letterSpacing={1} fill="#1e264c">{(zh ? "目标 · " : "TARGET · ") + short(r.target)}</text>
              <line x1={ex} x2={ex} y1={ey} y2={Y1} stroke="#0e9f5e" strokeDasharray="2 3" />
              <rect x={ex - 132} y={ty + 14} width={132} height={22} rx={3} fill="#0e9f5e" />
              <text x={ex - 66} y={ty + 29} textAnchor="middle" fontSize={11} fontWeight={700} fill="#ffffff">{(zh ? "自由 · " : "FREEDOM · ") + dateTxt}</text>
              <circle cx={ex} cy={ey} r={6} fill="#ffffff" stroke="#0e9f5e" strokeWidth={2.5} />
            </svg>
          </div>

          <a href="#" className="flex h-[52px] w-full items-center justify-center rounded-[4px] bg-navy text-base font-semibold text-white transition-opacity duration-200 hover:opacity-85">{t("See my date")}</a>
        </div>
      </div>
    </section>
  );
}

const panel = "rounded-[10px] bg-panel p-5 text-indigo shadow-[0_22px_50px_rgba(3,8,29,0.24)]";

function Features() {
  const t = useT();
  const cards = [
    {
      label: "What-if planner",
      title: "Try the paths you're weighing.",
      text: "Set your current course beside the moves you're considering—saving harder, stopping earlier—without losing the original plan.",
      bg: "linear-gradient(125deg, #2e3a75 0%, #1d254d 58%, #182044 100%)",
      bottom: true,
      screen: (
        <div className={panel}>
          <div className="flex gap-5 border-b border-line pb-3 text-[11px]">
            <span className="font-semibold">{t("Current plan")}</span>
            <span className="text-mist">{t("What-if")}</span>
          </div>
          <div className="mt-3 space-y-2.5">
            <div className="flex items-center gap-3 rounded-lg border border-line bg-white px-4 py-3">
              <span className="size-1.5 rounded-full bg-[#4b5fc0]" />
              <div><p className="text-[9px] text-mist">{t("Baseline")}</p><p className="text-[11px] font-semibold">{t("Today's course")}</p></div>
              <span className="ml-auto text-[12px] font-semibold">2040</span>
            </div>
            <div className="flex items-center gap-3 rounded-lg border border-[#ced2e0] bg-[#eef0fb] px-4 py-3">
              <span className="size-1.5 rounded-full bg-positive" />
              <div><p className="text-[9px] text-mist">{t("Stop by 2036")}</p><p className="text-[11px] font-semibold">{t("Monthly saving needed")}</p></div>
              <span className="ml-auto text-[12px] font-semibold">$1,140</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      label: "Wealth timeline",
      title: "Watch your net worth climb.",
      text: "Record balances over time and follow the holdings, debts and long-run trend behind your figure.",
      bg: "linear-gradient(145deg, #1f4556 0%, #182844 100%)",
      bottom: false,
      screen: (
        <div className={`mt-10 ${panel}`}>
          <p className="text-[10px] text-mist">{t("Net worth")}</p>
          <p className="mt-1 text-[22px] font-bold tracking-[-0.02em]">$318,900</p>
          <p className="mt-1 text-[10px] text-positive">{t("+7.2% over 12 months")}</p>
          <svg className="mt-4 h-[160px] w-full" viewBox="0 0 560 160" preserveAspectRatio="none">
            <g stroke="#e4e6ef"><line x1="0" y1="30" x2="560" y2="30" /><line x1="0" y1="80" x2="560" y2="80" /><line x1="0" y1="130" x2="560" y2="130" /></g>
            <path d="M0 136 C40 130 70 122 110 120 C140 118 150 122 180 112 C220 98 240 96 270 99 C300 102 320 80 350 74 C380 68 390 80 410 66 C440 44 460 42 480 44 C500 46 520 30 560 12 L560 160 L0 160 Z" fill="#e3e5f6" />
            <path d="M0 136 C40 130 70 122 110 120 C140 118 150 122 180 112 C220 98 240 96 270 99 C300 102 320 80 350 74 C380 68 390 80 410 66 C440 44 460 42 480 44 C500 46 520 30 560 12" fill="none" stroke="#5563c7" strokeWidth="3.5" />
          </svg>
        </div>
      ),
    },
    {
      label: "Drawdown runway",
      title: "Plan past the first year off.",
      text: "Map withdrawals, portfolio balance and income across retirement—not only the moment you cross the line.",
      bg: "linear-gradient(145deg, #34325f 0%, #211f46 100%)",
      bottom: true,
      screen: (
        <div className={panel}>
          <div className="flex items-baseline justify-between">
            <p className="text-[10px] text-mist">{t("Expected drawdown runway")}</p>
            <p className="text-[17px] font-bold">{t("38+ years")}</p>
          </div>
          <div className="mt-3 h-2 rounded-full bg-[#e4e6ef]"><div className="h-full w-[88%] rounded-full bg-gradient-to-r from-[#5563c7] to-[#7f9bd6]" /></div>
          <div className="mt-2 flex justify-between text-[9px] text-mist"><span>{t("First year off")}</span><span>{t("Long horizon")}</span></div>
          <div className="my-4 h-px bg-line" />
          <div className="flex justify-between text-[10px]"><span className="text-mist">{t("Income mix")}</span><span className="font-semibold">{t("Withdrawals + pension")}</span></div>
        </div>
      ),
    },
    {
      label: "Public pension",
      title: "See the whole retirement picture.",
      text: "Fold an estimate of state pension income into your freedom math and your retirement cash-flow view.",
      bg: "linear-gradient(145deg, #1e4a45 0%, #17303a 100%)",
      bottom: false,
      screen: (
        <div className={`mt-10 ${panel}`}>
          <p className="text-[10px] text-mist">{t("Retirement income mix")}</p>
          <div className="mt-4 flex h-[76px] overflow-hidden rounded-lg">
            <div className="w-[58%] bg-[#4b5fc0]" /><div className="w-[25%] bg-[#7f9bd6]" /><div className="flex-1 bg-[#55a986]" />
          </div>
          <div className="mt-3 flex gap-4 text-[9px] text-mist">
            <span className="flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-[#4b5fc0]" />{t("Portfolio withdrawals")}</span>
            <span className="flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-[#55a986]" />{t("State pension estimate")}</span>
          </div>
        </div>
      ),
    },
  ];
  return (
    <section id="features" className="bg-ink px-5 py-20 text-white md:px-14 md:py-[120px]">
      <div className="max-w-[640px]">
        <Eyebrow tone="dark">{t("Made for the long game")}</Eyebrow>
        <h2 className="mt-5 font-serif text-[40px] leading-[1.05] tracking-[-0.02em] md:text-[64px]">
          {t("Look past")}<br /><em className="italic text-lavender">{t("your freedom date.")}</em>
        </h2>
        <p className="mt-5 max-w-[520px] text-[17px] font-light leading-[1.6] text-white/70">{t("Follow the trend, test the decisions ahead of you, and see how retirement income might hold up for decades.")}</p>
      </div>
      <div className="mt-14 grid gap-4 md:grid-cols-2">
        {cards.map((c) => (
          <div key={c.label} className="flex flex-col rounded-2xl border border-white/10 p-8" style={{ background: c.bg }}>
            <CardLabel>{t(c.label)}</CardLabel>
            <h3 className="mt-5 max-w-[380px] font-serif text-[30px] leading-[1.02] tracking-[-0.035em] md:text-[39px]">{t(c.title)}</h3>
            <p className="mt-5 max-w-[380px] text-[14px] font-light leading-[1.6] text-white/70">{t(c.text)}</p>
            {c.bottom ? <div className="mt-auto pt-10">{c.screen}</div> : c.screen}
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-col gap-6 rounded-2xl border border-white/[0.12] bg-band px-6 py-7 md:flex-row md:items-center md:justify-between md:px-9 md:py-[34px]">
        <div>
          <CardLabel>{t("Plan backwards…")}</CardLabel>
          <h3 className="mt-2 font-serif text-[26px] leading-[1.1] tracking-[-0.03em] md:text-[34px]">{t("Turn a target year into a saving plan.")}</h3>
          <p className="mt-2 text-[14px] font-light text-white/70">{t("Pick the age or year you care about, then see what you'd need to set aside each month to reach it.")}</p>
        </div>
        <a href="#calculator" className={`shrink-0 ${primaryBtn}`}>{t("See my date")}</a>
      </div>
      <p className="mt-6 max-w-[520px] text-[11px] leading-[1.6] text-white/80">{t("Planning illustrations only. Pension estimates are not financial advice or a promise of future income.")}</p>
    </section>
  );
}

const faqs = (t: T) => [
  [t("Does Farlight link to my bank?"), t("No. You type in the balances yourself, so no login details are stored and nothing syncs in the background.")],
  [t("Is Farlight giving financial advice?"), t("No. It is a planning tool that shows the arithmetic behind your inputs. Talk to a licensed adviser before acting on any result.")],
  [t("Who is Farlight built for?"), t("Anyone saving toward the point where investments cover living costs, from first-year savers to people a few years out.")],
  [t("How is a freedom date worked out?"), t("Your target is yearly spending divided by your drawdown rate. We grow today's balance and savings at your assumed rate until it reaches that figure.")],
  [t("What counts as invested assets?"), t("Money you hold for the long term and could draw on later: brokerage and retirement accounts, index funds and similar holdings.")],
];

function FAQ() {
  const t = useT();
  return (
    <section id="faq" className="bg-paper px-5 py-20 text-ink md:px-14 md:py-[120px]">
      <div className="mx-auto grid max-w-[1180px] gap-10 lg:grid-cols-[368px_1fr] lg:gap-[72px]">
        <div>
          <Eyebrow tone="light">{t("FAQ")}</Eyebrow>
          <h2 className="mt-5 font-serif text-[36px] leading-[1.1] md:text-[48px]">{t("Straight answers before you run the numbers.")}</h2>
        </div>
        <div className="space-y-[15px]">
          {faqs(t).map(([q, a]) => (
            <details key={q} className="group rounded-[10px] border border-line bg-white px-5">
              <summary className="flex cursor-pointer list-none items-center gap-3 py-[18px] text-base font-semibold text-indigo [&::-webkit-details-marker]:hidden">
                <svg viewBox="0 0 10 10" className="size-[9px] shrink-0 transition-transform duration-200 group-open:rotate-90"><path d="M1 0 L9 5 L1 10 Z" fill="currentColor" /></svg>
                {q}
              </summary>
              <p className="pb-5 pl-[21px] text-[14px] leading-[1.7] text-slate">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function ClosingCta() {
  const t = useT();
  return (
    <section className="cta-rings relative overflow-hidden bg-navy px-5 py-24 text-center md:px-14 md:py-[140px]">
      <div className="relative mx-auto max-w-[460px]">
        <h2 className="font-serif text-[48px] leading-[1.03] md:text-[80px]">{t("Swap the guesswork for a date.")}</h2>
        <a href="#calculator" className={`mt-8 ${primaryBtn}`}>{t("See my date")}</a>
        <div className="mt-5 space-y-0.5 text-[12px] leading-[1.6] text-white/45">
          {NOTES.map((n) => <p key={n}>{t(n)}</p>)}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const t = useT();
  return (
    <footer className="border-t border-white/10 bg-navy px-5 py-10 md:px-14">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <a href="#" className="flex items-center gap-2 text-white/45">
          <Logo className="size-[22px]" />
          <span className="text-[16px] wordmark font-semibold tracking-[0.22em]">FARLIGHT</span>
        </a>
        <p className="text-[12px] text-white/45">{t("© 2026 Farlight. Freedom, plotted in plain sight.")}</p>
        <div className="flex flex-wrap items-center gap-5 text-[12px] text-white/85">
          {["About", "Journal", "Privacy", "Terms", "Contact"].map((l) => (
            <a key={l} href="#" className="transition-colors duration-200 hover:text-white">{t(l)}</a>
          ))}
          <a href="#" aria-label="LinkedIn" className="transition-colors duration-200 hover:text-white"><Linkedin size={18} /></a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    try { if (localStorage.getItem("lang") === "zh") setLangState("zh"); } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("lang", l); } catch {}
  };
  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <main className="relative min-h-screen bg-navy font-sans text-white">
        <Nav />
        <Hero />
        <Method />
        <Calculator />
        <Features />
        <FAQ />
        <ClosingCta />
        <Footer />
      </main>
    </LangContext.Provider>
  );
}
