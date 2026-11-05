Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a floating black monospace nav with a checker-textured frame, a scrolling ticker strip, a pinging orange dot and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Geist:wght@400;500&family=Geist+Mono:wght@400&family=Noto+Sans+SC:wght@400;500&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Geist", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Geist Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-stage: #f1eee7;
  --color-filler: #232323;
  --color-frame: #000000;
  --color-panel: #232323;
  --color-ticker: #dedede;
  --color-ink: #232323;
  --color-accent: #ff9100;
}
html { background: #f1eee7; color: #232323; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
```

2. Custom CSS Effects:
Add this exact CSS for the frame texture, the stage, the ticker, the status ping and the letter roll:
```css
.nav-frame {
  background-color: #000;
  background-image: repeating-conic-gradient(rgba(255,255,255,.22) 0% 25%, transparent 0% 50%);
  background-size: 4px 4px;
  box-shadow: 0 0 0 1px #000, 0 10px 15px -3px rgba(0,0,0,.1), 0 4px 6px -4px rgba(0,0,0,.1);
}
.stage-dots {
  background-color: #f1eee7;
  background-image: radial-gradient(rgba(35,35,35,.16) 1px, transparent 1.3px);
  background-size: 24px 24px;
  transition: background-color .4s ease;
}
.stage-dots[data-theme="dark"] { background-color: #232323; background-image: radial-gradient(rgba(255,255,255,.14) 1px, transparent 1.3px); }
@keyframes ticker-x { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.ticker-track { display: flex; width: max-content; animation: ticker-x var(--ticker-dur, 14.76s) linear infinite; }
@keyframes status-ping { 75%, 100% { transform: scale(2.5); opacity: 0; } }
.status-ping { animation: status-ping 1.8s cubic-bezier(0, 0, .2, 1) infinite; }
.roll-col { display: flex; flex-direction: column; transition: transform .52s cubic-bezier(.23, 1, .32, 1); }
.roll-link:hover .roll-col, .roll-link:focus-visible .roll-col { transform: translateY(-80%); }
@media (prefers-reduced-motion: reduce) {
  .ticker-track, .status-ping { animation: none; }
  .roll-col { transition: none; }
  .roll-link:hover .roll-col { transform: none; }
}
```

3. Main App Structure (`App.tsx`):
- The page is a preview stage for the nav. Render, in this order: the `<header>` (section 4), a stage `<div data-s2t-ignore>` and a filler `<div data-s2t-ignore>`.
- Stage: `<div data-s2t-ignore data-theme={theme} className="stage-dots min-h-screen">` with no content (no hero copy, no images).
- Filler: `<div data-s2t-ignore className="h-screen bg-filler" />` (when `theme === "dark"` use `bg-stage` instead).
- No external images or videos.
- Keep `theme` state (`"light"` default) in `App`; the corner tile toggles it.

4. The Navigation (`<header>`):
- Container: `<header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center p-2 lg:p-4">`. The header itself stays fixed at the top (header box: 108px tall on desktop, 82px on mobile).
- Stage centering + stick: the inner `<nav>` gets `style={{ transform: \`translateY(${drop}px)\` }}` where `drop = Math.max(0, window.innerHeight / 2 - navHeight / 2 - headerPaddingTop - window.scrollY)` (`headerPaddingTop` is 16 on `lg`, 8 below), recomputed on `scroll` and `resize` with `requestAnimationFrame`. At load the nav sits in the vertical centre of the stage; scrolling moves it up 1:1 with the page until it reaches the top and then stays there (the same result as `position: sticky; top: 0`). No transition on this transform.
- Frame: `<nav className="pointer-events-auto nav-frame rounded-[8px] p-[6px] lg:p-2">`
- Panel inside the frame: `flex flex-col gap-1 rounded-[4px] bg-panel p-1 ring-1 ring-white/10`
- Animation: enter none; scroll reveal none; scroll does not change the nav's size or colours. Hover roll and loops are described per element below.
- Desktop row (`hidden lg:flex`): `<ul className="relative flex items-center font-mono text-[13.75px] uppercase">`
  - Logo `<li className="mr-1">`: `<a href="#" aria-label="Quillstack home" className="flex size-[30px] items-center text-white">` with this exact SVG (`size-[30px]`):
    ```html
    <svg viewBox="0 0 30 30" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><path d="M2 6Q5 5 6 2"/><path d="M2 10Q8 8 10 2" stroke-dasharray="5 1.6"/><path d="M2 14Q10 11 14 2"/><path d="M2 18Q12 14 18 2" stroke-dasharray="7 1.6"/><path d="M2 22Q14 16 22 2"/><path d="M2 26Q16 19 26 2" stroke-dasharray="9 1.6"/><path d="M6 28Q18 22 28 6"/><path d="M10 28Q20 24 28 10" stroke-dasharray="7 1.6"/><path d="M14 28Q22 26 28 14"/><path d="M18 28Q24 27 28 18" stroke-dasharray="4 1.6"/><path d="M22 28Q26 28 28 22"/></svg>
    ```
  - Six links, each `<li className="relative shrink-0">` with `<a href="#" className="roll-link relative z-[1] flex h-[30px] items-center whitespace-nowrap px-3 text-white/55 transition-colors duration-300 hover:text-white">`, labels exactly: "Toolkit", "Source", "Gallery", "Pricing", "Help", "Journal". The active link (see scroll-spy) also gets `text-white`.
  - Letter roll on each label: render the label as one `<span className="sr-only">` plus an `aria-hidden` row of letters. Each letter is `<span className="relative inline-block h-[1.25em] overflow-hidden align-baseline leading-[1.25em]">` holding `<span className="roll-col" style={{ transitionDelay: \`${i * 28}ms\` }}>` with five stacked rows: the letter, three random glyphs from `"0123456789#/+*%&"`, and the letter again. Spaces render as a fixed `w-[0.6em]` blank. On hover the column moves `translateY(-80%)` (0.52s `cubic-bezier(.23,1,.32,1)`, 28ms stagger per letter), so each letter flickers through glyphs and lands on itself.
  - Status dot on "Pricing" only: inside its `<li>` add `<span className="pointer-events-none absolute right-1.5 top-1.5 flex size-1.5"><span className="status-ping absolute inline-flex size-full rounded-full bg-accent" /><span className="relative inline-flex size-1.5 rounded-full bg-accent" /></span>`.
  - Scroll-spy pill: first child of the `<ul>`: `<span aria-hidden className="absolute left-0 top-0 h-[30px] rounded-[2px] bg-white/10 ring-1 ring-white/10 transition-[transform,width,opacity] duration-300">`, positioned under the active link (`transform: translateX(link.offsetLeft)`, `width: link.offsetWidth`), `opacity-0` when there is no active link. Active index: `-1` while the nav is still moving (`drop > 0`); once it is stuck, `Math.min(5, Math.floor(progress * 6))` where `progress = (scrollY - stickPoint) / (maxScroll - stickPoint)`. Clicking a link (`preventDefault`) makes it active.
  - Language switch `<li className="ml-2">` (see section 6).
- Mobile row (`flex lg:hidden`, `items-center font-mono text-[12px]`):
  - Logo link with the same SVG at `size-6`.
  - `<button type="button" aria-label="Toggle menu" aria-expanded={open} className="group flex flex-1 items-center justify-between gap-6 pl-3 text-white">` containing only `<span>Menu</span>` (sentence case).
  - Then the language switch in a `<div className="ml-3">` (see section 6).
  - Last, a second toggle for the same state: `<button type="button" aria-hidden tabIndex={-1} className="relative ml-2 grid size-6 shrink-0 place-items-center rounded-[2px] bg-white/10 text-white transition-colors hover:bg-white/20">` with two lines: `<span className="h-px w-2.5 bg-current" />` and `<span className="absolute h-2.5 w-px bg-current transition-transform duration-300" />`; the vertical line gets `rotate-90 scale-y-0` when open (plus → minus).
- Mobile open panel (`lg:hidden`): `<motion.ul initial={false} animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }} transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }} className="overflow-hidden font-mono text-[12px] uppercase">` with a first `<li className="mb-1 mt-1 h-px bg-white/10" />` and the six links as `<a className="flex h-[27px] items-center gap-3 text-white/55 transition-colors hover:text-white">`; "Pricing" gets a trailing `<span className="size-1.5 rounded-full bg-accent" />`.
- Ticker strip (both breakpoints, last child of the panel): `<div className="relative h-[18px] w-0 min-w-full overflow-hidden rounded-[2px] bg-ticker font-mono text-[12px] uppercase leading-[18px] text-ink">` with a `ticker-track` that holds two identical groups; each group has four `<span className="whitespace-nowrap px-[18px]">Version 2 ships with docs search</span>`. Set `--ticker-dur` to `groupWidth / 40` seconds (≈40px per second) after measuring the first group, so it reads at the same speed at every width. `w-0 min-w-full` keeps the strip from widening the panel: the frame width comes from the link row.

5. The Corner Tile (inside the header, separate from the nav frame):
- `<button aria-label="Switch stage theme" onClick={toggleTheme} className="pointer-events-auto absolute right-2 top-2 aspect-video h-[44px] overflow-visible bg-panel ring-1 ring-white/15 transition-[filter] duration-300 hover:brightness-125 lg:right-4 lg:top-4 lg:h-[52px]">`
- Contents (all `absolute`): three bars `left-[14%] top-[30%] h-[3px] w-[48%] bg-white/50`, `left-[14%] top-[40%] h-[3px] w-[36%] bg-white/35`, `left-[34%] top-[62%] h-[3px] w-[20%] bg-white/35`; bottom half `inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent to-accent/20`; baseline `inset-x-0 bottom-0 h-px bg-accent`; two dots `-bottom-[2px] -left-[2px] size-1 rounded-full bg-accent` and `-bottom-[2px] -right-[2px] size-1 rounded-full bg-accent`.
- Animation: hover `brightness-125` 0.3s; no other motion.

6. Language (EN / 中文):
- Switch: `<div role="group" aria-label="Language" className="flex items-center gap-0.5">` with two buttons `<button data-lang="en">EN</button>` and `<button data-lang="zh">中文</button>`, each `h-[22px] rounded-[4px] px-2 font-mono text-[12px] uppercase transition-colors duration-300`; active `bg-ticker text-ink`, inactive `text-white/55 hover:text-white`; active one has `aria-pressed="true"`. Visible on desktop (in the link row) and on mobile (in the top row).
- Default `en`; store the choice in `localStorage.lang` (wrap reads and writes in try/catch); set `<html lang>` to `en` / `zh-CN` on change.
- `LangContext` holds `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string and aria-label goes through `t()`. Rebuild the letter-roll letters from `t(label)`.
- The Chinese dictionary must be exactly this:
```json
{
  "Toolkit": "工具包",
  "Source": "源码",
  "Gallery": "案例",
  "Pricing": "价格",
  "Help": "帮助",
  "Journal": "日志",
  "Menu": "菜单",
  "Toggle menu": "展开或收起菜单",
  "Quillstack home": "Quillstack 首页",
  "Switch stage theme": "切换舞台主题",
  "Language": "语言",
  "Version 2 ships with docs search": "第 2 版内置文档搜索",
  "Quillstack · Ticker Nav": "Quillstack · 跑马灯导航"
}
```

7. Responsive Notes:
- `lg` and up: frame is centered (`justify-center`, same as mobile), padding 8px, panel row = logo + six links + switch; frame ≈ 600px wide × 76px tall.
- Below `lg`: frame is centered horizontally at `p-2` (vertically centered on the stage, centered at the top once stuck), padding 6px; row = logo + "Menu" + switch + plus square; links collapse into the expandable list; the corner tile shrinks to `h-[44px]` at top-right.
- Respect `prefers-reduced-motion`: ticker and ping stop, letter roll disabled.

8. Design Constraints (do not deviate):
- Use exactly these colors: #f1eee7, #232323, #000000, #dedede, #ff9100, white at 100% / 55% / 50% / 35% / 20% / 15% / 10%. Do not introduce other colors.
- #ff9100 appears only on the Pricing dot and the corner tile; do not use it for text, links or buttons.
- Do not add backdrop blur or translucency to the frame; it is solid black with the 4px checker texture.
- Do not change the nav's size, colours or shadow on scroll; only the scroll-spy pill and the stage-centering transform move.
- Every nav label is uppercase Geist Mono 400; do not use other weights or the sans font inside the nav (only "Menu" is sentence case).
- Radii are 8px (frame), 4px (panel, language buttons), 2px (ticker, pill, mobile square) and full only for the dots; the corner tile has square corners; do not add other radii.
- Do not add a CTA button, search field, badges, icons or copy beyond those listed.
