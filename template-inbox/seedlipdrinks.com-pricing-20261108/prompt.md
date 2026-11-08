Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a four-card botanical spirits price row: arch-topped gradient panels with bottles, serif copy, deep-green buttons, and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Libre+Caslon+Text:ital,wght@0,400;1,400&family=Montserrat:wght@600&family=Noto+Sans+SC:wght@600&family=Noto+Serif+SC:wght@400&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-serif: "Libre Caslon Text", "Noto Serif SC", ui-serif, Georgia, serif;
  --font-sans: "Montserrat", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-page: #fff1e4;
  --color-ink: #154734;
  --color-line: #d0d5cc;
}
html {
  min-height: 100%;
  background-color: #fff1e4;
  color: #154734;
  -webkit-font-smoothing: antialiased;
}
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .vol { font-style: normal; }
.no-scrollbar { scrollbar-width: none; }
.no-scrollbar::-webkit-scrollbar { display: none; }
```

2. The "arch, bottle and switch" CSS:
Add this exact custom CSS. An arch gets the attribute `data-in` once it has scrolled into view (section 4 says how); the bottle is drawn with plain elements, no image.
```css
.arch {
  opacity: 0;
  transition: opacity 1s cubic-bezier(0.4, 0, 0.2, 1);
}
.arch[data-in] { opacity: 1; }
.arch-photo {
  mix-blend-mode: luminosity;
  opacity: 0.3;
  transform: translateY(0);
  transition: opacity 1s cubic-bezier(0.4, 0, 0.2, 1), transform 1s cubic-bezier(0.4, 0, 0.2, 1);
}
.arch:hover .arch-photo { opacity: 0.6; transform: translateY(-5%); }
.bottle {
  position: absolute;
  left: 50%;
  bottom: -8px;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 36%;
  height: 80%;
  transform: translate(-50%, 100%);
  transition: transform 1s cubic-bezier(0.4, 0, 0.2, 1);
}
.arch[data-in] .bottle { transform: translate(-50%, 0); }
.bottle-cap { width: 34%; height: 8%; background-color: #154734; border-radius: 3px 3px 0 0; }
.bottle-neck {
  width: 30%;
  height: 12%;
  background-color: rgba(255, 255, 255, 0.4);
  border-left: 1px solid rgba(255, 255, 255, 0.55);
  border-right: 1px solid rgba(255, 255, 255, 0.55);
}
.bottle-body {
  position: relative;
  width: 100%;
  flex: 1;
  background-color: rgba(255, 255, 255, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.55);
  border-bottom: 0;
  border-radius: 44% 44% 0 0 / 18% 18% 0 0;
}
.bottle-body::before {
  content: "";
  position: absolute;
  left: 14%;
  top: 8%;
  bottom: 8%;
  width: 7%;
  border-radius: 999px;
  background-color: rgba(255, 255, 255, 0.45);
}
.bottle-label {
  position: absolute;
  left: 10%;
  right: 10%;
  top: 30%;
  height: 42%;
  background-color: #fff1e4;
  border-radius: 2px;
  outline: 1px solid rgba(21, 71, 52, 0.3);
  outline-offset: -6px;
}
.lang-btn { color: #154734; border-radius: 9999px; transition: background-color 0.2s ease, color 0.2s ease; }
.lang-btn[aria-pressed="true"] { background-color: #154734; color: #ffffff; }
@media (prefers-reduced-motion: reduce) {
  .arch, .arch-photo, .bottle, .lang-btn { transition: none; }
  .arch { opacity: 1; }
  .bottle { transform: translate(-50%, 0); }
}
```

3. Main App Structure (`App.tsx`):
- Provide `LangContext` (section 5) around everything.
- Page background: the first child is `<div aria-hidden="true" data-s2t-ignore className="fixed inset-0 -z-10 bg-page" />`, plain #fff1e4, no image, no pattern.
- Then `<main className="relative flex min-h-screen flex-col justify-center py-[10vh] font-serif text-ink">` holding exactly one child, the Price row section. The 10vh above and below only frames the block.
- Images: exactly four, one per arch, listed in section 4 (each "must be exactly this URL"). No other images or videos.

4. The Price row (`<section>`):
- Container: `<section aria-label="Botanical spirits" className="relative mx-auto w-full max-w-[1920px]">`. Its children, in DOM order: the card list, then the language switch (section 5).
- Animation: no page-load animation. Scroll reveal per card: each arch uses `useInView(ref, { once: true, margin: "-80px 0px" })` from `motion/react` and gets `data-in` when in view; the CSS in section 2 then fades the arch from opacity 0 to 1 over 1s `cubic-bezier(0.4, 0, 0.2, 1)` and slides the bottle up from `translate(-50%, 100%)` to `translate(-50%, 0)` over 1s with the same easing. No stagger. Hover: only the arch photo (opacity 0.3 → 0.6 and `translateY(-5%)`, 1s, section 2). The buttons have no hover change; they keep `transition-colors duration-100 ease-linear`.
- Layout: `<ul className="no-scrollbar flex list-none snap-x snap-mandatory gap-[10vw] overflow-x-auto px-[15.5vw] pb-[8px] pt-[6px] lg:justify-center lg:gap-10 lg:overflow-visible lg:px-[40px] xl:gap-12 xl:px-[80px]">`. Cards share the row equally (`flex-1`): at 1440px wide each is 284px with 48px gaps and 80px side padding (1280px in total, starting at x = 80); at 1920px and wider the section caps at 1920px and each card is 404px. Below 1024px the row scrolls sideways with scroll-snap: one 272px card centred plus the edge of the next.
- Each card: `<li className="flex w-[272px] shrink-0 snap-center flex-col gap-y-4 lg:w-auto lg:flex-1 lg:gap-y-5">` with three children in this order:
  - Arch: `<div ref={ref} data-in={inView ? "" : undefined} className="arch relative aspect-[3/4] w-full overflow-hidden rounded-t-full">` with an inline `style={{ backgroundImage: <gradient> }}`. Inside it:
    - `<img src=<photo> alt=<alt> loading="lazy" className="arch-photo absolute inset-x-0 top-0 h-[110%] w-full object-cover" />`
    - `<div aria-hidden="true" className="bottle"><span className="bottle-cap" /><span className="bottle-neck" /><span className="bottle-body"><span className="bottle-label" /></span></div>`
  - Text block `<div>`:
    - `<h3 className="w-full text-center text-[20px] font-normal leading-[24px] lg:text-[26px] lg:leading-[31.2px]">` = the name, followed by `<span className="vol italic text-[18px] leading-[27px] lg:text-[22px] lg:leading-[33px]">, 700ml</span>`.
    - `<p className="mx-auto my-2 max-w-[284px] border-y border-line py-2 text-center text-[16px] font-light leading-[24px] lg:my-3 lg:py-3 lg:text-[18px] lg:leading-[27px]">` = the description.
    - `<p className="w-full text-center"><span className="text-[20px] leading-[30px] lg:text-[26px] lg:leading-[39px]">$29.50</span></p>`
  - Button row `<div className="mt-auto flex flex-col items-center">` with `<button type="button" className="flex h-[45px] w-[170px] items-center justify-center rounded-[3px] bg-ink px-6 font-sans text-[14px] font-semibold uppercase leading-[1.2] tracking-[0.1em] text-white transition-colors duration-100 ease-linear lg:h-[51px] lg:w-[200px] lg:px-8 lg:text-[16px]">Buy now</button>`. Cards stretch to equal height, so `mt-auto` lines every button up on one row.
- The four cards, in this exact order (module-level `const cards = (t: T) => [...]`):
  1. Name "Hearth 27"; gradient `linear-gradient(143deg, #f0bf9b 21.85%, #985746 100%)`; photo `https://picsum.photos/id/106/600/800` (must be exactly this URL), alt "Pink blossoms against a pale sky"; description "Drawn from the warmth of a wood-fired kitchen. Toasted oak, pink peppercorn and dried peach meet a bright orange peel lift and a dry clove close."
  2. Name "Meadow 63"; gradient `linear-gradient(141deg, #e3e48d 21.33%, #6a8b31 101.9%)`; photo `https://picsum.photos/id/292/600/800` (must be exactly this URL), alt "Herbs, red onion and peppercorns on a board"; description "Picked at the edge of a June field. Snap peas, lemon thyme and green basil, softened with a cool cucumber note and a crisp hay finish."
  3. Name "Orchard 11"; gradient `linear-gradient(166deg, #fdd086 18.03%, #e35c2b 98.44%)`; photo `https://picsum.photos/id/360/600/800` (must be exactly this URL), alt "Coral lily petals up close"; description "A sunny citrus pour built on blood orange, yuzu and fresh ginger root. A pinch of grains of paradise keeps every sip lively and dry."
  4. Name "Tidepool 5"; gradient `linear-gradient(143deg, #b9d3dc 21.85%, #3d868e 100%)`; photo `https://picsum.photos/id/152/600/800` (must be exactly this URL), alt "Purple petunias with dark leaves"; description "Sea fennel, white grapefruit and a whisper of juniper, cut with bergamot and salted lime leaf. Small batch, back in stock this spring—check back soon!"
  Every card shows the price "$29.50" and the button "Buy now" (rendered uppercase by the class).

5. Language (EN / 中文):
- Switch: `<div role="group" aria-label="Language" data-s2t-ignore className="absolute -top-[52px] right-[16px] z-20 flex items-center gap-[2px] rounded-full border border-ink p-[2px] font-sans text-[12px] font-semibold leading-none lg:right-[40px] xl:right-[80px]">`, the last child of the section, sitting in the top-right corner just above the card row.
- Buttons: `<button type="button" data-lang="en" className="lang-btn px-[10px] py-[5px]">EN</button>` and `<button type="button" data-lang="zh" className="lang-btn px-[10px] py-[5px]">中文</button>`; the active one gets `aria-pressed="true"` (section 2 fills it #154734 with white text), the other `aria-pressed="false"`.
- Default `en`; store the choice in `localStorage.lang` (wrap reads and writes in try/catch); set `<html lang>` to `en` / `zh-CN` on change.
- `LangContext` holds `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string, the alts and the aria-labels go through `t()`. The price "$29.50" stays as written.
- Chinese uses Noto Serif SC for all copy and Noto Sans SC 600 for the button and switch (already in the font stacks); `html[lang="zh-CN"]` resets letter-spacing and turns the italic volume upright.
- The Chinese dictionary must be exactly this:
```json
{
  "Botanical spirits": "草本蒸馏饮",
  "Language": "语言",
  "Hearth 27": "炉边 27",
  "Meadow 63": "草甸 63",
  "Orchard 11": "果园 11",
  "Tidepool 5": "潮池 5",
  ", 700ml": "，700ml",
  "Pink blossoms against a pale sky": "淡蓝天空下的粉色花簇",
  "Herbs, red onion and peppercorns on a board": "砧板上的香草、红洋葱和胡椒粒",
  "Coral lily petals up close": "珊瑚色百合花瓣特写",
  "Purple petunias with dark leaves": "深色叶片间的紫色矮牵牛",
  "Drawn from the warmth of a wood-fired kitchen. Toasted oak, pink peppercorn and dried peach meet a bright orange peel lift and a dry clove close.": "灵感来自柴火厨房的暖意。烘烤橡木、粉红胡椒与蜜桃干相遇，橙皮提亮香气，尾韵是干爽的丁香。",
  "Picked at the edge of a June field. Snap peas, lemon thyme and green basil, softened with a cool cucumber note and a crisp hay finish.": "采自六月的田埂边。甜豆、柠檬百里香和罗勒，叠上清凉的黄瓜香，收尾是爽脆的干草气息。",
  "A sunny citrus pour built on blood orange, yuzu and fresh ginger root. A pinch of grains of paradise keeps every sip lively and dry.": "以血橙、柚子和鲜姜调出一杯阳光般的柑橘风味，再添一撮天堂椒，让每一口都鲜活干爽。",
  "Sea fennel, white grapefruit and a whisper of juniper, cut with bergamot and salted lime leaf. Small batch, back in stock this spring—check back soon!": "海茴香、白葡萄柚和一丝杜松子，再以佛手柑与盐渍青柠叶提味。小批量酿制，春季补货，敬请留意！",
  "Buy now": "立即购买"
}
```

6. Responsive Notes:
- 1024px and up: four equal `flex-1` cards in one row, gaps 40px and side padding 40px (48px gaps and 80px padding from 1280px); the description stays capped at 284px and centred; type at the `lg:` sizes.
- Below 1024px: the row becomes a horizontal scroll-snap carousel (`snap-x snap-mandatory`, `px-[15.5vw]`, `gap-[10vw]`, cards 272px, scrollbar hidden); name 20px, volume 18px, description 16px / 24px, price 20px, button 170×45 with 14px text. The switch sits at `right-[16px]`.
- `prefers-reduced-motion`: arches and bottles show immediately, no transitions (section 2).

7. Design Constraints (do not deviate):
- Use exactly these colors and no others: #fff1e4 (page, bottle label), #154734 (all text, buttons, bottle cap, switch), #d0d5cc (description rules), #ffffff (button text, bottle glass at 40% / 55% / 45%), and the four arch gradients listed in section 4.
- Colour lives only in the arch gradients; text, rules and buttons never take a flavour colour.
- No box-shadows, no card backgrounds and no card borders; each product is defined by its arch alone.
- Rounded corners only on the arch tops (`rounded-t-full`), the buttons (3px) and the language switch pill; arch bottoms, photos and rules stay square.
- Serif for every line of copy; the sans is used only for the button label and the switch. Weights: 400 for names, volumes and prices, 300 for descriptions, 600 for the button.
- Do not add a heading, eyebrow, badges, ratings, icons or copy that are not listed above.
