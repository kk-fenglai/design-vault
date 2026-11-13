Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a full-screen orange hero holding one rounded split card (photo left, deeper-orange story panel right) over a cloudy marble texture, with an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet and set Inter as the root Tailwind `--font-sans`:
`https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Rubik:wght@300..900&family=Noto+Sans+SC:wght@400;700&family=ZCOOL+KuaiLe&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-brand: #ff4b00;
  --color-ember: #d63f00;
  --color-cream: #fff8f0;
}
html, body { overflow-x: clip; }
html { background: #ff4b00; color: #fff8f0; -webkit-font-smoothing: antialiased; }
body { margin: 0; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
```
Chinese text uses ZCOOL KuaiLe for the display headline (rounded, playful, matches the chunky Latin display face) and Noto Sans SC for everything else.

2. Custom CSS Effects:

The "display-black" CSS (the headline face). Rubik is loaded as a variable font and used as a single black cut: the element keeps `font-weight: 400` and the `wght` axis is pinned to 900, so the face behaves like a one-weight ultra-black display font:
```css
.display-black {
  font-family: "Rubik", "ZCOOL KuaiLe", ui-sans-serif, system-ui, sans-serif;
  font-weight: 400;
  font-variation-settings: "wght" 900;
  letter-spacing: -1px;
}
html[lang="zh-CN"] .display-black { line-height: 1.3; letter-spacing: 0; }
```

The "marble-sky" CSS (full-page background: soft white cloud glows plus a drifting fractal-noise marble, all drawn in CSS / inline SVG, no image files):
```css
.marble-sky {
  position: fixed;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
  background-color: #ff4b00;
  background-image:
    radial-gradient(38% 30% at 96% 30%, rgba(255, 255, 255, 0.30), transparent 70%),
    radial-gradient(34% 26% at 4% 88%, rgba(255, 255, 255, 0.26), transparent 70%),
    radial-gradient(30% 22% at 84% 100%, rgba(255, 255, 255, 0.22), transparent 70%);
}
.marble-sky::before {
  content: "";
  position: absolute;
  inset: -10%;
  opacity: 0.32;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='600'%3E%3Cfilter id='c' x='0' y='0' width='1' height='1'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.01' numOctaves='4' seed='7' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 1.8 0 0 0 -0.75'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23c)'/%3E%3C/svg%3E");
  background-size: 600px 600px;
  animation: sky-drift 60s linear infinite alternate;
}
@keyframes sky-drift { to { transform: translate3d(-4%, 2%, 0); } }
@media (prefers-reduced-motion: reduce) { .marble-sky::before { animation: none; } }
```

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `relative min-h-screen bg-brand font-sans text-cream`.
- Background layer: first child of `<main>` is `<div aria-hidden="true" data-s2t-ignore class="marble-sky"></div>`. No external images or videos in the background.
- The page has no navigation bar and no footer: it is only the hero section below.
- A `LangContext` holds `{ lang, setLang }` (default `"en"`); see section 6.

4. Content Wrapper:
The hero `<section>` itself is the wrapper: `relative z-10 mx-auto flex min-h-[100svh] max-w-[1184px] items-stretch p-4`. It contains the split card and the language switch, in that order.

5. The Hero (`<section>`):
- Container: `relative z-10 mx-auto flex min-h-[100svh] max-w-[1184px] items-stretch p-4`
- Animation:
  - Entrance, photo: `initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease: "easeOut" }}` on the `<img>`.
  - Entrance, story panel: parent `initial="hidden" animate="show"` with `variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } } }}`; each of the five children uses `variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } }}`.
  - Scroll reveal: none (the block is one screen).
  - Hover: only the button (see below). The photo and panel have no hover effect.
- Layout: the card is `grid w-full grid-cols-1 md:grid-cols-2` (photo first, panel second; below `md` they stack, photo on top).
- Content:
  - Photo link: `<a href="#story" class="relative block aspect-[3/4] overflow-hidden rounded-[20px_20px_0_0] md:aspect-auto md:rounded-[24px_0_0_24px]">` containing `<img class="absolute inset-0 h-full w-full object-cover" alt="Two happy dogs sitting in front of yellow flowers">`. The image must be exactly this URL: `https://images.unsplash.com/photo-1782022491533-267c13b410bf?w=1152&h=1536&fit=crop&q=75&auto=format`
  - Story panel: `<div class="flex flex-col justify-center -mt-px rounded-[0_0_20px_20px] bg-ember px-7 pb-10 pt-8 md:mt-0 md:rounded-[0_24px_24px_0] md:px-14 md:py-12">` with these children, left aligned:
    - Eyebrow `<p>`: "Story of the week" (`text-[13.6px] font-semibold uppercase tracking-[0.12em] text-cream/[0.78]`)
    - Headline `<h1>`: "Biscuit and Juno" (`display-black mt-4 max-w-[340px] text-[28px] leading-[30.24px] text-cream md:text-[52px] md:leading-[56.16px]`); at 52px the 340px max width breaks it onto two lines ("Biscuit and" / "Juno"). The `-mt-px md:mt-0` on the panel closes the hairline seam between the stacked photo and panel on phones.
    - Paragraph `<p>`: "In a tiny Lisbon bakery, two shop dogs run the early shift their own way." (`mt-[25px] max-w-[464px] text-[16px] leading-[24.8px] text-cream/[0.78] md:text-[18.4px] md:leading-[28.52px]`)
    - Date `<p>`: "October 28, 2026" (`mt-[18px] text-[14.4px] text-cream/[0.78]`)
    - Button `<a href="#story">`: "Read the tale" (`mt-[22px] inline-flex h-[43px] w-fit items-center rounded-[25px] bg-cream px-6 text-[15.2px] font-bold text-ember transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(0,0,0,0.2)]`)
  - Language switch: last child of the section, `absolute right-8 top-8 z-20` (see section 6).

6. Language (EN / 中文):
- The switch is `<div role="group" aria-label="Language" data-s2t-ignore class="absolute right-8 top-8 z-20 flex overflow-hidden rounded-full border border-white/90 bg-black/15 text-[12px] font-semibold text-white">` holding two `<button data-lang="en">EN</button>` and `<button data-lang="zh">中文</button>`, each `h-6 px-2.5 transition-colors duration-200`; the active one adds `bg-white text-ember` and `aria-pressed="true"`, the other `hover:bg-white/20`. The buttons themselves have no border radius (the group clips them). It sits in the top-right corner of the block on every screen size.
- Default language is English. The choice is saved in `localStorage.lang` (wrap reads and writes in try/catch) and mirrored to `<html lang>` (`en` / `zh-CN`).
- `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string and the `alt` text go through `t()`. Pet names Biscuit and Juno and the brand Pawlore stay in English.
- The Chinese dictionary must be exactly this:
```json
{
  "Story of the week": "本周故事",
  "Biscuit and Juno": "Biscuit 和 Juno",
  "In a tiny Lisbon bakery, two shop dogs run the early shift their own way.": "里斯本一间小面包店里，两只店狗用自己的方式守着清早的班。",
  "October 28, 2026": "2026 年 10 月 28 日",
  "Read the tale": "读这个故事",
  "Two happy dogs sitting in front of yellow flowers": "两只开心的小狗坐在一片黄花前",
  "Language": "语言"
}
```

7. Responsive Notes:
- Below `md`: the card stacks (photo `aspect-[3/4]` on top with 20px top corners, panel below with 20px bottom corners); headline `text-[28px] leading-[30.24px]`; paragraph `text-[16px] leading-[24.8px]`; panel padding `px-7 pt-8 pb-10`; the section keeps `p-4`.
- `md` and up: two equal columns; the photo fills its column height with `object-cover`; the card fills the viewport height minus the 16px orange margin on every side.
- Respect `prefers-reduced-motion`: disable the entrance animations and the marble drift.

8. Design Constraints (do not deviate):
- Use exactly these colors and no others: #ff4b00 (page), #d63f00 (story panel, button text), #fff8f0 (text, button), white and black only at the opacities given for the language switch and the hover shadow.
- Do not add box-shadows at rest; the only shadow is the button hover `0 6px 20px rgba(0,0,0,0.2)`.
- The headline uses only the `display-black` face; all other text is Inter 400 / 600 / 700. Do not bold the paragraph or date.
- The photo has no overlay, gradient, caption or border; the card has no border.
- Do not add a navigation bar, logo, badges, icons or copy that are not listed above.
