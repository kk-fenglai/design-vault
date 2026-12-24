/* index.css
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;800&family=Noto+Sans+SC:wght@400;500;600;800&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-brand: #3D81E3;
}
html, body { font-family: "Inter", "Noto Sans SC", system-ui, sans-serif; -webkit-font-smoothing: antialiased; background: #0c0c0c; overflow-x: clip; }
.first-screen { min-height: 100vh; min-height: 100svh; }
.shine {
  background-image: linear-gradient(to right, #091020 0%, #0B2551 12.5%, #A4F4FD 32.5%, #00d2ff 50%, #0B2551 67.5%, #091020 87.5%, #091020 100%);
  background-size: 200% auto;
  -webkit-background-clip: text; background-clip: text;
  color: transparent; -webkit-text-fill-color: transparent;
  animation: shine 6s linear infinite;
}
@keyframes shine { 0% { background-position: -200% center; } 100% { background-position: 200% center; } }
.glass {
  background: rgba(255,255,255,0.01);
  background-blend-mode: luminosity;
  backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px);
  box-shadow: inset 0 1px 1px rgba(255,255,255,0.1);
  position: relative; overflow: hidden;
}
.glass::before {
  content: ""; position: absolute; inset: 0; border-radius: inherit; padding: 1.4px;
  background: linear-gradient(180deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.15) 20%, rgba(255,255,255,0) 40%, rgba(255,255,255,0) 60%, rgba(255,255,255,0.15) 80%, rgba(255,255,255,0.45) 100%);
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor; mask-composite: exclude;
  pointer-events: none;
}
.pr-section { position: relative; padding: 40px 20px 80px; display: flex; flex-direction: column; align-items: center; overflow-x: clip; }
.pr-mark { position: relative; width: 100%; max-width: 1100px; margin-top: 40px; text-align: center; z-index: 2; }
.pr-mark-main { display: flex; flex-direction: column; align-items: center; font-size: 9rem; font-weight: 800; line-height: 0.9; letter-spacing: -0.05em; }
.pr-mark-1 { color: #fff; }
.pr-mark-2 { padding-bottom: .2em; margin-bottom: -.2em; background: linear-gradient(to right, #091020 0%, #0B2551 25%, #A4F4FD 65%, #00d2ff 100%); -webkit-background-clip: text; background-clip: text; color: transparent; -webkit-text-fill-color: transparent; }
.pr-grid { position: relative; z-index: 3; display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; width: 100%; max-width: 1100px; margin-top: 60px; }
.pr-card { position: relative; display: flex; flex-direction: column; min-height: 580px; padding: 50px 24px; border: 1px solid #fff; border-radius: 44px; overflow: hidden;
  background: linear-gradient(135deg, rgba(0,0,0,0.7), rgba(0,0,0,0.4)); backdrop-filter: blur(14px) brightness(0.91); -webkit-backdrop-filter: blur(14px) brightness(0.91);
  transition: all 0.6s cubic-bezier(.22,1,.36,1); }
.pr-card::before { content: ""; position: absolute; inset: 0; border-radius: inherit; background: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 50%); pointer-events: none; }
.pr-card:hover { background: rgba(15,15,15,0.6); border-color: rgba(34,211,238,0.7); transform: translateY(-12px) scale(1.01); }
.pr-card-top { background: linear-gradient(135deg, rgba(0,0,0,0.85), rgba(0,0,0,0.55)); }
.pr-tier { font-size: 1.1rem; font-weight: 400; color: rgba(255,255,255,0.6); }
.pr-price { margin-top: 8px; font-size: 2.8rem; font-weight: 500; letter-spacing: -0.02em; color: #fff; }
.pr-desc { min-height: 3.2em; margin: 16px 0 40px; font-size: 0.88rem; line-height: 1.5; color: rgba(255,255,255,0.45); }
.pr-list li { display: flex; align-items: flex-start; gap: 14px; margin-bottom: 18px; font-size: 0.92rem; line-height: 1.4; color: rgba(255,255,255,0.8); }
.pr-check { display: inline-flex; flex-shrink: 0; align-items: center; justify-content: center; width: 28px; height: 28px; border-radius: 50%; background: rgba(255,255,255,0.15); color: #fff; }
.pr-btn { align-self: center; margin-top: auto; padding: 10px 32px; border: none; border-radius: 100px; background: #fff; color: #000; font-size: 0.88rem; font-weight: 600; cursor: pointer; transition: all 0.3s cubic-bezier(.22,1,.36,1); }
.pr-btn:hover { background: #f5f5f5; transform: scale(1.02); box-shadow: 0 8px 24px rgba(255,255,255,0.15); }
.pr-toggle-row { display: flex; align-items: center; justify-content: flex-end; gap: 12px; width: 100%; max-width: 1100px; margin-top: 32px; padding-right: 20px; font-size: 14px; color: rgba(255,255,255,0.7); }
.pr-toggle { position: relative; width: 52px; height: 28px; padding: 0; border: none; border-radius: 100px; background: #fff; cursor: pointer; transition: background 0.3s cubic-bezier(.4,0,.2,1); }
.pr-knob { position: absolute; top: 4px; left: 4px; width: 20px; height: 20px; border-radius: 50%; background: #000; transition: all 0.3s cubic-bezier(.4,0,.2,1); }
.pr-toggle.on { background: rgba(255,255,255,0.2); }
.pr-toggle.on .pr-knob { transform: translateX(24px); background: #fff; }
@media (max-width: 1024px) {
  .pr-mark-main { font-size: 3.5rem; }
  .pr-mark-2 { background: none; color: #00d2ff; -webkit-text-fill-color: #00d2ff; }
  .pr-grid { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; width: 100vw; padding: 0 20px; gap: 16px; scrollbar-width: none; }
  .pr-grid::-webkit-scrollbar { display: none; }
  .pr-card { flex: 0 0 320px; scroll-snap-align: center; }
  .pr-toggle-row { justify-content: center; padding-right: 0; }
}
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .hero-title, html[lang="zh-CN"] .pr-mark-main { line-height: 1.2; }
html[lang="zh-CN"] .h2-title { line-height: 1.3; }
@media (prefers-reduced-motion: reduce) { .shine { animation: none; background-position: 0 center; } }
*/

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Archive, Check, ChevronRight, Download, File, Flag, Forward, Inbox, Menu, MoreHorizontal,
  Paperclip, Reply, Search, Send, Sparkles, Trash2, X, type LucideIcon,
} from "lucide-react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Quell · Your inbox. Untangled": "Quell · 收件箱，从此理清",
  "Product": "产品",
  "Pricing": "价格",
  "Changelog": "更新日志",
  "Docs": "文档",
  "Company": "公司",
  "Download Quell": "下载 Quell",
  "Your inbox.": "你的收件箱",
  "Untangled": "从此理清",
  "Quell is a mail client for people who think in priorities. Private AI on your Mac sorts, summarizes and drafts, so every thread arrives already understood.": "Quell 是为按轻重缓急做事的人打造的邮件客户端。AI 在你的 Mac 本地完成分类、摘要和起草，每封邮件到你面前时，要点都已理好。",
  "For macOS 14 or later · Apple silicon and Intel": "适用于 macOS 14 及以上 · 支持 Apple 芯片与 Intel",
  "File": "文件",
  "Edit": "编辑",
  "View": "显示",
  "Mailbox": "邮箱",
  "Message": "邮件",
  "Help": "帮助",
  "Thu Mar 12 9:24 AM": "3月12日 周四 上午9:24",
  "Quell — Inbox": "Quell — 收件箱",
  "Compose with Quell": "用 Quell 写邮件",
  "Inbox": "收件箱",
  "Flagged": "已标记",
  "Sent": "已发送",
  "Drafts": "草稿",
  "Archive": "归档",
  "Trash": "废纸篓",
  "Labels": "标签",
  "Home": "家庭",
  "Trips": "出行",
  "Billing": "账单",
  "Search mail": "搜索邮件",
  "9:12 AM": "上午9:12",
  "8:47 AM": "上午8:47",
  "Sprint 41 wrap-up": "第 41 轮迭代总结",
  "Your squad closed 31 tickets and cut two releases…": "你的小组关闭了 31 个工单，发布了两个版本……",
  "Re: pricing page copy": "回复：价格页文案",
  "I left comments on the second draft, mostly small…": "第二稿我留了批注，大多是小改动……",
  "Yesterday": "昨天",
  "Theo mentioned you in Onboarding v3": "Theo 在「新手引导 v3」里提到了你",
  "Could we try the darker variant for the hero?": "首屏能不能试试深色那一版？",
  "Transfer of $8,920.00 complete": "$8,920.00 转账已完成",
  "Funds should arrive within one business day…": "款项预计一个工作日内到账……",
  "Tue": "周二",
  "Build 1.8.2 is live": "1.8.2 版本已上线",
  "All 214 checks passed on the release branch.": "发布分支上的 214 项检查全部通过。",
  "Review requested on #1093": "#1093 请你审阅",
  "mara-k asked you to review a pull request.": "mara-k 请你审阅一个合并请求。",
  "to me · 9:12 AM": "发给我 · 上午9:12",
  "Quell summary": "Quell 摘要",
  "31 tickets closed, 18 merges and one hotfix. Release 1.8 shipped on Tuesday. Nothing needs your reply.": "关闭 31 个工单，合并 18 次，修复一个紧急问题。1.8 版已在周二发布。无需你回复。",
  "Hi all,": "大家好：",
  "Here is the wrap-up for sprint 41. It was a steady two weeks, and the onboarding rework is now ahead of plan.": "这是第 41 轮迭代的总结。这两周进展平稳，新手引导的改版已经提前于计划。",
  "Thirty-one tickets were closed, eighteen branches merged and one hotfix went out on Thursday. Cycle time dropped for the third sprint in a row.": "本轮关闭了三十一个工单，合并了十八个分支，周四发出一个紧急修复。交付周期已连续第三轮缩短。",
  "Reply here if you want the numbers split by team.": "如需按团队拆分的数据，直接回复这封邮件。",
  "— The Northbeam bot": "—— Northbeam 机器人",
  "Sorting": "自动分拣",
  "On-device": "本地运行",
  "Every message,": "每一封邮件，",
  "in its place.": "各归其位。",
  "Quell reads each thread, works out what it wants from you and files the rest out of sight. Your morning starts with five replies, not ninety tabs.": "Quell 会读懂每一串邮件，判断它需要你做什么，其余的都替你收好。早上打开，只剩五封要回，而不是九十个标签页。",
  "Smart folders": "智能文件夹",
  "Remind me later": "稍后提醒",
  "Mute digests": "静音简报",
  "Bulk unsubscribe": "批量退订",
  "This morning · 57 messages sorted": "今天上午 · 已分拣 57 封",
  "Needs reply": "待回复",
  "Ines Morales — pricing copy": "Ines Morales — 价格页文案",
  "Owen Park — lease renewal": "Owen Park — 续租合同",
  "Waiting on": "等待对方",
  "Theo — onboarding review": "Theo — 新手引导审阅",
  "Paperkite — mention thread": "Paperkite — 提及讨论",
  "FYI": "仅供知悉",
  "Shipyard — build 1.8.2 live": "Shipyard — 1.8.2 已上线",
  "Forkline — review #1093": "Forkline — 审阅 #1093",
  "Filed away": "已归档",
  "Ledgerly transfer · Digests · Invoices": "Ledgerly 转账 · 简报 · 发票",
  "Chosen by teams who guard their focus": "珍惜专注力的团队都在用",
  "Our managers got back half a day every week. Quell opens to the three things that matter and hides the other two hundred.": "我们的经理每周省下半天。打开 Quell 只看到最要紧的三件事，另外两百封都被收了起来。",
  "Head of Operations": "运营负责人",
  "The keyboard palette rewired how I read mail. Going back to a folder tree now feels like paperwork.": "快捷命令面板彻底改变了我看邮件的方式。再回到层层文件夹，感觉就像在填表。",
  "Staff Engineer": "资深工程师",
  "It knows a contract from a newsletter without being told. Monday mornings stopped being a chore for the whole team.": "不用教它，它就分得清合同和简报。整个团队的周一早上不再是苦差事。",
  "Design Lead": "设计负责人",
  "Starter": "入门版",
  "Free": "免费",
  "For one person getting a handle on a single busy inbox.": "适合想先理清一个繁忙邮箱的个人。",
  "One account": "一个账户",
  "Smart folders and search": "智能文件夹与搜索",
  "Daily digest of what you missed": "每日错过邮件简报",
  "Mac and iPhone apps": "Mac 与 iPhone 应用",
  "Choose plan": "选择方案",
  "For freelancers and founders juggling several inboxes and clients.": "适合同时照看多个邮箱与客户的自由职业者。",
  "Up to 5 accounts": "最多 5 个账户",
  "AI summaries on every thread": "每串邮件都有 AI 摘要",
  "Drafts in your own voice": "按你的口吻起草回复",
  "Shared labels with one teammate": "与一位同事共享标签",
  "Priority support": "优先支持",
  "Team": "团队版",
  "For teams that share inboxes, hand off threads and answer as one.": "适合共用邮箱、交接邮件、统一回复的团队。",
  "Unlimited accounts": "账户数量不限",
  "Shared inboxes and assignments": "共享邮箱与任务分派",
  "Team-wide triage rules": "全团队统一的分拣规则",
  "Admin console and SSO": "管理后台与单点登录",
  "Audit log and data controls": "审计日志与数据管控",
  "Yearly": "按年付费",
  "Mute the noise.": "关掉噪音，",
  "Hear what matters.": "只听要紧事。",
  "Thousands of founders, engineers and operators now open their mail once in the morning and close it before lunch.": "成千上万的创业者、工程师和运营人，如今早上打开一次邮箱，午饭前就能合上。",
  "Book a demo": "预约演示",
  "Language": "语言",
  "Menu": "菜单",
  "Reply": "回复",
  "Forward": "转发",
  "Delete": "删除",
  "More": "更多"
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
};

const EASE = [0.22, 1, 0.36, 1] as const;
const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: EASE },
};

const NAV_LINKS = ["Product", "Pricing", "Changelog", "Docs", "Company"];
const MENU_ITEMS = ["File", "Edit", "View", "Mailbox", "Message", "Help"];

const FOLDERS: { icon: LucideIcon; label: string; count?: number; active?: boolean }[] = [
  { icon: Inbox, label: "Inbox", count: 9, active: true },
  { icon: Flag, label: "Flagged", count: 4 },
  { icon: Send, label: "Sent" },
  { icon: File, label: "Drafts", count: 1 },
  { icon: Archive, label: "Archive" },
  { icon: Trash2, label: "Trash" },
];
const LABELS = [
  { label: "Product", color: "#00d2ff" },
  { label: "Home", color: "#A4F4FD" },
  { label: "Trips", color: "#f59e0b" },
  { label: "Billing", color: "#10b981" },
];
const MESSAGES = [
  { from: "Northbeam", subject: "Sprint 41 wrap-up", preview: "Your squad closed 31 tickets and cut two releases…", time: "9:12 AM", unread: true, active: true },
  { from: "Ines Morales", subject: "Re: pricing page copy", preview: "I left comments on the second draft, mostly small…", time: "8:47 AM", unread: true },
  { from: "Paperkite", subject: "Theo mentioned you in Onboarding v3", preview: "Could we try the darker variant for the hero?", time: "Yesterday" },
  { from: "Ledgerly", subject: "Transfer of $8,920.00 complete", preview: "Funds should arrive within one business day…", time: "Yesterday" },
  { from: "Shipyard", subject: "Build 1.8.2 is live", preview: "All 214 checks passed on the release branch.", time: "Tue" },
  { from: "Forkline", subject: "Review requested on #1093", preview: "mara-k asked you to review a pull request.", time: "Tue" },
];
const READER_BODY = [
  "Hi all,",
  "Here is the wrap-up for sprint 41. It was a steady two weeks, and the onboarding rework is now ahead of plan.",
  "Thirty-one tickets were closed, eighteen branches merged and one hotfix went out on Thursday. Cycle time dropped for the third sprint in a row.",
  "Reply here if you want the numbers split by team.",
];
const CHIPS = ["Smart folders", "Remind me later", "Mute digests", "Bulk unsubscribe"];
const TRIAGE = [
  { name: "Needs reply", count: 5, color: "#ffffff", items: ["Ines Morales — pricing copy", "Owen Park — lease renewal"] },
  { name: "Waiting on", count: 9, color: "#e5e5e5", items: ["Theo — onboarding review", "Paperkite — mention thread"] },
  { name: "FYI", count: 26, color: "#a3a3a3", items: ["Shipyard — build 1.8.2 live", "Forkline — review #1093"] },
  { name: "Filed away", count: 17, color: "#525252", items: ["Ledgerly transfer · Digests · Invoices"] },
];
const WORDMARKS = ["Northbeam", "Paperkite", "Ledgerly", "Shipyard", "Forkline", "Tallow", "Brightfold", "Orrery"];
const QUOTES = [
  { quote: "Our managers got back half a day every week. Quell opens to the three things that matter and hides the other two hundred.", name: "Dana Whitlock", role: "Head of Operations", company: "TALLOW" },
  { quote: "The keyboard palette rewired how I read mail. Going back to a folder tree now feels like paperwork.", name: "Ravi Menon", role: "Staff Engineer", company: "BRIGHTFOLD" },
  { quote: "It knows a contract from a newsletter without being told. Monday mornings stopped being a chore for the whole team.", name: "Lena Okafor", role: "Design Lead", company: "ORRERY" },
];
const PLANS = [
  { tier: "Starter", monthly: "Free", yearly: "Free", desc: "For one person getting a handle on a single busy inbox.", top: false,
    features: ["One account", "Smart folders and search", "Daily digest of what you missed", "Remind me later", "Mac and iPhone apps"] },
  { tier: "Plus", monthly: "$8/mo", yearly: "$80/yr", desc: "For freelancers and founders juggling several inboxes and clients.", top: false,
    features: ["Up to 5 accounts", "AI summaries on every thread", "Drafts in your own voice", "Shared labels with one teammate", "Priority support"] },
  { tier: "Team", monthly: "$16/mo", yearly: "$160/yr", desc: "For teams that share inboxes, hand off threads and answer as one.", top: true,
    features: ["Unlimited accounts", "Shared inboxes and assignments", "Team-wide triage rules", "Admin console and SSO", "Audit log and data controls"] },
];

const LANDSCAPE = [-0.15, 0.95, 0.4, 1.05, 0.72, 0.95, 1.0, -0.12];
const PORTRAIT = [-0.3, 0.95, 0.3, 1.05, 1.0, 0.9, 1.25, 0.35];

function startRibbon(canvas: HTMLCanvasElement, still: boolean) {
  const ctx = canvas.getContext("2d")!;
  const N = 110, SEG = 64;
  const stops = [[9, 16, 32], [11, 37, 81], [0, 210, 255], [164, 244, 253]];
  let W = 0, H = 0, raf = 0, last = 0;
  const mix = (a: number[], b: number[], f: number) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
  const ramp = (v: number) => {
    const x = Math.max(0, Math.min(1, v)) * 3;
    const i = Math.min(2, Math.floor(x));
    return mix(stops[i], stops[i + 1], x - i);
  };
  const rgba = (c: number[], a: number) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a.toFixed(3)})`;
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  const point = (s: number, t: number) => {
    const c = H > W ? PORTRAIT : LANDSCAPE;
    const u = 1 - s, sway = Math.sin(t * 0.35 + s * 3.1) * 0.025;
    const x = (u * u * u * c[0] + 3 * u * u * s * c[2] + 3 * u * s * s * c[4] + s * s * s * c[6]) * W;
    const y = (u * u * u * c[1] + 3 * u * u * s * c[3] + 3 * u * s * s * c[5] + s * s * s * c[7] + sway) * H;
    return [x, y];
  };
  const frame = (now: number) => {
    const t = now / 1000;
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = "lighter";
    const half = Math.max(W, H) * 0.13;
    const pts = [];
    for (let i = 0; i <= SEG; i++) {
      const s = i / SEG, p = point(s, t), q = point(Math.min(1, s + 0.01), t), r = point(Math.max(0, s - 0.01), t);
      const dx = q[0] - r[0], dy = q[1] - r[1], len = Math.hypot(dx, dy) || 1;
      const th = s * 5.2 - t * 0.3;
      pts.push({ x: p[0], y: p[1], nx: -dy / len, ny: dx / len, w: half * (0.35 + 0.65 * Math.sin(Math.PI * s)) * Math.cos(th), face: Math.abs(Math.cos(th)), s });
    }
    ctx.lineCap = "round";
    for (let i = 0; i < SEG; i++) {
      const a = pts[i], b = pts[i + 1], g = a.face * Math.sin(Math.PI * a.s);
      ctx.strokeStyle = rgba(ramp(0.35 + 0.5 * g), 0.035 * g);
      ctx.lineWidth = Math.abs(a.w) * 2 + 30;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
    ctx.lineCap = "butt";
    ctx.lineWidth = 1.2;
    for (let k = 0; k <= N; k++) {
      const o = (k / N) * 2 - 1, edge = Math.pow(Math.abs(o), 6);
      for (let i = 0; i < SEG; i++) {
        const a = pts[i], b = pts[i + 1];
        const L = (0.25 + 0.75 * a.face) * (0.45 + 0.55 * Math.sin(Math.PI * a.s)) + edge * 0.5 * a.face;
        ctx.strokeStyle = rgba(ramp(L), 0.13 + 0.42 * L * L);
        ctx.beginPath();
        ctx.moveTo(a.x + a.nx * a.w * o, a.y + a.ny * a.w * o);
        ctx.lineTo(b.x + b.nx * b.w * o, b.y + b.ny * b.w * o);
        ctx.stroke();
      }
    }
    ctx.globalCompositeOperation = "source-over";
  };
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    if (now - last < 33) return;
    last = now;
    frame(now);
  };
  const onResize = () => { resize(); if (still) frame(8000); };
  resize();
  window.addEventListener("resize", onResize);
  if (still) frame(8000); else raf = requestAnimationFrame(loop);
  return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", onResize); };
}

function Backdrop() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => (ref.current ? startRibbon(ref.current, !!reduce) : undefined), [reduce]);
  return (
    <>
      <canvas ref={ref} aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none h-full w-full" />
      <svg aria-hidden="true" className="fixed inset-0 z-[1] pointer-events-none opacity-[0.07] mix-blend-overlay h-full w-full">
        <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" /></filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
      <div className="hidden md:block pointer-events-none fixed inset-y-0 left-1/2 z-[5] w-px bg-white/10 -translate-x-[calc(50%+36rem)]" />
      <div className="hidden md:block pointer-events-none fixed inset-y-0 left-1/2 z-[5] w-px bg-white/10 translate-x-[calc(-50%+36rem)]" />
    </>
  );
}

function QuellMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="26" height="22" rx="6" stroke="currentColor" strokeWidth="2.5" />
      <path d="M8 11l8 6 8-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="25" cy="25" r="4.5" fill="currentColor" />
    </svg>
  );
}

function PillButton({ label = "Download Quell", className = "inline-flex" }: { label?: string; className?: string }) {
  const t = useT();
  return (
    <a href="#" className={`btn-pill group ${className} items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition-all duration-200 hover:bg-white/90 active:scale-[0.98]`}>
      <Download size={16} />
      {t(label)}
      <ChevronRight size={16} className="transition-transform duration-200 group-hover:translate-x-px" />
    </a>
  );
}

function Eyebrow({ label, tag }: { label: string; tag?: string }) {
  const t = useT();
  return (
    <div className="flex items-center gap-2 text-sm font-medium text-white">
      <span className="h-1.5 w-1.5 rounded-full bg-white" />
      {t(label)}
      {tag && <span className="rounded-full border border-white/10 px-2 py-0.5 text-xs text-white/50">{t(tag)}</span>}
    </div>
  );
}

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div role="group" aria-label={t("Language")} className="flex items-center rounded-full border border-white/10 bg-white/5 p-0.5 text-xs font-medium">
      {(["en", "zh"] as const).map((l) => (
        <button
          key={l}
          type="button"
          data-lang={l}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`rounded-full px-2.5 py-1 transition-colors duration-200 ${lang === l ? "bg-white text-black" : "text-white/60 hover:text-white"}`}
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
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4"
    >
      <a href="#" aria-label="Quell" className="text-white"><QuellMark /></a>
      <nav className="hidden md:flex items-center gap-8">
        {NAV_LINKS.map((l, i) => (
          <motion.a
            key={l}
            href="#"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 + i * 0.05 }}
            className="text-sm font-medium text-white/70 transition-colors duration-200 hover:text-white"
          >
            {t(l)}
          </motion.a>
        ))}
      </nav>
      <div className="flex items-center gap-3">
        <PillButton className="hidden md:inline-flex" />
        <LanguageSwitch />
        <button
          type="button"
          aria-label={t("Menu")}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="md:hidden flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden absolute left-4 right-4 top-[68px] z-30 glass rounded-2xl bg-black/70 p-4">
          {NAV_LINKS.map((l) => (
            <a key={l} href="#" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2.5 text-[15px] text-white/80 hover:bg-white/5">{t(l)}</a>
          ))}
          <PillButton className="mt-3 flex w-full" />
        </div>
      )}
    </motion.header>
  );
}

function Hero() {
  const t = useT();
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: EASE, delay },
  });
  return (
    <section className="flex flex-1 flex-col items-center justify-center px-6 pt-16 pb-20 text-center md:pt-28">
      <motion.h1 {...rise(0.3)} className="hero-title text-4xl md:text-7xl font-semibold tracking-tight leading-[0.9]">
        {t("Your inbox.")}
        <br />
        <span className="shine">{t("Untangled")}</span>
      </motion.h1>
      <motion.p {...rise(0.5)} className="mt-8 max-w-md text-base leading-[1.5] text-white/60">
        {t("Quell is a mail client for people who think in priorities. Private AI on your Mac sorts, summarizes and drafts, so every thread arrives already understood.")}
      </motion.p>
      <motion.div {...rise(0.7)} className="mt-10 flex flex-col items-center gap-3">
        <PillButton />
        <small className="text-xs text-white/40">{t("For macOS 14 or later · Apple silicon and Intel")}</small>
      </motion.div>
    </section>
  );
}

function MenuBarStrip() {
  const t = useT();
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.9 }}
      className="h-10 border-y border-white/10 bg-black/40 backdrop-blur-md"
    >
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-6 text-xs">
        <div className="flex items-center gap-4">
          <QuellMark className="h-3.5 w-3.5" />
          <span className="font-semibold text-white">Quell</span>
          {MENU_ITEMS.map((m, i) => (
            <span key={m} className={`text-white/70 ${i > 3 ? "hidden md:inline" : i > 2 ? "hidden sm:inline" : ""}`}>{t(m)}</span>
          ))}
        </div>
        <div className="flex items-center gap-2 text-white/80">
          <Search size={14} />
          <span>{t("Thu Mar 12 9:24 AM")}</span>
        </div>
      </div>
    </motion.div>
  );
}

function InboxWindow() {
  const t = useT();
  return (
    <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 1.1 }}
        className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0e1014]/90 backdrop-blur-2xl"
      >
        <div className="relative flex h-10 items-center gap-2 border-b border-white/10 px-4">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          <span className="absolute left-1/2 -translate-x-1/2 text-xs text-white/50">{t("Quell — Inbox")}</span>
        </div>
        <div className="grid h-[520px] grid-cols-12">
          <aside className="col-span-3 hidden md:flex flex-col gap-1 border-r border-white/10 bg-black/30 p-4">
            <button type="button" className="mb-3 flex w-full items-center justify-center gap-2 rounded-lg bg-white px-3 py-2 text-xs font-semibold text-black">
              <Sparkles size={14} />
              {t("Compose with Quell")}
            </button>
            {FOLDERS.map(({ icon: Icon, label, count, active }) => (
              <a
                key={label}
                href="#"
                className={`flex items-center justify-between rounded-md px-3 py-2 text-xs ${active ? "bg-white/10 text-white" : "text-white/60 transition-colors duration-200 hover:bg-white/5"}`}
              >
                <span className="flex items-center gap-2"><Icon size={14} />{t(label)}</span>
                {count !== undefined && <span className="text-white/50">{count}</span>}
              </a>
            ))}
            <div className="mt-5 mb-2 px-3 text-[10px] font-semibold uppercase tracking-widest text-white/40">{t("Labels")}</div>
            {LABELS.map((l) => (
              <div key={l.label} className="flex items-center gap-2 px-3 py-1.5 text-xs text-white/70">
                <span className="h-2 w-2 rounded-full" style={{ background: l.color }} />
                {t(l.label)}
              </div>
            ))}
          </aside>
          <div className="col-span-12 md:col-span-4 flex min-w-0 flex-col border-r border-white/10">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3 text-xs text-white/40">
              <Search size={14} />
              {t("Search mail")}
            </div>
            {MESSAGES.map((m) => (
              <div key={m.subject} className={`border-b border-white/5 px-4 py-3 ${m.active ? "bg-white/[0.06]" : ""}`}>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-white">
                    {m.unread && <span className="h-1.5 w-1.5 rounded-full bg-brand" />}
                    {m.from}
                  </span>
                  <span className="text-[11px] text-white/40">{t(m.time)}</span>
                </div>
                <div className="mt-1 text-xs text-white/85">{t(m.subject)}</div>
                <div className="mt-0.5 truncate text-[11px] text-white/45">{t(m.preview)}</div>
              </div>
            ))}
          </div>
          <div className="col-span-5 hidden md:flex min-w-0 flex-col">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
              <div className="flex items-center gap-1">
                {([[Reply, "Reply"], [Forward, "Forward"], [Archive, "Archive"], [Trash2, "Delete"]] as const).map(([Icon, label]) => (
                  <button key={label} type="button" aria-label={t(label)} className="flex h-7 w-7 items-center justify-center rounded-md text-white/60 transition-colors duration-200 hover:bg-white/5">
                    <Icon size={16} />
                  </button>
                ))}
              </div>
              <button type="button" aria-label={t("More")} className="flex h-7 w-7 items-center justify-center rounded-md text-white/60 transition-colors duration-200 hover:bg-white/5">
                <MoreHorizontal size={16} />
              </button>
            </div>
            <div className="px-5 pt-5">
              <h3 className="text-[15px] font-semibold">{t("Sprint 41 wrap-up")}</h3>
              <div className="mt-3 flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#00d2ff] to-[#0B2551] text-xs font-semibold">N</span>
                <div className="leading-tight">
                  <div className="text-xs font-medium">Northbeam</div>
                  <div className="text-[11px] text-white/45">{t("to me · 9:12 AM")}</div>
                </div>
                <span className="ml-auto rounded-full border border-white/10 px-2 py-0.5 text-[10px] text-white/60">{t("Product")}</span>
              </div>
            </div>
            <div className="flex-1 space-y-3 overflow-hidden px-5 py-4 text-xs leading-[1.6] text-white/75">
              <div className="rounded-lg border border-white/10 bg-white/[0.04] p-3">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#A4F4FD]">
                  <Sparkles size={13} />
                  {t("Quell summary")}
                </div>
                <p className="mt-1.5 text-white/80">{t("31 tickets closed, 18 merges and one hotfix. Release 1.8 shipped on Tuesday. Nothing needs your reply.")}</p>
              </div>
              {READER_BODY.map((p) => <p key={p}>{t(p)}</p>)}
              <p className="text-white/50">{t("— The Northbeam bot")}</p>
              <span className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-[11px] text-white/70">
                <Paperclip size={13} />
                sprint-41-report.pdf
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function Triage() {
  const t = useT();
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-6 md:grid-cols-2 md:gap-16">
        <motion.div {...reveal}>
          <Eyebrow label="Sorting" tag="On-device" />
          <h2 className="h2-title mt-5 text-3xl md:text-5xl font-semibold tracking-tight leading-[1.02]">
            {t("Every message,")}
            <br />
            {t("in its place.")}
          </h2>
          <p className="mt-6 max-w-md text-base leading-[1.6] text-white/60">
            {t("Quell reads each thread, works out what it wants from you and files the rest out of sight. Your morning starts with five replies, not ninety tabs.")}
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {CHIPS.map((c) => (
              <span key={c} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-white/70">{t(c)}</span>
            ))}
          </div>
        </motion.div>
        <motion.div {...reveal} className="glass rounded-2xl p-5">
          <div className="text-xs text-white/50">{t("This morning · 57 messages sorted")}</div>
          <div className="mt-3 space-y-2">
            {TRIAGE.map((g) => (
              <div key={g.name} className="glass rounded-lg p-3">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-[13px] font-semibold">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: g.color }} />
                    {t(g.name)}
                  </span>
                  <span className="text-xs text-white/50">{g.count}</span>
                </div>
                <div className="mt-1.5 space-y-1 text-xs text-white/60">
                  {g.items.map((i) => <div key={i}>{t(i)}</div>)}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Wordmarks() {
  const t = useT();
  return (
    <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
      <p className="text-center text-xs uppercase tracking-widest text-white/40">{t("Chosen by teams who guard their focus")}</p>
      <div className="mt-10 grid grid-cols-2 gap-6 text-center sm:grid-cols-4 lg:grid-cols-8">
        {WORDMARKS.map((w, i) => (
          <motion.span
            key={w}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="text-sm font-semibold tracking-tight text-white/50 transition-colors duration-200 hover:text-white"
          >
            {w}
          </motion.span>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  const t = useT();
  return (
    <section className="mx-auto grid max-w-6xl gap-6 border-t border-white/10 px-6 py-20 md:grid-cols-3 md:py-28">
      {QUOTES.map((q) => (
        <motion.figure key={q.name} {...reveal} className="glass rounded-2xl p-6">
          <blockquote className="text-sm leading-[1.6] text-white/80">“{t(q.quote)}”</blockquote>
          <figcaption className="mt-6 border-t border-white/10 pt-5">
            <div className="text-sm font-semibold">{q.name}</div>
            <div className="text-xs text-white/50">{t(q.role)}</div>
            <div className="mt-1 text-xs font-semibold uppercase tracking-wide text-white">{q.company}</div>
          </figcaption>
        </motion.figure>
      ))}
    </section>
  );
}

function Pricing() {
  const t = useT();
  const [yearly, setYearly] = useState(false);
  return (
    <section className="pr-section">
      <div className="pr-mark">
        <div className="pr-mark-main">
          <span className="pr-mark-1">{t("Your inbox.")}</span>
          <span className="pr-mark-2">{t("Untangled")}</span>
        </div>
      </div>
      <div className="pr-grid">
        {PLANS.map((p) => (
          <article key={p.tier} className={`pr-card ${p.top ? "pr-card-top" : ""}`}>
            <div className="pr-tier">{t(p.tier)}</div>
            <div className="pr-price">{t(yearly ? p.yearly : p.monthly)}</div>
            <p className="pr-desc">{t(p.desc)}</p>
            <ul className="pr-list">
              {p.features.map((f) => (
                <li key={f}>
                  <span className="pr-check"><Check size={14} strokeWidth={3} /></span>
                  <span>{t(f)}</span>
                </li>
              ))}
            </ul>
            <button type="button" className="pr-btn">{t("Choose plan")}</button>
          </article>
        ))}
      </div>
      <div className="pr-toggle-row">
        <span>{t("Yearly")}</span>
        <button
          type="button"
          role="switch"
          aria-checked={yearly}
          aria-label={t("Yearly")}
          onClick={() => setYearly((y) => !y)}
          className={`pr-toggle ${yearly ? "on" : ""}`}
        >
          <span className="pr-knob" />
        </button>
      </div>
    </section>
  );
}

function Closing() {
  const t = useT();
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 md:py-32">
      <motion.div {...reveal} className="glass relative overflow-hidden rounded-3xl px-8 py-16 text-center md:py-24">
        <div className="pointer-events-none absolute inset-0 opacity-30" style={{ background: "radial-gradient(600px circle at 50% 0%, rgba(255,255,255,0.15), transparent 70%)" }} />
        <h2 className="h2-title relative text-4xl md:text-6xl font-semibold tracking-tight leading-[1.02]">
          {t("Mute the noise.")}
          <br />
          {t("Hear what matters.")}
        </h2>
        <p className="relative mx-auto mt-6 max-w-md text-sm leading-[1.6] text-white/60">
          {t("Thousands of founders, engineers and operators now open their mail once in the morning and close it before lunch.")}
        </p>
        <div className="relative mt-10 flex flex-wrap items-center justify-center gap-3">
          <PillButton />
          <a href="#" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-white/5">
            {t("Book a demo")}
            <ChevronRight size={16} />
          </a>
        </div>
      </motion.div>
    </section>
  );
}

function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    try {
      if (localStorage.getItem("lang") === "zh") setLangState("zh");
    } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("lang", l); } catch {}
  };
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export default function App() {
  return (
    <LangProvider>
      <div className="relative min-h-screen overflow-x-clip bg-[#0c0c0c] text-white selection:bg-brand/30">
        <Backdrop />
        <div className="relative z-10">
          <div className="first-screen relative flex flex-col">
            <Nav />
            <Hero />
            <MenuBarStrip />
          </div>
          <InboxWindow />
          <Triage />
          <Wordmarks />
          <Testimonials />
          <Pricing />
          <Closing />
        </div>
      </div>
    </LangProvider>
  );
}
