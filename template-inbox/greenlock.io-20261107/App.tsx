/* index.css
Google Fonts: https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600&family=Newsreader:opsz,wght@6..72,500&family=Noto+Sans+SC:wght@400;600&family=Noto+Serif+SC:wght@500&display=swap

@import "tailwindcss";
@theme inline {
  --font-sans: "Manrope", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Newsreader", "Noto Serif SC", Georgia, serif;
  --color-ink: #0f3026;
  --color-mist: #e9e8e9;
  --color-paper: #f4f5f3;
  --color-faint: #bebebe;
  --color-dim: #909294;
  --color-ghost: #eceef0;
  --color-lilac: #c9bdfd;
  --color-pine: #1e4a45;
}
html { background: #ffffff; color: #0f3026; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
body { margin: 0; background: #ffffff; font-family: var(--font-sans); }
.display { font-family: var(--font-serif); font-weight: 500; font-size: 10.2vw; line-height: 1; margin: 0; }
.body-l { font-size: 4.04vw; line-height: 1.58; }
.title-s { font-size: 6.37vw; line-height: 1.28; font-weight: 600; margin: 0; }
.row-t { font-size: 4.6vw; line-height: 1.3; }
.cta-l { font-size: 7.2vw; line-height: 1.2; font-weight: 500; }
@media (min-width: 768px) {
  .display { font-size: clamp(36px, 3.785vw, 74px); line-height: 1.095; }
  .body-l { font-size: clamp(15px, 1.432vw, 28px); line-height: 1.357; }
  .title-s { font-size: clamp(20px, 1.841vw, 36px); line-height: 1.278; }
  .row-t { font-size: clamp(18px, 1.841vw, 36px); line-height: 1.28; }
  .cta-l { font-size: clamp(22px, 2.1vw, 41px); }
}
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] .display { line-height: 1.3; word-break: keep-all; }

.blade { transform-box: view-box; transform-origin: 1290px 118px; animation: unfold 1.6s cubic-bezier(.22,1,.36,1) both; }
@keyframes unfold { from { transform: rotate(var(--fold)); opacity: 0; } to { transform: rotate(0deg); opacity: 1; } }
.fan-sway { transform-box: view-box; transform-origin: 1290px 118px; animation: sway 14s ease-in-out 1.8s infinite alternate; }
@keyframes sway { from { transform: rotate(0deg); } to { transform: rotate(-2.5deg); } }
.float { animation: float 9s ease-in-out infinite alternate; }
@keyframes float { from { transform: translateY(-8px) rotate(-4deg); } to { transform: translateY(8px) rotate(4deg); } }
.marquee { display: flex; width: max-content; animation: marquee 40s linear infinite; }
@keyframes marquee { to { transform: translateX(-50%); } }
.reveal { opacity: 0; transform: translateY(35px); transition: opacity .8s cubic-bezier(.22,1,.36,1), transform .8s cubic-bezier(.22,1,.36,1); }
.reveal.in { opacity: 1; transform: none; }
.prow { color: #bebebe; transition: color .4s ease; }
.prow .ico { opacity: .5; transition: opacity .4s ease, transform .6s cubic-bezier(.22,1,.36,1); }
.prow:hover, .prow.on { color: #0f3026; }
.prow:hover .ico, .prow.on .ico { opacity: 1; transform: rotate(-8deg) scale(1.04); }
.swap-a, .swap-b { transition: color .6s ease; }
.swap-a { color: #0f3026; } .swap-b { color: #eceef0; }
.flip .swap-a { color: #eceef0; } .flip .swap-b { color: #0f3026; }
.set-a, .set-b { transition: opacity .6s ease, transform .6s ease; }
.set-b { opacity: 0; transform: translateY(12px); }
.flip .set-a { opacity: 0; transform: translateY(-12px); } .flip .set-b { opacity: 1; transform: none; }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } .reveal { opacity: 1; transform: none; } }

*/
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { motion } from "motion/react";
import { CornerDownRight } from "lucide-react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Plumbline · Independent Wealth Oversight": "Plumbline · 独立财富监督",
  "Plumbline home": "Plumbline 首页",
  "Main": "主导航",
  "Services": "服务",
  "Fees": "收费",
  "Journal": "观点",
  "About us": "关于我们",
  "Client login": "客户登录",
  "Language": "语言",
  "Every Asset.": "每一笔资产，",
  "Plainly Seen.": "都看得清楚。",
  "Independent review that": "独立审视，",
  "keeps your advisers honest": "让你的顾问不敢松懈",
  "Explore services": "查看服务",
  "We review the work of leading": "我们持续审视",
  "private banks and advisers": "各大私人银行与顾问的工作",
  "Independent review across more than $3 billion in client assets": "独立审视的资产，已超过 30 亿美元",
  "Clients cut more than $12 million in avoidable fees each year—capital that stays put and keeps working": "客户每年省下逾 1,200 万美元的冤枉费用——这些资本留在原处，继续发挥作用",
  "ZURICH 2026": "苏黎世 2026",
  "Selected firm": "入选机构",
  "Families set the": "家族决定",
  "investment strategy": "投资策略",
  "Plumbline verifies": "Plumbline 核实",
  "every outcome": "每一个结果",
  "Strategic asset": "战略资产",
  "allocation": "配置",
  "Adviser": "顾问",
  "selection": "遴选",
  "Policy": "基准",
  "portfolio": "组合",
  "Investment": "投资",
  "goals": "目标",
  "Cost": "成本",
  "review": "审视",
  "Performance": "业绩",
  "audit": "审计",
  "Risk": "风险",
  "mapping": "梳理",
  "Ongoing": "持续",
  "oversight": "监督",
  "Full Visibility. No Guesswork.": "看得见全貌，不靠猜测。",
  "Intermediaries profit when clients cannot see the whole picture. Where nobody checks, value quietly slips away. We bring it back into view with independent benchmarks, regular performance audits and returns measured after every fee.": "客户看不清全貌时，中间机构最容易获利；没人核对的地方，价值就会悄悄流失。我们用独立基准、定期业绩审计和扣除全部费用后的回报，把它重新摆到你眼前。",
  "The Quiet Cost of Complexity": "复杂结构的隐性成本",
  "Every adviser says your portfolio is working hard for you. Few mention the layers underneath: stacked fees, overlapping mandates and incentives that pull in other directions. None of this is an accident; it is how the industry is built.": "每位顾问都说你的组合在努力工作，却很少提到底下那几层：叠加的费用、重叠的委托，以及方向不一致的激励。这些都不是意外，而是行业本身的结构。",
  "Interests That Line Up": "利益站在同一边",
  "We sell no funds and manage no money. Our only role is to work for the family that hires us, so full control stays with you. If we do our job well, you keep us for years because the work is useful, not because leaving is hard.": "我们不卖基金，也不替人管钱，唯一的角色是为聘请我们的家族做事，控制权始终在你手里。如果我们做得好，你会留我们很多年，是因为工作有用，而不是因为难以离开。",
  "Ready for the Next Generation": "为下一代做好准备",
  "Will the people inheriting your wealth understand how it is run? We document structures, decisions and reporting in plain language so a handover does not start from zero.": "将来接手财富的人，能看懂它是怎么运作的吗？我们用平实的语言记录架构、决策和报告，让交接不必从零开始。",
  "Show slide 1": "显示第 1 页",
  "Show slide 2": "显示第 2 页",
  "See our services": "了解我们的服务",
  "Fee Review": "费用审视",
  "& Savings": "与节省",
  "Map every charge across your banks, compare it with market rates and find the costs that add nothing to your results.": "梳理你在各家银行的每一笔收费，对照市场水平，找出那些对结果毫无帮助的成本。",
  "Audit": "审计",
  "Measure each manager against fair benchmarks, separating skill from luck, with every figure shown after costs.": "用公允的基准衡量每一位管理人，分清实力与运气，所有数字都按扣除成本后列示。",
  "Private Markets": "私募市场",
  "Review": "审视",
  "Apply institutional discipline to private equity and venture holdings so commitments stay deliberate and well paced.": "用机构级的纪律看待私募股权与创投持仓，让每一笔出资都经过深思、节奏得当。",
  "Property Holdings": "房产持有",
  "Monitoring": "监测",
  "Track real estate across cash flow, valuation and currency, and weigh what each building costs you to hold.": "从现金流、估值和币种三方面跟踪名下房产，算清每一处物业的持有成本。",
  "Family Wealth": "家族财富",
  "Reporting": "报告",
  "One clear view of everything you own, written for owners rather than managers and ready for the next decision.": "把你拥有的一切汇成一张清楚的全景图，写给资产的主人而不是管理人，随时支持下一个决定。",
  "Concentration Risk": "集中度风险",
  "Watch": "预警",
  "Spot the exposures that could hurt most in a bad year, long before they turn into losses that take decades to repair.": "提前找出坏年景里伤害最大的敞口，别等它们变成要花几十年才能弥补的损失。",
  "Data Privacy": "数据隐私",
  "& Safekeeping": "与安全保管",
  "Hosted in Europe": "托管在欧洲",
  "Client records live on dedicated servers in a European data centre and follow local data protection law.": "客户资料存放在欧洲数据中心的专用服务器上，并遵守当地的数据保护法规。",
  "Less Data by Design": "从设计上少存数据",
  "Identifying details are removed before anything is stored or analysed, so sensitive information stays private.": "任何资料在存储或分析之前，都会先去掉可识别身份的细节，敏感信息始终保密。",
  "Complete Audit Trail": "完整的审计轨迹",
  "Every access and data transfer is logged, and clients can review the full record at any time.": "每一次访问和数据传输都有记录，客户随时可以查看完整日志。",
  "© Plumbline, 2026": "© Plumbline，2026",
  "Privacy Policy": "隐私政策",
  "Rosengasse 7, 8001 Zurich, Switzerland": "瑞士苏黎世 Rosengasse 7 号，邮编 8001"
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
function useT(): T {
  const { lang } = useContext(LangContext);
  return useCallback((s: string) => (lang === "zh" ? ZH[s] ?? s : s), [lang]);
}

const EASE = [0.22, 1, 0.36, 1] as const;

function Reveal({ className, children, as = "div" }: { className?: string; children: ReactNode; as?: "div" | "a" | "h2" }) {
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: EASE }}
    >
      {children}
    </Comp>
  );
}

/* ---------- data ---------- */
const NAV = ["Services", "Fees", "Journal", "About us"];
const BANKS: [string, string][] = [
  ["Ashcombe", "font-serif text-[26px]"],
  ["Vireaux Frères", "font-serif text-[24px] italic"],
  ["LINDQVIST PRIVAT", "text-[15px] font-semibold tracking-[0.18em]"],
  ["Marlowe Trust", "text-[24px] font-medium"],
  ["Ostend Capital", "font-serif text-[25px]"],
  ["Calder & Rowe", "text-[22px] font-semibold tracking-tight"],
  ["Brightmoor", "font-serif text-[27px] italic"],
  ["KESSLING", "text-[18px] font-semibold tracking-[0.3em]"],
];
const LABEL_POS = [
  "left-0 top-0 md:left-[45px] md:top-[27px]",
  "left-[40%] top-[72px] md:left-[95px] md:top-[131px]",
  "left-[8%] top-[150px] md:left-[49px] md:top-[227px]",
  "left-[55%] top-[222px] md:left-0 md:top-[330px]",
];
const SET_A: [string, string][] = [["Strategic asset", "allocation"], ["Adviser", "selection"], ["Policy", "portfolio"], ["Investment", "goals"]];
const SET_B: [string, string][] = [["Cost", "review"], ["Performance", "audit"], ["Risk", "mapping"], ["Ongoing", "oversight"]];
const PAGES: [string, string][][] = [
  [
    ["Full Visibility. No Guesswork.", "Intermediaries profit when clients cannot see the whole picture. Where nobody checks, value quietly slips away. We bring it back into view with independent benchmarks, regular performance audits and returns measured after every fee."],
    ["The Quiet Cost of Complexity", "Every adviser says your portfolio is working hard for you. Few mention the layers underneath: stacked fees, overlapping mandates and incentives that pull in other directions. None of this is an accident; it is how the industry is built."],
  ],
  [
    ["Interests That Line Up", "We sell no funds and manage no money. Our only role is to work for the family that hires us, so full control stays with you. If we do our job well, you keep us for years because the work is useful, not because leaving is hard."],
    ["Ready for the Next Generation", "Will the people inheriting your wealth understand how it is run? We document structures, decisions and reporting in plain language so a handover does not start from zero."],
  ],
];
const SOLIDS: Record<string, ReactNode> = {
  cube: (<><path d="M60 14L100 37L60 60L20 37Z" fill="#f1effa" /><path d="M20 37L60 60V106L20 83Z" fill="#e4def9" /><path d="M60 60L100 37V83L60 106Z" fill="#d9d2ff" /></>),
  prism: (<><path d="M30 92L60 40L90 92Z" fill="#e4def9" /><path d="M60 40L80 26L110 78L90 92Z" fill="#d9d2ff" /><path d="M30 92L50 78H110" /></>),
  star: (<><path d="M60 12L72 48L108 60L72 72L60 108L48 72L12 60L48 48Z" fill="#f1effa" /><path d="M60 12V108M12 60H108M48 48L72 72M72 48L48 72" strokeOpacity=".6" /></>),
  house: (<><path d="M25 60L50 35L75 60V100H25Z" fill="#e4def9" /><path d="M50 35L70 21L95 46L75 60Z" fill="#f1effa" /><path d="M75 60L95 46V86L75 100Z" fill="#d9d2ff" /></>),
  octa: (<><path d="M60 10L18 60L60 74Z" fill="#f1effa" /><path d="M60 10L60 74L102 60Z" fill="#d9d2ff" /><path d="M18 60L60 74L60 110Z" fill="#e4def9" /><path d="M60 74L102 60L60 110Z" fill="#c9bdfd" /></>),
  pyr: (<><path d="M60 14L18 92L66 106Z" fill="#e4def9" /><path d="M60 14L66 106L104 82Z" fill="#d9d2ff" /><path d="M18 92L60 72L104 82" strokeOpacity=".5" /></>),
};
const SERVICES: [string, string, string, string][] = [
  ["Fee Review", "& Savings", "Map every charge across your banks, compare it with market rates and find the costs that add nothing to your results.", "cube"],
  ["Performance", "Audit", "Measure each manager against fair benchmarks, separating skill from luck, with every figure shown after costs.", "prism"],
  ["Private Markets", "Review", "Apply institutional discipline to private equity and venture holdings so commitments stay deliberate and well paced.", "star"],
  ["Property Holdings", "Monitoring", "Track real estate across cash flow, valuation and currency, and weigh what each building costs you to hold.", "house"],
  ["Family Wealth", "Reporting", "One clear view of everything you own, written for owners rather than managers and ready for the next decision.", "octa"],
  ["Concentration Risk", "Watch", "Spot the exposures that could hurt most in a bad year, long before they turn into losses that take decades to repair.", "pyr"],
];
const SECURITY: [string, string][] = [
  ["Hosted in Europe", "Client records live on dedicated servers in a European data centre and follow local data protection law."],
  ["Less Data by Design", "Identifying details are removed before anything is stored or analysed, so sensitive information stays private."],
  ["Complete Audit Trail", "Every access and data transfer is logged, and clients can review the full record at any time."],
];
const BLADES: { d: string; fill: string; fold?: string; delay?: string }[] = [
  {
    "d": "M1290 118L-192 -117A1500 1500 0 0 1 -91 -468Z",
    "fill": "#f3f3f1"
  },
  {
    "d": "M1290 118L153 -512A1300 1300 0 0 1 280 -700Z",
    "fill": "#eeeeec"
  },
  {
    "d": "M1290 118L1097 -555A700 700 0 0 1 1290 -582Z",
    "fill": "#f1f1ef"
  },
  {
    "d": "M1290 118L1981 228A700 700 0 0 1 1890 479Z",
    "fill": "#ededeb"
  },
  {
    "d": "M1290 118L1571 -194A420 420 0 0 1 1630 -129Z",
    "fill": "#b4a6fb",
    "fold": "-40deg",
    "delay": ".05s"
  },
  {
    "d": "M1290 118L576 378A760 760 0 0 1 532 171Z",
    "fill": "#c9bdfd",
    "fold": "0deg",
    "delay": "0.10s"
  },
  {
    "d": "M1290 118L690 479A700 700 0 0 1 621 323Z",
    "fill": "#1e4a45",
    "fold": "12deg",
    "delay": "0.16s"
  },
  {
    "d": "M1290 118L690 677A820 820 0 0 1 559 490Z",
    "fill": "#c9bdfd",
    "fold": "23deg",
    "delay": "0.22s"
  },
  {
    "d": "M1290 118L838 729A760 760 0 0 1 712 612Z",
    "fill": "#1e4a45",
    "fold": "35deg",
    "delay": "0.28s"
  },
  {
    "d": "M1290 118L933 901A860 860 0 0 1 743 782Z",
    "fill": "#c9bdfd",
    "fold": "46deg",
    "delay": "0.34s"
  },
  {
    "d": "M1290 118L1083 891A800 800 0 0 1 927 831Z",
    "fill": "#1e4a45",
    "fold": "57deg",
    "delay": "0.40s"
  },
  {
    "d": "M1290 118L1235 1016A900 900 0 0 1 1004 971Z",
    "fill": "#c9bdfd",
    "fold": "67deg",
    "delay": "0.46s"
  },
  {
    "d": "M1290 118L1356 955A840 840 0 0 1 1195 953Z",
    "fill": "#1e4a45",
    "fold": "77deg",
    "delay": "0.52s"
  },
  {
    "d": "M1290 118L1547 1043A960 960 0 0 1 1332 1077Z",
    "fill": "#c9bdfd",
    "fold": "87deg",
    "delay": "0.58s"
  }
];

/* ---------- pieces ---------- */
function Laurel({ flip = false }: { flip?: boolean }) {
  return (
    <svg className={`h-[40px] w-[17px] md:h-[52px] md:w-[22px] ${flip ? "-scale-x-100" : ""}`} viewBox="0 0 28 64" fill="#0f3026" aria-hidden="true">
      <path d="M20 61C8 49 5 27 14 4" stroke="#0f3026" strokeWidth="1.6" fill="none" />
      <ellipse cx="12" cy="52" rx="3" ry="7" transform="rotate(-38 12 52)" />
      <ellipse cx="8" cy="40" rx="3" ry="7" transform="rotate(-18 8 40)" />
      <ellipse cx="7.5" cy="28" rx="3" ry="6.5" transform="rotate(-2 7.5 28)" />
      <ellipse cx="9.5" cy="17" rx="2.8" ry="6" transform="rotate(14 9.5 17)" />
      <ellipse cx="14" cy="7" rx="2.5" ry="5" transform="rotate(30 14 7)" />
      <ellipse cx="20" cy="45" rx="2.6" ry="6" transform="rotate(38 20 45)" />
      <ellipse cx="17" cy="32" rx="2.4" ry="5.5" transform="rotate(26 17 32)" />
    </svg>
  );
}

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div role="group" aria-label={t("Language")} className="flex rounded-full border border-ink/25 p-0.5">
      {(["en", "zh"] as Lang[]).map((l) => (
        <button
          key={l}
          type="button"
          data-lang={l}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`h-7 rounded-full px-2.5 text-[13px] font-semibold leading-none transition-colors duration-300 ${lang === l ? "bg-ink text-white" : "text-ink hover:bg-ink/10"}`}
        >
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

function Nav() {
  const t = useT();
  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 flex h-[46px] items-center justify-between px-6 text-ink md:h-[53px] md:px-[max(24px,calc((100vw-1940px)/2))]"
    >
      <a href="#" aria-label={t("Plumbline home")} className="flex items-center gap-2">
        <svg className="h-7 w-4" viewBox="0 0 16 28" fill="none">
          <path d="M8 1v7" stroke="#0f3026" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M8 8l5.5 8L8 27l-5.5-11z" fill="#0f3026" />
          <path d="M8 8v19" stroke="#c9bdfd" strokeWidth="1" />
        </svg>
        <span className="font-serif text-[22px] font-medium leading-none md:text-[26px]">Plumbline</span>
      </a>
      <nav aria-label={t("Main")} className="absolute left-[49.6%] hidden items-center gap-6 md:flex">
        {NAV.map((n) => (
          <a key={n} href={n === "Services" ? "#services" : "#"} className="body-l transition-opacity duration-300 hover:opacity-60">{t(n)}</a>
        ))}
      </nav>
      <div className="flex items-center gap-4">
        <a href="#" className="body-l hidden transition-opacity duration-300 hover:opacity-60 md:inline">{t("Client login")}</a>
        <LanguageSwitch />
      </div>
    </motion.header>
  );
}

function Hero() {
  const t = useT();
  const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } } };
  return (
    <section className="relative h-[100svh] min-h-[640px] overflow-hidden bg-mist px-6">
      <svg className="absolute inset-x-0 top-0 h-[62%] w-full md:inset-0 md:h-full" viewBox="0 0 1440 900" preserveAspectRatio="xMaxYMin slice" aria-hidden="true">
        <defs><filter id="soft" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="7" /></filter></defs>
        <g className="fan-sway" filter="url(#soft)">
          {BLADES.map((b, i) => (
            <path key={i} d={b.d} fill={b.fill} className={b.fold ? "blade" : undefined} style={b.fold ? ({ "--fold": b.fold, animationDelay: b.delay } as CSSProperties) : undefined} />
          ))}
        </g>
      </svg>
      <motion.div
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } } }}
        className="relative z-10 mx-auto flex h-full w-full max-w-[1940px] flex-col items-center justify-end pb-16 text-center md:items-start md:justify-center md:pb-0 md:text-left"
      >
        <motion.h1 variants={item} className="display">{t("Every Asset.")}<br />{t("Plainly Seen.")}</motion.h1>
        <motion.p variants={item} className="body-l mt-6 md:mt-9">{t("Independent review that")}<br className="hidden md:block" /> {t("keeps your advisers honest")}</motion.p>
        <motion.a variants={item} href="#services" className="cta-l mt-8 inline-flex items-center gap-2 transition-opacity duration-300 hover:opacity-60 md:mt-14">
          {t("Explore services")} <CornerDownRight className="size-[0.9em]" strokeWidth={1.8} />
        </motion.a>
      </motion.div>
    </section>
  );
}

function ManagerStrip() {
  const t = useT();
  const track = (hidden: boolean) => (
    <div className="flex shrink-0 items-center gap-16 pr-16 text-ink opacity-80" aria-hidden={hidden || undefined}>
      {BANKS.map(([name, cls]) => <span key={name} className={cls}>{name}</span>)}
    </div>
  );
  return (
    <div className="flex flex-col gap-4 py-6 md:flex-row md:items-center md:gap-12 md:py-[31px] md:pl-[27px]">
      <p className="body-l shrink-0 px-6 md:w-[300px] md:px-0">{t("We review the work of leading")}<br />{t("private banks and advisers")}</p>
      <div className="relative min-w-0 flex-1 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" />
        <div className="marquee">{track(false)}{track(true)}</div>
      </div>
    </div>
  );
}

function Oversight() {
  const t = useT();
  return (
    <section className="flex flex-col items-center bg-paper px-6 py-16 text-center md:py-[94px]">
      <Reveal className="flex max-w-[660px] flex-col items-center">
        <h2 className="display">{t("Independent review across more than $3 billion in client assets")}</h2>
        <p className="body-l mt-6 max-w-[520px] md:mt-[30px]">{t("Clients cut more than $12 million in avoidable fees each year—capital that stays put and keeps working")}</p>
      </Reveal>
      <Reveal className="mt-14 grid w-full grid-cols-2 items-center justify-items-center gap-y-8 md:mt-[100px] md:flex md:justify-center md:gap-[83px]">
        <div className="flex h-[70px] items-center gap-1.5 text-ink md:gap-3">
          <Laurel /><span className="whitespace-nowrap font-serif text-[19px] font-medium md:text-[28px]">Ledger Review</span><Laurel flip />
        </div>
        <div className="flex h-[70px] items-center gap-1.5 text-ink md:gap-3">
          <Laurel />
          <span className="flex flex-col items-center">
            <span className="whitespace-nowrap font-serif text-[14px] leading-none md:text-[20px]">Atlas Wealth Awards</span>
            <span className="mt-1 bg-ink px-1.5 text-[9px] font-semibold tracking-[0.2em] text-white">{t("ZURICH 2026")}</span>
          </span>
          <Laurel flip />
        </div>
        <div className="col-span-2 flex h-[70px] items-center gap-1.5 text-ink md:gap-3 md:col-span-1">
          <Laurel />
          <span className="flex flex-col items-start">
            <span className="text-[9px] font-medium uppercase tracking-[0.12em]">{t("Selected firm")}</span>
            <span className="whitespace-nowrap text-[17px] font-semibold tracking-tight md:text-[19px]">Foundry Fintech 50</span>
          </span>
          <Laurel flip />
        </div>
      </Reveal>
    </section>
  );
}

function Strategy() {
  const t = useT();
  const ref = useRef<HTMLDivElement>(null);
  const [flip, setFlip] = useState(false);
  useEffect(() => {
    const on = () => ref.current && setFlip(ref.current.getBoundingClientRect().top < innerHeight * 0.45);
    on();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, []);
  const labels = (set: [string, string][], cls: string) => (
    <div className={`${cls} absolute inset-0`}>
      {set.map(([a, b], i) => <p key={a} className={`body-l absolute ${LABEL_POS[i]}`}>{t(a)}<br />{t(b)}</p>)}
    </div>
  );
  return (
    <div ref={ref} className={`relative flex flex-col gap-10 px-6 py-12 md:mt-[47px] md:min-h-[386px] md:flex-row md:items-stretch md:justify-between md:gap-0 md:px-[27px] md:py-0 ${flip ? "flip" : ""}`}>
      <div className="flex flex-col justify-between gap-6 md:w-[560px]">
        <h2 className="display swap-a">{t("Families set the")}<br />{t("investment strategy")}</h2>
        <h2 className="display swap-b">{t("Plumbline verifies")}<br />{t("every outcome")}</h2>
      </div>
      <div className="flex flex-1 items-center justify-center">
        <svg className="float h-[260px] w-[260px] md:h-[320px] md:w-[320px]" viewBox="0 0 320 320" aria-hidden="true">
          <defs>
            <filter id="haze" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="14" /></filter>
            <clipPath id="hex"><path d="M160 20L281.2 90V230L160 300L38.8 230V90Z" /></clipPath>
          </defs>
          <g stroke="#ffffff" strokeOpacity=".7" strokeWidth="1" strokeLinejoin="round">
            <path d="M160 98L213.7 191L106.3 191Z" fill="#f6f5fb" />
            <path d="M160 98L213.7 191L281.2 90Z" fill="#e4def9" />
            <path d="M213.7 191L106.3 191L160 300Z" fill="#c9bdfd" />
            <path d="M106.3 191L160 98L38.8 90Z" fill="#ece9f7" />
            <path d="M160 20L281.2 90L160 98Z" fill="#d9d2ff" />
            <path d="M281.2 90L281.2 230L213.7 191Z" fill="#1e4a45" fillOpacity=".85" />
            <path d="M281.2 230L160 300L213.7 191Z" fill="#3d6460" />
            <path d="M160 300L38.8 230L106.3 191Z" fill="#c9bdfd" />
            <path d="M38.8 230L38.8 90L106.3 191Z" fill="#b4a6fb" />
            <path d="M38.8 90L160 20L160 98Z" fill="#f1effa" />
          </g>
          <g clipPath="url(#hex)"><ellipse cx="232" cy="150" rx="52" ry="78" fill="#1e4a45" opacity=".35" filter="url(#haze)" /></g>
        </svg>
      </div>
      <div className="relative min-h-[300px] md:w-[300px]">
        {labels(SET_A, "set-a")}
        {labels(SET_B, "set-b")}
      </div>
    </div>
  );
}

function Principles() {
  const t = useT();
  const [active, setActive] = useState(0);
  const [offset, setOffset] = useState(0);
  const pageRefs = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    const on = () => {
      const desk = matchMedia("(min-width: 768px)").matches;
      setOffset(desk ? pageRefs.current[active]?.offsetLeft ?? 0 : 0);
    };
    on();
    addEventListener("resize", on);
    return () => removeEventListener("resize", on);
  }, [active]);
  return (
    <section className="overflow-hidden bg-paper px-6 py-14 md:mt-[48px] md:px-[27px] md:py-[88px]">
      <div className="mx-auto w-full max-w-[1940px]">
        <div className="relative flex flex-col gap-10 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] md:flex-row md:gap-[8%]" style={{ transform: offset ? `translateX(${-offset}px)` : undefined }}>
          {PAGES.map((cards, k) => (
            <div
              key={k}
              ref={(el) => { pageRefs.current[k] = el; }}
              onClick={() => k !== active && setActive(k)}
              className={`flex w-full shrink-0 flex-col gap-10 transition-colors duration-500 max-md:!text-ink md:w-[92%] md:flex-row md:justify-between md:gap-0 ${k === active ? "text-ink" : "text-dim"}`}
            >
              {cards.map(([h, p]) => (
                <Reveal key={h} className="md:w-[46%]">
                  <h3 className="title-s">{t(h)}</h3>
                  <p className="body-l mt-3">{t(p)}</p>
                </Reveal>
              ))}
            </div>
          ))}
        </div>
        <div className="mt-[72px] hidden justify-center gap-1.5 md:flex">
          {PAGES.map((_, k) => (
            <button key={k} type="button" aria-label={t(`Show slide ${k + 1}`)} onClick={() => setActive(k)} className={`size-3 rounded-full border border-ink transition-colors duration-300 ${k === active ? "bg-ink" : "bg-paper"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  const t = useT();
  const refs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [on, setOn] = useState(-1);
  useEffect(() => {
    const f = () => {
      const vh = innerHeight;
      let best = -1, bd = Infinity;
      refs.current.forEach((r, i) => {
        if (!r) return;
        const b = r.getBoundingClientRect();
        const d = Math.abs(b.top + b.height / 2 - vh / 2);
        if (d < bd) { bd = d; best = i; }
      });
      setOn(bd < vh * 0.22 ? best : -1);
    };
    f();
    addEventListener("scroll", f, { passive: true });
    addEventListener("resize", f);
    return () => { removeEventListener("scroll", f); removeEventListener("resize", f); };
  }, []);
  return (
    <div id="services" className="px-6 pt-14 md:px-[27px] md:pt-[70px]">
      <Reveal as="h2" className="display mx-auto max-w-[1940px]">{t("See our services")}</Reveal>
      <div className="mx-auto mt-10 flex max-w-[1940px] flex-col gap-4 md:mt-[95px] md:gap-12">
        {SERVICES.map(([a, b, desc, solid], i) => (
          <motion.a
            key={a}
            ref={(el: HTMLAnchorElement | null) => { refs.current[i] = el; }}
            href="#"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: EASE }}
            className={`prow flex items-center gap-6 md:items-start md:gap-0 ${on === i ? "on" : ""}`}
          >
            <div className="row-t w-[62%] md:w-[271px]">{t(a)}<br />{t(b)}</div>
            <div className="ico order-last ml-auto size-[60px] md:order-none md:ml-[133px] md:size-[147px]">
              <svg viewBox="0 0 120 120" className="h-full w-full" fill="none" stroke="#9aa0a6" strokeWidth="1.2" strokeLinejoin="round" aria-hidden="true">{SOLIDS[solid]}</svg>
            </div>
            <div className="row-t hidden md:ml-[134px] md:block md:w-[701px]">{t(desc)}</div>
          </motion.a>
        ))}
      </div>
    </div>
  );
}

function Security() {
  const t = useT();
  return (
    <section className="flex flex-col gap-12 px-6 py-16 md:mt-[71px] md:flex-row md:justify-between md:px-[27px] md:py-[94px]">
      <Reveal className="flex flex-col items-center gap-8 text-center md:w-[42%] md:items-start md:justify-end md:text-left">
        <svg className="h-[150px] w-[125px] md:h-[200px] md:w-[166px]" viewBox="0 0 200 240" aria-hidden="true">
          <defs>
            <linearGradient id="lockBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d9d2ff" /><stop offset=".55" stopColor="#c9bdfd" /><stop offset="1" stopColor="#1e4a45" /></linearGradient>
            <linearGradient id="lockLine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c9bdfd" /><stop offset="1" stopColor="#1e4a45" /></linearGradient>
          </defs>
          <path d="M55 112V72a45 45 0 0 1 90 0v40" fill="none" stroke="url(#lockLine)" strokeWidth="16" strokeLinecap="round" />
          <rect x="28" y="104" width="144" height="118" rx="18" fill="url(#lockBody)" />
          <path d="M28 140L100 104L172 150V122L100 104Z" fill="#ffffff" fillOpacity=".35" />
          <circle cx="100" cy="152" r="11" fill="#ffffff" fillOpacity=".85" />
          <rect x="95" y="158" width="10" height="26" rx="5" fill="#ffffff" fillOpacity=".85" />
        </svg>
        <h2 className="display">{t("Data Privacy")}<br />{t("& Safekeeping")}</h2>
      </Reveal>
      <div className="flex flex-col gap-10 md:w-[701px]">
        {SECURITY.map(([h, p]) => (
          <Reveal key={h}>
            <h3 className="title-s">{t(h)}</h3>
            <p className="body-l mt-3 max-w-[560px]">{t(p)}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  const t = useT();
  return (
    <footer className="flex flex-col-reverse gap-8 bg-white px-6 pb-[18px] pt-[37px] text-[15px] leading-[1.6] text-ink md:flex-row md:justify-between md:px-[27px] md:text-[length:max(13px,1.1vw)]">
      <div className="md:w-[42%]">
        <p>{t("© Plumbline, 2026")}</p>
        <a href="#" className="block transition-opacity duration-300 hover:opacity-60">{t("Privacy Policy")}</a>
      </div>
      <div className="flex md:block md:w-[701px]">
        <p className="w-1/2 md:w-auto">{t("Rosengasse 7, 8001 Zurich, Switzerland")}</p>
        <p className="w-1/2 text-right md:w-auto md:text-left">
          <a href="mailto:hello@plumbline.example" className="transition-opacity duration-300 hover:opacity-60 md:mr-6">hello@plumbline.example</a>
          <br className="md:hidden" />
          <a href="#" className="transition-opacity duration-300 hover:opacity-60">LinkedIn</a>
        </p>
      </div>
    </footer>
  );
}

export default function App() {
  const [lang, setLangState] = useState<Lang>(() => {
    try { return typeof localStorage !== "undefined" && localStorage.getItem("lang") === "zh" ? "zh" : "en"; } catch { return "en"; }
  });
  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("lang", l); } catch { /* ignore */ }
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh" ? ZH["Plumbline · Independent Wealth Oversight"] : "Plumbline · Independent Wealth Oversight";
  }, [lang]);
  const value = useMemo(() => ({ lang, setLang }), [lang, setLang]);
  return (
    <LangContext.Provider value={value}>
      <Nav />
      <main className="relative bg-white text-ink font-sans">
        <Hero />
        <ManagerStrip />
        <Oversight />
        <Strategy />
        <Principles />
        <Services />
        <Security />
      </main>
      <Footer />
    </LangContext.Provider>
  );
}
