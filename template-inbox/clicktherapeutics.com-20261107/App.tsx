/* index.css
@import url("https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500&family=Noto+Sans+SC:wght@400;500&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter Tight", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-ink: #000000;
  --color-charcoal: #222222;
  --color-mist: #f4f4f4;
  --color-mist-2: #e9e9e9;
  --color-mint: #5ff8c1;
  --color-sky: #accff9;
}
html { background: #ffffff; color: #000000; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
body { margin: 0; font-family: "Inter Tight", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif; font-weight: 500; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] .display { line-height: 1.12 !important; }
@media (min-width: 768px) { html[lang="zh-CN"] .display { font-size: 88px; line-height: 92px !important; } }
html[lang="zh-CN"] h2, html[lang="zh-CN"] .lead { line-height: 1.3 !important; text-wrap: balance; }
html[lang="zh-CN"] p { text-wrap: pretty; }
.cta-fill { background: linear-gradient(#222222 50%, transparent 0) 0 0 / 100% 200%; color: #ffffff; transition: background-position .3s cubic-bezier(.87,0,.13,1), color .3s cubic-bezier(.87,0,.13,1); }
.cta-fill:hover { background-position: 0 100%; color: #000000; }
.chip-sky { background: linear-gradient(#accff9 50%, #222222 0) 0 0 / 100% 200%; transition: background-position .3s cubic-bezier(.87,0,.13,1), color .3s cubic-bezier(.87,0,.13,1); }
.chip-mist { background: linear-gradient(#f4f4f4 50%, #000000 0) 0 0 / 100% 200%; transition: background-position .3s cubic-bezier(.87,0,.13,1), color .3s cubic-bezier(.87,0,.13,1); }
.chip-sky:hover, .chip-mist:hover { background-position: 0 100%; color: #ffffff; }
.lang-opt { height: 28px; min-width: 36px; padding: 0 8px; border-radius: 6px; font-size: 13px; font-weight: 400; line-height: 1; color: #000000; transition: background-color .3s, color .3s; }
.lang-opt[aria-pressed="true"] { background: #000000; color: #ffffff; }
.dotted { text-decoration: underline dotted; text-decoration-thickness: 4px; text-underline-offset: 10px; cursor: help; }
.art-rings { background: repeating-radial-gradient(circle at 34% 112%, #5ff8c1 0 2px, transparent 2px 5px), repeating-radial-gradient(circle at 92% -8%, #ffffff 0 1.5px, transparent 1.5px 4px), #accff9; }
.art-stripes { background: repeating-linear-gradient(-45deg, #5ff8c1 0 9px, #ffffff 9px 16px, #accff9 16px 25px, #ffffff 25px 32px); }
.art-burst { background: repeating-conic-gradient(from 0deg at 42% 64%, #5ff8c1 0 1.6deg, #ffffff 1.6deg 2.4deg, #accff9 2.4deg 4deg, #ffffff 4deg 4.8deg); }
.stripe-block { background: repeating-linear-gradient(-16deg, #5ff8c1 0 2px, transparent 2px 7px); clip-path: polygon(0 0, 62% 0, 100% 14%, 74% 100%, 0 72%); }
.stripe-bars { background: repeating-linear-gradient(0deg, #ffffff 0 2px, transparent 2px 7px); }
.moire-spin { transform-box: view-box; animation: moire-spin 160s linear infinite; }
.moire-drift { transform-box: view-box; animation: moire-drift 24s ease-in-out infinite alternate; }
.moire-paused .moire-spin, .moire-paused .moire-drift { animation-play-state: paused; }
@keyframes moire-spin { to { transform: rotate(360deg); } }
@keyframes moire-drift { from { transform: rotate(-3deg); } to { transform: rotate(3deg); } }
@keyframes rise { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
.rise { animation: rise .8s cubic-bezier(.22,1,.36,1) both; }
.slide-l { transform: translateX(-60%); transition: transform 1.2s cubic-bezier(.87,0,.13,1); }
.slide-r { transform: translateX(60%); transition: transform 1.2s cubic-bezier(.87,0,.13,1); }
.slide-panel { transform: translateX(-100%); transition: transform 1s cubic-bezier(.87,0,.13,1); }
.fade-in { opacity: 0; transition: opacity .4s ease, background-color .3s ease; }
.slide-x { opacity: 0; transform: translateX(100px); transition: opacity .6s ease, transform .6s cubic-bezier(.22,1,.36,1); }
.reveal { opacity: 0; transform: translateY(24px); transition: opacity .7s ease, transform .7s cubic-bezier(.22,1,.36,1); }
.in.slide-l, .in.slide-r, .in.slide-panel, .in.reveal, .in.slide-x { transform: none; opacity: 1; }
.in.fade-in { opacity: 1; }
.track { scrollbar-width: none; } .track::-webkit-scrollbar { display: none; }
.faq-a { grid-template-rows: 0fr; }
.faq.open .faq-a { grid-template-rows: 1fr; }
.faq.open .faq-chev { transform: rotate(180deg); }
#site-header { transition: transform .4s cubic-bezier(.87,0,.13,1), background-color .3s ease; }
#site-header.is-solid { background-color: #ffffff; }
#site-header.is-hidden { transform: translateY(-100%); }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
  .slide-l, .slide-r, .slide-panel, .fade-in, .slide-x, .reveal { opacity: 1; transform: none; }
}
*/
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, BookOpen, BriefcaseMedical, Calendar, ChevronDown, ChevronLeft, ChevronRight, House, Menu, Pause, Play, Timer, X } from "lucide-react";

// ---------- i18n ----------
type Lang = "en" | "zh";
type T = (s: string) => string;
const ZH: Record<string, string> = {
  "Lumenroot · Where research becomes software": "Lumenroot · 让研究变成软件",
  "Lumenroot home": "Lumenroot 首页",
  "Platform": "平台",
  "Programs": "项目",
  "Companion": "伴随项目",
  "Insights": "洞察",
  "About": "关于我们",
  "Partner with us": "与我们合作",
  "What's new?": "最新动态",
  "Language": "语言",
  "Open menu": "打开菜单",
  "Close menu": "关闭菜单",
  "Where": "让",
  "research": "研究",
  "becomes": "变成",
  "software.": "软件。",
  "Programs built from research.": "源自研究的数字项目，",
  "Delivered on your phone.": "装进你的手机，",
  "Guided by your care team.": "由你的医护团队指导。",
  "Lumenroot builds prescription-grade software that helps people follow their care plans": "Lumenroot 打造处方级软件，帮助人们在",
  "between visits": "两次就诊之间",
  ". Working where behavioural science meets product design, we pair clinical rigour with the craft of great apps to open a new channel for everyday care.": "也能跟上自己的护理计划。我们站在行为科学与产品设计的交汇处，把临床的严谨和好应用的手艺结合起来，为日常护理开辟一条新通道。",
  "Care that continues outside the clinic": "走出诊室也不中断的照护",
  "Read more about us": "进一步了解我们",
  "Digital programs, built for real routines.": "数字项目，贴合真实的日常。",
  "We design, study and bring to market software programs that clinicians can prescribe for people whose needs are still underserved.": "我们设计、研究并推出可由临床医生开具的软件项目，服务那些需求仍未被满足的人。",
  "See the programs on our platform": "查看平台上的项目",
  "9:41": "9:41",
  "What's next": "接下来",
  "This week": "本周",
  "Guided Lesson": "引导课程",
  "~6 min": "约 6 分钟",
  "Focus Drill": "专注练习",
  "~15 min": "约 15 分钟",
  "Suggested": "建议",
  "1 activity a day": "每天 1 项",
  "Rhythm": "节奏",
  "5 sessions a week": "每周 5 次",
  "Length": "周期",
  "8 weeks": "8 周",
  "Notes": "说明",
  "Each week mixes short lessons with hands-on drills.": "每周穿插简短课程和动手练习。",
  "Home": "首页",
  "My Plan": "我的计划",
  "Learn": "学习",
  "Toolkit": "工具箱",
  "Program screen on a phone": "手机上的项目界面",
  "Care plans just gained a software layer: Companion Programs.": "护理计划多了一层软件：伴随项目。",
  "Companion programs pair an app with an existing prescription, adding structure, reminders and coaching around the medicine a person already takes.": "伴随项目把一款应用和现有处方配在一起，围绕患者正在使用的药物，补上节奏安排、提醒和辅导。",
  "Discover Companion": "了解伴随项目",
  "Pause animation": "暂停动画",
  "Play animation": "播放动画",
  "One shared platform. Many ways to support care.": "一个共享平台，多种方式支持照护。",
  "Our modular platform approaches a condition from several directions at once, combining established behavioural methods with our own engagement engine to deliver programs designed around daily life.": "我们的模块化平台从多个方向同时切入同一种病症，把成熟的行为方法和自研的参与度引擎结合起来，交付围绕日常生活设计的项目。",
  "Learn more about our platform": "进一步了解平台",
  "Latest at Lumenroot": "Lumenroot 最新",
  "View all": "查看全部",
  "Previous": "上一组",
  "Next": "下一组",
  "Research": "研究",
  "Design": "设计",
  "Sleep": "睡眠",
  "Digital Programs": "数字项目",
  "Policy": "政策",
  "Regulation": "监管",
  "Industry": "行业",
  "News": "新闻",
  "AI": "AI",
  "Culture": "文化",
  "Why the prescriptions of tomorrow may ship with an app": "为什么未来的处方可能附带一款应用",
  "The same design patterns that keep us scrolling can be turned toward healthier daily habits": "让我们停不下来的设计手法，也能用来养成更健康的日常习惯",
  "Software layers for medicine: what a companion program adds": "给药物加一层软件：伴随项目带来了什么",
  "Smarter medicines are coming. Here is how software fits in.": "更聪明的药物正在到来，软件会站在哪里",
  "Could new guidance unlock software-paired therapies?": "新指南能否为软件配套疗法打开大门？",
  "Reading the new draft guidance on software labelling": "解读软件标签的新版征求意见稿",
  "The real economics of prescribed digital programs": "处方数字项目背后真实的经济账",
  "Lumenroot opens its second research studio in Lisbon": "Lumenroot 在里斯本开设第二间研究工作室",
  "How we use machine learning to personalise program pacing": "我们如何用机器学习调整每个人的项目节奏",
  "Ten years of building software that sits beside medicine": "十年来，我们一直在做陪在药物身边的软件",
  "By Mara Ellison": "作者 Mara Ellison",
  "By Theo Brandt": "作者 Theo Brandt",
  "By Lena Voss": "作者 Lena Voss",
  "Founder & CEO": "创始人兼 CEO",
  "Chief Science Officer": "首席科学官",
  "Head of Clinical Design": "临床设计负责人",
  "Portrait of Mara Ellison": "Mara Ellison 的头像",
  "Portrait of Theo Brandt": "Theo Brandt 的头像",
  "Portrait of Lena Voss": "Lena Voss 的头像",
  "Recent publications": "近期论文",
  "Insomnia": "失眠",
  "Steady": "Steady",
  "Peer-reviewed": "同行评审",
  "Headache": "头痛",
  "Patient voice": "患者心声",
  "Oncology": "肿瘤",
  "Method": "方法",
  "A smartphone-delivered program for sleep routines in adults: a randomized feasibility study": "通过智能手机提供的成人睡眠作息项目：一项随机可行性研究",
  "Design and engagement analysis of a companion app used alongside standard care for low mood": "与常规护理配合使用的情绪低落伴随应用：设计与参与度分析",
  "Pooled usability findings from two trials of a digital diary for headache tracking": "头痛记录数字日记两项试验的可用性汇总结果",
  "What people want from prescribed apps: interviews with forty program users": "人们希望处方应用是什么样：对四十位项目用户的访谈",
  "Engagement, retention and safety reporting in a twelve-week digital program": "十二周数字项目中的参与度、留存与安全报告",
  "Feasibility of a digital support program during cancer care: a pilot protocol": "癌症治疗期间数字支持项目的可行性：一项先导研究方案",
  "A randomized pilot of game-based attention exercises delivered on tablets": "平板电脑上的游戏化注意力练习：一项随机先导试验",
  "A digital companion as an add-on to usual care: trial design and rationale": "作为常规护理补充的数字伴随工具：试验设计与依据",
  "First-in-class software for headache diaries: methods for a real-world study": "首创的头痛日记软件：一项真实世界研究的方法",
  "Building and maintaining a digital working alliance between users and an app": "在用户与应用之间建立并维持数字工作联盟",
  "By Okafor et al.": "Okafor 等",
  "By Lindqvist et al.": "Lindqvist 等",
  "By Haddad et al.": "Haddad 等",
  "By Moreau et al.": "Moreau 等",
  "By Tanaka et al.": "Tanaka 等",
  "By Brennan et al.": "Brennan 等",
  "By Silva et al.": "Silva 等",
  "By Novak et al.": "Novak 等",
  "By Adeyemi et al.": "Adeyemi 等",
  "By Kowalski et al.": "Kowalski 等",
  "Collaborators": "合作伙伴",
  "By teaming up with partners who bring complementary strengths, we are opening a new chapter for everyday care.": "我们与各有所长的伙伴携手，为日常照护翻开新的一章。",
  "Partnering on:": "合作项目：",
  "Averoth logo": "Averoth 标志",
  "Brightmoor Pharma logo": "Brightmoor Pharma 标志",
  "Calder & Wynn logo": "Calder & Wynn 标志",
  "Norvale Health logo": "Norvale Health 标志",
  "Contact": "联系我们",
  "Join us as we raise the standard of everyday care with software people can rely on.": "加入我们，用值得信赖的软件抬高日常照护的标准。",
  "Join us": "加入我们",
  "Q&A": "问答",
  "Browse the glossary": "查看术语表",
  "Stay in the loop": "随时掌握",
  "with news and updates": "新闻与动态",
  "Enter your email address": "输入你的邮箱地址",
  "Subscribe": "订阅",
  "By subscribing you agree to receive email updates from Lumenroot.": "订阅即表示你同意接收 Lumenroot 的邮件动态。",
  "For more information, see our privacy policy": "详情请见我们的隐私政策",
  "here.": "点此查看。",
  "About us": "关于我们",
  "Publications": "论文",
  "Terms of use": "使用条款",
  "Privacy policy": "隐私政策",
  "Team": "团队",
  "Our programs": "我们的项目",
  "Press": "媒体",
  "Glossary": "术语表",
  "Careers": "加入团队",
  "Contact us:": "联系方式：",
  "Follow our news": "关注我们",
  "LinkedIn": "LinkedIn",
  "Instagram": "Instagram",
  "Facebook": "Facebook",
  "X": "X",
  "Therapeutics": "Therapeutics",
  "© 2026 Lumenroot Therapeutics, Inc. Fictional company; programs shown are illustrative and not medical advice.": "© 2026 Lumenroot Therapeutics, Inc. 虚构公司；页面中的项目仅作示意，不构成医疗建议。",
  "Close news": "关闭新闻",
  "Read more": "阅读全文",
  "View what's new at Lumenroot": "查看 Lumenroot 最新动态",
  "Lumenroot opens enrolment for its LR-210 sleep routine study": "Lumenroot 开放 LR-210 睡眠作息研究的报名",
  "Lumenroot and Brightmoor Pharma announce a multi-year research partnership": "Lumenroot 与 Brightmoor Pharma 宣布多年研究合作",
  "Lumenroot joins a public working group on software labelling": "Lumenroot 加入软件标签公共工作组",
  "News | 10.02.2026": "新闻 | 10.02.2026",
  "News | 08.19.2026": "新闻 | 08.19.2026",
  "News | 06.30.2026": "新闻 | 06.30.2026",
  "Show news 1": "显示第 1 条新闻",
  "Show news 2": "显示第 2 条新闻",
  "Show news 3": "显示第 3 条新闻",
  "What is a prescription digital program?": "什么是处方数字项目？",
  "Software that a clinician can recommend or prescribe as part of a care plan, used by the person on their own phone.": "由临床医生推荐或开具、纳入护理计划的软件，患者在自己的手机上使用。",
  "What does the Companion offering include?": "伴随项目包含哪些内容？",
  "An app paired with an existing medicine that adds structure, reminders and coaching around it.": "一款与现有药物配套的应用，围绕用药补上节奏安排、提醒和辅导。",
  "How is a companion program different from a wellness app?": "伴随项目和健康类应用有什么不同？",
  "It is built and studied with clinical teams and sits inside a care plan rather than replacing one.": "它与临床团队一起打造和研究，是护理计划的一部分，而不是替代它。",
  "What is software labelling guidance?": "什么是软件标签指南？",
  "Draft rules describing how software that accompanies a medicine can be described on its label.": "一份征求意见稿，规定随药物提供的软件可以怎样写进药品标签。",
  "How can pharma partners work with Lumenroot?": "药企伙伴可以怎样与 Lumenroot 合作？",
  "We co-design programs around a partner's medicine, from early research through launch.": "我们围绕伙伴的药物共同设计项目，从早期研究一直到上市。",
  "What do clinicians see in the platform?": "临床医生在平台上能看到什么？",
  "A summary of program activity that the person has chosen to share.": "患者自愿分享的项目使用概况。",
  "How is personal data handled?": "个人数据如何处理？",
  "Data is encrypted, kept to the minimum needed and never sold. People can export or delete it at any time.": "数据全程加密，只保留必要部分，绝不出售；用户随时可以导出或删除。",
  "Who owns the software IP in a partnership?": "合作中软件知识产权归谁？",
  "Each agreement sets this out; typically we keep the platform and co-own program-specific work.": "每份协议都会写明；通常平台归我们，针对具体项目的成果双方共有。"
};
const TITLE = "Lumenroot · Where research becomes software";
const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try { return localStorage.getItem("lang") === "zh" ? "zh" : "en"; } catch { return "en"; }
  });
  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("lang", l); } catch { /* storage blocked */ }
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh" ? ZH[TITLE] : TITLE;
  }, [lang]);
  const value = useMemo(() => ({ lang, setLang }), [lang, setLang]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}
function useT(): T {
  const { lang } = useContext(LangContext);
  return useCallback((s: string) => (lang === "zh" ? ZH[s] ?? s : s), [lang]);
}

// ---------- data ----------
const NAV = [
  "Platform",
  "Programs",
  "Companion",
  "Insights",
  "About"
];
const HERO_LINES = [
  "Where",
  "research",
  "becomes",
  "software."
];
const TAGLINE = [
  "Programs built from research.",
  "Delivered on your phone.",
  "Guided by your care team."
];
const INTRO = { a: "Lumenroot builds prescription-grade software that helps people follow their care plans", u: "between visits", b: ". Working where behavioural science meets product design, we pair clinical rigour with the craft of great apps to open a new channel for everyday care.", tip: "Care that continues outside the clinic" };
type Art = "rings" | "stripes" | "burst" | null;
const AUTHORS = [
  {
    "name": "Mara Ellison",
    "role": "Founder & CEO",
    "pic": 1027
  },
  {
    "name": "Theo Brandt",
    "role": "Chief Science Officer",
    "pic": 1005
  },
  {
    "name": "Lena Voss",
    "role": "Head of Clinical Design",
    "pic": 64
  }
];
const LATEST: { art: Art; date: string; tags: string[]; title: string; author?: number }[] = [
  {
    "art": "rings",
    "date": "06.12.2026",
    "tags": [
      "Research",
      "Companion"
    ],
    "title": "Why the prescriptions of tomorrow may ship with an app"
  },
  {
    "art": null,
    "date": "05.28.2026",
    "tags": [
      "Design",
      "Sleep",
      "Digital Programs"
    ],
    "title": "The same design patterns that keep us scrolling can be turned toward healthier daily habits"
  },
  {
    "art": "stripes",
    "date": "05.02.2026",
    "tags": [
      "Companion",
      "Platform"
    ],
    "title": "Software layers for medicine: what a companion program adds",
    "author": 0
  },
  {
    "art": null,
    "date": "04.18.2026",
    "tags": [
      "Policy"
    ],
    "title": "Smarter medicines are coming. Here is how software fits in.",
    "author": 1
  },
  {
    "art": null,
    "date": "03.30.2026",
    "tags": [
      "Policy",
      "Companion"
    ],
    "title": "Could new guidance unlock software-paired therapies?",
    "author": 2
  },
  {
    "art": "burst",
    "date": "03.11.2026",
    "tags": [
      "Regulation"
    ],
    "title": "Reading the new draft guidance on software labelling",
    "author": 1
  },
  {
    "art": null,
    "date": "02.20.2026",
    "tags": [
      "Industry"
    ],
    "title": "The real economics of prescribed digital programs",
    "author": 0
  },
  {
    "art": null,
    "date": "01.29.2026",
    "tags": [
      "News"
    ],
    "title": "Lumenroot opens its second research studio in Lisbon"
  },
  {
    "art": "rings",
    "date": "01.08.2026",
    "tags": [
      "AI",
      "Platform"
    ],
    "title": "How we use machine learning to personalise program pacing",
    "author": 2
  },
  {
    "art": null,
    "date": "12.15.2025",
    "tags": [
      "Culture"
    ],
    "title": "Ten years of building software that sits beside medicine",
    "author": 0
  }
];
const PUBS = [
  {
    "date": "09.22.2026",
    "tags": [
      "Insomnia",
      "Digital Programs",
      "LR-210"
    ],
    "title": "A smartphone-delivered program for sleep routines in adults: a randomized feasibility study",
    "by": "Okafor"
  },
  {
    "date": "09.03.2026",
    "tags": [
      "LR-204",
      "Steady",
      "Peer-reviewed"
    ],
    "title": "Design and engagement analysis of a companion app used alongside standard care for low mood",
    "by": "Lindqvist"
  },
  {
    "date": "07.16.2026",
    "tags": [
      "LR-188",
      "Headache"
    ],
    "title": "Pooled usability findings from two trials of a digital diary for headache tracking",
    "by": "Haddad"
  },
  {
    "date": "06.02.2026",
    "tags": [
      "Patient voice"
    ],
    "title": "What people want from prescribed apps: interviews with forty program users",
    "by": "Moreau"
  },
  {
    "date": "04.21.2026",
    "tags": [
      "LR-204"
    ],
    "title": "Engagement, retention and safety reporting in a twelve-week digital program",
    "by": "Tanaka"
  },
  {
    "date": "03.09.2026",
    "tags": [
      "Oncology"
    ],
    "title": "Feasibility of a digital support program during cancer care: a pilot protocol",
    "by": "Brennan"
  },
  {
    "date": "01.27.2026",
    "tags": [
      "LR-156"
    ],
    "title": "A randomized pilot of game-based attention exercises delivered on tablets",
    "by": "Silva"
  },
  {
    "date": "12.10.2025",
    "tags": [
      "LR-204"
    ],
    "title": "A digital companion as an add-on to usual care: trial design and rationale",
    "by": "Novak"
  },
  {
    "date": "10.18.2025",
    "tags": [
      "LR-188"
    ],
    "title": "First-in-class software for headache diaries: methods for a real-world study",
    "by": "Adeyemi"
  },
  {
    "date": "08.05.2025",
    "tags": [
      "Method"
    ],
    "title": "Building and maintaining a digital working alliance between users and an app",
    "by": "Kowalski"
  }
];
const PARTNERS = [
  {
    "name": "Averoth",
    "mark": "blob",
    "code": "LR-204"
  },
  {
    "name": "Brightmoor Pharma",
    "mark": "sun",
    "code": "LR-188"
  },
  {
    "name": "Calder & Wynn",
    "mark": "serif",
    "code": "LR-210"
  },
  {
    "name": "Norvale Health",
    "mark": "wave",
    "code": "LR-156"
  }
];
const WORDMARKS: Record<string, string> = {
  "blob": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 90\"><path d=\"M22 14c14-6 32 0 34 15 2 13-9 21-19 24-5 1-7 5-6 10 1 6-7 9-11 4C10 55 4 46 4 35 4 25 11 18 22 14z\" fill=\"#000\"/><circle cx=\"25\" cy=\"78\" r=\"6\" fill=\"#000\"/><text x=\"72\" y=\"64\" font-family=\"Helvetica, Arial, sans-serif\" font-size=\"40\" font-weight=\"300\" fill=\"#000\">Averoth</text></svg>",
  "sun": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 90\"><circle cx=\"40\" cy=\"45\" r=\"31\" fill=\"none\" stroke=\"#000\" stroke-width=\"3\"/><g stroke=\"#000\" stroke-width=\"3\"><path d=\"M26 68V44M33 72V36M40 74V24M47 72V36M54 68V44\"/></g><text x=\"86\" y=\"40\" font-family=\"Georgia, serif\" font-size=\"27\" fill=\"#000\">Brightmoor</text><text x=\"86\" y=\"72\" font-family=\"Georgia, serif\" font-size=\"27\" fill=\"#000\">Pharma</text></svg>",
  "serif": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 90\"><text x=\"130\" y=\"52\" text-anchor=\"middle\" font-family=\"Georgia, serif\" font-style=\"italic\" font-size=\"38\" fill=\"#000\">Calder &amp; Wynn</text><path d=\"M60 68h140\" stroke=\"#000\" stroke-width=\"2\"/><text x=\"130\" y=\"84\" text-anchor=\"middle\" font-family=\"Helvetica, Arial, sans-serif\" font-size=\"11\" letter-spacing=\"4\" fill=\"#000\">LIFE SCIENCES</text></svg>",
  "wave": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 90\"><g fill=\"none\" stroke=\"#000\" stroke-width=\"4\" stroke-linecap=\"round\"><path d=\"M6 34c8-8 16-8 24 0s16 8 24 0\"/><path d=\"M6 48c8-8 16-8 24 0s16 8 24 0\"/><path d=\"M6 62c8-8 16-8 24 0s16 8 24 0\"/></g><text x=\"68\" y=\"58\" font-family=\"Helvetica, Arial, sans-serif\" font-size=\"30\" font-weight=\"700\" fill=\"#000\">Norvale</text><text x=\"190\" y=\"58\" font-family=\"Helvetica, Arial, sans-serif\" font-size=\"30\" font-weight=\"300\" fill=\"#000\">Health</text></svg>"
};
const FAQ: [string, string][] = [
  [
    "What is a prescription digital program?",
    "Software that a clinician can recommend or prescribe as part of a care plan, used by the person on their own phone."
  ],
  [
    "What does the Companion offering include?",
    "An app paired with an existing medicine that adds structure, reminders and coaching around it."
  ],
  [
    "How is a companion program different from a wellness app?",
    "It is built and studied with clinical teams and sits inside a care plan rather than replacing one."
  ],
  [
    "What is software labelling guidance?",
    "Draft rules describing how software that accompanies a medicine can be described on its label."
  ],
  [
    "How can pharma partners work with Lumenroot?",
    "We co-design programs around a partner's medicine, from early research through launch."
  ],
  [
    "What do clinicians see in the platform?",
    "A summary of program activity that the person has chosen to share."
  ],
  [
    "How is personal data handled?",
    "Data is encrypted, kept to the minimum needed and never sold. People can export or delete it at any time."
  ],
  [
    "Who owns the software IP in a partnership?",
    "Each agreement sets this out; typically we keep the platform and co-own program-specific work."
  ]
];
const NEWS: [string, string][] = [
  [
    "News | 10.02.2026",
    "Lumenroot opens enrolment for its LR-210 sleep routine study"
  ],
  [
    "News | 08.19.2026",
    "Lumenroot and Brightmoor Pharma announce a multi-year research partnership"
  ],
  [
    "News | 06.30.2026",
    "Lumenroot joins a public working group on software labelling"
  ]
];
const FOOT_LINKS = [
  "About us",
  "Companion",
  "Insights",
  "Press",
  "Publications",
  "Platform",
  "Our programs",
  "Contact",
  "Terms of use",
  "Team",
  "Research",
  "Glossary",
  "Privacy policy",
  "Careers"
];
const EMAILS = [
  "hello@lumenroot.example",
  "partners@lumenroot.example",
  "press@lumenroot.example",
  "investors@lumenroot.example"
];
const SOCIAL: [string, string][] = [
  [
    "LinkedIn",
    "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"
  ],
  [
    "Instagram",
    "M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.9 5.9 0 0 0-2.13 1.38A5.9 5.9 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.72 1.46 1.38 2.13a5.9 5.9 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.9 5.9 0 0 0 2.13-1.38 5.9 5.9 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.9 5.9 0 0 0-1.38-2.13A5.9 5.9 0 0 0 19.86.63C19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z"
  ],
  [
    "Facebook",
    "M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07z"
  ],
  [
    "X",
    "M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93zm-1.29 19.5h2.04L6.48 3.24H4.3l13.31 17.41z"
  ]
];
const ART_CLASS = { rings: "art-rings", stripes: "art-stripes", burst: "art-burst" } as const;
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

// ---------- shared pieces ----------
function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" aria-hidden="true" className={className}>
      <circle cx="24" cy="24" r="22.75" strokeWidth="2.5" />
      <path d="M16 12v17.5a5.5 5.5 0 0 0 5.5 5.5H33" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M24.5 12v11.5c0 4 2.6 6.5 6.5 6.5" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="32" cy="14.5" r="2.4" fill="currentColor" stroke="none" />
    </svg>
  );
}
function PrimaryButton({ label, className = "" }: { label: string; className?: string }) {
  const t = useT();
  return (
    <a href="#" className={`cta-fill inline-flex h-[43px] items-center gap-2 rounded-md border border-charcoal px-[11px] text-[16px] font-medium leading-none ${className}`}>
      <span>{t(label)}</span>
      <ArrowUpRight size={16} />
    </a>
  );
}
function Tag({ children }: { children: string }) {
  const t = useT();
  return <span className="rounded-[4px] border border-charcoal px-[5px] py-[3px] text-[14px] leading-[1.15]">{t(children)}</span>;
}
function Meta({ date, tags }: { date: string; tags: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-2">
      <span className="text-[14px] leading-[1.15]">{date}</span>
      <span className="mx-2 h-4 w-px bg-black" />
      {tags.map((tg) => <Tag key={tg}>{tg}</Tag>)}
    </div>
  );
}
function ArrowButtons({ onPrev, onNext }: { onPrev: () => void; onNext: () => void }) {
  const t = useT();
  const cls = "grid size-10 place-items-center rounded-full bg-charcoal text-white transition-colors duration-300 hover:bg-black";
  return (
    <>
      <button type="button" aria-label={t("Previous")} onClick={onPrev} className={cls}><ChevronLeft size={18} /></button>
      <button type="button" aria-label={t("Next")} onClick={onNext} className={cls}><ChevronRight size={18} /></button>
    </>
  );
}
function useTrack(gap: number) {
  const ref = useRef<HTMLDivElement>(null);
  const step = (dir: number) => {
    const track = ref.current;
    const first = track?.firstElementChild as HTMLElement | null;
    if (track && first) track.scrollBy({ left: dir * (first.getBoundingClientRect().width + gap) });
  };
  return { ref, prev: () => step(-1), next: () => step(1) };
}

// Reveal: adds `in` to every scroll-revealed element the first time it enters the viewport
function useRevealAll() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -80px 0px" },
    );
    document.querySelectorAll(".reveal, .slide-l, .slide-r, .slide-panel, .fade-in, .slide-x").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

// ---------- moire ----------
function spokes(x: number, y: number, R: number) {
  let d = "";
  for (let i = 0; i < 180; i++) {
    const a = (i / 180) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
    d += `M${(x + c * 70).toFixed(1)} ${(y + s * 70).toFixed(1)}L${(x + c * R).toFixed(1)} ${(y + s * R).toFixed(1)}`;
  }
  return d;
}
let moireId = 0;
function Moire({ bg, a, b, ring, cx, cy, w, h }: { bg: string; a: string; b: string; ring: string; cx: number; cy: number; w: number; h: number }) {
  const id = useMemo(() => `moire-glow-${moireId++}`, []);
  const R = Math.hypot(w, h) * 1.2;
  const rings = useMemo(() => { const r: number[] = []; for (let v = 40; v < R * 0.6; v += 10) r.push(v); return r; }, [R]);
  return (
    <svg className="moire absolute inset-0 size-full" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor="#ffffff" stopOpacity=".85" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {bg !== "transparent" && <rect width={w} height={h} fill={bg} />}
      <path d={spokes(cx, cy, R)} stroke={a} strokeWidth={3.4} fill="none" />
      <g className="moire-spin" style={{ transformOrigin: `${cx + 26}px ${cy + 64}px` }}>
        <path d={spokes(cx + 26, cy + 64, R)} stroke={b} strokeWidth={3.4} fill="none" />
      </g>
      <g className="moire-drift" style={{ transformOrigin: `${cx}px ${cy}px` }} fill="none" stroke={ring} strokeWidth={2} opacity={0.55}>
        {rings.map((r) => <circle key={r} cx={cx} cy={cy} r={r} />)}
      </g>
      <circle cx={cx} cy={cy} r={230} fill={`url(#${id})`} />
    </svg>
  );
}

// ---------- sections ----------
function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div role="group" aria-label={t("Language")} className="lang flex items-center gap-0.5 rounded-lg bg-mist p-0.5">
      <button type="button" className="lang-opt" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
      <button type="button" className="lang-opt" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>中文</button>
    </div>
  );
}

function Header() {
  const t = useT();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 10);
      setHidden(y > 400 && y > last);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const cls = ["fixed inset-x-0 top-0 z-50 h-[72px] border-b border-black", solid || open ? "is-solid" : "", hidden && !open ? "is-hidden" : ""].join(" ");
  return (
    <header id="site-header" className={cls}>
      <div className="flex h-full items-center justify-between gap-4 px-5">
        <div className="flex items-center gap-8">
          <a href="#" aria-label={t("Lumenroot home")} className="text-black"><Logo className="size-[45px]" /></a>
          <nav className="hidden items-center gap-8 lg:flex">
            {NAV.map((n) => (
              <a key={n} href="#" className="group flex items-center gap-1 text-[14px] leading-[1.15]">
                <span className="size-[10px] rounded-full border border-black transition-colors duration-300 group-hover:bg-black" />
                {t(n)}
              </a>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-2.5">
          <LanguageSwitch />
          <a href="#" className="chip-sky hidden h-10 items-center rounded-lg p-3 text-[14px] leading-[1.15] lg:inline-flex">{t("Partner with us")}</a>
          <a href="#" className="chip-mist inline-flex h-10 items-center rounded-lg p-3 text-[14px] leading-[1.15]">{t("What's new?")}</a>
          <button type="button" aria-label={t(open ? "Close menu" : "Open menu")} aria-expanded={open} onClick={() => setOpen((o) => !o)} className="grid size-10 place-items-center rounded-full bg-mist lg:hidden">
            <Menu size={20} />
          </button>
        </div>
      </div>
      {open && (
        <div className="border-b border-black bg-white px-5 pb-6 pt-2 lg:hidden">
          {NAV.map((n) => <a key={n} href="#" className="block border-b border-black/30 py-4 text-[24px] leading-[1.2]">{t(n)}</a>)}
          <a href="#" className="chip-sky mt-6 inline-flex h-10 items-center rounded-lg p-3 text-[14px] leading-[1.15]">{t("Partner with us")}</a>
        </div>
      )}
    </header>
  );
}

const rise = (delay: number) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: EASE_OUT } });

function Hero() {
  const t = useT();
  return (
    <section id="hero" className="relative overflow-hidden md:h-[960px]">
      <div className="relative z-10 px-4 pb-8 pt-[110px] md:px-5 md:pt-[86px]">
        <div className="display text-[52px] font-medium leading-[0.92] md:text-[100px] md:leading-[88px]">
          {HERO_LINES.map((l, i) => (
            <motion.span key={l} {...rise(0.05 + i * 0.1)} className={`block ${i === 3 ? "pl-[90px] md:pl-[180px]" : ""}`}>{t(l)}</motion.span>
          ))}
        </div>
      </div>
      <div className="relative h-[530px] overflow-hidden md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-1/2">
        <Moire bg="#ffffff" a="#5ff8c1" b="#accff9" ring="#ffffff" cx={370} cy={486} w={720} h={960} />
      </div>
      <div className="relative z-10 flex items-center justify-center px-4 py-3 md:absolute md:left-[300px] md:top-[455px] md:justify-start md:p-0">
        <motion.h1 {...rise(0.5)} className="text-center text-[14px] font-medium leading-[1.15] md:text-right">
          {TAGLINE.map((l) => <span key={l} className="block">{t(l)}</span>)}
        </motion.h1>
        <span className="ml-1.5 hidden h-px w-[590px] bg-black md:block" />
        <span className="hidden size-1.5 rounded-full bg-black md:block" />
      </div>
    </section>
  );
}

function Intro() {
  const t = useT();
  return (
    <div id="intro" className="border-b border-black/30 px-4 py-12 md:px-5">
      <div className="reveal">
        <p className="text-[32px] font-medium leading-[1.1] md:text-[62px] md:leading-[1.02]">
          {t(INTRO.a)} <span className="dotted" title={t(INTRO.tip)}>{t(INTRO.u)}</span>{t(INTRO.b)}
        </p>
      </div>
      <PrimaryButton label="Read more about us" className="mt-8" />
    </div>
  );
}

function Phone() {
  const t = useT();
  const rows: [string, string][] = [["Suggested", "1 activity a day"], ["Rhythm", "5 sessions a week"], ["Length", "8 weeks"]];
  const tiles: [string, string, string][] = [["art-rings", "Guided Lesson", "~6 min"], ["art-stripes", "Focus Drill", "~15 min"]];
  const tabs = [[House, "Home"], [Calendar, "My Plan"], [BookOpen, "Learn"], [BriefcaseMedical, "Toolkit"]] as const;
  return (
    <div role="img" aria-label={t("Program screen on a phone")} className="relative h-[560px] w-[272px] shrink-0 rounded-[44px] border-[7px] border-[#1a1a1a] bg-white p-[6px]">
      <div className="absolute left-1/2 top-[8px] h-[22px] w-[86px] -translate-x-1/2 rounded-full bg-[#1a1a1a]" />
      <div className="flex h-full flex-col overflow-hidden rounded-[34px] bg-white px-4 pt-3">
        <p className="text-[10px] font-medium leading-none">9:41</p>
        <p className="mt-6 text-[17px] font-medium leading-none">{t("What's next")}</p>
        <p className="mt-1.5 text-[10px] leading-none text-black/50">{t("This week")}</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {tiles.map(([art, title, time]) => (
            <div key={title} className="rounded-xl border border-black/10 p-2">
              <div className={`${art} h-[62px] rounded-lg`} />
              <p className="mt-2 text-[11px] font-medium leading-tight">{t(title)}</p>
              <p className="mt-2 flex items-center gap-1 text-[9px] text-black/60"><Timer size={10} /><span>{t(time)}</span></p>
            </div>
          ))}
        </div>
        <div className="mt-3 divide-y divide-black/10 text-[11px]">
          {rows.map(([k, v]) => (
            <div key={k} className="flex justify-between py-2.5"><span className="font-medium">{t(k)}</span><span className="text-black/70">{t(v)}</span></div>
          ))}
          <div className="py-2.5">
            <p className="font-medium">{t("Notes")}</p>
            <p className="mt-1.5 text-[10px] leading-snug text-black/70">{t("Each week mixes short lessons with hands-on drills.")}</p>
          </div>
        </div>
        <div className="mt-auto grid grid-cols-4 border-t border-black/10 pb-4 pt-2 text-center text-[9px] text-black/60">
          {tabs.map(([Icon, label]) => (
            <span key={label} className={`flex flex-col items-center gap-0.5 ${label === "My Plan" ? "text-[#3b6fe0]" : ""}`}><Icon size={16} /><span>{t(label)}</span></span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Programs() {
  const t = useT();
  return (
    <section id="programs" className="flex flex-col gap-6 px-4 py-12 md:flex-row md:px-5">
      <div className="reveal flex h-[420px] items-center justify-center overflow-hidden rounded-[40px] bg-mist md:h-[688px] md:flex-1">
        <div className="origin-center scale-[0.66] md:scale-100"><Phone /></div>
      </div>
      <div className="flex flex-col justify-between gap-8 md:flex-1 md:pb-10">
        <h2 className="reveal text-[32px] font-medium leading-[1.05] md:text-[48px]">{t("Digital programs, built for real routines.")}</h2>
        <div className="reveal">
          <p className="lead max-w-[640px] text-[20px] leading-[1.2] md:text-[24px]">{t("We design, study and bring to market software programs that clinicians can prescribe for people whose needs are still underserved.")}</p>
          <PrimaryButton label="See the programs on our platform" className="mt-6" />
        </div>
      </div>
    </section>
  );
}

function Companion() {
  const t = useT();
  const [paused, setPaused] = useState(false);
  useEffect(() => { document.body.classList.toggle("moire-paused", paused); }, [paused]);
  return (
    <section id="companion" className="relative flex min-h-[745px] items-end overflow-hidden rounded-[20px] bg-mint md:block md:h-[790px] md:min-h-0">
      <div className="slide-l absolute inset-0">
        <Moire bg="transparent" a="#ffffff" b="#accff9" ring="#accff9" cx={470} cy={560} w={1440} h={790} />
        <button type="button" aria-label={t(paused ? "Play animation" : "Pause animation")} onClick={() => setPaused((p) => !p)} className="absolute left-6 top-6 z-10 grid size-10 place-items-center rounded-full border border-black bg-white transition-colors duration-300 hover:bg-mist md:top-auto md:bottom-6">
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      </div>
      <div className="relative z-10 w-full p-4 md:absolute md:inset-y-12 md:right-5 md:w-[690px] md:p-0">
        <div className="reveal flex h-full flex-col rounded-[20px] bg-white p-6 md:p-10">
          <span className="self-start"><Tag>Companion</Tag></span>
          <h2 className="mt-8 text-[32px] font-medium leading-[1.05] md:mt-10 md:text-[62px] md:leading-[1.02]">{t("Care plans just gained a software layer: Companion Programs.")}</h2>
          <div className="mt-8 md:mt-auto">
            <p className="lead text-[20px] leading-[1.2] md:text-[24px]">{t("Companion programs pair an app with an existing prescription, adding structure, reminders and coaching around the medicine a person already takes.")}</p>
            <PrimaryButton label="Discover Companion" className="mt-6" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Platform() {
  const t = useT();
  return (
    <div id="platform" className="flex flex-col gap-8 border-b border-black/30 px-4 pb-12 pt-12 md:flex-row md:gap-5 md:px-5">
      <div className="flex flex-col justify-between gap-8 md:w-[453px] md:shrink-0 md:py-10">
        <h2 className="reveal text-[32px] font-medium leading-[1.05] md:text-[48px]">{t("One shared platform. Many ways to support care.")}</h2>
        <div className="reveal">
          <p className="lead text-[20px] leading-[1.2] md:text-[24px]">{t("Our modular platform approaches a condition from several directions at once, combining established behavioural methods with our own engagement engine to deliver programs designed around daily life.")}</p>
          <PrimaryButton label="Learn more about our platform" className="mt-6" />
        </div>
      </div>
      <div className="relative h-[490px] w-full overflow-hidden rounded-[20px] bg-sky md:h-[700px] md:max-w-[927px]">
        <div className="slide-r stripe-block absolute left-0 top-0 h-[86%] w-[70%]" />
        <div className="slide-r stripe-bars absolute bottom-0 right-0 h-[46%] w-[65%]" style={{ transitionDelay: "0.15s" }} />
      </div>
    </div>
  );
}

function CarouselHeader({ title, track }: { title: string; track: ReturnType<typeof useTrack> }) {
  const t = useT();
  return (
    <div className="mb-6 flex items-center gap-6 px-4 md:px-5">
      <h2 className="flex-1 text-[18px] font-medium leading-[1.2] md:text-[24px]">{t(title)}</h2>
      <div className="flex items-center gap-5">
        <a href="#" className="text-[18px] leading-[1.2] md:text-[24px]">{t("View all")}</a>
        <span className="hidden h-6 w-px bg-black/30 md:block" />
        <div className="hidden gap-2.5 md:flex"><ArrowButtons onPrev={track.prev} onNext={track.next} /></div>
      </div>
    </div>
  );
}
const TRACK = "track flex snap-x gap-5 overflow-x-auto scroll-smooth scroll-px-4 px-4 md:scroll-px-5 md:px-5";
const delay = (i: number) => ({ transitionDelay: `${Math.min(i, 2) * 0.08}s` });

function Latest() {
  const t = useT();
  const track = useTrack(20);
  return (
    <section id="latest" className="overflow-hidden border-b border-black/30 py-12">
      <CarouselHeader title="Latest at Lumenroot" track={track} />
      <div ref={track.ref} className={TRACK}>
        {LATEST.map((c, i) => {
          const au = c.author !== undefined ? AUTHORS[c.author] : null;
          return (
            <a key={c.title} href="#" style={delay(i)} className="card fade-in flex h-[560px] w-[330px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl bg-mist p-6 text-charcoal hover:bg-mist-2 md:h-[624px] md:w-[calc((100%-40px)/3)]">
              {c.art && <div className={`${ART_CLASS[c.art]} -mx-6 -mt-6 mb-6 h-[200px] shrink-0 rounded-t-2xl md:h-[280px]`} />}
              <Meta date={c.date} tags={c.tags} />
              <h3 className="mt-6 text-[28px] font-medium leading-[1.1] md:text-[32px]">{t(c.title)}</h3>
              {au && (
                <div className="mt-auto flex items-center gap-2 pt-6">
                  <img src={`https://picsum.photos/id/${au.pic}/120/120`} alt={t(`Portrait of ${au.name}`)} width={48} height={48} className="size-12 rounded-full object-cover" />
                  <div>
                    <p className="text-[14px] leading-[1.15]">{t(`By ${au.name}`)}</p>
                    <p className="text-[14px] leading-[1.15]">{t(au.role)}</p>
                  </div>
                </div>
              )}
            </a>
          );
        })}
      </div>
    </section>
  );
}

function Publications() {
  const t = useT();
  const track = useTrack(20);
  return (
    <section id="publications" className="overflow-hidden border-b border-black/30 py-12">
      <CarouselHeader title="Recent publications" track={track} />
      <div ref={track.ref} className={TRACK}>
        {PUBS.map((c, i) => (
          <a key={c.title} href="#" style={delay(i)} className="card fade-in flex h-[520px] w-[330px] shrink-0 snap-start flex-col rounded-2xl bg-mist p-6 text-charcoal hover:bg-mist-2 md:h-[556px] md:w-[calc((100%-40px)/3)]">
            <Meta date={c.date} tags={c.tags} />
            <h3 className="mt-6 text-[28px] font-medium leading-[1.1] md:text-[32px]">{t(c.title)}</h3>
            <div className="mt-auto flex items-center gap-2 pt-6">
              <span className="grid size-12 place-items-center rounded-full border border-black"><Logo className="size-8" /></span>
              <p className="text-[14px] leading-[1.15]">{t(`By ${c.by} et al.`)}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

function Collaborators() {
  const t = useT();
  const track = useTrack(16);
  return (
    <section id="collaborators" className="overflow-hidden py-12">
      <div className="px-4 md:px-5">
        <p className="mb-6 text-[18px] leading-[1.2] md:hidden">{t("Collaborators")}</p>
        <h2 className="reveal text-[32px] font-medium leading-[1.05] md:text-[62px] md:leading-[1.02]">{t("By teaming up with partners who bring complementary strengths, we are opening a new chapter for everyday care.")}</h2>
        <div className="mt-6 hidden justify-end md:flex"><div className="flex gap-2.5 pr-5"><ArrowButtons onPrev={track.prev} onNext={track.next} /></div></div>
      </div>
      <div ref={track.ref} className="track mt-6 flex snap-x gap-4 overflow-x-auto scroll-smooth scroll-px-4 px-4 md:mt-4 md:scroll-px-5 md:px-5">
        {PARTNERS.map((p, i) => (
          <div key={p.name} style={{ transitionDelay: `${i * 0.1}s` }} className="slide-x relative flex h-[220px] w-[300px] shrink-0 snap-start flex-col items-center justify-center rounded-2xl bg-mist md:h-[328px] md:w-[calc((100%-48px)/3)]">
            <img src={`data:image/svg+xml,${encodeURIComponent(WORDMARKS[p.mark])}`} alt={t(`${p.name} logo`)} width={260} height={90} className="h-[70px] w-auto md:h-[90px]" />
            <p className="absolute bottom-8 flex items-center gap-2 text-[14px] leading-[1.15] md:bottom-10"><span>{t("Partnering on:")}</span><Tag>{p.code}</Tag></p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const t = useT();
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div id="contact" className="grid border-y border-black/30 md:grid-cols-2">
      <div className="overflow-hidden">
        <div className="slide-panel h-full bg-sky p-4 pb-10 md:p-6">
          <p className="text-[18px] leading-[1.2] md:text-[24px]">{t("Contact")}</p>
          <p className="lead mt-10 text-[32px] font-medium leading-[1.05] md:mt-12 md:text-[48px] md:leading-[1.04]">{t("Join us as we raise the standard of everyday care with software people can rely on.")}</p>
          <PrimaryButton label="Join us" className="mt-10" />
        </div>
      </div>
      <div className="p-4 pb-10 md:p-5 md:pb-8">
        <p className="mt-2 text-[18px] leading-[1.2] md:mt-3 md:text-[24px]">{t("Q&A")}</p>
        <div className="mt-8 border-t border-black/30 md:mt-10">
          {FAQ.map(([q, a], i) => (
            <div key={q} className={`faq border-b border-black/30 ${open === i ? "open" : ""}`}>
              <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)} className="faq-q flex w-full items-center justify-between gap-6 px-4 py-6 text-left text-[16px] leading-[1.25] text-charcoal md:text-[18px]">
                <span>{t(q)}</span>
                <ChevronDown size={20} className="faq-chev shrink-0 transition-transform duration-300" />
              </button>
              <div className="faq-a grid transition-[grid-template-rows] duration-300">
                <div className="overflow-hidden"><p className="px-4 pb-6 text-[16px] leading-[1.35] text-black/60">{t(a)}</p></div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-14 flex justify-end"><PrimaryButton label="Browse the glossary" /></div>
      </div>
    </div>
  );
}

function Newsletter() {
  const t = useT();
  return (
    <section id="newsletter" className="mx-4 my-12 grid items-center gap-8 rounded-2xl bg-mint px-4 py-8 md:mx-5 md:grid-cols-2 md:gap-x-[176px] md:px-[118px] md:py-[50px]">
      <h2 className="text-[32px] font-medium leading-[1.05] md:text-[48px]">
        <span className="block">{t("Stay in the loop")}</span>
        <span className="block">{t("with news and updates")}</span>
      </h2>
      <form className="w-full" onSubmit={(e) => e.preventDefault()}>
        <label className="flex items-center gap-4 border-b-2 border-black pb-4">
          <input type="email" required placeholder={t("Enter your email address")} className="min-w-0 flex-1 bg-transparent text-[18px] font-medium leading-[1.2] text-black placeholder:text-black focus:outline-none md:text-[24px]" />
          <button type="submit" aria-label={t("Subscribe")} className="shrink-0 transition-transform duration-300 hover:translate-x-1"><ArrowRight size={32} /></button>
        </label>
        <p className="mt-4 text-[12px] leading-[1.3] text-black/45">
          <span className="block">{t("By subscribing you agree to receive email updates from Lumenroot.")}</span>
          <span>{t("For more information, see our privacy policy")}</span> <a href="#" className="underline">{t("here.")}</a>
        </p>
      </form>
    </section>
  );
}

function Footer() {
  const t = useT();
  return (
    <footer className="border-t border-black/30 px-4 pb-8 pt-10 text-charcoal md:px-5">
      <div className="flex flex-col gap-8 md:flex-row md:gap-5">
        <ul className="grid grid-cols-2 gap-y-1 text-[16px] leading-[1.5] md:flex md:flex-1 md:flex-wrap">
          {FOOT_LINKS.map((l) => <li key={l} className="md:w-1/4"><a href="#" className="transition-opacity duration-300 hover:opacity-60">{t(l)}</a></li>)}
        </ul>
        <div className="text-[16px] leading-[1.5] md:w-[274px]">
          <p className="mb-6">{t("Contact us:")}</p>
          {EMAILS.map((m) => <a key={m} href="#" className="block underline">{m}</a>)}
        </div>
        <div className="flex items-center justify-between gap-3 md:block md:w-[133px]">
          <p className="text-[16px] leading-[1.5]">{t("Follow our news")}</p>
          <div className="flex gap-2.5 md:mt-1">
            {SOCIAL.map(([name, d]) => (
              <a key={name} href="#" aria-label={t(name)} className="text-black transition-opacity duration-300 hover:opacity-60">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={d} /></svg>
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <a href="#" aria-label={t("Lumenroot home")} className="flex items-center gap-3 text-black">
          <Logo className="size-[72px] md:size-[90px]" />
          <span className="text-[30px] font-medium leading-[0.95] md:text-[36px]"><span className="block">Lumenroot</span><span className="block">Therapeutics</span></span>
        </a>
        <p className="max-w-[420px] text-[12px] leading-[1.3] text-black/45 md:text-right">{t("© 2026 Lumenroot Therapeutics, Inc. Fictional company; programs shown are illustrative and not medical advice.")}</p>
      </div>
    </footer>
  );
}

function NewsWidget() {
  const t = useT();
  const [shown, setShown] = useState(true);
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setI((n) => (n + 1) % NEWS.length), 5000);
    return () => window.clearInterval(id);
  }, []);
  if (!shown) return null;
  const shadow = "shadow-[0_4px_10px_rgba(0,0,0,0.08)]";
  return (
    <aside id="news-widget" className="fixed bottom-4 right-4 z-40 hidden w-[303px] md:block">
      <button type="button" aria-label={t("Close news")} onClick={() => setShown(false)} className={`mb-2 ml-auto grid size-10 place-items-center rounded-full bg-white ${shadow} transition-colors duration-300 hover:bg-mist`}><X size={18} /></button>
      <div className={`rounded-lg bg-white p-4 ${shadow}`}>
        <a href="#" className="block min-h-[64px] rounded-lg bg-white text-[12px] leading-[1.3]">
          <p>{t(NEWS[i][0])}</p>
          <p className="mt-1"><span>{t(NEWS[i][1])}</span> <span className="text-black/35">{t("Read more")}</span></p>
        </a>
        <div className="mt-4 flex justify-center gap-3">
          {NEWS.map((_, k) => (
            <button key={k} type="button" aria-label={t(`Show news ${k + 1}`)} onClick={() => setI(k)} className={`size-2.5 rounded-full border border-black ${k === i ? "bg-black" : ""}`} />
          ))}
        </div>
      </div>
      <a href="#" className={`mt-2 flex h-10 items-center justify-center rounded-lg bg-white text-[14px] leading-[1.15] ${shadow}`}>{t("View what's new at Lumenroot")}</a>
    </aside>
  );
}

function Page() {
  useRevealAll();
  return (
    <div id="page">
      <Header />
      <main>
        <Hero />
        <Intro />
        <Programs />
        <Companion />
        <Platform />
        <Latest />
        <Publications />
        <Collaborators />
        <Contact />
        <Newsletter />
      </main>
      <Footer />
      <NewsWidget />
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
