/* index.css
@import url("https://fonts.googleapis.com/css2?family=Silkscreen:wght@400&family=Roboto+Mono:wght@400;700&family=ZCOOL+QingKe+HuangYou&family=Noto+Sans+SC:wght@400;700&display=swap");
@import "tailwindcss";
@theme inline {
  --font-pixel: "Silkscreen", "ZCOOL QingKe HuangYou", monospace;
  --font-mono: "Roboto Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-page: #e4e4e4;
  --color-panel: #f6f6f6;
  --color-ink: #0e0e0e;
  --color-ink2: #1b1b1b;
  --color-muted: #636363;
  --color-line: #9e9e9e;
  --color-grey: #848484;
  --color-accent: #ff7120;
}
  html { background: #e4e4e4; color: #0e0e0e; -webkit-font-smoothing: antialiased; }
  html, body { overflow-x: clip; }
  html.lenis, html.lenis body { height: auto; }
  .lenis.lenis-smooth { scroll-behavior: auto !important; }
  .gridlines { background-image: linear-gradient(90deg, transparent calc(25% - 1px), #9e9e9e calc(25% - 1px), #9e9e9e 25%, transparent 25%, transparent calc(50% - 1px), #9e9e9e calc(50% - 1px), #9e9e9e 50%, transparent 50%, transparent calc(75% - 1px), #9e9e9e calc(75% - 1px), #9e9e9e 75%, transparent 75%); }
  @media (max-width: 767px) { .gridlines { background-image: linear-gradient(90deg, transparent calc(50% - 1px), #9e9e9e calc(50% - 1px), #9e9e9e 50%, transparent 50%); } }
  .brackets { background:
    linear-gradient(#848484 0 0) 12px 12px / 8px 1px no-repeat, linear-gradient(#848484 0 0) 12px 12px / 1px 8px no-repeat,
    linear-gradient(#848484 0 0) right 12px top 12px / 8px 1px no-repeat, linear-gradient(#848484 0 0) right 12px top 12px / 1px 8px no-repeat,
    linear-gradient(#848484 0 0) left 12px bottom 12px / 8px 1px no-repeat, linear-gradient(#848484 0 0) left 12px bottom 12px / 1px 8px no-repeat,
    linear-gradient(#848484 0 0) right 12px bottom 12px / 8px 1px no-repeat, linear-gradient(#848484 0 0) right 12px bottom 12px / 1px 8px no-repeat; }
  .btn-orange { position: relative; isolation: isolate; transition: color .3s ease, opacity .3s ease; }
  .btn-orange > .btn-bg { position: absolute; inset: 0; z-index: -1; background: #ff7120; transition: background-color .3s ease, transform .3s ease;
    clip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px); }
  .btn-orange:hover { color: #f6f6f6; }
  .btn-orange:hover > .btn-bg { background: #0e0e0e; }
  .notch { clip-path: polygon(0 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%); }
  .notch-tl { clip-path: polygon(12px 0, 100% 0, 100% 100%, 0 100%, 0 12px); }
  .bubble { border-radius: 51% 49% 48% 52% / 62% 44% 56% 38%; background: radial-gradient(circle at 32% 28%, #ffffff 0%, #ececec 38%, #c9c9c9 72%, #b4b4b4 100%); animation: move 9s ease-in-out infinite; }
  @keyframes move { 0%, 100% { transform: translate(0, 0) rotate(0deg); } 33% { transform: translate(4px, -6px) rotate(6deg); } 66% { transform: translate(-3px, 4px) rotate(-4deg); } }
  @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
  .marquee-50 { animation: marquee 50s linear infinite; }
  .marquee-40 { animation: marquee 40s linear infinite; }
  @keyframes floaty { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
  .floaty { animation: floaty 6s ease-in-out infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }
  .spin-slow { animation: spin 18s linear infinite; transform-origin: 50% 50%; transform-box: fill-box; }
  @keyframes pulse-core { 0%, 100% { opacity: 1; } 50% { opacity: .55; } }
  .pulse-core { animation: pulse-core 2.4s ease-in-out infinite; }
  @keyframes blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: .25; } }
  .blink { animation: blink 1.2s steps(1) infinite; }
  @keyframes flicker { 0%, 100% { opacity: 1; } 92% { opacity: 1; } 94% { opacity: .4; } 96% { opacity: 1; } }
  .flicker { animation: flicker 5s linear infinite; }
  .reveal { opacity: 0; transition: opacity .6s ease; }
  .reveal.in { opacity: 1; }
  .wipe { clip-path: inset(0 100% 0 0); transition: clip-path .6s steps(10); }
  .wipe.in { clip-path: inset(0 0 0 0); }
  .lang-btn { height: 26px; min-width: 34px; padding: 0 6px; font-size: 14px; line-height: 26px; color: #0e0e0e; transition: color .3s ease, background-color .3s ease; }
  .lang-btn[aria-pressed="true"] { background: #0e0e0e; color: #f6f6f6; }
  .lang-btn:hover { color: #ff7120; }
  .lang-btn[aria-pressed="true"]:hover { color: #f6f6f6; }
  html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
  html[lang="zh-CN"] .font-pixel { line-height: 1.3; letter-spacing: 0 !important; }
  html[lang="zh-CN"] .hero-title { font-size: 72px; line-height: 1; }
  @media (min-width: 768px) { html[lang="zh-CN"] .hero-title { font-size: 156px; } }
  html[lang="zh-CN"] .keep { word-break: keep-all; }
  .faq-a { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .4s ease; }
  .faq-a > div { overflow: hidden; }
  [aria-expanded="true"] + .faq-a { grid-template-rows: 1fr; }
  [aria-expanded="true"] .faq-plus { transform: rotate(45deg); }
  @media (min-width: 1600px) { .page-zoom { zoom: 1.1; } }
  @media (min-width: 1800px) { .page-zoom { zoom: 1.22; } }
  @media (min-width: 1920px) { .page-zoom { zoom: 1.3; } }
  @media (min-width: 2200px) { .page-zoom { zoom: 1.45; } }
  @media (min-width: 2560px) { .page-zoom { zoom: 1.6; } }
  @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } .reveal { opacity: 1; } .wipe { clip-path: none; } }
*/
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import Lenis from "lenis";
import { ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, CircleDot, Linkedin, Menu, PenLine, Plus, Send, Twitter } from "lucide-react";

/* ---------- language ---------- */
const ZH: Record<string, string> = {
  "Nodewell Labs — Funding the Frontier": "Nodewell Labs — 资助前沿",
  "Programs": "项目计划",
  "Portfolio": "投资组合",
  "Press": "媒体",
  "Founders": "创始人",
  "Crew": "团队",
  "FAQ": "常见问题",
  "Residency": "驻留计划",
  "Journal": "博客",
  "Network": "生态",
  "Apply now": "立即申请",
  "Funding the frontier": "资助前沿，押注明天",
  "Funding": "资助",
  "Frontier": "前沿",
  "Backing the sharpest onchain builders — turning early ideas into networks people use every day.": "支持最敏锐的链上建设者，把早期想法变成人们每天都在用的网络。",
  "Apply to the residency": "申请驻留计划",
  "Our partners:": "合作伙伴：",
  "Founder fuel": "创始人燃料",
  "Fuel for onchain teams": "为链上团队加满油",
  "Onchain AI": "链上 AI",
  "Payments": "支付",
  "Infrastructure": "基础设施",
  "Gaming": "游戏",
  "Pitch your project": "提交你的项目",
  "Patient capital": "耐心资本",
  "Support across our network": "整个生态都会支持你",
  "Residency & Launch Track": "驻留与上线通道",
  "Pre-seed & Seed Checks": "种子前与种子轮投资",
  "The program": "孵化计划",
  "Zero to mainnet": "从零到主网",
  "From whiteboard to listing": "从白板草图到上线交易",
  "Hands-on model": "深度陪跑",
  "We stay past the wire": "打款之后，我们还在",
  "Token design review": "代币模型评审",
  "Security audit intros": "安全审计对接",
  "Community launch": "社区冷启动",
  "Creator network": "创作者网络",
  "Exchange readiness": "上所准备",
  "Legal structuring": "法律架构",
  "Hiring pipeline": "招聘通道",
  "Grant applications": "资助申请",
  "Liquidity partners": "流动性伙伴",
  "Demo day": "路演日",
  "Follow-on rounds": "后续融资",
  "Shipping in web3 takes more than a wire transfer. We join your standups, open our network and stay through the hard quarters — so your launch lands with real users and a team that can carry it.": "在 web3 做出产品，光有一笔打款远远不够。我们参加你的站会、开放我们的人脉，陪你熬过最难的几个季度，让产品上线时就有真实用户，也有扛得住的团队。",
  "Join the next cohort": "加入下一期",
  "Read the playbook": "阅读方法手册",
  "Teams we've backed": "我们支持过的团队",
  "Port": "投资",
  "folio": "组合",
  "All projects": "全部项目",
  "Incubation": "孵化",
  "Investment": "投资",
  "Funds raised": "融资额",
  "Community growth": "社区增长",
  "Peak ROI": "最高回报",
  "Partners": "合作方",
  "TBA": "待公布",
  "$3.2M": "$320万",
  "$4.8M": "$480万",
  "$2.6M": "$260万",
  "$1.9M": "$190万",
  "$5.4M": "$540万",
  "$2.2M": "$220万",
  "$1.4M": "$140万",
  "$3.7M": "$370万",
  "$2.9M": "$290万",
  "$6.1M": "$610万",
  "$1.6M": "$160万",
  "22x": "22 倍",
  "31x": "31 倍",
  "18x": "18 倍",
  "12x": "12 倍",
  "9x": "9 倍",
  "26x": "26 倍",
  "8x": "8 倍",
  "19x": "19 倍",
  "15x": "15 倍",
  "7x": "7 倍",
  "View all projects": "查看全部项目",
  "In the press": "媒体报道",
  "Nodewell Labs leads a $6M round for an onchain payroll startup.": "Nodewell Labs 领投一家链上薪酬初创公司 600 万美元融资。",
  "Inside the residency that ships ten mainnet launches a year.": "走进一年送出十个主网上线的驻留计划。",
  "Nodewell opens a $12M fund for wallet and identity tooling.": "Nodewell 设立 1200 万美元基金，专投钱包与身份工具。",
  "Why founders pick hands-on accelerators over bigger checks.": "为什么创始人宁选陪跑型加速器，也不要更大的支票。",
  "Demo Day recap: six teams, one stage and a packed room in Lisbon.": "路演日回顾：里斯本的一个舞台，六支团队，座无虚席。",
  "How Nodewell prepares teams for their first exchange listing.": "Nodewell 如何帮团队准备第一次上所。",
  "From hackathon prototype to 80,000 users in under a year.": "从黑客松原型到 8 万用户，用了不到一年。",
  "Nodewell Labs adds three operators to its venture team.": "Nodewell Labs 投资团队新加入三位实战派。",
  "Five lessons from a year of backing onchain games.": "投了一年链上游戏，我们学到的五件事。",
  "Founder notes": "创始人说",
  "Hear it from the teams": "听听团队怎么说",
  "Founder of Driftnet": "Driftnet 创始人",
  "CEO of Lumapay": "Lumapay CEO",
  "Co-Founder of Saltglass": "Saltglass 联合创始人",
  "COO of Tidepool": "Tidepool COO",
  "Founder of Mossgrid": "Mossgrid 创始人",
  "Head of Growth, Runeforge": "Runeforge 增长负责人",
  "Founder of Wickbridge": "Wickbridge 创始人",
  "We joined Nodewell with a prototype and a hunch. Within a month the team had pressure-tested our token model, introduced us to two auditors and sat in on every launch call. They treated our deadlines like their own, and it showed in how calmly we shipped.": "我们带着一个原型和一点直觉加入 Nodewell。一个月内，他们帮我们压测了代币模型，介绍了两家审计机构，每一次上线会议都在场。他们把我们的截止日期当成自己的，所以我们上线时格外从容。",
  "The residency gave us structure without slowing us down. Weekly reviews kept us honest, the partner intros were warm instead of cold, and the feedback on our pitch changed how we talked about the product. We closed our seed round two weeks after Demo Day.": "驻留计划给了我们节奏，却没有拖慢我们。每周复盘让我们保持清醒，合作方引荐都是熟人介绍，路演反馈也改变了我们讲产品的方式。路演日两周后，我们就完成了种子轮。",
  "What stood out was how hands-on everyone was. Nodewell helped us hire our first protocol engineer, rewrote our listing plan with us and stayed on the line during launch night. It felt like having a second founding team in the room.": "最难得的是每个人都亲自下场。Nodewell 帮我们招到第一位协议工程师，和我们一起重写上所方案，上线当晚一直在线。感觉就像屋里多了一支创始团队。",
  "We had offers from bigger funds, but Nodewell was the only one that showed up with a plan. Their community playbook took us from a quiet Discord to an active group of early users, and their legal partners saved us months of back-and-forth.": "更大的基金也给过我们条件，但只有 Nodewell 是带着计划来的。他们的社区打法让我们冷清的 Discord 变成活跃的早期用户群，法律伙伴也帮我们省下了几个月的来回沟通。",
  "Nodewell understood the infrastructure side better than anyone we spoke to. They connected us with node operators, helped us price our network fees and kept pushing us to ship smaller releases more often. That rhythm is still how we work today.": "在我们聊过的人里，Nodewell 最懂基础设施。他们帮我们对接节点运营方、给网络费用定价，还一直督促我们小步快发。这个节奏我们沿用至今。",
  "The creator network alone was worth it. We launched with a group of streamers who actually played the game, not just posted about it. Nodewell's growth team helped us measure what mattered and drop the campaigns that only looked good on paper.": "光是创作者网络就值回票价。我们上线时有一群真正在玩游戏的主播，而不只是发帖宣传。Nodewell 的增长团队帮我们盯住真正重要的指标，砍掉了只是纸面好看的活动。",
  "Honest feedback, fast intros and no ego. When our first launch date slipped, the team helped us reset expectations with partners instead of rushing it. We came out of the program with a product we were proud of and investors who trusted us.": "反馈坦诚、引荐迅速、没有架子。第一次上线延期时，他们没有催我们赶工，而是帮我们和合作方重新对齐预期。结业时，我们有了引以为傲的产品，也有了信任我们的投资人。",
  "Our crew": "我们的团队",
  "Operators backing operators": "实战派支持实战派",
  "Residency director": "驻留计划总监",
  "Platform lead": "平台负责人",
  "Investment partner": "投资合伙人",
  "Program manager": "项目经理",
  "Community lead": "社区负责人",
  "Venture network": "投资人网络",
  "Ran two hardware startups before leading the residency. Owns cohort selection and weekly reviews.": "带领驻留计划前做过两家硬件创业公司，负责每期选拔和每周复盘。",
  "Builds the partner network: auditors, legal teams and infrastructure providers our founders lean on.": "搭建合作网络：创始人依赖的审计、法律和基础设施伙伴都由她对接。",
  "Leads pre-seed and seed checks. Previously an engineer on payment rails for six years.": "负责种子前和种子轮投资，此前做了六年支付通道工程师。",
  "Keeps every cohort on schedule, from kickoff workshops to the final Demo Day rehearsal.": "从开营工作坊到路演日彩排，确保每一期都按计划推进。",
  "Designs launch campaigns and the creator program that brings real early users to new products.": "策划上线活动和创作者计划，为新产品带来真实的早期用户。",
  "Connects founders with follow-on investors and runs our quarterly investor days.": "为创始人对接后续投资人，主持每季度的投资人日。",
  "Bio": "简介",
  "Common questions": "常见问题",
  "Short answers to what founders ask us first": "创始人最先问的问题，简短作答",
  "What is the residency program?": "什么是驻留计划？",
  "A twelve-week, hands-on program for early teams. You get funding, weekly reviews with our partners and a launch plan built around your product, ending with a Demo Day in front of our investor network.": "面向早期团队的 12 周陪跑计划。你会获得资金、与合伙人的每周复盘，以及围绕产品定制的上线方案，最后在我们的投资人网络面前参加路演日。",
  "What is the launch track?": "什么是上线通道？",
  "The launch track is for teams that already have a product and users. We focus on exchange readiness, security reviews, liquidity partners and a coordinated go-to-market.": "上线通道面向已有产品和用户的团队，重点是上所准备、安全评审、流动性伙伴和协同的市场推广。",
  "Which sectors do you back?": "你们投哪些赛道？",
  "Onchain AI, payments, infrastructure and games. We also look at anything that makes wallets, identity and onboarding simpler for everyday users.": "链上 AI、支付、基础设施和游戏。凡是能让普通用户更轻松地使用钱包、身份和新手引导的项目，我们也会看。",
  "What is your investment approach?": "你们的投资思路是什么？",
  "We write early checks into small teams we can work closely with, and we reserve capital for follow-on rounds so we can keep supporting the companies that grow.": "我们投早期、投能紧密合作的小团队，并为后续轮次预留资金，持续支持成长起来的公司。",
  "Which stages do you invest in?": "你们投哪些阶段？",
  "Mostly pre-seed and seed. We occasionally lead or join a Series A when we already know the team well.": "以种子前和种子轮为主。对很熟悉的团队，偶尔也会领投或跟投 A 轮。",
  "Who should apply to the residency or the launch track?": "谁适合申请驻留计划或上线通道？",
  "Founders who are building full-time, have a working prototype or a clear technical plan, and want a partner that will be involved week to week.": "全职创业、已有可用原型或清晰技术方案，并且希望有伙伴每周深度参与的创始人。",
  "How is Nodewell Labs different from other funds?": "Nodewell Labs 和其他基金有什么不同？",
  "We combine capital with an operating team. Our people have shipped protocols, run communities and taken products to market, and they work inside your roadmap instead of next to it.": "我们把资本和运营团队结合在一起。我们的人做过协议、带过社区、把产品推向过市场，他们在你的路线图里干活，而不是站在一旁看。",
  "Field notes": "实战笔记",
  "Read the journal": "阅读博客",
  "Residency to Mainnet": "从驻留到主网",
  "From Residency to Mainnet: How Saltglass Built Trust Before Launch": "从驻留到主网：Saltglass 如何在上线前建立信任",
  "Planning Airdrops": "规划空投",
  "The Real Cost of Airdrops (and How to Plan for It Early)": "空投的真实成本（以及如何提早规划）",
  "Pre-Seed Decks": "种子前路演稿",
  "What We Look For in a Pre-Seed Deck, Slide by Slide": "逐页拆解：我们在种子前路演稿里看什么",
  "by": "作者",
  "Announcements": "公告",
  "Playbooks": "方法手册",
  "October 21, 2026": "2026 年 10 月 21 日",
  "September 2, 2026": "2026 年 9 月 2 日",
  "August 12, 2026": "2026 年 8 月 12 日",
  "Get the founder memo*": "订阅创始人月报*",
  "Send me one email a month": "每月只发一封邮件给我",
  "*No spam, ever": "*绝不发垃圾邮件",
  "Explore": "浏览",
  "Home": "首页",
  "Help desk": "帮助中心",
  "Legal": "法律",
  "Privacy policy": "隐私政策",
  "Cookie policy": "Cookie 政策",
  "Terms of service": "服务条款",
  "X / Twitter": "X / 推特",
  "All rights reserved · Nodewell Labs": "版权所有 · Nodewell Labs",
  "Nodewell Labs home": "Nodewell Labs 首页",
  "Primary": "主导航",
  "Language": "语言",
  "Site links": "站内链接",
  "Previous partners": "上一组合作伙伴",
  "Next partners": "下一组合作伙伴",
  "Previous": "上一个",
  "Next": "下一个",
  "Previous projects": "上一组项目",
  "Next projects": "下一组项目",
  "Previous articles": "上一组报道",
  "Next articles": "下一组报道",
  "Previous notes": "上一组评价",
  "Next notes": "下一组评价",
  "Previous people": "上一组成员",
  "Next people": "下一组成员",
  "Previous posts": "上一组文章",
  "Next posts": "下一组文章",
  "Portrait of Mara Lindqvist": "Mara Lindqvist 的照片",
  "Portrait of Tomas Achebe": "Tomas Achebe 的照片",
  "Portrait of Ines Varga": "Ines Varga 的照片",
  "Portrait of Leah Okafor": "Leah Okafor 的照片",
  "Portrait of Jonah Reyes": "Jonah Reyes 的照片",
  "Portrait of Priya Raman": "Priya Raman 的照片",
  "Portrait of Daniel Kowal": "Daniel Kowal 的照片",
  "Portrait of Sana Ortiz": "Sana Ortiz 的照片",
  "Portrait of Mei Tanaka": "Mei Tanaka 的照片",
  "Portrait of Clara Voss": "Clara Voss 的照片",
  "Portrait of Owen Fairley": "Owen Fairley 的照片",
  "Portrait of Hanna Berg": "Hanna Berg 的照片",
  "Portrait of Rafael Duarte": "Rafael Duarte 的照片",
  "Your e-mail": "你的邮箱",
  "Subscribe": "订阅"
};
type Lang = "en" | "zh";
type T = (s: string) => string;
const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
};

/* ---------- data ---------- */
const partners: string[] = ["Hexmint", "Arcvault", "Trellisnode", "Quantabridge", "Sablechain", "Moirai", "Kelpwave", "Zinc Protocol"];
const services: string[] = ["Token design review", "Security audit intros", "Community launch", "Creator network", "Exchange readiness", "Legal structuring", "Hiring pipeline", "Grant applications", "Liquidity partners", "Demo day", "Follow-on rounds"];
const serviceArt: string[] = [
  '<path d="M8 38l22-12 22 12-22 12z"/><path d="M8 38v8l22 12 22-12v-8"/><path d="M30 26V12"/><rect x="25" y="6" width="10" height="8"/>',
  '<path d="M35 8l20 8v14c0 14-9 24-20 30-11-6-20-16-20-30V16z"/><path d="M27 34l6 6 12-14"/>',
  '<circle cx="35" cy="20" r="8"/><circle cx="17" cy="44" r="8"/><circle cx="53" cy="44" r="8"/><path d="M30 26l-8 11M40 26l8 11M25 44h20"/>',
  '<ellipse cx="35" cy="35" rx="26" ry="12" transform="rotate(-30 35 35)"/><path d="M20 26l2 2M48 44l2 2" stroke-width="2"/>',
  '<circle cx="28" cy="35" r="16"/><circle cx="42" cy="35" r="16"/><path d="M14 22a18 18 0 0 1 6-6M56 48a18 18 0 0 1-6 6"/>',
  '<rect x="16" y="10" width="38" height="50"/><path d="M24 22h22M24 30h22M24 38h14"/><rect x="38" y="44" width="10" height="10"/>',
  '<rect x="10" y="20" width="16" height="16"/><rect x="44" y="20" width="16" height="16"/><rect x="27" y="44" width="16" height="16"/><path d="M26 28h18M18 36l14 8M52 36l-14 8"/>',
  '<path d="M18 56V14h24l10 10v32z"/><path d="M42 14v10h10"/><path d="M26 36h18M26 44h18"/>',
  '<path d="M10 46c8-16 14-16 20 0s14 16 20 0 8-12 10-12"/><path d="M10 30c8-16 14-16 20 0s14 16 20 0"/>',
  '<rect x="12" y="16" width="46" height="30"/><path d="M26 56h18M35 46v10"/><rect x="31" y="27" width="8" height="8"/>',
  '<path d="M12 56h46"/><rect x="16" y="40" width="9" height="16"/><rect x="31" y="30" width="9" height="26"/><rect x="46" y="16" width="9" height="40"/>'
];
const MARK: string[] = [
  '<path d="M12 2l9 5v10l-9 5-9-5V7z" fill="currentColor"/><path d="M12 8l4 2v4l-4 2-4-2v-4z" fill="#f6f6f6"/>',
  '<rect x="3" y="3" width="8" height="8" fill="currentColor"/><rect x="13" y="13" width="8" height="8" fill="currentColor"/><rect x="13" y="3" width="8" height="8" fill="none" stroke="currentColor" stroke-width="2"/>',
  '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="3"/><rect x="9" y="9" width="6" height="6" fill="currentColor"/>',
  '<path d="M3 20L12 4l9 16z" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M8 20l4-7 4 7" fill="currentColor"/>',
  '<rect x="2" y="6" width="20" height="12" rx="6" fill="currentColor"/><circle cx="16" cy="12" r="3" fill="#f6f6f6"/>',
  '<path d="M4 4h7v7H4zM13 13h7v7h-7z" fill="currentColor"/><path d="M11 11l2 2" stroke="currentColor" stroke-width="2"/>',
  '<path d="M3 12h4l3-7 4 14 3-7h4" fill="none" stroke="currentColor" stroke-width="2.5"/>',
  '<rect x="4" y="4" width="16" height="16" rx="4" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M9 12h6M12 9v6" stroke="currentColor" stroke-width="2.5"/>'
];
const projects: string[][] = [
  ["Driftnet", "Incubation", "$3.2M", "640%", "22x", "48"], ["Lumapay", "Incubation", "$4.8M", "1,200%", "31x", "72"],
  ["Quarrystone", "Investment", "TBA", "TBA", "TBA", "TBA"], ["Saltglass", "Incubation", "$2.6M", "910%", "18x", "65"],
  ["Tidepool", "Incubation", "$1.9M", "520%", "12x", "40"], ["Brightvault", "Investment", "$5.4M", "TBA", "9x", "33"],
  ["Cinder Protocol", "Incubation", "$2.2M", "780%", "26x", "58"], ["Mossgrid", "Incubation", "$1.4M", "430%", "8x", "27"],
  ["Parcel Pay", "Investment", "TBA", "TBA", "TBA", "TBA"], ["Runeforge", "Incubation", "$3.7M", "1,050%", "19x", "61"],
  ["Shoalfi", "Incubation", "$2.9M", "690%", "15x", "44"], ["Vellum ID", "Investment", "$6.1M", "TBA", "TBA", "52"],
  ["Wickbridge", "Incubation", "$1.6M", "350%", "7x", "29"], ["Yarrow DAO", "Investment", "TBA", "TBA", "TBA", "TBA"]
];
const media: [string, string][] = [
  ["Hashline", "Nodewell Labs leads a $6M round for an onchain payroll startup."],
  ["Mempool Times", "Inside the residency that ships ten mainnet launches a year."],
  ["Relay Report", "Nodewell opens a $12M fund for wallet and identity tooling."],
  ["Forkcast", "Why founders pick hands-on accelerators over bigger checks."],
  ["Blockfeed", "Demo Day recap: six teams, one stage and a packed room in Lisbon."],
  ["Tokenwire", "How Nodewell prepares teams for their first exchange listing."],
  ["Merkle Post", "From hackathon prototype to 80,000 users in under a year."],
  ["Coinlit", "Nodewell Labs adds three operators to its venture team."],
  ["Blocktalk", "Five lessons from a year of backing onchain games."]
];
const notes: [string, string, number, string][] = [
  ["Mara Lindqvist", "Founder of Driftnet", 64, "We joined Nodewell with a prototype and a hunch. Within a month the team had pressure-tested our token model, introduced us to two auditors and sat in on every launch call. They treated our deadlines like their own, and it showed in how calmly we shipped."],
  ["Tomas Achebe", "CEO of Lumapay", 1005, "The residency gave us structure without slowing us down. Weekly reviews kept us honest, the partner intros were warm instead of cold, and the feedback on our pitch changed how we talked about the product. We closed our seed round two weeks after Demo Day."],
  ["Ines Varga", "Co-Founder of Saltglass", 1027, "What stood out was how hands-on everyone was. Nodewell helped us hire our first protocol engineer, rewrote our listing plan with us and stayed on the line during launch night. It felt like having a second founding team in the room."],
  ["Leah Okafor", "COO of Tidepool", 996, "We had offers from bigger funds, but Nodewell was the only one that showed up with a plan. Their community playbook took us from a quiet Discord to an active group of early users, and their legal partners saved us months of back-and-forth."],
  ["Jonah Reyes", "Founder of Mossgrid", 177, "Nodewell understood the infrastructure side better than anyone we spoke to. They connected us with node operators, helped us price our network fees and kept pushing us to ship smaller releases more often. That rhythm is still how we work today."],
  ["Priya Raman", "Head of Growth, Runeforge", 669, "The creator network alone was worth it. We launched with a group of streamers who actually played the game, not just posted about it. Nodewell's growth team helped us measure what mattered and drop the campaigns that only looked good on paper."],
  ["Daniel Kowal", "Founder of Wickbridge", 338, "Honest feedback, fast intros and no ego. When our first launch date slipped, the team helped us reset expectations with partners instead of rushing it. We came out of the program with a product we were proud of and investors who trusted us."]
];
const crew: [string, string, number, string][] = [
  ["Sana Ortiz", "Residency director", 65, "Ran two hardware startups before leading the residency. Owns cohort selection and weekly reviews."],
  ["Mei Tanaka", "Platform lead", 832, "Builds the partner network: auditors, legal teams and infrastructure providers our founders lean on."],
  ["Clara Voss", "Investment partner", 978, "Leads pre-seed and seed checks. Previously an engineer on payment rails for six years."],
  ["Owen Fairley", "Program manager", 1012, "Keeps every cohort on schedule, from kickoff workshops to the final Demo Day rehearsal."],
  ["Hanna Berg", "Community lead", 1011, "Designs launch campaigns and the creator program that brings real early users to new products."],
  ["Rafael Duarte", "Venture network", 1006, "Connects founders with follow-on investors and runs our quarterly investor days."]
];
const faqs: [string, string][] = [
  ["What is the residency program?", "A twelve-week, hands-on program for early teams. You get funding, weekly reviews with our partners and a launch plan built around your product, ending with a Demo Day in front of our investor network."],
  ["What is the launch track?", "The launch track is for teams that already have a product and users. We focus on exchange readiness, security reviews, liquidity partners and a coordinated go-to-market."],
  ["Which sectors do you back?", "Onchain AI, payments, infrastructure and games. We also look at anything that makes wallets, identity and onboarding simpler for everyday users."],
  ["What is your investment approach?", "We write early checks into small teams we can work closely with, and we reserve capital for follow-on rounds so we can keep supporting the companies that grow."],
  ["Which stages do you invest in?", "Mostly pre-seed and seed. We occasionally lead or join a Series A when we already know the team well."],
  ["Who should apply to the residency or the launch track?", "Founders who are building full-time, have a working prototype or a clear technical plan, and want a partner that will be involved week to week."],
  ["How is Nodewell Labs different from other funds?", "We combine capital with an operating team. Our people have shipped protocols, run communities and taken products to market, and they work inside your roadmap instead of next to it."]
];
const posts: [string, string, string, string, number][] = [
  ["Residency to Mainnet", "From Residency to Mainnet: How Saltglass Built Trust Before Launch", "Announcements", "October 21, 2026", 0],
  ["Planning Airdrops", "The Real Cost of Airdrops (and How to Plan for It Early)", "Playbooks", "September 2, 2026", 1],
  ["Pre-Seed Decks", "What We Look For in a Pre-Seed Deck, Slide by Slide", "Playbooks", "August 12, 2026", 2]
];
const postArt: string[] = [
  '<rect width="446" height="250" fill="#dcdcdc"/><path d="M0 200c80-40 160-40 240 0s160 40 206 10V250H0z" fill="#cfcfcf"/><circle cx="110" cy="180" r="38" fill="#ececec" stroke="#bdbdbd"/><circle cx="360" cy="70" r="26" fill="#ececec" stroke="#bdbdbd"/><rect x="220" y="60" width="120" height="120" rx="26" fill="#ff7120"/><rect x="236" y="76" width="88" height="88" rx="18" fill="#f6f6f6"/><rect x="248" y="88" width="64" height="64" rx="10" fill="#1b1b1b"/><rect x="272" y="112" width="16" height="16" fill="#ff7120"/><rect x="250" y="190" width="60" height="40" rx="8" fill="#ececec" stroke="#bdbdbd"/>',
  '<rect width="446" height="250" fill="#e0e0e0"/><path d="M200 40a130 70 0 0 1 220 0z" fill="#ff7120"/><path d="M230 40a100 60 0 0 1 160 0z" fill="#f6f6f6"/><path d="M260 40a70 45 0 0 1 100 0z" fill="#ff7120"/><path d="M210 40l90 120M410 40l-90 120M310 40v120" stroke="#9e9e9e"/><rect x="282" y="150" width="56" height="56" rx="12" fill="#1b1b1b"/><rect x="302" y="170" width="16" height="16" fill="#ff7120"/><circle cx="240" cy="200" r="20" fill="#ececec" stroke="#bdbdbd"/><circle cx="390" cy="200" r="20" fill="#ececec" stroke="#bdbdbd"/>',
  '<rect width="446" height="250" fill="#d9d9d9"/><g fill="#f6f6f6" stroke="#bdbdbd"><rect x="150" y="50" width="200" height="140" rx="10"/><rect x="170" y="70" width="160" height="12"/><rect x="170" y="92" width="110" height="8"/></g><rect x="170" y="112" width="40" height="60" fill="#ff7120"/><rect x="220" y="132" width="40" height="40" fill="#1b1b1b"/><rect x="270" y="150" width="40" height="22" fill="#9e9e9e"/><circle cx="380" cy="200" r="24" fill="#ececec" stroke="#bdbdbd"/>'
];
const NAV = [["Programs", "#programs"], ["Portfolio", "#portfolio"], ["Press", "#press"], ["Founders", "#founders"], ["Crew", "#crew"], ["FAQ", "#faq"], ["Residency", "#programs"], ["Journal", "#journal"]];
const pic = (id: number, w = 120, h = 120) => `https://picsum.photos/id/${id}/${w}/${h}`;

/* ---------- self-drawn illustrations (inline SVG markup) ---------- */
const ART = {
  logo: `<rect x="2" y="2" width="40" height="40" rx="10" fill="#ff7120"/><rect x="9" y="9" width="26" height="26" rx="6" fill="#f6f6f6"/><rect x="14" y="14" width="7" height="7" fill="#0e0e0e"/><rect x="23" y="23" width="7" height="7" fill="#0e0e0e"/><path d="M21 17.5h5.5V23" stroke="#0e0e0e" stroke-width="2" fill="none"/>`,
  footLogo: `<rect x="2" y="2" width="40" height="40" rx="10" fill="none" stroke="#0e0e0e" stroke-width="4"/><rect x="14" y="14" width="7" height="7" fill="#0e0e0e"/><rect x="23" y="23" width="7" height="7" fill="#0e0e0e"/>`,
  device: `<defs><linearGradient id="metal" x1="0" x2="1"><stop offset="0" stop-color="#d9d9d9"/><stop offset=".5" stop-color="#f7f7f7"/><stop offset="1" stop-color="#cfcfcf"/></linearGradient></defs>
          <rect x="170" y="0" width="60" height="120" rx="10" fill="url(#metal)" stroke="#c4c4c4"/>
          <path d="M184 20v80M196 20v80M208 20v80M220 20v80" stroke="#bdbdbd"/>
          <rect x="60" y="150" width="70" height="170" rx="18" fill="url(#metal)" stroke="#c4c4c4"/>
          <rect x="270" y="150" width="70" height="170" rx="18" fill="url(#metal)" stroke="#c4c4c4"/>
          <rect x="100" y="110" width="200" height="250" rx="40" fill="#efefef" stroke="#c9c9c9"/>
          <rect x="135" y="160" width="130" height="130" rx="22" fill="#1b1b1b"/>
          <g class="pulse-core"><rect x="160" y="185" width="80" height="80" rx="8" fill="#ff7120"/><path d="M170 200h60M170 215h60M170 230h60M170 245h60M185 190v70M200 190v70M215 190v70" stroke="#ffb27f" stroke-width="2"/></g>
          <rect x="120" y="370" width="160" height="140" rx="30" fill="url(#metal)" stroke="#c4c4c4"/>
          <rect x="85" y="400" width="40" height="34" rx="8" fill="#5a5a5a"/>
          <line x1="40" y1="235" x2="60" y2="235" stroke="#9e9e9e"/><circle cx="30" cy="235" r="10" fill="#f6f6f6" stroke="#9e9e9e"/><rect x="25" y="230" width="10" height="10" fill="#ff7120"/>
          <line x1="340" y1="235" x2="360" y2="235" stroke="#9e9e9e"/><circle cx="370" cy="235" r="10" fill="#f6f6f6" stroke="#9e9e9e"/>`,
  jack: `<g class="spin-slow"><rect x="48" y="8" width="24" height="104" rx="12" fill="#efefef"/><rect x="48" y="8" width="24" height="104" rx="12" fill="#e0e0e0" transform="rotate(60 60 60)"/><rect x="48" y="8" width="24" height="104" rx="12" fill="#f6f6f6" transform="rotate(120 60 60)"/><circle cx="60" cy="18" r="5" fill="#9e9e9e"/><circle cx="60" cy="60" r="7" fill="#c9c9c9"/></g>`,
  tube1: `<defs><linearGradient id="glass" x1="0" x2="1"><stop offset="0" stop-color="#d4d4d4"/><stop offset=".25" stop-color="#f4f4f4"/><stop offset=".75" stop-color="#f0f0f0"/><stop offset="1" stop-color="#cdcdcd"/></linearGradient></defs>
            <rect x="40" y="0" width="280" height="90" rx="18" fill="url(#glass)" stroke="#c7c7c7"/>
            <rect x="60" y="90" width="240" height="440" fill="#ececec" opacity=".55" stroke="#cfcfcf"/>
            <line x1="180" y1="90" x2="180" y2="530" stroke="#d6d6d6"/>
            <g class="floaty"><rect x="110" y="190" width="140" height="140" rx="28" fill="#ff7120"/><rect x="126" y="206" width="108" height="108" rx="18" fill="#f6f6f6"/><rect x="138" y="218" width="84" height="84" rx="10" fill="#1b1b1b"/><path d="M150 240h60M150 260h60M150 280h60M170 228v64M190 228v64" stroke="#2c2c2c"/><rect x="172" y="252" width="16" height="16" fill="#ff7120"/>
              <line x1="180" y1="330" x2="180" y2="380" stroke="#9e9e9e"/><circle cx="180" cy="392" r="12" fill="#f6f6f6" stroke="#9e9e9e"/></g>
            <rect x="60" y="445" width="240" height="6" fill="#ff7120"/>
            <rect x="30" y="530" width="300" height="170" rx="24" fill="url(#glass)" stroke="#c7c7c7"/>`,
  tube2: `<rect x="60" y="0" width="240" height="560" fill="#ececec" opacity=".55" stroke="#cfcfcf"/>
          <line x1="180" y1="0" x2="180" y2="560" stroke="#d6d6d6"/>
          <g class="floaty" style="animation-duration:7s"><g class="spin-slow" style="animation-duration:24s"><rect x="105" y="140" width="150" height="150" rx="34" fill="#ff7120"/><rect x="128" y="163" width="104" height="104" rx="22" fill="none" stroke="#f6f6f6" stroke-width="8"/><rect x="166" y="201" width="28" height="28" fill="#f6f6f6"/></g></g>
          <circle cx="110" cy="380" r="6" fill="#f6f6f6" stroke="#bdbdbd"/><circle cx="240" cy="110" r="5" fill="#f6f6f6" stroke="#bdbdbd"/><circle cx="220" cy="420" r="4" fill="#f6f6f6" stroke="#bdbdbd"/>
          <rect x="60" y="470" width="240" height="6" fill="#ff7120"/>
          <rect x="30" y="560" width="300" height="96" rx="24" fill="url(#glass)" stroke="#c7c7c7"/>`,
  network: `<g stroke="#d2d2d2" stroke-width="14" stroke-linecap="round" fill="none"><path d="M160 60h330M160 60v330M80 230h500M400 230v250M160 390h240"/></g>
          <g fill="#f3f3f3" stroke="#cfcfcf"><circle cx="160" cy="60" r="26"/><circle cx="160" cy="390" r="26"/><circle cx="80" cy="230" r="24"/><circle cx="580" cy="230" r="24"/><circle cx="400" cy="480" r="24"/><rect x="470" y="36" width="50" height="50" rx="10"/><rect x="134" y="205" width="52" height="52" rx="10"/></g>
          <circle cx="80" cy="230" r="9" fill="#ff7120"/><circle cx="580" cy="230" r="9" fill="#ff7120"/><circle cx="400" cy="480" r="9" fill="#ff7120"/>
          <g class="floaty"><rect x="220" y="140" width="170" height="170" rx="30" fill="#ff7120"/><rect x="238" y="158" width="134" height="134" rx="22" fill="#f6f6f6"/><rect x="252" y="172" width="106" height="106" rx="14" fill="#1b1b1b"/><path d="M252 207h106M252 243h106M287 172v106M323 172v106" stroke="#2e2e2e"/><rect x="295" y="215" width="20" height="20" fill="#ff7120"/></g>
          <g class="floaty" style="animation-duration:8s"><rect x="500" y="320" width="120" height="120" rx="26" fill="#ff7120"/><rect x="514" y="334" width="92" height="92" rx="18" fill="#f6f6f6"/><rect x="524" y="344" width="72" height="72" rx="10" fill="#1b1b1b"/><rect x="552" y="372" width="16" height="16" fill="#ff7120"/></g>`,
  card1: `<path d="M8 38l22-12 22 12-22 12z"/><path d="M8 38v8l22 12 22-12v-8"/><path d="M30 50v8"/><path d="M26 14l14-7 14 7-14 7z"/><path d="M26 14v12l14 7 14-7V14"/>`,
  card2: `<path d="M10 52h12V40h12V28h12V16h14"/><path d="M10 52l8 6h12V46h12V34h12V22h8"/><path d="M60 16v8"/><path d="M22 40v6M34 28v6M46 16v6"/>`,
};
const Svg = ({ art, viewBox, className, style }: { art: string; viewBox: string; className?: string; style?: React.CSSProperties }) => (
  <svg viewBox={viewBox} className={className} style={style} aria-hidden="true" dangerouslySetInnerHTML={{ __html: art }} />
);
const Mark = ({ i, size = 30 }: { i: number; size?: number }) => <Svg art={MARK[i % MARK.length]} viewBox="0 0 24 24" style={{ width: size, height: size }} />;

/* ---------- motion helpers ---------- */
const steps10 = (t: number) => Math.floor(t * 10) / 10;
const Wipe = ({ children, className }: { children: ReactNode; className: string }) => (
  <motion.h2 className={className} initial={{ clipPath: "inset(0 100% 0 0)" }} whileInView={{ clipPath: "inset(0 0% 0 0)" }} viewport={{ once: true, margin: "0px 0px -8% 0px" }} transition={{ duration: 0.6, ease: steps10 }}>
    {children}
  </motion.h2>
);
const revealProps = (delay = 0) => ({
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, margin: "0px 0px -8% 0px" },
  transition: { duration: 0.6, ease: "easeOut" as const, delay },
});

function useSlider() {
  const box = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [x, setX] = useState(0);
  const step = (dir: number) => {
    const b = box.current, t = track.current;
    if (!b || !t || !t.children.length) return;
    const gap = parseFloat(getComputedStyle(t).columnGap) || 0;
    const w = (t.children[0] as HTMLElement).getBoundingClientRect().width + gap;
    const visible = Math.max(1, Math.floor((b.clientWidth + gap) / w));
    const next = Math.min(Math.max(0, i + dir), Math.max(0, t.children.length - visible));
    setI(next);
    setX(-next * w);
  };
  return { box, track, step, style: { transform: `translateX(${x}px)` } };
}

const Arrows = ({ step, className, label }: { step: (d: number) => void; className: string; label: string }) => {
  const t = useT();
  return (
    <div className={className}>
      <button type="button" onClick={() => step(-1)} aria-label={t(`Previous ${label}`.trim())} className="grid flex-1 place-items-center transition-colors duration-300 hover:text-accent"><ChevronLeft size={18} strokeWidth={2.5} /></button>
      <button type="button" onClick={() => step(1)} aria-label={t(`Next ${label}`.trim())} className="grid flex-1 place-items-center transition-colors duration-300 hover:text-accent"><ChevronRight size={18} strokeWidth={2.5} /></button>
    </div>
  );
};

const OrangeButton = ({ children, href, className = "" }: { children: ReactNode; href: string; className?: string }) => (
  <a href={href} className={`btn-orange inline-flex h-[42px] items-center justify-center text-[14px] uppercase ${className}`}><span className="btn-bg" />{children}</a>
);
const Square = () => <span className="mt-[11px] h-[8px] w-[8px] shrink-0 bg-ink" />;
const Bubbles = ({ items }: { items: [string, string, string, string, string][] }) => (
  <>{items.map(([l, tp, w, h, d], k) => <span key={k} className="bubble absolute" style={{ left: l, top: tp, width: w, height: h, animationDuration: d }} />)}</>
);
const Target = ({ className }: { className: string }) => (
  <span className={className} aria-hidden="true"><CircleDot size={20} strokeWidth={1.5} className="text-muted" /></span>
);
const CrossBox = ({ className }: { className: string }) => (
  <span className={className} aria-hidden="true"><svg width="26" height="26" viewBox="0 0 26 26"><path d="M1 1l24 24M25 1L1 25" stroke="#636363" /><rect x="10" y="10" width="6" height="6" fill="#636363" /></svg></span>
);

/* ---------- sections ---------- */
function Nav() {
  const t = useT();
  const { lang, setLang } = useContext(LangContext);
  const [open, setOpen] = useState(false);
  return (
    <motion.header initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} className="relative z-30 h-[74px] border-b border-line bg-page md:h-[81px]">
      <div className="grid h-full grid-cols-[1fr_auto] items-center px-4 md:grid-cols-[330px_1fr_auto] md:px-[30px]">
        <a href="#top" className="flex items-center gap-[10px]" aria-label={t("Nodewell Labs home")}>
          <Svg art={ART.logo} viewBox="0 0 44 44" className="h-[44px] w-[44px]" />
          <span className="flex flex-col leading-none"><span className="text-[14px]">Nodewell</span><span className="font-pixel text-[22px] leading-[22px] tracking-[0.02em]">LABS</span></span>
        </a>
        <nav className="hidden items-center justify-end gap-[33px] pr-[30px] text-[14px] md:flex" aria-label={t("Primary")}>
          {NAV.map(([l, h]) => <a key={l} href={h} className="transition-colors duration-300 hover:text-accent">{t(l)}</a>)}
        </nav>
        <div className="flex items-center gap-3 md:gap-5">
          <a href="#press" className="hidden items-center gap-[10px] text-[14px] transition-colors duration-300 hover:text-accent lg:flex">
            <svg className="blink" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><rect width="5" height="5" fill="#ff7120" /><rect x="9" width="5" height="5" fill="#ff7120" /><rect y="9" width="5" height="5" fill="#ff7120" /><rect x="9" y="9" width="5" height="5" fill="#ff7120" /></svg>{t("Network")}
          </a>
          <div role="group" aria-label={t("Language")} className="flex border border-ink">
            <button type="button" className="lang-btn" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
            <button type="button" className="lang-btn" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>中文</button>
          </div>
          <OrangeButton href="#apply" className="hidden px-[24px] sm:inline-flex">{t("Apply now")}</OrangeButton>
          <button type="button" aria-label={t("Site links")} aria-expanded={open} onClick={() => setOpen(!open)} className="grid h-[36px] w-[36px] place-items-center md:hidden"><Menu size={22} /></button>
        </div>
      </div>
      {open && (
        <div className="absolute inset-x-0 top-full border-b border-line bg-panel px-4 py-4 md:hidden">
          <div className="grid grid-cols-2 gap-y-3 text-[14px]">
            {NAV.filter(([l]) => l !== "Residency").map(([l, h]) => <a key={l} href={h} onClick={() => setOpen(false)}>{t(l)}</a>)}
            <a href="#apply" className="text-accent">{t("Apply now")}</a>
          </div>
        </div>
      )}
    </motion.header>
  );
}

function Hero() {
  const t = useT();
  const partnerCells = [...partners, ...partners];
  return (
    <section id="top" className="relative">
      <CrossBox className="pointer-events-none absolute left-[17px] top-[18px] hidden h-[42px] w-[42px] place-items-center border border-line bg-panel xl:grid" />
      <div className="absolute right-[18px] top-[18px] z-10 hidden w-[42px] flex-col border border-line bg-panel xl:flex">
        <Target className="grid h-[42px] place-items-center border-b border-line" />
        {[[Twitter, "X / Twitter"], [Send, "Telegram"], [PenLine, "Journal"], [Linkedin, "LinkedIn"]].map(([Icon, l]) => {
          const I = Icon as typeof Twitter;
          return <a key={l as string} href="#" aria-label={t(l as string)} className="grid h-[42px] place-items-center transition-colors duration-300 hover:text-accent"><I size={16} /></a>;
        })}
      </div>
      <div className="relative mx-auto max-w-[1320px] border-x border-line">
        <div className="gridlines hidden h-[62px] border-b border-line md:block" />
        <div className="gridlines relative h-[150px] overflow-hidden border-b border-line md:h-[258px]">
          <span className="absolute left-[16px] top-[16px] h-[12px] w-[12px] bg-accent" />
          <span className="absolute right-[16px] top-[16px] h-[12px] w-[12px] bg-accent" />
          <div className="absolute inset-x-0 top-[22px] md:top-[42px]">
            <div className="marquee-50 flex w-max">
              <h1 className="hero-title whitespace-nowrap pr-[0.4em] font-pixel text-[90px] leading-[0.89] text-ink2 md:text-[198px]">{t("Funding the frontier")}</h1>
              <h1 aria-hidden="true" className="hero-title whitespace-nowrap pr-[0.4em] font-pixel text-[90px] leading-[0.89] text-ink2 md:text-[198px]">{t("Funding the frontier")}</h1>
            </div>
          </div>
          <span className="absolute bottom-[20px] left-[16px] h-[12px] w-[12px] bg-accent" />
          <div className="absolute bottom-[16px] left-[50px] flex gap-[26px] text-[14px] uppercase"><span>{t("Funding")}</span><span>{t("Frontier")}</span></div>
          <span className="absolute bottom-[20px] right-[16px] h-[12px] w-[12px] bg-accent" />
        </div>
        <div className="relative grid border-b border-line md:h-[285px] md:grid-cols-[330px_1fr_330px]">
          <div className="order-2 px-4 pb-6 pt-5 md:order-none md:border-r md:border-line md:px-[25px] md:pt-[38px]">
            <p className="keep max-w-[300px] text-[15px] leading-[1.45] md:text-[18px] md:leading-[25.2px]">{t("Backing the sharpest onchain builders — turning early ideas into networks people use every day.")}</p>
            <OrangeButton href="#apply" className="mt-[34px] w-full max-w-[278px]">{t("Apply to the residency")}</OrangeButton>
          </div>
          <div className="relative order-1 h-[300px] overflow-hidden md:order-none md:h-auto md:overflow-visible">
            <div className="absolute left-1/2 top-[-10px] w-[300px] -translate-x-1/2 md:top-[-210px] md:w-[400px]">
              <Svg art={ART.device} viewBox="0 0 400 520" className="floaty block w-full" />
            </div>
          </div>
          <div className="order-3 hidden md:order-none md:block">
            <div className="relative h-[180px] w-[180px] border border-line bg-ink2">
              <span className="absolute left-[14px] top-[14px] h-[8px] w-[8px] border-l border-t border-panel" /><span className="absolute right-[14px] top-[14px] h-[8px] w-[8px] border-r border-t border-panel" />
              <span className="absolute bottom-[14px] left-[14px] h-[8px] w-[8px] border-b border-l border-panel" /><span className="absolute bottom-[14px] right-[14px] h-[8px] w-[8px] border-b border-r border-panel" />
              <Svg art={ART.jack} viewBox="0 0 120 120" className="absolute inset-[30px]" />
            </div>
            <div className="absolute bottom-0 right-0 flex h-[44px] w-[330px] border-l border-t border-line bg-panel">
              <span className="flex flex-1 items-center justify-center text-[14px] uppercase">{t("Our partners:")}</span>
              <Arrows step={() => {}} label="partners" className="flex w-[88px] [&>button:first-child]:border-x [&>button:first-child]:border-line" />
            </div>
          </div>
        </div>
      </div>
      <div className="relative overflow-hidden border-b border-line bg-panel md:ml-[calc(50%-660px)]">
        <div className="marquee-40 flex w-max">
          {partnerCells.map((n, i) => (
            <div key={i} className="flex h-[80px] w-[220px] shrink-0 items-center justify-center gap-[12px] border-r border-line md:h-[107px] md:w-[356px]">
              <Mark i={i} size={34} /><span className={i % 2 ? "font-pixel text-[24px]" : "text-[24px] font-bold tracking-[-0.04em]"}>{n}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const CheckRow = ({ label, left }: { label: string; left?: boolean }) => (
  <div className={`brackets flex h-[60px] items-center justify-center gap-[10px] border-b border-line text-[16px] md:h-[71px] ${left ? "border-l md:border-l-0" : ""}`}>
    <Check size={18} strokeWidth={3.5} strokeLinecap="square" className="text-accent" />{label}
  </div>
);
const TrackCard = ({ n, art, label, className = "" }: { n: number; art: string; label: string; className?: string }) => (
  <div className={`flex flex-col bg-panel p-[15px] ${className}`}>
    <div className="flex justify-between text-[12px]"><span className="h-[6px] w-[6px] bg-ink" />{String(n).padStart(2, "0")}</div>
    <div className="notch mt-[26px] grid aspect-[1.1] place-items-center bg-[#e9e9e9]"><svg width="70" height="70" viewBox="0 0 70 70" fill="none" stroke="#0e0e0e" strokeWidth="1.2" aria-hidden="true" dangerouslySetInnerHTML={{ __html: art }} /></div>
    <p className="mt-auto text-[15px] leading-[1.45]">{label}</p>
  </div>
);

function FounderFuel() {
  const t = useT();
  return (
    <section id="programs" className="relative pt-[66px]">
      <div className="mx-auto max-w-[1320px] border-x border-line">
        <div className="grid grid-cols-[1fr_96px] border-y border-line md:h-[182px] md:grid-cols-[2fr_1fr_1fr]">
          <div className="flex items-center border-r border-line bg-panel px-4 py-6 md:px-[48px]"><Wipe className="font-pixel text-[40px] leading-[0.91] tracking-[-0.06em] md:text-[64px]">{t("Founder fuel")}</Wipe></div>
          <div className="hidden md:block" />
          <div className="relative flex md:border-l md:border-line">
            <div className="brackets relative h-full w-full bg-panel md:w-[180px]">
              <Bubbles items={[["24%", "30%", "34%", "34%", "9s"], ["46%", "20%", "30%", "30%", "12s"], ["42%", "46%", "32%", "32%", "7s"]]} />
            </div>
          </div>
        </div>
        <div className="grid md:h-[700px] md:grid-cols-[1fr_2fr_1fr]">
          <div className="border-line md:border-r">
            <div className="flex h-[100px] items-start border-b border-line px-4 pt-6 md:h-[168px] md:px-[30px] md:pt-[52px]"><h3 className="flex gap-[10px] text-[18px] leading-[1.4] md:text-[22px] md:leading-[30.8px]"><Square />{t("Fuel for onchain teams")}</h3></div>
            <div className="grid grid-cols-2 md:block">
              <CheckRow label={t("Onchain AI")} /><CheckRow label={t("Payments")} left /><CheckRow label={t("Infrastructure")} /><CheckRow label={t("Gaming")} left />
            </div>
            <div className="px-4 py-6 md:px-[36px] md:pt-[37px]"><OrangeButton href="#apply" className="w-full max-w-[256px]">{t("Pitch your project")}</OrangeButton></div>
          </div>
          <div className="relative hidden md:block">
            <div className="sticky top-[80px]"><Svg art={ART.tube1} viewBox="0 0 360 700" className="mx-auto block w-[360px]" /></div>
          </div>
          <div className="border-line md:border-l">
            <div className="h-auto border-b border-line px-4 py-6 md:h-[168px] md:px-[32px] md:pt-[52px]">
              <h3 className="flex gap-[10px] text-[18px] leading-[1.4] md:text-[22px] md:leading-[30.8px]"><Square />{t("Patient capital")}</h3>
              <p className="ml-[18px] mt-[6px] text-[14px] text-muted">{t("Support across our network")}</p>
            </div>
            <div className="grid grid-cols-2">
              <TrackCard n={1} art={ART.card1} label={t("Residency & Launch Track")} className="h-[260px] border-b border-r border-line md:h-[297px]" />
              <TrackCard n={2} art={ART.card2} label={t("Pre-seed & Seed Checks")} className="h-[260px] border-b border-line md:h-[297px]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProgramTitle() {
  const t = useT();
  return (
    <section className="relative">
      <div className="mx-auto grid h-[72px] max-w-[1320px] grid-cols-[96px_1fr] border border-line md:h-[182px] md:grid-cols-2">
        <div className="relative flex border-r border-line">
          <div className="brackets relative h-full w-full bg-panel md:w-[180px]"><Bubbles items={[["22%", "22%", "56%", "56%", "11s"]]} /></div>
          <Target className="hidden h-[42px] w-[42px] place-items-center border-b border-r border-line bg-panel md:grid" />
        </div>
        <div className="flex items-center justify-center bg-panel"><Wipe className="font-pixel text-[34px] leading-[0.91] tracking-[-0.06em] md:text-[64px]">{t("The program")}</Wipe></div>
      </div>
    </section>
  );
}

function ProgramDetail() {
  const t = useT();
  const s = useSlider();
  return (
    <section className="relative">
      <div className="mx-auto max-w-[1320px] border-x border-line">
        <div className="grid grid-cols-1 border-b border-line md:h-[164px] md:grid-cols-[1fr_2fr_1fr]">
          <div className="px-4 py-6 md:px-[37px] md:pt-[52px]"><h3 className="flex gap-[10px] text-[18px] leading-[1.4] md:text-[22px] md:leading-[30.8px]"><Square />{t("Zero to mainnet")}</h3><p className="ml-[18px] mt-[6px] text-[14px] text-muted">{t("From whiteboard to listing")}</p></div>
          <div className="hidden md:block" />
          <div className="hidden md:block md:px-[37px] md:pt-[52px]"><h3 className="flex gap-[10px] text-[22px] leading-[30.8px]"><Square />{t("Hands-on model")}</h3><p className="ml-[18px] mt-[6px] text-[14px] text-muted">{t("We stay past the wire")}</p></div>
        </div>
        <div className="grid md:h-[656px] md:grid-cols-[1fr_2fr_1fr]">
          <div className="min-w-0 md:border-r md:border-line">
            <div ref={s.box} className="overflow-hidden border-b border-line">
              <div ref={s.track} style={s.style} className="flex transition-transform duration-500 ease-out">
                {services.map((x, i) => <TrackCard key={x} n={i + 1} art={serviceArt[i]} label={t(x)} className="h-[300px] w-1/2 shrink-0 border-r border-line md:h-[297px]" />)}
              </div>
            </div>
            <Arrows step={s.step} label="" className="flex h-[45px] w-[90px] border-b border-r border-line" />
          </div>
          <div className="relative hidden overflow-hidden md:block"><Svg art={ART.tube2} viewBox="0 0 360 656" className="mx-auto block w-[360px]" /></div>
          <div className="min-w-0 md:border-l md:border-line">
            <div className="border-b border-line px-4 py-6 md:h-[297px] md:px-[37px] md:pt-[52px]"><p className="max-w-[260px] text-[15px] leading-[1.5] md:text-[16px]">{t("Shipping in web3 takes more than a wire transfer. We join your standups, open our network and stay through the hard quarters — so your launch lands with real users and a team that can carry it.")}</p></div>
            <div className="flex flex-col items-start gap-4 px-4 py-6 md:px-[24px] md:pt-[36px]">
              <OrangeButton href="#apply" className="w-full max-w-[282px]">{t("Join the next cohort")}</OrangeButton>
              <a href="#journal" className="inline-flex h-[61px] w-full max-w-[282px] items-center justify-between border border-line px-[20px] text-[14px] transition-colors duration-300 hover:bg-panel hover:text-accent">{t("Read the playbook")}<ArrowUpRight size={16} /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const Stat = ({ v, l }: { v: string; l: string }) => (
  <div className="border-b border-r border-line px-[16px] pb-[12px] pt-[16px]"><p className="text-[20px] leading-none">{v}</p><p className="mt-[10px] text-[12px] text-muted">{l}</p></div>
);

function Portfolio() {
  const t = useT();
  const s = useSlider();
  return (
    <section id="portfolio" className="relative pt-[40px] md:pt-[120px]">
      <div className="relative mx-auto max-w-[1320px]">
        <div className="flex flex-col md:flex-row">
          <div className="relative z-10 border border-line bg-panel px-4 py-6 md:w-[528px] md:px-[42px] md:py-[38px]">
            <p className="flex items-center gap-[10px] text-[18px] md:text-[22px]"><span className="h-[8px] w-[8px] bg-ink" />{t("Teams we've backed")}</p>
            <Wipe className="mt-[24px] font-pixel text-[64px] leading-[0.91] tracking-[-0.06em] md:mt-[34px] md:text-[120px]">{t("Port")}<br />{t("folio")}</Wipe>
          </div>
          <div className="relative h-[260px] flex-1 md:h-auto">
            <Svg art={ART.network} viewBox="0 0 640 520" className="absolute left-[2%] top-0 h-[260px] w-[96%] md:left-[90px] md:top-[-100px] md:h-[520px] md:w-[640px]" />
            <a href="#portfolio" className="absolute right-0 top-0 z-10 flex border border-line bg-panel md:right-[44px]">
              <span className="flex flex-col px-[20px] py-[16px]"><span className="text-[15px]">{t("All projects")}</span><span className="font-pixel text-[44px] leading-[1]">14</span></span>
              <span className="grid h-[44px] w-[44px] place-items-center bg-ink2 text-panel"><ArrowRight size={18} strokeWidth={2.5} /></span>
            </a>
          </div>
        </div>
        <div className="relative mt-[60px] md:mt-[72px] md:pl-[66px]">
          <Arrows step={s.step} label="projects" className="absolute left-[-41px] top-[128px] z-10 hidden h-[88px] w-[84px] border border-line bg-page md:flex [&>button:first-child]:border-r [&>button:first-child]:border-line" />
          <div ref={s.box} className="overflow-hidden px-4 md:px-0">
            <div ref={s.track} style={s.style} className="flex gap-[16px] transition-transform duration-500 ease-out md:gap-[27px]">
              {projects.map(([n, tag, a, b, c, d], i) => (
                <a key={n} href="#portfolio" className="group flex w-[300px] shrink-0 flex-col border border-line bg-panel md:w-[382px]">
                  <span className="self-start border-b border-r border-line px-[10px] py-[6px] text-[12px]">{t(tag)}</span>
                  <span className="flex h-[132px] items-center justify-center gap-[10px] border-b border-line"><Mark i={i} /><span className={i % 3 === 1 ? "font-pixel text-[22px]" : "text-[22px] font-bold tracking-[-0.03em]"}>{n}</span></span>
                  <span className="grid grid-cols-[1fr_1fr_88px]">
                    <span className="col-span-2 grid grid-cols-2"><Stat v={t(a)} l={t("Funds raised")} /><Stat v={t(b)} l={t("Community growth")} /><Stat v={t(c)} l={t("Peak ROI")} /><Stat v={t(d)} l={t("Partners")} /></span>
                    <span className="grid place-items-center border-b border-line transition-colors duration-300 group-hover:bg-ink group-hover:text-panel"><ArrowRight size={18} strokeWidth={2.5} /></span>
                  </span>
                </a>
              ))}
            </div>
          </div>
          <div className="mt-[20px] flex justify-end px-4 md:px-[44px]">
            <a href="#portfolio" className="inline-flex h-[53px] items-center gap-3 bg-panel px-[24px] text-[16px] transition-colors duration-300 hover:bg-ink hover:text-panel">{t("View all projects")}<ArrowRight size={16} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Press() {
  const t = useT();
  const s = useSlider();
  return (
    <section id="press" className="relative pt-[47px] md:pt-[60px]">
      <div className="mx-auto max-w-[1320px]">
        <div className="flex border border-line md:grid md:h-[182px] md:grid-cols-[660px_330px_1fr]">
          <div className="flex flex-1 items-center bg-panel px-4 py-6 md:px-[36px]"><Wipe className="font-pixel text-[40px] leading-[0.91] tracking-[-0.06em] md:text-[64px]">{t("In the press")}</Wipe></div>
          <div className="relative w-[96px] border-l border-line md:w-auto md:border-r">
            <div className="brackets relative h-full w-full bg-panel md:ml-[148px] md:w-[180px] md:border-x md:border-line">
              <Bubbles items={[["22%", "34%", "34%", "34%", "8s"], ["44%", "22%", "30%", "30%", "10s"], ["40%", "48%", "30%", "30%", "6s"]]} />
            </div>
          </div>
          <div className="hidden items-end justify-end md:flex"><Arrows step={s.step} label="articles" className="flex h-[54px] w-[138px] border-l border-t border-line" /></div>
        </div>
        <div ref={s.box} className="overflow-hidden border-b border-line">
          <div ref={s.track} style={s.style} className="flex transition-transform duration-500 ease-out">
            {media.map(([o, h], i) => (
              <motion.a key={o} href="#press" {...revealProps((i % 4) * 0.08)} className="brackets group flex h-[300px] w-[86%] shrink-0 flex-col px-[34px] pt-[40px] md:h-[392px] md:w-1/4">
                <span className="flex items-start gap-[10px]"><Mark i={i + 2} size={28} /><span className="text-[18px] font-bold tracking-[-0.03em]">{o}</span><span className="-mt-[8px] transition-transform duration-300 group-hover:-translate-y-[2px] group-hover:translate-x-[2px]"><ArrowUpRight size={16} strokeWidth={2.5} /></span></span>
                <p className="mt-[30px] max-w-[250px] text-[14px] leading-[1.6] text-muted">{t(h)}</p>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FounderNotes() {
  const t = useT();
  const s = useSlider();
  return (
    <section id="founders" className="relative pt-[60px] md:pt-[74px]">
      <div className="mx-auto max-w-[1320px]">
        <div className="flex border border-line md:grid md:h-[182px] md:grid-cols-[660px_1fr_180px]">
          <div className="flex flex-1 items-center bg-panel px-4 py-6 md:justify-center md:px-[36px]"><Wipe className="font-pixel text-[40px] leading-[0.91] tracking-[-0.06em] md:text-[64px]">{t("Founder notes")}</Wipe></div>
          <div className="relative hidden md:block md:border-l md:border-line">
            <h3 className="ml-[44px] mt-[62px] flex max-w-[220px] gap-[10px] text-[22px] leading-[30.8px]"><Square />{t("Hear it from the teams")}</h3>
            <Target className="absolute right-0 top-0 grid h-[42px] w-[42px] place-items-center border-b border-l border-line bg-panel" />
          </div>
          <div className="relative w-[96px] bg-ink2 md:w-auto"><Svg art={ART.jack} viewBox="0 0 120 120" className="absolute inset-[18%]" /></div>
        </div>
        <div className="relative mt-[40px] md:mt-[73px] md:pl-[66px]">
          <Arrows step={s.step} label="notes" className="absolute left-[-41px] top-[264px] z-10 hidden h-[88px] w-[84px] border border-line bg-page md:flex [&>button:first-child]:border-r [&>button:first-child]:border-line" />
          <div ref={s.box} className="overflow-hidden px-4 md:px-0">
            <div ref={s.track} style={s.style} className="flex gap-[16px] transition-transform duration-500 ease-out md:gap-[27px]">
              {notes.map(([n, r, id, q], i) => (
                <motion.article key={n} {...revealProps((i % 3) * 0.08)} className="flex w-[300px] shrink-0 flex-col border border-line bg-panel md:min-h-[620px] md:w-[382px]">
                  <div className="flex items-center gap-[22px] px-[24px] pt-[26px]">
                    <img src={pic(id)} alt={t(`Portrait of ${n}`)} width={88} height={88} loading="lazy" className="notch h-[70px] w-[70px] object-cover grayscale md:h-[88px] md:w-[88px]" />
                    <div><h3 className="text-[20px] leading-[1.3] md:text-[22px]">{n}</h3><p className="mt-[8px] text-[14px] text-muted">{t(r)}</p></div>
                  </div>
                  <div className="mt-[52px] grid flex-1 grid-cols-[1fr_90px]">
                    <p className="px-[24px] pb-[24px] text-[13px] leading-[1.75]">{t(q)}</p>
                    <span className="grid place-items-center border-l border-t border-line"><Twitter size={18} /></span>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CrewCard({ n, r, id, b, i }: { n: string; r: string; id: number; b: string; i: number }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  return (
    <motion.div {...revealProps((i % 4) * 0.08)} className="relative w-[240px] shrink-0 border border-line bg-panel md:w-[273px]">
      <div className="h-[75px] border-b border-line pt-[16px] text-center"><h3 className="text-[16px]">{n}</h3><p className="mt-[8px] text-[12px] uppercase text-muted">{t(r)}</p></div>
      <div className="relative mx-[29px] border-x border-line">
        <img src={pic(id, 430, 366)} alt={t(`Portrait of ${n}`)} width={215} height={183} loading="lazy" className="notch h-[183px] w-full object-cover grayscale" />
        {open && <div className="absolute inset-0 bg-ink2/95 p-[16px] text-[12px] leading-[1.6] text-panel">{t(b)}</div>}
      </div>
      <div className="flex h-[55px] items-center justify-between border-t border-line">
        <span className="h-full w-[29px] border-r border-line" />
        <button type="button" aria-pressed={open} onClick={() => setOpen(!open)} className="flex items-center gap-[6px] text-[12px] uppercase transition-colors duration-300 hover:text-accent">{t("Bio")}<Plus size={14} className="text-accent" /></button>
        <span className="h-full w-[29px] border-l border-line" />
      </div>
    </motion.div>
  );
}

function Crew() {
  const t = useT();
  const s = useSlider();
  return (
    <section id="crew" className="relative pt-[60px] md:pt-[74px]">
      <div className="mx-auto max-w-[1320px]">
        <div className="flex border border-line md:grid md:h-[206px] md:grid-cols-[660px_1fr_138px]">
          <div className="flex flex-1 items-center bg-panel px-4 py-6 md:justify-center md:px-[36px]"><Wipe className="font-pixel text-[40px] leading-[0.91] tracking-[-0.06em] md:text-[72px]">{t("Our crew")}</Wipe></div>
          <div className="hidden md:block md:border-l md:border-line"><h3 className="ml-[44px] mt-[60px] flex max-w-[260px] gap-[10px] text-[22px] leading-[30.8px]"><Square />{t("Operators backing operators")}</h3></div>
          <div className="flex items-end"><Arrows step={s.step} label="people" className="flex h-[54px] w-[110px] border-l border-line md:w-[138px] md:border-t" /></div>
        </div>
        <div ref={s.box} className="mt-[40px] overflow-hidden px-4 md:mt-[72px] md:px-[27px]">
          <div ref={s.track} style={s.style} className="flex gap-[16px] transition-transform duration-500 ease-out md:gap-[57px]">
            {crew.map(([n, r, id, b], i) => <CrewCard key={n} n={n} r={r} id={id} b={b} i={i} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

function FaqRow({ q, a, i }: { q: string; a: string; i: number }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  return (
    <motion.div {...revealProps(i * 0.05)} className="border-b border-line">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex w-full items-center justify-between gap-4 px-4 py-[18px] text-left md:px-[45px] md:py-[20px]">
        <h3 className="text-[14px] leading-[1.5] md:text-[16px]">{t(q)}</h3>
        <span className={`notch grid h-[40px] w-[40px] shrink-0 place-items-center bg-accent transition-transform duration-300 md:h-[50px] md:w-[50px] ${open ? "rotate-45" : ""}`}><Plus size={26} strokeWidth={1.6} /></span>
      </button>
      <div className={`grid transition-[grid-template-rows] duration-[400ms] ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden"><p className="max-w-[820px] px-4 pb-[24px] text-[14px] leading-[1.7] text-muted md:px-[45px]">{t(a)}</p></div>
      </div>
    </motion.div>
  );
}

function Faq() {
  const t = useT();
  return (
    <section id="faq" className="relative pt-[60px] md:pt-[96px]">
      <div className="relative mx-auto max-w-[1320px]">
        <CrossBox className="pointer-events-none absolute left-[-41px] top-0 hidden h-[42px] w-[42px] place-items-center border border-line bg-panel xl:grid" />
        <div className="grid grid-cols-[1fr_96px] border border-line md:h-[182px] md:grid-cols-[330px_330px_1fr]">
          <div className="flex items-center justify-center bg-panel px-4 py-6"><Wipe className="font-pixel text-[48px] leading-[0.91] tracking-[-0.06em] md:text-[72px]">{t("FAQ")}</Wipe></div>
          <div className="relative border-l border-line">
            <div className="brackets relative h-full w-full bg-panel md:ml-[150px] md:w-[180px] md:border-x md:border-line">
              <Bubbles items={[["24%", "30%", "34%", "34%", "13s"], ["46%", "42%", "30%", "30%", "5s"]]} />
            </div>
          </div>
          <div className="col-span-2 border-t border-line px-4 py-5 md:col-span-1 md:border-t-0 md:px-[134px] md:pt-[60px]">
            <h3 className="flex gap-[10px] text-[18px] leading-[1.4] md:text-[22px] md:leading-[30.8px]"><Square />{t("Common questions")}</h3>
            <p className="ml-[18px] mt-[6px] text-[14px] text-muted">{t("Short answers to what founders ask us first")}</p>
          </div>
        </div>
        <div className="h-px bg-line" />
        {faqs.map(([q, a], i) => <FaqRow key={q} q={q} a={a} i={i} />)}
      </div>
    </section>
  );
}

function Journal() {
  const t = useT();
  const s = useSlider();
  return (
    <section id="journal" className="relative pt-[60px] md:pt-[70px]">
      <div className="mx-auto max-w-[1320px]">
        <div className="grid border border-line md:h-[184px] md:grid-cols-[660px_330px_1fr]">
          <div className="flex items-center justify-center bg-panel px-4 py-6"><Wipe className="font-pixel text-[40px] leading-[0.91] tracking-[-0.06em] md:text-[72px]">{t("Field notes")}</Wipe></div>
          <div className="brackets flex flex-col items-start justify-center border-t border-line px-4 py-5 md:border-l md:border-t-0 md:px-[92px]">
            <a href="#journal" className="inline-flex h-[53px] items-center whitespace-nowrap bg-panel px-[24px] text-[16px] transition-colors duration-300 hover:bg-ink hover:text-panel">{t("Read the journal")}</a>
            <span className="grid h-[42px] w-[42px] place-items-center bg-ink2 text-panel" aria-hidden="true"><ArrowRight size={18} strokeWidth={2.5} /></span>
          </div>
          <div className="relative hidden md:block"><Target className="absolute right-0 top-0 grid h-[42px] w-[42px] place-items-center border-b border-l border-line bg-panel" /></div>
        </div>
        <div className="relative mt-[40px] md:mt-[72px] md:pl-[108px]">
          <Arrows step={s.step} label="posts" className="absolute left-[-41px] top-[208px] z-10 hidden h-[88px] w-[84px] border border-line bg-page md:flex [&>button:first-child]:border-r [&>button:first-child]:border-line" />
          <div ref={s.box} className="overflow-hidden px-4 md:px-0">
            <div ref={s.track} style={s.style} className="flex gap-[16px] transition-transform duration-500 ease-out md:gap-[214px]">
              {posts.map(([lab, title, c, d, k], i) => (
                <motion.article key={title} {...revealProps(i * 0.08)} className="w-[300px] shrink-0 rounded-[8px] md:w-[446px]">
                  <div className="relative overflow-hidden rounded-[8px] border border-line">
                    <Svg art={postArt[k]} viewBox="0 0 446 250" className="block h-auto w-full" />
                    <span className="absolute bottom-0 left-0 max-w-[60%] bg-panel px-[16px] py-[10px] text-[15px] leading-[1.3]">{t(lab)}</span>
                  </div>
                  <h3 className="mt-[24px] text-[18px] leading-[1.45] md:text-[22px]">{t(title)}</h3>
                  <div className="mt-[30px] flex items-center gap-[10px] text-[14px]">
                    <img src={pic(978)} alt="Clara Voss" width={34} height={34} loading="lazy" className="h-[34px] w-[34px] object-cover grayscale" />
                    <span className="text-muted">{t("by")}</span><span>Clara Voss</span>
                  </div>
                  <div className="mt-[18px] flex justify-between border-y border-line py-[16px] text-[13px]"><span>{t(c)}</span><span>{t(d)}</span></div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const t = useT();
  const cols: [string, [string, string][]][] = [
    ["Network", [["Nodewell Grants", "#"], ["Nodewell Launchpad", "#"]]],
    ["Explore", [["Home", "#top"], ["Residency", "#programs"], ["Apply now", "#apply"], ["Help desk", "#faq"]]],
    ["Legal", [["Privacy policy", "#"], ["Cookie policy", "#"], ["Terms of service", "#"]]],
  ];
  return (
    <footer id="apply" className="relative mt-[60px] md:mt-[110px]">
      <form onSubmit={(e) => e.preventDefault()} className="mx-auto flex max-w-[1320px] flex-col gap-3 border-y border-line px-4 py-4 md:h-[178px] md:flex-row md:items-start md:gap-0 md:px-[24px] md:pt-[30px]">
        <div className="md:w-[330px]"><Svg art={ART.footLogo} viewBox="0 0 44 44" className="h-[34px] w-[34px]" /></div>
        <div className="md:w-[610px]">
          <h3 className="text-[16px] md:text-[18px]">{t("Get the founder memo*")}</h3>
          <input type="email" required placeholder={t("Your e-mail")} aria-label={t("Your e-mail")} className="mt-[18px] block w-full border-b border-line bg-transparent pb-[16px] text-[16px] outline-none placeholder:text-grey focus:border-ink" />
          <label className="mt-[12px] flex items-center gap-[8px] text-[12px] text-muted"><input type="checkbox" className="h-[14px] w-[14px] accent-[#ff7120]" />{t("Send me one email a month")}</label>
        </div>
        <div className="flex flex-col items-start md:flex-1 md:items-end">
          <span className="hidden text-[11px] uppercase text-grey md:block">{t("*No spam, ever")}</span>
          <input type="submit" value={t("Subscribe")} className="notch-tl h-[42px] w-full cursor-pointer bg-accent px-[48px] text-[14px] uppercase text-ink transition-[background-color,color,opacity] duration-300 hover:bg-ink hover:text-panel md:mt-[26px] md:w-[174px] md:px-0" />
        </div>
      </form>
      <div className="mx-auto flex max-w-[1320px] flex-wrap border-b border-line px-4 py-5 md:h-[309px] md:flex-nowrap md:px-[24px] md:py-0 md:pt-[66px]">
        {cols.map(([h, links], ci) => (
          <div key={h} className={`w-1/2 md:mt-0 md:w-1/4 ${ci === 1 ? "text-right md:text-left" : ""} ${ci === 2 ? "mt-5" : ""}`}>
            <p className="text-[14px] uppercase text-muted">{t(h)}</p>
            <ul className="mt-[14px] space-y-[12px] text-[14px] md:mt-[22px] md:space-y-[18px]">{links.map(([l, href]) => <li key={l}><a href={href} className="transition-colors duration-300 hover:text-accent">{t(l)}</a></li>)}</ul>
          </div>
        ))}
        <div className="mt-5 w-1/2 md:mt-0 md:w-1/4">
          <ul className="flex flex-col items-end space-y-[10px] text-[14px] uppercase text-muted md:space-y-[14px]">
            {["Telegram", "X / Twitter", "LinkedIn", "Discord"].map((l) => <li key={l}><a href="#" className="flex items-center gap-[8px] transition-colors duration-300 hover:text-ink">{t(l)}<ArrowUpRight size={14} strokeWidth={2.5} /></a></li>)}
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-[1320px] border-b border-line px-4 py-4 text-[12px] uppercase text-muted md:h-[125px] md:px-[24px] md:py-0 md:pt-[56px]">
        <span className="mr-[100px]">© 2026</span><span>{t("All rights reserved · Nodewell Labs")}</span>
      </div>
      <div className="gridlines relative mx-auto h-[110px] max-w-[1320px] overflow-hidden border-b border-line md:h-[392px]">
        <span className="absolute left-[16px] top-[18px] h-[12px] w-[12px] bg-accent" /><span className="absolute right-[16px] top-[18px] h-[12px] w-[12px] bg-accent" />
        <span className="absolute bottom-[18px] left-[16px] h-[12px] w-[12px] bg-accent" /><span className="absolute bottom-[18px] right-[16px] h-[12px] w-[12px] bg-accent" />
        <p className="flicker absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-pixel text-[46px] leading-none tracking-[-0.06em] text-ink2 md:text-[150px]" aria-hidden="true">Nodewell</p>
      </div>
      <div className="h-[24px] md:h-[60px]" />
    </footer>
  );
}

export default function App() {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    try { if (localStorage.getItem("lang") === "zh") setLangState("zh"); } catch { /* storage blocked */ }
  }, []);
  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("lang", l); } catch { /* storage blocked */ }
  };
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh" ? ZH["Nodewell Labs — Funding the Frontier"] : "Nodewell Labs — Funding the Frontier";
  }, [lang]);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.1 });
    let id = 0;
    const raf = (time: number) => { lenis.raf(time); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); };
  }, []);
  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <div className="page-zoom relative min-h-screen overflow-x-clip bg-page font-mono text-ink">
        <Nav />
        <Hero />
        <FounderFuel />
        <ProgramTitle />
        <ProgramDetail />
        <Portfolio />
        <Press />
        <FounderNotes />
        <Crew />
        <Faq />
        <Journal />
        <Footer />
      </div>
    </LangContext.Provider>
  );
}
