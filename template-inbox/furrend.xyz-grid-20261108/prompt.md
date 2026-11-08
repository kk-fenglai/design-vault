Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a white rounded panel on an orange page with a chunky orange headline and a drag-scrollable row of ten tall 9:16 video cards, with an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet and set Inter as the root Tailwind `--font-sans`:
`https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Rubik:wght@300..900&family=Noto+Sans+SC:wght@400;700&family=ZCOOL+KuaiLe&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-brand: #ff4b00;
}
html, body { overflow-x: clip; }
html { background: #ff4b00; color: #ff4b00; -webkit-font-smoothing: antialiased; }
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
}
html[lang="zh-CN"] .display-black { line-height: 1.3; }
```

The "clip-scroller" CSS (hides the horizontal scrollbar of the card row and shows grab cursors for mouse dragging):
```css
.clip-scroller { scrollbar-width: none; cursor: grab; overscroll-behavior-x: contain; }
.clip-scroller::-webkit-scrollbar { display: none; }
.clip-scroller.is-dragging { cursor: grabbing; }
.clip-scroller.is-dragging a { pointer-events: none; }
```

The "corner-tick" CSS (the four orange L-shaped corner brackets on the panel; each is a 24px square showing two 2px sides):
```css
.corner-tick { position: absolute; width: 24px; height: 24px; border-color: #ff4b00; border-style: solid; border-width: 0; pointer-events: none; }
.corner-tick.tl { top: 14px; left: 14px; border-top-width: 2px; border-left-width: 2px; }
.corner-tick.tr { top: 14px; right: 14px; border-top-width: 2px; border-right-width: 2px; }
.corner-tick.bl { bottom: 14px; left: 14px; border-bottom-width: 2px; border-left-width: 2px; }
.corner-tick.br { bottom: 14px; right: 14px; border-bottom-width: 2px; border-right-width: 2px; }
```

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `relative min-h-screen bg-brand font-sans text-brand`.
- Background layer: first child of `<main>` is `<div aria-hidden="true" data-s2t-ignore class="fixed inset-0 z-0 bg-brand"></div>` (flat #ff4b00). No external images or videos in the background.
- The page has no navigation bar and no footer: it is only the panel below.
- A `LangContext` holds `{ lang, setLang }` (default `"en"`); see section 6.

4. Content Wrapper:
On top of the background, add a `relative z-10 mx-auto max-w-[1184px] px-4 py-[10vh]` container that holds the one panel section.

5. The Clips Panel (`<section>`):
- Container: `relative overflow-hidden rounded-[32px] bg-white pb-[22px] text-brand md:pb-[70px]`
- Animation:
  - Entrance: none.
  - Scroll reveal: none.
  - Hover: each card `transition-[transform,box-shadow] duration-500 ease-in-out hover:scale-[1.02] hover:shadow-[3px_2px_9px_rgba(255,75,0,0.2),-1px_0_10px_rgba(255,77,0,0.1)]`; the ">" link `transition-transform duration-200 hover:translate-x-1`.
  - Drag: on mouse pointers, pressing inside the card row and moving horizontally scrolls it (`scrollLeft = startScroll - (clientX - startX)`); while dragging the row gets the `is-dragging` class; touch and trackpad use native horizontal scrolling.
- Layout: title block on top, then the horizontal card row `flex w-max gap-10 md:gap-6` inside the scroller.
- Content:
  - Four corner brackets first: `<span aria-hidden="true" class="corner-tick tl"></span>`, then `tr`, `bl`, `br`.
  - Title block `<div class="pl-5 pr-24 pt-4 md:px-16 md:pt-14">`:
    - Headline `<h2>`: "Clips from the pack" (`display-black text-[28px] leading-[28px] md:text-[62px] md:leading-[62px]`)
    - Subline `<p>`: "Short films our members shot at home this month." followed by `<a href="#clips" aria-label="See all clips" class="ml-3 inline-block text-[19.2px] font-bold transition-transform duration-200 hover:translate-x-1">&gt;</a>` (`mt-2 text-[16px] md:mt-4 md:text-[24px]`)
  - Scroller `<div class="clip-scroller mx-4 overflow-x-auto px-1 pt-4 md:mx-[60px] md:pt-14">` holding the row.
  - Ten cards in this order; each card is `<a href="#clips" class="relative block h-[533px] w-[300px] shrink-0 overflow-hidden rounded-[30px] border border-brand bg-black md:h-[576px] md:w-[324px] (hover classes above)">` containing `<img draggable="false" class="h-full w-full object-cover">` and a centered play disc `<span class="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[50%] bg-black/60" aria-label="Play clip">` with lucide `Play` (`size={24}`, `fill="white"`, `strokeWidth={0}`, `className="ml-0.5 text-white"`). Images must be exactly these URLs and alt texts:
    1. `https://picsum.photos/id/237/648/1152` — "Black puppy looking up from a wooden porch"
    2. `https://picsum.photos/id/1025/648/1152` — "Pug wrapped in a plaid blanket on a forest path"
    3. `https://picsum.photos/id/1012/648/1152` — "Dog resting beside its owner in tall grass"
    4. `https://picsum.photos/id/593/648/1152` — "Young tiger lying on a sandy floor"
    5. `https://picsum.photos/id/718/648/1152` — "Coyote standing among dry branches"
    6. `https://picsum.photos/id/169/648/1152` — "Two dachshunds sniffing a sunny lawn"
    7. `https://picsum.photos/id/1025/648/1152` — "Pug wrapped in a plaid blanket on a forest path"
    8. `https://picsum.photos/id/237/648/1152` — "Black puppy looking up from a wooden porch"
    9. `https://picsum.photos/id/593/648/1152` — "Young tiger lying on a sandy floor"
    10. `https://picsum.photos/id/1012/648/1152` — "Dog resting beside its owner in tall grass"
  - Language switch: last child of the section, `absolute right-6 top-6 z-20` (see section 6).

6. Language (EN / 中文):
- The switch is `<div role="group" aria-label="Language" data-s2t-ignore class="absolute right-6 top-6 z-20 flex overflow-hidden rounded-full border border-brand bg-white text-[12px] font-semibold text-brand">` holding `<button data-lang="en">EN</button>` and `<button data-lang="zh">中文</button>`, each `h-6 px-2.5 transition-colors duration-200`; the active one adds `bg-brand text-white` and `aria-pressed="true"`, the other `hover:bg-brand/10`. The buttons have no border radius (the group clips them). The panel is white, so the pill is drawn in orange outline; it sits in the top-right corner of the panel at every screen size, inside the corner bracket.
- Default language is English. The choice is saved in `localStorage.lang` (wrap reads and writes in try/catch) and mirrored to `<html lang>` (`en` / `zh-CN`).
- `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string, `alt` and `aria-label` goes through `t()`. The brand Pawlore stays in English.
- The Chinese dictionary must be exactly this:
```json
{
  "Clips from the pack": "毛孩圈的小短片",
  "Short films our members shot at home this month.": "看看成员们这个月在家拍的小短片。",
  "See all clips": "查看全部短片",
  "Play clip": "播放短片",
  "Black puppy looking up from a wooden porch": "木地板上抬头看镜头的黑色小狗",
  "Pug wrapped in a plaid blanket on a forest path": "林间小路上裹着格子毯的巴哥犬",
  "Dog resting beside its owner in tall grass": "在高草丛里靠着主人休息的狗",
  "Young tiger lying on a sandy floor": "趴在沙地上的小老虎",
  "Coyote standing among dry branches": "站在枯枝间的郊狼",
  "Two dachshunds sniffing a sunny lawn": "在阳光草坪上嗅来嗅去的两只腊肠犬",
  "Language": "语言"
}
```

7. Responsive Notes:
- Below `md`: title block `pl-5 pr-24 pt-4` (the right padding keeps the headline clear of the language switch); headline `text-[28px] leading-[28px]` (wraps to two lines); subline `text-[16px]`; scroller `mx-4 pt-4`; cards `300×533` with `gap-10`; one card is visible and the next starts off-panel.
- `md` and up: title block `px-16 pt-14`; headline `text-[62px] leading-[62px]`; subline `text-[24px]`; scroller `mx-[60px] pt-14`; cards `324×576` with `gap-6`; three cards are visible.
- The page has 10vh of orange above and below the panel.
- Respect `prefers-reduced-motion`: drop the card scale on hover.

8. Design Constraints (do not deviate):
- Use exactly these colors and no others: #ff4b00 (page, text, borders, brackets), #ffffff (panel), #000000 (card fill) and black at 60% (play disc).
- Do not add box-shadows at rest; the only shadow is the orange card hover glow.
- Card borders are 1px #ff4b00; the panel has no border; brackets are 2px.
- The headline uses only the `display-black` face; the subline is Inter 400. Cards carry no caption, title, duration or badge.
- Do not add arrows, dots, navigation buttons or copy that are not listed above.
