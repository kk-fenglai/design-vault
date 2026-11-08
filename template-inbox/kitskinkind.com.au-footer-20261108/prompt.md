Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a cream skincare footer in deep red typewriter type with a working email field, an underlined link list, a giant slab-serif "lilt:" wordmark and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet (Courier Prime for all text, Alfa Slab One for the wordmark, Noto Serif SC for Chinese) and set the root Tailwind `--font-mono`:
`https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Courier+Prime:wght@400&family=Noto+Serif+SC:wght@400&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-mono: "Courier Prime", "Noto Serif SC", ui-monospace, monospace;
  --color-paper: #fbf8f4;
  --color-cream: #faf3e8;
  --color-red: #c20019;
  --color-ink: #000000;
}
html { background: #fbf8f4; color: #c20019; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
```

2. The "dotted-rule" and "wordmark" CSS:
Add this exact custom CSS. The rule is a 2px line of 2px red dashes with 3px gaps; the wordmark always spans the full content width, so its size is derived from the viewport width (vw), never a fixed pixel size:
```css
.dotted-rule { height: 2px; background: repeating-linear-gradient(90deg, #c20019 0 2px, transparent 2px 5px); }
.wordmark { display: block; font-family: "Alfa Slab One", Georgia, serif; font-weight: 400; font-size: calc((100vw - 32px) / 1.69); line-height: 0.854; margin-bottom: -0.074em; overflow-x: visible; overflow-y: clip; letter-spacing: 0; white-space: nowrap; margin-left: -0.018em; }
@media (min-width: 768px) { .wordmark { font-size: calc((100vw - 80px) / 1.69); } }
@media (prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; } }
```

3. Main App Structure (`App.tsx`):
- The page is a single footer block on a `#fbf8f4` page. Wrap everything in `<div className="min-h-screen bg-paper font-mono text-red">`.
- First child: a decorative spacer `<div data-s2t-ignore aria-hidden="true" className="h-[10vh]" />` so the footer keeps 10vh of page colour above it.
- No external images or videos. Icons: lucide `ArrowRight` only.

4. Content Wrapper:
Second child: the `<footer>` with exactly these classes: `relative grid grid-cols-1 overflow-hidden bg-cream px-4 pb-4 pt-10 tracking-[0.077em] text-red md:grid-cols-2 md:gap-8 md:p-10`. It holds, in this order: the dotted rule, the subscribe column, the link column, the wordmark and (last in the DOM) the language switch. Desktop height at 1440px is about 960px.

5. The Dotted Rule:
- `<div aria-hidden="true" className="dotted-rule md:col-span-2" />` — full content width, directly at the 40px top padding.

6. The Subscribe Column:
- Container: `<div className="pt-8 md:pr-20">`
- Animation: entrance none; scroll reveal none; hover: links `transition-colors duration-300 ease-[cubic-bezier(.55,0,.1,1)] hover:text-ink`.
- Content:
  - `<p className="text-xl leading-7 lg:text-2xl lg:leading-8">` with the text "Get Lilt Notes below, say “hey” to" + space + link "@liltskin" + text ", or" + space + link "send a note" + text ".". Both links: `underline underline-offset-[3px] transition-colors duration-300 ease-[cubic-bezier(.55,0,.1,1)] hover:text-ink`.
  - `<form noValidate className="pb-6 pt-[35px]">` containing a `relative w-full md:w-[430px]` wrapper:
    - `<input type="email" placeholder="Your email" aria-label="Your email">` with classes `block w-full appearance-none rounded-full bg-transparent px-5 py-3 text-[15px] leading-5 md:leading-[22.5px] text-red shadow-sm ring-1 ring-inset ring-red outline-none placeholder:text-red focus:ring-2`.
    - Submit `<button type="submit" aria-label="Subscribe">` with classes `absolute right-2 top-1/2 inline-flex size-8 -translate-y-1/2 items-center justify-center text-base text-red transition-colors duration-300 hover:text-ink`, holding `ArrowRight size={18} strokeWidth={1.5}`.
  - Behaviour: on submit, trim the value; if it does not match `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`, show "Please enter a valid email." under the field (`mt-2 text-[13px] leading-5`, `role="alert"`) and keep the field; otherwise hide the field wrapper and show "You're on the list — talk soon." in its place (`flex h-[47px] items-center text-xl leading-7 lg:text-2xl lg:leading-8`, `role="status"`). Typing clears the error.

7. The Link Column:
- Container: `<nav aria-label="Footer" className="my-6 text-xl leading-7 md:my-0 md:pt-8 lg:text-2xl lg:leading-8">`
- Content:
  - `<span className="mb-2 flex items-center gap-3">More <ArrowRight size={22} strokeWidth={1.5} /></span>`
  - `<ul className="flex flex-col gap-2 md:flex-row md:flex-wrap md:gap-x-6 md:gap-y-0">` with these link items in order (each `underline underline-offset-[3px] transition-colors duration-300 ease-[cubic-bezier(.55,0,.1,1)] hover:text-ink`): Help, Privacy Notice, Shipping & Returns, Terms of Use, Terms of Use: Giveaways & Offers.
  - At 1440px the list wraps to three lines (Help · Privacy Notice · Shipping & Returns / Terms of Use / Terms of Use: Giveaways & Offers); on mobile it is one link per line.

8. The Wordmark:
- Container: `<a href="#" aria-label="Lilt home" className="block text-red md:col-span-2">` (it keeps the red colour on hover).
- Content: `<span aria-hidden="true" className="wordmark">lilt:</span>` — lowercase brand plus colon in Alfa Slab One, colour `#c20019`, about 1350px wide and 625px of glyph height at 1440px (line-height 0.854 puts the top of the glyphs exactly at the top of the box; the -0.074em bottom margin trims the empty space under the baseline; `overflow-y: clip` keeps the oversized line box from covering the links above); ≈ 358px wide on a 390px phone.
- Animation: none.

9. The Language Switch (EN / 中文):
- Container: `<div role="group" aria-label="Language">` with classes `absolute right-4 top-[7px] flex rounded-full border border-red p-[2px] text-[12px] leading-4 tracking-normal md:right-10` (top-right corner of the footer above the dotted rule, also visible on mobile). It is the last child of the footer in the DOM.
- Content: `<button data-lang="en">EN</button>` and `<button data-lang="zh">中文</button>`, each `rounded-full px-2 py-[3px] transition-colors duration-300 aria-pressed:bg-red aria-pressed:text-cream`; the active one has `aria-pressed="true"`.

10. Language (EN / 中文):
- Default language `en`. The choice is stored in `localStorage.lang` (wrap reads and writes in try/catch) and mirrored to `<html lang>` (`en` / `zh-CN`).
- Keep `const ZH: Record<string, string>` and a `LangContext` holding `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`. Every visible string, placeholder and aria-label passes through `t()`. The brand "Lilt", the handle "@liltskin" and the wordmark "lilt:" stay in English.
- Chinese uses Noto Serif SC 400 (the typewriter slab text reads as editorial serif); under `html[lang="zh-CN"]` all `tracking-*` letter-spacing becomes 0.
- The Chinese dictionary must be exactly this:
```json
{
  "Lilt · Giant Slab Wordmark Footer": "Lilt · 巨型粗衬线字标页脚",
  "Language": "语言",
  "Get Lilt Notes below, say “hey” to": "在下方订阅 Lilt 来信，想打招呼就找",
  ", or": "，或者",
  "send a note": "给我们写封信",
  ".": "。",
  "Your email": "你的邮箱",
  "Subscribe": "订阅",
  "Please enter a valid email.": "请输入有效的邮箱地址。",
  "You're on the list — talk soon.": "订阅成功，我们很快会来信。",
  "Footer": "页脚",
  "More": "更多",
  "Help": "帮助中心",
  "Privacy Notice": "隐私声明",
  "Shipping & Returns": "配送与退换",
  "Terms of Use": "使用条款",
  "Terms of Use: Giveaways & Offers": "使用条款：赠品与优惠活动",
  "Lilt home": "Lilt 首页"
}
```

11. Responsive Notes:
- Below `md`: one column; padding becomes `40px 16px 16px`; text drops to `text-xl leading-7`; the email field spans the full width; links stack one per line with 8px gaps; the wordmark still spans the full content width; the language switch stays in the top-right corner.
- Respect `prefers-reduced-motion`: colour transitions are disabled.

12. Design Constraints (do not deviate):
- Use exactly these colors and no others: #faf3e8 (footer), #fbf8f4 (page above the footer), #c20019 (all text, rule, outline, wordmark), #000000 (link hover only). No second accent.
- Every text element is the one typewriter face at one weight (400); the only other face is the wordmark. No bold, no italics, no uppercase labels.
- Links are always underlined (offset 3px); hover only changes the colour to #000000 over 0.3s `cubic-bezier(.55,0,.1,1)` — no movement, no opacity change.
- The only rounded shapes are the pill email field and the pill language switch; no cards, no filled buttons other than the active language.
- No shadows besides the field's `shadow-sm`, no gradients besides the dotted rule, no background textures, no entrance or scroll-reveal animations, no social icons.
- Do not add sections, badges or copy that are not listed above.
