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
  --color-side: #0a0a0a;
  --color-amber: #d6a24a;
  --color-signal: #e5553a;
  --color-mint: #7fe0a0;
  --color-line: rgba(224, 220, 209, 0.18);
  --color-linedim: rgba(224, 220, 209, 0.10);
}
html, body { height: 100%; overflow: hidden; }
html { background: #151e1d; color: #e0dcd1; -webkit-font-smoothing: antialiased; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .display { line-height: 1.3; }
body::after { content: ""; position: fixed; inset: 0; z-index: 60; pointer-events: none;
  background: repeating-linear-gradient(0deg, transparent 0 2px, rgba(0, 0, 0, 0.08) 2px 4px); }
.chamfer { clip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px); }
.chamfer-sm { clip-path: polygon(7px 0, 100% 0, 100% calc(100% - 7px), calc(100% - 7px) 100%, 0 100%, 0 7px); }
.btn-blue { transition: transform 0.2s cubic-bezier(0.25, 1, 0.5, 1), filter 0.2s cubic-bezier(0.25, 1, 0.5, 1); }
.btn-blue:hover { transform: translate(-2px, -2px); filter: drop-shadow(4px 4px 0 #e0dcd1); }
.btn-blue:disabled { transform: none; filter: none; }
@keyframes thinking-dot { 0%, 80%, 100% { opacity: 0.25; } 40% { opacity: 1; } }
.dot1 { animation: thinking-dot 1.1s ease-in-out infinite; }
.dot2 { animation: thinking-dot 1.1s ease-in-out 0.2s infinite; }
.dot3 { animation: thinking-dot 1.1s ease-in-out 0.4s infinite; }
@keyframes caret-blink { 50% { opacity: 0; } }
.caret { display: inline-block; width: 8px; height: 1.05em; margin-left: 2px; vertical-align: -2px; background: #2981e0; animation: caret-blink 1s steps(1) infinite; }
.scroll-thin { scrollbar-width: thin; scrollbar-color: rgba(224, 220, 209, 0.18) transparent; }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
*/

import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUp, Menu, PanelLeftClose, PanelLeftOpen, Plus, RotateCcw, Square, TriangleAlert, X } from "lucide-react";

type Lang = "en" | "zh";
type Tone = "signal" | "amber" | "mint" | "blue";
type Group = "Today" | "Yesterday" | "Previous 7 days";
type Card = { id: string; severity: "Critical"; title: string; path: string; evidence: string; status: "Open" | "Fixed · verified" };
type Message = { id: string; role: "user" | "assistant"; text: string; time: string; card?: Card; state?: "streaming" | "done" | "stopped" | "error"; shown?: number };
type Conversation = { id: string; title: string; tone: Tone; group: Group; time: string; messages: Message[] };
type Phase = "idle" | "thinking" | "streaming";
type Reply = { key: string; label: string; text: string; card?: Card; failsFirst?: boolean; delay: number };

const ZH: Record<string, string> = {
  "Lanternloop": "Lanternloop",
  "New check": "新建检查",
  "Today": "今天",
  "Yesterday": "昨天",
  "Previous 7 days": "过去 7 天",
  "Mara Reyes": "Mara Reyes",
  "AppSec · search-api": "应用安全 · search-api",
  "Collapse sidebar": "收起侧栏",
  "Expand sidebar": "展开侧栏",
  "Open history": "打开历史记录",
  "Close history": "关闭历史记录",
  "Runtime connected": "运行时已连接",
  "You": "你",
  "Finding": "问题",
  "Location": "位置",
  "Evidence": "证据",
  "Status": "状态",
  "Critical": "严重",
  "Open": "未修复",
  "Fixed · verified": "已修复 · 已验证",
  "Stopped": "已停止",
  "What should we check?": "今天查点什么？",
  "Ask about findings, fixes and retests in search-api. Answers cite the run that produced them.": "可以问 search-api 里的漏洞、修复和复测。每个回答都会注明出自哪一次运行。",
  "Summary": "总结",
  "Explain": "解释",
  "Verify": "验证",
  "Retest": "复测",
  "What did today's runs find?": "今天的运行发现了什么？",
  "Why is LL-2041 exploitable?": "LL-2041 为什么能被利用？",
  "Which fixes are still unverified?": "哪些修复还没验证？",
  "Retest the search endpoint now": "现在复测搜索接口",
  "Ask about a finding, a route or a fix…": "问一个漏洞、接口或修复……",
  "Scope: search-api": "范围：search-api",
  "Runtime evidence on": "运行时证据已开启",
  "Send": "发送",
  "Stop": "停止",
  "Retry": "重试",
  "Answers come from test runs on your local workspace. Check them before you merge.": "回答来自本地工作区的测试运行，合并前请再核对一遍。",
  "Retest runner didn't respond": "复测执行器没有响应",
  "Lanternloop couldn't reach the local runner after 3 attempts. Nothing in search-api was changed.": "Lanternloop 连试 3 次都没连上本地执行器，search-api 没有任何改动。",
  "Starting the retest runner…": "正在启动复测执行器……",
  "Tracing request paths…": "正在追踪请求路径……",
  "Checking patch status…": "正在核对补丁状态……",
  "Reading today's runs…": "正在读取今天的运行记录……",
  "Searching runtime evidence…": "正在检索运行时证据……",
  "Injection in /search": "/search 注入漏洞",
  "Token leak in build logs": "构建日志泄露令牌",
  "Retest after patch 4f1c": "补丁 4f1c 复测",
  "Rate limit on /login": "/login 限流问题",
  "Dependency audit, week 48": "第 48 周依赖审计",
  "SSRF probe on /preview": "/preview SSRF 探测",
  "Dec 1": "12月1日",
  "Nov 30": "11月30日",
  "SQL injection in GET /search": "GET /search 存在 SQL 注入",
  "2,318 rows returned in run #0904": "运行 #0904 返回了 2,318 行",
  "0 rows across 46 payloads in run #0929": "运行 #0929 中 46 个载荷均返回 0 行",
  "Lanternloop flagged routes/search.ts. Is it real or another scanner false alarm?": "Lanternloop 标出了 routes/search.ts。这是真问题，还是扫描器又误报了？",
  "It's real. During the 09:04 run a tagged test input reached the database:\n\n- Entry: `GET /search?name=`\n- Sink: `db.query` in routes/search.ts, line 14\n- The payload `' OR '1'='1` returned 2,318 rows instead of 0\n\nThe query is built with a template literal, so the input becomes part of the SQL.": "是真问题。09:04 那次运行里，一个带标记的测试输入一路到达了数据库：\n\n- 入口：`GET /search?name=`\n- 落点：routes/search.ts 第 14 行的 `db.query`\n- 载荷 `' OR '1'='1` 返回了 2,318 行，本应是 0 行\n\n查询语句用模板字符串拼出来，输入就直接成了 SQL 的一部分。",
  "Who else calls that query builder?": "还有谁调用了这个查询拼接？",
  "Two other routes use the same pattern, but only one is exposed:\n\n- `GET /admin/users` builds the same string. It sits behind the admin session check, and the run could not reach it without a token.\n- `POST /export` already uses a parameterized query. No finding.\n\nFix /search first and put /admin/users in the same patch.": "另有两个接口用了同样的写法，但只有一个暴露在外：\n\n- `GET /admin/users` 拼的是同一段字符串。它在管理员会话校验后面，这次运行没有令牌，进不去。\n- `POST /export` 已经用了参数化查询，没有问题。\n\n先修 /search，/admin/users 放进同一个补丁一起改。",
  "Draft the fix for the agent.": "帮我给 Agent 写一份修复说明。",
  "Send this to the coding agent:\n\n- Replace the template literal with `db.query('SELECT * FROM users WHERE name = $1', [name])`\n- Make the same change in routes/admin/users.ts, line 31\n- Keep the response shape so the existing tests still pass\n\nWhen the agent finishes, I'll retest both routes with the same payload.": "把这段发给编程 Agent：\n\n- 把模板字符串换成 `db.query('SELECT * FROM users WHERE name = $1', [name])`\n- routes/admin/users.ts 第 31 行做同样的修改\n- 返回结构保持不变，现有测试才能继续通过\n\nAgent 改完后，我会用同一个载荷复测这两个接口。",
  "The agent pushed patch 4f1c. Did it hold?": "Agent 推了补丁 4f1c，修好了吗？",
  "Patch 4f1c holds. The 09:29 retest replayed 46 payloads against both routes:\n\n- `/search` returned 0 rows for every injection payload\n- `/admin/users` returned 0 rows and the session check still applies\n- All 212 existing tests pass\n\nLL-2041 is now marked fixed and verified.": "补丁 4f1c 有效。09:29 的复测对两个接口重放了 46 个载荷：\n\n- `/search` 对每个注入载荷都返回 0 行\n- `/admin/users` 返回 0 行，会话校验依然生效\n- 现有 212 个测试全部通过\n\nLL-2041 已标记为已修复、已验证。",
  "Is the token in the CI log still valid?": "CI 日志里那个令牌还有效吗？",
  "Yes. The deploy token printed in build #7731 was still accepted at 08:36.\n\n- Rotate it in the CI secret store\n- Add `set +x` before the deploy step so the shell stops echoing commands\n\nI'll recheck the log after the next build.": "有效。构建 #7731 打印出来的部署令牌，08:36 时仍能通过验证。\n\n- 在 CI 密钥库里轮换这个令牌\n- 在部署步骤前加上 `set +x`，让 shell 不再回显命令\n\n下次构建后我会再查一遍日志。",
  "Retest everything the agent touched yesterday.": "把 Agent 昨天改过的地方都复测一遍。",
  "Done. 3 routes, 118 payloads, 0 findings. The run took 2 min 41 s on the same seed data as Monday.": "测完了。3 个接口、118 个载荷，没有发现问题。这次运行用了 2 分 41 秒，种子数据和周一相同。",
  "Can someone brute-force /login?": "/login 能被暴力破解吗？",
  "Partly. The limiter counts per IP address, so 40 rotating addresses got through 4,000 attempts in 10 minutes.\n\n- Count failures per account as well\n- Lock the account for 15 minutes after 10 failures": "部分可以。限流只按 IP 计数，40 个轮换地址在 10 分钟内试了 4,000 次。\n\n- 同时按账号统计失败次数\n- 失败 10 次后锁定账号 15 分钟",
  "Anything urgent in the dependency audit?": "依赖审计里有紧急的吗？",
  "No. 2 advisories match installed versions, and neither vulnerable path is reachable from a route. Both are queued for the next upgrade.": "没有。有 2 条安全公告对应已安装的版本，但两条漏洞路径都无法从接口触达，已排进下次升级。",
  "Can /preview fetch internal addresses?": "/preview 能请求内网地址吗？",
  "Yes. A test request to `http://169.254.169.254/` returned instance metadata in run #1130. Resolve the hostname first and refuse private and link-local ranges before fetching.": "能。运行 #1130 里，一个发往 `http://169.254.169.254/` 的测试请求拿到了实例元数据。请求前先解析主机名，拒绝私有地址和链路本地地址段。",
  "Retest finished in 1 min 52 s:\n\n- `LL-2044` holds. Logged-out tokens now get a 401.\n- `LL-2046` fails. /reset still accepts 30 requests a minute.\n\nI've sent LL-2046 back to the agent with the failing request attached.": "复测完成，用时 1 分 52 秒：\n\n- `LL-2044` 有效，退出登录后的令牌现在返回 401。\n- `LL-2046` 无效，/reset 仍然每分钟接受 30 次请求。\n\n我已把 LL-2046 连同失败的请求退回给 Agent。",
  "LL-2041 is exploitable because the input reaches the database unchanged:\n\n- `name` comes straight from the query string\n- It is pasted into the SQL with a template literal\n- The 09:04 run sent `' OR '1'='1` and got 2,318 rows back\n\nA parameterized query closes it. Patch 4f1c already does this.": "LL-2041 能被利用，是因为输入原封不动地到达了数据库：\n\n- `name` 直接取自查询字符串\n- 它被模板字符串拼进了 SQL\n- 09:04 的运行发送了 `' OR '1'='1`，拿回 2,318 行\n\n改成参数化查询就能堵住，补丁 4f1c 已经这样改了。",
  "Two fixes are waiting for a retest:\n\n- `LL-2044` patch 9b2e, merged at 10:12, not replayed yet\n- `LL-2046` patch 1d07, still on the agent branch\n\nAsk me to retest and I'll replay both with the original payloads.": "有两个修复还在等复测：\n\n- `LL-2044` 的补丁 9b2e，10:12 已合并，还没重放\n- `LL-2046` 的补丁 1d07，还在 Agent 的分支上\n\n让我复测，我就用原来的载荷把两个都重放一遍。",
  "Today's runs covered 3 services and 41 routes. Two findings are open:\n\n- `LL-2044` High: a session token still works after logout on /session\n- `LL-2046` Medium: no rate limit on /reset\n\nLL-2041 was fixed and verified at 09:29. Nothing else reached a sink.": "今天的运行覆盖了 3 个服务、41 个接口，还有两个问题没修：\n\n- `LL-2044` 高危：/session 退出登录后会话令牌仍然可用\n- `LL-2046` 中危：/reset 没有限流\n\nLL-2041 已于 09:29 修复并验证。没有其他输入到达落点。",
  "I couldn't match that to a finding, so here's where search-api stands:\n\n- 1 critical finding, fixed and verified\n- 2 open findings waiting on the agent\n\nAsk about a finding ID, a route or a retest.": "这个问题对不上具体的漏洞，先说说 search-api 的现状：\n\n- 1 个严重问题，已修复并验证\n- 2 个未修复的问题，在等 Agent 处理\n\n可以问某个漏洞编号、某个接口，或者让我复测。",
  "Today's runs don't cover that. Lanternloop answers from runtime evidence only, so ask about a route, a finding such as `LL-2041`, or a fix you want retested.": "今天的运行没有覆盖这个。Lanternloop 只根据运行时证据回答，可以问某个接口、某个漏洞（比如 `LL-2041`），或者想复测的修复。",
};

const GROUPS: Group[] = ["Today", "Yesterday", "Previous 7 days"];
const TONE_BG: Record<Tone, string> = { signal: "bg-signal", amber: "bg-amber", mint: "bg-mint", blue: "bg-blue" };
const THINK_MS = 900;
const RETEST_THINK_MS = 1400;
const CHAR_MS = 14;
const STICK_PX = 120;

const CARD_OPEN: Card = { id: "LL-2041", severity: "Critical", title: "SQL injection in GET /search", path: "routes/search.ts:14", evidence: "2,318 rows returned in run #0904", status: "Open" };
const CARD_FIXED: Card = { id: "LL-2041", severity: "Critical", title: "SQL injection in GET /search", path: "routes/search.ts:14", evidence: "0 rows across 46 payloads in run #0929", status: "Fixed · verified" };

const u = (id: string, time: string, text: string): Message => ({ id, role: "user", text, time });
const a = (id: string, time: string, text: string, card?: Card): Message => ({ id, role: "assistant", text, time, card, state: "done" });

const HISTORY: Conversation[] = [
  {
    id: "c1", title: "Injection in /search", tone: "signal", group: "Today", time: "09:31", messages: [
      u("c1-1", "09:12", "Lanternloop flagged routes/search.ts. Is it real or another scanner false alarm?"),
      a("c1-2", "09:12", "It's real. During the 09:04 run a tagged test input reached the database:\n\n- Entry: `GET /search?name=`\n- Sink: `db.query` in routes/search.ts, line 14\n- The payload `' OR '1'='1` returned 2,318 rows instead of 0\n\nThe query is built with a template literal, so the input becomes part of the SQL.", CARD_OPEN),
      u("c1-3", "09:14", "Who else calls that query builder?"),
      a("c1-4", "09:14", "Two other routes use the same pattern, but only one is exposed:\n\n- `GET /admin/users` builds the same string. It sits behind the admin session check, and the run could not reach it without a token.\n- `POST /export` already uses a parameterized query. No finding.\n\nFix /search first and put /admin/users in the same patch."),
      u("c1-5", "09:20", "Draft the fix for the agent."),
      a("c1-6", "09:20", "Send this to the coding agent:\n\n- Replace the template literal with `db.query('SELECT * FROM users WHERE name = $1', [name])`\n- Make the same change in routes/admin/users.ts, line 31\n- Keep the response shape so the existing tests still pass\n\nWhen the agent finishes, I'll retest both routes with the same payload."),
      u("c1-7", "09:31", "The agent pushed patch 4f1c. Did it hold?"),
      a("c1-8", "09:31", "Patch 4f1c holds. The 09:29 retest replayed 46 payloads against both routes:\n\n- `/search` returned 0 rows for every injection payload\n- `/admin/users` returned 0 rows and the session check still applies\n- All 212 existing tests pass\n\nLL-2041 is now marked fixed and verified.", CARD_FIXED),
    ],
  },
  {
    id: "c2", title: "Token leak in build logs", tone: "amber", group: "Today", time: "08:40", messages: [
      u("c2-1", "08:38", "Is the token in the CI log still valid?"),
      a("c2-2", "08:40", "Yes. The deploy token printed in build #7731 was still accepted at 08:36.\n\n- Rotate it in the CI secret store\n- Add `set +x` before the deploy step so the shell stops echoing commands\n\nI'll recheck the log after the next build."),
    ],
  },
  {
    id: "c3", title: "Retest after patch 4f1c", tone: "mint", group: "Yesterday", time: "17:05", messages: [
      u("c3-1", "17:02", "Retest everything the agent touched yesterday."),
      a("c3-2", "17:05", "Done. 3 routes, 118 payloads, 0 findings. The run took 2 min 41 s on the same seed data as Monday."),
    ],
  },
  {
    id: "c4", title: "Rate limit on /login", tone: "amber", group: "Yesterday", time: "11:22", messages: [
      u("c4-1", "11:20", "Can someone brute-force /login?"),
      a("c4-2", "11:22", "Partly. The limiter counts per IP address, so 40 rotating addresses got through 4,000 attempts in 10 minutes.\n\n- Count failures per account as well\n- Lock the account for 15 minutes after 10 failures"),
    ],
  },
  {
    id: "c5", title: "Dependency audit, week 48", tone: "mint", group: "Previous 7 days", time: "Dec 1", messages: [
      u("c5-1", "10:05", "Anything urgent in the dependency audit?"),
      a("c5-2", "10:06", "No. 2 advisories match installed versions, and neither vulnerable path is reachable from a route. Both are queued for the next upgrade."),
    ],
  },
  {
    id: "c6", title: "SSRF probe on /preview", tone: "signal", group: "Previous 7 days", time: "Nov 30", messages: [
      u("c6-1", "15:40", "Can /preview fetch internal addresses?"),
      a("c6-2", "15:41", "Yes. A test request to `http://169.254.169.254/` returned instance metadata in run #1130. Resolve the hostname first and refuse private and link-local ranges before fetching."),
    ],
  },
];

const RULES: { keywords: string[]; reply: Reply }[] = [
  {
    keywords: ["retest", "rerun", "run again", "复测", "重测", "重新测试"],
    reply: { key: "retest", label: "Starting the retest runner…", delay: RETEST_THINK_MS, failsFirst: true, text: "Retest finished in 1 min 52 s:\n\n- `LL-2044` holds. Logged-out tokens now get a 401.\n- `LL-2046` fails. /reset still accepts 30 requests a minute.\n\nI've sent LL-2046 back to the agent with the failing request attached." },
  },
  {
    keywords: ["2041", "exploit", "why", "sql", "injection", "为什么", "注入", "利用"],
    reply: { key: "explain", label: "Tracing request paths…", delay: THINK_MS, card: CARD_FIXED, text: "LL-2041 is exploitable because the input reaches the database unchanged:\n\n- `name` comes straight from the query string\n- It is pasted into the SQL with a template literal\n- The 09:04 run sent `' OR '1'='1` and got 2,318 rows back\n\nA parameterized query closes it. Patch 4f1c already does this." },
  },
  {
    keywords: ["unverified", "verify", "fix", "patch", "验证", "修复", "补丁"],
    reply: { key: "verify", label: "Checking patch status…", delay: THINK_MS, text: "Two fixes are waiting for a retest:\n\n- `LL-2044` patch 9b2e, merged at 10:12, not replayed yet\n- `LL-2046` patch 1d07, still on the agent branch\n\nAsk me to retest and I'll replay both with the original payloads." },
  },
  {
    keywords: ["today", "summary", "find", "found", "今天", "总结", "发现"],
    reply: { key: "summary", label: "Reading today's runs…", delay: THINK_MS, text: "Today's runs covered 3 services and 41 routes. Two findings are open:\n\n- `LL-2044` High: a session token still works after logout on /session\n- `LL-2046` Medium: no rate limit on /reset\n\nLL-2041 was fixed and verified at 09:29. Nothing else reached a sink." },
  },
];

const FALLBACKS: Reply[] = [
  { key: "fallback-1", label: "Searching runtime evidence…", delay: THINK_MS, text: "I couldn't match that to a finding, so here's where search-api stands:\n\n- 1 critical finding, fixed and verified\n- 2 open findings waiting on the agent\n\nAsk about a finding ID, a route or a retest." },
  { key: "fallback-2", label: "Searching runtime evidence…", delay: THINK_MS, text: "Today's runs don't cover that. Lanternloop answers from runtime evidence only, so ask about a route, a finding such as `LL-2041`, or a fix you want retested." },
];

const SUGGESTIONS = [
  { label: "Summary", question: "What did today's runs find?" },
  { label: "Explain", question: "Why is LL-2041 exploitable?" },
  { label: "Verify", question: "Which fixes are still unverified?" },
  { label: "Retest", question: "Retest the search endpoint now" },
];

const LangContext = createContext<{ lang: Lang; t: (s: string) => string }>({ lang: "en", t: (s) => s });
const useT = () => useContext(LangContext).t;

const now = () => {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
};

let idSeq = 0;
const nextId = (prefix: string) => `${prefix}-${++idSeq}`;

function Logo({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="3" className={className} aria-hidden="true">
      <path d="M4 28V4h24" /><path d="M11 28V11h17" /><path d="M18 28V18h10" />
    </svg>
  );
}

function LanguageSwitch({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  return (
    <div role="group" aria-label="Language" className="flex items-center border border-line">
      {(["en", "zh"] as const).map((l) => (
        <button key={l} type="button" data-lang={l} aria-pressed={lang === l} onClick={() => setLang(l)}
          className="h-7 px-2.5 font-mono text-[11px] font-bold tracking-[0.05em] text-paper/60 transition-colors duration-150 aria-pressed:bg-paper aria-pressed:text-ink">
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

function Inline({ text }: { text: string }) {
  const parts = text.split("`");
  return (
    <>
      {parts.map((p, i) => i % 2 === 1
        ? <code key={i} className="bg-blue/10 px-1 py-px font-mono text-[13px] text-blue">{p}</code>
        : <span key={i}>{p}</span>)}
    </>
  );
}

function ReplyText({ text, caret }: { text: string; caret: boolean }) {
  const blocks = text.split("\n\n");
  return (
    <div className="text-[15px] leading-[1.7] text-paper/85">
      {blocks.map((block, bi) => {
        const last = bi === blocks.length - 1;
        const lines = block.split("\n");
        const cls = bi === 0 ? "mt-1.5" : "mt-3";
        if (lines.every((l) => l.startsWith("- "))) {
          return (
            <ul key={bi} className={`${cls} flex flex-col gap-1.5`}>
              {lines.map((l, li) => (
                <li key={li} className="flex gap-3">
                  <span className="mt-[10px] size-1 shrink-0 bg-blue" />
                  <span><Inline text={l.slice(2)} />{caret && last && li === lines.length - 1 && <span className="caret" />}</span>
                </li>
              ))}
            </ul>
          );
        }
        return <p key={bi} className={cls}><Inline text={block} />{caret && last && <span className="caret" />}</p>;
      })}
    </div>
  );
}

function FindingCard({ card }: { card: Card }) {
  const t = useT();
  const rows: [string, ReactNode][] = [
    ["Finding", t(card.title)],
    ["Location", <span className="font-mono text-[12px]">{card.path}</span>],
    ["Evidence", t(card.evidence)],
    ["Status", <span className={`font-mono text-[11px] uppercase tracking-[0.1em] ${card.status === "Open" ? "text-signal" : "text-mint"}`}>{t(card.status)}</span>],
  ];
  return (
    <div className="mt-4 border border-line bg-panel">
      <div className="flex h-9 items-center justify-between border-b border-linedim px-4 font-mono text-[10px] uppercase tracking-[0.15em]">
        <span className="flex items-center gap-2 text-signal"><span className="size-1.5 rounded-full bg-signal" />{t(card.severity)}</span>
        <span className="text-paper/40">{card.id}</span>
      </div>
      <div className="grid grid-cols-[96px_1fr] gap-x-4 gap-y-2 px-4 py-3 text-[13px] max-md:grid-cols-[80px_1fr]">
        {rows.map(([label, value]) => (
          <div key={label} className="contents">
            <span className="pt-0.5 font-mono text-[10px] uppercase tracking-[0.15em] text-paper/40">{t(label)}</span>
            <span className="text-paper/85">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function AssistantRow({ children, error }: { children: ReactNode; error?: boolean }) {
  return (
    <div className="flex gap-4 max-md:gap-3">
      <div className={`flex size-8 shrink-0 items-center justify-center border bg-panel ${error ? "border-signal/60 text-signal" : "border-line"}`}>
        {error ? <TriangleAlert size={14} /> : <Logo className="size-4 text-blue" />}
      </div>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}

function MessageView({ m, animate, onRetry }: { m: Message; animate: boolean; onRetry: () => void }) {
  const t = useT();
  const reduce = useReducedMotion();
  const motionProps = animate && !reduce
    ? { initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.24, ease: "easeOut" as const } }
    : {};

  if (m.role === "user") {
    return (
      <motion.div {...motionProps} className="ml-auto max-w-[78%] border border-line bg-panelalt px-4 py-3 max-md:max-w-[88%]">
        <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-paper/40">{t("You")} · {m.time}</div>
        <div className="mt-1.5 whitespace-pre-wrap text-[15px] leading-[1.6] text-paper/90">{t(m.text)}</div>
      </motion.div>
    );
  }

  if (m.state === "error") {
    return (
      <motion.div {...motionProps}>
        <AssistantRow error>
          <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-paper/40">Lanternloop · {m.time}</div>
          <div className="mt-1.5 border border-signal/50 bg-signal/[0.06] px-4 py-3">
            <div className="text-[14px] font-medium text-paper">{t("Retest runner didn't respond")}</div>
            <div className="mt-1 text-[13.5px] leading-[1.6] text-paper/70">{t("Lanternloop couldn't reach the local runner after 3 attempts. Nothing in search-api was changed.")}</div>
            <button type="button" onClick={onRetry}
              className="chamfer-sm mt-3 inline-flex h-8 items-center gap-2 bg-paper px-3 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-ink transition-colors duration-150 hover:bg-blue">
              <RotateCcw size={12} />{t("Retry")}
            </button>
          </div>
        </AssistantRow>
      </motion.div>
    );
  }

  const full = t(m.text);
  const streaming = m.state === "streaming";
  const text = streaming ? full.slice(0, m.shown ?? 0) : full;
  return (
    <motion.div {...motionProps}>
      <AssistantRow>
        <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-paper/40">Lanternloop · {m.time}</div>
        <ReplyText text={text} caret={streaming} />
        {m.state === "stopped" && <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.15em] text-paper/35">{t("Stopped")}</div>}
        {m.state === "done" && m.card && <FindingCard card={m.card} />}
      </AssistantRow>
    </motion.div>
  );
}

function Thinking({ label }: { label: string }) {
  const t = useT();
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.24, ease: "easeOut" }}>
      <AssistantRow>
        <div className="flex items-center gap-3 pt-1.5">
          <span className="flex gap-1">
            <span className="dot1 size-1.5 rounded-full bg-paper" />
            <span className="dot2 size-1.5 rounded-full bg-paper" />
            <span className="dot3 size-1.5 rounded-full bg-paper" />
          </span>
          <span className="text-[13px] text-paper/60">{t(label)}</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-paper/35">search-api</span>
        </div>
      </AssistantRow>
    </motion.div>
  );
}

function EmptyState({ onPick }: { onPick: (q: string) => void }) {
  const t = useT();
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, ease: "easeOut" }}
      className="flex flex-col items-center text-center">
      <Logo className="size-12 text-blue" />
      <h1 className="display mt-6 font-display text-[44px] font-bold leading-none tracking-[-0.03em] text-paper max-md:text-[32px]">{t("What should we check?")}</h1>
      <p className="mt-4 max-w-[440px] text-[15px] leading-[1.6] text-paper/60">{t("Ask about findings, fixes and retests in search-api. Answers cite the run that produced them.")}</p>
      <div className="mt-10 grid w-full max-w-[640px] grid-cols-2 gap-3 max-md:mt-8 max-md:grid-cols-1">
        {SUGGESTIONS.map((s) => (
          <button key={s.label} type="button" onClick={() => onPick(s.question)}
            className="border border-line bg-panel px-4 py-3 text-left transition-colors duration-150 hover:border-blue hover:bg-blue/[0.06]">
            <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-blue">{t(s.label)}</div>
            <div className="mt-1 text-[14px] text-paper/85">{t(s.question)}</div>
          </button>
        ))}
      </div>
    </motion.div>
  );
}

type SidebarProps = {
  convs: Conversation[]; activeId: string; busy: boolean; mode: "expanded" | "drawer";
  onSelect: (id: string) => void; onNew: () => void; onToggle: () => void;
};

function SidebarContent({ convs, activeId, busy, mode, onSelect, onNew, onToggle }: SidebarProps) {
  const t = useT();
  return (
    <>
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-linedim px-4">
        <span className="flex items-center gap-2">
          <Logo className="size-6 text-paper" />
          <span className="font-display text-[18px] font-bold tracking-[-0.04em]">Lanternloop</span>
        </span>
        <button type="button" onClick={onToggle} aria-label={t(mode === "drawer" ? "Close history" : "Collapse sidebar")}
          className="flex size-8 items-center justify-center border border-line text-paper/60 transition-colors duration-150 hover:border-paper/40 hover:text-paper">
          {mode === "drawer" ? <X size={16} /> : <PanelLeftClose size={16} />}
        </button>
      </div>
      <div className="px-4 pt-4">
        <button type="button" onClick={onNew} disabled={busy}
          className="chamfer btn-blue flex h-10 w-full items-center justify-between bg-blue px-4 font-mono text-xs font-bold uppercase tracking-[0.08em] text-ink disabled:opacity-50">
          {t("New check")}<Plus size={16} />
        </button>
      </div>
      <nav className="scroll-thin mt-2 min-h-0 flex-1 overflow-y-auto px-2 pb-4">
        {GROUPS.map((g) => {
          const items = convs.filter((c) => c.group === g);
          if (!items.length) return null;
          return (
            <div key={g}>
              <div className="px-3 pb-2 pt-5 font-mono text-[10px] uppercase tracking-[0.15em] text-paper/35">{t(g)}</div>
              {items.map((c) => {
                const active = c.id === activeId;
                return (
                  <button key={c.id} type="button" disabled={busy} onClick={() => onSelect(c.id)}
                    className={`flex w-full items-center gap-3 border-l-2 px-3 py-2 text-left transition-colors duration-150 disabled:opacity-50 ${active ? "border-blue bg-paper/[0.06] text-paper" : "border-transparent text-paper/65 hover:bg-paper/[0.04] hover:text-paper"}`}>
                    <span className={`size-1.5 shrink-0 rounded-full ${TONE_BG[c.tone]}`} />
                    <span className="min-w-0 flex-1 truncate text-[13.5px]">{t(c.title)}</span>
                    <span className="shrink-0 font-mono text-[10px] text-paper/35">{t(c.time)}</span>
                  </button>
                );
              })}
            </div>
          );
        })}
      </nav>
      <div className="flex h-16 shrink-0 items-center gap-3 border-t border-linedim px-4">
        <span className="flex size-8 items-center justify-center border border-line bg-panelalt font-mono text-[11px] text-paper/80">MR</span>
        <span className="flex flex-col">
          <span className="text-[13px] font-medium">Mara Reyes</span>
          <span className="font-mono text-[10px] text-paper/40">{t("AppSec · search-api")}</span>
        </span>
      </div>
    </>
  );
}

export default function App() {
  const reduce = useReducedMotion();
  const [lang, setLangState] = useState<Lang>(() => {
    try { return localStorage.getItem("lang") === "zh" ? "zh" : "en"; } catch { return "en"; }
  });
  const t = useCallback((s: string) => (lang === "zh" && ZH[s] != null ? ZH[s] : s), [lang]);
  const tRef = useRef(t);
  tRef.current = t;

  const [convs, setConvs] = useState<Conversation[]>(HISTORY);
  const [activeId, setActiveId] = useState("c1");
  const [phase, setPhase] = useState<Phase>("idle");
  const [thinkingLabel, setThinkingLabel] = useState("");
  const [collapsed, setCollapsed] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [input, setInput] = useState("");
  const [freshIds, setFreshIds] = useState<Set<string>>(() => new Set());

  const threadRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const stickRef = useRef(true);
  const lastTopRef = useRef(0);
  const timerRef = useRef<number | undefined>(undefined);
  const streamRef = useRef<{ convId: string; msgId: string } | null>(null);
  const fallbackRef = useRef(0);
  const newCountRef = useRef(0);

  const active = convs.find((c) => c.id === activeId) ?? convs[0];
  const busy = phase !== "idle";

  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("lang", l); } catch { /* storage blocked */ }
  };
  useEffect(() => { document.documentElement.lang = lang === "zh" ? "zh-CN" : "en"; }, [lang]);
  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const updateMessage = (convId: string, msgId: string, patch: (m: Message) => Message) =>
    setConvs((cs) => cs.map((c) => c.id !== convId ? c : { ...c, messages: c.messages.map((m) => m.id === msgId ? patch(m) : m) }));

  const appendMessage = (convId: string, m: Message) => {
    setFreshIds((s) => new Set(s).add(m.id));
    setConvs((cs) => cs.map((c) => c.id === convId ? { ...c, messages: [...c.messages, m] } : c));
  };

  const finishStream = (state: "done" | "stopped") => {
    window.clearInterval(timerRef.current);
    const s = streamRef.current;
    if (s) updateMessage(s.convId, s.msgId, (m) => ({ ...m, state }));
    streamRef.current = null;
    setPhase("idle");
  };

  const stream = (convId: string, reply: Reply) => {
    const msg: Message = { id: nextId("a"), role: "assistant", text: reply.text, time: now(), card: reply.card, state: "streaming", shown: 0 };
    if (reduce) {
      appendMessage(convId, { ...msg, state: "done" });
      setPhase("idle");
      return;
    }
    appendMessage(convId, msg);
    streamRef.current = { convId, msgId: msg.id };
    setPhase("streaming");
    let shown = 0;
    timerRef.current = window.setInterval(() => {
      shown += 1;
      const total = tRef.current(reply.text).length;
      updateMessage(convId, msg.id, (m) => ({ ...m, shown }));
      if (shown >= total) finishStream("done");
    }, CHAR_MS);
  };

  const run = (convId: string, reply: Reply, allowFail: boolean) => {
    setThinkingLabel(reply.label);
    setPhase("thinking");
    timerRef.current = window.setTimeout(() => {
      if (reply.failsFirst && allowFail) {
        appendMessage(convId, { id: nextId("e"), role: "assistant", text: "", time: now(), state: "error" });
        setPhase("idle");
        return;
      }
      stream(convId, reply);
    }, reply.delay);
  };

  const pickReply = (text: string): Reply => {
    const lower = text.toLowerCase();
    const rule = RULES.find((r) => r.keywords.some((k) => lower.includes(k)));
    if (rule) return rule.reply;
    const reply = FALLBACKS[fallbackRef.current % FALLBACKS.length];
    fallbackRef.current += 1;
    return reply;
  };

  const send = (raw: string) => {
    const text = raw.trim();
    if (!text || busy) return;
    const convId = active.id;
    if (active.messages.length === 0) {
      const title = text.length > 40 ? `${text.slice(0, 40)}…` : text;
      setConvs((cs) => cs.map((c) => c.id === convId ? { ...c, title } : c));
    }
    stickRef.current = true;
    appendMessage(convId, { id: nextId("u"), role: "user", text, time: now() });
    setInput("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";
    run(convId, pickReply(text), true);
  };

  const retry = (errorId: string) => {
    if (busy) return;
    const convId = active.id;
    setConvs((cs) => cs.map((c) => c.id === convId ? { ...c, messages: c.messages.filter((m) => m.id !== errorId) } : c));
    run(convId, RULES[0].reply, false);
  };

  const newCheck = () => {
    if (busy) return;
    setDrawer(false);
    if (active.messages.length === 0) {
      textareaRef.current?.focus();
      return;
    }
    newCountRef.current += 1;
    const conv: Conversation = { id: `new-${newCountRef.current}`, title: "New check", tone: "blue", group: "Today", time: now(), messages: [] };
    setConvs((cs) => [conv, ...cs]);
    setActiveId(conv.id);
    setFreshIds(new Set());
    window.setTimeout(() => textareaRef.current?.focus(), 0);
  };

  const select = (id: string) => {
    if (busy) return;
    setActiveId(id);
    setFreshIds(new Set());
    setDrawer(false);
    stickRef.current = true;
  };

  const onScroll = () => {
    const el = threadRef.current;
    if (!el) return;
    if (el.scrollHeight - el.scrollTop - el.clientHeight < STICK_PX) stickRef.current = true;
    else if (el.scrollTop < lastTopRef.current) stickRef.current = false;
    lastTopRef.current = el.scrollTop;
  };

  useLayoutEffect(() => {
    const el = threadRef.current;
    if (el && stickRef.current) el.scrollTop = el.scrollHeight;
  }, [convs, phase, activeId, lang]);

  useEffect(() => {
    const el = threadRef.current;
    const column = el?.firstElementChild;
    if (!el || !column) return;
    const ro = new ResizeObserver(() => { if (stickRef.current) el.scrollTop = el.scrollHeight; });
    ro.observe(column);
    return () => ro.disconnect();
  }, []);

  const onInput = (value: string) => {
    setInput(value);
    const el = textareaRef.current;
    if (el) {
      el.style.height = "auto";
      el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
    }
  };

  const empty = active.messages.length === 0;
  const sidebarProps = { convs, activeId: active.id, busy, onSelect: select, onNew: newCheck };

  return (
    <LangContext.Provider value={{ lang, t }}>
      <div className="flex h-dvh overflow-hidden bg-ink font-sans text-paper">
        <motion.aside
          initial={reduce ? false : { opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0, width: collapsed ? 64 : 272 }}
          transition={{ duration: reduce ? 0 : 0.24, ease: [0.25, 1, 0.5, 1], opacity: { duration: 0.3, ease: "easeOut" }, x: { duration: 0.3, ease: "easeOut" } }}
          className="relative z-20 hidden h-full shrink-0 flex-col overflow-hidden border-r border-linedim bg-side md:flex">
          {collapsed ? (
            <div className="flex h-full flex-col items-center">
              <div className="flex h-14 items-center">
                <button type="button" onClick={() => setCollapsed(false)} aria-label={t("Expand sidebar")}
                  className="flex size-8 items-center justify-center border border-line text-paper/60 transition-colors duration-150 hover:border-paper/40 hover:text-paper">
                  <PanelLeftOpen size={16} />
                </button>
              </div>
              <button type="button" onClick={newCheck} disabled={busy} aria-label={t("New check")}
                className="chamfer-sm btn-blue mt-4 flex size-10 items-center justify-center bg-blue text-ink disabled:opacity-50">
                <Plus size={16} />
              </button>
              <span className="mb-4 mt-auto flex size-8 items-center justify-center border border-line bg-panelalt font-mono text-[11px] text-paper/80">MR</span>
            </div>
          ) : (
            <motion.div key="expanded" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.18, delay: 0.08 }}
              className="flex h-full w-[272px] flex-col">
              <SidebarContent {...sidebarProps} mode="expanded" onToggle={() => setCollapsed(true)} />
            </motion.div>
          )}
        </motion.aside>

        <AnimatePresence>
          {drawer && (
            <>
              <motion.div key="scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
                className="fixed inset-0 z-40 bg-black/60 md:hidden" onClick={() => setDrawer(false)} />
              <motion.aside key="drawer" initial={{ x: -288 }} animate={{ x: 0 }} exit={{ x: -288 }} transition={{ duration: reduce ? 0 : 0.24, ease: [0.25, 1, 0.5, 1] }}
                className="fixed inset-y-0 left-0 z-50 flex w-[288px] flex-col border-r border-linedim bg-side md:hidden">
                <SidebarContent {...sidebarProps} mode="drawer" onToggle={() => setDrawer(false)} />
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        <section className="relative flex min-w-0 flex-1 flex-col">
          <motion.header initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, delay: 0.06, ease: "easeOut" }}
            className="flex h-14 shrink-0 items-center justify-between gap-4 border-b border-linedim px-6 max-md:px-4">
            <div className="flex min-w-0 items-center gap-3">
              <button type="button" onClick={() => setDrawer(true)} aria-label={t("Open history")}
                className="flex size-9 shrink-0 items-center justify-center border border-line text-paper/70 md:hidden">
                <Menu size={18} />
              </button>
              <span className="truncate text-[14px] font-medium text-paper max-md:text-[13px]">{t(empty ? "New check" : active.title)}</span>
              <span className="shrink-0 border border-line px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-paper/50 max-md:hidden">search-api</span>
            </div>
            <div className="flex shrink-0 items-center gap-5">
              <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-paper/40 max-md:hidden">
                <span className="size-1.5 rounded-full bg-mint" />{t("Runtime connected")}
              </span>
              <LanguageSwitch lang={lang} setLang={setLang} />
            </div>
          </motion.header>

          <motion.div initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.12, ease: "easeOut" }}
            className="flex min-h-0 flex-1 flex-col">
            <div ref={threadRef} onScroll={onScroll} className="scroll-thin min-h-0 flex-1 overflow-y-auto [overflow-anchor:none]">
              <div className={`mx-auto flex w-full max-w-[760px] flex-col gap-8 px-6 pb-10 pt-10 max-md:gap-6 max-md:px-4 max-md:pt-6 ${empty ? "min-h-full justify-center" : ""}`}>
                {empty && phase === "idle" ? (
                  <EmptyState onPick={send} />
                ) : (
                  active.messages.map((m) => (
                    <MessageView key={m.id} m={m} animate={freshIds.has(m.id)} onRetry={() => retry(m.id)} />
                  ))
                )}
                {phase === "thinking" && <Thinking label={thinkingLabel} />}
              </div>
            </div>

            <div className="shrink-0 px-6 pb-5 pt-2 max-md:px-3 max-md:pb-3">
              <div className="mx-auto w-full max-w-[760px]">
                <div className="border border-line bg-panel transition-colors duration-150 focus-within:border-blue/60">
                  <textarea ref={textareaRef} rows={1} value={input} placeholder={t("Ask about a finding, a route or a fix…")}
                    onChange={(e) => onInput(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); } }}
                    className="block max-h-[160px] w-full resize-none bg-transparent px-4 pt-3.5 text-[15px] leading-[1.6] text-paper outline-none placeholder:text-paper/35" />
                  <div className="flex items-center justify-between gap-3 px-3 pb-3 pt-2">
                    <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-paper/40">
                      <span className="border border-linedim px-2 py-1">{t("Scope: search-api")}</span>
                      <span className="border border-linedim px-2 py-1 max-md:hidden">{t("Runtime evidence on")}</span>
                    </div>
                    {phase === "streaming" ? (
                      <button type="button" onClick={() => finishStream("stopped")} aria-label={t("Stop")}
                        className="chamfer-sm flex size-9 items-center justify-center bg-paper text-ink">
                        <Square size={12} fill="currentColor" />
                      </button>
                    ) : (
                      <button type="button" onClick={() => send(input)} disabled={!input.trim() || busy} aria-label={t("Send")}
                        className="chamfer-sm btn-blue flex size-9 items-center justify-center bg-blue text-ink disabled:cursor-not-allowed disabled:bg-paper/10 disabled:text-paper/30">
                        <ArrowUp size={16} />
                      </button>
                    )}
                  </div>
                </div>
                <p className="mt-2 text-center font-mono text-[10px] tracking-[0.08em] text-paper/30 max-md:hidden">
                  {t("Answers come from test runs on your local workspace. Check them before you merge.")}
                </p>
              </div>
            </div>
          </motion.div>
        </section>
      </div>
    </LangContext.Provider>
  );
}
