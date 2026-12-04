Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a hanging black tab navbar for a Mac clipboard app, centered on a blue gradient stage, with an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Noto+Sans+SC:wght@400;500;600&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-bar: #000000;
  --color-cta: #ffffff;
  --color-cta-hover: #e3e3e3;
  --color-burger: #757575;
  --color-filler: #ffffff;
}
html { background: #ffffff; color: #000000; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
```

2. Custom CSS Effects:
Add this exact CSS for the stage, the fixed dock, the hanging tab corners, the links, the CTA, the burger and the language pill:
```css
.stage {
  background: linear-gradient(180deg, #1a33b8 0%, #0670ef 22%, #3aa8ff 50%, #8cd9ff 82%, #a2dffc 100%);
}
.stage-glow { position: absolute; filter: blur(40px); pointer-events: none; }
.nav-dock {
  position: fixed; top: 0; left: 50%; z-index: 50;
  width: 710px; max-width: calc(100% - 40px);
  transform: translate(-50%, var(--dock, 0px));
}
.nav-dock.dock-ease { transition: transform 300ms ease; }
.tab::before, .tab::after {
  content: ""; position: absolute; top: 0; width: 20px; height: 20px; pointer-events: none;
}
.tab::before { left: -20px; background: radial-gradient(circle at 0 100%, transparent 19.5px, #000 20px); }
.tab::after { right: -20px; background: radial-gradient(circle at 100% 100%, transparent 19.5px, #000 20px); }
.nav-link { color: #ffffff; transition: color 250ms ease; }
.nav-link:hover { color: rgba(255, 255, 255, 0.8); }
.cta { background: #ffffff; transition: background-color 250ms ease; }
.cta:hover { background: #e3e3e3; }
.burger span { position: absolute; left: 10px; width: 20px; height: 2px; border-radius: 10px; background: #757575; transition: transform 250ms ease, opacity 250ms ease; }
.burger span:nth-child(1) { top: 12px; }
.burger span:nth-child(2) { top: 19px; }
.burger span:nth-child(3) { top: 26px; }
.burger[aria-expanded="true"] span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.burger[aria-expanded="true"] span:nth-child(2) { opacity: 0; }
.burger[aria-expanded="true"] span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
.menu-in { animation: menuIn 250ms ease both; }
@keyframes menuIn { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
.lang-pill { border: 1px solid rgba(255, 255, 255, 0.5); background: rgba(255, 255, 255, 0.12); overflow: hidden; }
.lang-btn { color: rgba(255, 255, 255, 0.85); transition: background-color 200ms ease, color 200ms ease; }
.lang-btn[aria-pressed="true"] { background: rgba(255, 255, 255, 0.92); color: #0b2fb8; }
@media (prefers-reduced-motion: reduce) { .nav-dock.dock-ease, .menu-in, .nav-link, .cta, .burger span { transition: none; animation: none; } }
```

3. Main App Structure (`App.tsx`):
- The page is a preview stage for the navbar. Render, in this order: the dock `<div className="nav-dock">` holding the `<nav>` (sections 4–5), the stage `<div data-s2t-ignore>` and the filler `<div data-s2t-ignore>`.
- Stage: `<div data-s2t-ignore className="stage relative min-h-screen overflow-hidden">` containing two glows and the language pill (section 6). Glow 1: `<span className="stage-glow" style={{ width: 640, height: 420, left: "4%", top: "12%", background: "radial-gradient(closest-side, rgba(120, 210, 255, 0.55), rgba(120, 210, 255, 0))" }} />`. Glow 2: `<span className="stage-glow" style={{ width: 580, height: 400, right: "2%", top: "48%", background: "radial-gradient(closest-side, rgba(255, 255, 255, 0.45), rgba(255, 255, 255, 0))" }} />`. No text, no images.
- Filler: `<div data-s2t-ignore className="h-[80vh] bg-filler" aria-hidden="true" />` so the page scrolls.
- Dock position (fixed, like the original): the bar starts in the exact center of the first screen and docks to the top as you scroll, then stays fixed at `top: 0`. Compute `--dock` on load, on resize and on every scroll: `dock = max(0, innerHeight / 2 - closedNavHeight / 2 - scrollY)` where `closedNavHeight` is 53 at ≥ 810px and 50 below; set it with `dockEl.style.setProperty("--dock", dock + "px")`. While the mobile menu is open, force `dock = 0`. When the menu opens or closes, add `dock-ease` to the dock, and remove it 320ms later (no easing while scrolling).
- No entrance animation and no scroll reveal on the nav. The nav does not change on scroll.
- Keep `lang` and `menuOpen` state in `App`.

4. Desktop nav (≥ 810px):
- `<nav aria-label="Primary" className="tab relative bg-bar rounded-b-[18px] p-[10px] max-[809px]:px-[10px] max-[809px]:py-[5px]">` — square top corners, 18px bottom corners, the `.tab` pseudo-elements draw the inverse 20px top curves outside both edges.
- Row: `<div className="flex items-center justify-between gap-[40px] h-[33px] max-[809px]:h-[40px]">`.
- Logo: `<a href="#" aria-label="Clipnest home" className="flex items-center gap-[10px] shrink-0">` with the app icon (section 7) and `<span className="text-white text-[16px] font-semibold tracking-[-0.32px] leading-none">Clipnest</span>`.
- Links: `<ul className="hidden min-[810px]:flex items-center gap-[20px] opacity-60">`, each `<li><a href="#" className="nav-link text-[14px] font-medium tracking-[-0.28px] whitespace-nowrap">…</a></li>`, in this order: `Features`, `Shelf`, `Changelog`, `Recorder`, `Help`, `Pricing`.
- CTA: `<a href="#" className="cta hidden min-[810px]:inline-flex items-center gap-[6px] h-[33px] px-[16px] rounded-[8px] text-black text-[12px] font-semibold whitespace-nowrap">` with lucide `Download` (size 13, strokeWidth 2.5) then `Get the app`.
- Hover: links color `#fff → rgba(255,255,255,0.8)` in 250ms (the 60% list opacity stays, so links dim on hover); CTA background `#fff → #e3e3e3` in 250ms. No underline, no shadow.

5. Mobile nav (< 810px):
- Same `<nav>`, width `calc(100% - 40px)` (from the dock), height 50px closed, padding `5px 10px`.
- Right side of the row: `<button type="button" aria-label="Toggle menu" aria-expanded={menuOpen} className="burger relative w-10 h-10 min-[810px]:hidden">` with three `<span />` bars (20×2, `#757575`, 10px radius, at top 12 / 19 / 26px). Open state turns them into an X (rotate ±45°, middle bar fades), 250ms.
- Open menu: the nav grows in place. Below the row render `<div className="menu-in min-[810px]:hidden pt-[49px] pb-[5px]">` (render only when `menuOpen`):
  - `<ul className="flex flex-col gap-[30px] pl-[30px] opacity-60">` with the same six links, each `<a className="nav-link block text-[24px] leading-[29px] font-normal tracking-[-0.48px]">`.
  - Then `<a href="#" className="cta mt-[51px] flex items-center justify-center gap-[6px] h-[33px] w-full rounded-[8px] text-black text-[12px] font-semibold">` with `Download` icon and `Get the app`.
- Clicking any menu link closes the menu.

6. Language (EN / 中文):
- Pill in the top-right corner of the stage: `<div role="group" aria-label="Language" className="lang-pill absolute top-5 right-5 z-10 flex items-center rounded-full">` with two flush buttons (no radius of their own; the pill's `overflow: hidden` clips the active half into a half-capsule) `<button type="button" data-lang="en" aria-pressed={lang === "en"} className="lang-btn h-[28px] px-[12px] text-[12px] font-medium">EN</button>` and the same with `data-lang="zh"` and `中文`. Active: `rgba(255,255,255,.92)` background and `#0b2fb8` text; inactive: transparent, white 85% text.
- Default `en`. Save the choice in `localStorage.lang` (wrap read/write in try/catch) and set `<html lang>` to `en` or `zh-CN`.
- `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string and aria-label goes through `t()`. Chinese font is Noto Sans SC (in the font stack). In Chinese all `tracking-*` letter-spacing is reset to 0.
- The Chinese dictionary must be exactly this:
```json
{
  "Clipnest home": "Clipnest 首页",
  "Primary": "主导航",
  "Features": "功能",
  "Shelf": "收纳架",
  "Changelog": "更新日志",
  "Recorder": "录屏",
  "Help": "帮助",
  "Pricing": "价格",
  "Get the app": "下载应用",
  "Toggle menu": "展开或收起菜单",
  "Language": "语言"
}
```

7. App icon (CSS gradient square + inline SVG glyph):
`<span className="app-icon relative grid place-items-center w-[30px] h-[30px] rounded-[8px] shrink-0" aria-hidden="true">` with this CSS:
```css
.app-icon { background: linear-gradient(180deg, #7cc4ff 0%, #2f6bff 45%, #0a2fe6 100%); box-shadow: none; }
```
and inside it this SVG (a clipboard card: one wide bar on top, two text lines below):
```html
<svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
  <rect x="0" y="0" width="22" height="7" rx="3.5" fill="#ffffff" fill-opacity="0.92"/>
  <rect x="4" y="11" width="14" height="2.4" rx="1.2" fill="#ffffff" fill-opacity="0.75"/>
  <rect x="4" y="16" width="9" height="2.4" rx="1.2" fill="#ffffff" fill-opacity="0.55"/>
</svg>
```
(In JSX use `fillOpacity`.)

8. Design Constraints:
- No box-shadow, no border and no backdrop blur on the nav; it is a flat `#000` tab.
- Do not round the top corners of the nav; only the bottom corners (18px) and the inverse top curves (20px).
- Do not color the links or underline them; no color other than white and black inside the bar except the app icon gradient.
- The CTA is an 8px-radius rectangle, not a pill; there is only one CTA.
- No change of the nav on scroll (no shrink, no color change) and no entrance animation.
- No photos, videos or hero text on the stage.
