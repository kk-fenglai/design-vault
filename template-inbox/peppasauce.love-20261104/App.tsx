/* index.css
@import "tailwindcss";
@import url("https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wght@400;700&family=Titan+One&family=ZCOOL+QingKe+HuangYou&family=Noto+Sans+SC:wght@400;700&display=swap");
@theme inline {
  --font-sans: "Archivo", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Anton", "ZCOOL QingKe HuangYou", "Noto Sans SC", sans-serif;
  --font-ring: "Titan One", "ZCOOL QingKe HuangYou", sans-serif;
  --color-background: #141329;
  --color-surface: #151329;
  --color-cream: #feeee2;
  --color-muted: #8b8ca6;
}
html, body { overflow-x: clip; }
html { background: #141329; color: #feeee2; -webkit-font-smoothing: antialiased; font-synthesis: none; }
body { background: #141329; }
.font-display { font-weight: 700; text-transform: uppercase; }
.caps { text-transform: uppercase; }
html[lang="zh-CN"] .caps, html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .font-display { font-family: "ZCOOL QingKe HuangYou", "Noto Sans SC", sans-serif; font-weight: 400; }
html[lang="zh-CN"] .zh-title { font-size: 10.5vw; line-height: 1.3; }
html[lang="zh-CN"] .zh-giant { font-size: 30vw; }
@media (max-width: 767px) { html[lang="zh-CN"] .zh-title { font-size: 13vw; } }

.frame { --fi: 4.7vw; position: relative; }
@media (max-width: 767px) { .frame { --fi: 8vw; } }
.frame::before, .frame::after { content: ""; position: absolute; pointer-events: none; border: 3px solid #feeee2; }
.frame::before { left: 0; right: 0; top: 0; height: var(--frame-h, 100%); border-radius: 5vw; }
.frame::after { left: var(--fi); right: var(--fi); top: var(--fi); height: calc(var(--frame-h, 100%) - 2 * var(--fi)); }
@media (min-width: 768px) { .frame-m { position: static; } .frame-m::before, .frame-m::after { display: none; } }
@media (max-width: 767px) { .frame-d { position: static; } .frame-d::before, .frame-d::after { display: none; } }
.fd-band { position: absolute; overflow: hidden; line-height: var(--fi); white-space: nowrap; pointer-events: none; }
.fd-top { left: var(--fi); right: var(--fi); top: 0; height: var(--fi); }
.fd-bottom { left: var(--fi); right: var(--fi); top: calc(var(--frame-h, 100%) - var(--fi)); height: var(--fi); }
.fd-left, .fd-right { top: var(--fi); height: calc(var(--frame-h, 100%) - 2 * var(--fi)); width: var(--fi); writing-mode: vertical-rl; }
.fd-left { left: 0; transform: rotate(180deg); }
.fd-right { right: 0; }
.fd-corner { position: absolute; width: calc(2 * var(--fi)); height: calc(2 * var(--fi)); pointer-events: none; }
.fd-tl { left: 0; top: 0; } .fd-tr { right: 0; top: 0; }
.fd-bl { left: 0; top: calc(var(--frame-h, 100%) - 2 * var(--fi)); } .fd-br { right: 0; top: calc(var(--frame-h, 100%) - 2 * var(--fi)); }
.cursor-row { animation: cursor-loop 3s linear infinite; }
.cursor-row:nth-child(even) { animation-direction: reverse; }
@keyframes cursor-loop { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.loader-flame { animation: flame-pulse 0.9s ease-in-out infinite alternate; transform-origin: 50% 100%; }
@keyframes flame-pulse { from { transform: scale(0.94); } to { transform: scale(1.04); } }
.lang-btn { font: 700 max(13px, 1vw)/1 "Archivo", "Noto Sans SC", sans-serif; padding: 0.6em 1em; border-radius: 5vw; color: #feeee2; cursor: pointer; }
.lang-btn[aria-pressed="true"] { background: #feeee2; color: #151329; }
@media (prefers-reduced-motion: reduce) { .cursor-row, .loader-flame { animation: none; } }
*/

import {
  createContext,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { Beef, Candy, Drumstick, Egg, IceCreamCone, Popcorn, Sparkle, type LucideIcon } from "lucide-react";

// ---------- i18n ----------
const ZH: Record<string, string> = {
  "Hotta Lotta — Island Pepper Sauce": "Hotta Lotta — 海岛辣椒酱",
  "Shop now": "立即选购",
  "SHOP NOW": "立即选购",
  "SHOP NOW ✦ SHOP NOW ✦ SHOP NOW ✦ SHOP NOW ✦": "立即选购 ✦ 立即选购 ✦ 立即选购 ✦ 立即选购 ✦",
  "Language": "语言",
  "Small batch": "小批熬制",
  "Big fire": "大火伺候",
  "THE HEAT OF HOTTA LOTTA": "HOTTA LOTTA 的火候",
  "Grandma started this sauce in a stone mortar and kept at it for forty years, feeding the whole street.": "外婆用一只石臼开始做这瓶酱，一做就是四十年，整条街都吃过她的辣。",
  "Island hot sauce": "海岛辣酱",
  "3,100 SHU": "辣度 3,100",
  "BLAZING ISLAND PEPPER SAUCE": "炽烈海岛辣椒酱",
  "Where is Caldera": "卡尔德拉在哪",
  "A TASTE": "一口尝尽",
  "OF CALDERA": "卡尔德拉",
  "A handful of volcanic islands most maps forget to print. Our peppers grow in black ash soil, dry in the sea wind and pick up a smoky sweetness you won't find anywhere else.": "一串连大多数地图都忘了印上的火山小岛。我们的辣椒长在黑色火山灰里，被海风吹干，带着别处找不到的烟熏甜味。",
  "Perfect on": "最配",
  "EGGS": "鸡蛋",
  "Made for": "专为",
  "WINGS": "鸡翅",
  "So good with": "绝配",
  "BRISKET": "牛胸肉",
  "PASSED DOWN BY HAND": "一代代手传",
  "One recipe, carried from kitchen to kitchen for three generations. Nothing added, nothing skipped, now in a bottle.": "一个方子，在三代人的灶台之间传了下来。不多放一样，也不少放一样，如今装进了瓶子。",
  "STONE GROUND": "石臼研磨",
  "No shortcuts. Every batch is still pounded by hand in a stone mortar, the way it was done before any of us were born.": "不走捷径。每一批都还是在石臼里手工捣出来，和我们出生之前的做法一模一样。",
  "Only for the": "只献给",
  "FEARLESS": "无畏的人",
  "Why it burns": "辣从何来",
  "SWEET MEETS": "当甜味",
  "FIRE": "遇上火",
  "Most hot sauces open with vinegar and end with pain. Ours starts sweet from sun-dried peppers, rolls into toasted cumin and allspice, then builds a heat that stays just long enough. The rest stays in the family.": "多数辣酱入口是醋，收尾是疼。我们的先甜：甜味来自晒干的辣椒，再滚进烘香的孜然和多香果，最后升起一股刚刚好、不肯马上散去的辣。其余的配方，留在家里。",
  "Never on": "别配",
  "CANDY": "糖果",
  "Keep it off": "远离",
  "POPCORN": "爆米花",
  "Don't try it with": "千万别配",
  "SORBET": "雪葩",
  "JUST GRAB A BOTTLE": "直接来一瓶",
  "No screen can pass you a spoonful. We checked. If you want to know how Hotta Lotta hits, there is one way left: order a bottle and find out.": "屏幕递不出一勺酱，我们试过了。想知道 Hotta Lotta 有多辣，只剩一个办法：下单一瓶，亲口试试。",
  "Fair warning": "先说清楚",
  "IT BITES BACK": "它会反咬一口",
  "HOTTA LOTTA PEPPER SAUCE": "HOTTA LOTTA 辣椒酱",
  "Privacy policy": "隐私政策",
  "Terms & conditions": "条款与条件",
  "By Northwind Studio": "Northwind Studio 出品",
  "PEPPER SAUCE": "辣椒酱",
  "5 FL OZ": "5 液盎司",
};

type Lang = "en" | "zh";
type T = (s: string) => string;
const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
};

// ---------- data ----------
type Row = { dir: 1 | -1; caption: string; word: string; Icon: LucideIcon };
const goodRows: Row[] = [
  { dir: 1, caption: "Perfect on", word: "EGGS", Icon: Egg },
  { dir: -1, caption: "Made for", word: "WINGS", Icon: Drumstick },
  { dir: 1, caption: "So good with", word: "BRISKET", Icon: Beef },
];
const badRows: Row[] = [
  { dir: -1, caption: "Never on", word: "CANDY", Icon: Candy },
  { dir: 1, caption: "Keep it off", word: "POPCORN", Icon: Popcorn },
  { dir: -1, caption: "Don't try it with", word: "SORBET", Icon: IceCreamCone },
];

const TRIO = "mx-auto flex h-[54vw] w-[97vw] max-w-[97vw] justify-between max-md:contents";
const BADGE =
  "badge-section relative order-2 max-md:order-none h-full w-[47vw] rounded-[5vw] border-[3px] border-cream max-md:mx-auto max-md:h-[108vw] max-md:w-[95vw]";
const CARDS = "cards-section contents max-md:mx-auto max-md:grid max-md:w-[95vw] max-md:grid-cols-2 max-md:gap-[3vw]";
const CARD_L =
  "order-1 flex h-full w-[22vw] flex-col items-center rounded-[5vw] border-[3px] border-cream px-[1.5vw] py-[3.5vw] text-center max-md:h-auto max-md:w-auto max-md:px-[3vw] max-md:py-[6vw]";
const TITLE = "font-display text-[3.5vw] leading-[3.3vw] max-md:text-[6.5vw] max-md:leading-[6.2vw]";
const BODY = "caps mt-[1.5vw] text-[2.5vw] leading-[1.2] max-md:mt-[3vw] max-md:text-[4vw] max-md:leading-[1.15]";
const MOBILE_BOTTLE = "absolute left-1/2 top-[2vw] h-[100vw] w-[26vw] -translate-x-1/2 md:hidden";

const ICON = {
  sparkle:
    "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
  star: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
  flame: "M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",
  droplet: "M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z",
  moon: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",
};

// ---------- scroll helpers ----------
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/** Half the scrollable length of a looping track (it holds its content twice). */
function useHalf(ref: RefObject<HTMLElement | null>, axis: "x" | "y") {
  const [half, setHalf] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setHalf((axis === "y" ? el.scrollHeight : el.scrollWidth) / 2);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [ref, axis]);
  return half;
}

/** offset = (scrollY × factor) mod half; dir −1 → −offset, dir +1 → offset − half */
function useLoop(scrollY: MotionValue<number>, half: number, dir: number, factor: number) {
  return useTransform(scrollY, (v) => {
    if (!half) return 0;
    const o = (v * factor) % half;
    return dir < 0 ? -o : o - half;
  });
}

// ---------- SVG pieces ----------
function Seals({ sides = true }: { sides?: boolean }) {
  const spots: [number, number, number, keyof typeof ICON][] = [
    [44, 44, 40, "sparkle"],
    [426, 44, 40, "star"],
    [44, 496, 40, "droplet"],
    [426, 496, 40, "moon"],
    ...(sides ? ([[44, 270, 36, "flame"], [426, 270, 36, "flame"]] as [number, number, number, keyof typeof ICON][]) : []),
  ];
  return (
    <>
      {spots.map(([cx, cy, r, icon]) => (
        <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r={r} fill="#151329" stroke="#feeee2" strokeWidth={3} />
          <g transform={`translate(${cx - 18} ${cy - 18}) scale(1.5)`} fill="#feeee2">
            <path d={ICON[icon]} />
          </g>
        </g>
      ))}
    </>
  );
}

function RingBadge({ style }: { style?: { scale: MotionValue<number> } }) {
  const t = useT();
  const id = useId().replace(/:/g, "");
  return (
    <motion.svg viewBox="0 0 470 540" className="absolute inset-0 h-full w-full" aria-hidden="true" style={style}>
      <g fill="none" stroke="#feeee2" strokeWidth={3}>
        <ellipse cx={235} cy={270} rx={222} ry={266} />
        <ellipse cx={235} cy={270} rx={148} ry={190} />
      </g>
      <path id={`ring-top-${id}`} d="M70 270 A165 208 0 0 1 400 270" fill="none" />
      <path id={`ring-bottom-${id}`} d="M29 270 A206 248 0 0 0 441 270" fill="none" />
      <text className="font-ring" fontSize={60} fill="#feeee2">
        <textPath href={`#ring-top-${id}`} startOffset="50%" textAnchor="middle">
          HOTTA LOTTA
        </textPath>
      </text>
      <text className="font-display" fontSize={34} fill="#feeee2">
        <textPath href={`#ring-bottom-${id}`} startOffset="50%" textAnchor="middle">
          {t("BLAZING ISLAND PEPPER SAUCE")}
        </textPath>
      </text>
      <Seals />
    </motion.svg>
  );
}

function SunBadge() {
  return (
    <svg viewBox="0 0 470 540" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <circle cx={235} cy={270} r={222} fill="none" stroke="#feeee2" strokeWidth={3} />
      <circle cx={235} cy={270} r={120} fill="#8b8ca6" />
      <path
        d="M370 306L414 318M334 369L366 401M271 405L283 449M199 405L187 449M136 369L104 401M100 306L56 318M100 234L56 222M136 171L104 139M199 135L187 91M271 135L283 91M334 171L366 139M370 234L414 222"
        stroke="#feeee2"
        strokeWidth={6}
        strokeLinecap="round"
      />
      <path d="M300 140C292 160 280 168 262 172" fill="none" stroke="#feeee2" strokeWidth={10} strokeLinecap="round" />
      <path d="M268 166C318 176 328 230 300 290C272 350 214 392 150 404C196 360 222 318 230 262C236 214 234 172 268 166Z" fill="#feeee2" />
      <path d="M262 196C276 230 268 280 236 322" fill="none" stroke="#141329" strokeWidth={5} strokeLinecap="round" />
      <Seals sides={false} />
    </svg>
  );
}

function FlameArt({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 100 140" className={className} aria-hidden="true">
      <path d="M50 4C58 26 76 34 74 58C82 50 84 40 82 30C96 48 98 74 90 96C84 118 68 134 50 136C30 136 12 122 8 100C4 80 10 62 20 50C20 62 24 70 30 74C26 52 36 30 50 4Z" fill="#feeee2" />
      <path d="M50 70C56 84 66 90 64 106C62 122 56 130 50 130C42 130 36 122 36 110C36 98 44 92 46 84C48 92 52 94 54 96C54 86 52 78 50 70Z" fill="#8b8ca6" />
    </svg>
  );
}

function IslandArt({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 200 260" className={className} aria-hidden="true">
      <path d="M96 6C120 14 128 34 150 40C170 46 186 70 178 96C172 116 190 130 184 156C178 186 150 196 140 222C132 244 108 256 88 248C70 240 74 220 58 208C40 194 14 190 12 164C10 140 30 128 34 106C38 84 22 66 34 46C46 26 74 2 96 6Z" fill="#8b8ca6" />
      <circle cx={182} cy={214} r={9} fill="#8b8ca6" />
      <circle cx={168} cy={238} r={5} fill="#8b8ca6" />
    </svg>
  );
}

function ChiliArt({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 120 300" className={className} aria-hidden="true">
      <path d="M70 10C66 30 70 44 64 58" fill="none" stroke="#8b8ca6" strokeWidth={8} strokeLinecap="round" />
      <path d="M60 56C86 56 96 76 92 110C88 160 76 220 40 290C34 270 30 230 32 180C34 120 30 70 60 56Z" fill="#8b8ca6" />
    </svg>
  );
}

function MortarArt({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
      <path d="M70 44L106 8" stroke="#feeee2" strokeWidth={10} strokeLinecap="round" />
      <path d="M8 40H112C110 70 90 88 60 88C30 88 10 70 8 40Z" fill="#8b8ca6" stroke="#feeee2" strokeWidth={3} />
      <path d="M42 88L36 98H84L78 88Z" fill="#feeee2" />
    </svg>
  );
}

function SnakeArt({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 120 220" className={className} aria-hidden="true">
      <path d="M84 26C40 20 30 60 60 70C96 82 96 120 60 128C24 136 24 176 60 184C84 190 92 204 80 214" fill="none" stroke="#feeee2" strokeWidth={16} strokeLinecap="round" />
      <ellipse cx={94} cy={24} rx={17} ry={12} fill="#feeee2" />
      <circle cx={99} cy={20} r={3} fill="#141329" />
      <path d="M110 26L119 22M110 26L118 32" stroke="#8b8ca6" strokeWidth={3} strokeLinecap="round" />
    </svg>
  );
}

function Bottle({ className }: { className: string }) {
  const t = useT();
  return (
    <svg viewBox="0 0 160 600" preserveAspectRatio="xMidYMid meet" className={className} aria-hidden="true">
      <rect x={44} y={2} width={72} height={148} rx={10} fill="#151329" stroke="#feeee2" strokeWidth={3} />
      <circle cx={80} cy={74} r={24} fill="none" stroke="#feeee2" strokeWidth={2} />
      <path d="M72 84C72 70 80 62 80 54C85 64 90 70 88 82C86 90 74 92 72 84Z" fill="#feeee2" />
      <path d="M50 150H110V196C110 232 144 244 144 290V576C144 590 134 598 120 598H40C26 598 16 590 16 576V290C16 244 50 232 50 196Z" fill="#c9542a" />
      <rect x={16} y={300} width={128} height={240} fill="#feeee2" />
      <text x={80} y={326} textAnchor="middle" fontFamily="Archivo, sans-serif" fontWeight={700} fontSize={12} fill="#151329">
        {t("5 FL OZ")}
      </text>
      <text x={80} y={376} textAnchor="middle" className="font-ring" fontSize={34} fill="#151329">
        HOTTA
      </text>
      <text x={80} y={414} textAnchor="middle" className="font-ring" fontSize={34} fill="#151329">
        LOTTA
      </text>
      <text x={80} y={450} textAnchor="middle" className="font-display" fontSize={20} fill="#c9542a">
        {t("PEPPER SAUCE")}
      </text>
      <g fill="#c9542a">
        <circle cx={40} cy={488} r={7} />
        <circle cx={80} cy={488} r={7} />
        <circle cx={120} cy={488} r={7} />
      </g>
      <text x={80} y={526} textAnchor="middle" fontFamily="Archivo, sans-serif" fontWeight={700} fontSize={12} fill="#151329">
        148 ML
      </text>
      <rect x={26} y={214} width={8} height={364} rx={4} fill="#feeee2" opacity={0.25} />
    </svg>
  );
}

const STAR6 = (
  <polygon
    points="50.0,20.0 58.0,36.1 76.0,35.0 66.0,50.0 76.0,65.0 58.0,63.9 50.0,80.0 42.0,63.9 24.0,65.0 34.0,50.0 24.0,35.0 42.0,36.1"
    fill="#feeee2"
  />
);
const FLAME_SEAL = (
  <g transform="translate(26 26) scale(2)">
    <path d={ICON.flame} fill="#feeee2" />
  </g>
);

// ---------- strips & bands ----------
function Strip({ dir }: { dir: 1 | -1 }) {
  const t = useT();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const half = useHalf(ref, "x");
  const x = useLoop(scrollY, half, dir, 0.085);
  const reduce = useReducedMotion();
  return (
    <a href="#" aria-label={t("Shop now")} data-dir={dir} className="block h-[5vw] overflow-hidden max-md:h-[10vw]">
      <motion.div
        ref={ref}
        style={reduce ? undefined : { x }}
        className="flex h-full w-max items-center gap-[2vw] whitespace-nowrap will-change-transform max-md:gap-[3vw]"
      >
        {Array.from({ length: 14 }, (_, i) => (
          <span key={i} className="contents">
            <span className="font-display text-[3.5vw] leading-none max-md:text-[7vw]">{t("SHOP NOW")}</span>
            <Sparkle className="size-[2vw] shrink-0 fill-current stroke-none max-md:size-[4vw]" />
          </span>
        ))}
      </motion.div>
    </a>
  );
}

function Band({ pos, dir, label }: { pos: "top" | "bottom" | "left" | "right"; dir: 1 | -1; label: string }) {
  const t = useT();
  const vertical = pos === "left" || pos === "right";
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const half = useHalf(ref, vertical ? "y" : "x");
  const v = useLoop(scrollY, half, dir, 0.06);
  const reduce = useReducedMotion();
  return (
    <div className={`fd-band fd-${pos}`}>
      <motion.div
        ref={ref}
        style={reduce ? undefined : vertical ? { y: v } : { x: v }}
        className={`inline-flex ${vertical ? "h-max" : "w-max"} items-center align-middle gap-[1.6vw] whitespace-nowrap will-change-transform max-md:gap-[3vw]`}
      >
        {Array.from({ length: 8 }, (_, i) => (
          <span key={i} className="contents">
            <span className="caps text-[2vw] leading-none max-md:text-[3vw]">{t(label)}</span>
            <Sparkle className="size-[1.6vw] shrink-0 fill-current stroke-none max-md:size-[3vw]" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/** Fragment on purpose: the pieces must stay direct children of the framed block. */
function FrameDecorations({ label, seal }: { label: string; seal: ReactNode }) {
  return (
    <>
      <Band pos="top" dir={-1} label={label} />
      <Band pos="bottom" dir={1} label={label} />
      <Band pos="left" dir={-1} label={label} />
      <Band pos="right" dir={1} label={label} />
      {(["tl", "tr", "bl", "br"] as const).map((c) => (
        <svg key={c} viewBox="0 0 100 100" className={`fd-corner fd-${c}`} aria-hidden="true">
          <circle cx={50} cy={50} r={48} fill="#151329" stroke="#feeee2" strokeWidth={3} vectorEffect="non-scaling-stroke" />
          {seal}
        </svg>
      ))}
    </>
  );
}

// ---------- rows ----------
function useRowX(ref: RefObject<HTMLDivElement | null>, dir: number) {
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  return useTransform(scrollYProgress, [0, 1], dir > 0 ? ["-25vw", "-5vw"] : ["-25vw", "-45vw"]);
}

function FoodRow({ row }: { row: Row }) {
  const t = useT();
  const ref = useRef<HTMLDivElement>(null);
  const x = useRowX(ref, row.dir);
  const reduce = useReducedMotion();
  const { Icon } = row;
  return (
    <div ref={ref} data-dir={row.dir} className="relative h-[18.5vw] overflow-x-clip max-md:h-[26vw]">
      <motion.div style={{ x: reduce ? "-25vw" : x }} className="flex h-full w-max items-center gap-[3vw] will-change-transform">
        {Array.from({ length: 4 }, (_, i) => (
          <span key={i} className="contents">
            <span className="caps w-[8vw] shrink-0 text-right text-[2vw] leading-none max-md:w-[11vw] max-md:text-[3vw]">{t(row.caption)}</span>
            <span className="font-display text-[17vw] leading-[14vw] tracking-[-0.5vw] max-md:text-[24vw] max-md:leading-[20vw]">{t(row.word)}</span>
            <Icon className="size-[12vw] shrink-0 max-md:size-[17vw]" strokeWidth={1.5} fill="#8b8ca6" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function GiantRow({ dir, heightClass, captionFirst }: { dir: 1 | -1; heightClass: string; captionFirst: boolean }) {
  const t = useT();
  const ref = useRef<HTMLDivElement>(null);
  const x = useRowX(ref, dir);
  const reduce = useReducedMotion();
  const caption = (
    <span className={`caps w-[13vw] shrink-0 ${captionFirst ? "text-right" : "text-left"} text-[4vw] leading-none max-md:w-[15vw]`}>
      {t("Only for the")}
    </span>
  );
  const word = <span className="zh-giant font-display text-[40vw] leading-[20vw] tracking-[-0.5vw]">{t("FEARLESS")}</span>;
  return (
    <div ref={ref} data-dir={dir} className={`relative ${heightClass} overflow-x-clip`}>
      <motion.div style={{ x: reduce ? "-25vw" : x }} className="flex h-full w-max items-center gap-[3vw] will-change-transform">
        {[0, 1].map((i) => (
          <span key={i} className="contents">
            {captionFirst ? caption : word}
            {captionFirst ? word : caption}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

// ---------- sections ----------
function HeroTrio() {
  const t = useT();
  return (
    <section className={TRIO}>
      <div className={BADGE}>
        <RingBadge />
        <Bottle className={MOBILE_BOTTLE} />
      </div>
      <div className={CARDS}>
        <article className={CARD_L}>
          <h1 className={TITLE}>{t("THE HEAT OF HOTTA LOTTA")}</h1>
          <p className={BODY}>{t("Grandma started this sauce in a stone mortar and kept at it for forty years, feeding the whole street.")}</p>
        </article>
        <article className="order-3 flex h-full w-[22vw] flex-col rounded-[5vw] border-[3px] border-cream text-center max-md:h-auto max-md:w-auto">
          <h2 className="caps border-b-[3px] border-cream px-[2vw] py-[3vw] text-[2.5vw] font-bold leading-none max-md:px-[3vw] max-md:py-[5vw] max-md:text-[4vw]">
            {t("Island hot sauce")}
          </h2>
          <div className="flex flex-1 items-center justify-center p-[2vw] max-md:p-[4vw]">
            <FlameArt className="w-[15vw] max-md:w-[26vw]" />
          </div>
          <h2 className="font-display border-t-[3px] border-cream py-[2vw] text-[4.5vw] leading-none max-md:py-[4vw] max-md:text-[7vw]">
            {t("3,100 SHU")}
          </h2>
        </article>
      </div>
    </section>
  );
}

function CalderaFrame() {
  const t = useT();
  return (
    <div className="frame frame-m md:contents max-md:mx-auto max-md:w-[95vw] max-md:px-[11vw] max-md:py-[13vw]">
      <div className="title-section frame frame-d mx-auto w-[97vw] max-w-[97vw] max-md:w-auto max-md:max-w-none md:[--frame-h:60vw]">
        <FrameDecorations label="Where is Caldera" seal={STAR6} />
        <IslandArt className="pointer-events-none absolute left-1/2 top-[3vw] w-[27vw] -translate-x-1/2 max-md:top-[8vw] max-md:w-[26vw]" />
        <h2 className="zh-title font-display relative h-[33.5vw] pt-[5.5vw] text-center text-[17vw] leading-[14vw] tracking-[-0.5vw] max-md:h-auto max-md:pt-0 max-md:text-[15vw] max-md:leading-[13vw]">
          <span className="block">{t("A TASTE")}</span>
          <span className="block">{t("OF CALDERA")}</span>
        </h2>
      </div>
      <div className="copy-section mx-auto h-[25.5vw] w-[70vw] pt-[1vw] max-md:h-auto max-md:w-auto max-md:pt-[4vw]">
        <p className="caps text-center text-[2.5vw] leading-[1.2] max-md:text-[4.2vw]">
          {t("A handful of volcanic islands most maps forget to print. Our peppers grow in black ash soil, dry in the sea wind and pick up a smoky sweetness you won't find anywhere else.")}
        </p>
      </div>
    </div>
  );
}

function FamilyTrio() {
  const t = useT();
  return (
    <section className={TRIO}>
      <div className={BADGE}>
        <SunBadge />
      </div>
      <div className={CARDS}>
        <article className={CARD_L}>
          <h2 className={TITLE}>{t("PASSED DOWN BY HAND")}</h2>
          <p className={BODY}>{t("One recipe, carried from kitchen to kitchen for three generations. Nothing added, nothing skipped, now in a bottle.")}</p>
        </article>
        <article className="order-3 flex h-full w-[22vw] flex-col items-center rounded-[5vw] border-[3px] border-cream text-center max-md:h-auto max-md:w-auto">
          <h2 className="font-display w-full border-b-[3px] border-cream px-[2vw] py-[2.5vw] text-[3.5vw] leading-[3.3vw] max-md:py-[4vw] max-md:text-[6.5vw] max-md:leading-[6.2vw]">
            {t("STONE GROUND")}
          </h2>
          <p className="caps px-[2vw] pt-[2.5vw] text-[2.5vw] leading-[1.2] max-md:px-[3vw] max-md:pt-[4vw] max-md:text-[4vw] max-md:leading-[1.15]">
            {t("No shortcuts. Every batch is still pounded by hand in a stone mortar, the way it was done before any of us were born.")}
          </p>
          <MortarArt className="mt-auto mb-[3vw] w-[11vw] max-md:my-[5vw] max-md:w-[22vw]" />
        </article>
      </div>
    </section>
  );
}

function FlavorFrame() {
  const t = useT();
  return (
    <div className="frame mx-auto h-[56vw] w-[97vw] max-w-[97vw] max-md:h-auto max-md:w-[95vw] max-md:max-w-none max-md:px-[11vw] max-md:py-[13vw]">
      <FrameDecorations label="Why it burns" seal={FLAME_SEAL} />
      <ChiliArt className="pointer-events-none absolute left-1/2 top-[5vw] w-[12vw] -translate-x-1/2 -rotate-[18deg] max-md:top-[12vw] max-md:w-[20vw]" />
      <h2 className="zh-title font-display relative pt-[6.5vw] text-center text-[13vw] leading-[11vw] tracking-[-0.5vw] max-md:pt-0 max-md:text-[14vw] max-md:leading-[12vw]">
        <span className="block">{t("SWEET MEETS")}</span>
        <span className="block">{t("FIRE")}</span>
      </h2>
      <p className="caps relative mx-auto mt-[2vw] w-[70vw] text-center text-[2.5vw] leading-[1.2] max-md:mt-[5vw] max-md:w-auto max-md:text-[4.2vw]">
        {t("Most hot sauces open with vinegar and end with pain. Ours starts sweet from sun-dried peppers, rolls into toasted cumin and allspice, then builds a heat that stays just long enough. The rest stays in the family.")}
      </p>
    </div>
  );
}

function BottomTrio({ landingRef }: { landingRef: RefObject<HTMLDivElement | null> }) {
  const t = useT();
  const { scrollYProgress } = useScroll({ target: landingRef, offset: ["start end", "start 0.4"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const reduce = useReducedMotion();
  return (
    <section className={TRIO}>
      <div id="landing" ref={landingRef} className={BADGE}>
        <RingBadge style={reduce ? undefined : { scale }} />
        <Bottle className={MOBILE_BOTTLE} />
      </div>
      <div className={CARDS}>
        <article className={CARD_L}>
          <h2 className={TITLE}>{t("JUST GRAB A BOTTLE")}</h2>
          <p className={BODY}>
            {t("No screen can pass you a spoonful. We checked. If you want to know how Hotta Lotta hits, there is one way left: order a bottle and find out.")}
          </p>
        </article>
        <article className="order-3 flex h-full w-[22vw] flex-col rounded-[5vw] border-[3px] border-cream text-center max-md:h-auto max-md:w-auto">
          <p className="caps border-b-[3px] border-cream px-[2vw] py-[3vw] text-[2.5vw] leading-none max-md:px-[3vw] max-md:py-[5vw] max-md:text-[4vw]">{t("Fair warning")}</p>
          <div className="flex flex-1 items-center justify-center p-[2vw] max-md:p-[4vw]">
            <SnakeArt className="w-[10vw] max-md:w-[20vw]" />
          </div>
          <p className="font-display border-t-[3px] border-cream px-[1vw] py-[2.5vw] text-[3.5vw] leading-[3.5vw] max-md:py-[4vw] max-md:text-[6.5vw] max-md:leading-[6.5vw]">
            {t("IT BITES BACK")}
          </p>
        </article>
      </div>
    </section>
  );
}

function Footer() {
  const t = useT();
  return (
    <footer className="mx-auto flex h-[15.7vw] w-[97vw] max-w-[97vw] flex-col items-center justify-center gap-[1.2vw] rounded-[5vw] border-[3px] border-cream text-center max-md:h-auto max-md:w-[95vw] max-md:max-w-none max-md:gap-[3vw] max-md:py-[7vw]">
      <p className="font-ring text-[5vw] leading-none max-md:text-[8vw]">{t("HOTTA LOTTA PEPPER SAUCE")}</p>
      <div className="caps flex gap-[2.5vw] text-[2.5vw] leading-none max-md:flex-wrap max-md:justify-center max-md:gap-x-[3vw] max-md:gap-y-[2vw] max-md:px-[4vw] max-md:text-[3.2vw]">
        <a href="#">{t("Privacy policy")}</a>
        <a href="#">{t("Terms & conditions")}</a>
        <a href="#">{t("By Northwind Studio")}</a>
      </div>
    </footer>
  );
}

function BottleTrack({ mainRef, landingRef }: { mainRef: RefObject<HTMLElement | null>; landingRef: RefObject<HTMLDivElement | null> }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number>();
  useLayoutEffect(() => {
    const measure = () => {
      const main = mainRef.current, landing = landingRef.current;
      if (main && landing) setHeight(landing.getBoundingClientRect().bottom - main.getBoundingClientRect().top);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (mainRef.current) ro.observe(mainRef.current);
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [mainRef, landingRef]);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 0.15, 0.35, 0.55, 0.75, 0.92, 1], ["0vw", "34vw", "-30vw", "26vw", "-34vw", "0vw", "0vw"]);
  const reduce = useReducedMotion();
  return (
    <div ref={trackRef} aria-hidden="true" style={{ height }} className="pointer-events-none absolute left-[42vw] top-0 z-20 w-[16vw] max-md:hidden">
      <motion.div style={reduce ? undefined : { x }} className="sticky top-[1vw] h-[60vw] w-[16vw]">
        <Bottle className="h-full w-full" />
      </motion.div>
    </div>
  );
}

function Loader() {
  const t = useT();
  const reduce = useReducedMotion();
  const [show, setShow] = useState(!reduce);
  useEffect(() => {
    const id = setTimeout(() => setShow(false), 1400);
    return () => clearTimeout(id);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="loader"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-background text-center"
        >
          <FlameArt className="loader-flame w-[10vw] max-md:w-[28vw]" />
          <p className="font-display mt-[1vw] text-[3.5vw] leading-none max-md:mt-[3vw] max-md:text-[10vw]">900°F</p>
          <p className="caps mt-[0.6vw] text-[1.4vw] leading-[1.1] max-md:mt-[2vw] max-md:text-[4.5vw]">
            <span className="block">{t("Small batch")}</span>
            <span className="block">{t("Big fire")}</span>
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Cursor() {
  const t = useT();
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 400, damping: 40 });
  const y = useSpring(my, { stiffness: 400, damping: 40 });
  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);
    const move = (e: PointerEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
      setVisible(true);
    };
    const leave = () => setVisible(false);
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, [reduce, mx, my]);
  if (!enabled) return null;
  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      className={`pointer-events-none fixed left-0 top-0 z-[60] -ml-[3.8vw] -mt-[3.8vw] flex size-[7.6vw] flex-col justify-center gap-[0.3vw] overflow-hidden rounded-full border-[3px] border-cream bg-surface transition-opacity duration-200 ${visible ? "opacity-100" : "opacity-0"}`}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <div key={i} className="cursor-row font-display whitespace-nowrap text-[1.5vw] leading-none">
          {t("SHOP NOW ✦ SHOP NOW ✦ SHOP NOW ✦ SHOP NOW ✦")}
        </div>
      ))}
    </motion.div>
  );
}

function LanguageSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div
      role="group"
      aria-label={t("Language")}
      className="fixed bottom-[1.5vw] right-[1.5vw] z-50 flex rounded-[5vw] border-[3px] border-cream bg-surface p-[3px] max-md:bottom-[4vw] max-md:right-[4vw]"
    >
      <button type="button" data-lang="en" className="lang-btn" aria-pressed={lang === "en"} onClick={() => setLang("en")}>
        EN
      </button>
      <button type="button" data-lang="zh" className="lang-btn" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>
        中文
      </button>
    </div>
  );
}

// ---------- page ----------
export default function App() {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    try {
      if (localStorage.getItem("lang") === "zh") setLangState("zh");
    } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh" ? ZH["Hotta Lotta — Island Pepper Sauce"] : "Hotta Lotta — Island Pepper Sauce";
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  };
  const mainRef = useRef<HTMLElement>(null);
  const landingRef = useRef<HTMLDivElement>(null);

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <main
        ref={mainRef}
        className="relative flex flex-col gap-[1vw] overflow-x-clip bg-surface py-[1vw] font-sans text-cream max-md:gap-[2vw] max-md:py-[2vw]"
      >
        <BottleTrack mainRef={mainRef} landingRef={landingRef} />
        <Strip dir={-1} />
        <HeroTrio />
        <Strip dir={1} />
        <CalderaFrame />
        <Strip dir={-1} />
        {goodRows.map((r) => (
          <FoodRow key={r.word} row={r} />
        ))}
        <Strip dir={1} />
        <FamilyTrio />
        <Strip dir={-1} />
        <GiantRow dir={-1} heightClass="h-[34vw]" captionFirst />
        <GiantRow dir={1} heightClass="h-[32vw]" captionFirst={false} />
        <Strip dir={1} />
        <FlavorFrame />
        <Strip dir={-1} />
        {badRows.map((r) => (
          <FoodRow key={r.word} row={r} />
        ))}
        <Strip dir={1} />
        <BottomTrio landingRef={landingRef} />
        <Strip dir={-1} />
        <Footer />
        <Strip dir={1} />
      </main>
      <Loader />
      <Cursor />
      <LanguageSwitch />
    </LangContext.Provider>
  );
}
