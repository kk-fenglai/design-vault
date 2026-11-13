Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a split "maker of the month" banner: near-black left half with a drifting 90px serif name marquee, a square artwork and an outlined pill, a full-height grayscale portrait on the right, and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Figtree:wght@400&family=Noto+Sans+SC:wght@400&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Figtree", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-display: "DM Serif Display", Georgia, serif;
  --color-ink: #231f20;
  --color-paper: #ffffff;
  --color-flame: #ff5000;
}
html { background: #ffffff; color: #231f20; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
```
The white `html` background is only the page around the banner.

2. The "name marquee" and "ring pill" CSS:
Add this exact CSS. The marquee track holds the name eight times and drifts left forever; each name is followed by a small #ff5000 dot drawn in its right padding. The pill is a transparent 1px white outline; a white circle (`.pill-fill`) waits above it and slides down over it on hover while the label turns ink:
```css
@keyframes name-drift { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.marquee { display: flex; width: max-content; animation: name-drift 20s linear infinite; }
@media (min-width: 768px) { .marquee { animation-duration: 28s; } }
.mq-item { position: relative; white-space: nowrap; padding-right: 60px; }
.mq-item::after { content: ""; position: absolute; right: 26px; top: 55%; width: 8px; height: 8px; border-radius: 50%; background: #ff5000; transform: translateY(-50%); }
@media (min-width: 768px) { .mq-item { padding-right: 100px; } .mq-item::after { right: 44px; width: 12px; height: 12px; } }
.ring-pill { position: relative; isolation: isolate; overflow: hidden; display: inline-flex; align-items: center; justify-content: center; border: 1px solid #ffffff; border-radius: 70px; padding: 16px 30px; font-size: 17px; line-height: 19px; color: #ffffff; transition: color 0.4s cubic-bezier(0.19, 1, 0.22, 1); }
@media (min-width: 768px) { .ring-pill { border-radius: 110px; padding: 24px 42px; font-size: 19px; line-height: 21px; } }
.pill-fill { position: absolute; left: -25%; top: 0; z-index: -1; width: 150%; height: 200%; border-radius: 50%; background: #ffffff; transform: translateY(-105%); transition: transform 0.6s cubic-bezier(0.19, 1, 0.22, 1); }
.ring-pill:hover { color: #231f20; }
.ring-pill:hover .pill-fill { transform: translateY(-25%); }
@media (prefers-reduced-motion: reduce) { .marquee { animation: none; } }
```

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `relative min-h-screen bg-paper py-[10vh] font-sans text-ink`.
- Background layer: plain white page, no extra layer.
- Inside `<main>` render only the banner section below.

4. Content Wrapper:
The banner is full width (edge to edge): a `<section>` with `relative grid overflow-hidden bg-ink text-paper md:h-[877px] md:grid-cols-2`. Its children, in this exact order: Language switch, Info column (left), Portrait column (right).

5. Language switch:
- A `role="group"` `aria-label="Language"` wrapper `absolute right-5 top-5 z-20 flex gap-1 md:right-[30px] md:top-6` with two buttons "EN" and "中文" (`data-lang="en"` / `data-lang="zh"`), each `h-8 w-11 rounded-[110px] border border-paper text-[13px] leading-none transition-colors duration-300`; the active one is `bg-paper text-ink`, the inactive one `bg-ink text-paper`.

6. The Info column (left):
- Container: `flex min-w-0 flex-col items-center overflow-hidden pt-[62px] pb-[65px] text-center md:pt-[96px] md:pb-[90px]`
- Animation: the eyebrow and the pill each use a scroll reveal `initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}` (pill delay 0.15). The marquee drifts continuously (section 2). Both photos fade in when in view: `initial={{ opacity: 0, scale: 1.08 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 1.6, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}`.
- Content, in this order:
  - Eyebrow `<h2>`: "Maker of the Month" (`text-[15px] uppercase leading-[20px] text-paper`)
  - Mobile portrait (below `md` only): `<img>` `mt-[44px] block h-[280px] w-full object-cover grayscale md:hidden`, src `https://images.unsplash.com/photo-1775567991644-977acbc641fc?auto=format&fit=crop&crop=faces&w=780&h=560&q=80` (must be exactly this URL), alt "Portrait of Isolde Varenne".
  - Name marquee `<h3>`: `w-full overflow-hidden pt-[48px] pb-[30px] text-[16px] md:pt-[30px] md:pb-[40px]` containing one `div.marquee` with eight identical `<span class="mq-item font-display text-[50px] leading-[50px] md:text-[90px] md:leading-[89px]">Isolde Varenne</span>` (the person name is never translated).
  - Artwork: `<img>` `block size-[296px] object-cover md:mt-[48px] md:size-[316px]`, src `https://images.unsplash.com/photo-1580661485007-c7d629416f73?auto=format&fit=crop&w=632&h=632&q=80` (must be exactly this URL), alt "Woven wall hanging by Isolde Varenne". No border, no shadow, no rounding.
  - Pill wrapper `mt-6 md:mt-[70px]` containing `<a href="#">` with class `ring-pill` and children `<span class="pill-fill" aria-hidden="true"></span>` + the label "Explore her studio".

7. The Portrait column (right, `md` and up):
- Container: `relative hidden overflow-hidden md:block`
- Content: one `<img>` `absolute inset-0 h-full w-full object-cover grayscale`, src `https://images.unsplash.com/photo-1775567991644-977acbc641fc?auto=format&fit=crop&w=1440&h=1754&q=80` (must be exactly this URL), alt "Portrait of Isolde Varenne".
- Animation: scroll parallax — the image is always scaled 1.1 and shifted vertically by `(0.5 − progress) × 112px` where `progress` goes from 0 (section top enters the bottom of the viewport) to 1 (section bottom leaves the top). With motion: `useScroll({ target, offset: ["start end", "end start"] })` and `useTransform(scrollYProgress, [0, 1], [56, -56])` on `y`, `scale: 1.1`. No hover effect.

8. Language (EN / 中文):
- Default `en`. The choice is stored in `localStorage.lang` (wrap reads and writes in try/catch) and mirrored to `<html lang>` (`en` / `zh-CN`).
- Keep one dictionary `const ZH: Record<string, string>` keyed by the exact English text; a `LangContext` holds `{ lang, setLang }`, `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`, and every visible string and alt text goes through `t()`. "Isolde Varenne" and "Ardent Archive" stay in English.
- The dictionary must be exactly this:
```json
{
  "Maker of the Month": "本月创作者",
  "Explore her studio": "走进她的工作室",
  "Portrait of Isolde Varenne": "Isolde Varenne 的肖像",
  "Woven wall hanging by Isolde Varenne": "Isolde Varenne 的编织壁挂",
  "Language": "语言",
  "Ardent Archive · Maker of the Month": "Ardent Archive · 本月创作者"
}
```

9. Responsive Notes:
- Below `md`: one column; the right portrait column is hidden and the 390×280 mobile portrait appears directly under the eyebrow; the name is 50px with 60px gaps; the artwork is 296px square; the pill is 17px with 16px/30px padding and 70px radius.
- Respect `prefers-reduced-motion`: stop the marquee, skip the reveals and the parallax.

10. Design Constraints (do not deviate):
- Use exactly these colors and no others: #231f20, #ffffff, #ff5000. #ff5000 appears only in the marquee dots.
- Both photographs are grayscale (`filter: grayscale(1)`); do not tint them.
- Do not add box-shadows, borders or rounded corners to the images.
- Use only font weight 400.
- Do not add gradients, overlays, glows or blurs on the portrait.
- Do not add sections, badges, captions or copy that are not listed above.
