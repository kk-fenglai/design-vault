/* index.css
@import url("https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400&family=Inter:wght@400;500&family=JetBrains+Mono:wght@400&family=Noto+Serif+SC:wght@400&family=Noto+Sans+SC:wght@400;500&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Fraunces", "Noto Serif SC", ui-serif, Georgia, serif;
  --font-mono: "JetBrains Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-background: #ede9e5;
  --color-sand: #e0dbd6;
  --color-paper: #f2f0ed;
  --color-stone: #e6e0db;
  --color-ink: #1a1a1a;
  --color-coal: #242422;
  --color-muted: #808080;
  --color-violet: #9478fc;
  --color-lilac: #cbc1f1;
  --color-mist: #dbd2f4;
  --color-line: #cfc9c2;
}
html { background: #ede9e5; color: #1a1a1a; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
body { margin: 0; font-family: var(--font-sans); font-size: 16px; line-height: 1.3; letter-spacing: -0.02em; }
h1, h2 { font-weight: 400; }
.font-serif { font-optical-sizing: none; font-variation-settings: "opsz" 36, "SOFT" 0, "WONK" 0; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] h1, html[lang="zh-CN"] h2, html[lang="zh-CN"] .serif-line { line-height: 1.3 !important; }
html[lang="zh-CN"] h1, html[lang="zh-CN"] h2 { word-break: keep-all; overflow-wrap: anywhere; }

.bar-row { position: relative; display: flex; height: 177px; }
.bar-cell { position: relative; flex: 1 1 0%; }
.bar-line { position: absolute; top: 0; bottom: 0; left: 50%; transform: translateX(-50%); background: #1a1a1a; }
.bar-line.is-violet { background: #9478fc; }
.bar-line.is-tilt { transform-origin: 50% 0; }
@media (max-width: 767px) {
  .bar-row { display: block; height: 110px; }
  .bar-cell { position: absolute; top: 0; bottom: 0; left: calc(var(--i) * 100% / 41); width: calc(100% / 41); }
}
.band-row { display: flex; flex: 1 1 0%; }
.band-cell { position: relative; flex: 1 1 0%; }
.band-cell > i { position: absolute; top: 0; bottom: 0; left: 50%; transform: translateX(-50%); }
.caret { display: inline-block; width: 1px; height: 1.1em; margin-left: 2px; vertical-align: -0.2em; background: #1a1a1a; animation: blink 0.5s ease infinite; }
@keyframes blink { 50% { opacity: 0; } }
.dash-v { position: absolute; top: 0; bottom: 0; width: 0; border-left: 1px dashed #cfc9c2; }
.dash-v::before { content: ""; position: absolute; top: -3px; left: -4px; width: 7px; height: 7px; border-radius: 9999px; background: #9478fc; }
.lang-btn { white-space: nowrap; height: 24px; padding: 0 6px; border-radius: 4px; font-family: "JetBrains Mono", "Noto Sans SC", monospace; font-size: 11px; color: rgba(255,255,255,0.6); transition: color 0.2s ease, background-color 0.2s ease; }
.lang-btn[aria-pressed="true"] { background: #ede9e5; color: #1a1a1a; }
@media (prefers-reduced-motion: reduce) { .caret { animation: none; } }
*/
import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import {
  Archive, ArrowRight, BookOpen, Calendar, ChevronDown, Cloud, Code2, Database, FileText, Folder,
  HardDrive, LayoutGrid, Mail, MessageSquare, Receipt, Server, Sheet, Table, Users,
} from "lucide-react";

// ---------- Language (EN / 中文) ----------
type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Clearfold · AI built on everything your firm knows": "Clearfold · 建在事务所全部知识之上的 AI",
  "Close": "关闭",
  "See Clearfold on your own files": "用你自己的文件看 Clearfold",
  "Book a 30-minute walkthrough with our team. We will connect a sample of your records and show answers grounded in them.": "预约 30 分钟的演示。我们会接入你的一部分档案，现场给出有出处的答案。",
  "First name": "名",
  "Last name": "姓",
  "Work email": "工作邮箱",
  "Company": "公司",
  "Job title": "职位",
  "Phone": "电话",
  "Website": "网站",
  "Country": "国家 / 地区",
  "United States": "美国",
  "United Kingdom": "英国",
  "Germany": "德国",
  "Switzerland": "瑞士",
  "Singapore": "新加坡",
  "Other": "其他",
  "Firm size": "事务所规模",
  "How did you hear about us?": "你从哪里知道我们？",
  "Message": "留言",
  "Send me product updates": "给我发送产品动态",
  "I agree to the privacy policy": "我同意隐私政策",
  "Request a walkthrough": "预约演示",
  "New: Clearfold now reads scanned receipts": "新功能：Clearfold 现在能读扫描版票据",
  "Platform": "平台",
  "Security": "安全",
  "Integrations": "集成",
  "Customers": "客户",
  "Resources": "资源",
  "Case studies": "案例",
  "Firm stories": "事务所故事",
  "About": "关于我们",
  "Careers": "招聘",
  "Blog": "博客",
  "Guides": "指南",
  "Language": "语言",
  "Book demo": "预约演示",
  "Menu": "菜单",
  "Firm AI built on every file you've ever kept": "事务所 AI，从你存过的每份文件出发",
  "Built on enterprise-grade search, Clearfold turns your firm's records into structured, permissioned intelligence, so audit, tax and advisory teams can build AI applications and run LLM agents and workflows.": "Clearfold 以企业级搜索为底座，把事务所的档案变成结构化、有权限管控的知识，让审计、税务和咨询团队在上面搭建 AI 应用，运行大模型智能体和工作流。",
  "The only AI layer that has read every file your firm keeps": "唯一读过你事务所，每一份文件的 AI 层",
  "What we are": "我们是谁",
  "Est. 2021": "创立于 2021",
  "Started by former search-infrastructure engineers and Big Four veterans, Clearfold changes how firms reach and reuse what they know, opening every ledger, memo and workpaper to improve the whole practice.": "Clearfold 由搜索基础设施工程师和四大会计师事务所的老将创立，改变事务所查找和复用已有知识的方式：每一本账、每一份备忘录和底稿都能派上用场，带动整个业务。",
  "Which clients are exposed to the new lease rules?": "哪些客户会受新租赁准则影响？",
  "Search": "搜索",
  "Your firm's knowledge is its sharpest asset": "事务所的知识，是它最锋利的资产",
  "Yet it sits in forty different places": "可它散落在四十个不同的地方",
  "Workpapers": "底稿",
  "Tax engine": "税务引擎",
  "Email": "邮件",
  "Drive": "网盘",
  "Ask the way you think and find everything": "怎么想就怎么问，什么都找得到",
  "Give every team grounded answers in seconds instead of hours. Clearfold Knowledge Search indexes and understands your records wherever they live, with one place to ask across all of them. No heavy rollout, no data migration, just fast and governed search from day one.": "让每个团队在几秒内拿到有出处的答案，而不是花上几个小时。Clearfold 知识搜索为散落各处的档案建索引、读懂内容，一个入口问遍所有资料。无需繁重部署，无需迁移数据，第一天就能用上快速、合规的搜索。",
  "Ask the way you think": "怎么想就怎么问",
  "Answer · 3 sources": "答案 · 3 个出处",
  "Seven clients hold leases that fall under the revised standard.": "有七家客户的租赁适用修订后的准则。",
  "Northwind & Co and Strand carry the largest balances": "Northwind & Co 和 Strand 的余额最大",
  ", and both renew inside the next two quarters.": "，两家都会在未来两个季度内续约。",
  "Finding the right record is where every engagement begins": "找到对的档案，是每个项目的起点",
  "Build, run and orchestrate AI agents grounded in your data": "基于你的数据，搭建、运行、编排 AI 智能体",
  "Give your AI apps and agents workflows that work the way your teams do and know what your firm knows.": "让 AI 应用和智能体按团队的方式干活，并且知道事务所知道的一切。",
  "Variance Explainer": "差异解读",
  "Explain every swing above threshold between two periods, with the source entries attached.": "解释两期之间所有超过阈值的波动，并附上原始分录。",
  "Engagement Q&A": "项目问答",
  "Ask questions about a client folder, a binder or any set of files and get cited answers.": "就一个客户文件夹、一套卷宗或任意文件提问，得到带引用的答案。",
  "Client Overview": "客户概览",
  "Build a timeline of every event tied to the records of a chosen client or engagement.": "为选定客户或项目的档案整理出完整的事件时间线。",
  "Policy Checker": "政策核对",
  "Compare a draft against firm methodology and flag the paragraphs that need review.": "把草稿与事务所方法论对照，标出需要复核的段落。",
  "Fee Benchmark": "报价对标",
  "Set a new quote against past engagements of similar size, scope and industry.": "把新报价与规模、范围、行业相近的过往项目对比。",
  "Automate the close, the audit and everything between": "结账、审计，以及中间的一切，都交给自动化",
  "Clearfold AI Workflows let you build, deploy, orchestrate and govern AI agents that pay back. Model-agnostic agentic reasoning carries out multi-step tasks, pulling data from many sources and acting with full transparency and precision.": "Clearfold AI 工作流让你搭建、部署、编排并管控真正有回报的 AI 智能体。与模型无关的智能体推理能完成多步骤任务，从多个来源调取数据并采取行动，全程透明、准确。",
  "Engagement Letter Review": "业务约定书审阅",
  "Check scope, fees and terms against firm policy": "按事务所政策核对范围、收费和条款",
  "My Custom AI Workflow": "我的自定义 AI 工作流",
  "Edit": "编辑",
  "Input": "输入",
  "Results": "结果",
  "Documents": "文档",
  "Summarize a Client File": "总结客户档案",
  "Draft a Close Checklist": "起草结账清单",
  "Ledger": "账簿",
  "Reconcile Intercompany": "核对关联往来",
  "Benchmark a Fee Quote": "对标一份报价",
  "One platform for your whole AI plan": "一个平台，承载你全部的 AI 计划",
  "Users": "用户",
  "Apps & Agents": "应用与智能体",
  "Developers": "开发者",
  "Search UI": "搜索界面",
  "AI Workflows": "AI 工作流",
  "Workflow Builder": "工作流搭建器",
  "Clearfold Knowledge Index": "Clearfold 知识索引",
  "Security & Governance": "安全与治理",
  "Transparent, grounded and customizable AI automation": "透明、有出处、可定制的 AI 自动化",
  "Fast, accurate and compliant access to all your data": "快速、准确、合规地访问全部数据",
  "Built-in ethical walls and access controls": "内置信息隔离墙和访问控制",
  "Data Sources": "数据源",
  "Out-of-the-box integrations": "开箱即用的集成",
  "Trusted by accountants at leading firms and in-house finance teams": "深受领先事务所会计师和企业财务团队信赖",
  "h": "小时",
  "Saved per accountant per year on search": "每位会计师每年节省的搜索时间",
  "Adoption within the first quarter": "首个季度内的使用率",
  "Questions per user per day across 10+ workflows": "每人每天在 10 多个工作流里提出的问题数",
  "In the first twelve months": "上线头十二个月",
  "Say answers arrive faster than with legacy tools": "认为比旧工具更快拿到答案",
  "Chosen by audit and advisory teams worldwide": "全球审计与咨询团队的选择",
  "What partners say about Clearfold": "合伙人怎么评价 Clearfold",
  "“Within one quarter, more than 80% of our audit staff were using it every day. Nothing else we have rolled out has come close to that level of pull.”": "“一个季度之内，八成以上的审计人员每天都在用。我们推过的其他工具，没有一个能做到这么受欢迎。”",
  "Partner, Assurance at Harrow Bell": "Harrow Bell 鉴证业务合伙人",
  "Read the story": "阅读案例",
  "“We stopped exporting files into yet another tool. The knowledge is already there, permissioned and current, and every workflow we build sits on top of it. That changed what our tax team thinks is possible in a busy season.”": "“我们再也不用把文件导进又一个新工具了。知识本来就在那里，权限清楚、随时最新，我们搭的每个工作流都建在它上面。这改变了税务团队对旺季的想象。”",
  "Chief Innovation Officer at Oakmont LLP": "Oakmont LLP 首席创新官",
  "“Our standards for client confidentiality are strict. Clearfold let us put firm knowledge to work in bespoke workflows without loosening any of them, and that is what our clients expect from us.”": "“我们对客户保密的要求很严。Clearfold 让我们在定制工作流里用上事务所的知识，同时一条要求都不用放松，这正是客户对我们的期待。”",
  "Head of Digital at Fairhaven": "Fairhaven 数字化负责人",
  "Notes from the ledger": "账本边的笔记",
  "View all": "查看全部",
  "Clearfold + Ledgera: Firm Knowledge Inside Every Engagement": "Clearfold + Ledgera：让事务所知识走进每个项目",
  "Clearfold and Ledgera connect your team's know-how directly to AI-assisted engagement work.": "Clearfold 与 Ledgera 把团队的经验直接接入 AI 辅助的项目工作。",
  "Cross-Client Insight: Taking Firm Search from Lookup to Review-Ready Answers": "跨客户洞察：让事务所搜索从查找走到可直接复核的答案",
  "We are launching Insight Mode, a new way to search across every engagement and get structured analysis grounded in your own records.": "我们推出洞察模式：跨所有项目搜索，并基于你自己的档案给出结构化分析。",
  "Agents Need Context, Not Magic.": "智能体需要的是上下文，不是魔法。",
  "An agent is only as good as what it can read. Here is how Clearfold gives AI systems governed access to firm records without custom integration work.": "智能体的上限取决于它能读到什么。这篇讲 Clearfold 如何让 AI 系统在受管控的前提下访问事务所档案，而且不用做定制集成。",
  "Clearfold Team": "Clearfold 团队",
  "Get started": "开始使用",
  "Past search, into understanding.": "越过搜索，走向理解。",
  "Explore the platform": "了解平台",
  "Book a demo": "预约演示",
  "Explore": "探索",
  "Learn": "学习",
  "Connect": "联系",
  "News": "新闻",
  "Newsletter": "订阅通讯",
  "New": "新",
  "Press Kit": "媒体资料",
  "© 2026 Clearfold Inc. All rights reserved.": "© 2026 Clearfold Inc. 保留所有权利。",
  "Terms of Service": "服务条款",
  "Privacy Policy": "隐私政策",
  "Cookie Settings": "Cookie 设置"
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
};
function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      return localStorage.getItem("lang") === "zh" ? "zh" : "en";
    } catch {
      return "en";
    }
  });
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {
      /* storage unavailable */
    }
  };
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

// ---------- Shared ----------
const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -50px 0px" },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
};
const revealDelay = (i: number) => ({ ...reveal, transition: { ...reveal.transition, delay: i * 0.08 } });

function Logo({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <rect x="2" y="3" width="2" height="18" fill="currentColor" />
      <rect x="7" y="3" width="4" height="18" fill="currentColor" />
      <rect x="14" y="3" width="1.5" height="18" fill="currentColor" />
      <rect x="18" y="3" width="4" height="18" fill="#9478fc" />
    </svg>
  );
}

const DOC_THUMB =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 44'%3E%3Crect width='64' height='44' rx='3' fill='%23ffffff'/%3E%3Cg fill='%231a1a1a'%3E%3Crect x='7' y='8' width='1' height='28'/%3E%3Crect x='11' y='8' width='3' height='28'/%3E%3Crect x='17' y='8' width='1' height='28'/%3E%3Crect x='21' y='8' width='2' height='28'/%3E%3Crect x='26' y='8' width='1' height='28'/%3E%3Crect x='30' y='8' width='3' height='28'/%3E%3Crect x='36' y='8' width='1' height='28'/%3E%3Crect x='40' y='8' width='2' height='28'/%3E%3Crect x='45' y='8' width='3' height='28'/%3E%3Crect x='51' y='8' width='1' height='28'/%3E%3Crect x='55' y='8' width='2' height='28'/%3E%3C/g%3E%3C/svg%3E";

const h2Class = "font-serif text-[34px] leading-[1.1] tracking-[-0.04em] md:text-[64px]";
const beigeBtn = "h-[45px] rounded-[4px] bg-background px-5 font-mono text-[12px] uppercase text-ink transition-colors duration-200 hover:text-violet";

// ---------- Demo drawer ----------
function DemoDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const t = useT();
  const field = "h-[40px] w-full rounded-[4px] bg-white px-3 text-[14px] text-ink placeholder:text-muted outline-none";
  const inputs = ["First name", "Last name", "Work email", "Company", "Job title", "Phone", "Website"];
  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-0 z-30 h-auto border-b-[125px] border-transparent bg-background bg-clip-padding pt-[86px] pb-[40px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:h-[931px]"
      style={{ transform: open ? "translateY(0)" : "translateY(calc(-100% + 165px))" }}
    >
      <div aria-hidden={!open} className="mx-auto flex max-w-[1328px] flex-col gap-10 px-4 md:h-[680px] md:flex-row md:items-start md:justify-between">
        <div className="pointer-events-auto w-full md:w-[480px]">
          <button type="button" onClick={onClose} className="text-[16px] text-ink underline underline-offset-4">{t("Close")}</button>
          <p className="serif-line mt-8 font-serif text-[40px] leading-[1.05] tracking-[-0.04em]">{t("See Clearfold on your own files")}</p>
          <p className="mt-4 max-w-[420px] text-[16px] leading-[1.3] tracking-[-0.02em]">
            {t("Book a 30-minute walkthrough with our team. We will connect a sample of your records and show answers grounded in them.")}
          </p>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onClose();
          }}
          className="pointer-events-auto w-full rounded-[8px] bg-paper p-6 md:w-[600px] md:p-8"
        >
          <div className="grid gap-[10px] md:grid-cols-2">
            {inputs.map((p) => (
              <input key={p} type={p === "Work email" ? "email" : "text"} placeholder={t(p)} aria-label={t(p)} className={field} />
            ))}
            <select aria-label={t("Country")} className={field}>
              {["Country", "United States", "United Kingdom", "Germany", "Switzerland", "Singapore", "Other"].map((o) => (
                <option key={o}>{t(o)}</option>
              ))}
            </select>
            <select aria-label={t("Firm size")} className={field}>
              {["Firm size", "1–50", "51–250", "251–1,000", "1,000+"].map((o) => (
                <option key={o}>{t(o)}</option>
              ))}
            </select>
            <input placeholder={t("How did you hear about us?")} aria-label={t("How did you hear about us?")} className={field} />
          </div>
          <textarea placeholder={t("Message")} aria-label={t("Message")} className="mt-[10px] h-[90px] w-full rounded-[4px] bg-white p-3 text-[14px] text-ink placeholder:text-muted outline-none" />
          {["Send me product updates", "I agree to the privacy policy"].map((c) => (
            <label key={c} className="mt-3 flex items-center gap-2 text-[13px] text-ink">
              <input type="checkbox" className="accent-[#9478fc]" />
              <span>{t(c)}</span>
            </label>
          ))}
          <button type="submit" className={`mt-5 ${beigeBtn}`}>{t("Request a walkthrough")}</button>
        </form>
      </div>
      <div className="pointer-events-auto absolute inset-x-0 bottom-0 flex h-[40px] items-center justify-center bg-lilac text-[13px]">
        <a href="#" className="underline underline-offset-2">{t("New: Clearfold now reads scanned receipts")}</a>
      </div>
    </div>
  );
}

// ---------- Nav ----------
const dropdowns: { label: string; items: string[] }[] = [
  { label: "Customers", items: ["Case studies", "Firm stories"] },
  { label: "Company", items: ["About", "Careers"] },
  { label: "Resources", items: ["Blog", "Guides"] },
];

function Nav({ onDemo }: { onDemo: () => void }) {
  const t = useT();
  const { lang, setLang } = useContext(LangContext);
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="sticky top-0 z-40 h-[120px] px-4 pt-[54px] pb-[20px]">
      <div className="relative mx-auto grid h-[46px] max-w-[800px] grid-cols-[auto_1fr] items-center gap-[30px] rounded-[4px] bg-ink px-3 text-white">
        <a href="#" className="flex items-center gap-2">
          <Logo className="h-[18px] w-[18px]" />
          <span className="text-[15px] tracking-[-0.03em]">Clearfold</span>
        </a>
        <div className="flex items-center justify-end gap-3 whitespace-nowrap">
          <div className="hidden items-center gap-3 text-[13px] md:flex">
            {["Platform", "Security", "Integrations"].map((l) => (
              <a key={l} href="#">{t(l)}</a>
            ))}
            {dropdowns.map((d) => (
              <div key={d.label} className="group relative">
                <a href="#" className="flex items-center gap-1">
                  <span>{t(d.label)}</span>
                  <ChevronDown size={12} />
                </a>
                <div className="invisible absolute left-0 top-full z-50 mt-3 w-[180px] rounded-[4px] bg-ink p-2 opacity-0 transition-opacity duration-200 group-hover:visible group-hover:opacity-100">
                  {d.items.map((i) => (
                    <a key={i} href="#" className="block rounded-[4px] px-2 py-1.5 text-[13px]">{t(i)}</a>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div role="group" aria-label={t("Language")} className="flex items-center gap-0.5">
            {(["en", "zh"] as const).map((l) => (
              <button key={l} type="button" data-lang={l} className="lang-btn" aria-pressed={lang === l} onClick={() => setLang(l)}>
                {l === "en" ? "EN" : "中文"}
              </button>
            ))}
          </div>
          <button type="button" onClick={onDemo} className="hidden h-[27px] rounded-[4px] bg-white px-2 text-[13px] text-ink md:block">{t("Book demo")}</button>
          <button type="button" aria-expanded={menuOpen} onClick={() => setMenuOpen((o) => !o)} className="h-[27px] rounded-[4px] bg-white px-2.5 text-[13px] text-ink md:hidden">
            {t("Menu")}
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="absolute inset-x-4 top-[108px] rounded-[4px] bg-ink p-4 text-white md:hidden">
          {["Platform", "Security", "Integrations", "Customers", "Company", "Resources"].map((l) => (
            <a key={l} href="#" className="block py-2 text-[15px]">{t(l)}</a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onDemo();
            }}
            className="mt-2 text-[15px] underline"
          >
            {t("Book demo")}
          </button>
        </div>
      )}
    </nav>
  );
}

function Overlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <div
      aria-hidden="true"
      onClick={onClose}
      className={`absolute inset-x-0 top-0 z-20 h-[101vh] bg-black/70 transition-opacity duration-500 ${open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"}`}
    />
  );
}

// ---------- Hero ----------
type RowSpec = { phase: number; violet: number[]; tilt: Record<number, [number, number]> };
const ROW_A: RowSpec = { phase: 1.2, violet: [14, 28], tilt: { 4: [2, -14] } };
const ROW_B: RowSpec = { phase: 0.4, violet: [8], tilt: { 34: [6, 14] } };

function BarRow({ spec, x }: { spec: RowSpec; x: ReturnType<typeof useTransform<number, number>> }) {
  return (
    <motion.div className="bar-row" style={{ x }}>
      {Array.from({ length: 41 }, (_, i) => {
        let w = Math.max(1, Math.round(6 * Math.abs(Math.sin(i * 0.37 + spec.phase))));
        const violet = spec.violet.includes(i);
        if (violet) w = 6;
        const tilt = spec.tilt[i];
        if (tilt) w = tilt[0];
        return (
          <div key={i} className="bar-cell" style={{ "--i": i } as CSSProperties}>
            <i
              className={`bar-line${violet ? " is-violet" : ""}${tilt ? " is-tilt" : ""}`}
              style={{ width: `${w}px`, ...(tilt ? { transform: `translateX(-50%) rotate(${tilt[1]}deg)` } : {}) }}
            />
          </div>
        );
      })}
    </motion.div>
  );
}

function Hero() {
  const t = useT();
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const xA = useTransform(scrollY, [0, 1000], reduce ? [0, 0] : [0, 30], { clamp: true });
  const xB = useTransform(scrollY, [0, 1000], reduce ? [0, 0] : [0, -30], { clamp: true });
  return (
    <section className="flex flex-col items-center px-4 pt-[60px] pb-[80px] text-center md:pb-[160px]">
      <h1 className="max-w-[1100px] font-serif text-[42px] leading-none tracking-[-0.05em] md:text-[96px]">{t("Firm AI built on every file you've ever kept")}</h1>
      <p className="mt-[28px] max-w-[540px] text-[14.5px] leading-[1.3] tracking-[-0.02em] md:text-[17px]">
        {t("Built on enterprise-grade search, Clearfold turns your firm's records into structured, permissioned intelligence, so audit, tax and advisory teams can build AI applications and run LLM agents and workflows.")}
      </p>
      <div className="mx-auto mt-[44px] w-full max-w-[1384px] px-0 md:px-[28px]">
        <BarRow spec={ROW_A} x={xA} />
        <BarRow spec={ROW_B} x={xB} />
      </div>
    </section>
  );
}

// ---------- Platform intro ----------
function useTyping(text: string, active: boolean, reduce: boolean) {
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!active || done) return;
    if (reduce) {
      setDone(true);
      return;
    }
    const id = setInterval(() => {
      setN((v) => {
        if (v + 1 >= text.length) {
          clearInterval(id);
          setDone(true);
        }
        return v + 1;
      });
    }, 55);
    return () => clearInterval(id);
  }, [active, done, reduce, text.length]);
  return done ? text : text.slice(0, n);
}

function PlatformIntro() {
  const t = useT();
  const reduce = useReducedMotion() ?? false;
  const bandRef = useRef<HTMLDivElement>(null);
  const inView = useInView(bandRef, { once: true });
  const typed = useTyping(t("Which clients are exposed to the new lease rules?"), inView, reduce);
  return (
    <section className="bg-background px-4 py-[80px]">
      <div className="mx-auto max-w-[1328px]">
        <motion.div {...reveal} className="grid gap-4 md:grid-cols-2">
          <h2 className={`max-w-[640px] ${h2Class}`}>{t("The only AI layer that has read every file your firm keeps")}</h2>
          <div className="md:w-[330px] md:justify-self-end">
            <div className="flex items-center justify-between font-mono text-[12px] uppercase">
              <h3 className="font-mono text-[12px] leading-[0.9] tracking-[-0.02em] uppercase">
                <span className="mr-2 inline-block size-[6px] rounded-full bg-violet" />
                {t("What we are")}
              </h3>
              <span className="text-muted">{t("Est. 2021")}</span>
            </div>
            <p className="mt-4 text-[14px] leading-[1.3]">
              {t("Started by former search-infrastructure engineers and Big Four veterans, Clearfold changes how firms reach and reuse what they know, opening every ledger, memo and workpaper to improve the whole practice.")}
            </p>
          </div>
        </motion.div>
        <motion.div {...reveal} ref={bandRef} className="relative mt-16 flex aspect-[2.2/1] w-full flex-col md:aspect-[3.66/1]">
          {[0, 1, 2].map((r) => (
            <div key={r} className="band-row">
              {Array.from({ length: 96 }, (_, i) => {
                const k = (i * 7 + r * 3) % 9;
                const style =
                  k === 0
                    ? { background: "#9478fc", width: "3px" }
                    : k % 2 === 0
                      ? { background: "#cbc1f1", width: `${1 + ((i + r) % 3)}px` }
                      : { background: "#e0dbd6", width: "2px" };
                return (
                  <div key={i} className="band-cell">
                    <i style={style} />
                  </div>
                );
              })}
            </div>
          ))}
          <div className="absolute left-1/2 top-1/2 z-10 flex h-[56px] w-[90%] max-w-[660px] -translate-x-1/2 -translate-y-1/2 items-center justify-between rounded-full bg-white pl-6 pr-3 shadow-[0_0_0_10px_#f4f2ef]">
            <span className="text-left text-[14px]">
              {typed}
              <span className="caret" />
            </span>
            <span className="flex h-[24px] items-center rounded-full bg-ink px-4 font-mono text-[10px] uppercase text-white">{t("Search")}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ---------- Story ----------
const chips = [
  { label: "Workpapers", img: true, left: "12%", top: "4%", dx: 60, dy: 50 },
  { label: "ERP", img: true, left: "4%", top: "40%", dx: 70, dy: 10 },
  { label: "CRM", img: false, left: "24%", top: "70%", dx: 40, dy: -40 },
  { label: "SharePoint", img: true, left: "72%", top: "8%", dx: -60, dy: 50 },
  { label: "Tax engine", img: true, left: "80%", top: "50%", dx: -70, dy: -10 },
  { label: "Email", img: false, left: "66%", top: "78%", dx: -40, dy: -50 },
  { label: "Drive", img: false, left: "52%", top: "2%", dx: -10, dy: 60 },
];
const chipPaths = [
  "M200 80 C300 200 420 300 520 380",
  "M110 380 C230 410 360 440 470 450",
  "M380 650 C440 610 500 585 560 560",
  "M1080 110 C1020 220 970 310 920 380",
  "M1180 470 C1100 465 1030 460 970 455",
  "M1000 720 C950 650 910 600 880 560",
  "M780 40 C760 140 735 230 720 300",
];

function Chip({ c, progress }: { c: (typeof chips)[number]; progress: ReturnType<typeof useScroll>["scrollYProgress"] }) {
  const t = useT();
  const reduce = useReducedMotion();
  const x = useTransform(progress, [0, 1], [0, reduce ? 0 : c.dx]);
  const y = useTransform(progress, [0, 1], [0, reduce ? 0 : c.dy]);
  const base = "absolute bg-paper font-mono text-[11px] uppercase text-ink/70";
  if (!c.img) {
    return (
      <motion.p style={{ left: c.left, top: c.top, x, y }} className={`${base} rounded-[4px] px-2 py-1.5`}>
        {t(c.label)}
      </motion.p>
    );
  }
  return (
    <motion.div style={{ left: c.left, top: c.top, x, y }} className={`${base} rounded-[8px] p-2`}>
      <span>{t(c.label)}</span>
      <img src={DOC_THUMB} alt="" className="mt-1.5 h-[44px] w-[64px]" />
    </motion.div>
  );
}

function Story() {
  const t = useT();
  const stageB = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stageB as RefObject<HTMLElement>, offset: ["start end", "end start"] });
  const stage = "relative md:absolute md:inset-x-0";
  return (
    <div className="relative px-4 md:h-[3083px] md:px-0">
      <div className={`${stage} z-10 flex h-[520px] flex-col items-center justify-center text-center md:top-0 md:h-[865px]`}>
        <motion.div {...reveal}>
          <h2 className={`max-w-[640px] ${h2Class}`}>{t("Your firm's knowledge is its sharpest asset")}</h2>
          <p className="mt-4 text-[16px]">{t("Yet it sits in forty different places")}</p>
        </motion.div>
      </div>
      <div ref={stageB} className={`${stage} pointer-events-none z-0 h-[560px] md:top-[95px] md:h-[900px]`}>
        <svg viewBox="0 0 1440 900" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" fill="none" stroke="#cfc9c2" strokeWidth="1" strokeDasharray="3 5" aria-hidden="true">
          {chipPaths.map((d) => (
            <path key={d} d={d} />
          ))}
        </svg>
        {chips.map((c) => (
          <Chip key={c.label} c={c} progress={scrollYProgress} />
        ))}
      </div>
      <div className={`${stage} h-[100px] md:top-[410px] md:h-[450px]`}>
        <span className="dash-v left-1/2" />
      </div>
      <section className={`${stage} z-10 flex h-auto flex-col items-center justify-center py-16 text-center md:top-[995px] md:h-[900px] md:py-0`}>
        <motion.div {...reveal} className="flex flex-col items-center">
          <h2 className={`max-w-[640px] ${h2Class}`}>{t("Ask the way you think and find everything")}</h2>
          <p className="mt-5 max-w-[520px] text-[14px] leading-[1.3]">
            {t("Give every team grounded answers in seconds instead of hours. Clearfold Knowledge Search indexes and understands your records wherever they live, with one place to ask across all of them. No heavy rollout, no data migration, just fast and governed search from day one.")}
          </p>
          <div className="mt-10 flex h-[48px] w-full max-w-[340px] items-center rounded-full bg-white px-5 text-[13px] text-muted shadow-[0_0_0_10px_#f4f2ef]">{t("Ask the way you think")}</div>
        </motion.div>
      </section>
      <div className={`${stage} hidden md:top-[1085px] md:block md:h-[450px]`}>
        <span className="dash-v left-[25%]" />
      </div>
      <div className={`${stage} hidden md:top-[1535px] md:block md:h-[450px]`}>
        <span className="dash-v left-[75%]" />
      </div>
      <div className={`${stage} py-10 md:top-[2165px] md:h-[630px] md:py-0`}>
        <span className="dash-v left-1/2 hidden md:block" />
        <motion.div {...reveal} className="relative mx-auto w-full max-w-[620px] rounded-[8px] bg-white p-6 text-left md:mt-[100px] md:p-8">
          <div className="font-mono text-[11px] uppercase text-muted">{t("Answer · 3 sources")}</div>
          <p className="mt-4 text-[17px] leading-[1.4]">
            {t("Seven clients hold leases that fall under the revised standard.")}
            <sup className="text-violet">1</sup> {t("Northwind & Co and Strand carry the largest balances")}
            <sup className="text-violet">2</sup>
            {t(", and both renew inside the next two quarters.")}
            <sup className="text-violet">3</sup>
          </p>
          <div className="mt-6 flex flex-col items-start gap-2 sm:flex-row sm:flex-wrap">
            {["1 · FY24_close_memo.pdf", "2 · Lease_schedule.xlsx", "3 · Client_email_0312.eml"].map((s) => (
              <span key={s} className="rounded-[4px] bg-paper px-2 py-1 font-mono text-[11px] text-ink/70">{s}</span>
            ))}
          </div>
        </motion.div>
      </div>
      <div className={`${stage} h-[100px] md:top-[2885px] md:h-[450px]`}>
        <span className="dash-v left-1/2" />
      </div>
    </div>
  );
}

// ---------- Build ----------
const workflows = (t: T) => [
  [t("Variance Explainer"), t("Explain every swing above threshold between two periods, with the source entries attached.")],
  [t("Engagement Q&A"), t("Ask questions about a client folder, a binder or any set of files and get cited answers.")],
  [t("Client Overview"), t("Build a timeline of every event tied to the records of a chosen client or engagement.")],
  [t("Policy Checker"), t("Compare a draft against firm methodology and flag the paragraphs that need review.")],
  [t("Fee Benchmark"), t("Set a new quote against past engagements of similar size, scope and industry.")],
];

function BuildSection() {
  const t = useT();
  const connector = (
    <div className="relative mx-auto h-[100px] w-px md:h-[200px]">
      <span className="dash-v left-0" />
    </div>
  );
  return (
    <section className="px-4 py-[80px] text-center">
      {connector}
      <motion.p {...reveal} className="mx-auto max-w-[210px] text-[14px] leading-[1.3]">{t("Finding the right record is where every engagement begins")}</motion.p>
      {connector}
      <motion.h2 {...reveal} className={`mx-auto max-w-[640px] ${h2Class}`}>{t("Build, run and orchestrate AI agents grounded in your data")}</motion.h2>
      <motion.p {...reveal} className="mx-auto mt-4 max-w-[400px] text-[13px] leading-[1.3]">
        {t("Give your AI apps and agents workflows that work the way your teams do and know what your firm knows.")}
      </motion.p>
      <div className="mx-auto mt-16 max-w-[1328px] border-t border-line pt-10 md:mt-[120px]">
        <div className="flex flex-col gap-4 md:flex-row md:gap-[40px]">
          {workflows(t).map(([title, desc], i) => (
            <motion.div key={title} {...revealDelay(i)} className="relative flex-1 rounded-[8px] bg-white p-5 text-left md:h-[190px]">
              <span className="absolute -top-[52px] left-1/2 hidden h-3 w-px bg-line md:block" />
              <img src={DOC_THUMB} alt="" className="mb-4 h-[22px] w-[32px]" />
              <p className="text-[14px] text-ink">{title}</p>
              <p className="mt-2 text-[13px] leading-[1.3] text-muted">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- Automate ----------
function AutomateSection() {
  const t = useT();
  const faded = "h-[130px] rounded-[8px] bg-paper p-4 opacity-40";
  return (
    <section className="px-4 py-[80px] md:py-[160px]">
      <div className="mx-auto grid max-w-[1328px] items-center gap-12 md:grid-cols-[1fr_1fr]">
        <motion.div {...reveal}>
          <h2 className={`max-w-[600px] ${h2Class}`}>{t("Automate the close, the audit and everything between")}</h2>
          <p className="mt-5 max-w-[540px] text-[14px] leading-[1.3]">
            {t("Clearfold AI Workflows let you build, deploy, orchestrate and govern AI agents that pay back. Model-agnostic agentic reasoning carries out multi-step tasks, pulling data from many sources and acting with full transparency and precision.")}
          </p>
        </motion.div>
        <motion.div {...reveal} className="grid grid-cols-2 gap-3">
          <div className={faded}>
            <div className="text-[18px] text-ink/60">{t("Engagement Letter Review")}</div>
            <div className="mt-2 text-[12px] text-muted">{t("Check scope, fees and terms against firm policy")}</div>
          </div>
          <div className="h-[130px] rounded-[8px] bg-lilac p-4 ring-4 ring-mist">
            <div className="flex justify-between">
              <span className="text-[18px] leading-[1.1]">{t("My Custom AI Workflow")}</span>
              <span className="text-[11px] text-ink/60">{t("Edit")}</span>
            </div>
            <div className="mt-6 flex justify-between text-[12px]">
              <div>
                {t("Input")}
                <div className="text-[10px] text-ink/60">String [ ]</div>
              </div>
              <div className="text-right">
                {t("Results")}
                <div className="text-[10px] text-ink/60">URL [ ]</div>
              </div>
            </div>
          </div>
          <div className={faded}>
            <div className="font-mono text-[10px] uppercase text-muted">{t("Documents")}</div>
            <div className="mt-2 text-[18px] text-ink/60">{t("Summarize a Client File")}</div>
            <div className="mt-3 flex items-center gap-2 text-[12px] text-muted">
              <span className="size-5 rounded-full bg-sand" />
              Priya Natarajan
            </div>
          </div>
          <div className={faded}>
            <div className="text-[18px] text-ink/60">{t("Draft a Close Checklist")}</div>
          </div>
          <div className={faded}>
            <div className="font-mono text-[10px] uppercase text-muted">{t("Ledger")}</div>
            <div className="mt-2 text-[18px] text-ink/60">{t("Reconcile Intercompany")}</div>
          </div>
          <div className={faded}>
            <div className="text-[18px] text-ink/60">{t("Benchmark a Fee Quote")}</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ---------- Diagram ----------
const caption = "border-l border-line pl-3 text-left text-[12px] leading-[1.3] text-muted md:absolute md:left-[calc(100%+24px)] md:mt-0 md:w-[200px]";
const sourceIcons = [Database, FileText, Mail, Cloud, Folder, Sheet, Calendar, MessageSquare, HardDrive, Server, Archive, BookOpen, Receipt, Table];

function DiagramSection() {
  const t = useT();
  const tiles = [
    { Icon: Users, label: "Users" },
    { Icon: LayoutGrid, label: "Apps & Agents" },
    { Icon: Code2, label: "Developers" },
  ];
  return (
    <section className="px-4 pb-[120px] text-center">
      <motion.h2 {...reveal} className={`mx-auto max-w-[620px] ${h2Class}`}>{t("One platform for your whole AI plan")}</motion.h2>
      <motion.div {...reveal} className="relative mx-auto mt-10 w-full max-w-[424px]">
        <div className="grid grid-cols-3 gap-1">
          {tiles.map(({ Icon, label }) => (
            <div key={label} className="rounded-[4px] bg-white p-1.5 pb-2 text-[12px]">
              <div className="flex h-[56px] items-center justify-center rounded-[4px] bg-stone">
                <Icon size={16} />
              </div>
              <div className="mt-2">{t(label)}</div>
            </div>
          ))}
        </div>
        <div className="mx-auto h-8 w-[70%] border-x border-b border-dashed border-line" />
        <div className="mx-auto h-6 w-px border-l border-dashed border-line" />
        <div className="relative rounded-[4px] bg-lilac p-1.5">
          <div className="flex items-center justify-center gap-2 py-3 text-[15px]">
            <Logo className="h-[16px] w-[16px]" />
            <span>Clearfold</span>
          </div>
          <div className="grid grid-cols-3 gap-1">
            {["Search UI", "AI Workflows", "Workflow Builder"].map((s) => (
              <div key={s} className="rounded-[4px] bg-violet py-3 text-[12px] text-ink">{t(s)}</div>
            ))}
          </div>
          <div className="mt-1 rounded-[4px] bg-violet py-3 text-[12px]">{t("Clearfold Knowledge Index")}</div>
          <div className="mt-1 rounded-[4px] bg-violet py-3 text-[12px]">{t("Security & Governance")}</div>
          <p className={`mt-3 md:top-[64px] ${caption}`}>{t("Transparent, grounded and customizable AI automation")}</p>
          <p className={`mt-2 md:top-[128px] ${caption}`}>{t("Fast, accurate and compliant access to all your data")}</p>
          <p className={`mt-2 md:top-[176px] ${caption}`}>{t("Built-in ethical walls and access controls")}</p>
        </div>
        <div className="mx-auto h-6 w-px border-l border-dashed border-line" />
        <div className="mx-auto h-8 w-[70%] border-x border-t border-dashed border-line" />
        <div className="relative rounded-[4px] bg-white p-1.5 pb-2 text-[12px]">
          <div className="grid grid-cols-7 gap-y-3 rounded-[4px] bg-stone px-4 py-4 text-ink/70">
            {sourceIcons.map((Icon, i) => (
              <span key={i} className="flex justify-center">
                <Icon size={16} />
              </span>
            ))}
          </div>
          <div className="mt-2">{t("Data Sources")}</div>
          <p className={`mt-3 md:top-[24px] ${caption}`}>{t("Out-of-the-box integrations")}</p>
        </div>
      </motion.div>
    </section>
  );
}

// ---------- Stats ----------
const stats = (t: T) => [
  { value: "+72", unit: t("h"), label: t("Saved per accountant per year on search") },
  { value: "+88", unit: "%", label: t("Adoption within the first quarter") },
  { value: "+31", unit: "", label: t("Questions per user per day across 10+ workflows") },
  { value: "+5x", unit: "ROI", label: t("In the first twelve months") },
  { value: "94", unit: "%", label: t("Say answers arrive faster than with legacy tools") },
];

function StatsSection() {
  const t = useT();
  return (
    <section className="px-4 pb-[120px]">
      <div className="mx-auto max-w-[1328px]">
        <motion.p {...reveal} className="serif-line max-w-[600px] font-serif text-[30px] leading-[1.1] tracking-[-0.03em] md:text-[40px]">
          {t("Trusted by accountants at leading firms and in-house finance teams")}
        </motion.p>
        <div className="mt-14 grid gap-2 md:grid-cols-5">
          {stats(t).map((s, i) => (
            <motion.div
              key={s.value}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={reveal.viewport}
              transition={{ ...reveal.transition, delay: i * 0.08 }}
              className="flex h-[150px] flex-col justify-between rounded-[4px] bg-stone p-4 md:h-[188px]"
            >
              <div className="font-serif text-[64px] leading-none tracking-[-0.04em]">
                {s.value}
                {s.unit && <sup className="ml-1 align-top font-sans text-[13px] tracking-normal">{s.unit}</sup>}
              </div>
              <p className="max-w-[180px] text-[12px] leading-[1.3]">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LogoRow() {
  const t = useT();
  return (
    <section className="overflow-hidden px-4 pb-[110px] text-center">
      <p className="text-[12px]">{t("Chosen by audit and advisory teams worldwide")}</p>
      <div className="mx-auto mt-10 flex max-w-[1408px] items-center justify-between gap-10 overflow-x-auto whitespace-nowrap text-ink md:overflow-visible">
        <span className="font-serif text-[26px]">Northwind &amp; Co</span>
        <span className="text-[24px] font-medium tracking-[0.2em]">LEDGERA</span>
        <span className="text-[26px] tracking-[-0.03em]">Harrow Bell</span>
        <span className="bg-ink px-2 py-0.5 font-mono text-[15px] text-background">OAKMONT LLP</span>
        <span className="font-serif text-[26px] italic">Fairhaven</span>
        <span className="text-[20px] font-medium tracking-[0.3em]">KITE &amp; MASON</span>
        <span className="font-serif text-[28px]">Strand</span>
      </div>
    </section>
  );
}

// ---------- Testimonials ----------
const quotes = (t: T) => [
  {
    firm: "Harrow Bell",
    quote: t("“Within one quarter, more than 80% of our audit staff were using it every day. Nothing else we have rolled out has come close to that level of pull.”"),
    initials: "ML",
    name: "Marta Lindqvist",
    role: t("Partner, Assurance at Harrow Bell"),
  },
  {
    firm: "Oakmont LLP",
    quote: t("“We stopped exporting files into yet another tool. The knowledge is already there, permissioned and current, and every workflow we build sits on top of it. That changed what our tax team thinks is possible in a busy season.”"),
    initials: "DO",
    name: "Daniel Okafor",
    role: t("Chief Innovation Officer at Oakmont LLP"),
  },
  {
    firm: "Fairhaven",
    quote: t("“Our standards for client confidentiality are strict. Clearfold let us put firm knowledge to work in bespoke workflows without loosening any of them, and that is what our clients expect from us.”"),
    initials: "SB",
    name: "Sofia Brandt",
    role: t("Head of Digital at Fairhaven"),
  },
];

function Testimonials() {
  const t = useT();
  return (
    <section className="px-4 pt-[100px] pb-[120px] text-center text-background">
      <motion.h2 {...reveal} className={`mx-auto max-w-[620px] text-background ${h2Class}`}>{t("What partners say about Clearfold")}</motion.h2>
      <div className="mx-auto mt-10 flex max-w-[416px] flex-col gap-6">
        {quotes(t).map((q, i) => (
          <motion.div key={q.firm} {...reveal} className="flex min-h-[386px] flex-col rounded-[4px] bg-stone p-6 text-left text-ink">
            <h3 className="font-mono text-[12px] leading-[0.9] tracking-[-0.02em] uppercase">{q.firm}</h3>
            <p className="mt-10 text-[15px] leading-[1.3]">{q.quote}</p>
            <div className="mt-auto flex items-center gap-3 pt-8">
              <span className="flex size-[52px] items-center justify-center rounded-[4px] bg-lilac font-serif text-[18px]">{q.initials}</span>
              <div>
                <div className="text-[12px]">{q.name}</div>
                <div className="text-[12px] text-muted">{q.role}</div>
              </div>
              {i === 0 && (
                <button type="button" aria-label={t("Read the story")} className="ml-auto flex size-11 items-center justify-center rounded-full bg-white">
                  <ArrowRight size={16} />
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ---------- Blog ----------
const posts = (t: T) => [
  {
    card: "bg-stone",
    cover: "bg-[#c9bfb3]",
    title: t("Clearfold + Ledgera: Firm Knowledge Inside Every Engagement"),
    excerpt: t("Clearfold and Ledgera connect your team's know-how directly to AI-assisted engagement work."),
  },
  {
    card: "bg-lilac",
    cover: "bg-violet",
    title: t("Cross-Client Insight: Taking Firm Search from Lookup to Review-Ready Answers"),
    excerpt: t("We are launching Insight Mode, a new way to search across every engagement and get structured analysis grounded in your own records."),
  },
  {
    card: "bg-white",
    cover: "bg-[#ededed]",
    title: t("Agents Need Context, Not Magic."),
    excerpt: t("An agent is only as good as what it can read. Here is how Clearfold gives AI systems governed access to firm records without custom integration work."),
  },
];

function Blog() {
  const t = useT();
  return (
    <section className="px-4 pb-[120px]">
      <div className="mx-auto max-w-[1328px]">
        <motion.div {...reveal} className="flex items-end justify-between gap-6">
          <h2 className={`text-background ${h2Class}`}>{t("Notes from the ledger")}</h2>
          <button type="button" className={`shrink-0 ${beigeBtn}`}>{t("View all")}</button>
        </motion.div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {posts(t).map((p, i) => (
            <motion.a key={p.title} href="#" {...revealDelay(i)} className={`flex min-h-[488px] flex-col rounded-[8px] p-4 text-ink ${p.card}`}>
              <div className={`flex aspect-[1.65/1] items-center justify-center rounded-[4px] px-8 text-center font-serif text-[24px] leading-[1.1] tracking-[-0.03em] ${p.cover}`}>{p.title}</div>
              <p className="mt-4 px-3 text-[14px] leading-[1.3]">{p.excerpt}</p>
              <div className="mt-auto px-3 pb-1 text-[11px]">{t("Clearfold Team")}</div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta({ onDemo }: { onDemo: () => void }) {
  const t = useT();
  return (
    <section className="px-4 pb-[180px] text-center text-background">
      <motion.div {...reveal}>
        <p className="font-mono text-[12px] uppercase text-muted">{t("Get started")}</p>
        <h2 className="mx-auto mt-4 max-w-[640px] font-serif text-[44px] leading-[1] tracking-[-0.05em] text-background md:text-[96px]">{t("Past search, into understanding.")}</h2>
        <div className="mt-8 flex flex-col items-center justify-center gap-2 sm:flex-row">
          <button type="button" className="h-[45px] rounded-[4px] bg-black px-5 font-mono text-[12px] uppercase text-white transition-colors duration-200 hover:text-lilac">
            {t("Explore the platform")}
          </button>
          <button type="button" onClick={onDemo} className={`flex items-center gap-2 ${beigeBtn}`}>
            <span>{t("Book a demo")}</span>
            <Logo className="h-[14px] w-[14px]" />
          </button>
        </div>
      </motion.div>
    </section>
  );
}

// ---------- Footer ----------
const footerCols = (t: T) => [
  { title: t("Explore"), links: [t("Platform"), t("Integrations"), t("Customers"), t("Security"), t("About")] },
  { title: t("Learn"), links: [t("Blog"), t("News"), t("Guides")] },
  { title: t("Connect"), links: [t("Newsletter"), t("Careers"), t("Press Kit"), "LinkedIn", "Bluesky", "X"] },
];

function Footer() {
  const t = useT();
  return (
    <footer className="px-5 pb-5">
      <motion.div {...reveal} className="mx-auto flex min-h-[392px] max-w-[1400px] flex-col rounded-[8px] bg-stone p-6 text-ink md:p-9">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="flex items-center gap-3 self-start">
            <Logo className="h-[36px] w-[36px]" />
            <span className="text-[30px] tracking-[-0.04em]">Clearfold</span>
          </div>
          <div className="grid grid-cols-3 gap-6 md:gap-[110px]">
            {footerCols(t).map((col) => (
              <div key={col.title}>
                <div className="font-mono text-[12px] leading-[0.9] uppercase text-muted">{col.title}</div>
                <div className="mt-5 flex flex-col gap-2 text-[13px]">
                  {col.links.map((l, i) =>
                    col.title === t("Connect") && i === 0 ? (
                      <a key={l} href="#" className="flex items-center">
                        <span>{l}</span>
                        <span className="ml-2 rounded-full bg-violet px-2 py-0.5 font-mono text-[10px] uppercase text-white">{t("New")}</span>
                      </a>
                    ) : (
                      <a key={l} href="#">{l}</a>
                    ),
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-auto flex flex-col gap-3 pt-16 text-[12px] text-muted md:flex-row md:justify-between">
          <span>{t("© 2026 Clearfold Inc. All rights reserved.")}</span>
          <div className="flex flex-wrap gap-x-6 gap-y-1 md:gap-x-8">
            {["Terms of Service", "Privacy Policy", "Cookie Settings"].map((l) => (
              <a key={l} href="#">{t(l)}</a>
            ))}
          </div>
        </div>
      </motion.div>
    </footer>
  );
}

// ---------- App ----------
function Page() {
  const [demoOpen, setDemoOpen] = useState(false);
  const openDemo = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setDemoOpen(true);
  };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDemoOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <main className="relative min-h-screen bg-background text-ink font-sans">
      <DemoDrawer open={demoOpen} onClose={() => setDemoOpen(false)} />
      <Nav onDemo={openDemo} />
      <Overlay open={demoOpen} onClose={() => setDemoOpen(false)} />
      <Hero />
      <PlatformIntro />
      <Story />
      <BuildSection />
      <AutomateSection />
      <DiagramSection />
      <StatsSection />
      <LogoRow />
      <div className="bg-coal">
        <Testimonials />
        <Blog />
        <FinalCta onDemo={openDemo} />
        <Footer />
      </div>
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
