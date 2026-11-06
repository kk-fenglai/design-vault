Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a coral candy-brand footer: small uppercase links on the left, a giant white graffiti wordmark bleeding off the right, and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=Permanent+Marker&family=Noto+Sans+SC:wght@400;500;700&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-tag: "Permanent Marker", cursive;
  --color-page: #ffffff;
  --color-coral: #ff634b;
  --color-ink: #231f20;
  --color-paper: #ffffff;
}
html { background: #ffffff; color: #231f20; -webkit-font-smoothing: antialiased; -webkit-text-size-adjust: 100%; text-size-adjust: 100%; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
```

2. Custom CSS Effects:
2a. The graffiti wordmark lockup. Add this exact CSS. Every desktop size is a multiple of `--u` = `min(1vw, 15.8px)`, so the lockup scales with the screen up to a 1215px-wide cap (reached at about 1580px); the drips are in `em` so they follow the tag font size at every breakpoint. Below 768px the whole lockup turns 90° counter-clockwise and stands upright in the right half of the footer.
```css
.lockup { --u: min(1vw, 15.8px); position: absolute; right: -15px; bottom: calc(var(--u) * -1.6); width: calc(var(--u) * 77); height: calc(var(--u) * 29); pointer-events: none; color: #ffffff; }
.lockup-tag { position: absolute; left: calc(var(--u) * 0.5); top: calc(var(--u) * 5); font-family: "Permanent Marker", cursive; font-size: calc(var(--u) * 21.5); line-height: 0.8; letter-spacing: -0.01em; white-space: nowrap; transform: rotate(-6deg); transform-origin: 0 100%; }
.lockup-sub { position: absolute; left: calc(var(--u) * 13); bottom: 0; font-family: "Inter", sans-serif; font-weight: 500; font-size: calc(var(--u) * 8.2); line-height: 0.82; letter-spacing: -0.035em; white-space: nowrap; }
.drip { position: absolute; width: 0.044em; border-radius: 0 0 0.023em 0.023em; background: #ffffff; }
.drip::after { content: ""; position: absolute; left: 50%; bottom: -0.021em; width: 0.063em; height: 0.063em; border-radius: 50%; background: #ffffff; transform: translateX(-50%); }
@media (max-width: 767px) {
  .lockup { right: auto; bottom: auto; left: 50%; top: 50%; width: 112vw; height: 44vw; transform: translate(-50%, -50%) translate(2px, -34px) rotate(-90deg); }
  .lockup-tag { top: 10vw; font-size: 27vw; }
  .lockup-sub { left: 16vw; font-size: 11.6vw; }
}
```
2b. The language buttons:
```css
.lang-btn { height: 30px; padding: 0 12px; font-size: 12px; font-weight: 700; letter-spacing: 0.8px; text-transform: uppercase; color: #231f20; background: #ff634b; transition: background-color .2s, color .2s; }
.lang-btn[aria-pressed="true"] { background: #231f20; color: #ffffff; }
.lang-btn[aria-pressed="false"]:hover { background: #ffffff; }
html[lang="zh-CN"] .lang-btn { letter-spacing: 0; }
```

3. Main App Structure (`App.tsx`):
- The page is a preview of the footer block. Render `<div className="min-h-screen bg-page font-sans text-ink">` containing, in this order: a spacer `<div data-s2t-ignore className="h-[10vh]" />` and the `<footer>` (section 4). Nothing else on the page; the footer sits at the bottom of the content with white page above it.
- No external images or videos. The wordmark is live text plus CSS drips; the three social icons are the inline SVGs in 4.3.
- Keep `lang` state (`"en"` default) in a `LangContext` (see section 6).

4. The Footer (`<footer>`):
- Container: `<footer className="relative overflow-x-clip bg-coral pt-[30px] text-ink md:pt-[80px]">`. The lockup is allowed to hang over the black bottom bar (its descender crosses it); the footer clips only horizontally, so the right end of the tag is cut off at the screen edge.
- Animation: none on enter, no scroll reveal. Hover: the product and help links get an underline (`underline-offset-[3px]`, `transition-all duration-300`); the social icons scale to 1.07 over 300ms (`transition-transform duration-300 hover:scale-[1.07]`); colors never change on hover.
- Inside the footer, in this order: the top area (4.1), the bottom bar (4.5), the language switch (4.6).

4.1 Top area: `<div className="pl-[30px] md:pl-[max(50px,calc((100%-1480px)/2+50px))]">` (no right padding, so the lockup can reach the edge) holding `<div className="flex max-w-[1540px] gap-[8px] md:gap-[16px]">` with two children: the link column (4.2) and the wordmark column (4.4).

4.2 Link column: `<div className="flex w-1/2 flex-col md:w-[266px] md:shrink-0">` containing:
- `<h2 className="mb-[20px] text-[18px] font-medium uppercase leading-none tracking-[0.8px]">Shop Sweet Supreme</h2>`
- `<ul className="flex flex-col gap-[10px] md:gap-[11px]">` with five product links, each `<li><a href="#" className="block text-[14px] uppercase leading-[16px] tracking-[0.8px] underline-offset-[3px] transition-all duration-300 hover:underline">`: "Mixed Crate", "Burnt Caramel", "Yuzu Fizz", "Toasted Sesame", "Triple Cocoa Crunch". Then two larger standalone links in the same list, each `<li className="mt-[10px] md:mt-[9px]"><a href="#" className="block text-[18px] font-medium uppercase leading-[20px] tracking-[0.8px] underline-offset-[3px] transition-all duration-300 hover:underline">`: "Questions", "Find a Shop".
- The social row (4.3), pushed to the bottom of the column.

4.3 Social row: `<ul className="mb-[45px] mt-auto flex gap-[30px] pt-[40px] md:mb-[76px] md:gap-[40px] md:pt-[70px]">`, three `<li><a href="#" aria-label="Instagram|TikTok|YouTube" className="block">` holding these exact SVGs, each with `className="size-[24px] transition-transform duration-300 hover:scale-[1.07] md:size-[30px]"`, `viewBox="0 0 24 24"`:
- Instagram (outline, `fill="none" stroke="currentColor" strokeWidth={2.4}`): `<rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.6" cy="6.4" r="1.2" fill="currentColor" stroke="none"/>`
- TikTok (`fill="currentColor"`): `<path d="M13.2 2h3.1c.3 2.3 1.7 3.8 4 4.1v3.1c-1.5 0-2.8-.4-4-1.2v6.6a6.1 6.1 0 1 1-6.1-6.1c.3 0 .6 0 .9.1v3.2a3 3 0 1 0 2.1 2.8V2z"/>`
- YouTube (`fill="currentColor"`): `<path d="M22.4 7.2a2.8 2.8 0 0 0-2-2C18.7 4.7 12 4.7 12 4.7s-6.7 0-8.4.5a2.8 2.8 0 0 0-2 2C1.2 8.9 1.2 12 1.2 12s0 3.1.4 4.8a2.8 2.8 0 0 0 2 2c1.7.5 8.4.5 8.4.5s6.7 0 8.4-.5a2.8 2.8 0 0 0 2-2c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM9.8 15.1V8.9l5.6 3.1-5.6 3.1z"/>`

4.4 Wordmark column: `<div aria-hidden="true" className="relative w-1/2 md:h-[min(29vw,458px)] md:w-auto md:flex-1">` holding `<div className="lockup">` with:
- `<div className="lockup-tag">MONDO …drips</div>` — the word "MONDO" followed by five `<span className="drip">` with these exact inline styles (left / top / height): `0.112em / 0.66em / 0.214em`, `0.726em / 0.66em / 0.121em`, `1.256em / 0.68em / 0.251em`, `2.186em / 0.66em / 0.14em`, `2.698em / 0.67em / 0.195em`.
- `<div className="lockup-sub">Sweet Supreme</div>` — white Inter 500, pressed against the bottom of the tag and overlapping it.
On desktop the tag rises to the right (−6°), its last letter bleeds past the right edge; on mobile the lockup reads bottom-to-top with "Sweet Supreme" along the right edge.

4.5 Bottom bar: `<div className="bg-ink py-[17px] max-md:mt-[-9px]">` → `<div className="px-[30px] text-[10px] leading-[17px] md:pl-[max(50px,calc((100%-1480px)/2+50px))] md:text-[12px] md:leading-[20px]">` → `<p className="text-[12px] uppercase leading-[22px] tracking-[0.8px] text-paper md:text-[16px] md:leading-[27px]">` (a plain inline paragraph, not a flex row) with:
- `<span className="mr-[8px] inline-block leading-[16px]">© 2026 Mondo</span>`
- three links, each `inline-block border-l border-paper pl-[7px] leading-[16px] underline-offset-[3px] hover:underline` (the first two also `mr-[8px]`): "Privacy", "Terms of sale", "Say hello". The 1px white left border is the separator.

4.6 Language switch (top-right corner of the block, also on mobile): `<div role="group" aria-label="Language" className="absolute right-[14px] top-[14px] z-10 flex border-2 border-ink md:right-[30px] md:top-[24px]">` with `<button type="button" data-lang="en" className="lang-btn">EN</button>` and `<button type="button" data-lang="zh" className="lang-btn">中文</button>`; `aria-pressed` follows the active language (square corners, like the brand's flat black buttons).

5. Responsive:
- Below 768px: footer `pt-[30px]`, left padding 30px; the two columns are equal halves with an 8px gap; the h2 wraps to two lines; social icons 24px with 30px gaps and 45px below; the bottom bar text is 12px and wraps to a second line; the lockup turns upright (section 2a).
- At 768px and up: link column 266px, 16px gap, wordmark column fills the rest and is `min(29vw, 458px)` tall; bottom bar text 16px on one line.

6. Language (EN / 中文):
- The switch is the `role="group"` in 4.6. Default `en`. Store the choice in `localStorage.lang` (wrap read and write in try/catch) and set `<html lang>` to `en` or `zh-CN`.
- `LangContext` holds `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string and `aria-label` goes through `t()`. "MONDO", "Mondo", "Sweet Supreme" (the brand lockup), "Instagram", "TikTok", "YouTube" stay in English. Chinese text uses Noto Sans SC (already in the font stack); letter-spacing on `tracking-*` classes is 0 in Chinese.
- The Chinese dictionary must be exactly this:
```json
{
  "Shop Sweet Supreme": "选购 Sweet Supreme 系列",
  "Mixed Crate": "什锦糖盒",
  "Burnt Caramel": "焦香焦糖",
  "Yuzu Fizz": "柚子气泡",
  "Toasted Sesame": "烘烤芝麻",
  "Triple Cocoa Crunch": "三重可可脆",
  "Questions": "常见问题",
  "Find a Shop": "附近门店",
  "Privacy": "隐私政策",
  "Terms of sale": "销售条款",
  "Say hello": "联系我们",
  "Language": "语言",
  "Mondo · Graffiti Wordmark Footer": "Mondo · 涂鸦字标页脚"
}
```

7. Design Constraints:
- Only three colors: coral `#ff634b`, ink `#231f20`, white. No gradients, no shadows, no rounded corners anywhere (the language switch is square too).
- The footer text is all uppercase Inter at two sizes (14px links, 18px heading and standalone links); do not add a third size or bold weights in the link column.
- The wordmark is live text with CSS drips; do not use an image, an SVG logo or a spray-texture filter for it.
- Do not add a newsletter field, extra link columns, a logo block or payment icons.
- No enter animation and no scroll reveal; hover effects are limited to the underline and the 1.07 icon scale.
