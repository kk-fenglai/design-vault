Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a black contact footer with a serif call-out line, an email with two small pill buttons, an edge-to-edge pale blue-grey wordmark and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet: `https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400&family=Instrument+Serif&family=Noto+Sans+SC:wght@400;500&family=Noto+Serif+SC:wght@400&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter Tight", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Instrument Serif", "Noto Serif SC", ui-serif, Georgia, serif;
  --color-ink: #000000;
  --color-mist: #c4dbe0;
}
html { background: #000000; color: #c4dbe0; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .tagline { line-height: 1.3; }
```

2. Custom CSS Effects:
Add this exact CSS. The first rule is a film-grain overlay (an inline SVG `feTurbulence` noise, 10% opacity, fixed over the whole viewport). The `.wordmark-box` rules size the wordmark so its glyphs span the full container width on one line: font size is the container width × 0.3897, the box is 0.79em tall with `overflow: hidden`, so the ascenders touch the top edge, the baseline sits on the bottom edge and the last letter is cut by the right edge.
```css
body::after {
  content: ""; position: fixed; inset: 0; z-index: 30; pointer-events: none; opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
.wordmark-box { font-size: calc((100vw - 32px) * 0.3897); height: 0.79em; overflow: hidden; }
@media (min-width: 768px) { .wordmark-box { font-size: calc((100vw - 64px) * 0.3897); } }
.wordmark { display: block; white-space: nowrap; font-family: "Inter Tight", ui-sans-serif, system-ui, sans-serif; font-weight: 400; line-height: 1; letter-spacing: -0.02em; margin: -0.09em 0 0 -0.063em; }
.glow { transition: color 0.3s ease, text-shadow 0.3s ease; }
.glow:hover { text-shadow: 0 0 1.5px currentColor; }
@media (prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; } }
```

3. Main App Structure (`App.tsx`):
- Wrap everything in a `<main>` with exactly these classes: `min-h-screen bg-ink font-sans text-mist`.
- First child: an empty spacer `<div data-s2t-ignore aria-hidden="true" className="h-[10vh]" />` (the footer sits 10vh below the top of the page and ends at the bottom of the page).
- Background: solid `#000000` plus the grain overlay from section 2. No external images or videos.

4. Content Wrapper:
After the spacer, a `<div className="px-4 md:px-8">` that holds only the Footer.

5. The Footer (`<footer>`):
- Container: `footer-container relative border-t border-mist py-4 text-[14px] tracking-[-0.02em] md:py-8 md:text-[16px]`
- Animation:
  - Call-out row: scroll reveal `initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -40px 0px" }} transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}`.
  - Wordmark: each of the six letters is its own `motion.span` with `initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.3, ease: "easeInOut", delay: index * 0.08 }}`.
  - Bottom links: each `<li>` reveals with `initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: index * 0.08 }}`.
  - Hover: bottom links use the `.glow` class (0 0 1.5px text-shadow in their own color, 0.3s). The two pill buttons and the language buttons have no hover change other than the language buttons' `transition-colors duration-300`.
- Layout: three stacked parts — call-out row, wordmark block, bottom row — plus the absolutely positioned language switch.
- Content:
  - Call-out row: `<aside className="flex flex-wrap">` with two children.
    - Left: `<div className="basis-full md:basis-1/4 md:pr-4">` containing `<h2 className="text-[14px] leading-[1.2] opacity-75 md:text-[16px]">Say Hello</h2>`.
    - Right: `<div className="mt-[74px] basis-full md:mt-0 md:basis-3/4">` containing:
      - `<h3 className="tagline font-serif text-[24px] font-normal leading-[1.1] tracking-[-0.02em] md:text-[34px]">Let’s build something worth keeping.</h3>`
      - a `<div className="mt-[3px] flex items-center gap-[10px] md:gap-3">` with `<strong className="text-[24px] font-normal leading-[1.1] tracking-[-0.02em] md:text-[34px]">hello@mettlestudio.co</strong>` and a `<ul className="flex items-center gap-[6px]">` holding two pill buttons, both with classes `inline-flex h-[22px] items-center rounded-[22px] bg-mist px-2 text-[14px] text-ink md:h-[26px] md:rounded-[25.6px] md:px-[11px] md:text-[16px]`:
        - an `<a href="mailto:hello@mettlestudio.co" aria-label="Send email">` with lucide `ArrowUpRight` (size 13, strokeWidth 2);
        - a `<button type="button" aria-label="Copy email">` with lucide `Link` (size 13, strokeWidth 2). On click it writes `hello@mettlestudio.co` to `navigator.clipboard` (wrapped in try/catch) and shows "Copied!" for 1.6s in a `<span className="pointer-events-none absolute left-full top-1/2 ml-2 -translate-y-1/2 whitespace-nowrap text-[14px] md:text-[16px]">` next to the button (its `<li>` is `relative`), fading opacity 0 → 1 → 0 with `transition-opacity duration-300`.
  - Wordmark block: `<div className="mt-4 border-t border-mist pt-5 md:mt-[80px] md:border-t-0 md:pt-0">` (a 1px rule above the wordmark only on mobile) containing `<a href="#" aria-label="Mettle" className="block">` → `<div className="wordmark-box" aria-hidden="true">` → `<span className="wordmark">` with the letters M, e, t, t, l, e as six spans.
  - Bottom row: `<div className="mt-4 flex items-baseline justify-between md:mt-8">` with `<span className="whitespace-nowrap">© 2026 Mettle</span>` on the left and `<ul className="flex gap-2 md:gap-4">` on the right with four `<a href="#" className="glow">` links: Jobs, Journal, Vimeo, Terms.
  - Language switch: see section 6.

6. Language (EN / 中文):
- Switch: `<div role="group" aria-label="Language" className="absolute right-0 top-4 flex gap-[6px] md:top-8">` with two `<button type="button" data-lang="en">EN</button>` and `<button type="button" data-lang="zh">中文</button>`, both `inline-flex h-[22px] items-center rounded-[22px] border border-mist px-2 text-[12px] leading-none transition-colors duration-300 md:h-[26px] md:rounded-[25.6px] md:px-[11px] md:text-[13px]`; the active one adds `bg-mist text-ink` and `aria-pressed="true"`. It sits in the footer's top-right corner on every width, mobile included.
- Default language is `en`. Store the choice in `localStorage.lang` (reads and writes wrapped in try/catch) and set `<html lang>` to `en` or `zh-CN` on change.
- Keep a `LangContext` with `{ lang, setLang }` and a `useT()` hook returning `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string and every `aria-label` goes through `t()`. "Mettle", the email address and "Vimeo" stay in English.
- The Chinese dictionary must be exactly this:
```json
{
  "Say Hello": "打个招呼",
  "Let’s build something worth keeping.": "一起做点值得留下来的东西。",
  "Send email": "发送邮件",
  "Copy email": "复制邮箱",
  "Copied!": "已复制！",
  "© 2026 Mettle": "© 2026 Mettle 工作室",
  "Jobs": "招聘",
  "Journal": "手记",
  "Terms": "条款",
  "Language": "语言",
  "Mettle · Giant Wordmark Contact Footer": "Mettle · 巨型字标联系页脚"
}
```

7. Responsive Notes:
- Below `md` (768px): the gutter is 16px (`px-4`), footer padding `py-4`, text 14px; the call-out stacks ("Say Hello" on top, the serif line 74px below it); the serif line and email drop to 24px; pill buttons become 22px tall; a 1px `border-mist` rule appears above the wordmark; the wordmark still spans the full width on one line (font size = (100vw − 32px) × 0.3897).
- From `md`: 32px gutter and no max width (the footer and wordmark keep growing with the viewport, 1376px wide at 1440), "Say Hello" takes the left quarter and the serif line + email the right three quarters.
- Respect `prefers-reduced-motion`: show everything without the reveal and fade animations.

8. Design Constraints (do not deviate):
- Use exactly two colors: `#000000` for the background and `#c4dbe0` for all text, rules and pill fills; the only text on a `#c4dbe0` fill is `#000000`. No other accent colors.
- Use only font weight 400 everywhere, including the wordmark and the email.
- Do not add box-shadows, gradients, blurs or rounded panels; depth comes only from the 1px `border-mist` rules and the 10% grain.
- The wordmark is live text in Inter Tight, one line, edge to edge; do not scale it with `transform`, do not wrap it, do not add a second line.
- Do not add link columns, a newsletter field, social icons or any copy beyond the strings listed above.
