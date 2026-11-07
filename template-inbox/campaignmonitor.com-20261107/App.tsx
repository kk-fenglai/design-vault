/* index.css
@import "tailwindcss";
@import url("https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@75,800&family=Plus+Jakarta+Sans:wght@300;400;500&family=Noto+Sans+SC:wght@400;500;700&display=swap");
@theme inline {
  --font-sans: "Plus Jakarta Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-sky: #009ff7;
  --color-mint: #5bd49c;
  --color-plum: #6d2884;
  --color-navy: #01345f;
  --color-coral: #f53f61;
  --color-blush: #f994a1;
  --color-amber: #ffa12c;
  --color-fog: #9fa6ac;
  --color-paper: #f6f6f7;
}
html, body { overflow-x: clip; }
html { background: #f6f6f7; color: #ffffff; -webkit-font-smoothing: antialiased; }
body { background: #f6f6f7; margin: 0; }
.chnum { font-family: "Archivo", "Noto Sans SC", sans-serif; font-weight: 800; font-stretch: 75%; line-height: .78; letter-spacing: -0.02em; color: transparent; -webkit-background-clip: text; background-clip: text; user-select: none; display: inline-block; }
.fill-1 { background-image: repeating-linear-gradient(0deg, rgba(255,255,255,0) 0 26px, rgba(255,255,255,.55) 26px 28px), linear-gradient(162deg, #5bd49c 0 46%, #ffffff 46% 100%); }
.fill-2 { background-image: linear-gradient(138deg, #ffffff 0 36%, #f994a1 36% 58%, #f53f61 58% 100%); }
.fill-3 { background-image: linear-gradient(205deg, #5bd49c 0 30%, #ffffff 30% 100%); }
.fill-4 { background-image: linear-gradient(148deg, #01345f 0 68%, #ffffff 68% 100%); }
.fill-5 { background-image: linear-gradient(135deg, #ffffff 0 16%, #f53f61 16% 52%, #01345f 52% 100%); }
.hero-digit { position: absolute; font-weight: 500; line-height: 1; letter-spacing: -0.04em; color: #ffffff; font-size: 40vw; }
@media (min-width: 768px) { .hero-digit { font-size: 29vw; } }
.vlabel { writing-mode: vertical-rl; transform: rotate(180deg); white-space: nowrap; }
.stat { font-weight: 300; letter-spacing: -0.03em; line-height: .9; }
.chapter { background: var(--m); }
@media (min-width: 768px) { .chapter { background: transparent; } }
.ctl { font-size: 16px; font-weight: 500; line-height: 1; color: #ffffff; background: none; border: 0; padding: 6px; cursor: pointer; transition: opacity .3s ease-in-out; }
.ctl:hover { opacity: .7; }
.lang-btn { opacity: .55; }
.lang-btn[aria-pressed="true"] { opacity: 1; text-decoration: underline; text-underline-offset: 6px; text-decoration-thickness: 2px; }
@keyframes heartbeat { 0%, 40%, 100% { transform: scale(1); } 20% { transform: scale(1.18); } }
.beat { animation: heartbeat 2s ease infinite; transform-origin: center; }
@keyframes floaty { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }
.float-1 { animation: floaty 3s ease-in-out infinite; }
.float-2 { animation: floaty 3.6s ease-in-out .4s infinite; }
.float-3 { animation: floaty 4.2s ease-in-out .8s infinite; }
@keyframes marker { 0% { transform: scale(.6); opacity: .9; } 100% { transform: scale(2.4); opacity: 0; } }
.marker { transform-box: fill-box; transform-origin: center; animation: marker 2s ease-out infinite; }
@keyframes rally { 0%, 100% { transform: translate(0, 0); } 25% { transform: translate(90px, -40px); } 50% { transform: translate(180px, 0); } 75% { transform: translate(90px, 30px); } }
.ball { animation: rally 2.4s ease-in-out infinite; }
.mock { transition: transform .3s ease-in-out; }
.mock:hover { transform: translateY(-10px); }
.thumb { transition: transform .3s ease-in-out; box-shadow: 0 2px 30px rgba(1,52,95,.2); }
.thumb:hover { transform: translateY(-8px); }
.fade-list { position: relative; background: transparent; }
.fade-list::before, .fade-list::after { content: ""; position: absolute; left: 0; right: 0; height: 90px; z-index: 1; pointer-events: none; }
.fade-list::before { top: 0; background: linear-gradient(#01345f 0%, rgba(1,52,95,0) 100%); }
.fade-list::after { bottom: 0; background: linear-gradient(rgba(1,52,95,0) 0%, #01345f 100%); }
.phone { clip-path: inset(0 round 34px); background: #ffffff; }
.menu { display: none; }
.menu.open { display: flex; }
.menu a { transition: color .3s ease-in-out; }
.menu a:hover { color: #5bd49c; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .zh-title { line-height: 1.3; }
html[lang="zh-CN"] .zh-copy { line-height: 1.55; }
@media (min-width: 768px) { html[lang="zh-CN"] .ty { font-size: 220px; } }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
*/

import { createContext, useContext, useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { Download, Heart, Link, Mail, Menu, Share2, X } from "lucide-react";

// ---------- i18n ----------
const ZH: Record<string, string> = {
  "Brightwire 2026 Year in Review": "Brightwire 2026 年度回顾",
  "Chapters": "章节",
  "1 Messaging": "1 消息触达",
  "2 Our customers": "2 我们的客户",
  "3 The platform": "3 产品平台",
  "4 What kept us going": "4 撑住我们的事",
  "5 What's next": "5 下一步",
  "Year in review": "年度回顾",
  "The Brightwire annual report, told in five short chapters.": "Brightwire 年度报告，五个短章讲完。",
  "1 | Messaging": "1 | 消息触达",
  "Chapter 1 of 5": "第 1 章 / 共 5 章",
  "Messaging": "消息触达",
  "In 2026, text and push messages kept their spot as the channel customers answer first.": "2026 年，短信和推送依旧是客户最先回应的渠道。",
  "Three cheers for the humble notification!": "为不起眼的通知栏欢呼三声！",
  "Returned for every dollar sent, up from $41 in 2025.": "每投入 1 美元的回报，2025 年还是 $41。",
  "We'd frame that number if it weren't already on the wall.": "要不是它早就挂在墙上，我们真想把这个数字裱起来。",
  "Phones never left our pockets. In 2026, mobile open rates reached": "手机从没离开过口袋。2026 年，移动端打开率达到",
  "The Daily Loop": "每日速览",
  "Your morning briefing": "你的早间简报",
  "Five stories, two minutes, zero noise before coffee.": "五条新闻，两分钟，咖啡前不添乱。",
  "24% opened": "24% 打开于",
  "on tablet": "平板",
  "Northfield Supply": "Northfield Supply",
  "Spring drop": "春季上新",
  "25% off": "七五折",
  "Linen shirts": "亚麻衬衫",
  "Two for": "两件只要",
  "Shop the drop": "去逛新品",
  "71% opened": "71% 打开于",
  "on phone": "手机",
  "2 | Our customers": "2 | 我们的客户",
  "Chapter 2 of 5": "第 2 章 / 共 5 章",
  "Our customers": "我们的客户",
  "Our customers kept surprising us with how much they could say in so few words.": "客户总能用寥寥几个字说清一大堆事，一次次让我们惊讶。",
  "They also gave “open rate” a whole new meaning.": "他们还让「打开率」有了全新的含义。",
  "senders at": "位发送者，来自",
  "companies sent": "家公司，一共发出",
  "Billions": "数十亿",
  "and billions of messages through Brightwire.": "条经由 Brightwire 送达的消息。",
  "Harbor Ritual": "Harbor Ritual",
  "cities sold out on a tour announced by a single text.": "座城市的巡演门票，一条短信宣布后全部售罄。",
  "Tour dates added": "巡演场次已更新",
  "Eight new cities. Presale opens Friday at ten.": "新增八座城市，周五十点开启预售。",
  "Tinmouth Fest": "Tinmouth Fest",
  "Thousand": "千",
  "festival-goers found their stage times through push alerts.": "位乐迷靠推送提醒找到了自己要看的舞台时间。",
  "Stage times are live": "舞台时间表已上线",
  "Tap to build your lineup before the gates open.": "入场前点一下，排好你的观演清单。",
  "Orchard Air": "Orchard Air",
  "Million": "百万",
  "booking reminders sent, with zero angry replies. Almost.": "条订票提醒发出，零投诉回复。差不多吧。",
  "Your seat is ready": "你的座位已备好",
  "Check in now and skip the line at the gate.": "现在值机，登机口不用排队。",
  "Wall of Fame · nine of our favorites": "名人堂 · 我们最爱的九条",
  "messages made it into our Wall of Fame this year.": "条消息今年登上了我们的名人堂。",
  "Browse the wall": "去看名人堂",
  "3 | The platform": "3 | 产品平台",
  "Chapter 3 of 5": "第 3 章 / 共 5 章",
  "The platform": "产品平台",
  "If there was a sharper way to send a message, our team went looking for it.": "只要还有更好的发送方式，我们的团队就会去把它找出来。",
  "Finding a free spot on the whiteboard was the hard part.": "最难的，是在白板上找到一块空地方。",
  "Jan": "1 月",
  "Apr": "4 月",
  "Jul": "7 月",
  "Oct": "10 月",
  "features and integrations shipped": "项功能和集成上线",
  "code commits": "次代码提交",
  "Awards": "项奖项",
  "Top 10 messaging platforms": "十佳消息平台",
  "Customers' pick": "用户之选",
  "Best places to work, Portland": "波特兰最佳雇主",
  "Best workplaces, Lisbon": "里斯本最佳职场",
  "Top 50 business software": "商业软件 50 强",
  "Inclusive leader of the year": "年度包容领导者",
  "Product pioneers top 5": "产品先锋五强",
  "Volunteer team of the year": "年度志愿团队",
  "20 most promising API companies": "20 家最具潜力 API 公司",
  "4 | What kept us going": "4 | 撑住我们的事",
  "Chapter 4 of 5": "第 4 章 / 共 5 章",
  "What kept us going": "撑住我们的事",
  "We love the work, but it wasn't all heads down and headphones on.": "我们热爱这份工作，但也不是整天埋头戴着耳机。",
  "Some weeks the line between work and play got a little fuzzy.": "有些星期，工作和玩乐的界线有点模糊。",
  "Portland": "波特兰",
  "Where it all began.": "一切开始的地方。",
  "Lisbon": "里斯本",
  "Sun, code and pastries.": "阳光、代码和蛋挞。",
  "Toronto": "多伦多",
  "Our newest home.": "最新的落脚点。",
  "Countries": "个国家",
  "Cities": "座城市",
  "Hubs": "个办公室",
  "hours volunteered in our neighborhoods.": "小时，在社区里做志愿服务。",
  "meals packed for local food banks.": "份餐食，打包送往本地食物银行。",
  "laptops refurbished for students.": "台笔记本翻新后送给学生。",
  "Click to": "点一下",
  "Play": "开打",
  "You": "你们",
  "vs": "比",
  "Office": "办公室",
  "table-tennis balls lost.": "个乒乓球不知所踪。",
  "We suspect the office plant.": "我们怀疑是办公室那盆绿植干的。",
  "5 | What's next": "5 | 下一步",
  "Chapter 5 of 5": "第 5 章 / 共 5 章",
  "What's next": "下一步",
  "Last but never least, here's where we're headed.": "最后但同样重要：我们接下来要去哪儿。",
  "If anyone finds the crystal ball, please return it to reception.": "谁捡到了水晶球，请交还前台。",
  "Smart send": "智能发送",
  "Quiet hours": "免打扰时段",
  "Reply bot": "自动回复",
  "Live preview": "实时预览",
  "new features built during hack week.": "个新功能，诞生在黑客周。",
  "Late nights, cold pizza, and every idea aimed at our customers.": "熬夜、冷披萨，每个点子都瞄准客户。",
  "bold bets for 2027 from our product team.": "个产品团队对 2027 年的大胆押注。",
  "Read the bets": "看看押注",
  "of our love, still aimed at our customers.": "的心意，依旧全给了客户。",
  "Expect the same number next year.": "明年这个数字也不会变。",
  "Thank": "谢谢",
  "Messages your customers actually open.": "客户真的会点开的消息。",
  "© 2026 Brightwire Inc. All rights reserved.": "© 2026 Brightwire Inc. 保留所有权利。",
  "Open chapters": "打开章节目录",
  "Language": "语言",
  "Love this report": "喜欢这份报告",
  "Close chapters": "关闭章节目录",
  "Share": "分享",
  "Copy link": "复制链接",
  "Email": "邮件",
  "Download PDF": "下载 PDF"
};

type Lang = "en" | "zh";
type T = (s: string, zhOverride?: string) => string;
const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
function useT(): T {
  const { lang } = useContext(LangContext);
  return (s, zhOverride) => (lang === "zh" ? zhOverride ?? ZH[s] ?? s : s);
}

// ---------- shared ----------
const P = "zh-copy text-[18px] font-normal leading-[1.3] text-white md:text-[23px]";
const CAP = "zh-copy text-[16px] leading-[1.3] text-white md:text-[19px]";
const BLOCK = "relative mx-auto w-full max-w-[1300px] px-6 py-16 md:mb-[160px] md:h-[740px] md:px-0 md:py-0";
const Suffix = ({ c }: { c: string }) => <span className="relative top-[0.18em] ml-1 inline-block align-top text-[0.4em] leading-none">{c}</span>;
const Prefix = ({ c }: { c: string }) => <span className="relative top-[0.18em] mr-1 inline-block align-top text-[0.4em] leading-none">{c}</span>;

const CHAPTERS = [
  { n: 1, name: "Messaging", color: "#009ff7" },
  { n: 2, name: "Our customers", color: "#6d2884" },
  { n: 3, name: "The platform", color: "#01345f" },
  { n: 4, name: "What kept us going", color: "#5bd49c" },
  { n: 5, name: "What's next", color: "#ffa12c" },
];

function Chapter({ n, children }: { n: number; children: ReactNode }) {
  return (
    <article id={`ch${n}`} className="chapter" style={{ "--m": CHAPTERS[n - 1].color } as CSSProperties}>
      {children}
    </article>
  );
}

// ---------- controls ----------
function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div role="group" aria-label={t("Language")} className="flex items-center gap-1">
      <button type="button" className="ctl lang-btn" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
      <span className="text-[16px] text-white/60">/</span>
      <button type="button" className="ctl lang-btn" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>中文</button>
    </div>
  );
}

function Controls() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [love, setLove] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  return (
    <>
      <button type="button" className="ctl fixed left-3 top-3 z-50" aria-label={t("Open chapters")} aria-expanded={open} onClick={() => setOpen(true)}>
        <Menu size={22} />
      </button>
      <div className="fixed right-3 top-3 z-50 flex items-center gap-3">
        <LanguageSwitch />
        <button type="button" className="ctl" aria-label={t("Love this report")} aria-pressed={love} onClick={() => setLove((v) => !v)}>
          <Heart size={22} className="beat" fill={love ? "currentColor" : "none"} />
        </button>
      </div>
      {open && (
        <div role="dialog" aria-label={t("Chapters")} className="fixed inset-0 z-[60] flex flex-col justify-center bg-navy px-8 md:px-[120px]">
          <button type="button" className="ctl absolute left-3 top-3" aria-label={t("Close chapters")} onClick={() => setOpen(false)}>
            <X size={22} />
          </button>
          <p className="mb-8 text-[16px] font-medium uppercase tracking-[0.08em] text-mint">{t("Chapters")}</p>
          <ol className="space-y-4 text-[34px] font-medium uppercase leading-[1.1] text-white md:text-[50px]">
            {CHAPTERS.map((c) => (
              <li key={c.n}>
                <a href={`#ch${c.n}`} className="zh-title transition-colors duration-300 ease-in-out hover:text-mint" onClick={() => setOpen(false)}>
                  {t(`${c.n} ${c.name}`)}
                </a>
              </li>
            ))}
          </ol>
        </div>
      )}
    </>
  );
}

// ---------- hero ----------
const DIGITS = [
  { d: "2", cls: "left-[8%] top-[22%] md:top-[-2%]", shadow: "-0.05em 0.035em 0 #5bd49c" },
  { d: "0", cls: "left-[-6%] top-[30%] md:left-[2%] md:top-[9%]", shadow: "0.05em 0.04em 0 #6d2884" },
  { d: "2", cls: "left-[-4%] top-[40%] md:left-[4%] md:top-[24%]", shadow: "-0.05em 0.04em 0 #01345f" },
  { d: "6", cls: "left-[-14%] top-[27%] md:left-[-6%] md:top-[6%]", shadow: "0.05em 0.04em 0 #009ff7" },
];

function Hero() {
  const t = useT();
  return (
    <section className="relative h-[100svh] min-h-[640px] overflow-hidden bg-sky md:h-[100vh]">
      <div className="absolute inset-0 flex" aria-hidden="true">
        <div className="flex-1 bg-sky" />
        <div className="flex-1 bg-mint" />
        <div className="flex-1 bg-plum" />
        <div className="flex-1 bg-navy" />
      </div>
      <div className="absolute inset-0 flex" aria-hidden="true">
        {DIGITS.map((g, i) => (
          <div key={i} className="relative flex-1">
            <span className={`hero-digit ${g.cls}`} style={{ textShadow: g.shadow }}>{g.d}</span>
          </div>
        ))}
      </div>
      <div className="absolute bottom-10 left-6 z-10 max-w-[300px] md:bottom-14 md:left-10">
        <h1 className="zh-title text-[44px] font-medium uppercase leading-[1.05] tracking-[-0.01em] text-white md:text-[56px]">{t("Year in review")}</h1>
        <p className="zh-copy mt-3 text-[18px] font-normal leading-[1.3] text-white md:text-[23px]">{t("The Brightwire annual report, told in five short chapters.")}</p>
      </div>
    </section>
  );
}

function HeroLineArt() {
  const dots = [[75, 235, 3], [305, 140, 4], [420, 320, 3], [676, 760, 4], [935, 230, 4], [860, 330, 3], [1302, 85, 4], [805, 580, 3], [275, 640, 3], [630, 400, 2]];
  return (
    <div className="pointer-events-none absolute inset-x-0 top-[52px] z-[5] h-[420px] md:h-[calc(100vh-105px)]" aria-hidden="true">
      <svg className="h-full w-full" viewBox="0 0 1440 795" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#ffffff">
        <g strokeOpacity=".55">{[66, 50, 34, 18].map((r) => <circle key={r} cx="490" cy="110" r={r} />)}</g>
        <line x1="440" y1="160" x2="390" y2="230" strokeOpacity=".55" />
        <g strokeOpacity=".45"><path d="M760 30 A280 280 0 0 1 1010 470" /><path d="M780 70 A240 240 0 0 1 980 440" /></g>
        <path d="M800 60 A250 250 0 0 1 870 110" stroke="#01345f" strokeWidth="8" />
        <g strokeOpacity=".9">
          {[[1135, 705], [1278, 740], [1385, 700]].map(([x, y]) => (
            <g key={x}><line x1={x} y1="795" x2={x} y2={y} /><circle cx={x} cy={y - 5} r="5" /></g>
          ))}
        </g>
        <g fill="#ffffff" stroke="none">{dots.map(([x, y, r]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />)}</g>
      </svg>
    </div>
  );
}

// ---------- chapter opener ----------
const OPENERS = [
  { n: 1, title: "Messaging", p1: "In 2026, text and push messages kept their spot as the channel customers answer first.", p2: "Three cheers for the humble notification!", label: "text-mint", numLeft: "md:left-[150px]", ofCls: "md:left-[470px] md:top-[330px]" },
  { n: 2, title: "Our customers", p1: "Our customers kept surprising us with how much they could say in so few words.", p2: "They also gave “open rate” a whole new meaning.", label: "text-blush", numLeft: "md:left-[110px]", ofCls: "md:left-[540px] md:top-[330px]" },
  { n: 3, title: "The platform", p1: "If there was a sharper way to send a message, our team went looking for it.", p2: "Finding a free spot on the whiteboard was the hard part.", label: "text-mint", numLeft: "md:left-[120px]", ofCls: "md:left-[540px] md:top-[330px]" },
  { n: 4, title: "What kept us going", p1: "We love the work, but it wasn't all heads down and headphones on.", p2: "Some weeks the line between work and play got a little fuzzy.", label: "text-navy", numLeft: "md:left-[120px]", ofCls: "md:left-[540px] md:top-[330px]" },
  { n: 5, title: "What's next", p1: "Last but never least, here's where we're headed.", p2: "If anyone finds the crystal ball, please return it to reception.", label: "text-navy", numLeft: "md:left-[120px]", ofCls: "md:left-[60px] md:top-[120px]" },
];

function NumeralArt({ n }: { n: number }) {
  if (n === 2)
    return (
      <svg className="absolute left-[8%] top-[52%] h-[38%] w-[60%]" viewBox="0 0 200 200" fill="none" stroke="#ffffff" strokeOpacity=".6">
        {[60, 42, 24, 8].map((r) => <circle key={r} cx="70" cy="130" r={r} />)}
        <path d="M120 20 A110 110 0 0 1 190 90" />
      </svg>
    );
  if (n === 3)
    return (
      <svg className="absolute bottom-[4%] left-[2%] h-[30%] w-[50%]" viewBox="0 0 200 160" fill="none" stroke="#ffffff">
        <line x1="30" y1="160" x2="30" y2="60" /><circle cx="30" cy="55" r="5" />
        <line x1="90" y1="160" x2="90" y2="100" /><circle cx="90" cy="92" r="9" fill="#01345f" strokeWidth="4" /><circle className="marker" cx="90" cy="92" r="12" />
        <line x1="150" y1="160" x2="150" y2="40" /><circle cx="150" cy="35" r="5" />
      </svg>
    );
  if (n === 4)
    return (
      <svg className="absolute left-[10%] top-[-6%] h-[40%] w-[80%]" viewBox="0 0 300 160" fill="none" stroke="#ffffff" strokeOpacity=".7">
        <path d="M40 60 A180 180 0 0 1 260 60" /><path d="M70 90 A140 140 0 0 1 230 90" /><path d="M100 118 A100 100 0 0 1 200 118" />
      </svg>
    );
  if (n === 5)
    return (
      <svg className="absolute left-[30%] top-[38%] h-[18%] w-[40%]" viewBox="0 0 160 60" fill="none" stroke="#ffffff" strokeOpacity=".7">
        {[[20, 30, 8], [48, 18, 6], [72, 34, 9], [100, 16, 5], [124, 36, 7], [146, 20, 4]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} />)}
      </svg>
    );
  return null;
}

function Opener({ n }: { n: number }) {
  const t = useT();
  const o = OPENERS[n - 1];
  return (
    <section className="relative mx-auto w-full max-w-[1300px] px-6 py-16 md:mb-[140px] md:h-[760px] md:px-0 md:py-0">
      <p className={`vlabel absolute bottom-6 right-2 text-[14px] uppercase tracking-[0.04em] ${o.label} md:bottom-[40px] md:left-[-48px] md:right-auto md:text-[16px]`}>{t(`${n} | ${o.title}`)}</p>
      <div className={`relative md:absolute ${o.numLeft} md:top-[80px]`} aria-hidden="true">
        {n !== 4 && <span className={`chnum fill-${n} text-[300px] md:text-[780px]`}>{n}</span>}
        <NumeralArt n={n} />
        {n === 4 && <span className="chnum fill-4 text-[300px] md:text-[780px]">4</span>}
      </div>
      <p className={`vlabel absolute right-2 top-16 text-[14px] uppercase tracking-[0.04em] text-white md:right-auto ${o.ofCls} md:text-[18px]`}>{t(`Chapter ${n} of 5`)}</p>
      <div className="relative mt-10 pr-8 md:absolute md:left-[740px] md:top-[230px] md:mt-0 md:w-[330px] md:pr-0">
        <h2 className="zh-title text-[38px] font-medium uppercase leading-[0.92] tracking-[-0.01em] text-white md:text-[50px]">{t(o.title)}</h2>
        <p className={`${P} mt-5`}>{t(o.p1)}</p>
        <p className={`${P} mt-5`}>{t(o.p2)}</p>
      </div>
    </section>
  );
}

// ---------- chapter 1 ----------
function ReturnBlock() {
  const t = useT();
  return (
    <section className={BLOCK}>
      <div className="relative h-[300px] md:absolute md:left-[60px] md:top-[20px] md:h-[680px] md:w-[560px]" aria-hidden="true">
        <svg className="h-full w-full" viewBox="0 0 560 680" fill="none" stroke="#ffffff">
          <line x1="200" y1="170" x2="300" y2="250" strokeOpacity=".8" /><line x1="310" y1="430" x2="220" y2="500" strokeOpacity=".8" />
          <g strokeOpacity=".9"><circle cx="150" cy="130" r="88" /><circle cx="360" cy="330" r="114" /><circle cx="150" cy="530" r="132" /></g>
          <g stroke="#5bd49c" strokeOpacity=".35">
            {[[150, 130, [66, 44, 22]], [360, 330, [86, 58, 30]], [150, 530, [100, 68, 36]]].map(([x, y, rs]) =>
              (rs as number[]).map((r) => <circle key={`${x}-${r}`} cx={x as number} cy={y as number} r={r} />),
            )}
          </g>
          <g fill="#ffffff" stroke="none" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="18" textAnchor="middle">
            <text x="150" y="28">2024</text><text x="380" y="200">2025</text><text x="115" y="384">2026</text>
          </g>
          <g fill="#5bd49c" stroke="none"><circle cx="300" cy="120" r="3" /><circle cx="420" cy="560" r="3" /><circle cx="40" cy="300" r="3" /><circle cx="520" cy="200" r="2" /></g>
        </svg>
      </div>
      <div className="relative mt-8 md:absolute md:left-[910px] md:top-[230px] md:mt-0 md:w-[340px]">
        <div className="stat text-[88px] text-white md:text-[120px]"><Prefix c="$" />52</div>
        <p className={`${P} mt-5`}>{t("Returned for every dollar sent, up from $41 in 2025.")}</p>
        <p className={`${P} mt-4`}>{t("We'd frame that number if it weren't already on the wall.")}</p>
      </div>
    </section>
  );
}

function MobileBlock() {
  const t = useT();
  const floats: [string, number, number, string, number][] = [["2", 200, 150, "float-1", 92], ["0", 290, 70, "float-2", 92], ["2", 390, 40, "float-3", 92], ["6", 500, 120, "float-1", 92], ["2", 20, 370, "float-2", 60], ["0", 160, 330, "float-3", 60]];
  return (
    <section className={BLOCK}>
      <div className="relative md:absolute md:left-[0px] md:top-[200px] md:w-[320px]">
        <p className={P}>{t("Phones never left our pockets. In 2026, mobile open rates reached")}</p>
        <div className="stat mt-4 text-[88px] text-white md:text-[130px]">71<Suffix c="%" /></div>
      </div>
      <div className="relative mt-10 h-[460px] md:absolute md:left-[620px] md:top-[40px] md:mt-0 md:h-[680px] md:w-[600px]">
        <div className="absolute bottom-[110px] left-0 md:bottom-[150px] md:left-[40px]">
          <div className="phone h-[300px] w-[150px] px-[10px] pt-[34px]">
            <div className="h-[226px] bg-[#f6f6f7] p-2">
              <p className="text-[8px] font-medium uppercase tracking-[0.08em] text-fog">{t("The Daily Loop")}</p>
              <div className="mt-2 h-[96px] bg-navy" />
              <p className="mt-2 text-[9px] font-medium text-navy">{t("Your morning briefing")}</p>
              <p className="mt-1 text-[7px] leading-[1.3] text-fog">{t("Five stories, two minutes, zero noise before coffee.")}</p>
              <div className="mt-2 h-[14px] w-[64px] bg-coral" />
            </div>
          </div>
          <p className="mt-2 text-center text-[11px] uppercase leading-[1.2] text-white">{t("24% opened")}<br />{t("on tablet")}</p>
        </div>
        <div className="absolute bottom-[40px] left-[170px] md:bottom-[30px] md:left-[260px]">
          <div className="phone h-[420px] w-[200px] px-[12px] pt-[44px] md:h-[560px] md:w-[270px] md:px-[14px] md:pt-[56px]">
            <div className="h-[320px] bg-[#f6f6f7] p-3 md:h-[440px]">
              <p className="text-center text-[11px] font-medium uppercase tracking-[0.12em] text-fog">Northfield Supply</p>
              <div className="mt-2 flex h-[150px] flex-col items-center justify-center bg-blush md:h-[220px]">
                <p className="text-[13px] font-medium uppercase tracking-[0.1em] text-white">{t("Spring drop")}</p>
                <p className="text-[34px] font-medium leading-none text-coral md:text-[44px]">{t("25% off")}</p>
                <p className="mt-1 text-[12px] uppercase tracking-[0.08em] text-white">{t("Linen shirts")}</p>
              </div>
              <div className="mt-2 flex h-[80px] gap-2 md:h-[110px]">
                <div className="w-[46%] bg-navy" />
                <div className="flex w-[54%] flex-col items-center justify-center bg-[#fbd3c6] text-center">
                  <p className="text-[10px] uppercase text-fog">{t("Two for")}</p>
                  <p className="text-[20px] font-medium leading-none text-navy">$48</p>
                </div>
              </div>
              <p className="mt-2 text-center text-[10px] uppercase tracking-[0.1em] text-fog">{t("Shop the drop")}</p>
            </div>
          </div>
          <p className="mt-2 text-center text-[11px] uppercase leading-[1.2] text-white">{t("71% opened")}<br />{t("on phone")}</p>
        </div>
        <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 600 680" fill="#5bd49c" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="300" fontSize="92" aria-hidden="true">
          {floats.map(([d, x, y, c, s], i) => <text key={i} className={c} x={x} y={y} fontSize={s}>{d}</text>)}
        </svg>
      </div>
    </section>
  );
}

// ---------- chapter 2 ----------
function ReachBlock() {
  const t = useT();
  const big = [[60, 120, 5], [150, 90, 4], [230, 150, 6], [330, 110, 4], [420, 170, 5], [520, 120, 7], [640, 180, 4], [110, 260, 4], [210, 230, 6], [300, 300, 4], [400, 250, 5], [500, 320, 4], [610, 270, 6]];
  const small = [[90, 60, 2], [270, 40, 2], [460, 70, 3], [700, 90, 2], [40, 380, 2], [360, 400, 3], [560, 430, 2], [690, 360, 3], [200, 470, 2]];
  return (
    <section className="relative mx-auto w-full max-w-[1300px] px-6 pb-16 pt-16 md:mb-[38px] md:h-[862px] md:px-0 md:pb-[200px] md:pt-0">
      <div className="relative h-[280px] md:absolute md:left-[520px] md:top-[0px] md:h-[600px] md:w-[740px]" aria-hidden="true">
        <svg className="h-full w-full" viewBox="0 0 740 600" fill="#ffffff" stroke="#ffffff">
          <g strokeOpacity=".35" fill="none">
            <path d="M60 120 L150 90 L230 150 L330 110 L420 170 L520 120 L640 180" />
            <path d="M110 260 L210 230 L300 300 L400 250 L500 320 L610 270" />
            <path d="M150 90 L210 230 M330 110 L300 300 M520 120 L500 320" />
          </g>
          <g stroke="none">{[...big, ...small].map(([x, y, r]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />)}</g>
          <circle className="marker" cx="520" cy="120" r="10" fill="none" strokeOpacity=".8" />
          <circle className="marker" cx="230" cy="150" r="10" fill="none" strokeOpacity=".8" style={{ animationDelay: ".7s" }} />
        </svg>
      </div>
      <div className="relative mt-6 md:absolute md:left-[150px] md:top-[300px] md:mt-0">
        <div className="stat text-[48px] text-white md:text-[64px]">1,800,000</div>
        <p className={`${CAP} mt-1`}>{t("senders at")}</p>
        <div className="stat mt-6 text-[48px] text-white md:text-[64px]">160,000</div>
        <p className={`${CAP} mt-1`}>{t("companies sent")}</p>
        <div className="zh-title mt-4 text-[72px] font-medium uppercase leading-[0.9] tracking-[0.01em] text-white md:text-[120px]">{t("Billions")}</div>
        <p className={`${CAP} mt-3`}>{t("and billions of messages through Brightwire.")}</p>
      </div>
    </section>
  );
}

const CASES = [
  { label: "Harbor Ritual", num: "8", unit: "", copy: "cities sold out on a tour announced by a single text.", bg: "", gap: "md:mt-[110px]", head: "Tour dates added", line: "Eight new cities. Presale opens Friday at ten.", block: "bg-plum" },
  { label: "Tinmouth Fest", num: "80", unit: "Thousand", copy: "festival-goers found their stage times through push alerts.", bg: "bg-coral", gap: "md:mt-[40px]", head: "Stage times are live", line: "Tap to build your lineup before the gates open.", block: "bg-amber" },
  { label: "Orchard Air", num: "100", unit: "Million", copy: "booking reminders sent, with zero angry replies. Almost.", bg: "bg-blush", gap: "md:mt-[40px]", head: "Your seat is ready", line: "Check in now and skip the line at the gate.", block: "bg-sky" },
];

function CasePanels() {
  const t = useT();
  return (
    <section className="relative flex w-full flex-col md:h-[900px] md:flex-row">
      {CASES.map((c) => (
        <div key={c.label} className={`relative overflow-hidden ${c.bg} px-6 py-8 md:w-1/3 md:px-[48px] md:pb-0 md:pt-[120px]`}>
          <p className="text-[14px] font-medium uppercase tracking-[0.04em] text-white md:text-[16px]">{c.label}</p>
          <div className="stat mt-2 text-[72px] text-white md:mt-3 md:text-[130px]">{c.num}</div>
          {c.unit && <p className="zh-title text-[36px] font-medium uppercase leading-[0.95] text-white md:text-[60px]">{t(c.unit)}</p>}
          <p className={`zh-copy mt-3 max-w-[300px] text-[18px] leading-[1.3] text-white ${c.gap} md:text-[23px]`}>{t(c.copy)}</p>
          <div className="mock hidden h-[230px] w-[300px] bg-white p-4 md:absolute md:bottom-[-30px] md:left-[48px] md:block">
            <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-navy">{t(c.head)}</p>
            <div className={`mt-3 h-[80px] ${c.block}`} />
            <p className="mt-3 text-[11px] leading-[1.3] text-fog">{t(c.line)}</p>
          </div>
        </div>
      ))}
    </section>
  );
}

const THUMBS = ["bg-navy h-1/2", "bg-blush h-1/2", "bg-plum h-2/3", "bg-mint h-1/3", "bg-sky h-1/2", "bg-amber h-2/3", "bg-coral h-1/2", "bg-navy h-1/3", "bg-mint h-1/2"];

function WallOfFame() {
  const t = useT();
  return (
    <section className="relative mx-auto w-full max-w-[1300px] px-6 py-16 md:h-[900px] md:px-0 md:py-0">
      <div className="flex justify-center gap-[6px] md:absolute md:left-[310px] md:top-[300px] md:gap-[8px]">
        {THUMBS.map((band, i) => (
          <div key={i} className={`thumb ${i === 8 ? "hidden md:block" : ""} h-[56px] w-[36px] overflow-hidden rounded-[12px] bg-white md:h-[118px] md:w-[76px]`}>
            <div className={band} />
          </div>
        ))}
      </div>
      <p className="mt-4 text-center text-[12px] uppercase tracking-[0.08em] text-fog md:absolute md:left-[310px] md:top-[436px] md:mt-0 md:w-[748px] md:text-left">{t("Wall of Fame · nine of our favorites")}</p>
      <div className="mt-12 md:absolute md:left-[150px] md:top-[620px] md:mt-0 md:flex md:items-center md:gap-8">
        <div className="stat text-[96px] text-white md:text-[130px]">100</div>
        <p className="zh-copy mt-3 max-w-[260px] text-[18px] leading-[1.3] text-white md:mt-0 md:text-[23px]">{t("messages made it into our Wall of Fame this year.")}</p>
        <a href="#ch2" className="btn mt-6 inline-flex h-[40px] items-center rounded-[3px] bg-coral px-5 text-[16px] font-medium text-white transition-colors duration-300 ease-in-out hover:bg-[#d92f50] md:mt-0">{t("Browse the wall")}</a>
      </div>
    </section>
  );
}

// ---------- chapter 3 ----------
function ReleasesBlock() {
  const t = useT();
  return (
    <section className={BLOCK}>
      <div className="relative h-[240px] md:absolute md:left-[-70px] md:top-[100px] md:h-[300px] md:w-[1440px]" aria-hidden="true">
        <svg className="h-full w-full" viewBox="0 0 1440 300" preserveAspectRatio="none" fill="none">
          <g stroke="#ffffff" strokeOpacity=".12">{[160, 320, 480, 640, 800, 960, 1120, 1280].map((x) => <line key={x} x1={x} y1="0" x2={x} y2="300" />)}</g>
          <rect x="0" y="146" width="1440" height="8" fill="#ffffff" fillOpacity=".15" />
          <rect x="0" y="146" width="330" height="8" fill="#ffffff" /><rect x="660" y="146" width="330" height="8" fill="#5bd49c" /><rect x="990" y="146" width="330" height="8" fill="#ffffff" />
          <g stroke="#ffffff"><line x1="330" y1="146" x2="330" y2="60" /><circle cx="330" cy="54" r="6" /><line x1="990" y1="146" x2="990" y2="80" /><circle cx="990" cy="74" r="6" /></g>
          <circle className="marker" cx="330" cy="54" r="8" stroke="#ffffff" />
          <circle className="marker" cx="990" cy="74" r="8" stroke="#ffffff" style={{ animationDelay: "1s" }} />
        </svg>
        {[["Jan", "left-[23%]"], ["Apr", "left-[46%]"], ["Jul", "left-[69%]"], ["Oct", "left-[92%]"]].map(([m, l]) => (
          <p key={m} className={`absolute ${l} top-[64%] whitespace-nowrap text-[13px] uppercase tracking-[0.06em] text-white`}>{t(m)}</p>
        ))}
      </div>
      <div className="relative mt-8 md:absolute md:left-[200px] md:top-[480px] md:mt-0 md:flex md:items-center">
        <div className="stat text-[88px] text-white md:text-[130px]">26</div>
        <p className="zh-copy ml-0 mt-2 w-[160px] text-[16px] leading-[1.3] text-white md:ml-4 md:mt-0 md:text-[19px]">{t("features and integrations shipped")}</p>
        <div className="stat mt-8 text-[88px] text-white md:ml-14 md:mt-0 md:text-[130px]">10,482</div>
        <p className="zh-copy ml-0 mt-2 w-[100px] text-[16px] leading-[1.3] text-white md:ml-4 md:mt-0 md:text-[19px]">{t("code commits")}</p>
      </div>
    </section>
  );
}

const AWARDS: [string, string][] = [
  ["Top 10 messaging platforms", "Signal & Noise Review"],
  ["Customers' pick", "Stackrank Reviews"],
  ["Best places to work, Portland", "Rose City Business Journal"],
  ["Best workplaces, Lisbon", "Atlas Workplace Index"],
  ["Top 50 business software", "Stackrank Reviews"],
  ["Inclusive leader of the year", "Open Seat Awards"],
  ["Product pioneers top 5", "Northline Ventures"],
  ["Volunteer team of the year", "City Service Council"],
  ["20 most promising API companies", "Dev Weekly"],
];

function AwardsBlock() {
  const t = useT();
  return (
    <section className={BLOCK}>
      <div className="relative flex flex-col items-center md:absolute md:left-[140px] md:top-[230px]">
        <svg width="220" height="190" viewBox="0 0 220 190" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" aria-hidden="true">
          <path d="M52 30 C22 60 18 120 60 160" /><path d="M168 30 C198 60 202 120 160 160" />
          <path d="M44 52 l-16 -6 M38 80 l-18 0 M40 108 l-17 6 M50 134 l-14 12" /><path d="M176 52 l16 -6 M182 80 l18 0 M180 108 l17 6 M170 134 l14 12" />
        </svg>
        <div className="absolute top-[18px] text-center">
          <div className="stat text-[110px] text-white">14</div>
          <p className="-mt-2 text-[22px] font-medium uppercase tracking-[0.02em] text-white">{t("Awards")}</p>
        </div>
      </div>
      <div className="fade-list mt-10 h-[560px] overflow-hidden md:absolute md:left-[640px] md:top-[90px] md:mt-0 md:w-[660px]">
        <ul className="space-y-5 px-6 py-[60px] md:px-8">
          {AWARDS.map(([title, source]) => (
            <li key={title}>
              <p className="text-[24px] font-normal uppercase leading-[1] text-white md:text-[30px]">{t(title)}</p>
              <p className="mt-1 text-[12px] uppercase tracking-[0.04em] text-mint">{source}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ---------- chapter 4 ----------
const TILES: [string, string][] = [["AM", "bg-navy"], ["JR", "bg-coral"], ["SK", "bg-amber"], ["LT", "bg-plum"], ["NO", "bg-sky"], ["PD", "bg-blush"]];
const CITIES = [
  { name: "Portland", line: "Where it all began.", w: "md:w-[150px]", c: "text-mint" },
  { name: "Lisbon", line: "Sun, code and pastries.", w: "md:w-[190px]", c: "text-white" },
  { name: "Toronto", line: "Our newest home.", w: "md:w-[120px]", c: "text-white" },
];

function TeamBlock() {
  const t = useT();
  return (
    <section className={BLOCK}>
      <div className="relative md:absolute md:left-[-70px] md:top-[90px] md:w-[720px]">
        <div className="flex flex-wrap gap-0">
          {TILES.map(([i, bg]) => (
            <div key={i} className={`flex h-[96px] w-[96px] items-center justify-center rounded-[12px] ${bg} text-[28px] font-medium text-white md:h-[150px] md:w-[150px]`}>{i}</div>
          ))}
        </div>
        <div className="mt-6 space-y-3 md:flex md:gap-8 md:space-y-0 md:pl-[70px]">
          {CITIES.map((c) => (
            <div key={c.name} className={c.w}>
              <p className={`text-[14px] uppercase ${c.c}`}>{t(c.name)}</p>
              <p className="mt-1 text-[13px] leading-[1.3] text-white">{t(c.line)}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="relative mt-10 md:absolute md:left-[760px] md:top-[100px] md:mt-0">
        {[["11", "Countries"], ["23", "Cities"], ["3", "Hubs"]].map(([n, w], i) => (
          <div key={w}>
            <div className={`stat ${i ? "mt-6" : ""} text-[80px] text-white md:text-[100px]`}>{n}</div>
            <p className="-mt-1 pl-1 text-[24px] font-normal uppercase text-white md:pl-4 md:text-[30px]">{t(w)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function GivingBlock() {
  const t = useT();
  const [score, setScore] = useState({ you: 0, office: 0 });
  const play = () => setScore((s) => (Math.random() < 0.5 ? { ...s, you: s.you + 1 } : { ...s, office: s.office + 1 }));
  const Paddle = ({ side }: { side: string }) => (
    <svg className={`absolute ${side} top-[20px]`} width="60" height="60" viewBox="0 0 60 60"><circle cx="30" cy="24" r="22" fill="#01345f" /><rect x="26" y="40" width="8" height="20" fill="#01345f" /></svg>
  );
  return (
    <section className={BLOCK}>
      <div className="relative md:absolute md:left-[0px] md:top-[120px] md:w-[300px]">
        <div className="stat text-[56px] text-white md:text-[68px]">2,140</div>
        <p className={`${CAP} mt-1`}>{t("hours volunteered in our neighborhoods.")}</p>
        <div className="stat mt-8 text-[56px] text-white md:text-[68px]">8,600</div>
        <p className={`${CAP} mt-1`}>{t("meals packed for local food banks.")}</p>
        <div className="stat mt-8 text-[72px] text-white md:text-[110px]">420</div>
        <p className={`${CAP} mt-1`}>{t("laptops refurbished for students.")}</p>
      </div>
      <div className="relative mt-14 md:absolute md:left-[760px] md:top-[120px] md:mt-0 md:w-[420px]">
        <button type="button" className="ctl mx-auto block text-center !text-navy" onClick={play}>
          <span className="block text-[16px] font-medium uppercase">{t("Click to")}</span>
          <span className="block text-[64px] font-medium uppercase leading-[0.9]">{t("Play")}</span>
        </button>
        <div className="mt-3 flex items-center justify-center gap-3 text-navy">
          <span className="text-[11px] uppercase text-fog">{t("You", "你")}</span>
          <span className="text-[40px] font-light leading-none">{score.you}</span>
          <span className="text-[14px] uppercase">{t("vs")}</span>
          <span className="text-[40px] font-light leading-none">{score.office}</span>
          <span className="text-[11px] uppercase text-fog">{t("Office")}</span>
        </div>
        <div className="relative mx-auto mt-4 h-[90px] w-[260px]" aria-hidden="true">
          <Paddle side="left-0" />
          <Paddle side="right-0" />
          <svg className="ball absolute left-[40px] top-[36px]" width="14" height="14" viewBox="0 0 14 14"><circle cx="7" cy="7" r="7" fill="#ffffff" /></svg>
        </div>
        <div className="mt-12 flex items-start justify-center gap-5">
          <div className="stat text-[88px] text-white md:text-[110px]">112</div>
          <div className="w-[200px] pt-3">
            <p className={CAP}>{t("table-tennis balls lost.")}</p>
            <p className={`${CAP} mt-2`}>{t("We suspect the office plant.")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- chapter 5 ----------
const IDEAS = [
  { label: "Smart send", block: "bg-sky", pos: "left-[10%] top-[0%]", f: "float-1" },
  { label: "Quiet hours", block: "bg-mint", pos: "left-[48%] top-[16%]", f: "float-2" },
  { label: "Reply bot", block: "bg-coral", pos: "left-[4%] top-[52%]", f: "float-3" },
  { label: "Live preview", block: "bg-plum", pos: "left-[54%] top-[64%]", f: "float-1" },
];

function HackBlock() {
  const t = useT();
  return (
    <section className={BLOCK}>
      <div className="relative h-[260px] md:absolute md:left-[60px] md:top-[40px] md:h-[400px] md:w-[440px]" aria-hidden="true">
        {IDEAS.map((c) => (
          <div key={c.label} className={`${c.f} absolute ${c.pos} w-[120px] bg-white p-2`}>
            <div className={`h-[44px] ${c.block}`} />
            <p className="mt-1 text-[10px] uppercase text-fog">{t(c.label)}</p>
          </div>
        ))}
      </div>
      <div className="relative mt-8 md:absolute md:left-[640px] md:top-[60px] md:mt-0 md:w-[360px]">
        <div className="stat text-[88px] text-white md:text-[120px]">15</div>
        <p className={`${P} mt-4`}>{t("new features built during hack week.")}</p>
        <p className={`${P} mt-3`}>{t("Late nights, cold pizza, and every idea aimed at our customers.")}</p>
      </div>
      <div className="relative mt-12 md:absolute md:left-[0px] md:top-[500px] md:mt-0 md:w-[320px]">
        <div className="stat text-[88px] text-white md:text-[110px]">7</div>
        <p className={`${P} mt-3`}>{t("bold bets for 2027 from our product team.")}</p>
        <a href="#ch5" className="btn mt-5 inline-flex h-[40px] items-center rounded-[3px] bg-navy px-5 text-[16px] font-medium text-white transition-colors duration-300 ease-in-out hover:bg-[#02467f]">{t("Read the bets")}</a>
      </div>
    </section>
  );
}

function LoveBlock() {
  const t = useT();
  return (
    <section className={BLOCK}>
      <div className="relative flex aspect-square w-full max-w-[340px] items-center justify-center bg-amber md:absolute md:left-[90px] md:top-[80px] md:w-[600px] md:max-w-none" aria-hidden="true">
        <svg className="beat w-[76%]" viewBox="0 0 24 24" fill="#f53f61"><path d="M12 21.4 10.6 20C5.4 15.4 2 12.3 2 8.5 2 5.4 4.4 3 7.5 3c1.7 0 3.4.8 4.5 2.1C13.1 3.8 14.8 3 16.5 3 19.6 3 22 5.4 22 8.5c0 3.8-3.4 6.9-8.6 11.5L12 21.4Z" /></svg>
      </div>
      <div className="relative mt-10 md:absolute md:left-[900px] md:top-[230px] md:mt-0 md:w-[330px]">
        <div className="stat text-[88px] text-white md:text-[120px]">100<Suffix c="%" /></div>
        <p className={`${P} mt-5`}>{t("of our love, still aimed at our customers.")}</p>
        <p className={`${P} mt-4`}>{t("Expect the same number next year.")}</p>
      </div>
    </section>
  );
}

// ---------- thank you ----------
const SHARE = [
  { label: "Share", Icon: Share2, bg: "bg-sky" },
  { label: "Copy link", Icon: Link, bg: "bg-mint" },
  { label: "Email", Icon: Mail, bg: "bg-plum" },
  { label: "Download PDF", Icon: Download, bg: "bg-coral" },
];

function ThankYou() {
  const t = useT();
  const word = "zh-title ty chnum bg-white text-[104px] uppercase leading-[0.82] md:text-[300px]";
  return (
    <section className="relative mx-auto w-full max-w-[1300px] overflow-hidden px-6 pb-16 pt-10 md:h-[900px] md:px-0 md:pb-0 md:pt-[80px]">
      <div className="relative">
        <p className={word} style={{ fontStretch: "100%" }}>{t("Thank")}</p>
        <div className="relative z-10 my-[-10px] flex md:my-[-60px] md:ml-[110px]">
          {SHARE.map(({ label, Icon, bg }) => (
            <a key={label} href="#" aria-label={t(label)} className={`flex h-[80px] flex-1 items-center justify-center ${bg} text-white transition-opacity duration-300 ease-in-out hover:opacity-80 md:h-[150px] md:w-[180px] md:flex-none`}>
              <Icon size={44} />
            </a>
          ))}
        </div>
        <p className={word} style={{ fontStretch: "100%" }}>{t("You")}</p>
      </div>
      <footer className="mt-10 flex flex-col gap-2 md:absolute md:bottom-[110px] md:left-[560px] md:mt-0">
        <div className="flex items-center gap-2">
          <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true"><rect x="2" y="6" width="28" height="20" fill="#ffffff" /><path d="M2 6 L16 18 L30 6" fill="none" stroke="#009ff7" strokeWidth="3" /><circle cx="26" cy="7" r="5" fill="#5bd49c" /></svg>
          <span className="text-[24px] font-medium tracking-[-0.01em] text-white">Brightwire</span>
        </div>
        <p className="text-[14px] text-white">{t("Messages your customers actually open.")}</p>
        <p className="text-[12px] text-white/70">{t("© 2026 Brightwire Inc. All rights reserved.")}</p>
      </footer>
    </section>
  );
}

// ---------- app ----------
export default function App() {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    try { if (localStorage.getItem("lang") === "zh") setLangState("zh"); } catch { /* storage blocked */ }
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh" ? ZH["Brightwire 2026 Year in Review"] : "Brightwire 2026 Year in Review";
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("lang", l); } catch { /* storage blocked */ }
  };
  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <div className="relative overflow-x-clip font-sans">
        <Controls />
        <Hero />
        <HeroLineArt />
        <div className="absolute inset-x-0 bottom-0 top-[100svh] bg-sky md:top-[100vh]" aria-hidden="true" />
        <main className="relative z-[1] md:pt-[60px]">
          <Chapter n={1}><Opener n={1} /><ReturnBlock /><MobileBlock /></Chapter>
          <Chapter n={2}><Opener n={2} /><ReachBlock /><CasePanels /><WallOfFame /></Chapter>
          <Chapter n={3}><Opener n={3} /><ReleasesBlock /><AwardsBlock /></Chapter>
          <Chapter n={4}><Opener n={4} /><TeamBlock /><GivingBlock /></Chapter>
          <Chapter n={5}><Opener n={5} /><HackBlock /><LoveBlock /></Chapter>
          <ThankYou />
        </main>
      </div>
    </LangContext.Provider>
  );
}
