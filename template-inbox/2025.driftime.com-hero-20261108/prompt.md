Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a one-screen year-in-review hero: a drifting black-to-rose grain gradient, a giant two-line condensed wordmark with an overlapping-ellipse year badge, pill controls and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet and set Inter as the root Tailwind `--font-sans`:
`https://fonts.googleapis.com/css2?family=Koulen&family=Inter:wght@600;800&family=Noto+Sans+SC:wght@500;700&family=ZCOOL+QingKe+HuangYou&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-ink: #010101;
  --color-mist: #dbdcd7;
  --color-paper: #ece7e0;
}
html, body { overflow-x: clip; }
html { background: #010101; color: #ffffff; -webkit-font-smoothing: antialiased; }
body { margin: 0; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
```
Koulen (weight 400 only) is the wordmark face; Inter 600 is used for every small label and the year digits, Inter 800 for the brand mark. Chinese: the wordmark switches to ZCOOL QingKe HuangYou (a tall condensed display face that matches Koulen's poster feel); all small Chinese labels fall back to Noto Sans SC.

2. Custom CSS (paste exactly):
The sky gradient is a CSS stand-in for a shader: 17 measured stops from pure black through navy, mauve and rose to warm mist, on a layer 112% tall whose `background-position` drifts top-to-bottom and back every 18s. The grain is an `feTurbulence` noise tile blended with `overlay` at 50% opacity (no image files). The wordmark is sized by one custom property `--wm` so the two lines and the year badge scale together.
```css
.hero-sky {
  position: absolute; inset: 0; pointer-events: none;
  background-color: #010101;
  background-image: linear-gradient(180deg,
    #000000 0%, #05060a 8.3%, #141925 14.3%, #333a54 20.2%, #5b5c7a 26.2%, #797189 32.1%,
    #978596 38.1%, #b397a3 44%, #c4a5ad 50%, #c8a7ae 55.9%, #cc9aa3 61.9%, #d1818e 67.9%,
    #d4677a 73.8%, #d78591 79.8%, #d7b3b5 85.7%, #dad7d2 91.7%, #dbdcd7 100%);
  background-size: 100% 112%;
  background-position: 0% 0%;
  animation: sky-drift 18s ease-in-out infinite alternate;
}
@keyframes sky-drift { to { background-position: 0% 100%; } }
.hero-grain {
  position: absolute; inset: 0; pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='g' color-interpolation-filters='sRGB'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.95' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E");
  background-size: 220px 220px;
  mix-blend-mode: overlay;
  opacity: 0.5;
}

.wordmark { --wm: min(26.46vw, 42.3vh, 530px); padding-top: calc(var(--wm) * 0.063); }
.wm-line { font-family: "Koulen", "ZCOOL QingKe HuangYou", sans-serif; font-size: var(--wm); line-height: 0.8; white-space: nowrap; }
html[lang="zh-CN"] .wm-line { font-family: "ZCOOL QingKe HuangYou", "Koulen", sans-serif; font-size: calc(var(--wm) * 0.58); line-height: 1.1; }
html[lang="zh-CN"] .sound-note { width: 5.2em; }
.year-badge { position: relative; z-index: 1; display: block; width: calc(var(--wm) * 0.984); height: auto; margin: calc(var(--wm) * 0.011) 0; overflow: visible; }
.year-badge text { font-family: "Inter", sans-serif; font-weight: 600; font-size: 60px; letter-spacing: -2.4px; }
@media (max-width: 639px) {
  .wordmark { --wm: min(45.4vw, 21vh); padding-top: 0; }
  .year-badge { margin: calc(var(--wm) * 0.034) 0; }
  html[lang="zh-CN"] .wm-line { font-size: calc(var(--wm) * 0.75); }
}
.lang-btn { color: #dbdcd7; }
.lang-btn:hover { background: rgba(255, 255, 255, 0.12); }
.lang-btn[aria-pressed="true"] { background: #dbdcd7; color: #010101; }

@media (prefers-reduced-motion: reduce) { .hero-sky { animation: none; background-position: 0% 50%; } }
```

3. Main App Structure (`App.tsx`):
- Render `<main className="relative min-h-svh font-sans">`.
- Page background layer, first child of `<main>`: `<div data-s2t-ignore aria-hidden="true" className="fixed inset-0 -z-10 bg-paper" />` (warm mist `#ece7e0`, the colour the gradient fades into).
- The only content is the hero `<section>` below. There is no separate navigation bar and no footer; the pill controls, chapter label and brand mark live inside the hero.

4. The Hero (`<section>`):
- Container: `relative isolate h-svh min-h-[560px] overflow-hidden bg-ink text-white`.
- Children in this order: `<div aria-hidden="true" className="hero-sky" />`, `<div aria-hidden="true" className="hero-grain" />`, then a content wrapper `relative z-10 mx-auto h-full max-w-[1440px]` holding the four groups below.
- Animation: entrance none, scroll reveal none. The only continuous motion is the CSS `sky-drift` gradient loop (18s ease-in-out infinite alternate), stopped under `prefers-reduced-motion`; no `motion/react` components are needed on this page. Hover: only the two pill buttons (`hover:bg-white hover:text-ink transition-colors duration-150`) and the language buttons.
- Group A, wordmark (`<h1>`): `<h1 aria-label="Annual Review 2026" className="wordmark absolute inset-0 flex flex-col items-center justify-center text-[24px] font-normal text-mist sm:text-[36px]">`. Its children, all `aria-hidden="true"`, top to bottom:
  - `<span className="wm-line max-sm:hidden">ANNUAL</span>`
  - `<span className="wm-line sm:hidden">ANN</span>` and `<span className="wm-line sm:hidden">UAL</span>` (on phones each word is split into two three-letter lines)
  - the year badge, this exact SVG: `<svg aria-hidden="true" className="year-badge" viewBox="0 0 375 100" fill="none" stroke="currentColor" strokeWidth={3}><ellipse cx="105" cy="50" rx="103.5" ry="48.5" /><ellipse cx="270" cy="50" rx="103.5" ry="48.5" /><text x="105" y="52" fill="currentColor" stroke="none" textAnchor="middle" dominantBaseline="central">20</text><text x="270" y="52" fill="currentColor" stroke="none" textAnchor="middle" dominantBaseline="central">26</text></svg>` (two outlined ellipses overlapping by 45 units, "20" in the left one and "26" in the right one)
  - `<span className="wm-line max-sm:hidden">REVIEW</span>`
  - `<span className="wm-line sm:hidden">REV</span>` and `<span className="wm-line sm:hidden">IEW</span>`
  - At 1440×900 the cap height of each line is ≈265px (Koulen 381px), "ANNUAL" spans x≈248–1127, the badge is 375×100 centred between the lines with ≈22px clearance, the caps sit at y≈111–376 and y≈524–788. The 530px cap on `--wm` keeps the cap height ≈370px on 2560-wide screens.
- Group B, top-left controls: `absolute left-8 top-8 z-20 flex items-center max-md:left-6 max-md:top-[26px]`:
  - Button 1: `<button type="button" aria-label="Open menu">` with lucide `AlignRight` (`size-6 max-md:size-5`, strokeWidth 2).
  - Button 2: `<button type="button" aria-label="Toggle sound" aria-pressed={on}>` with lucide `VolumeX` when off and `Volume2` when on (same sizes); clicking toggles `on` (default off). No audio is played.
  - Both buttons: `grid h-11 w-[92px] place-items-center rounded-[50%] border-2 border-white text-[16px] font-semibold text-white transition-colors duration-150 hover:bg-white hover:text-ink max-md:h-9 max-md:w-16` (ellipse-shaped pills that touch edge to edge, no gap).
  - Note: `<span className="sound-note ml-4 block w-28 text-[14px] font-semibold leading-tight tracking-[-0.025em] max-md:hidden">Turn sound on for the full story</span>` (wraps to two lines).
- Group C, top-right: `absolute right-8 top-[42px] z-20 flex flex-col items-end gap-3 max-md:right-6 max-md:top-8`:
  - Row: `<div className="flex items-center" role="img" aria-label="Chapter progress">` with `<span className="block whitespace-nowrap px-1 text-[16px] font-semibold tracking-[-0.025em]">Prologue</span>` followed by five dots, each `<span className="mx-1 block size-1.5 rounded-full bg-white" />`.
  - Below it, the language switch (section 6).
- Group D, brand mark: `absolute inset-x-0 bottom-8 z-20 flex justify-center` containing `<span className="text-[27px] font-extrabold uppercase leading-none tracking-[-0.06em] text-black">Solvane<sup className="ml-0.5 align-top text-[9px] tracking-normal">®</sup></span>`. The brand name stays English in both languages.

5. Responsive Notes:
- Below `sm` (640px) the wordmark shows the four three-letter lines (ANN / UAL / REV / IEW) with `--wm: min(45.4vw, 21vh)` (≈177px, caps ≈124px at 390×844) and the badge between UAL and REV, scaled down to ≈174×46 with a 6px margin above and below. The `<h1>` base font size is 24px there and 36px from `sm` up (the visible size always comes from `--wm`).
- Below `md` (768px) the pills shrink to 64×36 with 20px icons, the controls move to `left-6 top-[26px]` / `right-6 top-8`, and the sound note is hidden.
- The section is always exactly one viewport tall (`h-svh`, minimum 560px); the gradient stretches with it.

6. Language (EN / 中文):
- Switch markup: `<div data-s2t-ignore role="group" aria-label="Language" className="flex rounded-full border-[1.5px] border-mist p-[2px]">` with `<button type="button" data-lang="en">EN</button>` and `<button type="button" data-lang="zh">中文</button>`, each `lang-btn h-6 rounded-full px-2.5 text-[11px] font-semibold leading-none tracking-[0.06em] transition-colors duration-200` and `aria-pressed` on the active one (the `.lang-btn` CSS in section 2 gives active `#dbdcd7` fill with `#010101` text, inactive `#dbdcd7` text).
- Default language `en`. Store the choice in `localStorage.lang` (wrap reads and writes in try/catch) and set `<html lang>` to `en` or `zh-CN` on change; also translate `document.title`.
- `LangContext` holds `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string and every `aria-label` goes through `t()`. In Chinese the wordmark lines become 年度 / 回顾 on desktop and 年 / 度 / 回 / 顾 on phones (`.wm-line` switches font, size and line-height via the CSS in section 2), and the sound note narrows to `5.2em` so it breaks after the comma.
- The Chinese dictionary must be exactly this:
```json
{
  "Solvane · Annual Review Hero": "Solvane · 年度回顾首屏",
  "Annual Review 2026": "2026 年度回顾",
  "ANNUAL": "年度",
  "REVIEW": "回顾",
  "ANN": "年",
  "UAL": "度",
  "REV": "回",
  "IEW": "顾",
  "Open menu": "打开菜单",
  "Toggle sound": "开关声音",
  "Turn sound on for the full story": "打开声音，听完整故事",
  "Chapter progress": "章节进度",
  "Prologue": "序章",
  "Language": "语言"
}
```

7. Design Constraints (do not deviate):
- Use exactly these colors: the 17 gradient stops in `.hero-sky`, `#010101` (section base, active switch text), `#dbdcd7` (wordmark, badge, switch), `#ffffff` (pills, labels, dots), `#000000` (brand mark only) and `#ece7e0` (page layer). No accent color.
- Do not add box-shadows, glows, blurs or extra gradients; depth comes only from the gradient and the grain.
- The wordmark is one flat colour (`#dbdcd7`), no outline, no gradient fill, no letter-spacing, and it is never animated.
- Every rounded element is either a full ellipse (`rounded-[50%]` pills, badge ellipses) or a full pill (`rounded-full` dots and switch); no other corner radius.
- Use only Koulen 400, Inter 600 and Inter 800; no other weights.
- Do not add photos, videos, WebGL canvases, links, menu panels or copy that are not listed above.
