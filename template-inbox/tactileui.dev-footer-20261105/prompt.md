Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build one footer: a hanging pull-cord lamp beside an aluminium device with a brand cell, a dark status screen and raised link keys, plus an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet (Instrument Sans for text, Geist Mono for the status screen, Noto Sans SC for Chinese):
`https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Geist+Mono:wght@500&family=Noto+Sans+SC:wght@400;500;700&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Instrument Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Geist Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-page: #d8d7d2;
  --color-well: #d3d4d0;
  --color-plate: #e6e6e2;
  --color-paper: #f2f2ef;
  --color-ink: #1b1c1e;
  --color-ink2: #26272a;
  --color-muted: #45474b;
  --color-vfd: #080b0b;
  --color-vfdink: #c6f3ea;
  --color-green: #3fa34d;
  --color-amber: #f29f05;
  --breakpoint-3xl: 100rem;
}
html { background: #d8d7d2; color: #1b1c1e; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .foot-title { line-height: 1.3; }
```

2. The "device" CSS:
Add this exact custom CSS. Keys keep `background-color: transparent` and draw their face with `background-image`.
```css
.rail { background-color: #e6e6e2; box-shadow: inset 0 1px 0 rgba(255,255,255,.9), 0 0 0 1px rgba(24,25,28,.094), 0 30px 60px -36px rgba(24,25,28,.48); }
.cell { background-color: #f2f2ef; box-shadow: inset 0 1px 0 rgba(255,255,255,.9), 0 0 0 1px rgba(27,28,30,.16); }
.well { background-color: #d3d4d0; background-image: linear-gradient(#b6b7b4, #d3d4d0 55%); box-shadow: inset 0 3px 3px -2px rgba(24,25,28,.62), inset 0 9px 12px -9px rgba(24,25,28,.43), inset 0 0 0 1px rgba(24,25,28,.11), inset 0 -1px 0 rgba(255,255,255,.54), 0 1px 0 rgba(255,255,255,.9); }
.vfd { background-color: #080b0b; box-shadow: inset 0 2px 8px rgba(0,0,0,.8), 0 1px 0 rgba(255,255,255,.9); color: #c6f3ea; text-shadow: 0 0 6px rgba(198,243,234,.35); }
.key { background-color: transparent; background-image: radial-gradient(120% 90% at 50% 0%, rgba(255,255,255,.9), rgba(255,255,255,0) 60%), linear-gradient(#f2f2ef, #e1e1dd); box-shadow: inset 0 1px 0 rgba(255,255,255,.9), 0 2px 0 #646561, 0 3px 2px rgba(24,25,28,.34), 0 8px 12px -6px rgba(24,25,28,.24); color: #1b1c1e; transition: transform 70ms cubic-bezier(.2,.7,.2,1), box-shadow 70ms cubic-bezier(.2,.7,.2,1), filter 120ms ease; }
.key-dark { background-image: radial-gradient(120% 90% at 50% 0%, rgba(255,255,255,.1), rgba(255,255,255,0) 60%), linear-gradient(#2d2e31, #1e1f21); box-shadow: inset 0 1px 0 rgba(255,255,255,.14), 0 2px 0 #070708, 0 3px 2px rgba(24,25,28,.34), 0 8px 12px -6px rgba(24,25,28,.24); color: #efede8; }
.key:hover { filter: brightness(1.03); }
.key:active { transform: translateY(2px); box-shadow: inset 0 1px 0 rgba(255,255,255,.6), 0 0 0 #646561, 0 1px 1px rgba(24,25,28,.3); }
.lamp { display: inline-block; width: 7px; height: 7px; flex: none; border-radius: 50%; background-color: var(--lamp); background-image: radial-gradient(circle at 35% 30%, rgba(255,255,255,.85), rgba(255,255,255,0) 45%); box-shadow: 0 0 0 1px rgba(0,0,0,.2), 0 0 6px 1px color-mix(in srgb, var(--lamp) 70%, transparent), 0 0 14px 2px color-mix(in srgb, var(--lamp) 30%, transparent); }
.lamp-off { background-color: #b9c2b6; background-image: radial-gradient(circle at 35% 30%, rgba(255,255,255,.25), rgba(255,255,255,0) 55%); box-shadow: inset 0 1px 1.5px rgba(0,0,0,.45), 0 1px 0 rgba(255,255,255,.9); }
/* pendant lamp */
.rod { background: linear-gradient(90deg, #8f908c, #e6e6e2 45%, #9fa09c); }
.cap { background: linear-gradient(90deg, #7d7e7a, #d9dad6 45%, #8f908c); }
.shade { border-radius: 90px 90px 6px 6px / 80px 80px 6px 6px; background: linear-gradient(100deg, #8f908c, #d9dad6 38%, #c4c5c1 60%, #8f908c); box-shadow: inset 0 2px 0 rgba(255,255,255,.6), 0 18px 30px -18px rgba(24,25,28,.55); }
.rim { border-radius: 50%; background: radial-gradient(ellipse at 50% 30%, #fbe3b4, #e9a65a 55%, #b77a3c); box-shadow: inset 0 -2px 0 rgba(24,25,28,.3); transition: filter .3s ease; }
.bulb { border-radius: 50%; background: radial-gradient(circle at 45% 40%, #fffdf6, #f7dfae 60%, #e2b46e); transition: opacity .3s ease; }
.glow { background: radial-gradient(closest-side, rgba(242,159,5,.22), rgba(242,159,5,0)); transition: opacity .3s ease; pointer-events: none; }
.is-off .rim { filter: grayscale(1) brightness(.85); }
.is-off .bulb { opacity: .35; }
.is-off .glow { opacity: 0; }
.cord { background: linear-gradient(90deg, #9fa09c, #e6e6e2, #9fa09c); transition: transform 160ms cubic-bezier(.2,.7,.2,1); }
.bead { border-radius: 50% 50% 45% 45%; background: radial-gradient(circle at 40% 35%, #f4f4f1, #8f908c); box-shadow: 0 2px 3px rgba(24,25,28,.35); }
.is-pulled .cord-group { transform: translateY(12px); }
.cord-group { transition: transform 160ms cubic-bezier(.2,.7,.2,1); }
@media (prefers-reduced-motion: reduce) { .cord-group, .rim, .bulb, .glow { transition: none; } }
```

3. Main App Structure (`App.tsx`):
- Wrap the block in a `<div>` (not `<main>`) with exactly these classes: `relative min-h-screen bg-page text-ink font-sans`.
- Background layer: none; the page is flat `#d8d7d2`. No external images or videos anywhere in this block; the listing marks are lucide icons.
- The block is `<footer className="relative px-5 py-[10vh] lg:px-[150px]">`, centered with 10vh above and below.

4. Content Wrapper:
Inside the footer put `<div className="relative mx-auto lg:px-[4vw]">`. It holds, in this order: the footer grid (point 5) and the language switch (point 10, absolutely positioned at the top-right corner).

5. The Footer grid (`<div>`):
- Container / Layout: `grid grid-cols-1 gap-[43.2px] lg:grid-cols-[1fr_3fr] lg:gap-[3vw]`. Left: the lamp (point 6). Right: the content column (point 7).
- Animation: scroll reveal on the headline, subtitle and the device: `initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1], delay: i * 0.04 }}`. Hover: keys brighten (1.03, 120ms) and press down 2px on `:active` (70ms). The lamp cord moves down 12px for 260ms when clicked and toggles the lamp.

6. The Lamp (`<div>`):
- Container: `relative h-[300px] lg:h-auto` with `className` `is-off` added when the lamp is off (default on).
- Pieces, all absolutely positioned and horizontally centered on `left-[84px]` of the column (use `left-[84px] -translate-x-1/2`):
  - `rod absolute bottom-[calc(100%-30px)] h-[calc(10vh+30px)] w-[6px]` (reaches up to the page edge), then `cap absolute top-[22px] h-[14px] w-[24px] rounded-[3px]`.
  - `glow absolute top-[60px] h-[260px] w-[300px]`.
  - `shade absolute top-[34px] h-[78px] w-[170px]`, `rim absolute top-[100px] h-[26px] w-[166px]`, `bulb absolute top-[92px] h-[30px] w-[30px]`.
  - Cord group `cord-group absolute top-[108px] left-[120px] flex flex-col items-center` holding `cord h-[176px] w-[3px] rounded-full` and a `<button>` `bead -mt-[2px] h-[16px] w-[12px] text-[13px] font-semibold` with `aria-label="Pull the lamp cord"` and `aria-pressed={!on}` (no visible text). Clicking it toggles `on` and adds `is-pulled` to the column for 260ms.

7. The Content column (`<div>`):
- Headline `<h2>`: "That's every panel. Tug the cord before you go." (`foot-title max-w-[519px] lg:max-w-[36vw] text-[28px] font-bold leading-[1.02] tracking-[-0.035em] text-ink lg:text-[2.4vw]`).
- Subtitle `<p>`: "The cord turns the lamp above on and off, nothing more." (`mt-3 text-[16px] leading-[1.55] text-ink2 lg:text-[calc(12px+0.35vw)]`).
- Device (point 8) with `mt-6`.
- Bottom row (point 9).

8. The Device (`<div>`):
- Container: `rail rounded-[20.16px] p-4`.
- Layout: `grid grid-cols-1 gap-4 lg:grid-cols-2 3xl:grid-cols-[1fr_2fr_1fr]`. Add a custom breakpoint `3xl` = 1600px (`@theme { --breakpoint-3xl: 100rem; }`). Children in DOM order: Brand cell, Link deck, Status screen. Below `lg` they stack in that order. From `lg` the brand cell and the status screen share the first row (status screen `lg:col-start-2 lg:row-start-1`) and the deck spans the second row (`lg:col-span-2`). From `3xl` all three sit in one row: brand, deck (`3xl:col-span-1 3xl:col-start-2 3xl:row-start-1`), status screen (`3xl:col-start-3`), and the two cells drop their fixed height (`3xl:h-auto`).
- Brand cell `cell rounded-[4.32px] p-4 lg:h-[207px] 3xl:h-auto`:
  - Logo row `flex items-center gap-2.5 text-[18.2px] font-bold leading-none tracking-[0.14em] text-ink`: a green `lamp` (`--lamp: #3fa34d`) + the logo SVG (`size-[18px]`) + "OHMFIELD". Logo SVG, exactly: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" stroke="#1b1c1e" stroke-width="2"/><path d="M12 5.5v6.5" stroke="#1b1c1e" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="12" r="2.2" fill="#1b1c1e"/></svg>`.
  - `<p>` "Control panels for homes that like knobs, for people and their assistants." (`mt-3 text-[14.5px] leading-[1.55] text-ink2`).
  - `<p>` listing (`mt-2 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[13px] leading-[1.55] text-muted`): "Featured in" followed by four links `inline-flex items-center gap-1.5 text-ink2 hover:text-ink transition-colors`, each with a lucide icon `size={13}` `strokeWidth={2}`: `Newspaper` "Makerlog", `Hammer` "Homebench", `Radio` "Wirecut", `Package` "Kitstand".
  - Badges `mt-2.5 flex flex-wrap gap-2`: two `<a>` `inline-flex h-[36px] items-center gap-2 rounded-[6px] border-[1.5px] px-2.5 text-[11px] font-bold leading-[1.05]`:
    - `border-[#c97f04] text-[#c97f04]`: lucide `Zap size={16}` + "Pick of the week" in a `max-w-[70px]` span so it wraps to two lines.
    - `border-muted text-muted`: lucide `ShieldCheck size={16}` + "Reviewed on Homebench" in a `max-w-[86px]` span.
- Link deck `well rounded-[4.32px] p-4 lg:col-span-2 3xl:col-span-1 3xl:col-start-2 3xl:row-start-1`:
  - Layout `grid grid-cols-1 gap-x-3 gap-y-4 lg:grid-cols-3`. Three columns; each column is a stack of one or two groups (`flex flex-col gap-4`).
  - A group: a heading button `flex w-full items-center justify-between text-[12px] font-semibold uppercase leading-none tracking-[0.12em] text-ink2 lg:pointer-events-none` with a lucide `ChevronDown size={14}` that is `lg:hidden` and rotates 180° when open; then the key list `mt-2.5 flex flex-col gap-2` (hidden below `lg` while the group is closed; always shown at `lg`).
  - Keys: `<a href="#" className="key flex h-[38px] items-center rounded-[7px] px-4 text-[13px] font-semibold tracking-[0.01em]">`. The account key is a `<button>` with `key key-dark` and the same classes.
  - Groups, exactly:
    - Column 1: "Product": Panels, Scenes, Pricing, Changelog, Roadmap.
    - Column 2: "Learn": Setup guide, Docs, Journal; then "Own it": Early box.
    - Column 3: "Legal": License, Terms, Privacy; then "Account": Sign in (dark key).
- Status screen `vfd flex flex-col justify-between rounded-[4.32px] p-4 font-mono text-[13.6px] font-medium uppercase leading-[1.5] lg:col-start-2 lg:row-start-1 lg:h-[207px] 3xl:col-start-3 3xl:h-auto`:
  - Row `flex justify-between`: "Early boxes" and "37/40".
  - Row `flex gap-6 py-4 tracking-[0.04em]`: links `inline-flex items-center gap-2 hover:text-white transition-colors` with lucide `Code size={14}` "GitHub" and `MessageCircle size={14}` "Discord".
  - Row `flex items-center justify-between text-vfdink/60`: a `<span>` with "Until 31 Jan ·" + " " + live day count + " " + "days" (three separate text pieces; the count is the whole days left until the next 31 January, computed on load), and a green `lamp` on the right.

9. Bottom row (`<div>`):
- `mt-4 flex items-center justify-between px-1 text-[12px] font-semibold leading-[1.3] tracking-[0.1em] text-muted`: left "© MMXXVI" (uppercase); right a `flex items-center gap-2` with a `lamp lamp-off` and "Ohmfield Works".

10. Language (EN / 中文):
- Switch: `<div role="group" aria-label="Language">` with classes `well absolute -top-12 right-0 flex gap-1 rounded-[9px] p-1 lg:right-[4vw]`, placed after the footer grid in the DOM. Two buttons `data-lang="en"` "EN" and `data-lang="zh"` "中文", each `h-6 rounded-[6px] px-2.5 text-[11px] font-semibold text-muted`; the active one (`aria-pressed="true"`) also gets `key text-ink`.
- Default `en`. Save the choice in `localStorage.lang` (wrap reads and writes in try/catch) and set `<html lang>` to `en` or `zh-CN`.
- `LangContext` holds `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string and every `aria-label` goes through `t()`. "OHMFIELD", "Ohmfield Works", "© MMXXVI", "37/40", "GitHub", "Discord" and the four publication names stay as they are.
- The dictionary must be exactly this:
```json
{
  "Language": "语言",
  "That's every panel. Tug the cord before you go.": "面板就这些，走前拉下灯绳。",
  "The cord turns the lamp above on and off, nothing more.": "灯绳只管这盏灯的开关，别的不管。",
  "Pull the lamp cord": "拉灯绳",
  "Control panels for homes that like knobs, for people and their assistants.": "给喜欢旋钮的家准备的控制面板，人和语音助手都能用。",
  "Featured in": "报道过我们的",
  "Pick of the week": "本周精选",
  "Reviewed on Homebench": "Homebench 测评通过",
  "Early boxes": "首批盒子",
  "Until 31 Jan ·": "截至 1 月 31 日 · 还剩",
  "days": "天",
  "Product": "产品",
  "Panels": "面板",
  "Scenes": "场景",
  "Pricing": "价格",
  "Changelog": "更新日志",
  "Roadmap": "路线图",
  "Learn": "学习",
  "Setup guide": "安装指南",
  "Docs": "文档",
  "Journal": "随笔",
  "Own it": "拥有它",
  "Early box": "预订首批",
  "Legal": "法律",
  "License": "许可",
  "Terms": "条款",
  "Privacy": "隐私",
  "Account": "账户",
  "Sign in": "登录"
}
```

11. Responsive Notes:
- Below `lg`: one column; the lamp sits in a 300px-tall area above the headline; the headline is `text-[28px]`; the device cells stack (brand, link deck, status screen); each link group collapses behind its heading button (closed by default, ChevronDown rotates when open).
- From `lg`: columns `1fr / 3fr` with a `3vw` gap, headline `2.4vw` (max width `36vw`), subtitle `calc(12px + 0.35vw)`. From `3xl` (1600px) the device becomes one row: brand cell, link deck, status screen.
- Respect `prefers-reduced-motion`: no reveal transition and no cord or lamp transitions.

12. Design Constraints (do not deviate):
- Use exactly these colors and no others: #d8d7d2, #d3d4d0, #e6e6e2, #f2f2ef, #1b1c1e, #26272a, #45474b, #080b0b, #c6f3ea, #3fa34d, #f29f05, #c97f04, #efede8, plus the greys and the warm lamp tones inside the CSS above.
- Depth comes only from the surface CSS above; no other shadows, glows or blurs.
- Every link is a raised key; the only dark key is "Sign in". Keys never get a solid `background-color`.
- Only two type families: Instrument Sans (400/500/600/700) and Geist Mono (500) for the status screen.
- Do not add social icon rows, newsletter forms, extra columns or illustrations beyond the lamp.
- No external images, videos or third-party logos.
