/* index.css

@import url("https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&family=JetBrains+Mono:wght@400&family=Noto+Sans+SC:wght@300;400;500&display=swap");

@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-background: #040503;
  --color-surface: #efece6;
  --color-surface-deep: #e4e1da;
  --color-foreground: #efece6;
  --color-body: #bfbcb7;
  --color-muted: #8e8c87;
  --color-subtle: #5c5a56;
  --color-ink: #1a1a1a;
  --color-ink-2: #2a2a2a;
  --color-ink-3: #3a3a3a;
  --color-mint: #a5efd9;
  --color-mint-deep: #1f6f58;
  --color-line: #302f2f;
  --color-rule: #d6d3cc;
  --color-rule-soft: #e0ddd6;
  --color-skeleton: #dcd9d2;
}
html, body { height: 100%; overflow: hidden; }
html { background: #040503; color: #efece6; -webkit-font-smoothing: antialiased; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .display { line-height: 1.3; }
.panel-shadow { box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2); }
.tabular { font-variant-numeric: tabular-nums; }
.scroll-thin { scrollbar-width: thin; scrollbar-color: #302f2f transparent; }
@keyframes skeleton-pulse { 50% { opacity: 0.45; } }
.skeleton { background: #dcd9d2; animation: skeleton-pulse 1.2s ease-in-out infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
.spin { animation: spin 0.9s linear infinite; }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
*/

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowDownLeft, ArrowLeftRight, CalendarX, Check, ChevronsUpDown, CloudOff, CreditCard, Download, House, Info,
  Landmark, LoaderCircle, Menu, Rocket, RotateCcw, Search, SearchX, Send, Settings, X, type LucideIcon,
} from "lucide-react";

type Lang = "en" | "zh";
type AccountId = "operating" | "reserve" | "payroll" | "treasury";
type Range = "7D" | "30D" | "90D" | "12M";
type Account = { id: AccountId; name: string; last4: string; balance: number; apy?: string; dayIn: number; dayOut: number; seed: number; failsFirst?: boolean };
type Txn = { id: string; account: AccountId; daysAgo: number; name: string; category: string; method: "ACH" | "Wire" | "Card" | "Transfer"; amount: number };
type Point = { label: string; title: string; in: number; out: number };
type Status = "loading" | "ready" | "error";
type Filter = "All" | "Money in" | "Money out";
type ExportPhase = "idle" | "preparing" | "done";

const ZH: Record<string, string> = {
  "Keel": "Keel",
  "Northbeam Labs": "Northbeam Labs",
  "Home": "首页",
  "Accounts": "账户",
  "Payments": "付款",
  "Cards": "卡片",
  "Raise": "融资",
  "Settings": "设置",
  "Admin": "管理员",
  "Open menu": "打开菜单",
  "Close menu": "关闭菜单",
  "Saturday, December 5": "12月5日 星期六",
  "Good morning, Mara": "早上好，Mara",
  "Send a payment": "发起付款",
  "Total": "合计",
  "Operating": "运营",
  "Reserve": "储备",
  "Payroll": "工资",
  "Treasury": "国债",
  "APY": "年化",
  "Cash flow": "现金流",
  "7D": "7天",
  "30D": "30天",
  "90D": "90天",
  "12M": "12个月",
  "Money in": "收入",
  "Money out": "支出",
  "Net change": "净变化",
  "In": "收入",
  "Out": "支出",
  "Net": "净额",
  "Quick actions": "快捷操作",
  "Send": "付款",
  "Request": "收款",
  "Move": "转账",
  "Export": "导出",
  "Preparing…": "正在准备……",
  "Exported": "已导出",
  "Account details": "账户信息",
  "Account": "账户",
  "Routing number": "路由号",
  "Account number": "账号",
  "Interest": "利息",
  "Transactions": "交易记录",
  "Last 7 days": "近 7 天",
  "Last 30 days": "近 30 天",
  "Last 90 days": "近 90 天",
  "Last 12 months": "近 12 个月",
  "Search transactions": "搜索交易",
  "All": "全部",
  "Date": "日期",
  "Counterparty": "交易方",
  "Method": "方式",
  "Amount": "金额",
  "Today": "今天",
  "Yesterday": "昨天",
  "Show {k} more": "再显示 {k} 条",
  "No transactions match these filters": "没有符合筛选条件的交易",
  "Try another search or show all transactions.": "换个关键词，或者显示全部交易。",
  "Clear filters": "清除筛选",
  "No transactions in this period": "这段时间没有交易",
  "Pick a longer range to see older activity.": "选更长的时间范围，可以看到更早的记录。",
  "Couldn't load Treasury activity": "国债账户的记录没有加载出来",
  "The custodian didn't respond in time. The balance above is from 09:41.": "托管方没有及时响应。上方余额更新于 09:41。",
  "Try again": "重试",
  "Activity is unavailable until Treasury reconnects.": "国债账户重新连上之前，暂时看不到交易记录。",
  "Payments are off in this preview.": "预览里不能真的付款。",
  "Investment": "投资",
  "Design": "设计",
  "Contractor": "外包",
  "Infrastructure": "基础设施",
  "Rent": "房租",
  "Customer payment": "客户付款",
  "Legal": "法务",
  "Software": "软件",
  "Travel": "差旅",
  "Equipment": "设备",
  "Yield": "收益",
  "Transfer": "转账",
  "Benefits": "福利",
  "Wire": "电汇",
  "Card": "刷卡",
  "ACH": "ACH",
  "Transfer from Operating": "从运营账户转入",
  "December payroll": "12 月工资",
  "November payroll": "11 月工资",
  "T-bill coupon": "短期国债付息",
  "Treasury purchase": "买入短期国债",
};

const ACCOUNTS: Account[] = [
  { id: "operating", name: "Operating", last4: "3844", balance: 1284920.40, dayIn: 18400, dayOut: 15200, seed: 0.4 },
  { id: "reserve", name: "Reserve", last4: "7120", balance: 2650000.00, apy: "4.1%", dayIn: 2100, dayOut: 600, seed: 1.1 },
  { id: "payroll", name: "Payroll", last4: "5561", balance: 186430.75, dayIn: 9800, dayOut: 9500, seed: 2.3 },
  { id: "treasury", name: "Treasury", last4: "0094", balance: 4100000.00, apy: "4.6%", dayIn: 4200, dayOut: 1200, seed: 3.0, failsFirst: true },
];

const RANGES: Record<Range, { n: number; d: number; span: number; period: string; step: number }> = {
  "7D": { n: 7, d: 1, span: 7, period: "Last 7 days", step: 1 },
  "30D": { n: 30, d: 1, span: 30, period: "Last 30 days", step: 5 },
  "90D": { n: 13, d: 7, span: 90, period: "Last 90 days", step: 2 },
  "12M": { n: 12, d: 30, span: 365, period: "Last 12 months", step: 1 },
};
const RANGE_KEYS = Object.keys(RANGES) as Range[];

const TXNS: Txn[] = [
  { id: "t1", account: "operating", daysAgo: 0, name: "Harbor Ventures", category: "Investment", method: "Wire", amount: 250000.00 },
  { id: "t2", account: "operating", daysAgo: 0, name: "Lumen Studio", category: "Design", method: "ACH", amount: -4200.00 },
  { id: "t3", account: "operating", daysAgo: 1, name: "Arlo Benítez", category: "Contractor", method: "ACH", amount: -8750.00 },
  { id: "t4", account: "operating", daysAgo: 1, name: "Cloudmesh", category: "Infrastructure", method: "Card", amount: -2318.42 },
  { id: "t5", account: "operating", daysAgo: 3, name: "Pinecrest Realty", category: "Rent", method: "ACH", amount: -18500.00 },
  { id: "t6", account: "operating", daysAgo: 4, name: "Northwind Retail", category: "Customer payment", method: "ACH", amount: 42600.00 },
  { id: "t7", account: "operating", daysAgo: 6, name: "Fieldnote Legal", category: "Legal", method: "Wire", amount: -6400.00 },
  { id: "t8", account: "operating", daysAgo: 9, name: "Orbit Analytics", category: "Customer payment", method: "Wire", amount: 31250.00 },
  { id: "t9", account: "operating", daysAgo: 12, name: "Tessellate", category: "Software", method: "Card", amount: -1188.00 },
  { id: "t10", account: "operating", daysAgo: 15, name: "Kitebird Travel", category: "Travel", method: "Card", amount: -3412.67 },
  { id: "t11", account: "operating", daysAgo: 21, name: "Northwind Retail", category: "Customer payment", method: "ACH", amount: 38900.00 },
  { id: "t12", account: "operating", daysAgo: 27, name: "Pinecrest Realty", category: "Rent", method: "ACH", amount: -18500.00 },
  { id: "t13", account: "operating", daysAgo: 45, name: "Orbit Analytics", category: "Customer payment", method: "Wire", amount: 29800.00 },
  { id: "t14", account: "operating", daysAgo: 70, name: "Ferrous Hardware", category: "Equipment", method: "Card", amount: -12940.00 },
  { id: "t15", account: "operating", daysAgo: 160, name: "Juniper Seed Fund", category: "Investment", method: "Wire", amount: 500000.00 },
  { id: "r1", account: "reserve", daysAgo: 2, name: "Interest", category: "Yield", method: "Transfer", amount: 8922.31 },
  { id: "r2", account: "reserve", daysAgo: 18, name: "Transfer from Operating", category: "Transfer", method: "Transfer", amount: 100000.00 },
  { id: "r3", account: "reserve", daysAgo: 33, name: "Interest", category: "Yield", method: "Transfer", amount: 8640.12 },
  { id: "p1", account: "payroll", daysAgo: 1, name: "December payroll", category: "Payroll", method: "ACH", amount: -142380.55 },
  { id: "p2", account: "payroll", daysAgo: 2, name: "Transfer from Operating", category: "Transfer", method: "Transfer", amount: 150000.00 },
  { id: "p3", account: "payroll", daysAgo: 16, name: "Cobalt Benefits", category: "Benefits", method: "ACH", amount: -11240.00 },
  { id: "p4", account: "payroll", daysAgo: 31, name: "November payroll", category: "Payroll", method: "ACH", amount: -139870.10 },
  { id: "q1", account: "treasury", daysAgo: 9, name: "T-bill coupon", category: "Yield", method: "Transfer", amount: 15720.00 },
  { id: "q2", account: "treasury", daysAgo: 40, name: "Treasury purchase", category: "Investment", method: "Transfer", amount: -1000000.00 },
];

const NAV: { label: string; icon: LucideIcon }[] = [
  { label: "Home", icon: House }, { label: "Accounts", icon: Landmark }, { label: "Payments", icon: Send },
  { label: "Cards", icon: CreditCard }, { label: "Raise", icon: Rocket },
];
const ACTIONS: { label: string; icon: LucideIcon }[] = [
  { label: "Send", icon: Send }, { label: "Request", icon: ArrowDownLeft }, { label: "Move", icon: ArrowLeftRight },
];
const FILTERS: Filter[] = ["All", "Money in", "Money out"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const LOAD_MS = 650;
const FAIL_LOAD_MS = 900;
const PAGE = 8;
const TOTAL = ACCOUNTS.reduce((s, a) => s + a.balance, 0);
const EASE = [0.33, 1, 0.68, 1] as const;

const LangContext = createContext<{ lang: Lang; t: (s: string) => string }>({ lang: "en", t: (s) => s });
const useLang = () => useContext(LangContext);

const round2 = (x: number) => Math.round(x * 100) / 100;
const money = (v: number) => Math.abs(v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const signed = (v: number) => `${v >= 0 ? "+" : "−"} ${money(v)}`;
const compact = (v: number) => (v >= 1e6 ? `${(v / 1e6).toFixed(1)}M` : v >= 1e3 ? `${Math.round(v / 1e3)}K` : String(Math.round(v)));
const dayBefore = (k: number) => new Date(2026, 11, 5 - k);
const fmtDay = (date: Date, lang: Lang) => (lang === "zh" ? `${date.getMonth() + 1}月${date.getDate()}日` : `${MONTHS[date.getMonth()]} ${date.getDate()}`);
const initials = (name: string) => name.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase();

function series(account: Account, range: Range, lang: Lang): Point[] {
  const { n, d } = RANGES[range];
  return Array.from({ length: n }, (_, i) => {
    const value = {
      in: round2(account.dayIn * d * (1 + 0.32 * Math.sin(1.9 * i + account.seed))),
      out: round2(account.dayOut * d * (1 + 0.28 * Math.cos(1.3 * i + 2 * account.seed))),
    };
    if (range === "12M") {
      return { ...value, label: lang === "zh" ? `${i + 1}月` : MONTHS[i], title: lang === "zh" ? `2026年${i + 1}月` : `${MONTHS[i]} 2026` };
    }
    const day = fmtDay(dayBefore((n - 1 - i) * d), lang);
    const title = d === 7 ? (lang === "zh" ? `截至${day}的一周` : `Week to ${day}`) : day;
    return { ...value, label: day, title };
  });
}

function txnDate(daysAgo: number, lang: Lang, t: (s: string) => string) {
  if (daysAgo === 0) return t("Today");
  if (daysAgo === 1) return t("Yesterday");
  return fmtDay(dayBefore(daysAgo), lang);
}

function Logo({ className }: { className: string }) {
  return (
    <span className={`rounded-lg bg-foreground text-ink ${className}`}>
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-full"><circle cx="12" cy="12" r="7" fill="currentColor" /></svg>
    </span>
  );
}

function LanguageSwitch({ setLang }: { setLang: (l: Lang) => void }) {
  const { lang } = useLang();
  return (
    <div role="group" aria-label="Language" className="flex h-10 items-center rounded-lg bg-ink p-1">
      {(["en", "zh"] as const).map((l) => (
        <button key={l} type="button" data-lang={l} aria-pressed={lang === l} onClick={() => setLang(l)}
          className="h-8 rounded-md px-3 text-[13px] text-body transition-colors duration-200 aria-pressed:bg-ink-2 aria-pressed:text-foreground">
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

function SidebarContent({ onClose }: { onClose?: () => void }) {
  const { t } = useLang();
  const link = "flex h-10 items-center gap-3 rounded-lg px-3 text-[15px] transition-colors duration-300";
  return (
    <>
      <div className="flex h-16 items-center gap-3 px-5">
        <Logo className="size-9 p-2" />
        <span className="flex-1 text-[18px] font-medium tracking-[-0.01em]">Keel</span>
        {onClose && (
          <button type="button" onClick={onClose} aria-label={t("Close menu")} className="flex size-10 items-center justify-center rounded-lg bg-ink">
            <X size={18} />
          </button>
        )}
      </div>
      <div role="presentation" className="mx-3 mt-2 flex h-12 items-center gap-3 rounded-lg bg-ink px-3">
        <span className="flex size-7 items-center justify-center rounded-md bg-ink-2 font-mono text-[11px]">NL</span>
        <span className="min-w-0 flex-1 truncate text-[14px]">Northbeam Labs</span>
        <ChevronsUpDown size={14} className="text-muted" />
      </div>
      <nav className="mt-6 flex flex-col gap-1 px-3">
        {NAV.map(({ label, icon: Icon }, i) => (
          <a key={label} href="#" onClick={(e) => e.preventDefault()}
            className={`${link} ${i === 0 ? "bg-ink text-foreground" : "text-body hover:bg-ink hover:text-foreground"}`}>
            <Icon size={18} />{t(label)}
          </a>
        ))}
      </nav>
      <div className="mt-auto px-3 pb-4">
        <a href="#" onClick={(e) => e.preventDefault()} className={`${link} text-body hover:bg-ink hover:text-foreground`}>
          <Settings size={18} />{t("Settings")}
        </a>
        <div className="mt-3 flex items-center gap-3 border-t border-line px-2 pt-4">
          <span className="flex size-9 items-center justify-center rounded-full bg-ink-2 font-mono text-[12px]">ML</span>
          <span className="flex flex-col">
            <span className="text-[14px]">Mara Lindqvist</span>
            <span className="text-[12px] text-muted">{t("Admin")}</span>
          </span>
        </div>
      </div>
    </>
  );
}

function AccountCard({ account, selected, onSelect }: { account: Account; selected: boolean; onSelect: () => void }) {
  const { t, lang } = useLang();
  return (
    <button type="button" aria-pressed={selected} onClick={onSelect}
      className={`flex h-[120px] flex-col justify-between rounded-2xl p-5 text-left transition-colors duration-300 max-md:w-[240px] max-md:shrink-0 max-md:snap-start ${selected ? "bg-surface text-ink" : "bg-ink text-foreground hover:bg-ink-2"}`}>
      <span className="flex w-full items-center justify-between font-mono text-[11px] uppercase tracking-[0.08em]">
        <span className="flex items-center gap-2">
          <span className={selected ? "text-subtle" : "text-body"}>{t(account.name)}</span>
          {account.apy && (
            <span className={`rounded border px-1.5 py-0.5 text-[10px] ${selected ? "border-mint-deep/40 text-mint-deep" : "border-mint/40 text-mint"}`}>
              {lang === "zh" ? `${t("APY")} ${account.apy}` : `${account.apy} APY`}
            </span>
          )}
        </span>
        <span className="text-muted">•• {account.last4}</span>
      </span>
      <span className="text-[26px] font-medium leading-none tracking-[-0.01em] tabular">
        <span className="mr-1.5 font-mono text-[11px] font-normal text-muted">USD</span>{money(account.balance)}
      </span>
    </button>
  );
}

function Chart({ points }: { points: Point[] }) {
  const { t } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 240 });
  const [hover, setHover] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { w: W, h: H } = size;
  const n = points.length;
  const plotW = Math.max(W - 52, 0);
  const plotH = H - 40;
  const mid = 12 + plotH / 2;
  const M = 1.1 * Math.max(...points.map((p) => Math.max(p.in, p.out)));
  const slot = plotW / n;
  const bw = Math.min(0.56 * slot, 24);
  const step = n === 30 ? 5 : n === 13 ? 2 : 1;
  const scale = (v: number) => (v / M) * (plotH / 2);
  const hovered = hover == null ? null : points[hover];

  const onMove = (e: PointerEvent<SVGSVGElement>) => {
    const x = e.clientX - e.currentTarget.getBoundingClientRect().left;
    setHover(Math.min(Math.max(Math.floor(x / slot), 0), n - 1));
  };

  return (
    <div ref={ref} className="relative mt-4 h-[240px] max-md:h-[200px]">
      {W > 0 && (
        <svg width={W} height={H} className="block" onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
          {hover != null && <rect x={hover * slot} y={12} width={slot} height={plotH} fill="#e4e1da" />}
          <line x1={0} x2={plotW} y1={12} y2={12} stroke="#d6d3cc" strokeDasharray="3 4" />
          <line x1={0} x2={plotW} y1={12 + plotH} y2={12 + plotH} stroke="#d6d3cc" strokeDasharray="3 4" />
          <line x1={0} x2={plotW} y1={mid} y2={mid} stroke="#bfbcb7" />
          {points.map((p, i) => {
            const x = i * slot + (slot - bw) / 2;
            return (
              <g key={i}>
                <rect x={x} y={mid - scale(p.in)} width={bw} height={scale(p.in)} rx={2} fill="#1a1a1a" />
                <rect x={x} y={mid} width={bw} height={scale(p.out)} rx={2} fill="#bfbcb7" />
                {(n - 1 - i) % step === 0 && (
                  <text x={i * slot + slot / 2} y={H - 8} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={10} fill="#8e8c87">{p.label}</text>
                )}
              </g>
            );
          })}
          {[[12, `+${compact(M)}`], [mid, "0"], [12 + plotH, `−${compact(M)}`]].map(([y, label]) => (
            <text key={String(label)} x={plotW + 10} y={Number(y)} dominantBaseline="middle" fontFamily="JetBrains Mono" fontSize={10} fill="#8e8c87">{label}</text>
          ))}
        </svg>
      )}
      <AnimatePresence>
        {hovered && hover != null && (
          <motion.div key="tip" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}
            style={{ left: Math.min(Math.max(hover * slot + slot / 2 - 94, 0), W - 188) }}
            className="pointer-events-none absolute top-0 z-10 w-[188px] rounded-lg bg-ink px-3 py-2.5 text-foreground panel-shadow">
            <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">{hovered.title}</div>
            <div className="mt-1.5 flex justify-between text-[13px] tabular"><span>{t("In")}</span><span>{signed(hovered.in)}</span></div>
            <div className="mt-1.5 flex justify-between text-[13px] tabular"><span>{t("Out")}</span><span>{signed(-hovered.out)}</span></div>
            <div className="mt-1.5 flex justify-between text-[13px] font-medium tabular">
              <span>{t("Net")}</span><span className={hovered.in - hovered.out > 0 ? "text-mint" : ""}>{signed(hovered.in - hovered.out)}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Fade({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, ease: "easeOut" }} className={className}>
      {children}
    </motion.div>
  );
}

function EmptyBlock({ icon: Icon, title, text, action }: { icon: LucideIcon; title: string; text: string; action?: ReactNode }) {
  const { t } = useLang();
  return (
    <div className="flex flex-col items-center py-14 text-center">
      <Icon size={22} className="text-muted" />
      <div className="mt-3 text-[18px] font-light">{t(title)}</div>
      <div className="mt-1 text-[14px] text-subtle">{t(text)}</div>
      {action}
    </div>
  );
}

const GRID = "grid grid-cols-[96px_minmax(0,1fr)_120px_160px] gap-4";

export default function App() {
  const reduce = useReducedMotion();
  const [lang, setLangState] = useState<Lang>(() => {
    try { return localStorage.getItem("lang") === "zh" ? "zh" : "en"; } catch { return "en"; }
  });
  const t = useCallback((s: string) => (lang === "zh" && ZH[s] != null ? ZH[s] : s), [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("lang", l); } catch { /* storage blocked */ }
  };
  useEffect(() => { document.documentElement.lang = lang === "zh" ? "zh-CN" : "en"; }, [lang]);

  const [accountId, setAccountId] = useState<AccountId>("operating");
  const [range, setRange] = useState<Range>("30D");
  const [status, setStatus] = useState<Status>("ready");
  const [loaded, setLoaded] = useState<Set<AccountId>>(() => new Set(["operating"]));
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("All");
  const [visible, setVisible] = useState(PAGE);
  const [exportPhase, setExportPhase] = useState<ExportPhase>("idle");
  const [toast, setToast] = useState(0);
  const [drawer, setDrawer] = useState(false);
  const loadRef = useRef(0);
  const toastTimer = useRef<number | undefined>(undefined);

  const account = ACCOUNTS.find((a) => a.id === accountId)!;
  const points = useMemo(() => series(account, range, lang), [account, range, lang]);
  const totals = useMemo(() => {
    const inSum = round2(points.reduce((s, p) => s + p.in, 0));
    const outSum = round2(points.reduce((s, p) => s + p.out, 0));
    return { inSum, outSum, net: round2(inSum - outSum) };
  }, [points]);

  const inRange = TXNS.filter((x) => x.account === accountId && x.daysAgo < RANGES[range].span);
  const q = query.trim().toLowerCase();
  const rows = inRange.filter((x) =>
    (filter === "All" || (filter === "Money in" ? x.amount > 0 : x.amount < 0)) &&
    (!q || [x.name, x.category, t(x.name), t(x.category)].some((s) => s.toLowerCase().includes(q))));

  const load = (next: AccountId, retry = false) => {
    const token = ++loadRef.current;
    const target = ACCOUNTS.find((a) => a.id === next)!;
    const fails = !!target.failsFirst && !loaded.has(next) && !retry;
    setStatus("loading");
    setVisible(PAGE);
    window.setTimeout(() => {
      if (token !== loadRef.current) return;
      if (fails) { setStatus("error"); return; }
      setLoaded((s) => new Set(s).add(next));
      setStatus("ready");
    }, fails ? FAIL_LOAD_MS : LOAD_MS);
  };

  const selectAccount = (id: AccountId) => {
    if (id === accountId) return;
    setAccountId(id);
    load(id);
  };
  const selectRange = (r: Range) => {
    if (r === range) return;
    setRange(r);
    load(accountId);
  };

  const showToast = () => {
    setToast((n) => n + 1);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(0), 2400);
  };

  const runExport = () => {
    if (exportPhase !== "idle") return;
    setExportPhase("preparing");
    window.setTimeout(() => {
      setExportPhase("done");
      window.setTimeout(() => setExportPhase("idle"), 1800);
    }, 1200);
  };

  const clearFilters = () => { setQuery(""); setFilter("All"); setVisible(PAGE); };

  const enter = (i: number) => (reduce ? {} : {
    initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay: 0.06 * i, ease: EASE },
  });

  const statItems = [
    { label: "Money in", value: signed(totals.inSum), cls: "" },
    { label: "Money out", value: signed(-totals.outSum), cls: "" },
    { label: "Net change", value: signed(totals.net), cls: totals.net > 0 ? "text-mint-deep" : "text-ink" },
  ];
  const ExportIcon = exportPhase === "preparing" ? LoaderCircle : exportPhase === "done" ? Check : Download;
  const exportLabel = exportPhase === "preparing" ? "Preparing…" : exportPhase === "done" ? "Exported" : "Export";
  const sendButton = (extra: string) => (
    <button type="button" onClick={showToast}
      className={`flex h-10 items-center justify-center gap-2 rounded-lg bg-foreground px-4 text-[14px] font-medium text-ink transition-opacity duration-300 hover:opacity-85 ${extra}`}>
      <Send size={14} />{t("Send a payment")}
    </button>
  );

  return (
    <LangContext.Provider value={{ lang, t }}>
      <div className="flex h-dvh overflow-hidden bg-background font-sans text-foreground">
        <aside className="hidden h-full w-[240px] shrink-0 flex-col border-r border-line bg-black md:flex">
          <SidebarContent />
        </aside>

        <AnimatePresence>
          {drawer && (
            <>
              <motion.div key="scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
                onClick={() => setDrawer(false)} className="fixed inset-0 z-40 bg-black/60 md:hidden" />
              <motion.aside key="drawer" initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }} transition={{ duration: reduce ? 0 : 0.25, ease: EASE }}
                className="fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col bg-black md:hidden">
                <SidebarContent onClose={() => setDrawer(false)} />
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        <main className="scroll-thin min-w-0 flex-1 overflow-y-auto">
          <div className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-line bg-background px-4 md:hidden">
            <span className="flex items-center gap-2.5">
              <Logo className="size-8 p-[7px]" />
              <span className="text-[17px] font-medium tracking-[-0.01em]">Keel</span>
            </span>
            <span className="flex items-center gap-2">
              <LanguageSwitch setLang={setLang} />
              <button type="button" onClick={() => setDrawer(true)} aria-label={t("Open menu")} className="flex size-10 items-center justify-center rounded-lg bg-ink">
                <Menu size={18} />
              </button>
            </span>
          </div>

          <div className="mx-auto w-full max-w-[1152px] px-10 pb-12 pt-8 max-md:px-4 max-md:pb-8 max-md:pt-5">
            <motion.header {...enter(0)} className="flex items-end justify-between gap-6 max-md:flex-col max-md:items-stretch max-md:gap-4">
              <div>
                <div className="font-mono text-[12px] uppercase tracking-[0.08em] text-muted">{t("Saturday, December 5")}</div>
                <h1 className="display mt-2 text-[40px] font-light leading-[1.15] tracking-[-0.01em] max-md:text-[30px]">{t("Good morning, Mara")}</h1>
              </div>
              <div className="flex items-center gap-3 max-md:hidden">
                <LanguageSwitch setLang={setLang} />
                {sendButton("")}
              </div>
              {sendButton("w-full md:hidden")}
            </motion.header>

            <motion.section {...enter(1)}>
              <div className="mt-8 flex items-baseline justify-between font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                <span>{t("Accounts")}</span>
                <span className="tabular">{t("Total")} USD {money(TOTAL)}</span>
              </div>
              <div className="mt-3 grid grid-cols-4 gap-3 max-lg:grid-cols-2 max-md:-mx-4 max-md:flex max-md:snap-x max-md:snap-mandatory max-md:overflow-x-auto max-md:px-4 max-md:pb-1">
                {ACCOUNTS.map((a) => <AccountCard key={a.id} account={a} selected={a.id === accountId} onSelect={() => selectAccount(a.id)} />)}
              </div>
            </motion.section>

            <motion.div {...enter(2)} className="mt-4 grid grid-cols-[minmax(0,1fr)_320px] gap-4 max-lg:grid-cols-1">
              <section className="rounded-2xl bg-surface p-7 text-ink max-md:p-5">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="display whitespace-nowrap text-[24px] font-light leading-[1.15]">{t("Cash flow")}</h2>
                  <div className="flex rounded-lg bg-surface-deep p-1">
                    {RANGE_KEYS.map((r) => (
                      <button key={r} type="button" aria-pressed={r === range} onClick={() => selectRange(r)}
                        className={`h-8 min-w-[52px] rounded-md px-3 max-md:min-w-0 max-md:px-2.5 font-mono text-[12px] uppercase transition-colors duration-200 ${r === range ? "bg-ink text-foreground" : "text-subtle hover:text-ink"}`}>
                        {t(r)}
                      </button>
                    ))}
                  </div>
                </div>
                {status === "error" ? (
                  <div className="flex h-[330px] flex-col items-center justify-center text-center">
                    <CloudOff size={22} className="text-muted" />
                    <div className="mt-3 text-[18px] font-light">{t("Couldn't load Treasury activity")}</div>
                    <div className="mt-1 max-w-[340px] text-[14px] text-subtle">{t("The custodian didn't respond in time. The balance above is from 09:41.")}</div>
                    <button type="button" onClick={() => load(accountId, true)}
                      className="mt-5 flex h-10 items-center gap-2 rounded-lg bg-ink px-4 text-[14px] text-foreground panel-shadow transition-opacity duration-300 hover:opacity-85">
                      <RotateCcw size={14} />{t("Try again")}
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="mt-6 grid grid-cols-3 gap-6 border-b border-rule pb-6 max-md:grid-cols-1 max-md:gap-3">
                      {statItems.map((s) => (
                        <div key={s.label} className="max-md:flex max-md:items-baseline max-md:justify-between">
                          <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">{t(s.label)}</div>
                          {status === "loading"
                            ? <div className="skeleton mt-2 h-6 w-28 rounded-md" />
                            : <div className={`mt-2 text-[24px] font-medium leading-none tabular max-md:mt-0 max-md:text-[17px] ${s.cls}`}>{s.value}</div>}
                        </div>
                      ))}
                    </div>
                    <div className="mt-5 flex items-center gap-5 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                      <span className="flex items-center gap-2"><span className="size-2 rounded-sm bg-ink" />{t("Money in")}</span>
                      <span className="flex items-center gap-2"><span className="size-2 rounded-sm bg-body" />{t("Money out")}</span>
                    </div>
                    {status === "loading"
                      ? <div className="mt-4 h-[240px] max-md:h-[200px]"><div className="skeleton h-full w-full rounded-xl" /></div>
                      : <Fade key={`${accountId}-${range}`}><Chart points={points} /></Fade>}
                  </>
                )}
              </section>

              <div className="flex flex-col gap-4">
                <section className="rounded-2xl bg-ink p-5">
                  <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">{t("Quick actions")}</div>
                  <div className="mt-4 grid grid-cols-2 gap-2 max-lg:grid-cols-4 max-md:grid-cols-2">
                    {ACTIONS.map(({ label, icon: Icon }) => (
                      <button key={label} type="button" onClick={showToast}
                        className="flex h-[88px] flex-col justify-between rounded-lg bg-ink-2 p-3.5 text-left text-[14px] text-foreground transition-colors duration-300 hover:bg-ink-3">
                        <Icon size={18} />{t(label)}
                      </button>
                    ))}
                    <button type="button" onClick={runExport} disabled={exportPhase !== "idle"}
                      className="flex h-[88px] flex-col justify-between rounded-lg bg-ink-2 p-3.5 text-left text-[14px] text-foreground transition-colors duration-300 hover:bg-ink-3">
                      <ExportIcon size={18} className={exportPhase === "preparing" ? "spin" : exportPhase === "done" ? "text-mint" : ""} />
                      {t(exportLabel)}
                    </button>
                  </div>
                </section>
                <section className="rounded-2xl bg-surface p-5 text-ink">
                  <div className="flex items-center gap-2 text-[16px]"><Landmark size={16} />{t("Account details")}</div>
                  <div className="mt-2">
                    {[
                      ["Account", t(account.name)],
                      ["Routing number", <span className="font-mono">•••• 2210</span>],
                      ["Account number", <span className="font-mono">•••• •••• {account.last4}</span>],
                      ["Interest", account.apy ? (lang === "zh" ? `${t("APY")} ${account.apy}` : `${account.apy} APY`) : "—"],
                    ].map(([label, value]) => (
                      <div key={String(label)} className="flex items-center justify-between border-b border-rule-soft py-2.5 text-[13px] last:border-b-0">
                        <span className="text-subtle">{t(String(label))}</span><span>{value}</span>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </motion.div>

            <motion.section {...enter(3)} className="mt-4 rounded-2xl bg-surface p-7 text-ink max-md:p-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-baseline gap-3 max-md:flex-col max-md:gap-1">
                  <h2 className="display text-[24px] font-light leading-[1.15]">{t("Transactions")}</h2>
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">{t(account.name)} · {t(RANGES[range].period)}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2 max-md:w-full">
                  <div className="relative max-md:w-full">
                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                    <input value={query} onChange={(e) => { setQuery(e.target.value); setVisible(PAGE); }} placeholder={t("Search transactions")}
                      className="h-9 w-[240px] rounded-lg border border-rule bg-transparent pl-9 pr-3 text-[14px] text-ink outline-none transition-colors duration-200 placeholder:text-muted focus:border-ink max-md:w-full" />
                  </div>
                  {FILTERS.map((f) => (
                    <button key={f} type="button" aria-pressed={f === filter} onClick={() => { setFilter(f); setVisible(PAGE); }}
                      className={`h-9 rounded-full border px-4 text-[13px] transition-colors duration-200 ${f === filter ? "border-ink bg-ink text-foreground" : "border-rule text-subtle hover:border-muted"}`}>
                      {t(f)}
                    </button>
                  ))}
                </div>
              </div>

              <div className={`mt-5 ${GRID} border-b border-rule pb-2 font-mono text-[11px] uppercase tracking-[0.08em] text-muted max-md:hidden`}>
                <span>{t("Date")}</span><span>{t("Counterparty")}</span><span>{t("Method")}</span><span className="text-right">{t("Amount")}</span>
              </div>

              {status === "loading" ? (
                <div>
                  {Array.from({ length: 6 }, (_, i) => (
                    <div key={i} className="flex items-center gap-3 border-b border-rule-soft py-3">
                      <div className="skeleton size-8 rounded-full" /><div className="skeleton h-3 w-40 rounded" /><div className="skeleton ml-auto h-3 w-20 rounded" />
                    </div>
                  ))}
                </div>
              ) : status === "error" ? (
                <div className="py-14 text-center text-[14px] text-subtle">{t("Activity is unavailable until Treasury reconnects.")}</div>
              ) : inRange.length === 0 ? (
                <EmptyBlock icon={CalendarX} title="No transactions in this period" text="Pick a longer range to see older activity." />
              ) : rows.length === 0 ? (
                <EmptyBlock icon={SearchX} title="No transactions match these filters" text="Try another search or show all transactions."
                  action={<button type="button" onClick={clearFilters} className="mt-5 h-9 rounded-full border border-ink px-4 text-[13px] transition-colors duration-200 hover:bg-ink hover:text-foreground">{t("Clear filters")}</button>} />
              ) : (
                <Fade key={`${accountId}-${range}`}>
                  {rows.slice(0, visible).map((x) => {
                    const date = txnDate(x.daysAgo, lang, t);
                    return (
                      <div key={x.id} className={`-mx-3 ${GRID} items-center rounded-lg border-b border-rule-soft px-3 py-3 text-[14px] transition-colors duration-200 hover:bg-[#e9e6e0] max-md:grid-cols-[minmax(0,1fr)_auto] max-md:gap-3`}>
                        <span className="font-mono text-[12px] text-subtle max-md:hidden">{date}</span>
                        <span className="flex min-w-0 items-center gap-3">
                          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-ink font-mono text-[10px] text-foreground">{initials(x.name)}</span>
                          <span className="flex min-w-0 flex-col">
                            <span className="truncate">{t(x.name)}</span>
                            <span className="text-[12px] text-muted"><span className="md:hidden">{date} · </span>{t(x.category)}</span>
                          </span>
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-subtle max-md:hidden">{t(x.method)}</span>
                        <span className={`text-right font-mono text-[14px] tabular ${x.amount > 0 ? "text-mint-deep" : "text-ink"}`}>{signed(x.amount)}</span>
                      </div>
                    );
                  })}
                  {rows.length > visible && (
                    <div className="mt-4 flex justify-center">
                      <button type="button" onClick={() => setVisible((v) => v + PAGE)}
                        className="h-9 rounded-full border border-rule px-4 text-[13px] transition-colors duration-200 hover:border-ink">
                        {t("Show {k} more").replace("{k}", String(Math.min(PAGE, rows.length - visible)))}
                      </button>
                    </div>
                  )}
                </Fade>
              )}
            </motion.section>
          </div>
        </main>

        <AnimatePresence>
          {toast > 0 && (
            <motion.div key="toast" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} transition={{ duration: 0.25, ease: EASE }}
              className="fixed bottom-6 left-1/2 z-50 flex h-11 -translate-x-1/2 items-center gap-2 rounded-lg bg-foreground px-4 text-[14px] text-ink panel-shadow">
              <Info size={16} />{t("Payments are off in this preview.")}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </LangContext.Provider>
  );
}
