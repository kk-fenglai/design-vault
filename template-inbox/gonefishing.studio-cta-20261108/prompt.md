Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a black contact CTA band with a full-width cream pill button and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet (Instrument Sans for all Latin text, Noto Sans SC for Chinese) and set the root Tailwind `--font-sans`:
`https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500&family=Noto+Sans+SC:wght@400;500&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Instrument Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-ink: #000000;
  --color-cream: #fef7ee;
  --color-clay: #d97757;
}
html { background: #fef7ee; color: #000000; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
```

2. The "cta-pill" CSS:
Add this exact custom CSS for the giant pill button label. On mobile the label scales with the viewport width (vw); from 768px it is a fixed 80px:
```css
.cta-pill { font-size: 10.25vw; line-height: 1.3; letter-spacing: -0.01em; }
@media (min-width: 768px) { .cta-pill { font-size: 80px; } }
html[lang="zh-CN"] .cta-head span { display: block; }
@media (prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; } }
```

3. Main App Structure (`App.tsx`):
- The page shows only this one block, vertically centred on a `#fef7ee` page. Wrap everything in `<div className="flex min-h-screen flex-col justify-center bg-cream font-sans text-ink">`.
- Children in order: a decorative spacer `<div data-s2t-ignore aria-hidden="true" className="h-[10vh] shrink-0" />`, the `<footer>` block, and a second identical spacer. This keeps 10vh of cream above and below the band.
- No external images or videos. No icons are used.

4. Content Wrapper:
The block is the page's closing contact band, built as a `<footer>` with exactly these classes: `relative bg-ink px-3 pb-6 pt-8 text-cream md:pb-8 md:pt-12`. It is full-bleed (no max-width); content sits 12px from the left and right edges. It holds, in this order: the language switch, the headline, the pill button and the bottom row. Height is about 503px at 1440px and about 400px at 390px.

5. The Language Switch (EN / 中文):
- Container: `<div role="group" aria-label="Language">` with classes `absolute right-3 top-3 flex items-center gap-1 text-[12px] font-medium uppercase leading-[1.3] md:top-4` (top-right corner of the band, visible on mobile too).
- Content: `<button data-lang="en">EN</button>`, a `<span className="opacity-40">/</span>`, `<button data-lang="zh">中文</button>`. Each button: `uppercase opacity-40 transition-opacity duration-200 ease-out hover:opacity-100 aria-pressed:opacity-100`; the active one has `aria-pressed="true"`.

6. The Headline:
- Element: `<p className="cta-head text-[32px] font-normal leading-[1.3] tracking-[-0.01em] md:text-[48px]">` (a paragraph, not a heading tag), colour `#fef7ee`.
- Content: two spans, `<span className="md:block">Have an idea worth building?</span>` + a space + `<span className="md:block">Tell us about it over coffee.</span>`. Desktop: exactly two lines, left-aligned (≈ 48px, line height 62px). Mobile: wraps naturally across three lines at 32px. In Chinese both spans are always block lines (`.cta-head span { display: block }` under `html[lang="zh-CN"]`), so each sentence keeps its own line.
- Animation: entrance none; scroll reveal none.

7. The Pill Button:
- Element: `<a href="mailto:hello@slackwater.studio" className="cta-pill mt-6 flex h-[120px] w-full items-center justify-center rounded-full bg-cream font-normal uppercase text-ink transition-[color,background-color,transform] duration-[350ms] ease-[cubic-bezier(0.165,0.84,0.44,1)] hover:scale-[1.01] hover:bg-clay md:h-[224px]">`
- Content: "Start a chat" (rendered uppercase). It spans the full content width (1416px at 1440px), 224px tall on desktop and 120px on mobile, fully rounded ends, text `#000000` centred.
- Animation: entrance none; hover — background fades from `#fef7ee` to `#d97757` and the pill scales to 1.01 over 0.35s `cubic-bezier(0.165, 0.84, 0.44, 1)`.

8. The Bottom Row:
- Container: `<div className="mt-6 flex flex-col gap-3 pt-2 text-[12px] font-medium uppercase leading-[1.3] tracking-[-0.01em] md:flex-row md:items-start md:justify-between md:text-[14px]">`
- Content: left, `<a href="mailto:hello@slackwater.studio" className="block underline decoration-[0.09em] underline-offset-2 hover:no-underline">hello@slackwater.studio</a>`; right, `<ul className="flex gap-6">` with two `<li>` holding the same link classes (inline): "Instagram" and "LinkedIn".
- Layout: the row sits 32px under the pill (24px margin + 8px top padding). Desktop — one row, email left and the two links right, 24px apart. Mobile — email on its own line, the two links on the next line, 12px between the lines.
- Animation: hover removes the underline (instant, no transition).

9. Language (EN / 中文):
- Default language `en`. The choice is stored in `localStorage.lang` (wrap reads and writes in try/catch) and mirrored to `<html lang>` (`en` / `zh-CN`).
- Keep `const ZH: Record<string, string>` and a `LangContext` holding `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`. Every visible string passes through `t()`. The brand name Slackwater, the email address and the platforms (Instagram, LinkedIn) stay in English.
- Chinese uses Noto Sans SC (neutral grotesk site → neutral Chinese sans) at the same weights; under `html[lang="zh-CN"]` all `tracking-*` letter-spacing becomes 0.
- The Chinese dictionary must be exactly this:
```json
{
  "Slackwater · Giant Pill Contact CTA": "Slackwater · 巨型胶囊联系 CTA",
  "Language": "语言",
  "Have an idea worth building?": "有个值得做的想法？",
  "Tell us about it over coffee.": "来杯咖啡，说给我们听。",
  "Start a chat": "聊聊看"
}
```

10. Responsive Notes:
- Below `md`: padding 32px top / 24px bottom; headline 32px and wraps; the pill is 120px tall with a 10.25vw label (≈ 40px at 390px) so it never wraps; the bottom row stacks; the language switch stays in the top-right corner, 12px from the top.
- Respect `prefers-reduced-motion`: transitions are disabled.

11. Design Constraints (do not deviate):
- Use exactly these colors and no others: #000000 (band background, button text), #fef7ee (page, headline, links, pill), #d97757 (pill hover only).
- Do not add box-shadows, gradients, borders, outlines or background textures. The pill is the only rounded shape.
- One typeface family, weights 400 and 500 only; the headline is regular (400), never bold; the pill label is regular uppercase.
- No entrance or scroll-reveal animations, no icons or arrow glyphs inside the pill, no social logos — the links are plain underlined uppercase words.
- Do not add sections, badges, forms or copy that are not listed above.
