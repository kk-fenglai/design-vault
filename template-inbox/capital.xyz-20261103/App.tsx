/* index.css
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&family=JetBrains+Mono:wght@400&family=Noto+Sans+SC:wght@300;400;500&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-background: #040503;
  --color-black: #000000;
  --color-surface: #efece6;
  --color-surface-deep: #e9e6e0;
  --color-foreground: #efece6;
  --color-body: #bfbcb7;
  --color-muted: #8e8c87;
  --color-ink: #1a1a1a;
  --color-ink-deep: #161616;
  --color-accent: #ed5145;
  --color-mint: #a5efd9;
  --color-line: #302f2f;
}
html, body { overflow-x: clip; }
html { background: #040503; color: #efece6; -webkit-font-smoothing: antialiased; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .display { line-height: 1.3; }
.dock { background: linear-gradient(270deg, rgba(26,26,26,0.8), rgba(10,10,10,0.8)); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); box-shadow: 0 8px 24px rgba(26,26,26,0.4); }
.dock-link { color: #bfbcb7; transition: color 0.6s cubic-bezier(0.33,1,0.68,1); }
.dock-link:hover { color: #efece6; }
.dock-step { position: relative; }
.dock-step::after { content: ""; position: absolute; left: 12px; right: 12px; bottom: -8px; height: 2px; background: #efece6; opacity: 0; transition: opacity 0.4s cubic-bezier(0.33,1,0.68,1); }
.dock-step[aria-current="step"]::after { opacity: 1; }
.pill { height: 41px; padding: 0 24px; border-radius: 24px; border: 1px solid #bfbcb7; background: transparent; color: #1a1a1a; font-size: 16px; font-weight: 400; transition: opacity 0.4s cubic-bezier(0.33,1,0.68,1), border-color 0.4s cubic-bezier(0.33,1,0.68,1); }
.pill:hover { opacity: 0.76; border-color: #8e8c87; }
.pill[aria-pressed="true"] { border-color: #1a1a1a; }
@keyframes glow-rotate { to { transform: rotate(360deg); } }
.glow { box-shadow: 0 4px 4px rgba(0,0,0,0.05), inset 0 0 20px -1px rgba(255,122,112,0.5), inset 0 4px 20px -1px #ff7a70; transition: transform 0.2s; }
.glow:hover { transform: scale(1.03); }
.glow-ring { background: conic-gradient(from 0deg, rgba(255,122,112,0) 0deg, rgba(255,122,112,0.35) 120deg, rgba(255,122,112,0) 240deg); filter: blur(25px); animation: glow-rotate 4s linear infinite; }
.panel-shadow { box-shadow: 0 6px 20px rgba(0,0,0,0.2); }
@media (prefers-reduced-motion: reduce) { .glow-ring { animation: none; } }
*/

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, ChevronDown, CreditCard, Fingerprint, Hexagon, Landmark, Menu, Nfc, Plus, Rocket, Search, Send, Settings, Smartphone, UserPlus, Wifi, X } from "lucide-react";

// ---------- Language (EN / 中文) ----------
type Lang = "en" | "zh";
type T = (s: string) => string;
const ZH: Record<string, string> = {
  "Keel · Business banking for growing companies": "Keel · 成长型公司的企业银行账户",
  "Blog": "博客",
  "Stories": "创始人故事",
  "Company": "公司",
  "Help": "帮助",
  "Get started": "立即开户",
  "Open menu": "打开菜单",
  "Close menu": "关闭菜单",
  "Primary": "主导航",
  "Language": "语言",
  "Raise": "融资",
  "Hold": "存放",
  "Spend": "消费",
  "Pay": "付款",
  "Keel now supports multi-entity · Read more": "Keel 现已支持多主体账户 · 了解更多",
  "Run your company on a better bank": "让公司跑在更好的银行账户上",
  "Open an account": "开设账户",
  "See how it works": "看看怎么用",
  "Getting started": "开始使用",
  "Welcome to your new Keel business account": "欢迎使用你的 Keel 企业账户",
  "Show suggestions": "查看建议",
  "Balance": "余额",
  "Options": "选项",
  "Send a payment": "发起付款",
  "Available now": "可用余额",
  "Earning 4.1% APY": "年化收益 4.1%",
  "On its way": "在途",
  "Account details": "账户信息",
  "Routing number": "路由号码",
  "Account number": "账号",
  "Transactions": "交易记录",
  "Today": "今天",
  "Investor · SAFE": "投资人 · SAFE",
  "Vendor · Design": "供应商 · 设计",
  "Contractor · Engineering": "承包商 · 工程",
  "Put idle cash to work from day one": "从第一天起，让闲置资金产生收益",
  "No fees, no minimums, and fundraising tools built into the same account.": "没有手续费、没有最低余额，融资工具也内置在同一个账户里。",
  "Trusted by 2,400+ companies": "2,400 多家公司的选择",
  "Create a SAFE": "创建 SAFE",
  "Invite investor": "邀请投资人",
  "Search": "搜索",
  "Active": "已激活",
  "3 investors": "3 位投资人",
  "Post-money, 8M cap, 20% discount": "投后估值，上限 8M，折扣 20%",
  "Done": "已完成",
  "Open a round, collect signed SAFEs and watch the money land in the same account.": "开启一轮融资，收集签好的 SAFE，款项直接到同一个账户。",
  "Set the round size, the cap and the discount once. Investors sign and wire in a few taps, and every dollar shows up next to your operating balance.": "本轮额度、估值上限和折扣只需设置一次。投资人几步就能签署并汇款，每一笔都显示在你的运营余额旁边。",
  "Park operating cash and reserves in one account that pays yield from day one.": "把运营资金和储备金放在同一个账户里，从第一天起就有收益。",
  "Balances are swept into treasury funds every evening and back before you need them. No tiers, no lock-ups, and a single statement at month end.": "余额每天傍晚自动转入货币基金，需要用时再转回来。没有分级、没有锁定期，月底只有一张对账单。",
  "Issue a team card in a tap and spend the money as soon as it arrives.": "一键开出团队卡，资金到账即可使用。",
  "Create virtual cards for each vendor, freeze any of them from your phone and add them to your wallet for contactless payments. Spending has never been this easy to see.": "为每家供应商创建虚拟卡，随时在手机上冻结，也可以加入钱包进行免接触支付。花出去的每一笔都看得清清楚楚。",
  "Pay contractors and vendors straight from your balance without a third-party tool.": "直接从余额向承包商和供应商付款，不需要第三方工具。",
  "Enter the recipient once, choose an amount and send a domestic wire or an ACH transfer for free. Recurring payments run themselves.": "收款人只需录入一次，选好金额就能免费发起本地电汇或 ACH 转账。定期付款会自动执行。",
  "Founders": "创始人",
  "Investors": "投资人",
  "Round size · USD": "本轮融资额 · USD",
  "SAFE · post-money": "SAFE · 投后估值",
  "Valuation cap": "估值上限",
  "Discount": "折扣",
  "Share round link": "分享融资链接",
  "Move money": "转账",
  "Team card": "团队卡",
  "Expires 09 / 2029": "有效期至 09 / 2029",
  "CVV 381": "CVV 381",
  "Freeze card": "冻结卡片",
  "Add to wallet": "添加到钱包",
  "Choose an amount": "选择金额",
  "Amount (USD)": "金额（USD）",
  "Memo": "备注",
  "Continue": "继续",
  "Keel wherever you work": "无论在哪里办公，Keel 都在",
  "Your account on iOS and the web.": "在 iOS 和网页上随时查看账户。",
  "Get the iOS app": "获取 iOS 应用",
  "Keel founder series": "Keel 创始人系列",
  "Built around the way founders actually work": "按创始人真实的工作方式打造",
  "Co-founder of Alder": "Alder 联合创始人",
  "Co-founder of Strand": "Strand 联合创始人",
  "Co-founder of Plinth": "Plinth 联合创始人",
  "Join": "加入",
  "Terms": "条款",
  "Privacy": "隐私",
  "Contact": "联系我们",
  "Keel Financial Inc. is a financial technology company, not a bank. Banking services are provided by partner banks.": "Keel Financial Inc. 是一家金融科技公司，不是银行。银行服务由合作银行提供。",
};
const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
};
function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try { return localStorage.getItem("lang") === "zh" ? "zh" : "en"; } catch { return "en"; }
  });
  const setLang = (l: Lang) => { setLangState(l); try { localStorage.setItem("lang", l); } catch {} };
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh" ? ZH["Keel · Business banking for growing companies"] : "Keel · Business banking for growing companies";
  }, [lang]);
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}
function LangSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  const cls = (active: boolean) => `flex h-10 w-11 items-center justify-center rounded-lg text-[13px] font-normal transition-colors duration-300 ${active ? "bg-foreground text-ink" : "bg-ink text-body"}`;
  return (
    <div role="group" aria-label={t("Language")} className="flex items-center gap-1">
      <button type="button" data-lang="en" aria-pressed={lang === "en"} className={cls(lang === "en")} onClick={() => setLang("en")}>EN</button>
      <button type="button" data-lang="zh" aria-pressed={lang === "zh"} className={cls(lang === "zh")} onClick={() => setLang("zh")}>中文</button>
    </div>
  );
}

// ---------- Data ----------
const EASE = [0.33, 1, 0.68, 1] as const;
const reveal = {
  initial: { opacity: 0, y: 104 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { y: { duration: 0.8, ease: EASE }, opacity: { duration: 0.4, ease: EASE } },
};
const DOCK_LINKS = ["Blog", "Stories", "Company", "Help"];
const STEP_NAMES = ["Raise", "Hold", "Spend", "Pay"];
const STEP_ICONS = [Rocket, Landmark, CreditCard, Send];
const STEPS = [
  { h2: "Raise", p1: "Open a round, collect signed SAFEs and watch the money land in the same account.", p2: "Set the round size, the cap and the discount once. Investors sign and wire in a few taps, and every dollar shows up next to your operating balance." },
  { h2: "Hold", p1: "Park operating cash and reserves in one account that pays yield from day one.", p2: "Balances are swept into treasury funds every evening and back before you need them. No tiers, no lock-ups, and a single statement at month end." },
  { h2: "Spend", p1: "Issue a team card in a tap and spend the money as soon as it arrives.", p2: "Create virtual cards for each vendor, freeze any of them from your phone and add them to your wallet for contactless payments. Spending has never been this easy to see." },
  { h2: "Pay", p1: "Pay contractors and vendors straight from your balance without a third-party tool.", p2: "Enter the recipient once, choose an amount and send a domestic wire or an ACH transfer for free. Recurring payments run themselves." },
];
const TRANSACTIONS = [
  { name: "Harbor Ventures", sub: "Investor · SAFE", amount: "+ 25,000.00" },
  { name: "Lumen Studio", sub: "Vendor · Design", amount: "− 4,200.00" },
  { name: "Arlo Benítez", sub: "Contractor · Engineering", amount: "− 8,750.00" },
];
const FOUNDERS = [
  { src: "https://assets.mixkit.co/videos/4801/4801-720.mp4", name: "Mara Lindqvist", role: "Co-founder of Alder" },
  { src: "https://assets.mixkit.co/videos/13218/13218-720.mp4", name: "Theo Okafor", role: "Co-founder of Strand" },
  { src: "https://assets.mixkit.co/videos/4813/4813-720.mp4", name: "Ines Moreau", role: "Co-founder of Plinth" },
];

const LogoMark = ({ size = 24 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true"><circle cx="12" cy="12" r="7" fill="currentColor" /></svg>
);
const eyebrow = "font-mono text-[11px] uppercase tracking-[0.08em] text-muted";

// ---------- Fake UI ----------
function Dashboard() {
  const t = useT();
  return (
    <div role="presentation" className="flex h-full w-full overflow-hidden rounded-2xl bg-ink-deep text-foreground">
      <div className="flex w-[72px] shrink-0 flex-col items-center gap-3 border-r border-line py-5">
        <span className="block size-7 rounded-md bg-foreground p-[6px] text-ink"><LogoMark size={16} /></span>
        <span className="mt-2 flex size-9 items-center justify-center rounded-lg bg-[#2a2a2a]"><Landmark size={16} /></span>
        <span className="flex size-9 items-center justify-center rounded-lg bg-ink"><CreditCard size={16} /></span>
        <span className="flex size-9 items-center justify-center rounded-lg bg-ink"><Rocket size={16} /></span>
        <span className="flex size-9 items-center justify-center rounded-lg bg-ink"><Settings size={16} /></span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center justify-between gap-4 bg-ink px-8 py-5">
          <div className="flex-1">
            <span className={`block ${eyebrow}`}>{t("Getting started")}</span>
            <span className="mt-1 block text-[16px] text-foreground">{t("Welcome to your new Keel business account")}</span>
          </div>
          <span className="flex h-9 w-[150px] shrink-0 items-center justify-center gap-2 rounded-lg border border-line text-[13px] text-foreground">{t("Show suggestions")} <ChevronDown size={14} /></span>
        </div>
        <div className="mt-4 flex-1 rounded-t-2xl bg-surface px-10 py-8 text-ink">
          <div className="flex items-center justify-between">
            <span className="flex-1 text-[26px] font-light">{t("Balance")}</span>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-[88px] items-center justify-center rounded-lg border border-[#d6d3cc] text-[13px]">{t("Options")}</span>
              <span className="panel-shadow flex h-10 w-[172px] items-center justify-center gap-2 rounded-lg bg-ink text-[13px] text-foreground"><Send size={12} />{t("Send a payment")}</span>
            </div>
          </div>
          <div className="my-6 h-px bg-[#d6d3cc]" />
          <div className="flex gap-8">
            <div className="w-[42%] shrink-0 rounded-xl bg-surface-deep p-6">
              <span className={eyebrow}>{t("Available now")}</span>
              <span className="ml-3 inline-flex h-6 items-center rounded border border-mint px-2 font-mono text-[10px] uppercase tracking-[0.08em] text-[#1f6f58]">{t("Earning 4.1% APY")}</span>
              <span className="mt-3 block text-[36px] font-medium leading-none"><span className="mr-1 text-[14px] font-normal text-muted">USD</span>1,284,920.40</span>
              <span className={`mt-5 block ${eyebrow}`}>{t("On its way")}</span>
              <span className="mt-1 block text-[22px] font-medium">36,000.00</span>
            </div>
            <div className="flex-1 p-2">
              <span className="flex items-center gap-2 text-[16px]"><Landmark size={16} />{t("Account details")}</span>
              <div className="mt-5 flex items-center justify-between text-[13px]"><span className="flex-1">{t("Routing number")}</span><span className="font-mono">•••• •••• 2210</span></div>
              <div className="mt-4 flex items-center justify-between text-[13px]"><span className="flex-1">{t("Account number")}</span><span className="font-mono">•••• •••• 3844</span></div>
            </div>
          </div>
          <span className="mt-8 block text-[20px] font-light">{t("Transactions")}</span>
          <span className={`mt-3 block ${eyebrow}`}>{t("Today")}</span>
          {TRANSACTIONS.map((row) => (
            <div key={row.name} className="flex items-center justify-between border-b border-[#e0ddd6] py-3 text-[13px]">
              <div className="flex flex-1 items-center gap-3">
                <span className="size-8 shrink-0 rounded-full bg-ink" />
                <div className="flex-1"><span className="block">{row.name}</span><span className="block text-muted">{t(row.sub)}</span></div>
              </div>
              <span className="font-mono">{row.amount}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Phone() {
  const t = useT();
  return (
    <div role="presentation" className="flex h-full w-full flex-col overflow-hidden rounded-[32px] bg-surface p-4 text-ink">
      <div className="flex items-center justify-between font-mono text-[11px] text-muted"><span className="flex-1">9:41</span><Wifi size={12} /></div>
      <div className="mt-6 flex items-center justify-between"><span className="flex-1 text-[28px] font-light">{t("Raise")}</span><span className="size-9 shrink-0 rounded-full bg-ink" /></div>
      <div className="mt-5 flex flex-col gap-2">
        <span className="panel-shadow flex h-11 items-center justify-center gap-2 rounded-lg bg-ink text-[13px] text-foreground"><Plus size={14} />{t("Create a SAFE")}</span>
        <span className="flex h-11 items-center justify-center gap-2 rounded-lg border border-[#d6d3cc] text-[13px]"><UserPlus size={14} />{t("Invite investor")}</span>
      </div>
      <div className="mt-5 flex h-10 items-center gap-2 rounded-lg bg-surface-deep px-3 text-[13px] text-muted"><Search size={14} /><span className="flex-1">{t("Search")}</span></div>
      <div className="mt-5 rounded-xl bg-white p-4">
        <div className="flex items-center gap-2 text-[11px] text-muted"><span className="size-2 rounded-full bg-mint" /><span>{t("Active")}</span><span>·</span><span className="flex-1">{t("3 investors")}</span></div>
        <span className="mt-2 block text-[13px]">{t("Post-money, 8M cap, 20% discount")}</span>
      </div>
      <div className="mt-3 flex items-center gap-3 rounded-xl bg-white p-4 text-[13px]"><span className="flex-1">Noor Haddad</span><span className="rounded bg-mint px-2 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#1f6f58]">{t("Done")}</span></div>
    </div>
  );
}

function RaiseMock() {
  const t = useT();
  const [who, setWho] = useState<"founders" | "investors">("founders");
  return (
    <div role="presentation" className="w-full max-w-[320px]">
      <div className="flex w-full gap-2">
        <button type="button" className="pill flex-1" aria-pressed={who === "founders"} onClick={() => setWho("founders")}>{t("Founders")}</button>
        <button type="button" className="pill flex-1" aria-pressed={who === "investors"} onClick={() => setWho("investors")}>{t("Investors")}</button>
      </div>
      <div className="mt-6 w-full rounded-xl bg-surface-deep p-6">
        <span className={eyebrow}>{t("Round size · USD")}</span>
        <span className="mt-2 block text-[36px] font-medium leading-none text-ink">30,000</span>
        {[["SAFE · post-money", "—"], ["Valuation cap", "8,000,000"], ["Discount", "20%"]].map(([k, v], i) => (
          <div key={k} className={`${i === 0 ? "mt-4" : "mt-3"} flex items-center justify-between border-t border-[#dcd9d2] pt-3 text-[13px] text-ink`}><span className="flex-1 text-muted">{t(k)}</span><span>{v}</span></div>
        ))}
        <span className="panel-shadow mt-5 flex h-11 items-center justify-center gap-2 rounded-lg bg-ink text-[13px] text-foreground">{t("Share round link")}</span>
      </div>
    </div>
  );
}
function HoldMock() {
  const t = useT();
  return (
    <div role="presentation" className="w-full max-w-[328px] rounded-2xl border border-[#dcd9d2] bg-surface-deep p-5">
      <span className={eyebrow}>{t("Available now")}</span>
      <span className="mt-2 block text-[36px] font-medium leading-none text-ink"><span className="mr-1 text-[14px] font-normal text-muted">USD</span>1,284,920.40</span>
      <div className="mt-6 flex flex-col gap-3">
        <span className="flex h-11 items-center justify-center rounded-lg border border-[#d6d3cc] text-[13px] text-ink">{t("Account details")}</span>
        <span className="panel-shadow flex h-11 items-center justify-center gap-2 rounded-lg bg-ink text-[13px] text-foreground">{t("Move money")}</span>
      </div>
    </div>
  );
}
function SpendMock() {
  const t = useT();
  return (
    <div role="presentation" className="flex w-full max-w-[320px] flex-col items-center">
      <Nfc size={44} className="rotate-90 text-muted" aria-hidden="true" />
      <div className="mt-4 w-full rounded-xl bg-ink p-5 text-foreground shadow-[0_6px_20px_rgba(0,0,0,0.2)]">
        <div className="flex items-start justify-between">
          <div className="flex-1"><span className="block font-mono text-[11px] uppercase tracking-[0.08em] text-mint">{t("Active")}</span><span className="mt-1 block text-[16px]">{t("Team card")}</span></div>
          <LogoMark size={24} />
        </div>
        <span className="mt-8 block font-mono text-[15px] tracking-[0.12em]">4021 7733 0190 2286</span>
        <div className="mt-4 flex items-center gap-6 font-mono text-[12px] text-body"><span className="w-[150px]">{t("Expires 09 / 2029")}</span><span>{t("CVV 381")}</span></div>
      </div>
      <div className="mt-5 flex w-full flex-col gap-3">
        <span className="flex h-11 items-center justify-center gap-2 rounded-lg bg-white text-[13px] text-ink shadow-[0_6px_20px_rgba(0,0,0,0.08)]">{t("Freeze card")}</span>
        <span className="flex h-11 items-center justify-center gap-2 rounded-lg bg-white text-[13px] text-ink shadow-[0_6px_20px_rgba(0,0,0,0.08)]">{t("Add to wallet")}</span>
      </div>
    </div>
  );
}
function PayMock() {
  const t = useT();
  return (
    <div role="presentation" className="w-full max-w-[368px] rounded-2xl border border-[#dcd9d2] bg-surface-deep">
      <div className="rounded-t-2xl bg-[#e4e1da] px-6 py-5 text-[16px] text-ink">{t("Choose an amount")}</div>
      <div className="p-5">
        <div className="rounded-lg border border-ink bg-surface px-4 py-3"><span className="block text-[11px] text-ink">{t("Amount (USD)")}</span><span className="block text-[15px] font-medium text-ink">12,500</span></div>
        <div className="mt-3 rounded-lg border border-[#dcd9d2] px-4 py-4 text-[13px] text-muted">{t("Memo")}</div>
        <div className="mt-5 flex justify-end"><span className="panel-shadow flex size-12 items-center justify-center rounded-full bg-ink text-foreground" aria-label={t("Continue")}><ArrowRight size={18} /></span></div>
      </div>
    </div>
  );
}
const MOCKS = [RaiseMock, HoldMock, SpendMock, PayMock];

// ---------- Sections ----------
function Dock({ active }: { active: number }) {
  const t = useT();
  const reduce = useReducedMotion();
  const go = (i: number) => document.querySelectorAll<HTMLElement>("[data-step]")[i]?.scrollIntoView({ behavior: "smooth", block: "center" });
  return (
    <>
      <motion.nav aria-label={t("Primary")} className="dock fixed inset-x-0 bottom-6 z-50 mx-auto flex h-[60px] w-[calc(100%-112px)] max-w-[1328px] items-center justify-between rounded-xl px-[10px] max-lg:hidden"
        initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4, ease: EASE }}>
        <div className="flex items-center gap-[14px]">
          <span className="block size-10 rounded-lg bg-foreground p-2 text-ink"><LogoMark /></span>
          <span className="h-5 w-px bg-white/20" />
          {STEP_NAMES.map((name, i) => { const Icon = STEP_ICONS[i]; return (
            <button key={name} type="button" aria-label={t(name)} aria-current={active === i ? "step" : undefined} onClick={() => go(i)} className="dock-step flex size-10 items-center justify-center rounded-lg bg-ink text-[16px] font-normal text-foreground"><Icon size={18} /></button>
          ); })}
        </div>
        <div className="flex items-center gap-8">
          {DOCK_LINKS.map((l) => <a key={l} href="#" className="dock-link text-[16px] font-normal">{t(l)}</a>)}
          <LangSwitch />
          <a href="#join" className="flex h-10 items-center rounded-lg bg-accent px-6 text-[16px] font-medium text-white transition-transform duration-200 hover:scale-[1.03]">{t("Get started")}</a>
        </div>
      </motion.nav>
      <a href="#join" className="fixed bottom-5 right-5 z-50 flex h-10 items-center rounded-lg bg-accent px-6 text-[16px] font-medium text-white lg:hidden">{t("Get started")}</a>
    </>
  );
}

function TopBar() {
  const t = useT();
  const [open, setOpen] = useState(false);
  return (
    <header className="relative z-40 bg-black px-16 py-10 max-md:px-6 max-md:py-7">
      <div className="relative flex items-center justify-center">
        <a href="#" className="flex items-center gap-2 max-lg:mr-auto">
          <span className="block size-7 rounded-md bg-foreground p-[6px] text-ink"><LogoMark size={16} /></span>
          <h1 className="text-[16px] font-medium leading-[1.15] tracking-[-0.02em] text-foreground max-md:text-[13.75px]">Keel</h1>
        </a>
        <div className="absolute right-0 top-1/2 flex -translate-y-1/2 items-center gap-2 lg:hidden">
          <LangSwitch />
          <button type="button" aria-label={t(open ? "Close menu" : "Open menu")} aria-expanded={open} onClick={() => setOpen(!open)} className="flex size-10 items-center justify-center rounded-lg bg-ink text-foreground">{open ? <X size={18} /> : <Menu size={18} />}</button>
        </div>
      </div>
      {open && (
        <div className="absolute inset-x-6 top-full z-40 mt-2 flex flex-col gap-1 rounded-xl bg-ink p-2 lg:hidden">
          {DOCK_LINKS.map((l) => <a key={l} href="#" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 text-[16px] text-foreground hover:bg-white/10">{t(l)}</a>)}
        </div>
      )}
    </header>
  );
}

const rise = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } };
function Hero() {
  const t = useT();
  const reduce = useReducedMotion();
  return (
    <motion.div className="relative pb-0" initial={reduce ? "show" : "hidden"} animate="show" variants={{ show: { transition: { staggerChildren: 0.1 } } }}>
      <motion.div variants={rise} className="flex justify-center px-6 pb-8 pt-1">
        <a href="#" className="inline-flex h-8 items-center gap-2 rounded-lg bg-mint px-4 font-mono text-[12px] uppercase tracking-[0.08em] text-ink max-md:px-3 max-md:text-[10px]">{t("Keel now supports multi-entity · Read more")} <ArrowUpRight size={14} /></a>
      </motion.div>
      <div className="px-6">
        <motion.h1 variants={rise} className="display mx-auto max-w-[1120px] text-center text-[min(8vw,120px)] font-light leading-[1.15] tracking-[-0.01em] max-md:text-[48px]">{t("Run your company on a better bank")}</motion.h1>
        <div className="mt-6 flex gap-2 md:hidden">
          <a href="#join" className="flex h-11 flex-1 items-center justify-center rounded-lg bg-foreground text-[16px] font-medium text-ink">{t("Open an account")}</a>
          <a href="#" className="flex h-11 flex-1 items-center justify-center rounded-lg border border-line text-[16px] text-foreground">{t("See how it works")}</a>
        </div>
      </div>
      <motion.div variants={rise} className="relative mx-auto mt-14 h-[980px] w-[92%] overflow-hidden max-md:mt-10 max-md:h-[692px] max-md:w-full max-md:px-6">
        <div className="absolute left-[10px] right-[10px] top-[10px] hidden h-[1080px] overflow-hidden rounded-[30px] bg-ink-deep md:block">
          <video className="h-full w-full object-cover" autoPlay={!reduce} loop muted playsInline preload="metadata" src="https://assets.mixkit.co/videos/9035/9035-720.mp4" />
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-0 hidden h-[1100px] rounded-[40px] border-[10px] border-[#2a2a2a] shadow-[inset_0_0_0_2px_#3a3a3a] md:block" aria-hidden="true" />
        <div className="relative mx-auto h-[692px] w-[320px] overflow-hidden rounded-[44px] border-[8px] border-[#2a2a2a] bg-ink-deep md:hidden">
          <video className="h-full w-full object-cover" autoPlay={!reduce} loop muted playsInline preload="metadata" src="https://assets.mixkit.co/videos/9035/9035-720.mp4" />
        </div>
      </motion.div>
    </motion.div>
  );
}

function Intro() {
  const t = useT();
  return (
    <section className="bg-surface px-6 py-[90px] text-black max-md:py-[50px]">
      <motion.div {...reveal} className="mx-auto w-full max-w-[1328px] px-16 text-center max-md:px-4">
        <h2 className="display mx-auto max-w-[820px] text-[90px] font-light leading-[1.15] tracking-[-0.01em] text-ink max-md:text-[48px]">{t("Put idle cash to work from day one")}</h2>
        <h4 className="mx-auto mt-6 max-w-[620px] text-[32px] font-light leading-[1.4] tracking-[-0.01em] text-[#5c5a56] max-md:text-[24px]">{t("No fees, no minimums, and fundraising tools built into the same account.")}</h4>
        <div className="mx-auto mt-16 flex max-w-[640px] items-center justify-center gap-10 text-[#9a9892] max-md:mt-10 max-md:gap-0">
          <span className="flex items-center justify-center max-md:flex-1" aria-label="Northwind"><svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 1 0 20z" /><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" /></svg></span>
          <span className="flex items-center justify-center max-md:flex-1" aria-label="Glyph"><Hexagon size={24} /></span>
          <span className="flex items-center justify-center max-md:flex-1"><span className="text-[18px] font-medium tracking-[0.04em] max-md:hidden">ORBITAL LABS</span><Hexagon size={20} className="hidden max-md:block" /></span>
          <span className="flex items-center justify-center max-md:flex-1"><span className="font-mono text-[13px] tracking-[0.12em] max-md:hidden">JUNE &amp; CO</span><Hexagon size={20} className="hidden max-md:block" /></span>
          <span className="flex items-center justify-center max-md:flex-1" aria-label="Pattern"><Fingerprint size={26} /></span>
        </div>
        <span className="mt-10 block font-mono text-[11px] uppercase tracking-[0.12em] text-[#9a9892]">{t("Trusted by 2,400+ companies")}</span>
      </motion.div>
    </section>
  );
}

function Steps({ active, onActive }: { active: number; onActive: (i: number) => void }) {
  const t = useT();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const blocks = ref.current?.querySelectorAll<HTMLElement>("[data-step]") ?? [];
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && onActive(Number((e.target as HTMLElement).dataset.step))), { threshold: 0.5 });
    blocks.forEach((b) => io.observe(b));
    return () => io.disconnect();
  }, [onActive]);
  return (
    <section className="px-16 py-[120px] max-md:px-6 max-md:py-16">
      <div ref={ref} className="mx-auto grid w-full max-w-[1328px] grid-cols-[min(40vw,800px)_minmax(0,1fr)_minmax(0,1fr)] gap-16 max-lg:grid-cols-1 max-lg:gap-0">
        <div className="hidden lg:block">
          <div className="sticky top-[7.5vh] h-[80vh] w-full overflow-hidden rounded-2xl bg-surface">
            {MOCKS.map((Mock, i) => (
              <div key={i} className={`absolute inset-0 flex items-center justify-center p-10 transition-opacity duration-[600ms] ease-[cubic-bezier(0.33,1,0.68,1)] ${active === i ? "opacity-100" : "pointer-events-none opacity-0"}`}><Mock /></div>
            ))}
          </div>
        </div>
        <div className="col-span-2 pl-20 max-lg:col-span-1 max-lg:pl-0">
          {STEPS.map((s, i) => { const Mock = MOCKS[i]; return (
            <div key={s.h2} data-step={i} className="flex min-h-[560px] flex-col justify-end pb-10 max-lg:min-h-0 max-lg:pb-16">
              <div className="mb-8 flex h-[420px] w-full items-center justify-center overflow-hidden rounded-2xl bg-surface p-6 lg:hidden"><Mock /></div>
              <motion.div {...reveal}>
                <h2 className="display text-[90px] font-light leading-[1.15] tracking-[-0.01em] text-foreground max-md:text-[48px]">{t(s.h2)}</h2>
                <p className="mt-8 max-w-[440px] text-[20px] font-light leading-7 text-foreground max-md:mt-5 max-md:text-[16px]">{t(s.p1)}</p>
                <p className="mt-5 max-w-[460px] text-[20px] font-light leading-7 text-body max-md:text-[16px]">{t(s.p2)}</p>
              </motion.div>
            </div>
          ); })}
        </div>
      </div>
    </section>
  );
}

function Anywhere() {
  const t = useT();
  return (
    <section className="px-16 pb-[150px] max-md:px-6 max-md:pb-16">
      <div className="mx-auto flex min-h-[1200px] w-full max-w-[1328px] overflow-hidden rounded-2xl bg-surface text-ink max-xl:min-h-0 max-xl:flex-col">
        <motion.div {...reveal} className="w-[40%] shrink-0 py-[120px] pl-[72px] pr-6 max-xl:w-full max-xl:px-6 max-xl:py-10">
          <div role="heading" aria-level={2} className="display text-[90px] font-light leading-[1.15] tracking-[-0.01em] max-md:text-[48px] md:max-xl:text-balance">{t("Keel wherever you work")}</div>
          <p className="mt-10 text-[20px] font-light leading-7 text-[#8e8c87] max-md:mt-6 max-md:text-[16px]">{t("Your account on iOS and the web.")}</p>
          <a href="#" className="mt-8 inline-flex h-11 items-center gap-2 rounded-lg bg-ink px-5 text-[14px] font-medium text-foreground"><Smartphone size={16} />{t("Get the iOS app")}</a>
        </motion.div>
        <div className="relative min-h-[1200px] flex-1 max-xl:min-h-[440px]">
          <div className="absolute bottom-[120px] left-0 z-10 h-[560px] w-[300px] rounded-[44px] border-[8px] border-[#2a2a2a] bg-ink-deep p-3 max-xl:static max-xl:mx-auto max-xl:mt-0 max-xl:h-[440px]"><Phone /></div>
          <div className="absolute left-[200px] top-[160px] h-[1000px] w-[1000px] rounded-[40px] border-[10px] border-[#2a2a2a] bg-ink-deep p-8 max-xl:hidden"><Dashboard /></div>
        </div>
      </div>
    </section>
  );
}

function Founders() {
  const t = useT();
  return (
    <section className="px-16 pb-[120px] pt-[140px] max-md:px-6 max-md:py-8">
      <div className="text-center">
        <a href="#" className="inline-flex h-7 items-center gap-2 rounded border border-line px-3 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">{t("Keel founder series")} <ArrowRight size={12} /></a>
      </div>
      <motion.h3 {...reveal} className="display mx-auto mt-6 w-full max-w-[880px] text-center text-[72px] font-light leading-[1.15] tracking-[-0.01em] text-foreground max-md:mt-4 max-md:text-[40px]">{t("Built around the way founders actually work")}</motion.h3>
      <div className="mx-auto mt-16 flex w-full max-w-[1400px] gap-[5%] max-md:mt-8 max-md:grid max-md:grid-cols-2 max-md:gap-4">
        {FOUNDERS.map((f, i) => (
          <motion.div key={f.name} {...reveal} transition={{ ...reveal.transition, delay: i * 0.1 }} className="min-w-0 flex-1">
            <video autoPlay loop muted playsInline preload="metadata" className="block aspect-[0.69/1] w-full bg-ink object-cover" src={f.src} />
            <span className="mt-4 block text-[14px] text-foreground">{f.name}</span>
            <span className="mt-1 block text-[14px] text-body">{t(f.role)}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Cta() {
  const t = useT();
  return (
    <section id="join" className="bg-black px-6 pb-[112px] pt-[60px] text-center max-md:py-16">
      <motion.div {...reveal} className="relative mx-auto flex size-[522px] items-center justify-center max-md:size-[300px]">
        <div className="glow-ring absolute inset-[-48px] rounded-full" aria-hidden="true" />
        <a href="#" className="glow display relative flex size-full items-center justify-center rounded-full bg-accent text-[90px] font-light leading-none tracking-[-0.01em] text-foreground max-md:text-[48px]"><h2 className="font-light">{t("Join")}</h2></a>
      </motion.div>
      <div className="mx-auto mt-16 flex w-max items-center text-[12px] font-normal text-body">
        <a href="#"><small className="text-[12px]">{t("Terms")}</small></a>
        <span className="px-4 text-muted">|</span>
        <a href="#"><small className="text-[12px]">{t("Privacy")}</small></a>
        <span className="px-4 text-muted">|</span>
        <a href="#"><small className="text-[12px]">{t("Contact")}</small></a>
      </div>
      <small className="mx-auto mt-4 block max-w-[640px] text-[12px] font-normal text-muted">{t("Keel Financial Inc. is a financial technology company, not a bank. Banking services are provided by partner banks.")}</small>
    </section>
  );
}

function Page() {
  const [active, setActive] = useState(0);
  return (
    <main className="relative min-h-screen bg-background text-foreground font-sans">
      <Dock active={active} />
      <TopBar />
      <Hero />
      <Intro />
      <Steps active={active} onActive={setActive} />
      <Anywhere />
      <Founders />
      <Cta />
    </main>
  );
}

export default function App() {
  return (
    <LangProvider>
      <Page />
    </LangProvider>
  );
}
