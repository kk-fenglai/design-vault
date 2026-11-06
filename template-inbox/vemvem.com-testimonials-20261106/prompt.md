Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a paper-colored testimonials poster: four uppercase quotes in a 2×2 grid, each under a large quote mark, plus an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@500&family=Noto+Sans+SC:wght@500&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Instrument Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-paper: #f2f2eb;
  --color-ink: #000000;
}
html {
  background: #f2f2eb;
  color: #000000;
  -webkit-font-smoothing: antialiased;
}
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .quote-text { line-height: 1.3; }
```
The `html` background is the page around the section; it is the same paper color as the quote cells so the block reads as one printed sheet.

2. Custom CSS Effects: none.

3. Main App Structure (`App.tsx`):
- Provide `LangContext` (see section 6) around everything.
- Wrap the page in `<main className="py-[10vh] font-sans font-medium uppercase text-ink">`. The 10vh above and below only frames the block; `<main>` holds exactly one child, the Testimonials section.
- No images, videos or icons anywhere.

4. The Testimonials (`<section>`):
- Container: `<section className="relative border-b-[3px] border-ink bg-ink">`. The black background plus the 3px black bottom border form one 3px rule under the block; there is no rule above it and no rule between the cells.
- Grid: `<div className="grid bg-paper lg:grid-cols-12">` (full width, no max-width, no gap).
- Four cells, each `<blockquote className="bg-paper px-[9px] py-9 text-left lg:col-span-6 lg:px-[18px]">` containing `<div className="flex flex-col items-start gap-2">` with:
  - Quote mark: `<div aria-hidden="true" className="h-[1ch] w-full text-left text-[35.15px] leading-none tracking-[-0.05em] lg:text-[85.82px]">“</div>` (a single U+201C character in the body font; it is cropped to 1ch tall so it sits tight above the text).
  - Quote: `<p className="quote-text text-[18px] leading-none tracking-[-0.05em] lg:text-[28.13px]">` with the text below (the `<main>` makes it uppercase; no quotation marks inside the text, no names, no captions).
- Quote texts, in order (cells run left → right, then the second row):
  1. "Every figure we cast begins as a doubt in clay, and only becomes an object once someone picks it up and decides to keep it on their desk"
  2. "A toy does not ask to be useful. It sits on a shelf and quietly holds a memory, a color, a small joke between you and the person who made it, and that is more than most things in a room can do"
  3. "We spent three winters sanding the same rabbit until its ears felt right under a thumb. People ask why it took so long. The shape was always there; we only had to keep removing everything that was not the rabbit, one quiet layer at a time, until it looked back at us."
  4. "Play is the oldest kind of design. Long before anyone drew plans or wrote rules, someone balanced one stone on another just to see what would happen, and that same question still sits inside every object we release under the Tumblewick name"
- Language switch: last child of the section, `absolute right-[9px] top-2 z-10 lg:right-[18px] lg:top-3` (see section 6).
- Animation: scroll reveal on the four cells only, staggered: each `<blockquote>` is a `motion.blockquote` with `initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1], delay: index * 0.12 }}`. No entrance animation, no hover effects on the cells, no pointer effects.

5. Responsive Notes:
- `lg` and up: two columns (each cell spans 6 of 12 columns, 720px at 1440 wide), quote mark 85.82px, quote text 28.13px with line-height equal to the font size, cell padding 36px top/bottom and 18px left/right.
- Below `lg`: one column, the four cells stacked in order; quote mark 35.15px, quote text 18px, cell padding 36px top/bottom and 9px left/right.
- Respect `prefers-reduced-motion`: show all cells without the reveal.

6. Language (EN / 中文):
- Switch: `<div role="group" aria-label="Language" className="flex items-center gap-2 text-[18px] leading-none">` with `<button data-lang="en">EN</button>`, a `<span aria-hidden="true">/</span>`, and `<button data-lang="zh">中文</button>`. Each button: `border-b-[3px] pb-0.5 transition-colors duration-200`; active `border-ink`, inactive `border-transparent hover:border-ink`; the active one has `aria-pressed="true"`. Square corners, no background. Visible at every width.
- Default `en`; store the choice in `localStorage.lang` (wrap reads and writes in try/catch); set `<html lang>` to `en` / `zh-CN` on change.
- `LangContext` holds `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string and aria-label goes through `t()`; the quote list is a function `quotes(t)`.
- The Chinese dictionary must be exactly this:
```json
{
  "Every figure we cast begins as a doubt in clay, and only becomes an object once someone picks it up and decides to keep it on their desk": "我们浇铸的每一个小人，起初都只是一团带着犹豫的黏土；直到有人把它拿起来，决定摆在自己桌上，它才真正成为一件物品",
  "A toy does not ask to be useful. It sits on a shelf and quietly holds a memory, a color, a small joke between you and the person who made it, and that is more than most things in a room can do": "玩具从不要求自己有用。它只是待在架子上，安静地替你收着一段记忆、一种颜色、一个只有你和做它的人才懂的小玩笑——房间里大多数东西都做不到这一点",
  "We spent three winters sanding the same rabbit until its ears felt right under a thumb. People ask why it took so long. The shape was always there; we only had to keep removing everything that was not the rabbit, one quiet layer at a time, until it looked back at us.": "同一只兔子，我们打磨了三个冬天，直到拇指抚过耳朵时感觉刚刚好。有人问为什么要这么久。其实形状一直都在，我们只是一层一层、不声不响地去掉所有不属于兔子的部分，直到它回头看向我们。",
  "Play is the oldest kind of design. Long before anyone drew plans or wrote rules, someone balanced one stone on another just to see what would happen, and that same question still sits inside every object we release under the Tumblewick name": "玩，是最古老的设计。早在有人画图纸、立规矩之前，就有人把一块石头叠在另一块上，只为看看会发生什么；这个问题至今仍藏在每一件以 Tumblewick 之名推出的作品里",
  "Language": "语言",
  "Tumblewick · Uppercase Quote Poster": "Tumblewick · 大写引文海报"
}
```

7. Design Constraints (do not deviate):
- Use exactly these colors: #f2f2eb (page and cells) and #000000 (all text, the 3px rule, switch underlines). Do not add grays, tints, opacity variants or accent colors.
- Use Instrument Sans 500 only (Chinese falls back to Noto Sans SC 500); every Latin letter is uppercase with -0.05em tracking and line-height equal to the font size. Do not add bold, italics or a second typeface.
- No border-radius, no shadows, no gradients, no cards or boxes around the quotes; separation comes only from the 36px cell padding and the empty space below shorter quotes.
- No author names, avatars, star ratings, logos, headings or buttons; the quote mark is a text character, not an icon.
- Keep the block full width with no max-width container; keep exactly four cells in a 2×2 grid on desktop and one column on phones.
