Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a dark, image-filled founding-patron CTA band with flush-left serif copy and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet (Newsreader for all copy, DM Mono for the button and the switch, Noto Serif SC for Chinese) and set the Tailwind font variables:
`https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400&family=DM+Mono:wght@400&family=Noto+Serif+SC:wght@400&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-serif: "Newsreader", "Noto Serif SC", Georgia, serif;
  --font-mono: "DM Mono", "Noto Serif SC", ui-monospace, monospace;
  --color-ink: #000000;
  --color-paper: #ffffff;
  --color-mist: #d4d4d4;
}
html, body { background: #000000; color: #ffffff; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .band-copy { line-height: 1.35; }
```

2. The band CSS:
Add this exact custom CSS (the photo darkening, the slow drift that stands in for footage, the button hover and the switch pills):
```css
.page-field { position: fixed; inset: 0; z-index: 0; background: #000000; pointer-events: none; }
.band-media { filter: brightness(0.62) saturate(0.85); transform-origin: 70% 50%; animation: band-drift 24s ease-in-out infinite alternate; }
@keyframes band-drift { from { transform: scale(1.04) translateX(0); } to { transform: scale(1.12) translateX(-2%); } }
.band-shade { background-image: linear-gradient(90deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.2) 55%, rgba(0,0,0,0) 100%), linear-gradient(180deg, rgba(0,0,0,0) 60%, rgba(0,0,0,0.35) 100%); }
.band-button { transition: background-color 0.2s ease; }
.band-button:hover { background-color: #d4d4d4; }
.lang-btn { height: 22px; padding: 0 9px; border: 1px solid rgba(255,255,255,0.75); border-radius: 999px; line-height: 1; color: #ffffff; transition: color 0.15s, background-color 0.15s; }
.lang-btn[aria-pressed="true"] { background: #ffffff; color: #000000; }
@media (prefers-reduced-motion: reduce) { .band-media { animation: none; transform: scale(1.04); } * { transition: none !important; } }
```

3. Main App Structure (`App.tsx`):
- The page shows only this one block on a pure black page. Render `<div data-s2t-ignore aria-hidden="true" className="page-field" />` first (the full-page black background behind everything).
- Then the stage `<div className="relative z-10 flex min-h-screen items-center justify-center py-[10vh]">` holding the band (section 4). The band is centred both ways, with at least 10vh of black above and below.
- Images: exactly one photo (section 5). No video, no other images, no icons (lucide-react stays installed but no icon is rendered).

4. The Band (container):
- `<div className="patron-band relative w-[min(868px,calc(100%-40px))] overflow-hidden">`. Do not use `<section>` or `max-w-*` on it; the width comes from `min()` (868px at desktop, 350px at 390px wide). No border, no radius, no shadow, no background colour of its own.
- Children, in DOM order: the photo `<img>` (section 5), the shade `<div aria-hidden="true" className="band-shade absolute inset-0" />`, the copy block (section 6), and last the language switch (section 7).
- Block height is about 314px at 1440px wide and about 286px at 390px wide; the copy alone sets the height (there is no inner padding at all: text starts at the band's top-left corner).

5. The Photo:
- `<img src="https://picsum.photos/id/546/1440/320" alt="Dim vaulted hall with warm light across stone arches" className="band-media absolute inset-0 h-full w-full object-cover" />` — must be exactly this URL. It fills the band (object-cover) and is darkened by the `band-media` filter and the `band-shade` gradients.
- Animation: a 24s ease-in-out alternate drift from `scale(1.04)` to `scale(1.12) translateX(-2%)` (CSS `band-drift`), standing in for slow footage. No hover effect.

6. The Copy Block:
- Container `<div className="relative">`.
- Heading: `<h2 className="band-copy pr-[25%] font-serif text-[24px] font-normal leading-[31.2px] tracking-[-0.3px] text-paper md:pr-[50%] md:text-[34px] md:leading-[41px]">` — Newsreader 400, white, `-0.3px` tracking. It holds the title, a `<br />`, then the invitation in `<span className="opacity-70">` (same size and font, white at 70% opacity, wrapping naturally inside the left half of the band):
  - Title: "Claim a founding seat"
  - Invitation: "As one of 150 founding patrons of Umbra House, you keep a lifetime seat in our salon and see every new commission before anyone else."
- At 1440px the heading is 434px wide on the left half of the band: one title line plus five invitation lines (6 × 41px = 246px). At 390px: one title line plus six invitation lines (7 × 31.2px ≈ 218px) within the left 75%.
- Button: `<a href="#" className="band-button mt-5 inline-flex h-12 items-center bg-paper px-[18px] font-mono text-[14px] font-normal uppercase text-ink">Enquire</a>` — 48px tall, about 100px wide, square corners, sits flush left under the heading (20px gap).
- Animation: no entrance animation, no scroll reveal; the button background goes `#ffffff` → `#d4d4d4` on hover (0.2s).

7. The Language Switch (EN / 中文):
- Container (last child of the band): `<div data-s2t-ignore role="group" aria-label="Language" className="absolute right-2 top-2 z-10 flex items-center gap-1 font-mono text-[11px] uppercase md:right-4 md:top-4">` — top-right corner of the band, over the photo, visible on mobile too.
- Two buttons `<button type="button" data-lang="en" className="lang-btn">EN</button>` and `<button type="button" data-lang="zh" className="lang-btn">中文</button>`: white 1px outline capsules 22px tall; the active one has `aria-pressed="true"` and turns solid white with black text.

8. Animation:
- Entrance: none. Scroll reveal: none (the original block has none).
- Ambient: only the photo drift from section 5.
- Hover: button background `#ffffff` → `#d4d4d4`; switch buttons have no hover change.
- No pointer effects, no parallax, no smooth-scroll library (the page does not scroll).

9. Language (EN / 中文):
- Default language `en`. The choice is stored in `localStorage.lang` (wrap reads and writes in try/catch) and mirrored to `<html lang>` (`en` / `zh-CN`).
- Keep `const ZH: Record<string, string>` and a `LangContext` holding `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`. Every visible string and the alt / aria-label pass through `t()`. The brand Umbra House stays in English.
- Chinese uses Noto Serif SC 400 for the heading (gallery / editorial serif site → Chinese serif) and inherits it in the mono button through the font stack; under `html[lang="zh-CN"]` all `tracking-*` letter-spacing becomes 0 and the heading line height becomes 1.35.
- The Chinese dictionary must be exactly this:
```json
{
  "Umbra House · Founding Patron CTA": "Umbra House · 创始赞助人 CTA",
  "Language": "语言",
  "Dim vaulted hall with warm light across stone arches": "暖光斜照石拱的昏暗长廊",
  "Claim a founding seat": "认领一席创始席位",
  "As one of 150 founding patrons of Umbra House, you keep a lifetime seat in our salon and see every new commission before anyone else.": "作为 Umbra House 仅有的 150 位创始赞助人之一，你在沙龙里保有终身席位，新委托作品都由你最先看到。",
  "Enquire": "申请入会"
}
```

10. Responsive Notes:
- Below `md` (390px): heading 24px / 31.2px with 25% right padding (text column about 262px), still flush left with no inner padding; the band is 350px wide (20px of black on each side); the switch moves to 8px from the top-right corner.
- From `md`: heading 34px / 41px with 50% right padding; band 868px wide, centred.
- At 1920px and 2560px the band stays 868px wide and centred on black.
- Respect `prefers-reduced-motion`: the photo drift stops.

11. Design Constraints (do not deviate):
- Use exactly these colors and no others: #000000 (page, button text, active-switch text), #ffffff (all copy, button, switch outline), #d4d4d4 (button hover), plus the black-alpha shade gradients from section 2.
- Only two typefaces: Newsreader 400 for every line of copy (title and invitation share one size), DM Mono 400 uppercase for the button and switch. No bold, no italic, no small-print paragraph.
- No corner radius anywhere except the 999px switch capsules; the button is a sharp rectangle. No shadows, no borders on the band, no blur.
- Keep the text flush with the band's left and top edges; do not add inner padding, a card behind the text, or a second button.
- Keep the right half of the band free of text: it shows only the photo.
