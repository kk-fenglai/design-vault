Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a pale-yellow-to-gold footer with a newsletter column, three small link columns, a full-width serif wordmark and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Newsreader:wght@300&family=DM+Sans:wght@400;700&family=Noto+Sans+SC:wght@400;700&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "DM Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Newsreader", "Noto Serif SC", ui-serif, Georgia, serif;
  --color-sun: #fffab4;
  --color-glow: #f7c02b;
  --color-pearl: #fffbf0;
  --color-ink: #1b1b1b;
  --color-rule: #2c2c2c;
}
html {
  min-height: 100%;
  background-color: #fffab4;
  background-image: linear-gradient(#fffab4 0 50%, #f7c02b 50% 100%);
  color: #1b1b1b;
  -webkit-font-smoothing: antialiased;
}
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
```
The `html` background is only the page around the footer (pale yellow above it, gold below it) so the footer edges blend in. The wordmark is the brand name and stays in Latin letters in both languages, so no Chinese serif font is loaded.

2. Custom CSS Effects:
Add this exact CSS for the footer gradient and the wordmark:
```css
.sun-glow {
  background-image: linear-gradient(#fffab4 40%, #f7c02b 89%, #f7c02b);
}
.wordmark-box { height: 0.75em; overflow: hidden; line-height: 1; font-size: calc((100vw - 30px) / 3.6); }
@media (min-width: 768px) { .wordmark-box { font-size: calc(96vw / 3.6); } }
.wordmark {
  display: block;
  font-family: "Newsreader", ui-serif, Georgia, serif;
  font-weight: 300;
  letter-spacing: -0.02em;
  white-space: nowrap;
  line-height: 1;
}
@media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
```
`.wordmark-box` sizes the word from the viewport width (≈ 3.55em wide, so it spans the container in one line at every width) and is 0.75em tall, so the baseline sits on the footer's bottom edge and the letters press against it.

3. Main App Structure (`App.tsx`):
- Wrap everything in `<main className="py-[10vh] font-sans text-ink">`. The 10vh above and below only frames the block; it holds exactly one child, the Footer.
- Provide `LangContext` (see section 6) around `<main>`.
- No images or videos anywhere; the wordmark is live text.

4. The Footer (`<footer>`):
- Container: `<footer className="sun-glow relative">` with `<div className="footer-container mx-auto w-[calc(100%-30px)] pt-[46px] md:w-[96%] md:pt-20">`.
- Top grid: `<div className="grid grid-cols-2 gap-4 pb-[30px] md:grid-cols-3 md:gap-x-16 md:gap-y-10 md:pb-8 lg:grid-cols-[2.5fr_1fr_1fr_1fr] lg:gap-y-4">`.
  - Newsletter column: `<div className="col-span-2 pb-[30px] md:col-span-3 md:pb-0 lg:col-span-1 lg:border-r lg:border-ink lg:pr-16">`:
    - Heading `<h3 className="mb-4 text-[12px] font-bold uppercase leading-[1.5] tracking-[1.6px]">Newsletter</h3>`
    - Text `<p className="mb-4 text-[14.4px] leading-[1.4]">Get a short note each month on new programs and care tips.</p>`
    - Form `<form className="flex flex-col gap-3 md:flex-row md:items-center md:gap-4" onSubmit={(e) => e.preventDefault()}>`: input `<input type="email" aria-label="Email address" placeholder="Your email address" className="h-[42px] w-full border-0 border-b border-ink bg-transparent py-2 text-[14.4px] outline-none placeholder:text-ink md:h-11 md:w-[329px]" />` and button `<button type="submit" className="h-[50px] w-full rounded-full border border-ink bg-transparent px-5 text-[12px] uppercase tracking-[1.6px] transition-colors duration-300 ease-[cubic-bezier(0.215,0.61,0.355,1)] hover:bg-ink hover:text-pearl md:h-11 md:w-[131px]">Sign up</button>`
    - Legal row `<div className="flex flex-col gap-2 pt-4 text-[11.2px] leading-[1.5] md:flex-row md:gap-6">`: "© 2026 Sunmere Care" (`<span>`), "Privacy Notice" and "Terms of Use" (`<a href="#" className="transition-opacity duration-300 hover:opacity-70">`).
  - Three link columns, each `<div>` with a heading `<h3 className="mb-4 text-[12px] font-bold uppercase leading-[1.5] tracking-[1.6px]">` and `<ul className="flex flex-col">` of `<li><a href="#" className="block py-2 text-[14.4px] leading-6 opacity-70 transition-opacity duration-300 hover:opacity-100">…</a></li>`:
    - "Our care": "How care works", "Programs", "Client stories"
    - "Reach us": "Contact", "Member login"
    - "Follow along": "Instagram", "LinkedIn"
- Divider: `<div className="h-px bg-rule" />` (full container width).
- Wordmark: `<div aria-hidden="true" className="pt-[30px] md:pt-8"><div className="wordmark-box"><span className="wordmark">Sunmere</span></div></div>` — black (#1b1b1b) text, left-aligned, last element of the footer, no margin below it.
- Language switch: last child of the `<footer>`, `absolute right-[15px] top-3 md:right-[2vw] md:top-5` (see section 6).
- Animation: no entrance or scroll-reveal animation. Hover only: links fade from 70% to 100% opacity (0.3s), legal links fade to 70%, the Sign up button fills #1b1b1b with #fffbf0 text (0.3s, `cubic-bezier(0.215, 0.61, 0.355, 1)`). No pointer effects.

5. Responsive Notes:
- The container is 96% of the viewport at every width from `md` up, with no max width, so on 1920px and 2560px screens the columns spread out and the wordmark keeps growing with the viewport.
- `lg` (1024px) and up: four columns `2.5fr 1fr 1fr 1fr` with 64px column gaps; the newsletter column has a 1px #1b1b1b right rule and 64px right padding; input and button sit in one row; legal row is horizontal.
- `md` to `lg` (768px to 1023px): the newsletter takes the full first row, still with input and button in one row and no rule beside it; the three link columns share the second row equally.
- Below `md`: the newsletter column spans both columns, with input and button stacked full width (button 50px tall) and the legal items stacked; the three link columns flow into a 2-column grid (16px gap); the wordmark still spans the full width in one line, scaled from `100vw`.
- Respect `prefers-reduced-motion`: drop the hover transitions.

6. Language (EN / 中文):
- Switch: `<div role="group" aria-label="Language" className="flex items-center gap-0.5 rounded-full bg-pearl/60 p-1 text-[11px] uppercase tracking-[2px]">` with `<button data-lang="en">EN</button>` and `<button data-lang="zh">中文</button>`, each `h-7 rounded-full px-3 transition-colors duration-300`; active `bg-pearl text-ink`, inactive `text-ink/70 hover:text-ink`; the active one has `aria-pressed="true"`. Visible at every width.
- Default `en`; store the choice in `localStorage.lang` (wrap reads and writes in try/catch); set `<html lang>` to `en` / `zh-CN` on change.
- `LangContext` holds `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string, placeholder and aria-label goes through `t()`; the link columns are a function `columns(t)`. "Sunmere", "Instagram" and "LinkedIn" stay in English.
- The Chinese dictionary must be exactly this:
```json
{
  "Newsletter": "订阅简讯",
  "Get a short note each month on new programs and care tips.": "每月一封短信，告诉你新的照护项目和日常小贴士。",
  "Your email address": "你的邮箱地址",
  "Email address": "邮箱地址",
  "Sign up": "订阅",
  "© 2026 Sunmere Care": "© 2026 Sunmere Care 版权所有",
  "Privacy Notice": "隐私声明",
  "Terms of Use": "使用条款",
  "Our care": "我们的照护",
  "How care works": "照护流程",
  "Programs": "照护项目",
  "Client stories": "客户故事",
  "Reach us": "联系我们",
  "Contact": "联络方式",
  "Member login": "会员登录",
  "Follow along": "关注我们",
  "Language": "语言",
  "Sunmere · Giant Serif Wordmark Footer": "Sunmere · 巨型衬线字标页脚"
}
```

7. Design Constraints (do not deviate):
- Use exactly these colors: #fffab4, #f7c02b (gradient only), #1b1b1b (all text, rules, button outline), #2c2c2c (horizontal divider), #fffbf0 (button hover text, switch). Text is dimmed only with opacity 70%, never with grey hex values.
- The footer background is the vertical #fffab4 → #f7c02b gradient only; do not add patterns, photos, glows or blur.
- Do not add box-shadows, cards or filled buttons; the only button is the 1px outlined pill.
- Headings are 12px DM Sans 700 uppercase with 1.6px tracking; links and body copy are DM Sans 400; Newsreader 300 is used only for the wordmark.
- Radii: only the full pill on the button and the switch; everything else is square.
- Keep the wordmark as one line of live text spanning the full container width; do not replace it with an image, outline it, or add a gradient fill to it.
- Do not add social icons, logos, badges or copy beyond those listed.
