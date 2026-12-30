/* index.css
@import url("https://fonts.googleapis.com/css2?family=Poppins:wght@600&family=Inter:wght@400;500;600&family=Geist+Mono:wght@400&family=Instrument+Serif&family=Noto+Sans+SC:wght@400;500;600;700&display=swap");

@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Poppins", "Noto Sans SC", ui-sans-serif, sans-serif;
  --font-mono: "Geist Mono", "Noto Sans SC", ui-monospace, monospace;
  --font-serif: "Instrument Serif", "Noto Sans SC", serif;
  --color-ink: #000000;
  --color-panel: #111418;
  --color-raised: #22272d;
  --color-ice: #d3e7ff;
  --color-frost: #e6fcff;
  --color-muted: rgba(235, 255, 255, 0.6);
  --color-line: rgba(235, 255, 255, 0.11);
}
html { background: #000000; color: #e6fcff; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
body { background: #000000; }
html.lenis, html.lenis body { height: auto; }
.lenis.lenis-smooth { scroll-behavior: auto !important; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .display { line-height: 1.3; }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }

.grain { position: absolute; inset: 0; pointer-events: none; mix-blend-mode: overlay; opacity: .45;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>"); }
.photo { position: absolute; inset: -12%; background-size: cover; background-position: center; filter: blur(9px) saturate(.85); }
.lk-1 { background: radial-gradient(circle at 1px 1px, rgba(255,255,255,.55) 1px, transparent 1.6px) 0 0/4px 4px, radial-gradient(120% 90% at 30% 20%, #f3e6f5, #c9b8d8 45%, #8f8aa8 100%); }
.lk-2 { background: #2f4a33; }
.lk-2 .photo { background-image: url("https://picsum.photos/id/177/600/600"); filter: blur(10px) saturate(.6) hue-rotate(40deg) brightness(.8); }
.lk-3 { background: repeating-linear-gradient(90deg, rgba(0,0,0,.35) 0, transparent 8px, rgba(255,255,255,.2) 20px, rgba(0,0,0,.35) 22px), linear-gradient(90deg, #ff5a1f, #e8162c 20%, #1b1446 35%, #ff3b1f 50%, #2a1a5e 62%, #ff6a2b 78%, #d71d3a); }
.lk-4 { background: #3c4630; }
.lk-4 .photo { background-image: repeating-linear-gradient(0deg, rgba(0,0,0,.35) 0 1px, transparent 1px 3px), url("https://picsum.photos/id/11/600/600"); filter: blur(5px) saturate(.7) brightness(.85); }
.lk-5 { background: radial-gradient(60% 50% at 30% 30%, #6fb6ff, transparent 70%), radial-gradient(50% 60% at 75% 70%, #1d2bff, transparent 70%), radial-gradient(30% 30% at 60% 85%, #ff2a3d, transparent 70%), #0a1a8f; }
.lk-6 { background: linear-gradient(115deg, #050508 25%, rgba(5,5,8,0) 85%), radial-gradient(circle, #8a7dff 1.1px, transparent 1.6px) 0 0/5px 5px, #1c1850; }
.lk-7 { background: radial-gradient(70% 60% at 60% 40%, #ff9a9e, transparent 70%), radial-gradient(60% 50% at 30% 75%, #b8463c, transparent 70%), linear-gradient(180deg, #f7e9ea, #c97b74); }
.lk-8 { background: repeating-linear-gradient(90deg, rgba(0,0,0,.45) 0, transparent 6px, rgba(255,255,255,.15) 14px, rgba(0,0,0,.45) 16px), linear-gradient(90deg, #14082e, #6b2bff 30%, #1a0b3d 50%, #8d4dff 70%, #120626); }
.lk-9 { background: linear-gradient(180deg, rgba(0,0,0,.3) 0 20%, rgba(0,0,0,.15) 20% 40%, transparent 40% 60%, rgba(255,255,255,.2) 60% 80%, rgba(255,255,255,.4) 80%), linear-gradient(90deg, #ff2d6f 0 25%, #ff5c8a 25% 50%, #ffc1d4 50% 75%, #fff4f7 75%); }
.lk-10 { background: #2b1d4a; }
.lk-10 .photo { background-image: url("https://picsum.photos/id/152/600/600"); filter: blur(8px) saturate(1.3); }
.lk-11 { background: radial-gradient(60% 55% at 50% 60%, #ff7a2f, #9a2a12 45%, #1a0805 80%); }
.lk-12 { background: conic-gradient(from 200deg at 50% 60%, #0b3d3a, #22c1a5, #a7ffef, #1b6d8a, #0b3d3a); }
.lk-13 { background: #1d2a1c; }
.lk-13 .photo { filter: blur(3px) saturate(.8) brightness(.8); }

.wall { cursor: grab; touch-action: none; }
.wall.dragging { cursor: grabbing; }
.swatch { position: relative; overflow: hidden; border-radius: 14px; box-shadow: 0 12px 40px rgba(0,0,0,.45); transition: transform .5s cubic-bezier(0,0,.2,1); }
.tile:hover .swatch { transform: scale(1.03); }
.hero-fade { background: linear-gradient(to top, #000000 2%, rgba(0,0,0,.6) 60%, rgba(0,0,0,0) 100%); }
.nav-fade { background: linear-gradient(#000000 0%, rgba(0,0,0,.85) 45%, rgba(0,0,0,0) 100%); }
.canvas-live { position: relative; overflow: hidden; border-radius: 8px;
  background: radial-gradient(circle, rgba(0,0,0,.55) 1.2px, transparent 1.8px) 0 0/6px 6px, linear-gradient(200deg, #9fd3b4, #4f7f5d 40%, #263b2b 75%, #121a14); }
.canvas-live::before { content: ""; position: absolute; inset: -20%; background: radial-gradient(40% 35% at 35% 30%, rgba(190,255,215,.55), transparent 70%), radial-gradient(35% 40% at 70% 70%, rgba(20,40,25,.8), transparent 70%); animation: drift 14s ease-in-out infinite alternate; }
.canvas-live::after { content: ""; position: absolute; inset: 0; background: repeating-linear-gradient(0deg, rgba(0,0,0,.18) 0 1px, transparent 1px 4px), repeating-linear-gradient(90deg, rgba(0,0,0,.18) 0 1px, transparent 1px 4px); mix-blend-mode: multiply; }
@keyframes drift { from { transform: translate(-6%, -4%) rotate(0deg); } to { transform: translate(6%, 5%) rotate(8deg); } }
.dots { background-image: radial-gradient(circle, rgba(235,255,255,.14) 1px, transparent 1.4px); background-size: 24px 24px; }
.edge { stroke-dasharray: 8 6; animation: edge-dash .7s linear infinite; }
@keyframes edge-dash { to { stroke-dashoffset: -14; } }
.fluted { background: repeating-linear-gradient(90deg, rgba(0,0,0,.4) 0, transparent 5px, rgba(255,255,255,.25) 12px, rgba(0,0,0,.4) 14px), linear-gradient(90deg, #f5f5f5, #a3a3a3 40%, #525252 70%, #0a0a0a); }
.live-bg { position: relative; overflow: hidden; background: linear-gradient(135deg, #0a0a0a, #262626 12%, #a3a3a3 45%, #c7c7c7 70%, #f5f5f5); }
.orb { position: absolute; border-radius: 9999px; background: radial-gradient(circle, rgba(0,0,0,.95), rgba(0,0,0,.55) 45%, transparent 70%); filter: blur(14px); animation: float 12s ease-in-out infinite alternate; }
@keyframes float { from { transform: translate(0, 0); } to { transform: translate(40px, -30px); } }
.lang-switch { display: inline-flex; height: 26px; align-items: center; gap: 2px; padding: 2px; border-radius: 8px; border: 1px solid rgba(235,255,255,.11); background: rgba(255,255,255,.05); }
.lang-switch button { white-space: nowrap; height: 20px; padding: 0 7px; border-radius: 6px; font-size: 12px; font-weight: 500; line-height: 20px; color: rgba(235,255,255,.6); transition: background-color .15s, color .15s; }
.lang-switch button[aria-pressed="true"] { background: #d3e7ff; color: #14171c; }
*/
import { createContext, useContext, useEffect, useRef, useState, type ReactNode, type PointerEvent as RPointerEvent } from "react";
import { motion } from "motion/react";
import Lenis from "lenis";
import {
  ArrowRight, ArrowUpRight, BookOpen, Bookmark, Check, ChevronDown, ChevronUp, FolderOpen,
  Layers, Lock, Mail, Menu, MousePointer2, Sparkles,
} from "lucide-react";

/* ---------------- language ---------------- */
type Lang = "en" | "zh";
type T = (s: string) => string;
const ZH: Record<string, string> = {
  "Veilcast · Texture Workbench": "Veilcast · 纹理工作台",
  "Looks": "灵感",
  "Lab": "实验室",
  "BETA": "测试版",
  "Pricing": "价格",
  "Open workbench": "打开工作台",
  "Sign in": "登录",
  "Opal Lattice, Pearl": "蛋白石网格 · 珍珠",
  "Halftone": "网点",
  "Dot Dusk, Violet": "暮色网点 · 紫罗兰",
  "Kiln Glow, Amber": "窑火 · 琥珀",
  "Orb": "光球",
  "Valley Scan, Moss": "山谷扫描 · 苔绿",
  "Photo & Scanlines": "照片 + 扫描线",
  "Block Bloom, Rose": "方块花影 · 玫红",
  "Pixels & Grain": "像素 + 颗粒",
  "Moss Ghost, Fern": "苔影 · 蕨绿",
  "Photo & Grain": "照片 + 颗粒",
  "Petal Haze, Coral": "花瓣薄雾 · 珊瑚",
  "Bloom": "光晕",
  "Tide Spin, Teal": "潮旋 · 青绿",
  "Conic": "锥形渐变",
  "Ink Cloud, Cobalt": "墨云 · 钴蓝",
  "Split & Grain": "色散 + 颗粒",
  "Petal Static, Plum": "花瓣噪点 · 梅紫",
  "Ember Organ, Rust": "余烬风琴 · 铁锈",
  "Ribbed Glass": "棱纹玻璃",
  "Night Comb, Violet": "夜梳 · 紫罗兰",
  "New: fork any look from a link": "新功能：一个链接就能复刻任意风格",
  "Textures nobody else ships, in one drag": "拖一下，纹理独此一份",
  "Mix light, glass and grain into backdrops and seamless loops for your product.": "把光、玻璃和颗粒混在一起，给你的产品做背景和无缝循环动画。",
  "Browse looks": "浏览灵感",
  "Snapshot": "快照",
  "Reset": "重置",
  "Shuffle": "随机",
  "Fit": "适应",
  "Loop": "循环",
  "Share": "分享",
  "Export": "导出",
  "Glass": "玻璃",
  "Prism": "棱镜",
  "Orbs": "光球",
  "Ripples": "波纹",
  "Gradient": "渐变",
  "Opacity": "不透明度",
  "Shape": "形状",
  "Radial": "径向",
  "Angle": "角度",
  "Warp": "扭曲",
  "Drift": "漂移",
  "Scale": "缩放",
  "Contrast": "对比度",
  "Optics": "光学",
  "Light": "光照",
  "Try the workbench": "试试工作台",
  "Patch it together as nodes": "用节点把效果连起来",
  "Wire a gradient and a few effects into one output and see it render as you drag.": "把一个渐变和几种效果接到同一个输出上，边拖边看实时渲染。",
  "Open the Lab": "打开实验室",
  "Source": "输入",
  "Effect": "效果",
  "Refraction": "折射",
  "Softness": "柔化",
  "Grain": "颗粒",
  "Amount": "强度",
  "Output": "输出",
  "Preview": "预览",
  "Fork": "复刻",
  "Skip the empty canvas entirely": "不用再从空白画布开始",
  "Pick any look, open it in the workbench and bend it your way.": "挑一个风格，在工作台里打开，改成你想要的样子。",
  "Browse all looks": "浏览全部灵感",
  "PRO": "专业版",
  "LAB": "实验室",
  "Violet Comb": "紫光梳",
  "Ultraviolet bars combed through ribbed glass, with a soft core of light.": "紫外色的光条穿过棱纹玻璃，中间留一团柔和的亮光。",
  "Ribbed": "棱纹",
  "Lily Shade": "睡莲暗影",
  "A pale bloom resting on dark water, pushed just past focus.": "一朵浅色的花浮在深色水面上，焦点刚好虚掉。",
  "Ember Fog": "余烬薄雾",
  "Warm coral haze drifting over cool slate, blurred to a hush.": "暖珊瑚色的雾飘过冷灰底色，虚化得很安静。",
  "Moss Veil": "苔绿薄纱",
  "A misty valley run through fine scanlines, green and quietly grainy.": "雾气山谷叠上细扫描线，一片绿，带一点颗粒。",
  "Scanlines": "扫描线",
  "Cobalt Bloom": "钴蓝晕染",
  "Deep blue ink spreading under frosted glass with a red fleck.": "深蓝墨色在磨砂玻璃下晕开，夹着一点红。",
  "Split": "色散",
  "Red Organ": "红色风琴",
  "Hot red pipes of light fluted into tall columns.": "炽红的光管被压成一根根高高的棱柱。",
  "Indigo Hush": "靛蓝低语",
  "A slow indigo fade printed as a fine dot screen.": "缓慢的靛蓝渐隐，用细网点印出来。",
  "Petal Static": "花瓣噪点",
  "Purple petals smeared behind glass, finished with film grain.": "紫色花瓣在玻璃后晕开，再加一层胶片颗粒。",
  "Ship": "嵌入",
  "Export code, not a heavy video": "导出代码，而不是沉重的视频",
  "Drop any look into React, Webflow or plain HTML as a live backdrop. It stays crisp at every size, fills any shape, loops without a video file and runs entirely on your side.": "任意风格都能作为实时背景放进 React、Webflow 或纯 HTML。任何尺寸都清晰，任何形状都能铺满，不用视频文件也能循环，而且完全在你这边运行。",
  "Try it in the workbench": "在工作台里试试",
  "The backdrop behind this card is the exported component running live, about 40 kb instead of a big video file.": "这张卡片后面的背景就是导出的组件在实时运行，大约 40 kb，而不是一个大视频文件。",
  "Free to make. Pro to ship at any size.": "免费创作，专业版任意尺寸导出。",
  "Upgrade to remove the watermark and export Small, HD, 2K and 4K with longer loops.": "升级后去掉水印，可导出小图、高清、2K 和 4K，循环也更长。",
  "Monthly": "按月",
  "Yearly": "按年",
  "2 months free": "送 2 个月",
  "Free": "免费版",
  "forever": "永久",
  "The full workbench, yours to explore.": "完整的工作台，随你探索。",
  "Every effect and every preset": "全部效果和全部预设",
  "PNG export at preview size, unmarked": "预览尺寸 PNG 导出，无水印",
  "Loop export with a small watermark": "循环动画导出，带小水印",
  "Share links and the public gallery": "分享链接和公开画廊",
  "Keep up to 10 saved looks": "最多保存 10 个风格",
  "Veilcast Pro": "Veilcast 专业版",
  "Most picked": "最多人选",
  "per month": "每月",
  "per year": "每年",
  "Everything open. Cancel whenever.": "全部功能开放，随时可取消。",
  "Everything in Free": "包含免费版的全部功能",
  "Embed a look as live code for React, Webflow and HTML": "把风格作为实时代码嵌入 React、Webflow 和 HTML",
  "Loops with no watermark": "循环动画无水印",
  "Small, HD, 2K and 4K stills and loops": "小图、高清、2K、4K 静图和循环",
  "Longer loops at 60 fps": "更长的 60 fps 循环",
  "Unlimited saved looks": "不限数量保存风格",
  "Save node patches from the Lab": "保存实验室里的节点组合",
  "Pro looks in the gallery": "画廊里的专业版风格",
  "Every Pro update that ships next": "之后上线的所有专业版更新",
  "Get Veilcast Pro": "开通 Veilcast 专业版",
  "Secure checkout, taxes handled for you": "安全结账，税费由我们处理",
  "FAQ": "常见问题",
  "Fair questions, straight answers.": "好问题，直接答。",
  "What is free, and what needs Pro?": "哪些免费，哪些要专业版？",
  "You can open the workbench and try everything without an account. Exporting asks for a free account; free exports top out at preview size, unmarked for PNG and lightly watermarked for loops. Pro lifts the watermark, adds Small, HD, 2K and 4K output and allows longer loops at higher frame rates.": "不注册也能打开工作台、试遍所有功能。导出需要一个免费账号；免费导出最大到预览尺寸，PNG 无水印，循环动画带轻微水印。专业版去掉水印，增加小图、高清、2K 和 4K 输出，还能导出更长、帧率更高的循环。",
  "Can I use my exports in client work?": "导出的作品能用在客户项目里吗？",
  "Yes. Anything you export is yours for personal and paid projects. The only thing we ask is that you do not resell the files as stock.": "可以。你导出的东西归你，个人项目和商业项目都能用。唯一的要求是不要把文件当素材转卖。",
  "Where do my photos end up?": "我的照片会存到哪里？",
  "Rendering runs on your own device, so nothing is uploaded while you work. Saving a look stores it, along with any photo you used and a small preview, privately in your account so you can pick it up later.": "渲染在你自己的设备上进行，创作时不会上传任何东西。保存风格时，它连同用到的照片和一张小预览图会私密地存在你的账号里，方便下次接着改。",
  "Can a teammate edit my look?": "队友能编辑我的风格吗？",
  "Save it, tap Share and switch on forking. The link opens a copy in their own workbench, photo included, while your version stays untouched. Turn the switch off and the link stops working right away.": "保存后点「分享」，打开「允许复刻」。链接会在对方的工作台里打开一份副本，连照片一起，你的原稿不受影响。关掉开关，链接立刻失效。",
  "Which loop formats can I export?": "循环动画能导出哪些格式？",
  "MP4, WebM and GIF, all seamless. Free loops carry a small watermark at preview size; Pro removes it and adds every larger size.": "MP4、WebM 和 GIF，都是无缝循环。免费版为预览尺寸并带小水印；专业版去掉水印，开放所有更大尺寸。",
  "Is there anything to install?": "需要安装什么吗？",
  "No. Everything runs in the browser on your GPU. Open the workbench and start.": "不需要。一切都在浏览器里用你的 GPU 运行，打开工作台就能开始。",
  "How is Pro billed?": "专业版怎么收费？",
  "Monthly, or yearly with two months free. Pro follows your account to every device, and if you cancel you keep it until the paid period ends.": "按月付，或按年付再送两个月。专业版跟着账号走，所有设备通用；取消后可用到已付周期结束。",
  "Get the drop": "第一时间收到上新",
  "One short email when a new effect lands or a look is worth borrowing.": "有新效果上线、或有值得借鉴的风格时，发你一封短邮件。",
  "Subscribe": "订阅",
  "A few emails a year. Leave with one click.": "一年只有几封，一键退订。",
  "Your next texture is one drag away.": "下一张纹理，只差拖一下。",
  "Open the workbench and make a backdrop nobody else ships.": "打开工作台，做一张别人都没有的背景。",
  "See pricing": "查看价格",
  "Free for personal and client work.": "个人和客户项目都可免费使用。",
  "Original textures and seamless loops, made right in your browser.": "原创纹理和无缝循环，直接在浏览器里做。",
  "Product news and new looks": "产品动态和新风格",
  "Product": "产品",
  "Workbench": "工作台",
  "Changelog": "更新日志",
  "Help": "帮助",
  "About": "关于",
  "Docs": "文档",
  "Support": "支持",
  "Privacy": "隐私",
  "Terms": "条款",
  "Elsewhere": "其他平台",
  "© 2026 Veilcast · made by Mira Okafor": "© 2026 Veilcast · 由 Mira Okafor 制作",
  "Renders on your GPU": "用你的 GPU 渲染",
  "Open menu": "打开菜单",
  "Language": "语言",
  "Pale water lily on dark water, blurred": "深色水面上的浅色睡莲，虚化",
  "Misty green valley, blurred": "雾气笼罩的绿色山谷，虚化",
  "Purple petals, blurred": "紫色花瓣，虚化"
};
const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = (): T => {
  const { lang } = useContext(LangContext);
  return (s) => (lang === "zh" ? ZH[s] ?? s : s);
};

/* ---------------- shared ---------------- */
const primary = "inline-flex h-8 items-center gap-1.5 rounded-lg bg-ice px-2.5 text-[12px] font-medium text-[#14171c] transition-colors duration-150 hover:bg-ice/80";
const secondary = "inline-flex h-8 items-center rounded-lg border border-line bg-white/5 px-2.5 text-[12px] font-medium text-frost transition-colors duration-150 hover:bg-[#e5e5e5]/10";
const raised = "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg bg-raised px-2.5 text-[12px] font-medium text-frost transition-colors duration-150 hover:bg-[#e5e5e5]/10";
const eyebrow = "mb-3 text-[12px] font-medium uppercase tracking-wide text-muted";
const h2 = "display font-display font-semibold tracking-[-0.02em] text-white/90";
const lead = "mt-3 text-[18px] leading-[28px] text-muted";
const headRow = "flex items-end justify-between gap-8 max-md:flex-col max-md:items-start";
const GRADIENT_BAR = "linear-gradient(90deg,#0a0a0a,#262626 25%,#525252 50%,#a3a3a3 75%,#f5f5f5)";

const reveal = {
  initial: { opacity: 0, y: 24, filter: "blur(8px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, margin: "0px 0px -80px 0px" },
  transition: { duration: 0.7, ease: [0, 0, 0.2, 1] as [number, number, number, number] },
};
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24, filter: "blur(8px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.8, ease: [0, 0, 0.2, 1] as [number, number, number, number], delay },
});

function Logo({ size = "text-[28px] max-md:text-[24px]" }: { size?: string }) {
  return (
    <a href="#" className="flex items-center gap-2 text-white">
      <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
        <rect x="3" y="3" width="26" height="26" rx="8" stroke="#e6fcff" strokeWidth="2" />
        <path d="M9 12c4-3 10-3 14 0M9 17c4-3 10-3 14 0M9 22c4-3 10-3 14 0" stroke="#e6fcff" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span className={`font-serif leading-none ${size}`}>Veilcast</span>
    </a>
  );
}

function LangSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div className="lang-switch" role="group" aria-label={t("Language")}>
      <button data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
      <button data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")}>中文</button>
    </div>
  );
}

/* ---------------- 5 nav ---------------- */
function Nav() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const link = "transition-colors duration-150 hover:text-frost";
  return (
    <header className="fixed inset-x-0 top-0 z-50 h-16">
      <div className="nav-fade pointer-events-none absolute inset-x-0 top-0 h-28" />
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-6 max-md:px-4">
        <div className="flex items-center gap-7 max-md:gap-2">
          <button aria-label={t("Open menu")} onClick={() => setOpen((o) => !o)} className="-ml-1 flex size-8 items-center justify-center text-frost md:hidden">
            <Menu size={20} />
          </button>
          <Logo />
          <nav className="hidden items-center gap-6 text-[15px] text-muted md:flex">
            <a href="#looks" className={link}>{t("Looks")}</a>
            <a href="#graph" className={`flex items-center gap-2 ${link}`}>
              {t("Lab")} <span className="rounded-full border border-line px-2 py-px text-[10px] font-medium tracking-wider text-muted">{t("BETA")}</span>
            </a>
            <a href="#pricing" className={link}>{t("Pricing")}</a>
          </nav>
        </div>
        <div className="flex items-center gap-2 max-md:gap-1.5">
          <LangSwitch />
          <a href="#" className="inline-flex h-6 items-center whitespace-nowrap rounded-lg bg-ice px-2.5 text-[12px] font-medium text-[#14171c] transition-colors duration-150 hover:bg-ice/80">{t("Open workbench")}</a>
          <a href="#" className="hidden h-6 items-center rounded-lg border border-line bg-white/5 px-2.5 text-[12px] font-medium text-frost transition-colors duration-150 hover:bg-[#e5e5e5]/10 sm:inline-flex">{t("Sign in")}</a>
        </div>
      </div>
      {open && (
        <div className="mx-4 rounded-[14px] border border-line bg-panel p-2 md:hidden">
          {[["Looks", "#looks"], ["Lab", "#graph"], ["Pricing", "#pricing"], ["Sign in", "#"]].map(([l, h]) => (
            <a key={l} href={h} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2.5 text-[15px] text-frost">{t(l)}</a>
          ))}
        </div>
      )}
    </header>
  );
}

/* ---------------- 6 hero ---------------- */
const LOOKS: [number, string, string][] = [
  [1, "Opal Lattice, Pearl", "Halftone"], [2, "Moss Ghost, Fern", "Photo & Grain"], [3, "Ember Organ, Rust", "Ribbed Glass"],
  [4, "Valley Scan, Moss", "Photo & Scanlines"], [5, "Ink Cloud, Cobalt", "Split & Grain"], [6, "Dot Dusk, Violet", "Halftone"],
  [7, "Petal Haze, Coral", "Bloom"], [8, "Night Comb, Violet", "Ribbed Glass"], [9, "Block Bloom, Rose", "Pixels & Grain"],
  [10, "Petal Static, Plum", "Photo & Grain"], [11, "Kiln Glow, Amber", "Orb"], [12, "Tide Spin, Teal", "Conic"],
];
const WIDTHS = [180, 235, 235, 200, 235, 180, 215, 235];
const RATIOS = [1.33, 1, 0.8, 1.33, 1];
const Y_OFF = [0, 60, -20, 90, 30, 120, 10, 70];
const WALL_W = 2320, WALL_H = 2240;
const TILES = Array.from({ length: 48 }, (_, i) => {
  const r = Math.floor(i / 8), c = i % 8;
  const [n, name, tech] = LOOKS[(c * 5 + r * 3) % 12];
  const w = WIDTHS[(c + r) % 8];
  return { n, name, tech, w, h: Math.round(w / RATIOS[(c * 2 + r) % 5]), x: c * 290 + (r % 2) * 24, y: r * 370 + Y_OFF[c] + 40 };
});

function Hero() {
  const t = useT();
  const wallRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: -470, y: -330 });
  const [scrollY, setScrollY] = useState(0);
  const [k, setK] = useState(1);
  const [dragging, setDragging] = useState(false);
  const start = useRef({ x: 0, y: 0 });

  const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    const onResize = () => {
      const el = wallRef.current;
      if (!el) return;
      const next = Math.max(1, el.clientWidth / 1900, el.clientHeight / 1500);
      setK(next);
      setOffset((o) => ({ x: clamp(o.x, el.clientWidth - WALL_W * next, 0), y: clamp(o.y, el.clientHeight - WALL_H * next, 0) }));
    };
    onResize();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onResize); };
  }, []);

  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    setDragging(true);
    start.current = { x: e.clientX - offset.x, y: e.clientY - offset.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    if (!dragging || !wallRef.current) return;
    const el = wallRef.current;
    setOffset({
      x: clamp(e.clientX - start.current.x, el.clientWidth - WALL_W * k, 0),
      y: clamp(e.clientY - start.current.y, el.clientHeight - WALL_H * k, 0),
    });
  };

  return (
    <section className="relative h-screen min-h-[640px] overflow-hidden">
      <div
        ref={wallRef}
        className={`wall absolute inset-0 ${dragging ? "dragging" : ""}`}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
      >
        <div className="absolute left-0 top-0" style={{ width: WALL_W, height: WALL_H, transformOrigin: "0 0", transform: `translate(${offset.x}px, ${offset.y + scrollY * 0.35}px) scale(${k})` }}>
          {TILES.map((tile, i) => (
            <figure key={i} className="tile absolute" style={{ left: tile.x, top: tile.y, width: tile.w }}>
              <div className={`swatch lk-${tile.n}`} style={{ height: tile.h }}>
                {[2, 4, 10].includes(tile.n) && <i className="photo" />}
                <span className="grain" />
              </div>
              <figcaption className="mt-3 font-mono text-[11px] leading-4 text-frost">{t(tile.name)}</figcaption>
              <p className="font-mono text-[10px] leading-4 text-muted">{t(tile.tech)}</p>
            </figure>
          ))}
        </div>
      </div>
      <div className="hero-fade pointer-events-none absolute inset-x-0 bottom-0 h-[45%]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0">
        <div className="mx-auto flex max-w-6xl items-end gap-8 px-6 pb-16 max-md:flex-col max-md:items-start max-md:gap-6 max-md:pb-10">
          <div className="pointer-events-auto basis-1/2 max-md:basis-auto">
            <motion.div {...rise(0)} className="mb-4 inline-flex h-[26px] items-center gap-2 rounded-full border border-line bg-black/45 px-3 text-[12px] font-medium text-frost/90 backdrop-blur-sm">
              <Sparkles size={14} />{t("New: fork any look from a link")}
            </motion.div>
            <motion.h1 {...rise(0.08)} className="display font-display text-[48px] font-semibold leading-[1.05] tracking-[-0.02em] text-white max-md:text-[30px]">
              {t("Textures nobody else ships, in one drag")}
            </motion.h1>
          </div>
          <div className="pointer-events-auto flex basis-1/2 justify-end max-md:basis-auto max-md:justify-start">
            <motion.div {...rise(0.16)} className="max-w-[290px] max-md:max-w-none">
              <p className="text-[15px] leading-[20px] text-muted">{t("Mix light, glass and grain into backdrops and seamless loops for your product.")}</p>
              <div className="mt-7 flex gap-3">
                <a href="#" className={primary}>{t("Open workbench")} <ArrowRight size={14} /></a>
                <a href="#looks" className={secondary}>{t("Browse looks")}</a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- 7 workbench ---------------- */
const PRESETS: [string, number[]][] = [
  ["Glass", [6, 1, 12, 11]], ["Prism", [8, 5, 3, 9]], ["Orbs", [7, 11, 5, 1, 12, 7, 6, 9]], ["Ripples", [3, 11, 8, 12]],
];
const STOPS = ["#0a0a0a", "#262626", "#525252", "#a3a3a3", "#f5f5f5"];
const CONTROLS: [string, string][] = [["Opacity", "70%"], ["Shape", "Radial"], ["Angle", "210"], ["Warp", "0.25"], ["Drift", "0.10"], ["Scale", "1.20"], ["Contrast", "1.05"]];

function Workbench() {
  const t = useT();
  return (
    <div className="mx-auto max-w-6xl px-6 pt-20 max-md:pt-12">
      <motion.div {...reveal} className="overflow-hidden rounded-[18px] border border-line bg-panel">
        <div className="flex h-[600px] max-md:h-[360px]">
          <div className="flex w-12 flex-col items-center gap-5 border-r border-line pt-5 text-muted max-md:hidden">
            <Layers size={16} /><MousePointer2 size={16} /><Bookmark size={16} /><FolderOpen size={16} />
            <div className="mb-5 mt-auto flex flex-col items-center gap-5"><BookOpen size={16} /><Mail size={16} /></div>
          </div>
          <div className="w-[200px] overflow-hidden border-r border-line p-4 max-lg:hidden">
            {PRESETS.map(([label, looks], gi) => (
              <div key={label}>
                <p className={`${gi ? "mt-6 " : ""}text-[12px] font-semibold text-frost`}>{t(label)}</p>
                <div className="mt-3 grid grid-cols-4 gap-2">
                  {looks.map((n, i) => (
                    <i key={i} className={`lk-${n} block aspect-square rounded-lg ${gi === 0 && i === 1 ? "ring-1 ring-white" : ""}`} />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex h-10 shrink-0 items-center whitespace-nowrap border-b border-line px-4 text-[11px] text-muted opacity-40">
              <div className="flex flex-1 items-center gap-4"><span>{t("Snapshot")}</span><span>{t("Reset")}</span><span>{t("Shuffle")}</span></div>
              <div className="flex flex-1 items-center justify-center gap-4 max-md:hidden"><span>{t("Fit")}</span><span>100%</span><span>{t("Loop")}</span></div>
              <div className="flex flex-1 items-center justify-end gap-4"><span>{t("Share")}</span><span>{t("Export")}</span></div>
            </div>
            <div className="flex min-h-0 flex-1 items-center justify-center p-6 max-md:p-4">
              <div className="canvas-live h-full w-full max-w-[420px]" />
            </div>
            <div className="hidden h-20 shrink-0 grid-cols-6 gap-2 px-4 pb-4 max-md:grid">
              {[6, 1, 12, 8, 5, 7].map((n, i) => <i key={i} className={`lk-${n} block rounded-lg`} />)}
            </div>
          </div>
          <div className="w-[210px] border-l border-line p-4 text-[11px] text-muted max-md:hidden">
            <div className="flex items-center justify-between"><span className="text-[12px] font-semibold text-frost">{t("Gradient")}</span><ChevronUp size={14} /></div>
            <div className="mt-4 h-6 rounded-md" style={{ background: GRADIENT_BAR }} />
            <div className="mt-3 flex justify-between">
              {STOPS.map((c, i) => <i key={c} className={`block size-4 rounded ${i === 0 ? "border-2 border-[#ff7a2f]" : ""}`} style={{ background: c }} />)}
            </div>
            <div className="mt-5 space-y-4">
              {CONTROLS.map(([k, v]) => (
                <div key={k} className="flex items-center justify-between"><span>{t(k)}</span><span className="text-frost">{t(v)}</span></div>
              ))}
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-line pt-4"><span className="text-[12px] font-semibold text-frost">{t("Optics")}</span><ChevronDown size={14} /></div>
            <div className="mt-4 flex items-center justify-between"><span className="text-[12px] font-semibold text-frost">{t("Light")}</span><ChevronDown size={14} /></div>
          </div>
        </div>
      </motion.div>
      <a href="#" className="mx-auto mt-8 flex w-max items-center gap-1.5 text-[13px] text-muted transition-colors duration-150 hover:text-frost">
        {t("Try the workbench")} <ArrowRight size={14} />
      </a>
    </div>
  );
}

/* ---------------- 8 lab ---------------- */
function Slider({ label, fill, first }: { label: string; fill: string; first?: boolean }) {
  return (
    <>
      <p className={`${first ? "" : "mt-3 "}text-[10px] text-muted`}>{label}</p>
      <div className="relative mt-2 h-1 rounded-full bg-white/10"><span className={`absolute left-0 top-0 h-1 rounded-full bg-white/50 ${fill}`} /></div>
    </>
  );
}
function Node({ x, y, title, tag, wide, children }: { x: number; y: number; title: string; tag: string; wide?: boolean; children: ReactNode }) {
  return (
    <div className={`absolute ${wide ? "w-[300px]" : "w-[208px]"} rounded-[14px] border border-line bg-panel`} style={{ left: x, top: y }}>
      <div className="flex items-center justify-between border-b border-line px-3 py-2.5">
        <span className="text-[12px] font-medium text-frost">{title}</span>
        <span className="text-[10px] uppercase tracking-wide text-muted">{tag}</span>
      </div>
      {children}
    </div>
  );
}
function Lab() {
  const t = useT();
  return (
    <div>
      <motion.div {...reveal} id="graph" className="mx-auto mt-[150px] max-w-6xl px-6">
        <div className={headRow}>
          <div>
            <p className={eyebrow}>{t("Lab")}</p>
            <h2 className={`${h2} text-[36px] leading-[40px] max-md:text-[28px]`}>{t("Patch it together as nodes")}</h2>
            <p className={`${lead} max-w-[520px]`}>{t("Wire a gradient and a few effects into one output and see it render as you drag.")}</p>
          </div>
          <a href="#" className={raised}>{t("Open the Lab")} <ArrowUpRight size={14} /></a>
        </div>
      </motion.div>
      <div className="dots relative mt-10 h-[1000px] overflow-hidden max-lg:h-[800px] max-md:h-[340px]">
        <div className="relative mx-auto h-full max-w-6xl max-xl:left-1/2 max-xl:ml-[-552px] max-xl:w-[1152px] max-xl:origin-[552px_0] max-lg:h-[1000px] max-lg:scale-[0.8] max-md:scale-[0.33]">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1152 1000" fill="none" preserveAspectRatio="none" aria-hidden="true">
            {["M358 250 C 470 250, 520 420, 655 440", "M418 474 C 520 474, 560 440, 655 440", "M478 694 C 600 694, 590 470, 655 440"].map((d) => (
              <path key={d} className="edge" d={d} stroke="rgba(235,255,255,.6)" strokeWidth="2" />
            ))}
          </svg>
          {[[350, 242], [410, 466], [470, 686], [647, 432]].map(([x, y]) => (
            <span key={x} className="absolute size-4 rounded-full border-2 border-frost bg-ink" style={{ left: x, top: y }} />
          ))}
          <Node x={122} y={186} title={t("Gradient")} tag={t("Source")}>
            <div className="p-3"><div className="h-9 rounded-md" style={{ background: GRADIENT_BAR }} /><Slider label={t("Angle")} fill="w-3/5" /></div>
          </Node>
          <Node x={182} y={416} title={t("Glass")} tag={t("Effect")}>
            <div className="p-3"><Slider first label={t("Refraction")} fill="w-1/2" /><Slider label={t("Softness")} fill="w-2/5" /></div>
          </Node>
          <Node x={242} y={636} title={t("Grain")} tag={t("Effect")}>
            <div className="p-3"><Slider first label={t("Amount")} fill="w-1/3" /></div>
          </Node>
          <Node x={682} y={316} wide title={t("Output")} tag={t("Preview")}>
            <div className="p-2"><div className="fluted relative h-[210px] overflow-hidden rounded-[10px]"><span className="grain" /></div></div>
          </Node>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 9 looks ---------------- */
type Card = { look: number; tint: string; pro?: boolean; lab?: boolean; photo?: { src: string; alt: string }; title: string; desc: string; tags: string[] };
const CARDS: Card[] = [
  { look: 8, tint: "#4a1460", pro: true, lab: true, title: "Violet Comb", desc: "Ultraviolet bars combed through ribbed glass, with a soft core of light.", tags: ["Gradient", "Ribbed", "Glass"] },
  { look: 13, tint: "#1d2a1c", pro: true, photo: { src: "https://picsum.photos/id/306/600/450", alt: "Pale water lily on dark water, blurred" }, title: "Lily Shade", desc: "A pale bloom resting on dark water, pushed just past focus.", tags: ["Grain"] },
  { look: 7, tint: "#3a3f55", title: "Ember Fog", desc: "Warm coral haze drifting over cool slate, blurred to a hush.", tags: ["Grain"] },
  { look: 4, tint: "#2e3d2a", pro: true, photo: { src: "https://picsum.photos/id/11/600/450", alt: "Misty green valley, blurred" }, title: "Moss Veil", desc: "A misty valley run through fine scanlines, green and quietly grainy.", tags: ["Scanlines"] },
  { look: 5, tint: "#14206b", pro: true, title: "Cobalt Bloom", desc: "Deep blue ink spreading under frosted glass with a red fleck.", tags: ["Glass", "Grain", "Split"] },
  { look: 3, tint: "#5a1a12", title: "Red Organ", desc: "Hot red pipes of light fluted into tall columns.", tags: ["Glass", "Grain"] },
  { look: 6, tint: "#26205e", title: "Indigo Hush", desc: "A slow indigo fade printed as a fine dot screen.", tags: ["Halftone"] },
  { look: 10, tint: "#3b1d5c", pro: true, photo: { src: "https://picsum.photos/id/152/600/450", alt: "Purple petals, blurred" }, title: "Petal Static", desc: "Purple petals smeared behind glass, finished with film grain.", tags: ["Glass", "Grain"] },
];

function Looks() {
  const t = useT();
  return (
    <div id="looks" className="mx-auto max-w-6xl px-6 pb-28">
      <motion.div {...reveal} className={`mb-10 ${headRow}`}>
        <div>
          <p className={eyebrow}>{t("Fork")}</p>
          <h2 className={`${h2} text-[30px] leading-[36px]`}>{t("Skip the empty canvas entirely")}</h2>
          <p className={lead}>{t("Pick any look, open it in the workbench and bend it your way.")}</p>
        </div>
        <a href="#" className={raised}>{t("Browse all looks")} <ArrowRight size={14} /></a>
      </motion.div>
      <motion.div {...reveal} className="grid grid-cols-4 gap-5 max-lg:grid-cols-2">
        {CARDS.map((c) => (
          <a
            key={c.title}
            href="#"
            className="group relative overflow-hidden rounded-[18px] border border-line bg-panel p-2 transition-transform duration-300 hover:-translate-y-0.5"
            style={{ backgroundImage: `linear-gradient(to top,#111418 0%,rgba(20,20,20,.45) 50%,rgba(0,0,0,0) 100%), linear-gradient(${c.tint},#111418)` }}
          >
            <div className={`lk-${c.look} relative aspect-[4/3] overflow-hidden rounded-[12px]`}>
              {c.photo && <img className="photo h-[124%] w-[124%] max-w-none object-cover" src={c.photo.src} alt={t(c.photo.alt)} />}
              <span className="grain" />
              {c.pro && <span className="absolute left-2 top-2 rounded-full bg-black/70 px-1.5 py-px text-[10px] font-semibold text-frost">{t("PRO")}</span>}
              {c.lab && (
                <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-black/60 px-1.5 py-px text-[10px] font-medium text-frost backdrop-blur-[2px]">
                  <Layers size={10} />{t("LAB")}
                </span>
              )}
            </div>
            <div className="px-2 pb-2 pt-3">
              <h3 className="text-[14px] font-semibold tracking-[-0.025em] text-white">{t(c.title)}</h3>
              <p className="mt-1 line-clamp-2 text-[12px] leading-4 text-muted">{t(c.desc)}</p>
              <div className="mt-3 flex flex-wrap gap-1">
                {c.tags.map((tag) => <span key={tag} className="rounded-full border border-line px-1.5 py-px text-[10px] text-muted">{t(tag)}</span>)}
              </div>
            </div>
          </a>
        ))}
      </motion.div>
    </div>
  );
}

/* ---------------- 10 ship ---------------- */
function Ship() {
  const t = useT();
  const orbs = [
    { c: "left-[18%] top-[6%] size-[220px]", d: "0s" },
    { c: "left-[55%] top-[22%] size-[180px]", d: "-4s" },
    { c: "left-[47%] top-[40%] size-[170px]", d: "-8s" },
    { c: "left-[24%] top-[60%] size-[140px]", d: "-2s" },
  ];
  return (
    <div>
      <motion.div {...reveal} className="mx-auto max-w-6xl px-6">
        <div className={headRow}>
          <div>
            <p className={eyebrow}>{t("Ship")}</p>
            <h2 className={`${h2} text-[30px] leading-[36px]`}>{t("Export code, not a heavy video")}</h2>
            <p className={`${lead} max-w-[560px]`}>{t("Drop any look into React, Webflow or plain HTML as a live backdrop. It stays crisp at every size, fills any shape, loops without a video file and runs entirely on your side.")}</p>
          </div>
          <a href="#" className={raised}>{t("Try it in the workbench")} <ArrowRight size={14} /></a>
        </div>
      </motion.div>
      <div className="mx-auto mt-11 max-w-6xl px-6">
        <motion.div {...reveal} className="live-bg h-[790px] rounded-[14px] border border-line max-md:h-[400px]">
          {orbs.map((o) => <span key={o.c} className={`orb ${o.c}`} style={{ animationDelay: o.d }} />)}
          <span className="grain" />
          <div className="absolute bottom-7 left-7 w-[446px] rounded-[14px] border border-white/15 bg-black/55 p-4 font-mono text-[12px] leading-[20px] text-frost backdrop-blur-[12px] max-md:inset-x-4 max-md:bottom-4 max-md:w-auto">
            <p>{'import { VeilBackdrop } from "./VeilBackdrop"'}</p>
            <p className="mt-4">{"<VeilBackdrop style={{ width: 480, height: 360 }} />"}</p>
          </div>
        </motion.div>
        <p className="mt-4 text-center text-[12px] text-muted">{t("The backdrop behind this card is the exported component running live, about 40 kb instead of a big video file.")}</p>
      </div>
    </div>
  );
}

/* ---------------- 11 pricing ---------------- */
const FREE_FEATURES = ["Every effect and every preset", "PNG export at preview size, unmarked", "Loop export with a small watermark", "Share links and the public gallery", "Keep up to 10 saved looks"];
const PRO_FEATURES = ["Everything in Free", "Embed a look as live code for React, Webflow and HTML", "Loops with no watermark", "Small, HD, 2K and 4K stills and loops", "Longer loops at 60 fps", "Unlimited saved looks", "Save node patches from the Lab", "Pro looks in the gallery", "Every Pro update that ships next"];

function Features({ items, t }: { items: string[]; t: T }) {
  return (
    <ul className="mt-6 space-y-3 text-[14px] text-frost/90">
      {items.map((f) => (
        <li key={f} className="flex gap-2.5"><Check size={14} className="mt-0.5 shrink-0 text-muted" />{t(f)}</li>
      ))}
    </ul>
  );
}

function Pricing() {
  const t = useT();
  const [yearly, setYearly] = useState(false);
  const tab = "flex h-8 w-[168px] max-[389px]:w-[calc(50vw-31px)] items-center justify-center rounded-full text-[14px] font-medium transition-colors duration-150";
  return (
    <div id="pricing" className="px-6 py-28 text-center">
      <motion.div {...reveal} className="mx-auto max-w-3xl">
        <div>
          <p className={eyebrow}>{t("Pricing")}</p>
          <h2 className={`${h2} mx-auto max-w-[400px] text-[36px] leading-[40px]`}>{t("Free to make. Pro to ship at any size.")}</h2>
          <p className="mx-auto mt-4 max-w-[460px] text-[18px] leading-[28px] text-muted">{t("Upgrade to remove the watermark and export Small, HD, 2K and 4K with longer loops.")}</p>
        </div>
        <div className="max-md:pb-[140px]">
          <div className="mx-auto mt-10 flex w-max items-center gap-1 rounded-full border border-line bg-white/5 p-1">
            <button onClick={() => setYearly(false)} className={`${tab} ${!yearly ? "bg-frost text-[#14171c]" : "text-muted"}`}>{t("Monthly")}</button>
            <button onClick={() => setYearly(true)} className={`${tab} gap-2 whitespace-nowrap ${yearly ? "bg-frost text-[#14171c]" : "text-muted"}`}>
              {t("Yearly")} <span className="rounded-full bg-white/10 px-1.5 text-[10px] font-semibold">{t("2 months free")}</span>
            </button>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-6 text-left max-md:grid-cols-1">
            <div className="flex flex-col rounded-[14px] border border-line bg-ink p-6">
              <p className="text-[14px] font-semibold text-frost">{t("Free")}</p>
              <p className="mt-2 flex items-baseline gap-1.5"><span className="font-display text-[30px] font-semibold text-white">$0</span><span className="text-[14px] text-muted">{t("forever")}</span></p>
              <p className="mt-2 text-[14px] text-muted">{t("The full workbench, yours to explore.")}</p>
              <Features items={FREE_FEATURES} t={t} />
              <a href="#" className={`${secondary} mt-auto justify-center max-md:mt-8`}>{t("Open workbench")}</a>
            </div>
            <div className="flex flex-col rounded-[14px] border border-[#e5e5e5]/60 bg-ink p-6">
              <div className="flex items-center justify-between">
                <p className="text-[14px] font-semibold text-frost">{t("Veilcast Pro")}</p>
                <span className="rounded-full border border-line px-2 py-0.5 text-[11px] text-muted">{t("Most picked")}</span>
              </div>
              <p className="mt-2 flex items-baseline gap-1.5">
                <span className="font-display text-[30px] font-semibold text-white">{yearly ? "$80" : "$8"}</span>
                <span className="text-[14px] text-muted">{t(yearly ? "per year" : "per month")}</span>
              </p>
              <p className="mt-2 text-[14px] text-muted">{t("Everything open. Cancel whenever.")}</p>
              <Features items={PRO_FEATURES} t={t} />
              <a href="#" className="mt-6 inline-flex h-8 items-center justify-center rounded-lg bg-[#e5e5e5] text-[12px] font-medium text-[#14171c] transition-colors duration-150 hover:bg-[#e5e5e5]/80">{t("Get Veilcast Pro")}</a>
            </div>
          </div>
          <p className="mt-8 inline-flex items-center gap-2 text-[12px] text-muted"><Lock size={13} />{t("Secure checkout, taxes handled for you")}</p>
        </div>
      </motion.div>
    </div>
  );
}

/* ---------------- 12 faq ---------------- */
const FAQS: [string, string][] = [
  ["What is free, and what needs Pro?", "You can open the workbench and try everything without an account. Exporting asks for a free account; free exports top out at preview size, unmarked for PNG and lightly watermarked for loops. Pro lifts the watermark, adds Small, HD, 2K and 4K output and allows longer loops at higher frame rates."],
  ["Can I use my exports in client work?", "Yes. Anything you export is yours for personal and paid projects. The only thing we ask is that you do not resell the files as stock."],
  ["Where do my photos end up?", "Rendering runs on your own device, so nothing is uploaded while you work. Saving a look stores it, along with any photo you used and a small preview, privately in your account so you can pick it up later."],
  ["Can a teammate edit my look?", "Save it, tap Share and switch on forking. The link opens a copy in their own workbench, photo included, while your version stays untouched. Turn the switch off and the link stops working right away."],
  ["Which loop formats can I export?", "MP4, WebM and GIF, all seamless. Free loops carry a small watermark at preview size; Pro removes it and adds every larger size."],
  ["Is there anything to install?", "No. Everything runs in the browser on your GPU. Open the workbench and start."],
  ["How is Pro billed?", "Monthly, or yearly with two months free. Pro follows your account to every device, and if you cancel you keep it until the paid period ends."],
];

function Faq() {
  const t = useT();
  return (
    <div className="mx-auto max-w-6xl px-6">
      <div className="grid grid-cols-[320px_1fr] gap-10 max-md:grid-cols-1">
        <motion.div {...reveal}>
          <p className={eyebrow}>{t("FAQ")}</p>
          <h2 className={`${h2} text-[36px] leading-[40px]`}>{t("Fair questions, straight answers.")}</h2>
        </motion.div>
        <motion.dl {...reveal} className="divide-y divide-line">
          {FAQS.map(([q, a], i) => (
            <div key={q} className={i === 0 ? "pb-5" : i === FAQS.length - 1 ? "pt-5" : "py-5"}>
              <dt className="text-[16px] font-medium text-frost">{t(q)}</dt>
              <dd className="mt-2 text-[14px] leading-[23px] text-muted">{t(a)}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </div>
  );
}

/* ---------------- 13 newsletter ---------------- */
function Newsletter() {
  const t = useT();
  return (
    <div className="mx-auto mt-28 max-w-6xl px-6 py-28 max-md:py-16">
      <motion.div {...reveal} className="relative flex h-[830px] items-end justify-center overflow-hidden rounded-[14px] border border-line max-md:h-[300px] max-[389px]:h-auto max-[389px]:min-h-[300px] max-[389px]:pt-10">
        <img src="https://picsum.photos/id/28/1600/1200" alt="" className="absolute inset-0 h-full w-full scale-110 object-cover blur-[18px] brightness-[.55] saturate-[.8]" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top,rgba(0,0,0,.85) 0%,rgba(0,0,0,.65) 50%,rgba(0,0,0,.4) 100%)" }} />
        <span className="grain" />
        <div className="relative mb-[90px] max-w-[460px] px-6 text-center max-md:mb-10 max-[389px]:min-w-0">
          <h2 className="display font-display text-[36px] font-semibold leading-[40px] tracking-[-0.02em] text-white">{t("Get the drop")}</h2>
          <p className="mt-4 text-[18px] leading-[28px] text-muted">{t("One short email when a new effect lands or a look is worth borrowing.")}</p>
          <form onSubmit={(e) => e.preventDefault()} className="mt-8 flex h-11 items-center gap-2 rounded-[12px] border border-line bg-black/80 p-1.5 pl-4">
            <input type="email" placeholder="you@example.com" className="min-w-0 flex-1 bg-transparent text-[14px] text-frost placeholder:text-muted focus:outline-none" />
            <button className={primary}>{t("Subscribe")} <ArrowRight size={14} /></button>
          </form>
          <p className="mt-4 text-[12px] text-muted">{t("A few emails a year. Leave with one click.")}</p>
        </div>
      </motion.div>
    </div>
  );
}

/* ---------------- 14 final cta ---------------- */
function FinalCta() {
  const t = useT();
  return (
    <motion.div {...reveal} className="px-6 py-[116px] text-center max-md:py-20">
      <h2 className="display mx-auto max-w-[560px] font-display text-[48px] font-semibold leading-[50px] tracking-[-0.02em] text-white max-md:text-[32px] max-md:leading-[36px]">{t("Your next texture is one drag away.")}</h2>
      <p className="mt-5 text-[18px] leading-[28px] text-muted">{t("Open the workbench and make a backdrop nobody else ships.")}</p>
      <div className="mt-9 flex justify-center gap-3">
        <a href="#" className={primary}>{t("Open workbench")} <ArrowRight size={14} /></a>
        <a href="#pricing" className={secondary}>{t("See pricing")}</a>
      </div>
      <p className="mt-6 text-[12px] text-muted">{t("Free for personal and client work.")}</p>
    </motion.div>
  );
}

/* ---------------- 15 footer ---------------- */
const FOOTER_COLS: [string, string[]][] = [
  ["Product", ["Workbench", "Looks", "Lab", "Changelog", "Pricing"]],
  ["Help", ["About", "Docs", "Support", "Privacy", "Terms"]],
  ["Elsewhere", ["Instagram", "X / Twitter"]],
];

function Footer() {
  const t = useT();
  return (
    <footer className="sticky bottom-0 z-0 overflow-hidden bg-ink max-lg:relative">
      <img src="https://picsum.photos/id/28/1600/600" alt="" className="absolute left-[-3.5%] top-0 h-full w-[107%] max-w-none object-cover opacity-40 blur-[40px] saturate-[.7]" />
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative mx-auto flex max-w-6xl flex-col px-6 pb-6 pt-[130px] max-md:pt-16">
        <div className="flex gap-2 max-lg:flex-col max-lg:gap-12">
          <div className="flex-1">
            <Logo size="text-[28px]" />
            <p className="mt-4 max-w-[320px] text-[14px] leading-5 text-muted">{t("Original textures and seamless loops, made right in your browser.")}</p>
            <p className="mt-6 text-[12px] font-medium text-muted">{t("Product news and new looks")}</p>
            <form onSubmit={(e) => e.preventDefault()} className="mt-3 flex max-w-[320px] gap-2">
              <input type="email" placeholder="you@example.com" className="h-8 min-w-0 flex-1 rounded-lg border border-line bg-black/60 px-3 text-[12px] text-frost placeholder:text-muted focus:outline-none" />
              <button className="inline-flex h-8 items-center rounded-lg bg-[#e5e5e5] px-2.5 text-[12px] font-medium text-[#14171c] transition-colors duration-150 hover:bg-[#e5e5e5]/80">{t("Subscribe")}</button>
            </form>
          </div>
          <div className="flex flex-1 justify-end gap-[120px] max-lg:justify-start max-md:grid max-md:grid-cols-2 max-md:gap-0 max-md:gap-y-10">
            {FOOTER_COLS.map(([head, links]) => (
              <div key={head}>
                <p className="text-[12px] font-medium text-muted">{t(head)}</p>
                <ul className="mt-5 space-y-3 text-[14px] text-frost/90">
                  {links.map((l) => <li key={l}><a href="#" className="hover:text-white">{t(l)}</a></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-[120px] flex justify-between text-[12px] text-muted max-md:mt-14 max-md:flex-col max-md:items-center max-md:gap-2">
          <p>{t("© 2026 Veilcast · made by Mira Okafor")}</p>
          <p>{t("Renders on your GPU")}</p>
        </div>
      </div>
    </footer>
  );
}

/* ---------------- app ---------------- */
export default function App() {
  const [lang, setLangState] = useState<Lang>(() => {
    try { return localStorage.getItem("lang") === "zh" ? "zh" : "en"; } catch { return "en"; }
  });
  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("lang", l); } catch { /* storage blocked */ }
  };
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh" ? ZH["Veilcast · Texture Workbench"] : "Veilcast · Texture Workbench";
  }, [lang]);

  useEffect(() => {
    const lenis = new Lenis();
    let id = 0;
    const raf = (time: number) => { lenis.raf(time); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); };
  }, []);

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <Nav />
      <main className="relative z-10 bg-ink">
        <Hero />
        <Workbench />
        <Lab />
        <Looks />
        <Ship />
        <Pricing />
        <Faq />
        <Newsletter />
        <FinalCta />
      </main>
      <Footer />
    </LangContext.Provider>
  );
}
