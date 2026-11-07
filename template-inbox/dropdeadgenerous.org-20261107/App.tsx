/* index.css
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;900&family=Silkscreen:wght@700&family=Jacquard+12&family=Noto+Sans+SC:wght@400;500;900&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-canvas: #f1f1f2;
  --color-ink: #2c2c2c;
  --color-sun: #fcff51;
  --color-iris: #9887ff;
  --color-mint: #55bd74;
  --color-smoke: #616161;
  --color-line: #d9d9d9;
  --color-heart: #ef2b2b;
}
html, body { overflow-x: clip; }
html { background: #f1f1f2; color: #2c2c2c; -webkit-font-smoothing: antialiased; }
body {
  background-color: #f1f1f2;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='164' height='164'%3E%3Cpath d='M80 80l4 4M84 80l-4 4' stroke='%23c4c4c8' stroke-width='1.3'/%3E%3C/svg%3E");
}
.gl-px { font-family: "Silkscreen", "Noto Sans SC", monospace; font-weight: 700; font-size: .86em; line-height: 0; }
.gl-bl { font-family: "Jacquard 12", "Noto Sans SC", serif; font-size: 1.18em; line-height: 0; }
.gl-heavy { font-weight: 900; }
.gl-shift { position: relative; display: inline-block; -webkit-text-fill-color: transparent; }
.gl-shift::before, .gl-shift::after { content: attr(data-ch); position: absolute; left: 0; top: 0; -webkit-text-fill-color: currentColor; }
.gl-shift::before { clip-path: inset(0 0 52% 0); transform: translateX(-0.07em); }
.gl-shift::after { clip-path: inset(48% 0 0 0); transform: translateX(0.09em); }
.hl { background-image: linear-gradient(transparent 0 8px, var(--hl) 8px calc(100% - 8px), transparent calc(100% - 8px) 100%); background-repeat: no-repeat; background-size: 0% 100%; padding: 0 8px; margin: 0 -2px; animation: hlSwipe 1.4s cubic-bezier(0.23, 1, 0.32, 1) both paused; }
.hl.in { animation-play-state: running; }
@keyframes hlSwipe { from { background-size: 0% 100%; } to { background-size: 100% 100%; } }
@media (max-width: 639px) { .hl { background-image: linear-gradient(transparent 0 2.8px, var(--hl) 2.8px calc(100% - 2.8px), transparent calc(100% - 2.8px) 100%); padding: 0 3px; } }
.marquee-team { animation: slideThird 60s linear infinite; }
@keyframes slideThird { to { transform: translateX(-33.3333%); } }
.marquee-row { display: inline-block; white-space: nowrap; animation: slideHalf 80s linear infinite; }
.marquee-row.rev { animation-direction: reverse; animation-duration: 95s; }
@keyframes slideHalf { to { transform: translateX(-50%); } }
.fade-edges { -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 8%, #000 92%, transparent 100%); mask-image: linear-gradient(90deg, transparent 0, #000 8%, #000 92%, transparent 100%); }
.nav-btn[data-active="grants"] { background: #fcff51; }
.nav-btn[data-active="talks"] { background: #9887ff; }
.nav-btn[data-active="dispatches"] { background: #55bd74; }
.lang-btn { height: 30px; padding: 0 10px; border-radius: 4px; font-size: 15px; color: #2c2c2c; background: #ffffff; transition: background-color .2s ease, color .2s ease; }
.lang-btn[aria-pressed="true"] { background: #2c2c2c; color: #ffffff; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .display-zh { line-height: 1.3; }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
  .hl { background-size: 100% 100%; }
}
*/
import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Banknote, Eye, Mail, Megaphone, Mic, Newspaper, Play, RotateCw, VolumeX, X } from "lucide-react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Passalong · A Global Micro-Grant Experiment": "Passalong · 一场全球小额资助实验",
  "Join our letter": "订阅我们的周报",
  ". Weekly-ish.": "，大概每周一封。",
  "Tracking what happens after people give": "记录人们给予之后发生的一切",
  "Passalong is an open-ended test of human kindness.": "Passalong 是一场没有终点的人类善意实验。",
  "We back small good ideas with": "我们用",
  "$400 grants": "400 美元小额资助",
  "→ study what follows → tell the story on": "扶持善意的小点子 → 追踪后续 → 把故事讲上",
  "stage": "讲台",
  "→ and write it all down in": "→ 再把一切写进",
  "field notes": "田野笔记",
  "first_payout_day.mov": "首次发放日_录像",
  "Grants": "资助",
  "Passalong began with a question scribbled on a napkin: what happens if strangers simply trust each other with a little money? We suspect the answer is better than most people expect.": "Passalong 起源于餐巾纸上潦草写下的一个问题：如果陌生人之间愿意把一点钱托付给彼此，会发生什么？我们猜，答案会比大多数人想的更好。",
  "We are giving away $400,000 as $400 grants to 1,000 people across the planet. Nobody has told us what they will do with it.": "我们正把 40 万美元拆成 1,000 份、每份 400 美元，送给世界各地的人。没人告诉我们他们会拿它做什么。",
  "We're betting it turns out well.": "我们赌它会有个好结果。",
  "people funded": "人已获资助",
  "still to go": "美元待送出",
  "Invite_Window_v2": "邀请窗口_v2",
  "Got an idea that $400 could set in motion? We'll stick with you from start to finish.": "有个 400 美元就能启动的点子？从头到尾，我们都陪着你。",
  "Browse funded ideas": "看看已资助的点子",
  "Apply for a grant": "申请资助",
  "Talks": "演讲",
  "We bring the experiment into offices and conference halls, sharing what the grants have taught us about trust at work.": "我们把这场实验带进办公室和会场，分享资助教会我们的事：职场里的信任是怎么回事。",
  "Teams get a front-row view of a live experiment in giving: the surprises, the stumbles and the stories. Want the full rundown on sessions? There's a separate page for that.": "团队可以坐在第一排，看一场正在进行的给予实验：惊喜、波折和故事都有。想了解每场演讲的详情？我们另有一页专门介绍。",
  "Book a talk": "预约演讲",
  "Field notes": "田野笔记",
  "Our newsletter is where we think out loud about what the grants are teaching us, week by week.": "我们的周报是一边想一边写的地方：每周记下这些资助又教会了我们什么。",
  "Why are so many grantees night owls?": "为什么这么多受助人是夜猫子？",
  "And what late-night habits might reveal about the people who choose to give.": "以及深夜习惯能告诉我们，选择给予的都是些什么人。",
  "Read more": "阅读全文",
  "4 min read": "4 分钟读完",
  "A $400 picnic that fed an entire street": "一场 400 美元的野餐，喂饱了整条街",
  "Grantee #0174 planned lunch for twelve neighbours. Ninety turned up, and nobody went home hungry.": "0174 号受助人原本只准备了十二位邻居的午饭，结果来了九十个人，没有一个饿着肚子回家。",
  "6 min read": "6 分钟读完",
  "Twelve months, one experiment": "十二个月，一场实验",
  "Our first birthday is close, so here is an honest look back at what worked and what didn't.": "一周年快到了，我们老老实实回头看看：哪些做对了，哪些没有。",
  "9 min read": "9 分钟读完",
  "Join the letter": "订阅周报",
  "Our crew": "我们的团队",
  "A tiny core crew runs things day to day, with a long tail of volunteers spread around the globe.": "日常运转靠一个很小的核心团队，背后还有散落在世界各地的一大群志愿者。",
  "Like what we're up to? Say hello.": "喜欢我们在做的事？来打个招呼吧。",
  "Founder / Big ideas": "创始人 / 大点子",
  "Co-founder / Community": "联合创始人 / 社区",
  "Community lead": "社区负责人",
  "Partnerships": "合作伙伴",
  "Talks lead": "演讲负责人",
  "Press": "媒体报道",
  "A handful of newsrooms and podcasts have covered us so far, which has been lovely.": "到目前为止，已有几家媒体和播客报道过我们，这让人很开心。",
  "Retired teacher turns $400 into a free bike repair stall": "退休老师用 400 美元开了个免费修车摊",
  "What would you build with a small grant?": "如果有一笔小额资助，你会做点什么？",
  "Inside the kindness experiment": "走进这场善意实验",
  "Send a press note": "媒体联系",
  "A free bike repair stall": "免费修车摊",
  "Karaoke night for the night shift": "夜班工人的卡拉 OK 之夜",
  "A fridge anyone can fill": "人人都能补货的共享冰箱",
  "Swim lessons for grandparents": "给爷爷奶奶的游泳课",
  "The bus stop book swap": "公交站换书角",
  "Tea for the whole tower block": "请整栋楼喝茶",
  "A mural for #KindStreet": "#KindStreet 街头壁画",
  "Hot meals on wheels": "流动热饭车",
  "BACK TO": "回到",
  "TOP": "顶部",
  "Say hello": "打个招呼",
  "Got an idea, a partnership or just a question?": "有点子、想合作，或者只是有个问题？",
  "Explore": "浏览",
  "The grant experiment": "资助实验",
  "Talks & sessions": "演讲与分享",
  "Field notes letter": "田野笔记周报",
  "Meet the crew": "认识团队",
  "Notes": "笔记",
  "The letter": "周报",
  "Good news, sent weekly. Mostly.": "好消息，每周一封。大多数时候。",
  "Subscribe by email": "邮件订阅",
  "Language": "语言",
  "Two friends on a bench looking out at the hills": "两位朋友坐在长椅上眺望山丘",
  "Woman in sunglasses holding wild daisies": "戴墨镜、手捧野雏菊的女人",
  "Barefoot walk through the woods in a white dress": "穿白裙赤脚走在林间",
  "Woman reading on a sunny afternoon": "午后阳光里读书的女人",
  "Hiker in a knit hat and amber jacket": "戴毛线帽、穿琥珀色外套的徒步者",
  "Mother and daughter hugging on a cobbled street": "在石板街上相拥的母女",
  "Woman sitting on rocks at golden hour": "黄昏时坐在岩石上的女人",
  "Camper reading by the trees": "在树旁读书的露营者",
  "Two friends and a dog resting in tall grass": "躺在高草里休息的两个朋友和一只狗",
  "Person in a hoodie among daisies": "雏菊丛中穿连帽衫的人",
  "Backpacker overlooking a misty valley": "俯瞰雾中山谷的背包客",
  "Traveller standing by a mountain lake": "站在高山湖边的旅人",
  "Girl walking through a sunlit meadow": "走过阳光草地的女孩",
  "Crowd moving through a grand hall with tall arched windows": "人群穿过有高大拱窗的大厅",
  "A pug wrapped in a blanket on the bed": "床上裹着毯子的巴哥犬",
  "Portrait of Mara Okonjo": "Mara Okonjo 的照片",
  "Portrait of Dev Anand": "Dev Anand 的照片",
  "Portrait of Lucia Ferreira": "Lucia Ferreira 的照片",
  "Portrait of Tomas Brek": "Tomas Brek 的照片",
  "Portrait of Ada Nwosu": "Ada Nwosu 的照片",
  "Tea brewing in a glass pot": "玻璃壶里正在泡的茶",
  "Hand holding a dandelion clock": "手里的蒲公英绒球",
  "Husky dog in a harness": "戴着胸背带的哈士奇",
  "Funded ideas": "已资助的点子",
  "Back to top": "回到顶部",
  "Sections": "栏目",
  "Passalong home": "Passalong 首页",
  "Close": "关闭"
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useLang = () => useContext(LangContext);
function useT(): T {
  const { lang } = useLang();
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
}

const PIC = (id: number, w: number, h: number) => `https://picsum.photos/id/${id}/${w}/${h}`;

// ---------- data ----------
const POLAROIDS = [
  { src: PIC(64, 360, 450), pos: "left-[8%] top-[380px] -rotate-3 max-sm:left-[2%]", img: "aspect-[0.8] w-[180px] max-sm:w-[150px]", tag: "#0130", alt: "Woman in sunglasses holding wild daisies" },
  { src: PIC(325, 360, 450), pos: "left-[46%] top-[440px] rotate-[4deg] max-sm:left-[40%]", img: "aspect-[0.8] w-[180px] max-sm:w-[130px]", tag: "#0297", alt: "Barefoot walk through the woods in a white dress" },
  { src: PIC(832, 940, 700), pos: "left-[54%] top-[270px] -rotate-2 max-sm:left-[48%] max-sm:top-[180px]", img: "aspect-[1.34] w-[470px] max-sm:w-[190px]", tag: "#0285", alt: "Woman reading on a sunny afternoon" },
  { src: PIC(669, 544, 364), pos: "left-[23%] top-[1080px] rotate-[3deg] max-sm:left-[4%]", img: "aspect-[1.5] w-[272px] max-sm:w-[180px]", tag: "#0025", alt: "Hiker in a knit hat and amber jacket" },
  { src: PIC(838, 356, 428), pos: "left-[70%] top-[1075px] -rotate-[4deg] max-sm:left-[58%]", img: "aspect-[0.83] w-[178px] max-sm:w-[140px]", tag: "#0311", alt: "Mother and daughter hugging on a cobbled street" },
  { src: PIC(777, 820, 700), pos: "left-[10%] top-[1520px] rotate-[2deg] max-sm:left-[3%]", img: "aspect-[1.17] w-[410px] max-sm:w-[220px]", tag: "#0260", alt: "Woman sitting on rocks at golden hour" },
  { src: PIC(633, 320, 380), pos: "left-[60%] top-[1710px] -rotate-3 max-sm:left-[55%]", img: "aspect-[0.84] w-[160px] max-sm:w-[140px]", tag: "#0183", alt: "Camper reading by the trees" },
  { src: PIC(1012, 328, 220), pos: "left-[21%] top-[2090px] rotate-[4deg] max-sm:left-[8%]", img: "aspect-[1.5] w-[164px] max-sm:w-[150px]", tag: "#0147", alt: "Two friends and a dog resting in tall grass" },
  { src: PIC(375, 300, 390), pos: "left-[80%] top-[620px] rotate-[3deg] max-sm:left-[66%] max-sm:top-[700px]", img: "aspect-[0.77] w-[150px] max-sm:w-[110px]", tag: "#0402", alt: "Person in a hoodie among daisies" },
  { src: PIC(177, 400, 500), pos: "left-[38%] top-[1960px] -rotate-2 max-sm:left-[40%] max-sm:top-[2200px]", img: "aspect-[0.8] w-[200px] max-sm:w-[150px]", tag: "#0058", alt: "Backpacker overlooking a misty valley" },
  { src: PIC(883, 380, 380), pos: "left-[78%] top-[2300px] rotate-[5deg] max-sm:left-[60%] max-sm:top-[2480px]", img: "aspect-square w-[190px] max-sm:w-[130px]", tag: "#0219", alt: "Traveller standing by a mountain lake" },
  { src: PIC(646, 460, 344), pos: "left-[4%] top-[2480px] -rotate-[4deg] max-sm:top-[2560px]", img: "aspect-[1.34] w-[230px] max-sm:w-[170px]", tag: "#0366", alt: "Girl walking through a sunlit meadow" },
];

const ARTICLES = [
  { title: "Why are so many grantees night owls?", excerpt: "And what late-night habits might reveal about the people who choose to give.", time: "4 min read" },
  { title: "A $400 picnic that fed an entire street", excerpt: "Grantee #0174 planned lunch for twelve neighbours. Ninety turned up, and nobody went home hungry.", time: "6 min read" },
  { title: "Twelve months, one experiment", excerpt: "Our first birthday is close, so here is an honest look back at what worked and what didn't.", time: "9 min read" },
];

const CREW = [
  { name: "Mara Okonjo", role: "Founder / Big ideas", src: PIC(1005, 552, 690) },
  { name: "Dev Anand", role: "Co-founder / Community", src: PIC(1027, 552, 690) },
  { name: "Lucia Ferreira", role: "Community lead", src: PIC(65, 552, 690) },
  { name: "Tomas Brek", role: "Partnerships", src: PIC(804, 552, 690) },
  { name: "Ada Nwosu", role: "Talks lead", src: PIC(1011, 552, 690) },
];

const PRESS = [
  { outlet: "Harbour Radio", title: "Retired teacher turns $400 into a free bike repair stall", src: PIC(225, 256, 256), alt: "Tea brewing in a glass pot" },
  { outlet: "Small Wins Weekly", title: "What would you build with a small grant?", src: PIC(239, 256, 256), alt: "Hand holding a dandelion clock" },
  { outlet: "Civic Wire", title: "Inside the kindness experiment", src: PIC(659, 256, 256), alt: "Husky dog in a harness" },
];

const IDEAS = [
  ["A free bike repair stall", "Karaoke night for the night shift", "A fridge anyone can fill", "Swim lessons for grandparents"],
  ["The bus stop book swap", "Tea for the whole tower block", "A mural for #KindStreet", "Hot meals on wheels"],
];

// ---------- shared classes ----------
const CONTAINER = "mx-auto w-[calc(100%-20px)] max-w-[1872px] max-sm:max-w-[480px]";
const COLUMN = "mx-auto w-full max-w-[655px] max-sm:px-[4px]";
const LABEL = "inline-block rounded-[2px] px-1 text-[18.08px] leading-[23.5px] tracking-[0.04em] uppercase";
const BODY = "text-[22px] font-medium leading-[24px] tracking-[-0.0175em] max-sm:text-[18px] max-sm:leading-[19.8px]";
const FRAME = "overflow-hidden rounded-[8px] border border-ink shadow-[0_0_4px_rgba(0,0,0,0.16)]";
const BTN = "h-[38px] rounded-[4px] text-[18px] shadow-[1px_1px_1px_rgba(0,0,0,0.25)]";
const BTN_WHITE = `${BTN} border border-line bg-white px-[13px] transition-colors duration-200 ease-[cubic-bezier(0.445,0.05,0.55,0.95)] hover:border-smoke hover:bg-ink hover:text-white`;
const BTN_GREY = `${BTN} inline-flex items-center gap-2 border border-line bg-smoke px-4 text-white transition-transform duration-200 hover:-translate-y-px`;
const BTN_DARK = `${BTN} inline-flex items-center border border-ink bg-ink px-[13px] text-white transition-transform duration-200 hover:-translate-y-px`;
const BIG = "text-[80px] leading-[86px] tracking-[0.01em] uppercase";

const HeartSvg = ({ className, fill = "#ef2b2b" }: { className?: string; fill?: string }) => (
  <svg className={className} viewBox="0 0 100 90" aria-hidden="true"><path d="M50 86S4 58 4 28A23 23 0 0 1 50 16a23 23 0 0 1 46 12c0 30-46 58-46 58z" fill={fill} /></svg>
);

function ReadMore({ href, className = "" }: { href: string; className?: string }) {
  const t = useT();
  return (
    <a href={href} className={`inline-flex h-6 w-fit items-center gap-1 rounded-[2px] bg-canvas pl-1 text-[18px] ${className}`}>
      {t("Read more")}
      <span className="grid size-5 place-items-center rounded-[2.08px] bg-sun"><ArrowUpRight size={12} strokeWidth={2.5} /></span>
    </a>
  );
}

function LangGroup({ className, small }: { className: string; small?: boolean }) {
  const { lang, setLang } = useLang();
  const t = useT();
  const extra = small ? " !h-6 !px-2 !text-[12px]" : "";
  return (
    <div role="group" aria-label={t("Language")} className={className}>
      <button type="button" data-lang="en" className={`lang-btn${extra}`} aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
      <button type="button" data-lang="zh" className={`lang-btn${extra}`} aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>中文</button>
    </div>
  );
}

// ---------- sections ----------
function LetterStrip() {
  const t = useT();
  return (
    <div className="sm:hidden flex h-8 items-center justify-between bg-white px-3 text-[13px]">
      <span><a href="#letter" className="underline underline-offset-2">{t("Join our letter")}</a>{t(". Weekly-ish.")}</span>
      <LangGroup className="flex gap-1" small />
    </div>
  );
}

function Hero() {
  const t = useT();
  const { lang } = useLang();
  return (
    <section id="top" className="relative flex h-screen min-h-[640px] flex-col items-center justify-center bg-sun px-4 text-center">
      <div className="-mt-[70px] max-sm:-mt-[40px]">
        <div className="display-zh text-[106px] leading-[1] tracking-[0.02em] uppercase max-sm:text-[40px]">
          {lang === "zh" ? (
            <>每一份<span className="gl-heavy">善</span>意，<br />都会有<span className="gl-shift" data-ch="回">回</span>响</>
          ) : (
            <>Every [kin<span className="gl-bl">d</span>] <span className="gl-px">a</span>ct<br />finds an e<span className="gl-heavy">c</span><span className="gl-shift" data-ch="H">h</span>o</>
          )}
        </div>
        <div className="mt-[26px] text-[24px] tracking-[0.02em] uppercase max-sm:mt-5 max-sm:px-6 max-sm:text-[22px] max-sm:leading-[1.1]">{t("Tracking what happens after people give")}</div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[10%] bg-gradient-to-b from-transparent to-canvas" />
    </section>
  );
}

function Highlight({ href, color, children }: { href: string; color: string; children: ReactNode }) {
  const ref = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting || e.boundingClientRect.top < 0) { el.classList.add("in"); io.disconnect(); } }, { rootMargin: "0px 0px -80px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <a ref={ref} href={href} className="hl" style={{ "--hl": color } as CSSProperties}>{children}</a>;
}

function Statement() {
  const t = useT();
  const h = `max-w-[1120px] ${BIG} max-sm:text-[28px] max-sm:leading-[28px]`;
  return (
    <section id="about" className="mx-auto mt-16 w-[calc(100%-20px)] max-w-[1872px] px-[22px] max-sm:max-w-[480px] max-sm:px-[14px]">
      <h1 className={h}>{t("Passalong is an open-ended test of human kindness.")}</h1>
      <h2 className={`mt-[86px] max-sm:mt-[28px] ${h}`}>
        {t("We back small good ideas with")} <Highlight href="#grants" color="#fcff51">{t("$400 grants")}</Highlight>{" "}
        {t("→ study what follows → tell the story on")} <Highlight href="#talks" color="#9887ff">{t("stage")}</Highlight>{" "}
        {t("→ and write it all down in")} <Highlight href="#dispatches" color="#55bd74">{t("field notes")}</Highlight>
      </h2>
    </section>
  );
}

function Grants() {
  const t = useT();
  const tile = "grid size-10 place-items-center rounded-[4px] border border-line text-ink";
  return (
    <section id="grants" className={`${CONTAINER} py-[160px] max-sm:pb-0 max-sm:pt-14`}>
      <div className={COLUMN}>
        <div className="relative overflow-hidden rounded-[8px] border border-ink bg-white shadow-[0_0_4px_rgba(0,0,0,0.16)]">
          <div className="flex h-9 items-center px-3 text-[16px]">{t("first_payout_day.mov")}</div>
          <img src={PIC(129, 655, 819)} alt={t("Two friends on a bench looking out at the hills")} className="aspect-[0.8] w-full object-cover" />
          <div className="absolute bottom-3 right-3 flex flex-col gap-2">
            <span className={`${tile} bg-white/80`}><RotateCw size={18} /></span>
            <span className={`${tile} bg-sun`}><Play size={18} /></span>
            <span className={`${tile} bg-white/80`}><VolumeX size={18} /></span>
          </div>
        </div>
        <h2 className={`mt-10 ${LABEL} bg-sun`}>{t("Grants")}</h2>
        <div className={`mt-5 space-y-6 ${BODY}`}>
          <p>{t("Passalong began with a question scribbled on a napkin: what happens if strangers simply trust each other with a little money? We suspect the answer is better than most people expect.")}</p>
          <p>{t("We are giving away $400,000 as $400 grants to 1,000 people across the planet. Nobody has told us what they will do with it.")}</p>
          <p>{t("We're betting it turns out well.")}</p>
        </div>
      </div>
    </section>
  );
}

function Wall() {
  const t = useT();
  const ref = useRef<HTMLElement>(null);
  const [second, setSecond] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
      setSecond(p >= 0.5);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); };
  }, []);
  const line = `col-start-1 row-start-1 ${BIG} max-sm:px-4 max-sm:text-[34px] max-sm:leading-[36px]`;
  return (
    <section ref={ref} id="wall" className={`relative h-[2800px] ${CONTAINER}`}>
      <div className="sticky top-0 grid h-screen place-items-center text-center">
        <p className={line} style={{ opacity: second ? 0 : 1 }}><span>412</span> {t("people funded")}</p>
        <p className={line} style={{ opacity: second ? 1 : 0 }}>$<span>235,200</span> {t("still to go")}</p>
      </div>
      <div className="pointer-events-none absolute inset-0 z-10">
        {POLAROIDS.map((p) => (
          <div key={p.tag} className={`absolute ${p.pos}`}>
            <img src={p.src} alt={t(p.alt)} className={`${p.img} rounded-[8px] border-[5px] border-white object-cover outline outline-1 outline-ink`} />
            <span className="absolute bottom-2 right-[-12px] rounded-[2.08px] bg-white/25 px-1 text-[17px] text-white backdrop-blur-[10px]">{p.tag}</span>
          </div>
        ))}
        <svg className="absolute left-[6%] top-[520px] w-[110px] -rotate-12 max-sm:hidden" viewBox="0 0 100 100" aria-hidden="true"><g stroke="#2c2c2c" strokeWidth="3"><circle cx="50" cy="50" r="26" fill="#fcff51" /><path d="M50 8v12M50 80v12M8 50h12M80 50h12M20 20l9 9M71 71l9 9M80 20l-9 9M29 71l-9 9" strokeLinecap="round" /></g><circle cx="42" cy="46" r="3" fill="#2c2c2c" /><circle cx="58" cy="46" r="3" fill="#2c2c2c" /><path d="M40 57q10 9 20 0" fill="none" stroke="#2c2c2c" strokeWidth="3" strokeLinecap="round" /></svg>
        <svg className="absolute left-[83%] top-[1010px] w-[96px] rotate-12 max-sm:left-[78%] max-sm:w-[70px]" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 90S8 64 8 36a21 21 0 0 1 42-8 21 21 0 0 1 42 8c0 28-42 54-42 54z" fill="#9887ff" stroke="#2c2c2c" strokeWidth="3" /><path d="M50 76S20 57 20 38a13 13 0 0 1 30-5 13 13 0 0 1 30 5c0 19-30 38-30 38z" fill="#55bd74" /><path d="M50 62S32 50 32 40a7 7 0 0 1 18-3 7 7 0 0 1 18 3c0 10-18 22-18 22z" fill="#fcff51" /></svg>
        <svg className="absolute left-[19%] top-[2050px] w-[80px] -rotate-6 max-sm:hidden" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 6l12 28 30 3-23 20 7 30-26-16-26 16 7-30L8 37l30-3z" fill="#55bd74" stroke="#2c2c2c" strokeWidth="3" strokeLinejoin="round" /></svg>
      </div>
    </section>
  );
}

function Invite() {
  const t = useT();
  const { lang } = useLang();
  return (
    <section id="invite" className={`${CONTAINER} pb-[160px] pt-[70px] max-sm:pb-[80px] max-sm:pt-10`}>
      <motion.div
        className="relative mx-auto max-w-[640px]"
        initial={{ opacity: 0, y: 20, scale: 0.985 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "0px 0px -80px 0px" }}
        transition={{ duration: 0.42, ease: [0.19, 1, 0.22, 1] }}
      >
        <div className="absolute inset-x-8 -bottom-6 h-24 rounded-b-[8px] border border-ink bg-sun" />
        <div className="absolute inset-x-4 -bottom-3 h-24 rounded-b-[8px] border border-ink bg-sun" />
        <div className="relative overflow-hidden rounded-[8px] border border-ink bg-sun">
          <div className="flex h-9 items-center bg-white px-3 text-[16px]">{t("Invite_Window_v2")}</div>
          <div className="px-6 pb-14 pt-12 text-center max-sm:px-4 max-sm:pb-10 max-sm:pt-8">
            <div className="display-zh text-[64px] leading-[1] tracking-[0.02em] uppercase max-sm:text-[40px]">
              {lang === "zh" ? (
                <>轮到<span className="gl-heavy">你</span>，<br />把它<span className="gl-shift" data-ch="传">传</span>下去</>
              ) : (
                <>Y<span className="gl-px">o</span>ur turn t<span className="gl-bl">o</span><br />pass <span className="gl-shift" data-ch="I">i</span>t o<span className="gl-px">n</span></>
              )}
            </div>
            <svg className="mx-auto mt-12 w-[92px]" viewBox="0 0 100 90" aria-hidden="true"><path d="M50 86S4 58 4 28A23 23 0 0 1 50 16a23 23 0 0 1 46 12c0 30-46 58-46 58z" fill="#ef2b2b" /><ellipse cx="74" cy="26" rx="7" ry="11" transform="rotate(-30 74 26)" fill="#ffffff" opacity=".75" /></svg>
            <p className="mx-auto mt-12 max-w-[420px] text-[22px] font-medium leading-[24px] tracking-[-0.0175em] max-sm:text-[18px] max-sm:leading-[20px]">{t("Got an idea that $400 could set in motion? We'll stick with you from start to finish.")}</p>
            <div className="mx-auto mt-10 flex w-fit justify-center gap-2">
              <a href="#dispatches" className={`inline-flex items-center ${BTN_WHITE} max-sm:px-[10px] max-sm:text-[15px]`}>{t("Browse funded ideas")}</a>
              <a href="#letter" className={`${BTN_DARK} max-sm:px-[10px] max-sm:text-[15px]`}>{t("Apply for a grant")}</a>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function SideStack({ src, className }: { src: string; className: string }) {
  const img = "absolute size-[164px] rounded-[4px] border border-ink object-cover grayscale";
  return (
    <div className={`absolute hidden size-[184px] lg:block ${className}`} aria-hidden="true">
      <img src={src} alt="" className={`${img} left-0 top-0`} />
      <img src={src} alt="" className={`${img} left-[10px] top-[10px]`} />
      <img src={src} alt="" className={`${img} left-[20px] top-[20px]`} />
    </div>
  );
}

function Talks() {
  const t = useT();
  const { lang } = useLang();
  return (
    <section id="talks" className={`relative ${CONTAINER} pb-[80px] max-sm:pb-0`}>
      <div className={COLUMN}>
        <h2 className={`${LABEL} bg-iris`}>{t("Talks")}</h2>
        <div className={`mt-5 space-y-6 ${BODY}`}>
          <p>{t("We bring the experiment into offices and conference halls, sharing what the grants have taught us about trust at work.")}</p>
          <p>{t("Teams get a front-row view of a live experiment in giving: the surprises, the stumbles and the stories. Want the full rundown on sessions? There's a separate page for that.")}</p>
        </div>
        <div className={`mt-10 ${FRAME}`}><img src={PIC(692, 1170, 1040)} alt={t("Crowd moving through a grand hall with tall arched windows")} className="aspect-[1.5] w-full object-cover" /></div>
        <blockquote className="display-zh mt-4 rounded-[8px] border border-ink bg-iris px-8 py-10 text-center text-[64px] leading-[1.02] tracking-[0.01em] text-white uppercase max-sm:px-4 max-sm:py-7 max-sm:text-[30px]">
          {lang === "zh" ? (
            <>每一笔<span className="gl-heavy">演讲</span>费，<br />都回到<span className="gl-shift" data-ch="资">资</span>助里</>
          ) : (
            <>Every speaking f<span className="gl-px">e</span>e<br />goes back <span className="gl-heavy">i</span>nto<br />gr<span className="gl-shift" data-ch="A">a</span>nts</>
          )}
        </blockquote>
        <div className="mt-6 flex justify-center"><a href="#letter" className={BTN_GREY}><Mic size={18} />{t("Book a talk")}</a></div>
      </div>
      <SideStack src={PIC(504, 368, 368)} className="left-[60px] top-[52%]" />
    </section>
  );
}

function FieldNotes() {
  const t = useT();
  return (
    <section id="dispatches" className={`${CONTAINER} py-[80px] max-sm:pb-0 max-sm:pt-16`}>
      <div className={COLUMN}>
        <div>
          <h2 className={`${LABEL} bg-mint`}>{t("Field notes")}</h2>
          <p className={`mt-5 ${BODY}`}>{t("Our newsletter is where we think out loud about what the grants are teaching us, week by week.")}</p>
        </div>
        <div className={`mt-10 ${FRAME}`}><img src={PIC(1062, 1310, 874)} alt={t("A pug wrapped in a blanket on the bed")} className="aspect-[1.5] w-full object-cover" /></div>
        <div className="mt-10 space-y-4">
          {ARTICLES.map((a) => (
            <article key={a.title}>
              <span className="inline-block bg-mint px-1 text-[18px] tracking-[0.04em] uppercase">{t("Field notes")}</span>
              <div className="border border-line bg-white px-[10px] pb-2 pt-4">
                <p className="text-[18px] leading-[23.5px]">{t(a.title)}</p>
                <blockquote className="text-[18px] leading-[23.5px] text-smoke">{t(a.excerpt)}</blockquote>
                <div className="mt-4 grid grid-cols-2 items-center">
                  <ReadMore href="#letter" />
                  <span className="text-right text-[14px] text-smoke">{t(a.time)}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-6 flex justify-center"><a href="#letter" className={BTN_GREY}><Mail size={18} />{t("Join the letter")}</a></div>
      </div>
    </section>
  );
}

function Crew() {
  const t = useT();
  return (
    <section id="crew" className={`${CONTAINER} py-[80px] max-sm:py-10`}>
      <div className={COLUMN}>
        <h2 className={`${LABEL} bg-smoke text-white`}>{t("Our crew")}</h2>
        <div className={`mt-5 space-y-6 ${BODY}`}>
          <p>{t("A tiny core crew runs things day to day, with a long tail of volunteers spread around the globe.")}</p>
          <p>{t("Like what we're up to? Say hello.")}</p>
        </div>
      </div>
      <div className="fade-edges mt-12 overflow-hidden">
        <div className="marquee-team flex w-max gap-4">
          {[0, 1, 2].flatMap((k) =>
            CREW.map((c) => (
              <div key={`${k}-${c.name}`} className="w-[288px] shrink-0 rounded-[8px] bg-white p-[6px] pb-3" aria-hidden={k > 0 || undefined}>
                <img src={c.src} alt={t(`Portrait of ${c.name}`)} className="aspect-[0.8] w-full rounded-[4px] object-cover" />
                <div className="mt-2 flex items-start justify-between gap-2">
                  <h3 className="text-[15px] leading-[19.5px] tracking-[-0.01em] uppercase">{c.name}</h3>
                  <span className="grid size-5 shrink-0 place-items-center bg-sun"><ArrowUpRight size={12} strokeWidth={2.5} /></span>
                </div>
                <p className="text-[15px] leading-[19.5px] text-smoke">{t(c.role)}</p>
              </div>
            )),
          )}
        </div>
      </div>
    </section>
  );
}

function Press() {
  const t = useT();
  const tile = "grid h-[180px] place-items-center rounded-[8px] border border-ink shadow-[0_0_4px_rgba(0,0,0,0.16)] max-sm:h-[100px]";
  const lower = "whitespace-nowrap text-[30px] font-black lowercase leading-none tracking-[-0.04em] max-sm:text-[16px]";
  return (
    <section id="press" className={`relative ${CONTAINER} py-[80px] max-sm:py-10`}>
      <div className={COLUMN}>
        <div>
          <h2 className={`${LABEL} bg-smoke text-white`}>{t("Press")}</h2>
          <p className={`mt-5 ${BODY}`}>{t("A handful of newsrooms and podcasts have covered us so far, which has been lovely.")}</p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-[10px]">
          <div className={`${tile} bg-sun`}><span className={lower}>the morning ledger</span></div>
          <div className={`${tile} bg-mint`}><span className="flex items-center gap-2 whitespace-nowrap text-[32px] font-black leading-none tracking-[-0.03em] max-sm:text-[16px]"><span className="size-5 rounded-full border-[5px] border-ink max-sm:size-3 max-sm:border-[3px]" />Harbour Radio</span></div>
          <div className={`${tile} bg-ink`}><span className="text-[40px] font-medium italic leading-none tracking-[-0.02em] text-white max-sm:text-[20px]">civic/wire</span></div>
          <div className={`${tile} bg-iris`}><span className={lower}>small <span className="bg-sun px-1">wins</span> weekly</span></div>
        </div>
        <div className="mt-5 space-y-4">
          {PRESS.map((p) => (
            <div key={p.title} className="grid grid-cols-[1fr_128px] gap-4 rounded-[2px] border border-line bg-white p-[10px] max-sm:grid-cols-[1fr_130px] max-sm:p-[12px]">
              <div className="flex flex-col">
                <p className="text-[18px] leading-[23.5px] text-smoke">{p.outlet}</p>
                <p className="text-[18px] leading-[23.5px]">{t(p.title)}</p>
                <ReadMore href="#press" className="mt-auto max-sm:mt-3" />
              </div>
              <img src={p.src} alt={t(p.alt)} className="size-[128px] object-cover max-sm:size-[130px]" />
            </div>
          ))}
        </div>
        <div className="mt-6 flex justify-center"><a href="#press" className={BTN_GREY}><Newspaper size={18} />{t("Send a press note")}</a></div>
      </div>
      <SideStack src={PIC(742, 368, 368)} className="right-[90px] top-[58%]" />
    </section>
  );
}

function Ideas() {
  const t = useT();
  return (
    <section id="ideas" aria-label={t("Funded ideas")} className={`${CONTAINER} overflow-hidden pb-[192px] pt-[96px] max-sm:pb-20 max-sm:pt-12`}>
      {IDEAS.map((row, i) => (
        <div key={i} className="text-[80px] leading-[96px] uppercase max-sm:text-[34px] max-sm:leading-[42px]">
          <div className={`marquee-row${i ? " rev" : ""}`}>
            {[...row, ...row].map((item, j) => (
              <span key={j}>
                <span>{t(item)}</span>
                <HeartSvg className="mx-[0.25em] inline-block h-[0.62em] w-[0.7em] -translate-y-[0.04em] align-middle" />
              </span>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

function Footer() {
  const t = useT();
  const links: [string, string][] = [["The grant experiment", "#grants"], ["Talks & sessions", "#talks"], ["Field notes letter", "#dispatches"], ["Meet the crew", "#crew"]];
  return (
    <div role="contentinfo" className="relative mx-auto mb-3 w-[calc(100%-24px)] max-w-[1872px] rounded-[8px] bg-ink px-6 pb-[120px] pt-[150px] text-center text-white max-sm:max-w-[480px] max-sm:pb-28 max-sm:pt-24">
      <button type="button" className="absolute right-6 top-6 w-[124px] text-ink max-sm:w-[84px]" aria-label={t("Back to top")} onClick={() => scrollTo({ top: 0, behavior: "smooth" })}>
        <svg viewBox="0 0 120 120"><path d="M60 4l9 16 17-8 1 19 19-1-8 17 16 9-16 9 8 17-19-1-1 19-17-8-9 16-9-16-17 8-1-19-19 1 8-17-16-9 16-9-8-17 19 1 1-19 17 8z" fill="#fcff51" /><text x="60" y="56" textAnchor="middle" fontFamily="Inter" fontSize="15" fontWeight="500" transform="rotate(14 60 60)">{t("BACK TO")}</text><text x="60" y="74" textAnchor="middle" fontFamily="Inter" fontSize="15" fontWeight="500" transform="rotate(14 60 60)">{t("TOP")}</text></svg>
      </button>
      <div>
        <div className="mx-auto w-fit text-left text-[150px] font-black uppercase leading-[0.82] tracking-[-0.03em] max-sm:text-[64px]" aria-label="Passalong">
          <div className="pl-[22%]">Pass</div>
          <div className="flex items-center">Al<svg className="mx-[0.02em] h-[0.74em] w-[0.8em]" viewBox="0 0 100 90" aria-hidden="true"><path d="M50 88S2 58 2 27A24 24 0 0 1 50 14a24 24 0 0 1 48 13c0 31-48 61-48 61z" fill="#ffffff" /></svg>ng</div>
        </div>
        <div className="mt-[110px] text-[18px] leading-[24px] max-sm:mt-16">
          <div className="uppercase">{t("Say hello")}</div>
          <div className="mx-auto max-w-[340px]">{t("Got an idea, a partnership or just a question?")}</div>
          <a href="mailto:hello@passalong.example" className="mt-4 inline-block border-b border-dashed border-white">hello@passalong.example</a>
        </div>
        <div className="mt-[90px] text-[18px] leading-[29px] max-sm:mt-14">
          <div className="uppercase">{t("Explore")}</div>
          {links.map(([label, href]) => (
            <a key={href} href={href} className="block transition-colors duration-200 hover:text-sun">{t(label)}</a>
          ))}
        </div>
        <div className="mt-[90px] text-[18px] text-white/40">© Passalong 2026</div>
      </div>
    </div>
  );
}

const SPY: [string, string, string][] = [["grants", "grants", "invite"], ["talks", "talks", "talks"], ["dispatches", "dispatches", "dispatches"]];

function PillNav() {
  const t = useT();
  const [active, setActive] = useState("");
  useEffect(() => {
    const onScroll = () => {
      const mid = innerHeight / 2;
      let next = "";
      for (const [key, from, to] of SPY) {
        const a = document.getElementById(from)?.getBoundingClientRect();
        const b = document.getElementById(to)?.getBoundingClientRect();
        if (a && b && a.top <= mid && b.bottom >= mid) next = key;
      }
      setActive(next);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  const pill = `nav-btn flex items-center gap-2 ${BTN_WHITE} max-sm:flex-1 max-sm:justify-center max-sm:px-2 max-sm:text-[16px]`;
  const items = [
    { key: "grants", href: "#grants", label: "Grants", Icon: Banknote },
    { key: "talks", href: "#talks", label: "Talks", Icon: Megaphone },
    { key: "dispatches", href: "#dispatches", label: "Notes", Icon: Eye },
  ];
  return (
    <nav aria-label={t("Sections")} className="fixed bottom-8 left-1/2 z-50 flex -translate-x-1/2 gap-[2px] max-sm:bottom-5 max-sm:w-[calc(100%-32px)]">
      <a href="#top" className="flex h-[38px] items-center rounded-[4px] bg-black px-3 max-sm:flex-1 max-sm:justify-center" aria-label={t("Passalong home")}>
        <svg width="58" height="20" viewBox="0 0 72 24" fill="#ffffff" aria-hidden="true"><path d="M12 2C12 2 4 11 4 16a8 8 0 0 0 16 0c0-5-8-14-8-14z" /><circle cx="36" cy="13" r="6" /><path d="M36 1v4M36 21v2M25 13h-2M49 13h-2M28 5l2 2M44 5l-2 2" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" /><path d="M60 22s-9-5.8-9-11.5a4.6 4.6 0 0 1 9-1.6 4.6 4.6 0 0 1 9 1.6C69 16.2 60 22 60 22z" /></svg>
      </a>
      {items.map(({ key, href, label, Icon }) => (
        <a key={key} href={href} className={pill} data-active={active === key ? key : undefined}>
          <Icon size={20} className="max-sm:hidden" />{t(label)}
        </a>
      ))}
      <LangGroup className="ml-2 hidden h-[38px] items-center gap-1 rounded-[4px] border border-line bg-white px-1 shadow-[1px_1px_1px_rgba(0,0,0,0.25)] sm:flex" />
    </nav>
  );
}

function LetterCard() {
  const t = useT();
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <aside id="letter" className="fixed bottom-8 right-10 z-40 hidden w-[320px] rounded-[8px] border border-ink bg-canvas p-[10px] lg:block">
      <div className="flex items-center justify-between">
        <span className="text-[17px] uppercase tracking-[0.02em]">{t("The letter")}</span>
        <button type="button" className="grid size-6 place-items-center" aria-label={t("Close")} onClick={() => setOpen(false)}><X size={18} /></button>
      </div>
      <div className="mt-4 text-[15px]">{t("Good news, sent weekly. Mostly.")}</div>
      <img src={PIC(996, 596, 336)} alt={t("Woman with her hand in her hair in soft pink light")} className="mt-4 aspect-[1.78] w-full rounded-[4px] border border-ink object-cover" />
      <a href="#letter" className={`${BTN} mt-3 flex items-center justify-center border border-line bg-smoke text-white transition-transform duration-200 hover:-translate-y-px`}>{t("Subscribe by email")}</a>
    </aside>
  );
}

export default function App() {
  const [lang, setLangState] = useState<Lang>(() => {
    try { return localStorage.getItem("lang") === "zh" ? "zh" : "en"; } catch { return "en"; }
  });
  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("lang", l); } catch { /* storage unavailable */ }
  };
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    const title = "Passalong · A Global Micro-Grant Experiment";
    document.title = lang === "zh" ? ZH[title] ?? title : title;
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <div className="font-sans text-ink">
        <LetterStrip />
        <main className="relative">
          <Hero />
          <Statement />
          <Grants />
          <Wall />
          <Invite />
          <Talks />
          <FieldNotes />
          <Crew />
          <Press />
          <Ideas />
          <Footer />
        </main>
        <PillNav />
        <LetterCard />
      </div>
    </LangContext.Provider>
  );
}
