/* index.css
Load: https://fonts.googleapis.com/css2?family=Martian+Mono:wdth,wght@75,500&family=Inter:wght@400;500&family=Noto+Sans+SC:wght@400;500&family=ZCOOL+QingKe+HuangYou&display=swap

@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Martian Mono", "ZCOOL QingKe HuangYou", ui-monospace, monospace;
  --color-ember: #f0582b;
  --color-navy: #2b337b;
  --color-mustard: #e9b853;
  --color-moss: #2d5e41;
  --color-sand: #dad5c5;
  --color-paper: #f0eee1;
  --color-chalk: #f5f4ed;
  --color-mist: #f8f9e7;
  --color-ink: #1a1a1a;
}
html { background: #ffffff; color: #1a1a1a; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
body { margin: 0; background: #ffffff; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] .display-xl { line-height: 1.3 !important; }

.font-display { font-family: var(--font-display); font-stretch: 75%; font-weight: 500; text-transform: uppercase; }
.stack-letters span { display: block; line-height: 1.02; }
.tile.is-active { background: #f0eee1; color: #f0582b; }
.tile.is-active::before { content: ""; position: absolute; left: 50%; top: -10px; margin-left: -10px; border: 10px solid transparent; border-top: 0; border-bottom: 10px solid #f0eee1; }
.town.is-current { background-image: linear-gradient(to top, transparent 0px, #f0582b 0px, #f0582b 2px, transparent 2px); padding-bottom: 4px; }
.tile .tile-view { visibility: hidden; }
.tile.is-active .tile-view { visibility: visible; }
.slide { opacity: 0; visibility: hidden; transition: opacity 1s ease, visibility 1s ease; }
.slide.is-on { opacity: 1; visibility: visible; }
.lang-btn[aria-pressed="true"] { background: #f5f4ed; color: #f0582b; }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
}
*/
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { CircleX, Footprints, Landmark, Mountain, Sailboat, Search } from "lucide-react";

type Lang = "en" | "zh";
type T = (s: string) => string;

const ZH: Record<string, string> = {
  "Ember Reach — Wild country travel guide": "Ember Reach——荒野旅行指南",
  "Download the field map for getting properly lost": "下载官方野外地图，好好迷一次路",
  "Wild": "荒野",
  "Follow the river": "顺着河走",
  "Welcome to Ember Reach": "欢迎来到 Ember Reach",
  "Book a stay": "预订住宿",
  "It only takes a long weekend": "只需要一个长周末",
  "and a turn past the last bitumen": "再拐过柏油路的尽头",
  "Play film": "播放短片",
  "River trails": "河谷步道",
  "Plan your trip": "规划行程",
  "Find your way around the Reach – where to walk, paddle, eat and sleep in one of the wildest and least crowded corners of the map.": "看看在 Ember Reach 去哪儿徒步、划船、吃饭和过夜——这是地图上最荒野、人也最少的一角。",
  "Fair warning: plenty of people forget to go home....": "先说好：不少人来了就忘了回家……",
  "Suggested itineraries": "推荐行程",
  "2 nights easy": "两晚 · 轻松走",
  "4 nights deeper": "四晚 · 走深些",
  "6 nights far": "六晚 · 走更远",
  "Trails": "步道",
  "View": "查看",
  "On the water": "水上",
  "Mines & makers": "矿山与手艺",
  "Lookouts": "观景点",
  "Field guide": "野外指南",
  "Field": "野外",
  "Guide": "指南",
  "Take it slow or take it hard. The Reach meets you either way": "慢慢逛也行，拼尽全力也行，这里都接得住",
  "Lake road above Corrow": "科罗上方的湖边公路",
  "Sea stacks, Tallow Bay": "塔洛湾的海蚀柱",
  "Valley highway to Mirren": "通往米伦的山谷公路",
  "Fog beach, Okarra": "奥卡拉的雾中海滩",
  "Sound lookout, Lindquay": "林奎的海湾观景点",
  "Corrow": "科罗",
  "Tallow Bay": "塔洛湾",
  "Mirren": "米伦",
  "Okarra": "奥卡拉",
  "Lindquay": "林奎",
  "An old copper town on a lake road, ringed by bare hills that glow red at sundown.": "湖边公路上的老铜矿小镇，四周的秃山一到日落就泛起红光。",
  "Explore Corrow": "探索科罗",
  "A harbour of fishing sheds and sea stacks, where the swell rolls in from the far south.": "渔棚和海蚀柱围起的港湾，涌浪从遥远的南方一路推来。",
  "Explore Tallow Bay": "探索塔洛湾",
  "A valley town on the only highway through the ranges, with a pub that never shuts early.": "山谷小镇，坐落在翻越山脉的唯一一条公路上，镇上的酒馆从不早关门。",
  "Explore Mirren": "探索米伦",
  "A fog-bound beach settlement under pale cliffs, quiet enough to hear the shingle move.": "浅色悬崖下终年起雾的海滩聚落，静得能听见卵石滚动。",
  "Explore Okarra": "探索奥卡拉",
  "A lookout town above a long sound, the last place to buy fuel before the wild country.": "俯瞰狭长海湾的观景小镇，进入荒野前最后一个能加油的地方。",
  "Explore Lindquay": "探索林奎",
  "People think they know the south. They have not met us": "人们以为自己了解南方，其实还没见过我们",
  "Our people": "这里的人",
  "Faces of the Reach – what staying put means to them": "Ember Reach 的面孔——留下来对他们意味着什么",
  "Read on": "继续阅读",
  "Menu": "菜单",
  "Book now": "订房",
  "Gear shop": "周边商店",
  "Close banner": "关闭公告",
  "Mossy river gorge between steep cliffs": "陡崖之间长满青苔的河谷",
  "Hiker looking over a hazy mountain valley": "俯瞰雾中山谷的徒步者",
  "Lake road winding below bare hills": "秃山下蜿蜒的湖边公路",
  "Sea stacks in a rough grey swell": "灰色涌浪中的海蚀柱",
  "Empty highway through a green valley": "穿过绿色山谷的空旷公路",
  "Shingle beach under pale cliffs in fog": "雾中浅色悬崖下的卵石滩",
  "Long sound between rocky ridges": "岩石山脊之间的狭长海湾",
  "Next photo": "下一张",
  "Man standing on a jetty in morning fog": "晨雾中站在栈桥上的男人",
  "Man on a lakeshore facing the mountains": "湖岸边面朝群山的男人",
  "Search": "搜索",
  "Language": "语言",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
function useT(): T {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
}

const fade = { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 1, ease: "easeInOut" as const } };

const ITINERARIES = ["2 nights easy", "4 nights deeper", "6 nights far"];

const TILES = [
  { label: "Trails", href: "#trails", Icon: Footprints },
  { label: "On the water", href: "#water", Icon: Sailboat },
  { label: "Mines & makers", href: "#heritage", Icon: Landmark },
  { label: "Lookouts", href: "#lookouts", Icon: Mountain },
];

const TOWNS = [
  { name: "Corrow", href: "#corrow", img: "https://picsum.photos/id/482/1600/1200", alt: "Lake road winding below bare hills", caption: "Lake road above Corrow", copy: "An old copper town on a lake road, ringed by bare hills that glow red at sundown." },
  { name: "Tallow Bay", href: "#tallow-bay", img: "https://picsum.photos/id/483/1600/1200", alt: "Sea stacks in a rough grey swell", caption: "Sea stacks, Tallow Bay", copy: "A harbour of fishing sheds and sea stacks, where the swell rolls in from the far south." },
  { name: "Mirren", href: "#mirren", img: "https://picsum.photos/id/519/1600/1200", alt: "Empty highway through a green valley", caption: "Valley highway to Mirren", copy: "A valley town on the only highway through the ranges, with a pub that never shuts early." },
  { name: "Okarra", href: "#okarra", img: "https://picsum.photos/id/485/1600/1200", alt: "Shingle beach under pale cliffs in fog", caption: "Fog beach, Okarra", copy: "A fog-bound beach settlement under pale cliffs, quiet enough to hear the shingle move." },
  { name: "Lindquay", href: "#lindquay", img: "https://picsum.photos/id/507/1600/1200", alt: "Long sound between rocky ridges", caption: "Sound lookout, Lindquay", copy: "A lookout town above a long sound, the last place to buy fuel before the wild country." },
];

const PORTRAITS = [
  { src: "https://picsum.photos/id/473/1800/1350", alt: "Man standing on a jetty in morning fog" },
  { src: "https://picsum.photos/id/447/1280/853", alt: "Man on a lakeshore facing the mountains" },
];

const outlineBtn = "font-display inline-flex items-center border-2 transition-opacity duration-200 hover:opacity-70";

function PlayTriangle({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6 4l14 8-14 8z" />
    </svg>
  );
}

function NextButton({ onClick, className }: { onClick: () => void; className: string }) {
  const t = useT();
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={t("Next photo")}
      className={`absolute right-[10px] flex h-[56px] w-[34px] items-center justify-center border-2 border-ember bg-transparent text-ember transition-opacity duration-200 hover:opacity-70 md:right-[24px] ${className}`}
    >
      <PlayTriangle size={14} />
    </button>
  );
}

function Announcement({ onClose }: { onClose: () => void }) {
  const t = useT();
  return (
    <a href="#guide" className="relative flex h-[70px] items-center justify-center bg-navy px-[56px] text-center md:h-[80px]">
      <span className="font-display text-[15px] leading-[1.2] tracking-[0.04em] text-chalk md:text-[28px]">{t("Download the field map for getting properly lost")}</span>
      <button
        type="button"
        aria-label={t("Close banner")}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onClose();
        }}
        className="absolute right-[16px] top-1/2 -translate-y-1/2 text-[22px] text-chalk transition-opacity duration-200 hover:opacity-70"
      >
        <CircleX size={22} strokeWidth={1.5} />
      </button>
    </a>
  );
}

function Wordmark() {
  const t = useT();
  return (
    <div className="w-[78px] border-[3px] border-chalk text-chalk md:w-[111px] md:border-4">
      <div className="flex h-[248px] justify-center gap-[6px] px-[6px] pt-[14px] md:h-[350px] md:gap-[10px] md:pt-[22px]">
        <div className="stack-letters font-display pt-[34px] text-[34px] md:pt-[46px] md:text-[48px]">
          {"EMBER".split("").map((l, i) => <span key={i}>{l}</span>)}
        </div>
        <div className="stack-letters font-display text-[34px] md:text-[48px]">
          {"REACH".split("").map((l, i) => <span key={i}>{l}</span>)}
        </div>
      </div>
      <div className="flex flex-col items-center border-t-[3px] border-chalk py-[12px] md:border-t-4 md:py-[18px]">
        <span className="font-display text-[26px] leading-none tracking-[0.06em] md:text-[38px]">{t("Wild")}</span>
        <span className="mt-[6px] block h-[3px] w-[48px] bg-chalk md:w-[70px]" />
      </div>
    </div>
  );
}

function RiverBadge() {
  const t = useT();
  return (
    <svg viewBox="0 0 240 200" className="w-[150px] text-chalk md:w-[240px]" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <path id="badge-arc" d="M22 124 A98 98 0 0 1 218 124" />
      </defs>
      <text className="font-display" fontSize={25} fill="currentColor" stroke="none" letterSpacing={1}>
        <textPath href="#badge-arc" startOffset="50%" textAnchor="middle">{t("Follow the river")}</textPath>
      </text>
      <path d="M84 132 L106 98 L118 114 L134 88 L158 132 Z" />
      <path d="M92 132 Q120 120 148 132" />
      <path d="M40 132 H76 M164 132 H200" />
      <path d="M134 74 V64 M150 82 L157 76 M118 80 L111 74" />
      <rect x={58} y={150} width={124} height={30} />
      <text className="font-display" x={120} y={171} fontSize={16} fill="currentColor" stroke="none" textAnchor="middle" letterSpacing={1}>EMBER REACH</text>
    </svg>
  );
}

function Hero() {
  const t = useT();
  return (
    <section className="relative bg-ink">
      <div className="relative h-[645px] overflow-hidden md:h-[calc(100vh-105px)] md:min-h-[600px]">
        <motion.img {...fade} src="https://picsum.photos/id/511/1920/1440" alt={t("Mossy river gorge between steep cliffs")} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-ink/30" />
        <motion.div {...fade} className="relative flex h-full w-full items-center justify-center gap-[20px] pb-[90px] md:gap-[40px] md:pb-[80px]">
          <div className="flex w-[150px] justify-end md:w-[260px]">
            <Wordmark />
          </div>
          <div className="flex w-[150px] justify-start md:w-[260px]">
            <RiverBadge />
          </div>
        </motion.div>
        <motion.h1 {...fade} className="font-display absolute inset-x-0 bottom-[34px] px-[16px] text-center text-[22px] leading-normal tracking-[0.44px] text-ember md:bottom-[40px] md:text-[50px] md:tracking-[1px]">
          {t("Welcome to Ember Reach")}
        </motion.h1>
      </div>
      <div className="flex flex-col items-center gap-[22px] bg-mustard px-[24px] py-[30px] md:h-[110px] md:flex-row md:justify-between md:gap-0 md:px-[100px] md:py-0">
        <a href="#stay" className={`${outlineBtn} order-3 h-[39px] w-[200px] justify-center border-ember text-[13px] tracking-[0.02em] text-ember md:order-1 md:h-[66px] md:w-[264px] md:border-4 md:text-[22px]`}>
          {t("Book a stay")}
        </a>
        <div className="font-display order-2 text-center text-[13px] leading-[1.2] tracking-[0.02em] text-ember md:text-[20px]">
          {t("It only takes a long weekend")}
          <br />
          {t("and a turn past the last bitumen")}
        </div>
        <a href="#film" className="font-display order-1 inline-flex h-[39px] items-stretch border-2 border-ember text-[13px] tracking-[0.02em] text-ember transition-opacity duration-200 hover:opacity-70 md:order-3 md:h-[66px] md:border-4 md:text-[22px]">
          <span className="flex w-[40px] items-center justify-center border-r-2 border-ember md:w-[64px] md:border-r-4">
            <PlayTriangle size={18} />
          </span>
          <span className="flex items-center px-[22px] md:px-[40px]">{t("Play film")}</span>
        </a>
      </div>
    </section>
  );
}

function TrailsBadge() {
  const t = useT();
  return (
    <svg viewBox="0 0 220 220" className="w-[200px] text-ember md:w-[210px]" fill="none" stroke="currentColor" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <path id="ring-top" d="M30 110 A80 80 0 0 1 190 110" />
        <path id="ring-bottom" d="M22 110 A88 88 0 0 0 198 110" />
      </defs>
      <text className="font-display" fontSize={30} fill="currentColor" stroke="none" letterSpacing={2}>
        <textPath href="#ring-top" startOffset="50%" textAnchor="middle">EMBER REACH</textPath>
      </text>
      <text className="font-display" fontSize={30} fill="currentColor" stroke="none" letterSpacing={2}>
        <textPath href="#ring-bottom" startOffset="50%" textAnchor="middle">{t("River trails")}</textPath>
      </text>
      <path d="M72 128 L96 94 L110 110 L126 86 L150 128" />
      <path d="M64 140 Q80 130 96 140 T128 140 T160 140" />
      <path d="M116 150 L144 116 M140 112 L150 122" />
    </svg>
  );
}

function PlanTrip() {
  const t = useT();
  const [activeTile, setActiveTile] = useState(0);
  const para = "text-[14.5px] font-medium leading-[1.33] tracking-[0.02em] text-chalk md:text-[16px]";
  return (
    <div id="stay" className="bg-ember md:flex">
      <div className="md:w-[428px] md:shrink-0">
        <div className="flex h-[290px] items-center justify-center bg-paper">
          <TrailsBadge />
        </div>
        <div className="bg-navy px-[24px] pb-[40px] pt-[40px] md:h-[648px] md:px-[40px]">
          <h2 className="font-display display-xl text-center text-[32px] leading-[1.35] tracking-[0.64px] text-ember md:text-[56px] md:tracking-[1.12px]">{t("Plan your trip")}</h2>
          <p className={`mt-[22px] ${para}`}>{t("Find your way around the Reach – where to walk, paddle, eat and sleep in one of the wildest and least crowded corners of the map.")}</p>
          <p className={`mt-[16px] ${para}`}>{t("Fair warning: plenty of people forget to go home....")}</p>
          <p className="font-display mt-[40px] text-[20px] leading-[1.1] tracking-[0.02em] text-chalk md:mt-[56px] md:text-[22px]">{t("Suggested itineraries")}</p>
          <ul className="mt-[18px]">
            {ITINERARIES.map((it) => (
              <li key={it}>
                <a href={`#trip-${it[0]}`} className="font-display block border-b-2 border-ember py-[10px] text-[20px] tracking-[0.04em] text-ember md:text-[22px]">{t(it)}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="md:min-w-0 md:flex-1">
        <img src="https://picsum.photos/id/177/1400/1024" alt={t("Hiker looking over a hazy mountain valley")} loading="lazy" className="block h-[300px] w-full object-cover md:h-[680px]" />
        <div className="flow-root">
          {TILES.map(({ label, href, Icon }, i) => (
            <a
              key={label}
              href={href}
              onClick={(e) => {
                e.preventDefault();
                setActiveTile(i);
              }}
              className={`tile relative float-left flex h-[200px] w-1/2 flex-col items-center pt-[32px] text-chalk md:h-[258px] md:w-1/4 md:pt-[40px] ${i === activeTile ? "is-active" : ""}`}
            >
              <span className="font-display text-center text-[16px] leading-[1.1] tracking-[0.04em] md:text-[22px]">{t(label)}</span>
              <span className="tile-view font-display mt-[22px] text-[12px] tracking-[0.04em]">{t("View")}</span>
              <Icon size={72} strokeWidth={1.5} className="mt-auto mb-[30px] md:mb-[34px]" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

function FieldGuideHeading() {
  const t = useT();
  const word = "font-display absolute top-[30px] hidden text-[96px] leading-[1.08] tracking-[0.02em] md:block";
  return (
    <div id="guide" className="relative bg-sand px-[24px] pb-[24px] pt-[40px] text-center text-ember md:px-[100px] md:pb-[50px] md:pt-[30px]">
      <p className="font-display display-xl text-[46px] leading-none tracking-[0.02em] md:hidden">{t("Field guide")}</p>
      <span className={`${word} left-[100px]`}>{t("Field")}</span>
      <span className={`${word} right-[100px]`}>{t("Guide")}</span>
      <p className="font-display mx-auto mt-[14px] w-[260px] text-[16px] leading-[1.25] tracking-[0.04em] md:mt-[10px] md:w-[300px] md:text-[18px]">{t("Take it slow or take it hard. The Reach meets you either way")}</p>
    </div>
  );
}

function FieldGuide() {
  const t = useT();
  const [town, setTown] = useState(0);
  const current = TOWNS[town];
  return (
    <>
      <div className="relative bg-sand pb-[20px] md:pb-[76px]">
        <div className="relative mx-auto aspect-[4/3] w-full md:w-[86%]">
          {TOWNS.map((tw, i) => (
            <img key={tw.name} src={tw.img} alt={t(tw.alt)} loading="lazy" className={`slide absolute inset-0 h-full w-full object-cover ${i === town ? "is-on" : ""}`} />
          ))}
        </div>
        <div className="mx-auto mt-[8px] w-full px-[16px] text-right md:w-[86%] md:px-0">
          <small className="text-[9px] tracking-[0.02em] text-ink md:text-[10px]">{t(current.caption)}</small>
        </div>
        <NextButton onClick={() => setTown((n) => (n + 1) % TOWNS.length)} className="top-[calc(50%-40px)]" />
      </div>
      <div className="bg-sand px-[24px] pb-[35px] pt-[18px] text-center md:pt-[10px]">
        <div className="hidden md:block">
          {TOWNS.map((tw, i) => (
            <button
              key={tw.name}
              type="button"
              onClick={() => setTown(i)}
              className={`town font-display mx-[18px] inline-block pb-[4px] text-[18px] tracking-[0.06em] ${i === town ? "is-current text-ember" : "text-ink opacity-40"}`}
            >
              {t(tw.name)}
            </button>
          ))}
        </div>
        <div className="mx-auto mt-[18px] w-full max-w-[735px] text-ember">
          <p className="font-display text-[14px] leading-[1.5] tracking-[0.04em] md:text-[16px]">{t(current.copy)}</p>
          <motion.a
            key={current.name}
            href={current.href}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "0px 0px -60px 0px" }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className={`${outlineBtn} mt-[24px] h-[39px] border-ember px-[22px] text-[13px] tracking-[0.04em] text-ember md:h-[46px] md:text-[16px]`}
          >
            {t(`Explore ${current.name}`)}
          </motion.a>
        </div>
      </div>
    </>
  );
}

function OurPeople() {
  const t = useT();
  const line = "font-display mx-auto w-full max-w-[735px] text-[14px] leading-[1.3] tracking-[0.04em] md:text-[16px]";
  return (
    <div className="bg-moss px-[24px] pb-[35px] pt-[44px] text-center text-mist md:px-[60px] md:pt-[60px]">
      <p className={line}>{t("People think they know the south. They have not met us")}</p>
      <h3 className="font-display display-xl mt-[8px] text-[48px] leading-normal tracking-[-0.96px] md:text-[75px] md:tracking-[-1.5px]">{t("Our people")}</h3>
      <p className={line}>{t("Faces of the Reach – what staying put means to them")}</p>
      <a href="#people" className={`${outlineBtn} mt-[26px] h-[39px] border-mist px-[24px] text-[13px] tracking-[0.04em] text-mist md:h-[46px] md:text-[16px]`}>
        {t("Read on")}
      </a>
    </div>
  );
}

function Portrait() {
  const t = useT();
  const [portrait, setPortrait] = useState(0);
  return (
    <div id="people" className="relative bg-ink">
      <div className="relative aspect-[4/5] w-full md:aspect-[4/3]">
        {PORTRAITS.map((p, i) => (
          <img key={p.src} src={p.src} alt={t(p.alt)} loading="lazy" className={`slide absolute inset-0 h-full w-full object-cover ${i === portrait ? "is-on" : ""}`} />
        ))}
      </div>
      <NextButton onClick={() => setPortrait((n) => (n + 1) % PORTRAITS.length)} className="top-1/2 -translate-y-1/2" />
    </div>
  );
}

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  return (
    <div role="group" aria-label={lang === "zh" ? ZH["Language"] : "Language"} className="order-3 flex w-[48px] flex-col justify-center md:order-6 md:w-full md:pb-[14px]">
      <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")} className="lang-btn font-display h-[26px] w-full text-[12px] tracking-[0.04em] text-chalk md:h-[30px] md:text-[13px]">
        EN
      </button>
      <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")} className="lang-btn h-[26px] w-full text-[12px] text-chalk md:h-[30px] md:text-[13px]">
        中文
      </button>
    </div>
  );
}

function SideRail() {
  const t = useT();
  const cell = "font-display flex flex-1 items-center justify-center text-center text-[14px] leading-[1.15] tracking-[0.04em] md:h-[85px] md:flex-none md:text-[18px]";
  return (
    <header className="fixed left-0 top-0 z-50 h-[70px] w-full bg-transparent md:h-screen md:w-[82px]">
      <div className="flex h-full flex-row bg-ember text-chalk shadow-[3px_0_3px_rgba(35,35,35,0.4)] md:flex-col">
        <a href="#menu" className="font-display order-5 flex w-[56px] flex-col items-center justify-center gap-[6px] text-[18px] leading-none tracking-[0.04em] md:order-1 md:h-[98px] md:w-full md:border-b-2 md:border-chalk">
          <svg width="24" height="12" viewBox="0 0 24 12" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
            <path d="M0 3h24M0 9h24" />
          </svg>
          <span className="hidden md:block">{t("Menu")}</span>
        </a>
        <a href="#search" aria-label={t("Search")} className="order-4 flex w-[52px] items-center justify-center border-l-2 border-chalk md:order-2 md:h-[85px] md:w-full md:border-b-2 md:border-l-0">
          <Search size={20} />
        </a>
        <div className="order-2 flex flex-1 flex-col border-r-2 border-chalk md:contents">
          <a href="#book" className={`${cell} border-t-2 border-chalk md:order-3 md:border-b-2 md:border-t-0`}>{t("Book now")}</a>
          <a href="#shop" className={`${cell} order-first md:order-4 md:border-b-2 md:border-chalk md:px-[6px]`}>{t("Gear shop")}</a>
        </div>
        <span className="hidden md:order-5 md:block md:flex-1" />
        <LanguageSwitch />
        <a href="#instagram" aria-label="Instagram" className="order-1 flex w-[56px] items-center justify-center border-r-2 border-chalk md:order-7 md:h-[82px] md:w-full md:border-r-0 md:border-t-2">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
          </svg>
        </a>
      </div>
    </header>
  );
}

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
    try {
      localStorage.setItem("lang", lang);
    } catch {
      /* storage unavailable */
    }
  }, [lang]);
  return <LangContext.Provider value={{ lang, setLang: setLangState }}>{children}</LangContext.Provider>;
}

export default function App() {
  const [noticeOpen, setNoticeOpen] = useState(true);
  return (
    <LangProvider>
      <div className="bg-white font-sans text-ink">
        <main className="relative pt-[70px] md:pl-[82px] md:pt-0">
          {noticeOpen && <Announcement onClose={() => setNoticeOpen(false)} />}
          <Hero />
          <PlanTrip />
          <FieldGuideHeading />
          <FieldGuide />
          <OurPeople />
          <Portrait />
        </main>
        <SideRail />
      </div>
    </LangProvider>
  );
}
