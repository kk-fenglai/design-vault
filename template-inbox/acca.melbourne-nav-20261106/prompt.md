Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a full-height sky-blue sidebar nav for an art institute, shown as a centered fixed panel, with an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Albert+Sans:wght@400;600&family=Noto+Sans+SC:wght@400;600&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Albert Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-stage: #56a9d2;
  --color-filler: #4f9fc8;
  --color-ink: #043c59;
  --color-line: rgba(4, 60, 89, 0.22);
  --color-mark: rgba(4, 60, 89, 0.35);
}
html { background: #56a9d2; color: #043c59; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
body { font-size: 16px; }
@media (min-width: 768px) { body { font-size: 20.8px; } }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
```

2. Custom CSS Effects:
Add this exact CSS for the panel, the search placeholder, the language buttons, the stage corner marks and the mobile drop-downs:
```css
.side-panel {
  position: fixed; top: 50%; left: 50%; z-index: 30;
  transform: translate(-50%, -50%);
  width: 250px; height: min(900px, calc(100vh - 48px));
  background: #56a9d2;
  box-shadow: none;
  outline: 1px solid rgba(4, 60, 89, 0.22);
}
.search-input::placeholder { color: rgba(0, 0, 0, 0.3); opacity: 1; }
.lang-btn { opacity: 0.45; transition: opacity 150ms ease; }
.lang-btn:hover { opacity: 0.7; }
.lang-btn[aria-pressed="true"] { opacity: 1; text-decoration: underline; text-decoration-thickness: 1.5px; text-underline-offset: 4px; }
.stage-mark { position: absolute; width: 28px; height: 28px; border-color: rgba(4, 60, 89, 0.35); border-style: solid; border-width: 0; }
@media (max-width: 767px) { .stage-mark.is-top { top: 72px !important; } }
.drop { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 300ms ease; }
.drop[data-open="true"] { grid-template-rows: 1fr; }
.drop > div { overflow: hidden; }
@media (prefers-reduced-motion: reduce) { .drop, .lang-btn { transition: none; } }
```

3. Main App Structure (`App.tsx`):
- The page is a preview stage for the nav. Render, in this order: the desktop `<header>` (section 4), the mobile `<header>` (section 5), a stage `<div data-s2t-ignore>` and a filler `<div data-s2t-ignore>`.
- Stage: `<div data-s2t-ignore className="relative min-h-screen bg-stage" aria-hidden="true">` holding only four corner marks, each a `<span className="stage-mark">` placed 32px from the stage corners: top-left `style={{top:32,left:32,borderTopWidth:1.5,borderLeftWidth:1.5}}`, top-right `top:32,right:32` with top + right borders, bottom-left `bottom:32,left:32` with bottom + left borders, bottom-right `bottom:32,right:32` with bottom + right borders. The two top marks also get the class `is-top` (`className="stage-mark is-top"`) so they clear the 48px mobile bar. No text, no images.
- Filler: `<div data-s2t-ignore className="h-[80vh] bg-filler" aria-hidden="true" />`. It exists so the page scrolls and the panel visibly stays fixed.
- No external images or videos. No entrance animation, no scroll reveal.
- Keep `lang`, `menuOpen` and `searchOpen` state in `App`.

4. Desktop sidebar (`<header>`, visible from 768px):
- `<header className="side-panel hidden md:flex flex-col gap-[20.8px] overflow-auto pt-[15.6px] pb-[15.6px] pl-[15.6px] pr-0 text-ink text-[20.8px] leading-[24.96px]">`.
- Brand block: `<a href="#" aria-label="Kestrel home" className="flex flex-col gap-[7.8px]">` containing the wordmark SVG at `width="67" height="27"` (section 7) and `<div className="font-semibold">` with four lines separated by `<br />`: `Kestrel` / `Institute for` / `Recent` / `Art`.
- `<nav aria-label="Primary" className="flex-1 flex flex-col">` with groups. Each group is `<ul className="max-w-[7rem] mb-[20.8px]">`, each item `<li><a href="#" className="whitespace-nowrap hover:opacity-70 transition-opacity duration-150">…</a></li>`:
  - Group 1: `Programme`, `Current Shows`, `Learning`, `Online Room`
  - Group 2: `Listening`, `Films`, `Books & Prints`, `Artist Index`
  - Group 3: `Plan a Visit`, `Accessibility`, `Our Story`, `Store`, `Give`, `Spaces to Hire`
  - Group 4: `Newsletter`
  - Then the language switch (section 6, desktop variant) as the last child of the nav.
- Bottom block `<div className="flex flex-col">`:
  - Search: `<form role="search" className="relative mb-[20.8px] rounded-[2.6px]" onSubmit={e => e.preventDefault()}>` with `<button type="submit" aria-label="Submit search" className="absolute left-0 top-[4px] w-[20.8px] h-[20.8px] hover:opacity-70 transition-opacity duration-150">` holding lucide `Search` at size 18, strokeWidth 2; and `<input type="search" placeholder="Search Kestrel" className="search-input w-full bg-transparent rounded-[2.6px] py-[2.6px] pr-[5.2px] pl-[31.2px] text-[20.8px] leading-[24.96px] outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-ink" />`.
  - Hours: `<p>Open Wed–Sun<br />11am–6pm</p>`.
- Hover on every link and the search button: opacity 1 → 0.7, 150ms. No colour, underline or background change.

5. Mobile bar (`<header>`, below 768px):
- `<header className="md:hidden fixed top-0 inset-x-0 z-30 bg-stage text-ink text-[16px] leading-[20px]">`.
- Bar: `<div className="relative mx-3 h-12 flex items-center justify-between border-b-2 border-ink">`:
  - Left: `<button aria-label="Open menu" aria-expanded={menuOpen} aria-controls="m-menu" className="hover:opacity-70 transition-opacity duration-150">` with two spans, `Menu` (shown when closed) and `Close` (shown when open), toggled with the `hidden` class.
  - Center: `<a href="#" aria-label="Kestrel home" className="absolute left-1/2 -translate-x-1/2">` with the wordmark SVG at `className="h-5 w-auto"`.
  - Right: `<div className="flex items-center gap-3">` with the language switch (mobile variant) and `<button aria-label="Search" aria-expanded={searchOpen} className="hover:opacity-70 transition-opacity duration-150">` holding lucide `Search` at size 18. Opening one drop-down closes the other.
- Search drop-down: `<div className="drop mx-3" data-open={searchOpen}><div><form role="search" className="relative py-3 border-b-2 border-ink">` with the same icon + input as desktop but `text-[18px]`, icon `top-[16px]`, input `pl-[28px]`.
- Menu drop-down: `<div id="m-menu" className="drop mx-3" data-open={menuOpen}><div><div className="py-3 border-b-2 border-ink text-[18px] leading-[1.5]">` with the same four groups (each `<ul className="mb-4">`) and then `<p>Open Wed–Sun<br />11am–6pm</p>`.

6. Language (EN / 中文):
- Markup: `<div role="group" aria-label="Language" className="flex items-center gap-[6px]">` with `<button data-lang="en" aria-pressed className="lang-btn">EN</button>`, `<span aria-hidden="true" className="opacity-[0.45]">/</span>`, `<button data-lang="zh" aria-pressed className="lang-btn">中文</button>`. Desktop variant uses `text-[20.8px]`, mobile variant `text-[16px]`. Same ink colour; active button is full opacity with a 1.5px underline (offset 4px), inactive is 0.45 opacity.
- Default language is `en`. Save the choice in `localStorage.lang` (wrap reads and writes in try/catch) and set `<html lang>` to `en` or `zh-CN`.
- All copy goes through `t(s) => lang === "zh" ? ZH[s] ?? s : s` (from a `LangContext` with `{ lang, setLang }` and a `useT()` hook). Brand name `Kestrel` stays in English.
- The Chinese dictionary must be exactly this:
```json
{
  "Kestrel Institute for Recent Art": "Kestrel 当代艺术研究院",
  "Institute for": "当代",
  "Recent": "艺术",
  "Art": "研究院",
  "Programme": "节目单",
  "Current Shows": "正在展出",
  "Learning": "学习",
  "Online Room": "线上展厅",
  "Listening": "收听",
  "Films": "影像",
  "Books & Prints": "图书与版画",
  "Artist Index": "艺术家索引",
  "Plan a Visit": "参观指南",
  "Accessibility": "无障碍",
  "Our Story": "关于我们",
  "Store": "商店",
  "Give": "支持我们",
  "Spaces to Hire": "场地租用",
  "Newsletter": "订阅通讯",
  "Search Kestrel": "搜索 Kestrel",
  "Open Wed–Sun": "周三至周日开放",
  "11am–6pm": "11:00–18:00",
  "Menu": "菜单",
  "Close": "关闭",
  "Open menu": "打开菜单",
  "Search": "搜索",
  "Submit search": "提交搜索",
  "Language": "语言",
  "Kestrel home": "Kestrel 首页",
  "Primary": "主导航",
  "Kestrel · Sidebar Nav": "Kestrel · 侧栏导航"
}
```

7. Wordmark (lowercase "kira", must be exactly this SVG):
```html
<svg viewBox="0 0 67 27" fill="none" stroke="currentColor" stroke-width="5.5" aria-hidden="true">
  <path d="M2.75 0V27M2.75 19.5L14.5 8.5M7.6 15L15.5 27"/>
  <path d="M19.5 2.75H25M22.25 8.5V27"/>
  <path d="M31.25 8.5V27M31.25 16.5Q31.25 11 36.75 11H42.5"/>
  <path d="M63.5 8.5V27M63.5 16.5Q63.5 11 58 11H51.5Q46 11 46 16.5V19Q46 24.25 51.5 24.25H58Q63.5 24.25 63.5 19"/>
</svg>
```

8. Animation:
- Entrance: none. Scroll reveal: none.
- Hover: links, search buttons and the Menu button go to opacity 0.7 over 150ms.
- Mobile drop-downs: `grid-template-rows` 0fr → 1fr over 300ms ease.
- The desktop panel is `position: fixed` and stays centered while the page scrolls.

9. Design Constraints:
- Do not use shadows, gradients, rounded corners on the panel, or background fills on hover.
- Do not add group headings, icons next to links, dividers between desktop groups, or a hamburger icon; spacing alone separates groups and the mobile trigger is the word `Menu`.
- Do not use more than one font size inside the desktop panel (20.8px); weight 600 is used only for the four-line full name.
- Do not introduce a second hue; every text, line and mark uses #043c59 (or its alpha versions) on #56a9d2.
