/* index.css
@import "tailwindcss";
@import url("https://fonts.googleapis.com/css2?family=Rubik:ital,wght@0,300..900;1,300..900&family=Inter:wght@300..700&family=ZCOOL+KuaiLe&family=Noto+Sans+SC:wght@400;500;700&display=swap");
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Rubik", "ZCOOL KuaiLe", "Noto Sans SC", sans-serif;
  --color-pool: #6bbcff;
  --color-lemon: #fffb73;
  --color-clover: #19b846;
  --color-cherry: #ff1f3d;
  --color-navy: #01283f;
  --color-paper: #f7f0f0;
}
html, body { overflow-x: clip; }
html { background: #6bbcff; color: #000000; -webkit-font-smoothing: antialiased; }
body { background: #6bbcff; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .sample { line-height: 1.35; }
html[lang="zh-CN"] .zh-loose { line-height: 1.3; }

/* nav colour follows the block under it (data-tone set from JS) * /
.site-nav { --nav-fg: #fffb73; --nav-bg: #6bbcff; color: var(--nav-fg); transition: color .3s ease; }
.site-nav[data-tone="dark"] { --nav-fg: #01283f; --nav-bg: #ffffff; }
.nav-link { transition: transform .2s, opacity .2s, color .1s; }
.nav-link:hover { transform: scale(1.02); }
.lang-btn { height: 22px; padding: 0 8px; border: 1px solid currentColor; border-radius: 9999px; font-size: 11px; line-height: 20px; }
.lang-btn[aria-pressed="true"] { background: var(--nav-fg); color: var(--nav-bg); border-color: var(--nav-fg); }
/* tilted sticker button with a sheen that slides on hover * /
.sticker { display: inline-flex; height: 42px; align-items: center; padding: 0 10.8px; border-radius: 7.19px; background-color: #fffb73;
  background-image: linear-gradient(185deg, rgba(255,255,255,0) 0%, rgba(255,255,255,.55) 34%, rgba(255,255,255,0) 67%);
  background-size: 100% 300%; background-position: 0 0; background-repeat: no-repeat;
  color: #ff1f3d; font-family: Rubik, "ZCOOL KuaiLe", sans-serif; font-weight: 700; font-size: 21.6px; text-transform: uppercase; white-space: nowrap;
  transform: rotate(-4deg); box-shadow: 0 2.7px 2.7px rgba(0,0,0,.25);
  transition: transform .3s ease-in-out, box-shadow .3s ease-in-out, background-position .6s ease-in-out; }
.sticker:hover { background-position: 0 5rem; transform: rotate(-3.65deg) scale(1.06); box-shadow: 0 .25em .25em .05em rgba(0,0,0,.15); }
.sticker-xl { height: auto; padding: .18em .3em; font-size: clamp(34px, 5.6vw, 80px); border-radius: .14em; }
/* type tester controls * /
.tb { display: inline-flex; }
.tb-btn { display: inline-flex; height: 24px; min-width: 24px; align-items: center; justify-content: center; padding: 0 6px; border: 1px solid currentColor; border-radius: 4px; font-size: 13px; line-height: 1; }
.tb-btn.is-on { background: #ff1f3d; border-color: #ff1f3d; color: #ffffff; }
.sample { font-size: calc(var(--base) * var(--scale, 1)); outline: none; }
/* green sample rows: line boxes shorter than the glyphs, spacing comes from the margin * /
.row { font-family: Rubik, "ZCOOL KuaiLe", sans-serif; color: #19b846; white-space: nowrap; font-size: 7.8vw; line-height: .62; margin-bottom: 1.5em; }
@media (min-width: 768px) { .row { margin-bottom: .85em; } }
.row:last-child { margin-bottom: .3em; }
.y { color: #fffb73; }
/* glyph map cells * /
.cell { height: 56px; border-radius: 10.4px; background: rgba(25,184,70,.12); font-family: Rubik, sans-serif; font-size: 28px; color: #000000; }
.cell:hover { background: rgba(25,184,70,.3); }
.cell.is-on { background: rgba(25,184,70,.7); }
@media (min-width: 768px) { .cell { height: 78px; font-size: 40px; } }
.acc[aria-expanded="false"] .chev { transform: rotate(0deg); }
.acc[aria-expanded="true"] .chev { transform: rotate(180deg); }
/* loops * /
@keyframes marquee { to { transform: translateX(-50%); } }
.marquee { animation: marquee 40s linear infinite; }
@keyframes squish { 0%, 100% { transform: scaleX(1); } 50% { transform: scaleX(.72); } }
.spring-l, .spring-r { transform-box: view-box; animation: squish 1.5s ease-in-out infinite; }
.spring-l { transform-origin: 470px 160px; }
.spring-r { transform-origin: 830px 160px; animation-delay: .75s; }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
*/
import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { motion } from "motion/react";
import {
  ALargeSmall,
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowUp,
  AtSign,
  ChevronDown,
  Mail,
  Menu,
  Rss,
  X,
} from "lucide-react";

// ---------- i18n ----------
type Lang = "en" | "zh";
type T = (s: string) => string;
const ZH: Record<string, string> = {
  "Pogo — Tinplate Type": "Pogo — Tinplate Type 字体样张",
  "Open menu": "打开菜单",
  "Close menu": "关闭菜单",
  "Basket": "购物袋",
  "Tinplate Type home": "Tinplate Type 首页",
  "Language": "语言",
  "GET THE FONT!": "免费下载！",
  "Fonts": "字体",
  "Studio": "工作室",
  "Support": "帮助",
  "About": "关于",
  "Trial fonts": "试用字体",
  "Licences": "授权",
  "Contact": "联系",
  "FAQ": "常见问题",
  "Newsletter": "订阅通讯",
  "Weight": "字重",
  "Text size": "字号",
  "Align left": "左对齐",
  "Align center": "居中",
  "Align right": "右对齐",
  "AG": "大写",
  "Ag": "常规",
  "Captain Bubblegum": "泡泡糖船长",
  "DAYTON, OHIO. — “I bounce a little higher every morning. By next summer I will clear the garden fence.” So said Lou Pemberton, nine years old and the newest hope of the neighbourhood pogo league. He practises behind the bakery on Elm Street, where the pavement is smooth and the baker keeps score on a chalkboard.": "俄亥俄州代顿讯——“我每天早上都比前一天跳得高一点，明年夏天我就能跳过花园的篱笆。”说这话的是九岁的卢·彭伯顿，街坊弹簧杆联赛最新的希望之星。他每天在榆树街面包店后面练习，那里的路面最平整，面包师傅还会在小黑板上替他记分。",
  "BOING!!!": "嘭！！！",
  "Bounce": "先弹两下，",
  "Twice, Then Fly": "然后起飞",
  "4 Springs": "4 根弹簧",
  "Doors open 7": "晚上 7",
  "30 PM": "30 开门",
  "Jump Higher… In Just 7 Days! Send For Our 2 Free Spring Secrets Today — Only $1 For The Booklet, $5 For The Full Kit": "一周之内……跳得更高！今天就来信索取 2 个免费弹跳秘诀——小册子只要 $1，全套工具只要 $5",
  "Learn Amazing—Even Daring Pogo Tricks In Minutes — Bounce Like A Champion Without Leaving Your Yard": "几分钟学会惊人又大胆的弹簧杆花样——不出自家院子，也能像冠军一样蹦得老高",
  "Somersault": "翻跟头",
  "Skip": "蹦一蹦",
  "Leap": "跳一跳",
  "Double Dutch": "跳双绳",
  "Pogo in use": "Pogo 应用实例",
  "Spring Fête poster. Atelier Mirabel": "春季游园会海报。Atelier Mirabel",
  "Jelly Bar menu. Otto Varga": "果冻吧菜单。Otto Varga",
  "Bounce Club zine. Studio Pell": "弹跳俱乐部小志。Studio Pell",
  "Kite Week signage. Nanna Holm": "风筝周导视。Nanna Holm",
  "Type specimen • Glyph map • Type specimen • Glyph map •": "字体样张 • 字符总览 • 字体样张 • 字符总览 •",
  "Uppercase basics": "大写基础字母",
  "Lowercase basics": "小写基础字母",
  "Figures": "数字",
  "Uppercase extended": "大写扩展",
  "Lowercase extended": "小写扩展",
  "Fractions": "分数",
  "Punctuation": "标点",
  "Currency symbols": "货币符号",
  "Math symbols": "数学符号",
  "Name": "名称",
  "Unicode": "码位",
  "Design": "设计",
  "Engineering": "工程",
  "Graphic design": "平面设计",
  "Formats": "格式",
  "Release": "发布",
  "Last updated": "最近更新",
  "Statics (OTF, TTF, WOFF2), Variable (TTF)": "静态字体（OTF、TTF、WOFF2）、可变字体（TTF）",
  "March 2026": "2026 年 3 月",
  "Pogo is a rounded display sans with soft corners and springy, top-heavy proportions. Its name comes from the jumping stick, and the letters keep a little of that bounce: wide bowls, short descenders and terminals that look squeezed between two fingers. Seven weights from Light to Black, each with a true italic, cover everything from tiny labels to shouty posters.": "Pogo 是一款圆头展示无衬线体，转角柔软，重心偏上，像随时要弹起来。名字来自弹簧杆，字形也留着一点弹性：字怀宽，下伸部短，收笔像被两根手指捏过。从细体到超粗体共七个字重，每个都配真正的斜体，小到标签、大到吼叫式海报都能用。",
  "Pogo began in 2019 as a lettering set for a children’s theatre and was redrawn from scratch for this release. The new version adds extended Latin, fractions, a full set of currency signs and a variable font, so one file can travel from a menu board to a festival poster.": "Pogo 最早是 2019 年给一家儿童剧场画的标题字，这次发布前从头重画。新版补上了扩展拉丁字母、分数、整套货币符号和可变字体，一个文件就能从菜单板一路用到音乐节海报。",
  "Language support": "语言支持",
  "214 Latin languages": "214 种拉丁字母语言",
  "Or try it first in the testers above.": "也可以先在上面的试打区试一试。",
  "Pogo is released under the SIL Open Font License, Version 1.1.": "Pogo 以 SIL Open Font License 1.1 版发布。",
  "Use it freely in print, on screen and in apps — personal or commercial.": "印刷、屏幕、应用都能免费用，个人或商业项目都可以。",
  "Download the sources and the full specimen PDF.": "下载源文件和完整样张 PDF。",
  "Tinplate Type is an independent type foundry run by Ines Calloway and Juno Abara in Ghent, Belgium.": "Tinplate Type 是一家独立字体厂牌，由 Ines Calloway 和 Juno Abara 在比利时根特经营。",
  "Back to top": "回到顶部",
  "© 2026 Tinplate Type. All rights reserved.": "© 2026 Tinplate Type。保留所有权利。",
  "Instagram": "Instagram",
  "Email": "邮件",
  "RSS feed": "RSS 订阅",
  "Light": "细体",
  "Light Italic": "细斜体",
  "Pogo Light": "Pogo 细体",
  "Pogo Light Italic": "Pogo 细斜体",
  "Regular": "常规体",
  "Italic": "斜体",
  "Pogo Regular": "Pogo 常规体",
  "Pogo Italic": "Pogo 斜体",
  "Medium": "中粗体",
  "Medium Italic": "中粗斜体",
  "Pogo Medium": "Pogo 中粗体",
  "Pogo Medium Italic": "Pogo 中粗斜体",
  "Semibold": "半粗体",
  "Semibold Italic": "半粗斜体",
  "Pogo Semibold": "Pogo 半粗体",
  "Pogo Semibold Italic": "Pogo 半粗斜体",
  "Bold": "粗体",
  "Bold Italic": "粗斜体",
  "Pogo Bold": "Pogo 粗体",
  "Pogo Bold Italic": "Pogo 粗斜体",
  "Extrabold": "特粗体",
  "Extrabold Italic": "特粗斜体",
  "Pogo Extrabold": "Pogo 特粗体",
  "Pogo Extrabold Italic": "Pogo 特粗斜体",
  "Black": "超粗体",
  "Black Italic": "超粗斜体",
  "Pogo Black": "Pogo 超粗体",
  "Pogo Black Italic": "Pogo 超粗斜体",
  "Lighthouse Keeper": "灯塔看守人",
  "Raspberry ripple": "覆盆子冰淇淋",
  "Seventh Heaven": "快乐似神仙",
  "Marmalade Sky": "橘子酱天空",
  "Paper Lanterns": "纸灯笼",
  "Cartwheel season": "侧手翻的季节",
  "Saturday Matinee": "周六早场电影",
  "Wobbly jelly physics": "晃悠悠的果冻",
  "Bicycle Kick Club": "倒挂金钩俱乐部",
  "Funfair at midnight": "午夜游乐场",
  "Rocket Pop Parade": "火箭冰棍游行",
  "Hot-air balloon": "热气球",
  "Spinning Top Derby": "陀螺大赛",
  "Bouncy castle rules": "充气城堡守则"
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
function useT(): T {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
}

// ---------- data ----------
const WEIGHTS: [string, number][] = [["Light", 300], ["Regular", 400], ["Medium", 500], ["Semibold", 600], ["Bold", 700], ["Extrabold", 800], ["Black", 900]];
const ITALIC_NAME: Record<string, string> = {"Light": "Light Italic", "Regular": "Italic", "Medium": "Medium Italic", "Semibold": "Semibold Italic", "Bold": "Bold Italic", "Extrabold": "Extrabold Italic", "Black": "Black Italic"};
const OPTIONS: [string, string][] = [["300", "Light"], ["300i", "Light Italic"], ["400", "Regular"], ["400i", "Italic"], ["500", "Medium"], ["500i", "Medium Italic"], ["600", "Semibold"], ["600i", "Semibold Italic"], ["700", "Bold"], ["700i", "Bold Italic"], ["800", "Extrabold"], ["800i", "Extrabold Italic"], ["900", "Black"], ["900i", "Black Italic"]];
const ROWS: [string, number, boolean][] = [["Lighthouse Keeper", 300, false], ["Raspberry ripple", 300, true], ["Seventh Heaven", 400, false], ["Marmalade Sky", 400, true], ["Paper Lanterns", 500, false], ["Cartwheel season", 500, true], ["Saturday Matinee", 600, false], ["Wobbly jelly physics", 600, true], ["Bicycle Kick Club", 700, false], ["Funfair at midnight", 700, true], ["Rocket Pop Parade", 800, false], ["Hot-air balloon", 800, true], ["Spinning Top Derby", 900, false], ["Bouncy castle rules", 900, true]];
const GLYPHS_OPEN: [string, string][] = [["Uppercase basics", "ABCDEFGHIJKLMNOPQRSTUVWXYZ"], ["Lowercase basics", "abcdefghijklmnopqrstuvwxyz"], ["Figures", "0123456789"]];
const GLYPHS_CLOSED: [string, string, number][] = [["Uppercase extended", "ÀÁÂÄÅÇÉÈÑÖØÜ", 214], ["Lowercase extended", "àáâäåçéèñöøü", 236], ["Fractions", "½¼¾⅓⅔⅛", 9], ["Punctuation", "!?&@#()“”¿¡", 41], ["Currency symbols", "$€£¥¢₩", 18], ["Math symbols", "+−×÷=≠≈%", 21]];
const POSTER_CAPTIONS = ["Spring Fête poster. Atelier Mirabel", "Jelly Bar menu. Otto Varga", "Bounce Club zine. Studio Pell", "Kite Week signage. Nanna Holm"];
const STORY = "DAYTON, OHIO. — “I bounce a little higher every morning. By next summer I will clear the garden fence.” So said Lou Pemberton, nine years old and the newest hope of the neighbourhood pogo league. He practises behind the bakery on Elm Street, where the pavement is smooth and the baker keeps score on a chalkboard.";
const AD1 = "Jump Higher… In Just 7 Days! Send For Our 2 Free Spring Secrets Today — Only $1 For The Booklet, $5 For The Full Kit";
const AD2 = "Learn Amazing—Even Daring Pogo Tricks In Minutes — Bounce Like A Champion Without Leaving Your Yard";
const ABOUT1 = "Pogo is a rounded display sans with soft corners and springy, top-heavy proportions. Its name comes from the jumping stick, and the letters keep a little of that bounce: wide bowls, short descenders and terminals that look squeezed between two fingers. Seven weights from Light to Black, each with a true italic, cover everything from tiny labels to shouty posters.";
const ABOUT2 = "Pogo began in 2019 as a lettering set for a children’s theatre and was redrawn from scratch for this release. The new version adds extended Latin, fractions, a full set of currency signs and a variable font, so one file can travel from a menu board to a festival poster.";
const INFO: [string, string][] = [
  ["Design", "Ines Calloway"],
  ["Release", "March 2026"],
  ["Engineering", "Tomas Rehn"],
  ["Last updated", "—"],
  ["Graphic design", "Ines Calloway, Juno Abara"],
  ["", ""],
  ["Formats", "Statics (OTF, TTF, WOFF2), Variable (TTF)"],
];
const FOOTER_COLS: [string, string[]][] = [
  ["Fonts", ["Pogo", "Marzipan", "Ribbon"]],
  ["Studio", ["About", "Trial fonts", "Licences"]],
  ["Support", ["FAQ", "Contact", "Newsletter"]],
];

// flat geometric illustrations (inline SVG markup, palette colours only)
const ART = {
  "toy": "<svg viewBox=\"0 0 600 800\" fill=\"none\" aria-hidden=\"true\" class=\"h-auto w-full\"><rect x=\"284\" y=\"430\" width=\"32\" height=\"300\" rx=\"16\" fill=\"#01283f\"/><polyline points=\"300,600 338,622 262,643 338,665 262,687 338,708 300,730\" stroke=\"#ffffff\" stroke-width=\"12\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"232\" y=\"420\" width=\"50\" height=\"150\" rx=\"25\" fill=\"#19b846\"/><rect x=\"318\" y=\"420\" width=\"50\" height=\"150\" rx=\"25\" fill=\"#19b846\"/><rect x=\"200\" y=\"560\" width=\"200\" height=\"26\" rx=\"13\" fill=\"#01283f\"/><rect x=\"130\" y=\"270\" width=\"90\" height=\"40\" rx=\"20\" fill=\"#ff1f3d\" transform=\"rotate(-30 175 290)\"/><rect x=\"380\" y=\"270\" width=\"90\" height=\"40\" rx=\"20\" fill=\"#ff1f3d\" transform=\"rotate(30 425 290)\"/><circle cx=\"128\" cy=\"250\" r=\"30\" fill=\"#ffffff\"/><circle cx=\"472\" cy=\"250\" r=\"30\" fill=\"#ffffff\"/><rect x=\"200\" y=\"250\" width=\"200\" height=\"210\" rx=\"70\" fill=\"#ff1f3d\"/><circle cx=\"300\" cy=\"360\" r=\"26\" fill=\"#ffffff\"/><rect x=\"400\" y=\"335\" width=\"56\" height=\"16\" fill=\"#01283f\"/><circle cx=\"476\" cy=\"318\" r=\"24\" stroke=\"#01283f\" stroke-width=\"14\"/><circle cx=\"476\" cy=\"368\" r=\"24\" stroke=\"#01283f\" stroke-width=\"14\"/><circle cx=\"300\" cy=\"170\" r=\"90\" fill=\"#ffffff\"/><circle cx=\"268\" cy=\"165\" r=\"11\" fill=\"#01283f\"/><circle cx=\"332\" cy=\"165\" r=\"11\" fill=\"#01283f\"/><path d=\"M270 205q30 24 60 0\" stroke=\"#01283f\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"240\" cy=\"198\" r=\"13\" fill=\"#ff1f3d\" fill-opacity=\".55\"/><circle cx=\"360\" cy=\"198\" r=\"13\" fill=\"#ff1f3d\" fill-opacity=\".55\"/><polygon points=\"300,40 248,108 352,108\" fill=\"#19b846\"/><circle cx=\"300\" cy=\"38\" r=\"14\" fill=\"#ff1f3d\"/></svg>",
  "mobile": "<svg viewBox=\"0 0 1200 320\" fill=\"none\" aria-hidden=\"true\" class=\"mx-auto h-auto w-full max-w-[1200px]\"><path d=\"M120 70Q600 10 1080 70\" stroke=\"#01283f\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"200\" y1=\"52\" x2=\"200\" y2=\"160\" stroke=\"#01283f\" stroke-width=\"3\"/><polygon points=\"200.0,148.0 216.5,187.3 259.0,190.8 226.6,218.7 236.4,260.2 200.0,238.0 163.6,260.2 173.4,218.7 141.0,190.8 183.5,187.3\" fill=\"#ff1f3d\" stroke=\"#01283f\" stroke-width=\"4\" stroke-linejoin=\"round\"/><line x1=\"360\" y1=\"25\" x2=\"360\" y2=\"90\" stroke=\"#01283f\" stroke-width=\"3\"/><circle cx=\"360\" cy=\"140\" r=\"50\" fill=\"#fffb73\" stroke=\"#01283f\" stroke-width=\"4\"/><line x1=\"520\" y1=\"12\" x2=\"520\" y2=\"200\" stroke=\"#01283f\" stroke-width=\"3\"/><polygon points=\"520,200 580,300 460,300\" fill=\"#6bbcff\" stroke=\"#01283f\" stroke-width=\"4\" stroke-linejoin=\"round\"/><line x1=\"690\" y1=\"12\" x2=\"690\" y2=\"110\" stroke=\"#01283f\" stroke-width=\"3\"/><polygon points=\"690.0,98.0 706.5,137.3 749.0,140.8 716.6,168.7 726.4,210.2 690.0,188.0 653.6,210.2 663.4,168.7 631.0,140.8 673.5,137.3\" fill=\"#fffb73\" stroke=\"#01283f\" stroke-width=\"4\" stroke-linejoin=\"round\"/><line x1=\"860\" y1=\"28\" x2=\"860\" y2=\"180\" stroke=\"#01283f\" stroke-width=\"3\"/><circle cx=\"860\" cy=\"230\" r=\"50\" fill=\"#19b846\" stroke=\"#01283f\" stroke-width=\"4\"/><line x1=\"1010\" y1=\"54\" x2=\"1010\" y2=\"100\" stroke=\"#01283f\" stroke-width=\"3\"/><rect x=\"970\" y=\"110\" width=\"80\" height=\"80\" fill=\"#ff1f3d\" stroke=\"#01283f\" stroke-width=\"4\" transform=\"rotate(45 1010 150)\"/></svg>",
  "boing": "<svg viewBox=\"0 0 1300 320\" fill=\"none\" aria-hidden=\"true\" class=\"mx-auto h-auto w-full max-w-[1300px]\"><g class=\"spring-l\"><polyline points=\"150,160 190,230 230,90 270,230 310,90 350,230 390,90 430,230 470,160\" stroke=\"#6bbcff\" stroke-width=\"26\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"130\" cy=\"160\" r=\"34\" fill=\"#6bbcff\"/></g><g class=\"spring-r\"><polyline points=\"830,160 870,230 910,90 950,230 990,90 1030,230 1070,90 1110,230 1150,160\" stroke=\"#6bbcff\" stroke-width=\"26\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"1170\" cy=\"160\" r=\"34\" fill=\"#6bbcff\"/></g><path d=\"M20 120h60M10 160h70M20 200h60M1220 120h60M1220 160h70M1220 200h60\" stroke=\"#19b846\" stroke-width=\"12\" stroke-linecap=\"round\"/><polygon points=\"650.0,5.0 671.2,80.8 727.5,25.8 708.0,102.0 784.2,82.5 729.2,138.8 805.0,160.0 729.2,181.2 784.2,237.5 708.0,218.0 727.5,294.2 671.2,239.2 650.0,315.0 628.8,239.2 572.5,294.2 592.0,218.0 515.8,237.5 570.8,181.2 495.0,160.0 570.8,138.8 515.8,82.5 592.0,102.0 572.5,25.8 628.8,80.8\" fill=\"#ff1f3d\"/><circle cx=\"650\" cy=\"160\" r=\"52\" fill=\"#ffffff\"/></svg>",
  "jack": "<svg viewBox=\"0 0 400 560\" fill=\"none\" aria-hidden=\"true\" class=\"h-auto w-full\"><polyline points=\"200,220 246,241 154,263 246,284 154,306 246,327 154,349 200,370\" stroke=\"#ff1f3d\" stroke-width=\"14\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"80\" y=\"360\" width=\"240\" height=\"170\" rx=\"18\" fill=\"#01283f\"/><polygon points=\"200.0,391.0 214.1,425.6 251.4,428.3 222.8,452.4 231.7,488.7 200.0,469.0 168.3,488.7 177.2,452.4 148.6,428.3 185.9,425.6\" fill=\"#fffb73\"/><rect x=\"60\" y=\"330\" width=\"150\" height=\"26\" rx=\"13\" fill=\"#19b846\" transform=\"rotate(-24 60 350)\"/><circle cx=\"200\" cy=\"140\" r=\"72\" fill=\"#ff1f3d\"/><circle cx=\"176\" cy=\"132\" r=\"10\" fill=\"#ffffff\"/><circle cx=\"224\" cy=\"132\" r=\"10\" fill=\"#ffffff\"/><path d=\"M178 170q22 16 44 0\" stroke=\"#ffffff\" stroke-width=\"8\" stroke-linecap=\"round\"/><polygon points=\"200,18 160,80 240,80\" fill=\"#19b846\"/><circle cx=\"200\" cy=\"16\" r=\"12\" fill=\"#fffb73\" stroke=\"#01283f\" stroke-width=\"4\"/></svg>",
  "pogo": "<svg viewBox=\"0 0 400 400\" fill=\"none\" aria-hidden=\"true\" class=\"h-auto w-3/4\"><path d=\"M70 330q-30-140 40-250M330 330q30-140-40-250\" stroke=\"#6bbcff\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-dasharray=\"4 18\"/><rect x=\"190\" y=\"60\" width=\"20\" height=\"280\" rx=\"10\" fill=\"#01283f\"/><rect x=\"120\" y=\"58\" width=\"160\" height=\"28\" rx=\"14\" fill=\"#ff1f3d\"/><rect x=\"110\" y=\"56\" width=\"34\" height=\"32\" rx=\"12\" fill=\"#fffb73\" stroke=\"#01283f\" stroke-width=\"4\"/><rect x=\"256\" y=\"56\" width=\"34\" height=\"32\" rx=\"12\" fill=\"#fffb73\" stroke=\"#01283f\" stroke-width=\"4\"/><rect x=\"130\" y=\"244\" width=\"140\" height=\"24\" rx=\"12\" fill=\"#19b846\"/><polyline points=\"200,272 226,283 174,293 226,304 174,315 226,325 200,336\" stroke=\"#ff1f3d\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"200\" cy=\"352\" r=\"16\" fill=\"#01283f\"/></svg>",
  "top": "<svg viewBox=\"0 0 400 400\" fill=\"none\" aria-hidden=\"true\" class=\"h-auto w-3/4\"><ellipse cx=\"200\" cy=\"350\" rx=\"130\" ry=\"16\" stroke=\"#6bbcff\" stroke-width=\"7\" stroke-dasharray=\"10 14\"/><rect x=\"189\" y=\"96\" width=\"22\" height=\"90\" rx=\"11\" fill=\"#01283f\"/><polygon points=\"90,190 310,190 200,340\" fill=\"#fffb73\" stroke=\"#01283f\" stroke-width=\"5\" stroke-linejoin=\"round\"/><polygon points=\"126,240 274,240 254,268 146,268\" fill=\"#ff1f3d\"/><polygon points=\"165,300 235,300 218,324 182,324\" fill=\"#19b846\"/><ellipse cx=\"200\" cy=\"190\" rx=\"112\" ry=\"30\" fill=\"#ff1f3d\" stroke=\"#01283f\" stroke-width=\"5\"/><path d=\"M40 150q-22 40 0 80M360 150q22 40 0 80\" stroke=\"#19b846\" stroke-width=\"9\" stroke-linecap=\"round\"/></svg>",
  "cta": "<svg viewBox=\"0 0 360 360\" fill=\"none\" aria-hidden=\"true\" class=\"h-auto w-full\"><circle cx=\"180\" cy=\"190\" r=\"128\" fill=\"#ff1f3d\"/><polygon points=\"286.0,18.0 301.3,53.0 339.3,56.7 310.7,82.0 318.9,119.3 286.0,100.0 253.1,119.3 261.3,82.0 232.7,56.7 270.7,53.0\" fill=\"#19b846\"/><circle cx=\"140\" cy=\"170\" r=\"12\" fill=\"#ffffff\"/><circle cx=\"220\" cy=\"170\" r=\"12\" fill=\"#ffffff\"/><path d=\"M140 225q40 30 80 0\" stroke=\"#ffffff\" stroke-width=\"11\" stroke-linecap=\"round\"/><rect x=\"40\" y=\"250\" width=\"60\" height=\"16\" rx=\"8\" fill=\"#01283f\" transform=\"rotate(-20 70 258)\"/></svg>",
  "posters": [
    "<svg viewBox=\"0 0 270 240\" class=\"h-[240px] w-[270px] shrink-0\" aria-hidden=\"true\"><rect width=\"270\" height=\"240\" rx=\"16\" fill=\"#01283f\"/><circle cx=\"30\" cy=\"30\" r=\"14\" fill=\"#6bbcff\"/><circle cx=\"72\" cy=\"30\" r=\"14\" fill=\"#6bbcff\"/><circle cx=\"114\" cy=\"30\" r=\"14\" fill=\"#6bbcff\"/><circle cx=\"156\" cy=\"30\" r=\"14\" fill=\"#6bbcff\"/><circle cx=\"198\" cy=\"30\" r=\"14\" fill=\"#6bbcff\"/><circle cx=\"240\" cy=\"30\" r=\"14\" fill=\"#6bbcff\"/><circle cx=\"30\" cy=\"72\" r=\"14\" fill=\"#6bbcff\"/><circle cx=\"72\" cy=\"72\" r=\"14\" fill=\"#6bbcff\"/><circle cx=\"114\" cy=\"72\" r=\"14\" fill=\"#6bbcff\"/><circle cx=\"156\" cy=\"72\" r=\"14\" fill=\"#6bbcff\"/><circle cx=\"198\" cy=\"72\" r=\"14\" fill=\"#6bbcff\"/><circle cx=\"240\" cy=\"72\" r=\"14\" fill=\"#6bbcff\"/><circle cx=\"30\" cy=\"114\" r=\"14\" fill=\"#6bbcff\"/><circle cx=\"72\" cy=\"114\" r=\"14\" fill=\"#6bbcff\"/><circle cx=\"114\" cy=\"114\" r=\"14\" fill=\"#6bbcff\"/><circle cx=\"156\" cy=\"114\" r=\"14\" fill=\"#6bbcff\"/><circle cx=\"198\" cy=\"114\" r=\"14\" fill=\"#6bbcff\"/><circle cx=\"240\" cy=\"114\" r=\"14\" fill=\"#6bbcff\"/><circle cx=\"30\" cy=\"156\" r=\"14\" fill=\"#6bbcff\"/><circle cx=\"72\" cy=\"156\" r=\"14\" fill=\"#6bbcff\"/><circle cx=\"114\" cy=\"156\" r=\"14\" fill=\"#6bbcff\"/><circle cx=\"156\" cy=\"156\" r=\"14\" fill=\"#6bbcff\"/><circle cx=\"198\" cy=\"156\" r=\"14\" fill=\"#6bbcff\"/><circle cx=\"240\" cy=\"156\" r=\"14\" fill=\"#6bbcff\"/><circle cx=\"30\" cy=\"198\" r=\"14\" fill=\"#6bbcff\"/><circle cx=\"72\" cy=\"198\" r=\"14\" fill=\"#6bbcff\"/><circle cx=\"114\" cy=\"198\" r=\"14\" fill=\"#6bbcff\"/><circle cx=\"156\" cy=\"198\" r=\"14\" fill=\"#6bbcff\"/><circle cx=\"198\" cy=\"198\" r=\"14\" fill=\"#6bbcff\"/><circle cx=\"240\" cy=\"198\" r=\"14\" fill=\"#6bbcff\"/><text x=\"60\" y=\"214\" font-family=\"Rubik, sans-serif\" font-weight=\"900\" font-size=\"230\" fill=\"#fffb73\">P</text></svg>",
    "<svg viewBox=\"0 0 400 240\" class=\"h-[240px] w-[400px] shrink-0\" aria-hidden=\"true\"><rect width=\"400\" height=\"240\" rx=\"16\" fill=\"#fffb73\"/><circle cx=\"120\" cy=\"120\" r=\"88\" fill=\"#ff1f3d\"/><circle cx=\"210\" cy=\"120\" r=\"88\" fill=\"#6bbcff\" fill-opacity=\".9\"/><circle cx=\"300\" cy=\"120\" r=\"88\" fill=\"#19b846\" fill-opacity=\".85\"/><polygon points=\"210.0,80.0 220.6,105.4 248.0,107.6 227.1,125.6 233.5,152.4 210.0,138.0 186.5,152.4 192.9,125.6 172.0,107.6 199.4,105.4\" fill=\"#ffffff\"/></svg>",
    "<svg viewBox=\"0 0 280 240\" class=\"h-[240px] w-[280px] shrink-0\" aria-hidden=\"true\"><rect width=\"280\" height=\"240\" rx=\"16\" fill=\"#19b846\"/><circle cx=\"208\" cy=\"66\" r=\"38\" fill=\"#ff1f3d\"/><polyline points=\"20,160 50,194 80,126 110,194 140,126 170,194 200,126 230,194 260,160\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"16\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>",
    "<svg viewBox=\"0 0 390 240\" class=\"h-[240px] w-[390px] shrink-0\" aria-hidden=\"true\"><rect width=\"390\" height=\"240\" rx=\"16\" fill=\"#ff1f3d\"/><rect y=\"150\" width=\"390\" height=\"34\" fill=\"#fffb73\"/><polygon points=\"20,140 90,20 160,140\" fill=\"#6bbcff\"/><polygon points=\"120,140 190,40 260,140\" fill=\"#01283f\"/><text x=\"250\" y=\"170\" font-family=\"Rubik, sans-serif\" font-style=\"italic\" font-weight=\"800\" font-size=\"200\" fill=\"#ffffff\">g</text></svg>"
  ]
};
const Art = ({ svg, className }: { svg: string; className?: string }) => (
  <div className={className} dangerouslySetInnerHTML={{ __html: svg }} />
);

const Logo = () => (
  <svg viewBox="0 0 32 32" className="size-7" aria-hidden="true">
    <circle cx="9" cy="10" r="6" fill="none" stroke="currentColor" strokeWidth="3.5" />
    <circle cx="23" cy="10" r="6" fill="none" stroke="currentColor" strokeWidth="3.5" />
    <rect x="14" y="10" width="4" height="18" rx="2" fill="currentColor" />
    <rect x="10" y="22" width="12" height="4" rx="2" fill="currentColor" />
  </svg>
);

// ---------- nav ----------
function Nav({ onMenu, menuOpen }: { onMenu: () => void; menuOpen: boolean }) {
  const t = useT();
  const { lang, setLang } = useContext(LangContext);
  const [tone, setTone] = useState("light");
  useEffect(() => {
    const blocks = Array.from(document.querySelectorAll<HTMLElement>("main [data-tone], footer[data-tone]"));
    const update = () => {
      const b = blocks.find((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= 36 && r.bottom > 36;
      });
      setTone(b?.dataset.tone ?? "light");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header data-tone={tone} className="site-nav fixed inset-x-0 top-0 z-50 flex h-[72px] items-center justify-between px-4 md:px-6">
      <div className="flex items-center gap-4">
        <button type="button" onClick={onMenu} aria-label={t("Open menu")} aria-expanded={menuOpen} className="grid size-[30px] place-items-center rounded-[4px] border border-current text-base font-normal">
          <Menu size={18} />
        </button>
        <h1 className="hidden text-base font-[350] tracking-[0.02em] md:block">
          <a href="#top" className="nav-link inline-block">Pogo</a>
        </h1>
      </div>
      <a href="#top" aria-label={t("Tinplate Type home")} className="nav-link absolute left-1/2 flex -translate-x-1/2 items-center gap-2">
        <Logo />
        <span className="hidden font-display text-[22px] font-extrabold lowercase italic tracking-[-0.02em] sm:inline">tinplate type</span>
      </a>
      <div className="flex items-center gap-2">
        <div role="group" aria-label={t("Language")} className="flex gap-1">
          {(["en", "zh"] as Lang[]).map((l) => (
            <button key={l} type="button" data-lang={l} aria-pressed={lang === l} onClick={() => setLang(l)} className="lang-btn">
              {l === "en" ? "EN" : "中文"}
            </button>
          ))}
        </div>
        <a href="#get" aria-label={t("Basket")} className="grid size-[30px] place-items-center rounded-full border border-current text-[13px]">0</a>
      </div>
    </header>
  );
}

function MenuDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const t = useT();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[60]">
      <div onClick={onClose} className="absolute inset-0 bg-navy/30 backdrop-blur-[2px]" />
      <nav className="absolute left-0 top-0 h-full w-[min(360px,85vw)] bg-lemon p-6 text-navy">
        <button type="button" onClick={onClose} aria-label={t("Close menu")} className="grid size-[30px] place-items-center rounded-[4px] border border-current">
          <X size={18} />
        </button>
        <div className="mt-10 text-[13px] opacity-70">{t("Fonts")}</div>
        <ul className="mt-2 space-y-1">
          {["Pogo", "Marzipan", "Ribbon"].map((x) => (
            <li key={x}><a href="#" className="font-display text-[32px] font-semibold leading-tight hover:underline">{x}</a></li>
          ))}
        </ul>
        <ul className="mt-10 space-y-2">
          {["About", "Trial fonts", "Licences", "Contact"].map((x) => (
            <li key={x}><a href="#" className="text-[15px] hover:underline">{t(x)}</a></li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

// ---------- type tester ----------
type Align = "left" | "center" | "right";
function useTester(weight: string, align: Align) {
  const [w, setW] = useState(weight);
  const [upper, setUpper] = useState(false);
  const [scale, setScale] = useState(100);
  const [al, setAl] = useState<Align>(align);
  const style = {
    "--scale": scale / 100,
    fontWeight: parseInt(w, 10),
    fontStyle: w.endsWith("i") ? "italic" : "normal",
    textTransform: upper ? "uppercase" : "none",
    textAlign: al,
  } as CSSProperties;
  return { w, setW, upper, setUpper, scale, setScale, al, setAl, style };
}
type Tester = ReturnType<typeof useTester>;

function Toolbar({ tester, justify }: { tester: Tester; justify: string }) {
  const t = useT();
  const aligns: [Align, ReactNode, string][] = [
    ["left", <AlignLeft size={14} />, "Align left"],
    ["center", <AlignCenter size={14} />, "Align center"],
    ["right", <AlignRight size={14} />, "Align right"],
  ];
  return (
    <div className={`tb flex-wrap items-center gap-x-5 gap-y-3 text-cherry ${justify}`}>
      <select value={tester.w} onChange={(e) => tester.setW(e.target.value)} aria-label={t("Weight")} className="h-6 w-48 rounded-[4px] bg-cherry px-1.5 text-[13px] text-white outline-none">
        {OPTIONS.map(([v, l]) => (
          <option key={v} value={v}>{t(l)}</option>
        ))}
      </select>
      <span className="tb inline-flex gap-1">
        <button type="button" onClick={() => tester.setUpper(true)} className={`tb-btn${tester.upper ? " is-on" : ""}`}>{t("AG")}</button>
        <button type="button" onClick={() => tester.setUpper(false)} className={`tb-btn${tester.upper ? "" : " is-on"}`}>{t("Ag")}</button>
      </span>
      <label className="tb inline-flex items-center gap-1.5">
        <ALargeSmall size={14} />
        <input type="range" min={50} max={150} value={tester.scale} onChange={(e) => tester.setScale(Number(e.target.value))} aria-label={t("Text size")} className="w-32 accent-[#ff1f3d]" />
      </label>
      <span className="tb inline-flex gap-1">
        {aligns.map(([a, icon, label]) => (
          <button key={a} type="button" onClick={() => tester.setAl(a)} aria-label={t(label)} className={`tb-btn${tester.al === a ? " is-on" : ""}`}>{icon}</button>
        ))}
      </span>
    </div>
  );
}

function Sample({ tester, className, children }: { tester: Tester; className: string; children: string }) {
  return (
    <div contentEditable suppressContentEditableWarning spellCheck={false} className={`sample ${className}`} style={tester.style}>
      {children}
    </div>
  );
}

// ---------- blocks ----------
function HeroGroup() {
  return (
    <div data-tone="light" className="relative overflow-hidden bg-pool pb-[74px]">
      <div className="absolute inset-0" aria-hidden="true">
        <Art svg={ART.toy} className="absolute left-1/2 top-[150px] w-[78vw] -translate-x-1/2 md:top-[110px] md:w-[46vw] md:max-w-[640px]" />
      </div>
      <div className="relative mt-8 flex min-h-[calc(100svh-64px)] items-center justify-center overflow-hidden">
        <h2 className="font-display text-[15vw] font-bold uppercase leading-none text-lemon md:text-[14.17vw] min-[1440px]:text-[204px]">Pogo</h2>
      </div>
      <WeightList />
    </div>
  );
}

function WeightList() {
  const t = useT();
  return (
    <div className="relative mx-auto grid w-[calc(100%-2rem)] max-w-[1728px] grid-cols-12 gap-x-4 pt-12 font-display text-[22px] leading-[1.25] text-lemon md:gap-x-8 md:text-[44px]">
      <ul className="col-span-12 md:col-span-6">
        {WEIGHTS.map(([n, w]) => <li key={n} style={{ fontWeight: w }}>{t(`Pogo ${n}`)}</li>)}
      </ul>
      <ul className="col-span-12 mt-6 md:col-span-6 md:mt-0 md:text-right">
        {WEIGHTS.map(([n, w]) => <li key={n} style={{ fontWeight: w, fontStyle: "italic" }}>{t(`Pogo ${ITALIC_NAME[n]}`)}</li>)}
      </ul>
    </div>
  );
}

function BigFigure() {
  return (
    <section data-tone="dark" className="bg-white px-4 py-4">
      <div className="text-center font-display text-[38vw] font-black leading-[0.82] tracking-[-0.02em] text-navy min-[1728px]:text-[656px]">1957</div>
    </section>
  );
}

function BubblegumTester() {
  const t = useT();
  const tester = useTester("800", "center");
  return (
    <section data-tone="dark" className="flex min-h-[523px] flex-col justify-between bg-lemon px-4 pb-6 pt-16 md:min-h-[720px] md:px-6 md:pt-[120px]">
      <Sample tester={tester} className="zh-loose mx-auto w-full font-display leading-[1.05] text-clover [--base:12.5vw] md:[--base:10.4vw]">{t("Captain Bubblegum")}</Sample>
      <div className="mt-10 text-center"><Toolbar tester={tester} justify="justify-center" /></div>
    </section>
  );
}

function NewspaperTester() {
  const t = useT();
  const tester = useTester("400", "left");
  return (
    <section data-tone="dark" className="flex flex-col bg-white px-4 pb-6 pt-8 md:min-h-[1178px] md:px-6">
      <Art svg={ART.mobile} />
      <Sample tester={tester} className="mt-6 max-h-[9.6em] overflow-hidden font-display leading-[1.2] text-cherry [--base:26px] md:[--base:4.45vw]">{t(STORY)}</Sample>
      <div className="mt-auto pt-8 text-center"><Toolbar tester={tester} justify="justify-center" /></div>
    </section>
  );
}

function Boing() {
  const t = useT();
  return (
    <section data-tone="dark" className="overflow-hidden bg-lemon px-4 pb-12 pt-10 md:min-h-[720px]">
      <div className="whitespace-nowrap text-center font-display text-[18.5vw] font-black leading-[0.9] text-cherry">{t("BOING!!!")}</div>
      <Art svg={ART.boing} className="mt-10" />
    </section>
  );
}

function SampleList() {
  const t = useT();
  return (
    <div data-tone="dark" className="relative bg-white pt-8">
      <div className="pointer-events-none absolute inset-0 z-10" aria-hidden="true">
        <Art svg={ART.jack} className="sticky top-[16vh] ml-auto mr-2 w-[24vw] max-w-[420px] md:mr-[14vw] md:w-[24vw]" />
      </div>
      <div className="relative overflow-hidden px-4 pb-8 md:px-6">
        {ROWS.map(([text, w, it]) => (
          <div key={text} className="row" style={{ fontWeight: w, fontStyle: it ? "italic" : "normal" }}>{t(text)}</div>
        ))}
      </div>
    </div>
  );
}

function NumberThree() {
  const t = useT();
  const Y = ({ c }: { c: string }) => <span className="y">{c}</span>;
  return (
    <section data-tone="dark" className="flex flex-col justify-center bg-pool px-4 py-10 font-display text-[8vw] leading-[1.12] text-navy md:min-h-[676px] md:px-6 md:text-[7.9vw]" style={{ fontWeight: 500 }}>
      <div><Y c="[" />№3<Y c="]" /> <Y c="“" /><i>{t("Bounce")}</i></div>
      <div>{t("Twice, Then Fly")}<Y c="”" /></div>
      <div>12<Y c="×" />{t("4 Springs")} <Y c="→" /> $6</div>
      <div><Y c="*" />{t("Doors open 7")}<Y c=":" />{t("30 PM")}</div>
    </section>
  );
}

function AdTesterOne() {
  const t = useT();
  const tester = useTester("600i", "left");
  return (
    <section data-tone="dark" className="grid grid-cols-1 gap-4 bg-white p-4 md:min-h-[680px] md:grid-cols-12 md:gap-8">
      <div className="flex flex-col md:col-span-7">
        <Toolbar tester={tester} justify="justify-start" />
        <Sample tester={tester} className="mt-6 max-h-[6.9em] overflow-hidden font-display leading-[1.15] text-cherry [--base:30px] md:[--base:4.2vw]">{t(AD1)}</Sample>
      </div>
      <Art svg={ART.pogo} className="flex aspect-square items-center justify-center rounded-[21.6px] bg-paper md:col-span-5" />
    </section>
  );
}

function AdTesterTwo() {
  const t = useT();
  const tester = useTester("500", "left");
  return (
    <section data-tone="dark" className="grid grid-cols-1 gap-4 bg-white p-4 md:min-h-[680px] md:grid-cols-12 md:gap-8">
      <Art svg={ART.top} className="order-2 flex aspect-square items-center justify-center rounded-[21.6px] bg-paper md:order-1 md:col-span-5" />
      <div className="order-1 flex flex-col md:order-2 md:col-span-7">
        <Toolbar tester={tester} justify="justify-start" />
        <Sample tester={tester} className="mt-6 max-h-[6.9em] overflow-hidden font-display leading-[1.15] text-cherry [--base:30px] md:[--base:4.2vw]">{t(AD2)}</Sample>
      </div>
    </section>
  );
}

function Somersault() {
  const t = useT();
  return (
    <section data-tone="light" className="bg-cherry px-4 py-8 text-center font-display text-[11vw] leading-[1.15] md:min-h-[590px] md:text-[9.4vw]">
      <div className="font-black text-white">{t("Somersault")}</div>
      <div className="whitespace-nowrap">
        <svg viewBox="0 0 120 80" className="inline-block h-[0.5em] w-auto align-middle" aria-hidden="true">
          <polyline points="10,40 27,62 43,18 60,62 77,18 93,62 110,40" fill="none" stroke="#6bbcff" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
        </svg>{" "}
        <span className="font-light text-pool">{t("Skip")}</span>{" "}
        <svg viewBox="0 0 80 80" className="inline-block h-[0.5em] w-auto align-middle" aria-hidden="true">
          <polygon points="40.0,4.0 50.0,28.2 76.1,30.3 56.2,47.3 62.3,72.7 40.0,59.0 17.7,72.7 23.8,47.3 3.9,30.3 30.0,28.2" fill="#19b846" />
        </svg>{" "}
        <span className="font-light italic text-clover">{t("Leap")}</span>
      </div>
      <div className="font-semibold text-lemon">{t("Double Dutch")}</div>
    </section>
  );
}

function InUse() {
  const t = useT();
  const figures = (hidden: boolean) =>
    ART.posters.map((svg, i) => (
      <figure key={`${hidden}-${i}`} className="shrink-0">
        <Art svg={svg} />
        <figcaption className="mt-1.5 text-[11px] text-black">{t(POSTER_CAPTIONS[i])}</figcaption>
      </figure>
    ));
  return (
    <section data-tone="dark" className="bg-[#f3f3f3] px-4 pb-6 pt-4">
      <h3 className="mb-3 inline-block rounded-[4px] bg-black px-2 py-0.5 text-[12px] font-normal uppercase text-white">{t("Pogo in use")}</h3>
      <div className="overflow-hidden">
        <div className="marquee flex w-max gap-4 pr-4">
          {figures(false)}
          <div className="flex gap-4" aria-hidden="true">{figures(true)}</div>
        </div>
      </div>
    </section>
  );
}

function MarqueeBar() {
  const t = useT();
  const text = t("Type specimen • Glyph map • Type specimen • Glyph map •");
  const cls = "whitespace-nowrap pr-[0.4em] font-display text-[13vw] font-medium uppercase leading-none text-white md:text-[7.7vw]";
  return (
    <div data-tone="dark" className="overflow-hidden bg-clover py-3">
      <div className="marquee flex w-max">
        <span className={cls}>{text}</span>
        <span className={cls} aria-hidden="true">{text}</span>
      </div>
    </div>
  );
}

function GlyphGroup({ label, glyphs, count, defaultOpen, selected, onPick }: { label: string; glyphs: string; count: number; defaultOpen: boolean; selected: string; onPick: (g: string) => void }) {
  const t = useT();
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={`border-t border-black ${defaultOpen ? "py-3" : "py-2.5"}`}>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="acc flex w-full items-center justify-between text-left">
        <span className="flex items-center gap-2">
          <h3 className="text-[12px] font-normal uppercase tracking-[0.02em]">{t(label)}</h3>
          <span className="rounded-full bg-clover px-1.5 text-[10px] leading-[16px] text-white">{count}</span>
        </span>
        <ChevronDown size={16} className="chev" />
      </button>
      {open && (
        <div className="mt-3 grid grid-cols-6 gap-1.5 md:grid-cols-9">
          {Array.from(glyphs).map((g) => (
            <button key={g} type="button" onClick={() => onPick(g)} className={`cell${g === selected ? " is-on" : ""}`}>{g}</button>
          ))}
        </div>
      )}
    </div>
  );
}

function GlyphMap() {
  const t = useT();
  const [glyph, setGlyph] = useState("A");
  const code = "U+" + (glyph.codePointAt(0) ?? 0).toString(16).toUpperCase().padStart(4, "0");
  return (
    <section id="glyphs" data-tone="dark" className="grid grid-cols-1 gap-8 bg-white px-4 pb-12 pt-10 md:grid-cols-2 md:px-6">
      <div>
        {GLYPHS_OPEN.map(([label, g]) => <GlyphGroup key={label} label={label} glyphs={g} count={Array.from(g).length} defaultOpen selected={glyph} onPick={setGlyph} />)}
        {GLYPHS_CLOSED.map(([label, g, n]) => <GlyphGroup key={label} label={label} glyphs={g} count={n} defaultOpen={false} selected={glyph} onPick={setGlyph} />)}
      </div>
      <div>
        <div className="overflow-hidden rounded-[21.6px] border border-clover md:sticky md:top-24">
          <div className="relative h-[min(92vw,640px)]">
            {["top-[22%]", "top-[26%]", "top-[40%]", "top-[74%]"].map((top) => (
              <div key={top} className={`absolute inset-x-0 ${top} border-t border-dashed border-clover/70`} />
            ))}
            <div className="absolute inset-0 flex items-center justify-center font-display text-[min(64vw,460px)] leading-none text-clover">{glyph}</div>
          </div>
          <div className="grid grid-cols-2 border-t border-clover px-5 py-3 text-[12px] text-black">
            <div><div>{t("Name")}</div><div className="text-[14px]">{glyph}</div></div>
            <div><div>{t("Unicode")}</div><div className="text-[14px]">{code}</div></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Info() {
  const t = useT();
  return (
    <section data-tone="dark" className="grid grid-cols-1 gap-10 bg-white px-4 pb-24 text-black md:grid-cols-2 md:px-6">
      <div>
        <div className="grid grid-cols-2 gap-x-8 gap-y-4">
          {INFO.map(([k, v], i) =>
            k ? (
              <div key={k}>
                <div className="text-[11px] uppercase tracking-[0.04em]">{t(k)}</div>
                <div className="text-[14px]">{t(v)}</div>
              </div>
            ) : (
              <div key={i} />
            ),
          )}
        </div>
        <div className="mt-16 flex items-center justify-between border-y border-black py-2 text-[11px] uppercase tracking-[0.04em]">
          <span>{t("Language support")}</span>
          <span>{t("214 Latin languages")}</span>
        </div>
      </div>
      <div>
        <div className="text-[11px] uppercase tracking-[0.04em]">{t("About")}</div>
        <p className="mt-1 text-[18px] font-[350] leading-[1.35]">{t(ABOUT1)}</p>
        <p className="mt-5 text-[18px] font-[350] leading-[1.35]">{t(ABOUT2)}</p>
      </div>
    </section>
  );
}

function GetTheFont() {
  const t = useT();
  return (
    <section id="get" data-tone="light" className="bg-pool px-4 py-24 text-center text-white">
      <div className="relative mx-auto w-[min(70vw,360px)]">
        <Art svg={ART.cta} />
        <div className="absolute inset-x-0 top-[52%] flex justify-center">
          <a href="#get" className="sticker sticker-xl">{t("GET THE FONT!")}</a>
        </div>
      </div>
      <div className="mt-14 space-y-4 text-[14px]">
        <div>{t("Or try it first in the testers above.")}</div>
        <div>
          {t("Pogo is released under the SIL Open Font License, Version 1.1.")}
          <br />
          {t("Use it freely in print, on screen and in apps — personal or commercial.")}
        </div>
        <div><a href="#" className="underline underline-offset-2">{t("Download the sources and the full specimen PDF.")}</a></div>
      </div>
    </section>
  );
}

function Footer() {
  const t = useT();
  const copy = t("© 2026 Tinplate Type. All rights reserved.");
  return (
    <footer data-tone="light" className="overflow-hidden bg-pool px-4 pb-6 pt-10 text-lemon md:px-6">
      <div className="grid grid-cols-2 gap-8 md:grid-cols-12">
        <div className="col-span-2 max-w-[420px] text-[13px] md:col-span-5">{t("Tinplate Type is an independent type foundry run by Ines Calloway and Juno Abara in Ghent, Belgium.")}</div>
        <div className="hidden md:col-span-1 md:block" />
        {FOOTER_COLS.map(([h, items]) => (
          <div key={h} className="md:col-span-2">
            <div className="mb-2 text-[13px] opacity-70">{t(h)}</div>
            <ul className="space-y-1 text-[13px]">
              {items.map((x) => <li key={x}><a href="#" className="hover:underline">{t(x)}</a></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-16 whitespace-nowrap text-center font-display text-[21vw] font-black lowercase leading-[0.9] tracking-[-0.04em]">tinplate</div>
      <div className="mt-8 flex items-center justify-between gap-4 text-[12px]">
        <a href="#top" className="inline-flex items-center gap-1 hover:underline"><span>{t("Back to top")}</span><ArrowUp size={12} /></a>
        <span className="hidden md:inline">{copy}</span>
        <span className="flex gap-3">
          <a href="#" aria-label={t("Instagram")}><AtSign size={16} /></a>
          <a href="#" aria-label={t("Email")}><Mail size={16} /></a>
          <a href="#" aria-label={t("RSS feed")}><Rss size={16} /></a>
        </span>
      </div>
      <div className="mt-3 text-[12px] md:hidden">{copy}</div>
    </footer>
  );
}

export default function App() {
  const [lang, setLangState] = useState<Lang>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const first = useRef(true);
  useEffect(() => {
    try {
      if (localStorage.getItem("lang") === "zh") setLangState("zh");
    } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh" ? ZH["Pogo — Tinplate Type"] : "Pogo — Tinplate Type";
    if (first.current) { first.current = false; return; }
    try { localStorage.setItem("lang", lang); } catch {}
  }, [lang]);
  return (
    <LangContext.Provider value={{ lang, setLang: setLangState }}>
      <motion.div className="min-h-screen bg-pool font-sans text-black">
        <Nav onMenu={() => setMenuOpen(true)} menuOpen={menuOpen} />
        <MenuDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
        <a href="#get" className="sticker fixed bottom-5 right-5 z-40 md:bottom-8 md:right-8">{lang === "zh" ? ZH["GET THE FONT!"] : "GET THE FONT!"}</a>
        <main id="top">
          <HeroGroup />
          <BigFigure />
          <BubblegumTester />
          <NewspaperTester />
          <Boing />
          <SampleList />
          <NumberThree />
          <AdTesterOne />
          <AdTesterTwo />
          <Somersault />
          <InUse />
          <MarqueeBar />
          <GlyphMap />
          <Info />
          <GetTheFont />
        </main>
        <Footer />
      </motion.div>
    </LangContext.Provider>
  );
}
