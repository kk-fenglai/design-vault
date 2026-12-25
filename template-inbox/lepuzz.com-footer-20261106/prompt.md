Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a page with a full-bleed #ffd931 footer: a scalloped gray email bar with a long arrow, seven spread links and a two-sided fine-print row, plus an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet (only the 400 face of each family is loaded on purpose) and set it as the root Tailwind `--font-sans`:
`https://fonts.googleapis.com/css2?family=Arimo:wght@400&family=Noto+Sans+SC:wght@400&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Arimo", "Noto Sans SC", Helvetica, Arial, sans-serif;
  --color-page: #c8cbcd;
  --color-sun: #ffd931;
  --color-ink: #231f20;
  --color-jet: #000000;
  --color-bar: #c8cbcd;
}
html { background: #c8cbcd; color: #231f20; -webkit-font-smoothing: antialiased; -webkit-text-size-adjust: 100%; text-size-adjust: 100%; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
.thin { font-weight: 100; }
```
`.thin` declares weight 100 while only the 400 face is loaded, so the browser renders the regular face; keep it exactly like this.

2. The "scallop" CSS:
Add this exact custom CSS for the subscribe bar. The outer element paints the 1.5px #231f20 outline, `::before` paints the #c8cbcd fill inset by `--k`. Each edge is a row of ellipse bumps tiled with `round`, so the bump count follows the width and the bumps always touch (the bump radii are percentages of the tile, the inner ones slightly smaller, so the 1.5px edge survives the tile stretch); the two ends are half-ellipses.
```css
.scallop {
  --h: 210px; --bw: 96px; --bh: 96px; --e: 62px; --k: 0px;
  --rx: 52%; --ry: 50%; --irx: 50.4%; --iry: 48.4%;
  position: relative; height: var(--h); padding: 0 34px; box-sizing: border-box;
  background: #231f20;
}
.scallop, .scallop::before {
  -webkit-mask:
    radial-gradient(ellipse var(--rx) var(--ry) at 50% 50%, #000 calc(100% - 1px), #0000 100%) left top / var(--bw) var(--bh) round no-repeat content-box,
    radial-gradient(ellipse var(--rx) var(--ry) at 50% 50%, #000 calc(100% - 1px), #0000 100%) left bottom / var(--bw) var(--bh) round no-repeat content-box,
    radial-gradient(ellipse calc(var(--e) - var(--k)) calc(var(--h) / 2 - var(--k)) at var(--e) 50%, #000 calc(100% - 1px), #0000 100%) left center / calc(var(--e) * 2) 100% no-repeat border-box,
    radial-gradient(ellipse calc(var(--e) - var(--k)) calc(var(--h) / 2 - var(--k)) at var(--e) 50%, #000 calc(100% - 1px), #0000 100%) right center / calc(var(--e) * 2) 100% no-repeat border-box,
    linear-gradient(#000 0 0) center / calc(100% - var(--e) * 2) calc(100% - var(--bh)) no-repeat border-box;
  mask:
    radial-gradient(ellipse var(--rx) var(--ry) at 50% 50%, #000 calc(100% - 1px), #0000 100%) left top / var(--bw) var(--bh) round no-repeat content-box,
    radial-gradient(ellipse var(--rx) var(--ry) at 50% 50%, #000 calc(100% - 1px), #0000 100%) left bottom / var(--bw) var(--bh) round no-repeat content-box,
    radial-gradient(ellipse calc(var(--e) - var(--k)) calc(var(--h) / 2 - var(--k)) at var(--e) 50%, #000 calc(100% - 1px), #0000 100%) left center / calc(var(--e) * 2) 100% no-repeat border-box,
    radial-gradient(ellipse calc(var(--e) - var(--k)) calc(var(--h) / 2 - var(--k)) at var(--e) 50%, #000 calc(100% - 1px), #0000 100%) right center / calc(var(--e) * 2) 100% no-repeat border-box,
    linear-gradient(#000 0 0) center / calc(100% - var(--e) * 2) calc(100% - var(--bh)) no-repeat border-box;
}
.scallop::before { content: ""; position: absolute; inset: 0; padding: inherit; box-sizing: border-box; background: #c8cbcd; --k: 1.5px; --rx: var(--irx); --ry: var(--iry); }
@media (max-width: 767px) {
  .scallop { --h: 104px; --bw: 42px; --bh: 44px; --e: 30px; --irx: 48.4%; --iry: 46.6%; padding: 0 16px; }
}
.scallop-input::placeholder { color: #231f20; opacity: 1; }
```

3. The "lang switch" CSS:
Add this exact custom CSS for the EN / 中文 pill (the same pill shape and #231f20 ↔ #ffd931 color swap as the brand's buttons):
```css
.lang-group { display: inline-flex; border: 1px solid #231f20; border-radius: 25px; overflow: hidden; }
.lang-btn { height: 28px; padding: 0 12px; font-size: 12px; letter-spacing: 1px; color: #231f20; background: transparent; transition: background-color .15s, color .15s; cursor: pointer; }
.lang-btn[aria-pressed="true"], .lang-btn:hover { background: #231f20; color: #ffd931; }
html[lang="zh-CN"] .lang-btn { letter-spacing: 0; }
@media (min-width: 768px) {
  footer .lang-group { right: max(70px, calc((100% - 1440px) / 2 + 70px)); }
  .footer-inner { max-width: 1440px; margin-inline: auto; }
}
```

4. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `relative min-h-screen bg-page pt-[10vh] font-sans text-ink`.
- Background layer: none; the page itself is #c8cbcd. No external images or videos anywhere.
- Language: a `LangContext` holds `{ lang, setLang }` (see section 7); every visible string goes through `t()`.

5. Content Wrapper:
`<main>` holds one element only: the Footer below. The footer spans the full viewport width (no max-width).

6. The Footer (`<footer>`):
- Container: `relative bg-sun pt-[50px] pb-[10px] md:pb-[50px]`; inner wrapper (capped at 1440px from `md` by the `.footer-inner` rule in section 3) `footer-inner flex flex-col px-5 md:block md:px-[70px] md:[display:flow-root]`.
- Animation: entrance none; scroll reveal none; hover: only the language buttons (section 3) change color. Links, arrow and fine print have no hover change (`cursor-pointer` only).
- Layout: mobile is one centered column in this order: bar, feedback lines, link grid, legal row (use `order-1` / `order-2` / `order-3` / `order-4` on the four children, `md:order-none`). From `md` it is a plain block: bar, links row, then the feedback lines floated left and the legal row floated right. Do not use a flex row or a two-column grid for the bottom row.
- Content:
  - Language switch (first child of `<footer>`): `<div role="group" aria-label="Language" className="lang-group absolute right-5 top-[12px] z-10">` with two buttons `<button data-lang="en" className="lang-btn">EN</button>` and `<button data-lang="zh" className="lang-btn">中文</button>`; `aria-pressed` marks the active one.
  - Subscribe bar (`order-1`): `<form noValidate className="scallop flex items-center">`; children sit above the fill with `relative z-[1]`:
    - Input: `type="email"`, `aria-label="Email address"`, placeholder "Email for the odd puzzle post", classes `scallop-input relative z-[1] min-w-0 flex-1 bg-transparent pl-[14px] text-[15px] tracking-[1px] text-ink outline-none md:pl-4 md:text-[18px]`.
    - Submit: `<button type="submit" aria-label="Subscribe" className="relative z-[1] mr-[2px] flex h-[46px] w-[56px] shrink-0 cursor-pointer items-center justify-center md:mr-4 md:w-[88px]">` containing this exact SVG (`w-full`, height 46): `<svg viewBox="0 0 88 46" fill="none" stroke="#231f20" stroke-width="1.5" stroke-linecap="round"><path d="M2 23H85"/><path d="M85 23C77 21 72 15 70 6"/><path d="M85 23C77 25 72 31 70 40"/></svg>`.
    - Validation: on submit, trim the value and test `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`. Invalid → show "Please enter a valid email address." under the bar (`order-1 mt-3 text-center text-[13px] tracking-[0.9px] text-ink md:text-left md:pl-[50px]`, `role="alert"`) and keep focus in the input. Valid → the form switches to the subscribed state: the input is replaced by the text "Subscribed — the next puzzle post is on its way." (same classes as the input, `aria-live="polite"`), the arrow SVG is replaced by this check SVG `<svg viewBox="0 0 46 46" fill="none" stroke="#231f20" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="h-[46px] w-[46px]"><path d="M8 24l10 10L38 12"/></svg>`, the button gets `aria-label="Subscribed"` and is disabled. No network request.
  - Links (`order-3`): a `<nav aria-label="Footer">` with classes `-mx-5 mt-[32px] grid grid-cols-4 border-t border-ink md:mx-0 md:mt-[57px] md:flex md:justify-between md:border-0 md:pr-[30px]`. Seven `<a href="#">` in this order: "About", "Journal", "Help", "Find a Shop", "Say Hello", "Delivery & Returns", "Trade". Each: `thin col-span-2 flex h-[46px] items-center justify-center border-b border-ink text-[18px] tracking-[0.2px] text-jet md:h-auto md:border-0 md:text-[16px] md:leading-[24px] md:tracking-[1px]`; the 2nd, 4th and 6th links add `border-l md:border-l-0`; the 7th ("Trade") uses `col-span-4` instead of `col-span-2`. Mobile result: two columns, the last link full width.
  - Feedback (`order-2`): `<p className="thin mt-[60px] text-center text-[11px] leading-[18px] tracking-[0.9px] text-ink md:float-left md:mt-[54px] md:text-left md:text-[13px] md:leading-[21px]">` with two lines: "Happy with your puzzle? Tell your friends." `<br/>` "Not happy? Tell us at" followed by a space and `<a href="mailto:hello@jigwell.example" className="uppercase">hello@jigwell.example</a>`.
  - Legal (`order-4`): `<p className="thin mt-[38px] mb-[16px] flex justify-center gap-[14px] text-[11px] leading-[18px] tracking-[0.9px] text-ink md:float-right md:mb-0 md:mt-[56px] md:pr-[30px] md:text-[13px]">` with `<a href="#">Privacy</a>`, `<a href="#">Terms</a>`, `<span>© 2026 Jigwell Puzzle Co.</span>`.

7. Language (EN / 中文):
- Default `en`. Read and write `localStorage.lang` inside try/catch; on change set `<html lang>` to `en` or `zh-CN`.
- `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`. Brand names stay English. The Chinese dictionary must be exactly this:
```json
{
  "Email for the odd puzzle post": "留个邮箱，偶尔收到拼图来信",
  "Email address": "邮箱地址",
  "Subscribe": "订阅",
  "Subscribed": "已订阅",
  "Please enter a valid email address.": "请填写有效的邮箱地址。",
  "Subscribed — the next puzzle post is on its way.": "已订阅，下一封拼图来信在路上。",
  "Footer": "页脚导航",
  "About": "关于我们",
  "Journal": "拼图日志",
  "Help": "常见问题",
  "Find a Shop": "线下门店",
  "Say Hello": "联系我们",
  "Delivery & Returns": "配送与退换",
  "Trade": "批发合作",
  "Happy with your puzzle? Tell your friends.": "拼得开心？告诉你的朋友。",
  "Not happy? Tell us at": "不太满意？写信告诉我们",
  "Privacy": "隐私政策",
  "Terms": "使用条款",
  "Language": "语言",
  "© 2026 Jigwell Puzzle Co.": "© 2026 Jigwell 拼图公司"
}
```

8. Responsive Notes:
- Below `md` (768px): 20px side padding; bar is 104px tall with 42px bumps; the input text is 15px and the arrow 56px wide; links become the bordered two-column grid that bleeds to both edges; feedback and legal lines are centered and 11px.
- From `md`: 70px side padding inside a centered 1440px wrapper (the bar is 1300px wide at 1440 and stays 1300px on wider screens); bar 210px tall with 96px bumps; links spread with `justify-between` on one line; feedback left and legal right on the same row.
- Respect `prefers-reduced-motion` (there are no animations besides the 0.15s language-button color swap).

9. Design Constraints (do not deviate):
- Use exactly these colors and no others: #ffd931, #c8cbcd, #231f20, #000000. No accent color besides #ffd931.
- Do not add box-shadows, rounded cards or border radius anywhere except the 25px language pill; the only outline is the 1.5px #231f20 scallop edge and the 1px #231f20 lines of the mobile link grid.
- One type family at one rendered weight: Arimo / Noto Sans SC 400, sizes only 11, 13, 15, 16, 18px; no headings, no uppercase except the email address.
- No logo, icons, social buttons or images inside this footer; the arrow and check SVGs are the only drawings.
- Do not add entrance animations, scroll reveals or link hover effects.
- Do not add sections, badges or copy that are not listed above.
