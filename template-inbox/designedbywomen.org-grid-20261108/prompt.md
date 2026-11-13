Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a near-black exhibition gallery section: orange eyebrow, a 90px serif headline, an orange pill, and a draggable two-slide wall of staggered object photos, with an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Figtree:wght@400&family=Noto+Sans+SC:wght@400&family=Noto+Serif+SC:wght@600&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Figtree", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-display: "DM Serif Display", "Noto Serif SC", Georgia, serif;
  --color-ink: #231f20;
  --color-paper: #ffffff;
  --color-flame: #ff5000;
}
html { background: #ffffff; color: #231f20; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .t-display { line-height: 1.3; font-weight: 600; }
.no-scrollbar { scrollbar-width: none; }
.no-scrollbar::-webkit-scrollbar { display: none; }
```
The white `html` background is only the page around the section.

2. The "fill pill" CSS:
Add this exact CSS for the orange pill button. The link itself stays transparent; the orange is a `::before` layer, and a white circle (`.pill-fill`) waits above the pill and slides down over it on hover while the label turns ink:
```css
.pill { position: relative; isolation: isolate; overflow: hidden; display: inline-flex; align-items: center; justify-content: center; border-radius: 70px; padding: 16px 30px; font-size: 17px; line-height: 19px; color: #ffffff; transition: color 0.4s cubic-bezier(0.19, 1, 0.22, 1); }
@media (min-width: 768px) { .pill { border-radius: 110px; padding: 24px 42px; font-size: 19px; line-height: 21px; } }
.pill::before { content: ""; position: absolute; inset: 0; z-index: -2; border-radius: inherit; background: #ff5000; }
.pill-fill { position: absolute; left: -25%; top: 0; z-index: -1; width: 150%; height: 200%; border-radius: 50%; background: #ffffff; transform: translateY(-105%); transition: transform 0.6s cubic-bezier(0.19, 1, 0.22, 1); }
.pill:hover { color: #231f20; }
.pill:hover .pill-fill { transform: translateY(-25%); }
```

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `relative min-h-screen bg-paper py-[10vh] font-sans text-ink`.
- Background layer: plain white page, no extra layer. No external images other than the eight gallery photos listed in section 6.
- Inside `<main>` render only the Exhibition section below.

4. Content Wrapper:
The section is full width (edge to edge) and carries the side padding. Inside it, a plain `<div>` wrapper (no padding, no max-width, so it measures 1380px at a 1440px viewport) holds, in this exact order: Header (eyebrow, headline, pill), Gallery (slides + arrows).

5. The Section Header:
- Section container (`<section>`): `relative overflow-hidden bg-ink px-5 pt-[63px] pb-[60px] text-paper md:px-[30px] md:pt-[85px] md:pb-[66px]`
- Language switch, placed first inside the section: a `role="group"` `aria-label="Language"` wrapper `absolute right-5 top-5 z-20 flex gap-1 md:right-[30px] md:top-6` with two buttons "EN" and "中文" (`data-lang="en"` / `data-lang="zh"`), each `h-8 w-11 rounded-[110px] border border-paper text-[13px] leading-none transition-colors duration-300`; the active one is `bg-paper text-ink`, the inactive one `bg-ink text-paper`.
- Animation: the header block uses a scroll reveal `initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}`.
- Layout: `text-center`
- Content:
  - Eyebrow `<h2>`: "Exhibition" (`text-[15px] leading-[20px] uppercase text-flame`)
  - Headline `<h3>`: "A Season of Quiet Objects" (`t-display mt-[10px] font-display text-[50px] leading-[0.99] font-normal md:mt-[15px] md:text-[90px]`)
  - Pill wrapper `mt-[44px] md:mt-[52px]` containing an `<a href="#">` with class `pill` and two children: `<span class="pill-fill" aria-hidden="true"></span>` and the label "Explore".
  - Pill hover: described in section 2 (fill slides in 0.6s, label colour 0.4s cubic-bezier(0.19,1,0.22,1)).

6. The Gallery:
- Container: `relative mt-[43px] md:mt-[105px]`, scroll reveal `initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 1, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}`.
- Track: `no-scrollbar flex cursor-grab snap-x snap-mandatory overflow-x-auto active:cursor-grabbing`, holding exactly two slides. Each slide: `w-full shrink-0 snap-start select-none`.
- Dragging: pointer down on the track records `startX` and `scrollLeft`, removes snapping (`snap-none`) while dragging, pointer move sets `scrollLeft = start − (x − startX)`; on pointer up the track smooth-scrolls to the nearest slide (`Math.round(scrollLeft / clientWidth) * clientWidth`) and snapping returns. Images use `draggable={false}`.
- Image row inside each slide: `grid grid-cols-2 items-start gap-x-5 md:flex md:h-[358px] md:justify-between`. Each image is a `<figure>` with `md:w-[calc((100%-270px)/4)]`, containing an `<img>` `block w-full object-cover` with the aspect class given below. No rounded corners, no borders, no shadows, no hover effect.
- Slide 1 images (must be exactly these URLs):
  1. `https://images.unsplash.com/photo-1626093037493-8af7163ac01b?w=900&h=1059&q=80&auto=format&fit=crop`, alt "Red bentwood chair against a dark wall", `aspect-[278/327]`, figure `md:mt-[15px]`
  2. `https://images.unsplash.com/photo-1631125915973-e0d155a14e4e?w=900&h=1123&q=80&auto=format&fit=crop`, alt "Three hand-built clay vases on a plinth", `aspect-[278/347]`, figure `mt-10 md:mt-[6px]`
  3. `https://images.unsplash.com/photo-1565626424178-c699f6601afd?w=900&h=1159&q=80&auto=format&fit=crop`, alt "Stacked concrete blocks in hard light", `aspect-[278/358]`, figure `mt-5 md:mt-0`
  4. `https://images.unsplash.com/photo-1769255119650-f658d3dbc397?w=900&h=599&q=80&auto=format&fit=crop`, alt "Small table lamp glowing on a pale surface", `aspect-[278/185]`, figure `mt-[60px] md:mt-[87px]`
- Slide 1 caption `<p>`: "Walk through forty hand-built pieces from the Ardent Archive, each one chosen for the way it quietly changes a room." (`mt-[100px] hidden max-w-[460px] text-[16px] leading-[28px] md:block`)
- Slide 2 images (must be exactly these URLs):
  1. `https://images.unsplash.com/photo-1608590766866-ae8d39690bbf?w=900&h=971&q=80&auto=format&fit=crop`, alt "Spiral staircase seen from below", `aspect-[278/300]`, figure `md:mt-[40px]`
  2. `https://images.unsplash.com/photo-1643569556871-91ec60671ed7?w=900&h=1159&q=80&auto=format&fit=crop`, alt "Ring-shaped ceramic vase on a sand backdrop", `aspect-[278/358]`, figure `mt-10 md:mt-0`
  3. `https://images.unsplash.com/photo-1610821165783-f58cafc76571?w=900&h=777&q=80&auto=format&fit=crop`, alt "Ribbed glasses casting long shadows", `aspect-[278/240]`, figure `mt-5 md:mt-[70px]`
  4. `https://images.unsplash.com/photo-1621177555630-b861919c864f?w=900&h=1088&q=80&auto=format&fit=crop`, alt "Orange dome lamp lit in a dark room", `aspect-[278/336]`, figure `mt-[60px] md:mt-[12px]`
- Slide 2 caption `<p>`: "Room two gathers chairs, vessels and stairwells drawn by makers whose names rarely made it onto the label." (same classes as the slide 1 caption)
- Arrows: a wrapper `mt-[42px] flex items-center justify-between md:absolute md:bottom-0 md:right-0 md:mt-0 md:justify-end md:gap-[39px]` with two `<button type="button">`: aria-label "Previous" with lucide `MoveLeft` and aria-label "Next" with lucide `MoveRight`, icons `size={50}` on desktop / 35 below `md` (`h-[35px] w-[35px] md:h-[50px] md:w-[50px]`), `strokeWidth={1}`. Button classes: `grid h-[38px] w-[46px] place-items-center text-[13px] text-paper transition-opacity duration-[400ms] ease-[cubic-bezier(0.19,1,0.22,1)] disabled:opacity-30 md:h-[53px] md:w-[60px]`. Previous is disabled on slide 1, Next is disabled on slide 2. Clicking smooth-scrolls the track by one `clientWidth`; the active slide index follows the track's `scroll` event (`Math.round(scrollLeft / clientWidth)`).

7. Language (EN / 中文):
- Default `en`. The choice is stored in `localStorage.lang` (wrap reads and writes in try/catch) and mirrored to `<html lang>` (`en` / `zh-CN`).
- Keep one dictionary `const ZH: Record<string, string>` keyed by the exact English text; a `LangContext` holds `{ lang, setLang }`, `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`, and every visible string and alt text goes through `t()`. The brand name "Ardent Archive" stays in English.
- The dictionary must be exactly this:
```json
{
  "Exhibition": "展览",
  "A Season of Quiet Objects": "器物静默的一季",
  "Explore": "去看看",
  "Walk through forty hand-built pieces from the Ardent Archive, each one chosen for the way it quietly changes a room.": "走进 Ardent Archive 的四十件手作器物，每一件都因为能悄悄改变一个房间而被选中。",
  "Room two gathers chairs, vessels and stairwells drawn by makers whose names rarely made it onto the label.": "第二展厅汇集了椅子、器皿与楼梯间，它们的设计者，名字很少出现在展签上。",
  "Previous": "上一组",
  "Next": "下一组",
  "Language": "语言",
  "Red bentwood chair against a dark wall": "深色墙前的红色曲木椅",
  "Three hand-built clay vases on a plinth": "台座上的三只手捏陶瓶",
  "Stacked concrete blocks in hard light": "强光下堆叠的混凝土方块",
  "Small table lamp glowing on a pale surface": "浅色台面上亮着的小台灯",
  "Spiral staircase seen from below": "从下往上看的螺旋楼梯",
  "Ring-shaped ceramic vase on a sand backdrop": "沙色背景前的环形陶瓷花瓶",
  "Ribbed glasses casting long shadows": "投下长影的竖纹玻璃杯",
  "Orange dome lamp lit in a dark room": "暗室里亮着的橙色圆罩灯",
  "Ardent Archive · Exhibition Gallery": "Ardent Archive · 展览画廊"
}
```

8. Responsive Notes:
- Below `md`: headline 50px on two lines; pill 17px with 16px/30px padding and 70px radius; each slide shows its four images as a two-column staggered grid; captions are hidden; the arrows sit below the slides at the far left and far right.
- Respect `prefers-reduced-motion`: skip the reveal animations and use instant scrolling.

9. Design Constraints (do not deviate):
- Use exactly these colors and no others: #231f20, #ffffff, #ff5000. #ff5000 appears only in the eyebrow and the pill.
- Do not add box-shadows, borders or rounded corners to the images; they are bare rectangles.
- Use only font weight 400 (the Chinese display line uses 600 only through `.t-display`).
- Do not add gradients, glows, blurs or background patterns.
- Do not crop the photos into a uniform grid: keep the four different aspect ratios and top offsets listed above.
- Do not add sections, badges, dots, counters or copy that are not listed above.
