Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a blush-pink bakery footer with a yellow link strip, a square logo, a giant extruded phone number, and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Noto+Sans+SC:wght@400;700;900&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Archivo", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-sun: #ffc700;
  --color-blush: #fdbeba;
  --color-flame: #ff4100;
  --color-cream: #ffe3c3;
  --color-ink: #292a2c;
}
html { background: #ffc700; color: #ff4100; -webkit-font-smoothing: antialiased; -webkit-text-size-adjust: 100%; text-size-adjust: 100%; }
html, body { overflow-x: clip; }
body { margin: 0; padding-top: 10vh; background: #ffc700; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
```
The page itself is only the sun-yellow background (`#ffc700`) with the footer below a 10vh gap; the footer runs to the bottom of the page.

2. Custom CSS Effects (add exactly):
2a. Type faces. Archivo is a variable font with a width axis. Every display string uses the widest (125) and heaviest (900) instance through `font-variation-settings` while `font-weight` stays 400; body text uses width 125 at weight 400. Chinese falls back to Noto Sans SC, which is not variable, so it gets a real `font-weight`.
```css
.display { font-family: "Archivo", "Noto Sans SC", sans-serif; font-weight: 400; font-variation-settings: "wdth" 125, "wght" 900; }
.wide { font-family: "Archivo", "Noto Sans SC", sans-serif; font-weight: 400; font-variation-settings: "wdth" 125, "wght" 400; }
html[lang="zh-CN"] .display { font-weight: 900; }
```
2b. The extruded phone number (the signature effect). Sun-yellow letters with a 0.015em flame outline and a solid 3D block that steps down-right in 45 layers of 0.01em (0.45em deep). Every value is in `em`, so the block scales with the vw-based font size.
```css
.extrude { color: #ffc700; -webkit-text-stroke: 0.015em #ff4100; text-shadow: 0.01em 0.01em 0 #ff4100, 0.02em 0.02em 0 #ff4100, 0.03em 0.03em 0 #ff4100, 0.04em 0.04em 0 #ff4100, 0.05em 0.05em 0 #ff4100, 0.06em 0.06em 0 #ff4100, 0.07em 0.07em 0 #ff4100, 0.08em 0.08em 0 #ff4100, 0.09em 0.09em 0 #ff4100, 0.1em 0.1em 0 #ff4100, 0.11em 0.11em 0 #ff4100, 0.12em 0.12em 0 #ff4100, 0.13em 0.13em 0 #ff4100, 0.14em 0.14em 0 #ff4100, 0.15em 0.15em 0 #ff4100, 0.16em 0.16em 0 #ff4100, 0.17em 0.17em 0 #ff4100, 0.18em 0.18em 0 #ff4100, 0.19em 0.19em 0 #ff4100, 0.2em 0.2em 0 #ff4100, 0.21em 0.21em 0 #ff4100, 0.22em 0.22em 0 #ff4100, 0.23em 0.23em 0 #ff4100, 0.24em 0.24em 0 #ff4100, 0.25em 0.25em 0 #ff4100, 0.26em 0.26em 0 #ff4100, 0.27em 0.27em 0 #ff4100, 0.28em 0.28em 0 #ff4100, 0.29em 0.29em 0 #ff4100, 0.3em 0.3em 0 #ff4100, 0.31em 0.31em 0 #ff4100, 0.32em 0.32em 0 #ff4100, 0.33em 0.33em 0 #ff4100, 0.34em 0.34em 0 #ff4100, 0.35em 0.35em 0 #ff4100, 0.36em 0.36em 0 #ff4100, 0.37em 0.37em 0 #ff4100, 0.38em 0.38em 0 #ff4100, 0.39em 0.39em 0 #ff4100, 0.4em 0.4em 0 #ff4100, 0.41em 0.41em 0 #ff4100, 0.42em 0.42em 0 #ff4100, 0.43em 0.43em 0 #ff4100, 0.44em 0.44em 0 #ff4100, 0.45em 0.45em 0 #ff4100; }
```
2c. The small extrusion used for the strip labels (six steps, 6px deep at 30px; the steps are in `em`, so the depth follows the text size), and the sizes of the strip (`--need` is the width of the three texts and icons in `em`):
```css
@layer components { .extrude-sm { color: #ffc700; text-shadow: calc(1em / 30) calc(1em / 30) 0 #ff4100, calc(2em / 30) calc(2em / 30) 0 #ff4100, calc(3em / 30) calc(3em / 30) 0 #ff4100, calc(4em / 30) calc(4em / 30) 0 #ff4100, calc(5em / 30) calc(5em / 30) 0 #ff4100, calc(6em / 30) calc(6em / 30) 0 #ff4100; } }
.strip-fit { --need: 29.4; --label: min(30px, calc((100vw - 24px) / var(--need))); --side: clamp(12px, calc((100vw - 30px * var(--need)) / 2), 43px); --strip: max(34px, calc(var(--label) * 5 / 3)); }
html[lang="zh-CN"] .strip-fit { --need: 19; }
```
2d. The two cream corner arcs (desktop only; plain circles, no gradient):
```css
.arc { position: absolute; z-index: 0; border-radius: 50%; background: #ffe3c3; pointer-events: none; }
.arc-tl { left: -566px; top: -616px; width: 832px; height: 832px; }
.arc-br { right: -1025px; bottom: -682px; width: 1280px; height: 1280px; }
```
2e. Language buttons:
```css
.lang-btn { border-radius: 9999px; padding: 4px 12px; font-size: 13px; line-height: 1; color: #ff4100; background: transparent; transition: color .2s linear, background-color .2s linear; cursor: pointer; }
.lang-btn[aria-pressed="true"] { background: #ff4100; color: #ffc700; }
```

3. Assets: no photos or videos. The logo, the six social icons, the sunglasses face, the pizza slice and the back-to-top chevron are inline SVGs given below; lucide-react is not used.

4. Footer (`<footer id="footer" className="relative overflow-hidden bg-blush pb-[90px] text-flame md:pb-[130px]">`). Children in this order:

4.1 Yellow strip: `<div className="relative z-[2] flex h-[var(--strip)] items-center border-y border-flame bg-sun text-[length:var(--label)]">` with three equal links (each `flex-1 basis-0`), all `display extrude-sm uppercase whitespace-nowrap tracking-[-0.02em] transition-colors duration-200 ease-linear hover:text-ink`:
- Left: `<a href="#shop" className="… flex items-center justify-start gap-[0.4em] pl-[var(--side)]">` text "Shop merch" followed by the sunglasses face SVG (`className="h-[calc(28em/30)] w-[calc(28em/30)]"`):
```html
<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#ffc700" stroke="#ff4100" stroke-width="2"/><path d="M5 9h14v2.5a2.5 2.5 0 0 1-2.5 2.5h-1A2.5 2.5 0 0 1 13 11.5V11h-2v.5A2.5 2.5 0 0 1 8.5 14h-1A2.5 2.5 0 0 1 5 11.5z" fill="#ff4100"/><path d="M8.5 16.5c2 1.6 5 1.6 7 0" fill="none" stroke="#ff4100" stroke-width="2" stroke-linecap="round"/></svg>
```
- Center: `<a href="#footer" className="… flex items-center justify-center">` text "Panetto's".
- Right: `<a href="#order" className="… flex items-center justify-end gap-[0.4em] pr-[var(--side)]">` the pizza slice SVG (same size classes as the face) then the text "Order online":
```html
<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4c6-2 12-2 18 0L12 22z" fill="#ffc700" stroke="#ff4100" stroke-width="2" stroke-linejoin="round"/><path d="M3 4c6-2 12-2 18 0" fill="none" stroke="#ff4100" stroke-width="3"/><circle cx="9" cy="8" r="1.6" fill="#ff4100"/><circle cx="14.5" cy="9.5" r="1.6" fill="#ff4100"/><circle cx="11.5" cy="14" r="1.4" fill="#ff4100"/></svg>
```

4.2 Corner arcs: `<span aria-hidden="true" data-s2t-ignore className="arc arc-tl hidden md:block" />` and `<span aria-hidden="true" data-s2t-ignore className="arc arc-br hidden md:block" />`.

4.3 Language switch (top-right corner of the block, under the strip, also on mobile): `<div role="group" aria-label="Language" className="display absolute right-[var(--side)] top-[calc(var(--strip)*1.75-13.5px)] z-[3] flex gap-[2px] rounded-full border-2 border-flame bg-blush p-[2px]">` with `<button type="button" data-lang="en" className="lang-btn">EN</button>` and `<button type="button" data-lang="zh" className="lang-btn">中文</button>`; `aria-pressed` follows the active language.

4.4 Content column: `<div className="relative z-[1] mx-auto flex max-w-[1230px] mt-[60px] flex-col items-center px-[20px] text-center md:mt-[80px]">`:
- Logo: `<a href="#footer" aria-label="Panetto's home" className="block w-[49vw] max-w-[269px]">` containing this SVG (`className="block h-auto w-full"`):
```html
<svg viewBox="0 0 269 284" aria-hidden="true">
  <text x="134.5" y="46" text-anchor="middle" textLength="259" lengthAdjust="spacingAndGlyphs" font-family="Archivo, sans-serif" font-size="50" font-weight="900" style="font-variation-settings:'wdth' 125,'wght' 900" fill="#ff4100">PANETTO'S</text>
  <rect x="5" y="53" width="259" height="5" fill="#ff4100"/>
  <rect x="3" y="67" width="263" height="214" fill="#ffc700" stroke="#ff4100" stroke-width="5"/>
  <path d="M5.5 69.5H98V200l50 78.5H5.5z" fill="#ffe3c3"/>
  <path d="M98 69.5V200l50 78.5" fill="none" stroke="#ff4100" stroke-width="5"/>
  <circle cx="186" cy="146" r="46" fill="#ff4100"/>
  <circle cx="186" cy="146" r="24" fill="#ffc700"/>
  <path d="M186 90V80M226 110l8-7M146 110l-8-7" stroke="#ff4100" stroke-width="5" stroke-linecap="round"/>
  <path d="M128 278.5l22-34 18 22 22-38 22 30 18-24 32 44z" fill="#ff4100"/>
</svg>
```
- Phone: `<h2 className="display extrude mt-[40px] w-full whitespace-nowrap text-[min(9.17vw,132px)] leading-[0.833] tracking-[-0.003em]">` containing `<a href="tel:+13105550144" aria-label="Call Panetto's" className="inline-block">310·555·0144</a>` (middle dots U+00B7; scales with the viewport at 9.17vw, capped at 132px from 1440px up, about 36px at 390, always one line).
- Address: `<h3 className="display mt-[60px] text-[24px] leading-[1.08] tracking-[-0.01em] text-flame md:mt-[114px] md:text-[clamp(24px,3.75vw,54px)] md:leading-[0.926]">` with three `<span className="block">` lines: "1180 Ovenstone Ave," / "Port Haven, Ontario K0L 2B0" / "Canada".
- Social row: `<ul aria-label="Social links" className="mt-[56px] flex items-center justify-center gap-[8px] md:mt-[88px] md:gap-[10px]">`, six `<li><a href="#" aria-label="…" className="block p-[10px] md:py-[20px]">` each holding a 24-box SVG (`className="h-[30px] w-[30px] md:h-[24px] md:w-[24px]"`, `fill` / `stroke` `#ff4100`). Labels and SVG bodies, in order:
  - Instagram: `<rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="none" stroke="#ff4100" stroke-width="2"/><circle cx="12" cy="12" r="4.5" fill="none" stroke="#ff4100" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.3" fill="#ff4100"/>`
  - Facebook: `<path d="M14 22v-8h3l.5-3.5H14V8.6c0-1 .3-1.7 1.8-1.7h1.8V3.8c-.3 0-1.4-.1-2.7-.1-2.7 0-4.4 1.6-4.4 4.6v2.2H7.5V14h3v8z" fill="#ff4100"/>`
  - Pinterest: `<circle cx="12" cy="12" r="10" fill="none" stroke="#ff4100" stroke-width="2"/><path d="M11 7.5c3-.6 5.3 1 5.3 3.6 0 2.6-1.7 4.4-3.8 4.4-1 0-1.7-.5-1.9-1.2L9.4 20" fill="none" stroke="#ff4100" stroke-width="2" stroke-linecap="round"/>`
  - X: `<path d="M4 4l16 16M20 4L4 20" stroke="#ff4100" stroke-width="2.6" stroke-linecap="round"/>`
  - YouTube: `<rect x="1" y="5" width="22" height="14" rx="4" fill="#ff4100"/><path d="M10 9l6 3-6 3z" fill="#fdbeba"/>`
  - Tumblr: `<path d="M10 3v4H7.5v3H10v6.5c0 2.5 1.5 4 4.2 4h2.6v-3h-2c-1 0-1.6-.5-1.6-1.6V10h3.4V7h-3.4V3z" fill="#ff4100"/>`
- Copyright: `<p className="wide mt-[20px] text-[14px] leading-[31px] md:text-[21px]">© 2026 by Panetto's Bakery.</p>`

4.5 Back-to-top: `<a href="#footer" aria-label="Back to top" className="absolute bottom-[28px] right-[20px] z-[2] text-flame md:bottom-[50px] md:right-[50px]">` with `<svg viewBox="0 0 36 18" width="36" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M1 17 18 1l17 16"/></svg>`.

5. Animation:
- Enter animation: none. Scroll reveal: none. Looping animation: none.
- Hover: only the three strip links change text color from `#ffc700` to `#292a2c` (`transition: color .2s linear`); the language buttons swap colors with the same timing. The phone, address, logo and social icons have no hover change.

6. Responsive:
- Yellow strip: no breakpoint. The labels are 30px from a 906px window in English and from 594px in Chinese, where the side padding tightens first; on narrower windows label, icons, extrusion and strip height shrink together, never below a 34px strip. About 11px / 12px in English and 18px / 19px in Chinese on 360px / 390px phones.
- Below 768px: corner arcs hidden; logo 49vw wide; phone `min(9.17vw, 132px)` (about 36px) on one line; address 24px with line-height 1.08, wrapping where needed; social icons 30px with 8px gaps; copyright 14px; back-to-top at 20px / 28px from the corner.
- 1024px and up: strip 50px with 30px labels, 43px side padding and 28px icons, language switch 43px from the right edge and 74px from the top.
- 768px and up: logo 269px wide; address `clamp(24px, 3.75vw, 54px)`; social icons 24px; copyright 21px; footer is about 1158px tall at 1440.

7. Language (EN / 中文):
- The switch is the `role="group"` in 4.3. Default `en`. Store the choice in `localStorage.lang` (wrap read and write in try/catch) and set `<html lang>` to `en` or `zh-CN`.
- `LangContext` holds `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string and `aria-label` goes through `t()`. "Panetto's", "PANETTO'S", the phone number and the platform names (Instagram, Facebook, Pinterest, X, YouTube, Tumblr) stay in English. Chinese display text uses Noto Sans SC 900 (section 2a).
- The Chinese dictionary must be exactly this:
```json
{
  "Shop merch": "周边小铺",
  "Order online": "在线下单",
  "1180 Ovenstone Ave,": "Ovenstone 大道 1180 号",
  "Port Haven, Ontario K0L 2B0": "安大略省 Port Haven",
  "Canada": "K0L 2B0 加拿大",
  "© 2026 by Panetto's Bakery.": "© 2026 Panetto's 烘焙坊",
  "Call Panetto's": "致电 Panetto's",
  "Panetto's home": "Panetto's 首页",
  "Social links": "社交账号",
  "Back to top": "回到顶部",
  "Language": "语言",
  "Panetto's · Extruded Phone Footer": "Panetto's · 立体电话页脚"
}
```

8. Design Constraints:
- Four colors only: sun yellow `#ffc700`, blush `#fdbeba`, flame `#ff4100`, cream `#ffe3c3` (ink `#292a2c` appears only as the strip hover color). No gradients and no box-shadows anywhere; the only depth is the stepped `text-shadow` extrusion.
- One display face (Archivo at width 125 / weight 900) for every heading, label and button; body copy only in the copyright line. Do not add a second typeface or italic.
- The extrusion is always flame on yellow, stepping down-right; do not blur it, change its angle or use it on the address.
- Everything in the content column is centered; do not add link columns, a newsletter field, a map or payment icons.
- No enter, scroll or looping animation.
