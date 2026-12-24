/* index.css

@import url("https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700&family=Instrument+Sans:wght@400;500;600&family=Chivo+Mono:wght@400;700&family=Noto+Sans+SC:wght@400;500;700&display=swap");
@import "tailwindcss";
@theme inline {
  --font-display: "Plus Jakarta Sans", "Noto Sans SC", ui-sans-serif, sans-serif;
  --font-sans: "Instrument Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Chivo Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-ink: #151e1d;
  --color-blue: #2981e0;
  --color-paper: #e0dcd1;
  --color-panel: #101214;
  --color-panelalt: #15181b;
  --color-footer: #0a0a0a;
  --color-amber: #d6a24a;
  --color-signal: #e5553a;
  --color-mint: #7fe0a0;
  --color-line: rgba(224, 220, 209, 0.18);
  --color-linedim: rgba(224, 220, 209, 0.14);
}

html { background: #151e1d; color: #e0dcd1; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .display { line-height: 1.3; }
@media (max-width: 767px) { html[lang="zh-CN"] h1.display { font-size: 48px; } }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }

body::after { content: ""; position: fixed; inset: 0; z-index: 60; pointer-events: none;
  background: repeating-linear-gradient(0deg, transparent 0 2px, rgba(0, 0, 0, 0.08) 2px 4px); }

.chamfer { clip-path: polygon(14px 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%, 0 14px); }
.chamfer-lg { clip-path: polygon(22px 0, 100% 0, 100% calc(100% - 22px), calc(100% - 22px) 100%, 0 100%, 0 22px); }

.btn-dark { transition: all 0.2s cubic-bezier(0.25, 1, 0.5, 1); }
.btn-dark:hover { box-shadow: 4px 4px 0 #2981e0; text-shadow: -1px 0 rgba(43, 79, 255, 0.35), 1px 0 rgba(237, 70, 45, 0.35); animation: btn-glitch 0.3s ease-in-out; }
@keyframes btn-glitch { 20% { transform: translate(-1px, 1px); } 40% { transform: translate(1px, -1px); } 60% { transform: translate(-1px, 0); } 80% { transform: translate(1px, 1px); } }
.btn-blue { transition: box-shadow 0.2s cubic-bezier(0.25, 1, 0.5, 1); }
.btn-blue:hover { box-shadow: 6px 6px 0 #e0dcd1; }

.ruled { position: relative; }
.ruled::before, .ruled::after { content: ""; position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(224, 220, 209, 0.14); pointer-events: none; }
.ruled::before { left: max(0px, calc(50% - 600px)); }
.ruled::after { right: max(0px, calc(50% - 600px)); }

.badge { display: inline-flex; align-items: center; gap: 10px; height: 32px; padding: 0 14px; background: #0a0a0a; border: 1px solid rgba(224, 220, 209, 0.14); color: #2981e0; font-family: "Chivo Mono", "Noto Sans SC", monospace; font-size: 12px; font-weight: 700; letter-spacing: 0.15em; text-transform: uppercase; }

.tab { height: 41px; border-top: 2px solid rgba(224, 220, 209, 0.15); background: transparent; color: rgba(240, 237, 230, 0.4); display: flex; align-items: flex-end; justify-content: space-between; padding-bottom: 8px; font-family: "Chivo Mono", monospace; font-size: 10.4px; letter-spacing: 0.08em; text-transform: uppercase; transition: all 0.2s ease; }
.tab:hover { background: rgba(41, 129, 224, 0.08); }
.tab.is-active { border-top-color: #2981e0; color: #e0dcd1; }

@keyframes ticker { to { transform: translateX(-50%); } }
.ticker { animation: ticker 40s linear infinite; }
@keyframes queue-build { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
.q1 { animation: queue-build 12s ease infinite; } .q2 { animation: queue-build 12s ease 2s infinite; } .q3 { animation: queue-build 12s ease 4s infinite; } .q4 { animation: queue-build 12s ease 6s infinite; } .q5 { animation: queue-build 12s ease 8s infinite; }
@keyframes thinking-dot { 0%, 80%, 100% { opacity: 0.25; } 40% { opacity: 1; } }
.dot1 { animation: thinking-dot 1.1s ease-in-out infinite; } .dot2 { animation: thinking-dot 1.1s ease-in-out 0.2s infinite; } .dot3 { animation: thinking-dot 1.1s ease-in-out 0.4s infinite; }
@keyframes chat-progress { from { width: 0; } to { width: 100%; } }
.progress { animation: chat-progress 6s linear infinite; }
@keyframes map-route { to { stroke-dashoffset: -40; } }
.route { stroke-dasharray: 6 6; animation: map-route 3s linear infinite; }
@keyframes wave-drift { to { transform: translateX(-80px); } }
.wave { animation: wave-drift 14s linear infinite; }
@keyframes blink { 50% { opacity: 0.2; } }
.blink { animation: blink 2s steps(2) infinite; }

.acc-body { display: grid; grid-template-rows: 0fr; opacity: 0; transition: grid-template-rows 0.4s ease, opacity 0.3s ease; }
.acc-body > div { overflow: hidden; }
.acc-body.is-open { grid-template-rows: 1fr; opacity: 1; }
*/

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import {
  ArrowLeft, ArrowRight, ArrowUp, Bot, Boxes, Braces, ChevronDown, Code2, Cog, CornerDownLeft, CornerDownRight, Cpu,
  Diamond, FileCode, GitBranch, HelpCircle, MoveRight, Pause, ScanSearch, ShieldCheck, Sparkles, SquareTerminal,
  Terminal, Workflow, X,
} from "lucide-react";

/* ---------------- Language (EN / 中文) ---------------- */

const ZH: Record<string, string> = {
  "Book a demo": "预约演示",
  "Put Guardrails In": "把安全护栏装进",
  "The Agent Loop": "Agent 循环",
  "Catch exploitable flaws while coding agents work, steer them to a fix and confirm the patch, before anything turns into a ticket.": "在编码 Agent 工作时发现可利用的漏洞，引导它修复并验证补丁，一切都在变成工单之前完成。",
  "Autonomous agent opened 1,400 pull requests in a single week": "自主 Agent 一周内提交了 1,400 个 PR",
  "Prompt injection found in a popular package manager": "某流行包管理器被发现提示注入漏洞",
  "Coding assistant leaked secrets through a build log": "编码助手通过构建日志泄露密钥",
  "Researchers chain three agent plugins into one exploit": "研究者把三个 Agent 插件串成一次攻击",
  "Review queue at a fintech grows to 9 days": "某金融科技公司的代码评审排队已达 9 天",
  "Static scanner misses an injection that a test reproduces": "静态扫描漏掉的注入漏洞被一次测试复现",
  "Agents now write 41% of new backend code": "41% 的新后端代码已由 Agent 编写",
  "The problem": "问题所在",
  "AI Moves Faster Than Review": "AI 跑得比评审快",
  "Queue": "队列",
  "Exposure": "暴露面",
  "Backlog": "积压",
  "Noise": "噪音",
  "More Code to Read": "要读的代码更多了",
  "Agents open pull requests faster than any team can read them, so review becomes the choke point.": "Agent 提交 PR 的速度超过任何团队的阅读速度，评审成了瓶颈。",
  "Attackers Use Agents Too": "攻击者也在用 Agent",
  "The same tooling lets bad actors find and exploit a weak endpoint in minutes instead of weeks.": "同样的工具让攻击者在几分钟内就能找到并利用薄弱接口，而不再是几周。",
  "Findings Pile Up Unread": "发现项越积越多",
  "Dozens of static scanners feed a backlog that grows faster than anyone can triage it.": "几十个静态扫描器不断制造积压，增长速度远超任何人的分诊速度。",
  "False Alarms Hide Real Ones": "误报淹没了真问题",
  "Yesterday's tools flag the wrong things, burn developer hours and train everyone to ignore alerts.": "旧工具报错对象、耗掉开发者的时间，还让所有人习惯了忽略告警。",
  "Introducing Lanternloop": "介绍 Lanternloop",
  "Checks That Run Inside the Loop": "在循环内部运行的安全检查",
  "Lanternloop runs the moment a coding agent finishes a task. Findings go straight back to the agent while the code and the context are still in memory.": "编码 Agent 一完成任务，Lanternloop 就开始检查。发现项直接返回给 Agent，此时代码和上下文都还在记忆里。",
  "modified": "已修改",
  "+ Search endpoint added": "+ 已添加搜索接口",
  "Agent chat": "Agent 对话",
  "You": "你",
  "Add a search endpoint for users.": "给用户加一个搜索接口。",
  "Agent thinking…": "Agent 思考中…",
  "Finishing the search endpoint": "正在完成搜索接口",
  "Est. cost $0.04": "预计费用 $0.04",
  "Today $0.12": "今日 $0.12",
  "Message your agent…": "给你的 Agent 发消息…",
  "Local workspace": "本地工作区",
  "Hook": "钩子",
  "Test": "测试",
  "Fix": "修复",
  "Retest": "复测",
  "Pause": "暂停",
  "Previous step": "上一步",
  "Next step": "下一步",
  "The loop / 01": "循环 / 01",
  "The agent finishes a change. Lanternloop starts a check before anyone asks.": "Agent 完成一次修改，Lanternloop 不等任何人开口就开始检查。",
  "Lanternloop hooks the agent's completion event. The check starts on its own, without a developer remembering to run a scan.": "Lanternloop 挂在 Agent 的完成事件上。检查自动开始，不需要开发者记得去跑扫描。",
  "The difference": "区别在哪",
  "Scanners read the source. Lanternloop runs the request.": "扫描器读源码，Lanternloop 真的发请求。",
  "Static analysis lists what could go wrong in the code. Lanternloop adds evidence from the running application, separating what might happen from what did happen during a test.": "静态分析列出代码里可能出错的地方；Lanternloop 补上来自运行中应用的证据，把「可能发生」和「测试中确实发生」分开。",
  "01 / Static analysis": "01 / 静态分析",
  "Source code": "源代码",
  "02 / Lanternloop runtime test": "02 / Lanternloop 运行时测试",
  "Running app": "运行中的应用",
  "Test input": "测试输入",
  "App code": "应用代码",
  "Database": "数据库",
  "A possible weakness": "一个可能的弱点",
  "Found by reading the code.": "通过阅读代码发现。",
  "A confirmed path": "一条已确认的路径",
  "Observed while exercising the app.": "在实际运行应用时观测到。",
  "Reachable, proven.": "可达，且已证明。",
  "A scanner can name a suspicious path. Lanternloop confirms the path actually executes in the running application before it reports anything.": "扫描器能指出可疑路径；Lanternloop 先确认这条路径在运行中的应用里真的会执行，然后才报告。",
  "Runtime context, attached.": "附带运行时上下文。",
  "Static tools model how code may behave. Lanternloop watches how it behaves with the inputs, configuration and dependencies present during the test.": "静态工具推测代码可能怎么跑；Lanternloop 观察它在测试时的输入、配置和依赖下实际怎么跑。",
  "Evidence, ready to act on.": "证据，可以直接处理。",
  "A static finding leaves developers checking whether it matters. Lanternloop attaches the execution trace and the code location, so agents get a concrete fix.": "静态发现项还得让开发者去确认要不要紧；Lanternloop 附上执行轨迹和代码位置，Agent 拿到的是具体的修法。",
  "How it works": "工作原理",
  "Mapped, Then Proven": "先建图，再证明",
  "Lanternloop learns the shape of your application so it can test every path that matters.": "Lanternloop 理解你应用的结构，所以能测到每一条要紧的路径。",
  "Step 01": "第 01 步",
  "Step 02": "第 02 步",
  "Step 03": "第 03 步",
  "Runtime Discovery": "运行时探测",
  "Lanternloop builds a live map of the application: entry points, code paths and the sinks that touch data.": "Lanternloop 为应用建立一张实时地图：入口、代码路径，以及触碰数据的汇点。",
  "Inline Tainting": "内联污点追踪",
  "Test inputs are tagged at the entry and followed through every function they reach.": "测试输入在入口处被打上标记，并被跟踪到它触达的每一个函数。",
  "Proven Exploitability": "已证实的可利用性",
  "A finding is reported only when a tagged input actually reaches a sink during the test.": "只有当带标记的输入在测试中真的到达汇点，才会报告一个发现项。",
  "Benefits": "收益",
  "Fewer Flaws Reach the Reviewer": "更少的漏洞走到评审这一步",
  "Find and fix exploitable issues while the agent is still working, in minutes rather than sprints.": "在 Agent 还在工作时就发现并修掉可利用的问题，用几分钟，而不是几个迭代。",
  "Catch More": "抓得更多",
  "Stop vulnerabilities before they reach review or production.": "在漏洞进入评审或生产之前拦住它。",
  "Chase Less": "追得更少",
  "Spare developers the false positives so they stay on task.": "让开发者不必追误报，专注手头的工作。",
  "Ship More": "发得更多",
  "Teams spend their time shipping, not managing finding queues.": "团队把时间花在交付上，而不是管理发现项队列。",
  "Get started": "开始使用",
  "Install it where the code is written.": "把它装在写代码的地方。",
  "01 / Install": "01 / 安装",
  "Install the CLI.": "安装命令行工具。",
  "Lanternloop runs on the developer's machine, next to the application under test.": "Lanternloop 运行在开发者的电脑上，紧挨着被测试的应用。",
  "02 / Connect": "02 / 连接",
  "Connect the coding agent.": "接上编码 Agent。",
  "Point Lanternloop at the agent's completion hook so every finished task starts a check.": "把 Lanternloop 指向 Agent 的完成钩子，每个完成的任务都会触发一次检查。",
  "03 / Check": "03 / 检查",
  "Run the first check.": "跑第一次检查。",
  "Review the first result, then let Lanternloop verify every later change through the agent workflow.": "看一眼第一次的结果，之后让 Lanternloop 通过 Agent 工作流验证每一次后续修改。",
  "Need feedback outside an agent session? Developers can also start a check straight from the CLI.": "不在 Agent 会话里也想要反馈？开发者也可以直接从命令行发起检查。",
  "Works with your stack.": "适配你的技术栈。",
  "Agents": "Agent",
  "Editors & terminal": "编辑器与终端",
  "Languages": "语言",
  "CI / CD": "CI / CD",
  "Pilot": "Pilot",
  "Muse": "Muse",
  "Shell": "Shell",
  "Editor": "编辑器",
  "Terminal": "终端",
  "Pipelines": "流水线",
  "Containers": "容器",
  "FAQ": "常见问题",
  "Questions, answered plainly.": "常见问题，直接回答。",
  "Does Lanternloop work with the coding agents we already use?": "Lanternloop 能配合我们正在用的编码 Agent 吗？",
  "Yes. Lanternloop listens to the agent's completion hook, so any agent that exposes one can trigger a check without changing your workflow.": "可以。Lanternloop 监听 Agent 的完成钩子，任何提供这个钩子的 Agent 都能触发检查，不用改你的工作流。",
  "Who writes the fix for a reported finding?": "报告的发现项由谁来修？",
  "The agent does. Lanternloop returns the finding with the execution trace and the code location, and the agent applies the change as part of the same task.": "由 Agent 修。Lanternloop 把发现项连同执行轨迹和代码位置一起返回，Agent 在同一个任务里完成修改。",
  "Is Lanternloop watching every keystroke?": "Lanternloop 会盯着每一次按键吗？",
  "No. Lanternloop runs only when a task finishes, or when a developer asks for a check from the CLI.": "不会。Lanternloop 只在任务完成时运行，或者在开发者从命令行主动发起检查时运行。",
  "What happens when a fix does not hold?": "如果修复没起作用会怎样？",
  "Lanternloop re-tests the same path after the change. If the input still reaches the sink, the finding stays open and goes back to the agent.": "修改之后 Lanternloop 会复测同一条路径。如果输入仍然能到达汇点，发现项保持打开并再次交回给 Agent。",
  "Does a passing check mean the whole application is safe?": "一次检查没问题，就代表整个应用安全吗？",
  "It means every path Lanternloop exercised during that run behaved. Coverage grows with every check, and the map shows what has and has not been tested.": "它代表这一轮 Lanternloop 跑过的每条路径都表现正常。覆盖率随每次检查增长，地图上能看到哪些测过、哪些还没测。",
  "Does Lanternloop send our code anywhere?": "Lanternloop 会把我们的代码发到别处吗？",
  "No. Checks run on the developer's machine against the local workspace. Nothing leaves the laptop.": "不会。检查在开发者的电脑上针对本地工作区运行，什么都不会离开这台电脑。",
  "Ship With Proof": "带着证据发布",
  "Runtime security checks for coding agents": "为编码 Agent 提供运行时安全检查",
  "Connect": "联系",
  "Legal": "法律",
  "Terms of Service": "服务条款",
  "Privacy Policy": "隐私政策",
  "© 2026 Lanternloop Labs Inc. All rights reserved.": "© 2026 Lanternloop Labs Inc. 保留所有权利。",
  "All systems local": "一切都在本地",
  "Lanternloop · Security checks inside the agent loop": "Lanternloop · Agent 循环内的安全检查",
};

type Lang = "en" | "zh";
type T = (s: string) => string;
const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
};

function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try { return localStorage.getItem("lang") === "zh" ? "zh" : "en"; } catch { return "en"; }
  });
  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("lang", l); } catch {}
  };
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh" ? ZH["Lanternloop · Security checks inside the agent loop"] : "Lanternloop · Security checks inside the agent loop";
  }, [lang]);
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

function LangSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  const cls = "h-8 px-3 font-mono text-xs font-bold tracking-[0.05em] text-ink transition-colors aria-pressed:bg-ink aria-pressed:text-paper";
  return (
    <div role="group" aria-label={t("Language")} className="flex items-center border border-ink/40">
      <button type="button" data-lang="en" aria-pressed={lang === "en"} className={cls} onClick={() => setLang("en")}>EN</button>
      <button type="button" data-lang="zh" aria-pressed={lang === "zh"} className={cls} onClick={() => setLang("zh")}>中文</button>
    </div>
  );
}

/* ---------------- Data ---------------- */

const TICKER = [
  "Autonomous agent opened 1,400 pull requests in a single week",
  "Prompt injection found in a popular package manager",
  "Coding assistant leaked secrets through a build log",
  "Researchers chain three agent plugins into one exploit",
  "Review queue at a fintech grows to 9 days",
  "Static scanner misses an injection that a test reproduces",
  "Agents now write 41% of new backend code",
];

const PROBLEMS = [
  { label: "Queue", n: "001", title: "More Code to Read", body: "Agents open pull requests faster than any team can read them, so review becomes the choke point." },
  { label: "Exposure", n: "002", title: "Attackers Use Agents Too", body: "The same tooling lets bad actors find and exploit a weak endpoint in minutes instead of weeks." },
  { label: "Backlog", n: "003", title: "Findings Pile Up Unread", body: "Dozens of static scanners feed a backlog that grows faster than anyone can triage it." },
  { label: "Noise", n: "004", title: "False Alarms Hide Real Ones", body: "Yesterday's tools flag the wrong things, burn developer hours and train everyone to ignore alerts." },
];

const CODE = [
  ["12", "app.get('/search', async (req, res) => {"],
  ["13", "  const name = req.query.name;"],
  ["14", "  const users = await db.query("],
  ["15", "    `SELECT * FROM users"],
  ["16", "     WHERE name = '${name}'`"],
  ["17", "  );"],
  ["18", "  res.json(users.rows);"],
  ["19", "});"],
];

const TABS = [["01", "Hook"], ["02", "Test"], ["03", "Fix"], ["04", "Retest"]];

const DIFF_COLUMNS = [
  { n: "01", title: "Reachable, proven.", body: "A scanner can name a suspicious path. Lanternloop confirms the path actually executes in the running application before it reports anything." },
  { n: "02", title: "Runtime context, attached.", body: "Static tools model how code may behave. Lanternloop watches how it behaves with the inputs, configuration and dependencies present during the test." },
  { n: "03", title: "Evidence, ready to act on.", body: "A static finding leaves developers checking whether it matters. Lanternloop attaches the execution trace and the code location, so agents get a concrete fix." },
];

const STEPS = [
  { label: "Step 01", title: "Runtime Discovery", body: "Lanternloop builds a live map of the application: entry points, code paths and the sinks that touch data." },
  { label: "Step 02", title: "Inline Tainting", body: "Test inputs are tagged at the entry and followed through every function they reach." },
  { label: "Step 03", title: "Proven Exploitability", body: "A finding is reported only when a tagged input actually reaches a sink during the test." },
];

const BENEFITS = [
  { title: "Catch More", body: "Stop vulnerabilities before they reach review or production." },
  { title: "Chase Less", body: "Spare developers the false positives so they stay on task." },
  { title: "Ship More", body: "Teams spend their time shipping, not managing finding queues." },
];

const SETUP = [
  { label: "01 / Install", title: "Install the CLI.", body: "Lanternloop runs on the developer's machine, next to the application under test." },
  { label: "02 / Connect", title: "Connect the coding agent.", body: "Point Lanternloop at the agent's completion hook so every finished task starts a check." },
  { label: "03 / Check", title: "Run the first check.", body: "Review the first result, then let Lanternloop verify every later change through the agent workflow." },
];

const STACK = [
  { group: "Agents", items: [[Bot, "Pilot"], [Sparkles, "Muse"], [Terminal, "Shell"]] },
  { group: "Editors & terminal", items: [[Code2, "Editor"], [SquareTerminal, "Terminal"]] },
  { group: "Languages", items: [[Braces, "TypeScript"], [FileCode, "Python"], [Cog, "Rust"]] },
  { group: "CI / CD", items: [[GitBranch, "Git"], [Workflow, "Pipelines"], [Boxes, "Containers"]] },
] as const;

const FAQS = [
  { q: "Does Lanternloop work with the coding agents we already use?", a: "Yes. Lanternloop listens to the agent's completion hook, so any agent that exposes one can trigger a check without changing your workflow." },
  { q: "Who writes the fix for a reported finding?", a: "The agent does. Lanternloop returns the finding with the execution trace and the code location, and the agent applies the change as part of the same task." },
  { q: "Is Lanternloop watching every keystroke?", a: "No. Lanternloop runs only when a task finishes, or when a developer asks for a check from the CLI." },
  { q: "What happens when a fix does not hold?", a: "Lanternloop re-tests the same path after the change. If the input still reaches the sink, the finding stays open and goes back to the agent." },
  { q: "Does a passing check mean the whole application is safe?", a: "It means every path Lanternloop exercised during that run behaved. Coverage grows with every check, and the map shows what has and has not been tested." },
  { q: "Does Lanternloop send our code anywhere?", a: "No. Checks run on the developer's machine against the local workspace. Nothing leaves the laptop." },
];

/* ---------------- Shared pieces ---------------- */

const Logo = ({ className = "size-7" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="3"><path d="M4 28V4h24" /><path d="M11 28V11h17" /><path d="M18 28V18h10" /></svg>
);

const Mark = ({ className }: { className: string }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M3 30V3h27" /><path d="M9 30V9h21" /><path d="M15 30V15h15" /><path d="M21 30V21h9" /></svg>
);

const Badge = ({ icon, children }: { icon: ReactNode; children: ReactNode }) => (
  <div className="badge">{icon}<span>{children}</span></div>
);

const DarkButton = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <a href="#" className={`chamfer btn-dark inline-flex h-[46px] items-center bg-ink px-8 font-mono text-xs font-bold tracking-[0.05em] text-paper ${className}`}>{children}</a>
);

const mono = { fontFamily: "Chivo Mono", fill: "currentColor", stroke: "none" } as const;

function Funnel({ checks = false }: { checks?: boolean }) {
  const tiles: [number, number, string][] = [[108, 100, "q1"], [188, 100, "q2"], [148, 140, "q3"], [108, 180, "q4"], [188, 180, "q5"]];
  return (
    <svg className={checks ? "w-[400px] max-w-full text-paper/60" : "h-auto w-full text-paper/60"} viewBox="0 0 320 400" fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M20 30v-14h14M300 30v-14h-14M20 370v14h14M300 370v14h-14" />
      <text x="160" y="26" textAnchor="middle" fontSize="11" {...mono}>PRs</text>
      <path d="M96 60v96l40 56h48l40-56V60" />
      <path d="M160 60v320" strokeDasharray="3 5" />
      {tiles.map(([x, y, c]) => (
        <g key={c} className={c}>
          <rect x={x} y={y} width="24" height="24" rx="2" />
          <text x={x + 12} y={y + 16} textAnchor="middle" fontSize="10" {...mono}>{"</>"}</text>
          {checks && <path d={`M${x + 20} ${y - 2}l3 3 5-6`} stroke="#2981e0" />}
        </g>
      ))}
      <rect x="60" y="240" width="88" height="22" stroke="#2981e0" fill="rgba(41,129,224,.12)" />
      <rect x="172" y="240" width="88" height="22" stroke="#2981e0" fill="rgba(41,129,224,.12)" />
      <text x="60" y="284" fontSize="10" letterSpacing="2" fontFamily="Chivo Mono" fill="#2981e0" stroke="none">REVIEW</text>
      {!checks && <path d="M250 110l-8 6 8 6" stroke="#e5553a" />}
      {!checks && <text transform="rotate(90 262 180)" x="262" y="180" fontSize="9" letterSpacing="2" fontFamily="Chivo Mono" fill="#e5553a" stroke="none">REWORK</text>}
      <path d="M150 356l10 10 10-10" stroke="#2981e0" strokeWidth="1.5" />
      <text x="160" y="390" textAnchor="middle" fontSize="11" {...mono}>SHIP</text>
    </svg>
  );
}

/* ---------------- Sections ---------------- */

const rise = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } } };

function Hero() {
  const t = useT();
  const items = [...TICKER, ...TICKER];
  return (
    <motion.section initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.06 } } }} className="relative h-[648px] overflow-hidden bg-blue text-paper max-md:h-auto">
      <header className="mx-auto flex h-[94px] max-w-[1200px] items-center justify-between px-12 max-md:h-[70px] max-md:px-5">
        <motion.a variants={rise} href="#" className="flex items-center gap-2 text-ink">
          <Logo />
          <span className="font-display text-[22px] font-bold tracking-[-0.04em]">Lanternloop</span>
        </motion.a>
        <motion.div variants={rise} className="flex items-center gap-4">
          <LangSwitch />
          <DarkButton className="max-md:hidden">{t("Book a demo")}</DarkButton>
        </motion.div>
      </header>
      <div className="mx-auto flex max-w-[1200px] items-start px-12 max-md:flex-col max-md:px-5">
        <div className="w-1/2 pt-6 max-md:w-full max-md:pt-12">
          <motion.h1 variants={rise} className="display relative z-10 w-[980px] max-w-[calc(100vw-96px)] font-display text-[112px] font-bold leading-[0.88] text-paper max-md:w-full max-md:max-w-full max-md:text-[56px]">
            {t("Put Guardrails In")}<br />{t("The Agent Loop")}
          </motion.h1>
          <motion.p variants={rise} className="mt-12 max-w-[600px] font-sans text-2xl font-semibold leading-[1.6] text-paper/75 max-md:mt-8 max-md:text-base">
            {t("Catch exploitable flaws while coding agents work, steer them to a fix and confirm the patch, before anything turns into a ticket.")}
          </motion.p>
          <motion.div variants={rise} className="mt-12 max-md:mt-8"><DarkButton>{t("Book a demo")}</DarkButton></motion.div>
        </div>
        <div className="relative h-[420px] w-1/2 max-md:h-[220px] max-md:w-full">
          <motion.div variants={rise} className="absolute right-0 top-0"><Mark className="h-[520px] w-[520px] text-paper/10 max-md:h-[260px] max-md:w-[260px]" /></motion.div>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[52px] overflow-hidden border-t border-ink/20 bg-blue">
        <div className="ticker flex h-full w-max items-center whitespace-nowrap font-mono text-[12px] uppercase tracking-[0.15em] text-ink/80">
          {items.map((s, i) => (
            <span key={i} className="contents"><span className="px-10">{t(s)}</span><span className="text-ink/50">·</span></span>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

function Problem() {
  const t = useT();
  return (
    <section className="ruled mt-16">
      <div className="mx-auto max-w-[1200px] px-12 max-md:px-5">
        <div className="pt-16 pb-12 max-md:pt-12">
          <div className="flex justify-center"><Badge icon={<X size={14} />}>{t("The problem")}</Badge></div>
          <h2 className="display mt-10 font-display text-[72px] font-bold leading-[0.92] tracking-[-0.03em] max-md:text-[48px]">{t("AI Moves Faster Than Review")}</h2>
        </div>
        <div className="grid grid-cols-3 border-t border-l border-line max-md:grid-cols-1">
          <figure className="row-span-2 border-r border-b border-line p-8 max-md:row-span-1"><Funnel /></figure>
          {PROBLEMS.map((c) => (
            <article key={c.n} className="border-r border-b border-line p-8">
              <div className="flex items-center justify-between font-mono text-[10.4px] uppercase tracking-[0.15em]"><span className="text-blue">{t(c.label)}</span><span className="text-paper/35">{c.n}</span></div>
              <h3 className="mt-8 font-display text-[21.6px] font-bold leading-[1.05] tracking-[-0.02em]">{t(c.title)}</h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-paper/60">{t(c.body)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Intro() {
  const t = useT();
  const [active, setActive] = useState(0);
  const go = (i: number) => setActive((i + TABS.length) % TABS.length);
  return (
    <section className="ruled mt-[130px]">
      <div className="mx-auto max-w-[1200px] px-12 max-md:px-5">
        <div className="pt-2 text-center">
          <Badge icon={<Terminal size={14} />}>{t("Introducing Lanternloop")}</Badge>
          <h2 className="display mx-auto mt-10 max-w-[760px] font-display text-[72px] font-bold leading-[0.92] tracking-[-0.03em] max-md:text-[48px]">{t("Checks That Run Inside the Loop")}</h2>
          <p className="mx-auto mt-6 max-w-[640px] text-lg leading-[1.6] text-paper/75">{t("Lanternloop runs the moment a coding agent finishes a task. Findings go straight back to the agent while the code and the context are still in memory.")}</p>
        </div>
        <figure className="mt-12 border border-line bg-panel shadow-[0_24px_70px_rgba(0,0,0,0.13)]">
          <div className="flex h-11 items-center gap-3 border-b border-line px-5 font-mono text-[11px] text-paper/50"><span className="size-1.5 rounded-full bg-paper/60" /><span>workspace / search-api</span></div>
          <div className="grid grid-cols-2 max-md:grid-cols-1">
            <div className="border-r border-line max-md:border-r-0 max-md:border-b">
              <div className="grid h-11 grid-cols-2 border-b border-line font-mono text-[11px] text-paper/50">
                <div className="flex h-full items-center gap-3 border-t-2 border-signal bg-panelalt px-6"><span>×</span><span>routes/search.ts</span></div>
                <div className="flex h-full items-center justify-end pr-5"><span>{t("modified")}</span></div>
              </div>
              <pre className="px-6 py-6 font-mono text-[12.5px] leading-[1.9] text-paper/80 max-md:overflow-x-auto max-md:px-4 max-md:text-[11px]">
                {CODE.map(([n, line]) => (<span key={n}><span className="text-paper/35">{n}</span>{"    "}{line}{"\n"}</span>))}
              </pre>
              <div className="px-6 pb-6 font-mono text-[11px] text-mint/80">{t("+ Search endpoint added")}</div>
            </div>
            <div className="relative flex flex-col">
              <div className="flex h-11 items-center justify-between border-b border-line px-5">
                <div className="flex items-center gap-3"><span className="flex size-6 items-center justify-center border border-line font-mono text-[10px] text-paper/60">{">_"}</span><span className="text-sm font-medium">{t("Agent chat")}</span></div>
                <span className="font-mono text-[11px] text-paper/40">search-api</span>
              </div>
              <div className="flex-1 px-5 pt-6">
                <div className="ml-auto max-w-[220px] border border-line bg-panelalt p-3"><div className="font-mono text-[10px] text-paper/40">{t("You")}</div><div className="mt-1 text-[13px] text-paper/80">{t("Add a search endpoint for users.")}</div></div>
                <div className="mt-6 flex items-start gap-3">
                  <div className="flex gap-1 pt-2"><span className="dot1 size-1 rounded-full bg-paper" /><span className="dot2 size-1 rounded-full bg-paper" /><span className="dot3 size-1 rounded-full bg-paper" /></div>
                  <div><div className="text-[13px]">{t("Agent thinking…")}</div><div className="mt-1 font-mono text-[11px] text-paper/40">{t("Finishing the search endpoint")}</div></div>
                </div>
                <div className="mt-6 flex gap-2 font-mono text-[10px] text-paper/40"><span className="border border-line px-2 py-1">{t("Est. cost $0.04")}</span><span className="border border-line px-2 py-1">{t("Today $0.12")}</span></div>
                <div className="mt-6 h-px w-full bg-paper/10"><div className="progress h-px bg-blue" /></div>
              </div>
              <div className="mx-5 mb-5 mt-6 flex h-12 items-center justify-between border border-line px-4 font-mono text-[12px] text-paper/40"><span>{t("Message your agent…")}</span><span className="flex size-6 items-center justify-center border border-line text-paper/70"><ArrowUp size={12} /></span></div>
            </div>
          </div>
          <div className="grid h-9 grid-cols-2 items-center border-t border-line px-5 font-mono text-[9px] uppercase tracking-[0.15em] text-paper/40">
            <span className="flex items-center gap-2"><span className="size-1 rounded-full bg-mint" />{t("Local workspace")}</span>
            <span className="text-right">Agent + Lanternloop</span>
          </div>
        </figure>
        <div className="mt-6">
          <div className="grid grid-cols-[1fr_auto] items-end gap-8 max-md:grid-cols-1">
            <div className="grid grid-cols-4 gap-5">
              {TABS.map(([n, label], i) => (
                <button key={n} type="button" className={`tab ${i === active ? "is-active" : ""}`} onClick={() => setActive(i)}><span>{n}</span><span>{t(label)}</span></button>
              ))}
            </div>
            <div className="flex items-end gap-2">
              <button type="button" aria-label={t("Previous step")} onClick={() => go(active - 1)} className="flex size-10 items-center justify-center border border-line text-paper/70 transition-colors hover:bg-blue/10"><ArrowLeft size={14} /></button>
              <button type="button" aria-label={t("Next step")} onClick={() => go(active + 1)} className="flex size-10 items-center justify-center border border-line text-paper/70 transition-colors hover:bg-blue/10"><ArrowRight size={14} /></button>
              <button type="button" className="tab w-[104px] px-4" style={{ borderTopColor: "#2981e0" }}><span>{t("Pause")}</span><Pause size={12} /></button>
            </div>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-16 max-md:grid-cols-1 max-md:gap-6">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-blue">{t("The loop / 01")}</div>
              <h3 className="mt-4 font-display text-[32px] font-bold leading-[1.1] tracking-[-0.02em] max-md:text-2xl">{t("The agent finishes a change. Lanternloop starts a check before anyone asks.")}</h3>
            </div>
            <p className="pt-8 text-lg leading-[1.6] text-paper/75 max-md:pt-0">{t("Lanternloop hooks the agent's completion event. The check starts on its own, without a developer remembering to run a scan.")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Difference() {
  const t = useT();
  return (
    <section className="ruled mt-[129px]">
      <div className="mx-auto max-w-[1200px] px-12 max-md:px-5">
        <div className="pt-16 text-center">
          <Badge icon={<ScanSearch size={14} />}>{t("The difference")}</Badge>
          <h2 className="display mx-auto mt-10 max-w-[840px] font-display text-[57.6px] font-bold leading-[0.95] tracking-[-0.02em] max-md:text-[40px]">{t("Scanners read the source. Lanternloop runs the request.")}</h2>
          <p className="mx-auto mt-6 max-w-[720px] text-lg leading-[1.6] text-paper/75">{t("Static analysis lists what could go wrong in the code. Lanternloop adds evidence from the running application, separating what might happen from what did happen during a test.")}</p>
        </div>
        <figure className="mt-12 grid grid-cols-2 max-md:grid-cols-1">
          <div className="border border-line p-7">
            <div className="grid grid-cols-2 font-mono text-[10px] uppercase tracking-[0.15em] text-paper/40"><span>{t("01 / Static analysis")}</span><span className="text-right">{t("Source code")}</span></div>
            <div className="mt-10 font-mono text-[12.5px] leading-[2.2] text-paper/80">
              <div><span className="mr-4 text-paper/35">12</span>input = request.query</div>
              <div><span className="mr-4 text-paper/35">13</span>query = buildQuery(input)</div>
              <div className="flex items-center justify-between text-amber"><span><span className="mr-4 text-paper/35">14</span>database.execute(query)</span><Diamond size={12} /></div>
            </div>
            <div className="mt-10 flex items-start gap-4 border-t border-line pt-6">
              <span className="flex size-7 shrink-0 items-center justify-center border border-amber font-mono text-xs text-amber">?</span>
              <div><div className="text-[15px] font-medium">{t("A possible weakness")}</div><div className="mt-1 text-[13px] text-paper/50">{t("Found by reading the code.")}</div></div>
            </div>
          </div>
          <div className="border border-line border-t-2 border-t-blue p-7 max-md:border-t">
            <div className="grid grid-cols-2 font-mono text-[10px] uppercase tracking-[0.15em] text-paper/40"><span>{t("02 / Lanternloop runtime test")}</span><span className="flex items-center justify-end gap-2"><span className="size-1.5 bg-blue" />{t("Running app")}</span></div>
            <div className="mt-10 flex items-center justify-center gap-6">
              <div className="text-center"><div className="flex size-12 items-center justify-center border border-paper/60 font-mono text-sm">↳</div><div className="mt-2 font-mono text-[10px] text-paper/60">{t("Test input")}</div></div>
              <MoveRight size={28} className="text-blue" />
              <div className="text-center"><div className="flex size-12 items-center justify-center border border-paper/60 font-mono text-sm">{"{ }"}</div><div className="mt-2 font-mono text-[10px] text-paper/60">{t("App code")}</div></div>
              <MoveRight size={28} className="text-blue" />
              <div className="text-center"><div className="flex size-12 items-center justify-center border border-signal font-mono text-sm text-signal">!</div><div className="mt-2 font-mono text-[10px] text-paper/60">{t("Database")}</div></div>
            </div>
            <div className="mt-10 flex items-start gap-4 border-t border-line pt-6">
              <span className="flex size-7 shrink-0 items-center justify-center border border-blue font-mono text-xs text-blue">✓</span>
              <div><div className="text-[15px] font-medium">{t("A confirmed path")}</div><div className="mt-1 text-[13px] text-paper/50">{t("Observed while exercising the app.")}</div></div>
            </div>
          </div>
        </figure>
        <div className="mt-12 grid grid-cols-3 gap-10 max-md:grid-cols-1">
          {DIFF_COLUMNS.map((c) => (
            <div key={c.n}><div className="font-mono text-[11px] text-blue">{c.n}</div><h3 className="mt-4 font-display text-2xl font-bold tracking-[-0.02em]">{t(c.title)}</h3><p className="mt-4 text-[15px] leading-[1.7] text-paper/60">{t(c.body)}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}

function How() {
  const t = useT();
  const [open, setOpen] = useState(0);
  const tile = (x: number, y: number, glyph: string, blue = false) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width="28" height="28" rx="1" stroke={blue ? "#2981e0" : undefined} />
      <text x={x + 14} y={y + 18} textAnchor="middle" fontSize="10" fontFamily="Chivo Mono" fill={blue ? "#2981e0" : "currentColor"} stroke="none">{glyph}</text>
    </g>
  );
  return (
    <section className="ruled mt-32">
      <div className="mx-auto max-w-[1200px] px-12 max-md:px-5">
        <div className="pt-16 text-center">
          <Badge icon={<Cpu size={14} />}>{t("How it works")}</Badge>
          <h2 className="display mt-10 font-display text-[56px] font-bold leading-[0.95] tracking-[-0.02em] max-md:text-[40px]">{t("Mapped, Then Proven")}</h2>
          <p className="mx-auto mt-5 max-w-[640px] text-lg text-paper/75">{t("Lanternloop learns the shape of your application so it can test every path that matters.")}</p>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-0 border-t border-line max-md:grid-cols-1">
          <div className="border-r border-line max-md:border-r-0">
            {STEPS.map((s, i) => {
              const on = i === open;
              return (
                <button key={s.label} type="button" onClick={() => setOpen(i)} className={`block w-full border-b border-line px-5 py-7 text-left transition-colors hover:bg-paper/[0.03] ${on ? "border-l-2 border-l-blue" : "border-l-2 border-l-transparent"}`}>
                  <div className={`font-mono text-[10px] uppercase tracking-[0.2em] ${on ? "text-blue" : "text-paper/35"}`}>{t(s.label)}</div>
                  <h3 className={`mt-2 font-display text-[32px] font-bold tracking-[-0.02em] ${on ? "text-paper" : "text-paper/35"}`}>{t(s.title)}</h3>
                  <div className={`acc-body ${on ? "is-open" : ""}`}><div><p className="pt-4 text-[15px] leading-[1.7] text-paper/60">{t(s.body)}</p></div></div>
                </button>
              );
            })}
          </div>
          <figure className="flex items-center justify-center p-10 max-md:p-4">
            <svg className="w-full max-w-[420px] text-paper/60" viewBox="0 0 420 300" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M10 20v-10h10M410 20v-10h-10M10 280v10h10M410 280v10h-10" />
              <text x="48" y="30" fontSize="9" letterSpacing="2" {...mono}>ENTRY</text>
              <text x="180" y="30" fontSize="9" letterSpacing="2" {...mono}>CODE PATHS</text>
              <text x="340" y="30" fontSize="9" letterSpacing="2" {...mono}>SINK</text>
              <path d="M62 74h60v80M62 234h60v-80" opacity=".4" />
              <polyline className="route" points="62,154 150,154" stroke="#2981e0" />
              <polyline className="route" points="178,154 220,154 220,74 266,74" stroke="#2981e0" />
              <polyline className="route" points="178,154 220,154 220,234 266,234" stroke="#2981e0" />
              <polyline className="route" points="294,74 320,74 320,150 344,150" stroke="#2981e0" />
              {tile(34, 60, "≡")}{tile(34, 140, ">_", true)}{tile(34, 220, "+")}{tile(150, 140, "< >")}{tile(266, 60, "< >")}{tile(266, 220, ">_")}
              <path d="M258 54v-6h8M302 54v-6h-8M258 94v6h8M302 94v6h-8" stroke="#e5553a" />
              <ellipse cx="358" cy="142" rx="14" ry="5" stroke="#2981e0" /><path d="M344 142v16c0 3 6 5 14 5s14-2 14-5v-16" stroke="#2981e0" />
            </svg>
          </figure>
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  const t = useT();
  return (
    <section className="ruled">
      <div className="mx-auto max-w-[1200px] border-t border-line px-12 max-md:px-5">
        <div className="grid grid-cols-2 items-center gap-16 max-md:grid-cols-1">
          <figure className="flex justify-center py-12"><Funnel checks /></figure>
          <div className="max-md:pb-12">
            <Badge icon={<ShieldCheck size={14} />}>{t("Benefits")}</Badge>
            <h2 className="display mt-8 font-display text-[56px] font-bold leading-[0.95] tracking-[-0.02em] max-md:text-[40px]">{t("Fewer Flaws Reach the Reviewer")}</h2>
            <p className="mt-6 max-w-[480px] text-lg leading-[1.6] text-paper/75">{t("Find and fix exploitable issues while the agent is still working, in minutes rather than sprints.")}</p>
          </div>
        </div>
        <div className="grid grid-cols-3 border-t border-l border-line max-md:grid-cols-1">
          {BENEFITS.map((b) => (
            <div key={b.title} className="border-r border-b border-line px-8 py-10 text-center"><h3 className="font-display text-[32px] font-bold tracking-[-0.02em]">{t(b.title)}</h3><p className="mt-4 text-[15px] leading-[1.6] text-paper/60">{t(b.body)}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Setup() {
  const t = useT();
  return (
    <section className="ruled">
      <div className="mx-auto max-w-[1200px] border-t border-line px-12 py-24 max-md:px-5">
        <div className="text-center">
          <Badge icon={<CornerDownRight size={14} />}>{t("Get started")}</Badge>
          <h2 className="display mx-auto mt-10 max-w-[720px] font-display text-[64px] font-bold leading-[0.95] tracking-[-0.02em] max-md:text-[40px]">{t("Install it where the code is written.")}</h2>
        </div>
        <div className="mt-14 grid grid-cols-3 gap-8 max-md:grid-cols-1">
          {SETUP.map((s) => (
            <div key={s.label} className="border-t border-line pt-6"><div className="font-mono text-[11px] uppercase tracking-[0.15em] text-blue">{t(s.label)}</div><h3 className="mt-5 font-display text-[26.4px] font-bold tracking-[-0.02em]">{t(s.title)}</h3><p className="mt-4 text-[15px] leading-[1.7] text-paper/60">{t(s.body)}</p></div>
          ))}
        </div>
        <div className="mt-12 flex items-center justify-center gap-4 border-y border-line py-7 text-[15px] text-paper/60"><span className="font-mono text-blue">{">_"}</span><span>{t("Need feedback outside an agent session? Developers can also start a check straight from the CLI.")}</span></div>
        <div className="mt-12 text-center">
          <h3 className="text-base font-medium">{t("Works with your stack.")}</h3>
          <div className="mt-10 grid grid-cols-4 gap-8 max-md:grid-cols-2 max-md:gap-x-4">
            {STACK.map((g) => (
              <div key={g.group}>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/40">{t(g.group)}</div>
                <div className="mt-6 flex justify-center gap-8 max-md:gap-3">
                  {g.items.map(([Icon, label]) => (
                    <div key={label} className="flex flex-col items-center"><Icon size={24} className="text-paper/70 transition-colors duration-300 hover:text-paper" /><span className="mt-2 text-[11px] text-paper/50">{t(label)}</span></div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const t = useT();
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="ruled mt-[129px]">
      <div className="mx-auto max-w-[1200px] px-12 max-md:px-5">
        <div className="pt-16 text-center">
          <Badge icon={<HelpCircle size={14} />}>{t("FAQ")}</Badge>
          <h2 className="display mt-10 font-display text-[56px] font-bold leading-[0.95] tracking-[-0.02em] max-md:text-[40px]">{t("Questions, answered plainly.")}</h2>
        </div>
        <div className="mt-12 border-t border-line">
          {FAQS.map((f, i) => {
            const on = open === i;
            return (
              <div key={f.q} className="border-b border-line">
                <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : i)} className="flex w-full items-center gap-6 py-6 text-left text-[21px] font-medium leading-tight text-paper/90 transition-colors hover:text-paper max-md:text-lg">
                  <span className="font-mono text-[11px] text-blue">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1">{t(f.q)}</span>
                  <ChevronDown size={18} className={`shrink-0 text-paper/60 transition-transform duration-300 ${on ? "rotate-180" : ""}`} />
                </button>
                <div className={`acc-body ${on ? "is-open" : ""}`}><div><p className="pb-6 pl-12 text-[15px] leading-[1.7] text-paper/60">{t(f.a)}</p></div></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Cta() {
  const t = useT();
  const rows = [300, 340, 380, 420, 460, 500, 540, 580, 620, 660, 700, 740];
  const cols = Array.from({ length: 26 }, (_, i) => i * 64);
  return (
    <section className="ruled relative mt-16 overflow-hidden pt-56 pb-72 text-center max-md:pt-24 max-md:pb-32">
      <svg className="absolute inset-0 h-full w-full text-blue/60" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
        <g className="wave">
          {rows.map((y) => <path key={y} d={`M-80 ${y}c160 -70 320 70 480 0s320 70 480 0s320 70 480 0s320 70 480 0`} />)}
          <path d={cols.map((x) => `M${x} 260v520`).join("")} />
        </g>
      </svg>
      <div className="absolute inset-0" style={{ background: "radial-gradient(#151e1d 25%, rgba(21,30,29,0) 60%)" }} />
      <div className="relative z-10 mx-auto flex max-w-[1200px] flex-col items-center px-12 max-md:px-5">
        <Mark className="size-16 text-blue" />
        <h2 className="display mt-10 font-display text-[112px] font-bold leading-[0.88] max-md:text-[56px]">{t("Ship With Proof")}</h2>
        <a href="#" className="chamfer-lg btn-blue mt-14 inline-flex h-[89px] w-[498px] max-w-full items-center justify-center gap-3 bg-blue font-mono text-xl font-bold text-ink">{t("Book a demo")} <CornerDownLeft size={18} /></a>
      </div>
    </section>
  );
}

function Footer() {
  const t = useT();
  const link = "text-[15px] text-paper/70 transition-colors duration-200 hover:text-paper";
  return (
    <footer className="bg-footer pt-16 pb-40 max-md:pb-16">
      <div className="mx-auto max-w-[1200px] px-12 max-md:px-5">
        <div className="grid grid-cols-[2fr_1fr_1fr] gap-8 max-md:grid-cols-1">
          <div>
            <a href="#" className="flex items-center gap-2 text-paper"><Logo /><span className="font-display text-[22px] font-bold tracking-[-0.04em]">Lanternloop</span></a>
            <p className="mt-5 max-w-[220px] text-sm leading-[1.6] text-paper/50">{t("Runtime security checks for coding agents")}</p>
          </div>
          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-paper/40">{t("Connect")}</h3>
            <ul className="mt-5 space-y-2"><li><a href="#" className={link}>Twitter</a></li><li><a href="#" className={link}>LinkedIn</a></li></ul>
          </div>
          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-paper/40">{t("Legal")}</h3>
            <ul className="mt-5 space-y-2"><li><a href="#" className={link}>{t("Terms of Service")}</a></li><li><a href="#" className={link}>{t("Privacy Policy")}</a></li></ul>
          </div>
        </div>
        <div className="mt-16 flex items-center justify-between border-t border-line pt-10 font-mono text-[11px] uppercase tracking-[0.15em] text-paper/40 max-md:flex-col max-md:gap-4">
          <span>{t("© 2026 Lanternloop Labs Inc. All rights reserved.")}</span>
          <span className="flex items-center gap-2"><span className="blink size-1.5 rounded-full bg-mint" />{t("All systems local")}</span>
        </div>
      </div>
    </footer>
  );
}

/* ---------------- App ---------------- */

export default function App() {
  return (
    <LangProvider>
      <main className="relative min-h-screen bg-ink text-paper font-sans">
        <Hero />
        <Problem />
        <Intro />
        <Difference />
        <How />
        <Benefits />
        <Setup />
        <Faq />
        <Cta />
        <Footer />
      </main>
    </LangProvider>
  );
}
