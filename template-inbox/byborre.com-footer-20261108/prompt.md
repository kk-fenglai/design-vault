Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a near-black footer with a giant two-word slogan whose second word carries a drifting knit-pixel texture, plus an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet (Inter for Latin text, Noto Sans SC for Chinese) and set it as the root Tailwind `--font-sans`:
`https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Noto+Sans+SC:wght@400;500&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-paper: #f5f5f0;
  --color-ink: #1b1b1b;
  --color-yarn: #f0eee4;
  --color-label: #888888;
  --color-seam: #3d3d3b;
  --color-signal: #fae210;
}
html { background: #1b1b1b; color: #ffffff; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
```

2. The "slogan" and "knit" CSS:
Add this exact custom CSS. `.slogan` is the giant slogan word, sized in vw. `.knit` punches a grid of small upright rectangular holes into the second word with two `repeating-linear-gradient` mask layers (the holes appear only where both layers are transparent, 0.02em × 0.035em on a 0.12em pitch) and drifts the hole rows downward forever. No images are used for the texture.
```css
.slogan { display: block; font-size: 28vw; font-weight: 500; line-height: 1; letter-spacing: -0.03em; white-space: nowrap; }
@media (min-width: 768px) { .slogan { font-size: min(15vw, 288px); line-height: 0.93; } }
.cap { max-width: 1920px; margin-inline: auto; }
html[lang="zh-CN"] .slogan { line-height: 1.3; letter-spacing: 0; }
.knit {
  color: #f0eee4;
  -webkit-mask-image: repeating-linear-gradient(90deg, #000 0 0.1em, transparent 0.1em 0.12em), repeating-linear-gradient(180deg, #000 0 0.085em, transparent 0.085em 0.12em);
  mask-image: repeating-linear-gradient(90deg, #000 0 0.1em, transparent 0.1em 0.12em), repeating-linear-gradient(180deg, #000 0 0.085em, transparent 0.085em 0.12em);
  -webkit-mask-composite: source-over;
  mask-composite: add;
  animation: knit-drift 1.6s linear infinite;
}
@keyframes knit-drift { from { -webkit-mask-position: 0 0, 0 0; mask-position: 0 0, 0 0; } to { -webkit-mask-position: 0 0, 0 0.12em; mask-position: 0 0, 0 0.12em; } }
.legal-link { position: relative; }
.legal-link::after { content: ""; position: absolute; left: 0; right: 0; bottom: -3px; height: 1px; background: #ffffff; opacity: 0; transition: opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
.legal-link:hover::after { opacity: 1; }
@media (prefers-reduced-motion: reduce) { .knit { animation: none; } * { transition: none !important; } }
```

3. Main App Structure (`App.tsx`):
- The page holds only this footer. Wrap everything in `<div className="bg-paper font-sans">` (the `#f5f5f0` page colour; the `html` background is `#1b1b1b`, so the area below the footer reads as footer when the viewport is taller than the page).
- First child: a decorative spacer `<div data-s2t-ignore aria-hidden="true" className="h-[10vh]" />` so the footer keeps 10vh of page colour above it.
- No external images or videos. No lucide icons are used.

4. Content Wrapper:
Second child: the `<footer>` with exactly these classes: `relative rounded-t-[24px] bg-ink text-[13px] leading-[1.5] text-white`. Only the two top corners are rounded (24px). It holds, in this order: the slogan row, the lower row, and the language switch (last in the DOM, positioned absolutely). Desktop height at 1440px is about 540px.

5. The Slogan Row:
- Container: an outer `<div className="border-b border-seam">` (the full-width 1px line under the slogan) holding `<div className="cap flex flex-wrap px-4 pb-7 pt-9 lg:px-6 lg:pb-9 lg:pt-14">`. `.cap` stops the content at 1920px and centres it on wider screens.
- Animation: entrance none; scroll reveal none; hover none. The only motion is the `.knit` drift (1.6s linear infinite).
- Layout: two words side by side, each exactly half the row from `md` up (`md:w-1/2`); below `md` each word takes the full width (`w-full`), so the slogan breaks into two lines on phones.
- Content:
  - Word 1: `<span className="slogan w-full text-white md:w-1/2">Ideas,</span>` (pure white `#ffffff`)
  - Word 2: `<span className="slogan knit w-full md:w-1/2">looped</span>` (yarn `#f0eee4` with the knit holes)

6. The Lower Row:
- Container: `<div className="cap grid grid-cols-1 px-4 py-7 md:grid-cols-2 md:grid-rows-[auto_1fr] lg:px-6 lg:py-8">`
- Animation: entrance none; scroll reveal none; hover: column links none (no colour, underline or background change); legal links fade in a 1px white underline (`.legal-link`, 0.3s); every link and button keeps `transition-colors duration-150`.
- Layout: left half = wordmark (top) and legal row (bottom, `md:self-end`); right half = the link grid spanning both rows. Below `md` the order is wordmark, link grid, legal row.
- Content:
  - Wordmark: `<a href="#" aria-label="Purlhaus home" className="flex h-[18px] w-fit items-center gap-2 md:col-start-1 md:row-start-1">` containing this exact SVG (18×18, a knit stitch drawn as two stacked V chevrons) followed by `<span className="text-[15px] font-medium uppercase leading-none tracking-[0.18em]">Purlhaus</span>`:
    `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M2 2 L9 8 L16 2"/><path d="M2 9 L9 15 L16 9"/></svg>`
  - Link grid: `<nav aria-label="Footer" className="my-16 grid grid-cols-2 gap-8 md:col-start-2 md:row-span-2 md:row-start-1 md:mb-16 md:mt-0 md:grid-cols-3 md:gap-y-12 xl:grid-cols-4">` with four columns, each `<div className="flex flex-col gap-4">`:
    - Heading: `<h2 className="text-[10px] font-normal uppercase leading-tight text-label">`
    - List: `<ul className="flex flex-col gap-2">`, each link `<a href="#" className="text-[16px] leading-6 text-white transition-colors duration-150">`
    - Studio: Open roles, People, Our origins
    - Making: Showroom, Questions, How we knit
    - Library: Newsroom, Swatch tool, Support
    - Reach: Write to us, LinkedIn, Instagram
  - Legal row: `<div className="flex flex-col gap-9 text-[10px] leading-[1.25] md:col-start-1 md:row-start-2 md:flex-row md:items-center md:gap-8 md:self-end">`
    - `<p className="pt-1">©2026 PURLHAUS<sup>®</sup></p>`
    - `<div className="flex flex-row items-center gap-8 uppercase">` with `<a href="#" className="legal-link transition-colors duration-150">Terms of use</a>`, `<a href="#" className="legal-link transition-colors duration-150">Privacy</a>`, `<button type="button" className="legal-link uppercase transition-colors duration-150">Cookie preferences</button>`

7. Language (EN / 中文):
- Container: `<div role="group" aria-label="Language">` with classes `absolute right-4 top-3 flex items-center gap-1 lg:right-6`: top-right corner of the footer, above the slogan, visible on phones too.
- Buttons: `<button type="button" data-lang="en">EN</button>` and `<button type="button" data-lang="zh">中文</button>`, each with `rounded-lg px-2 py-1 text-[10px] uppercase leading-[1.25] text-white transition-colors duration-150 hover:bg-signal hover:text-ink aria-pressed:bg-paper aria-pressed:text-ink`; the active one has `aria-pressed="true"`.
- Default language is English. Store the choice in `localStorage.lang` (wrap reads and writes in try/catch) and set `<html lang>` to `en` or `zh-CN` on every switch.
- `t(s)` returns `ZH[s] ?? s` when the language is `zh`, otherwise `s`. Every visible string goes through `t()`; brand names (Purlhaus, PURLHAUS, LinkedIn, Instagram) stay in English. The Chinese dictionary must be exactly this:
```json
{
  "Purlhaus · Knit-Texture Slogan Footer": "Purlhaus · 针织纹理标语页脚",
  "Language": "语言",
  "Purlhaus home": "Purlhaus 首页",
  "Footer": "页脚导航",
  "Ideas,": "所想，",
  "looped": "织成形",
  "Studio": "工作室",
  "Open roles": "加入我们",
  "People": "团队",
  "Our origins": "品牌由来",
  "Making": "制造",
  "Showroom": "展厅",
  "Questions": "常见问题",
  "How we knit": "我们怎么织",
  "Library": "资料",
  "Newsroom": "新闻",
  "Swatch tool": "色样工具",
  "Support": "帮助中心",
  "Reach": "联系",
  "Write to us": "写信给我们",
  "Terms of use": "使用条款",
  "Privacy": "隐私政策",
  "Cookie preferences": "Cookie 设置"
}
```

8. Responsive Notes:
- Below `md`: the slogan words stack on two lines at `28vw` (line-height 1); the link grid becomes two columns (`grid-cols-2`, 32px gap) between `my-16` margins; the legal row stacks the copyright above the three links (`gap-9`).
- From `md`: the slogan is one line at `15vw` (line-height 0.93), each word half the width; the link grid has three columns, four from `xl`.
- From 1920px the slogan stops growing (288px) and both rows stay 1920px wide, centred; the footer background and the seam line still run full width.
- The language switch stays in the top-right corner at every width.
- Respect `prefers-reduced-motion`: stop the knit drift and all transitions.

9. Design Constraints (do not deviate):
- Use exactly these colors and no others: `#1b1b1b`, `#f5f5f0`, `#ffffff`, `#f0eee4`, `#888888`, `#3d3d3b`, and `#fae210` only as the language-button hover fill.
- Do not add box-shadows, gradients (other than the two mask layers), glows or blurs anywhere.
- The slogan is the only large type; every other text is 16px (column links), 15px (wordmark) or 10px (labels, legal, language buttons).
- Round only the footer's two top corners (24px) and the 8px language buttons; nothing else gets a radius or a border except the single 1px `#3d3d3b` line under the slogan row.
- The knit texture is made only with the CSS mask above; do not use images, SVG patterns or canvas for it.
- Do not add icons, social glyphs, newsletter forms, badges or copy that are not listed above.
