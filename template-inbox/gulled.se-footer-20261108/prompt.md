Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a charcoal four-column footer with a giant lowercase wordmark across the bottom-left and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet (Hanken Grotesk for text, Bricolage Grotesque for the wordmark, Noto Sans SC for Chinese) and set the root Tailwind `--font-sans`:
`https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400..500&family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75,700&family=Noto+Sans+SC:wght@400;500&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Hanken Grotesk", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-paper: #fbfaf8;
  --color-ink: #212120;
  --color-rule: #292928;
}
html { background: #fbfaf8; color: #212120; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
```

2. The "wordmark" CSS:
Add this exact custom CSS for the giant brand wordmark. It scales with the viewport width (vw), never with a fixed pixel size:
```css
.wordmark { display: block; font-family: "Bricolage Grotesque", ui-sans-serif, system-ui, sans-serif; font-weight: 700; font-variation-settings: "wdth" 75, "opsz" 48; font-size: 37.5vw; line-height: 1; letter-spacing: 0; white-space: nowrap; margin-left: -0.03em; }
@media (min-width: 768px) { .wordmark { font-size: 27vw; } }
@media (prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; } }
```

3. Main App Structure (`App.tsx`):
- The page is a single footer block sitting at the bottom of a `#fbfaf8` page. Wrap everything in `<div className="flex min-h-screen flex-col bg-paper font-sans text-ink">`.
- First child: a decorative spacer `<div data-s2t-ignore aria-hidden="true" className="min-h-[10vh] flex-1" />` so the footer keeps 10vh of page colour above it and sits flush with the bottom of the viewport.
- No external images or videos. No icons are used.

4. Content Wrapper:
Second child: the `<footer>` with exactly these classes: `relative grid grid-cols-1 overflow-hidden bg-ink px-4 pb-4 pt-10 text-paper md:grid-cols-12 md:gap-x-[18px] md:px-[18px] md:pb-10`. It holds, in this order: the language switch, the link columns, the wordmark and the meta row. Desktop height at 1440px is about 760px.

5. The Language Switch (EN / 中文):
- Container: `<div role="group" aria-label="Language">` with classes `absolute right-4 top-3 flex items-center gap-1 text-[12px] font-[450] uppercase leading-[1.4] tracking-[0.03em] md:right-[18px]` (top-right corner of the footer, visible on mobile too).
- Content: `<button data-lang="en">EN</button>`, a `<span className="opacity-30">/</span>`, `<button data-lang="zh">中文</button>`. Each button: `opacity-30 transition-opacity duration-200 ease-out hover:opacity-100 aria-pressed:opacity-100`, the active one has `aria-pressed="true"`.
- Animation: none besides the opacity transition.

6. The Link Columns:
- Container: `<div className="grid grid-cols-12 gap-x-4 pb-[51px] md:col-span-12 md:gap-x-[18px] md:pb-0">`
- Animation: entrance none; scroll reveal none; hover: every link `transition-opacity duration-200 ease-out hover:opacity-50`.
- Layout: four columns on the 12-column grid. Mobile: every column `col-span-12`, stacked. Desktop: column 1 `md:col-span-5`; columns 2–4 `md:col-span-2` starting at `md:col-start-7`, `md:col-start-9`, `md:col-start-11`. Mobile gaps: column 2 `mt-[86px]`, columns 3 and 4 `mt-[72px]`, all `md:mt-0`.
- Every column label is an `<h3>` with `text-[12px] font-[450] uppercase leading-[1.4] tracking-[0.03em]`.
- Content:
  - Column 1 label "Mailing list"; then `<p className="mt-[13px] max-w-[480px] text-[21.9px] font-normal leading-[1.3]">` containing a link "Subscribe" (`underline decoration-1 underline-offset-[3px] transition-opacity duration-200 ease-out hover:opacity-50`) followed by the text " for first looks at new pieces, studio openings and notes from Brygga, Fogh and Atelier Nord."
  - Column 2 label "Showrooms"; list `<ul className="mt-3 text-[21.9px] font-[450] leading-[1.3]">` with block links: Copenhagen, Aarhus, Oslo, Bergen.
  - Column 3 label "Elsewhere"; same list classes: Instagram, Pinterest.
  - Column 4 label "Discover"; same list classes: Our story, Fogh, Atelier Nord, Collection.

7. The Wordmark:
- Container: `<div className="mt-[27px] pb-[28px] md:col-span-9 md:col-start-1 md:mt-[149px] md:self-end md:pb-0">`
- Content: `<span className="wordmark" aria-label="Brygga">brygga</span>` — lowercase, colour `#fbfaf8` (inherited), about 27vw on desktop (glyphs ≈ 330px tall at 1440px, ≈ 950px wide) and 37.5vw on mobile (spans the full content width).
- Animation: none.

8. The Meta Row:
- Container: `<div className="flex justify-between border-t border-rule pt-4 text-[12px] font-[450] uppercase leading-[1.4] tracking-[0.03em] text-paper/30 md:col-span-2 md:col-start-11 md:mt-0 md:block md:self-end md:border-0 md:pt-0">`
- Content: a `<button className="block uppercase transition-opacity duration-200 ease-out hover:opacity-50">Denmark / DKK</button>` and `<div className="md:mt-[5px]">© 2026 Brygga</div>`.
- Layout: desktop — two stacked lines in the bottom-right column, bottom-aligned with the wordmark. Mobile — one row under a 1px `#292928` top rule, region left and copyright right.

9. Language (EN / 中文):
- Default language `en`. The choice is stored in `localStorage.lang` (wrap reads and writes in try/catch) and mirrored to `<html lang>` (`en` / `zh-CN`).
- Keep `const ZH: Record<string, string>` and a `LangContext` holding `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`. Every visible string passes through `t()`. Brand names (Brygga, Fogh, Atelier Nord) and platforms (Instagram, Pinterest) stay in English; the wordmark stays "brygga".
- Chinese uses Noto Sans SC (neutral sans, matches the grotesk text face); under `html[lang="zh-CN"]` all `tracking-*` letter-spacing becomes 0.
- The Chinese dictionary must be exactly this:
```json
{
  "Brygga · Giant Wordmark Showroom Footer": "Brygga · 巨型字标展厅页脚",
  "Language": "语言",
  "Mailing list": "邮件订阅",
  "Subscribe": "订阅",
  "for first looks at new pieces, studio openings and notes from Brygga, Fogh and Atelier Nord.": "我们的来信，抢先看新品、展厅开幕，以及 Brygga、Fogh 与 Atelier Nord 的近况。",
  "Showrooms": "展厅",
  "Copenhagen": "哥本哈根",
  "Aarhus": "奥胡斯",
  "Oslo": "奥斯陆",
  "Bergen": "卑尔根",
  "Elsewhere": "关注我们",
  "Discover": "探索",
  "Our story": "品牌故事",
  "Collection": "全部系列",
  "Denmark / DKK": "丹麦 / 丹麦克朗"
}
```

10. Responsive Notes:
- Below `md`: columns stack in one column with the gaps listed above; the wordmark grows to 37.5vw; the meta row becomes a single line under a rule; the language switch stays in the top-right corner.
- Respect `prefers-reduced-motion`: the opacity transitions are disabled.

11. Design Constraints (do not deviate):
- Use exactly these colors and no others: #212120 (footer background), #fbfaf8 (text, wordmark, page), rgba(251,250,248,0.3) (meta row and inactive language), #292928 (mobile rule). No accent colour.
- Do not add box-shadows, gradients, borders (other than the mobile meta rule), rounded corners or background patterns.
- Use only two text sizes: 12px uppercase labels and 21.9px body/links; weights 400 and 450 only. The wordmark is the only display type.
- Hover feedback is opacity 0.5 over 0.2s ease-out only — no colour changes, no movement, no underline animation.
- No entrance or scroll-reveal animations; no icons, social glyphs, input fields or buttons styled as pills.
- Do not add sections, badges or copy that are not listed above.
