Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a regional tourism site with a fixed orange side rail, a full-bleed photo hero with a boxed vertical wordmark, colour-blocked trip planner, a field-guide carousel and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet (display face Martian Mono at width 75 / weight 500, body Inter, Chinese ZCOOL QingKe HuangYou for display and Noto Sans SC for body):
`https://fonts.googleapis.com/css2?family=Martian+Mono:wdth,wght@75,500&family=Inter:wght@400;500&family=Noto+Sans+SC:wght@400;500&family=ZCOOL+QingKe+HuangYou&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Martian Mono", "ZCOOL QingKe HuangYou", ui-monospace, monospace;
  --color-ember: #f0582b;
  --color-navy: #2b337b;
  --color-mustard: #e9b853;
  --color-moss: #2d5e41;
  --color-sand: #dad5c5;
  --color-paper: #f0eee1;
  --color-chalk: #f5f4ed;
  --color-mist: #f8f9e7;
  --color-ink: #1a1a1a;
}
html { background: #ffffff; color: #1a1a1a; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
body { margin: 0; background: #ffffff; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] .display-xl { line-height: 1.3 !important; }
```

2. Custom CSS Effects:
Add this exact CSS. `.font-display` is the narrow uppercase monospace display voice used for every heading, nav item and button. `.tile` is a category tile; the active one turns paper-coloured with a 10px notch on top. `.slide` is a carousel image that cross-fades over 1s. `.town.is-current` draws a 2px orange underline with a hard-stop linear-gradient.
```css
.font-display { font-family: var(--font-display); font-stretch: 75%; font-weight: 500; text-transform: uppercase; }
.stack-letters span { display: block; line-height: 1.02; }
.tile.is-active { background: #f0eee1; color: #f0582b; }
.tile.is-active::before { content: ""; position: absolute; left: 50%; top: -10px; margin-left: -10px; border: 10px solid transparent; border-top: 0; border-bottom: 10px solid #f0eee1; }
.town.is-current { background-image: linear-gradient(to top, transparent 0px, #f0582b 0px, #f0582b 2px, transparent 2px); padding-bottom: 4px; }
.tile .tile-view { visibility: hidden; }
.tile.is-active .tile-view { visibility: visible; }
.slide { opacity: 0; visibility: hidden; transition: opacity 1s ease, visibility 1s ease; }
.slide.is-on { opacity: 1; visibility: visible; }
.lang-btn[aria-pressed="true"] { background: #f5f4ed; color: #f0582b; }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
}
```

3. Main App Structure (`App.tsx`):
- Render a `<main>` with exactly these classes: `relative pt-[70px] md:pl-[82px] md:pt-0` (white page, `bg-white font-sans text-ink` on the root wrapper). After `</main>` render the fixed `<header>` side rail (section 11) so it sits on top of everything.
- No background video, no background pattern. All photos are Lorem Picsum URLs given below; each "must be exactly this URL".
- State kept in `App`: `lang` ("en" | "zh", read from `localStorage.lang`), `noticeOpen` (true), `activeTile` (0), `town` (0, cycles 0–4), `portrait` (0, cycles 0–1).

4. Content order inside `<main>`: Announcement bar, Hero (with the yellow strip), Plan your trip, Field guide heading, Field guide carousel, Field guide towns, Our people, Portrait. There is no footer.

5. The Announcement bar (`<a href="#guide">`, only while `noticeOpen`):
- Container: `relative flex h-[70px] items-center justify-center bg-navy px-[56px] text-center md:h-[80px]`
- Animation: none.
- Content:
  - Text: "Download the field map for getting properly lost" (`font-display text-[15px] leading-[1.2] tracking-[0.04em] text-chalk md:text-[28px]`)
  - Close button (`aria-label="Close banner"`, `absolute right-[16px] top-1/2 -translate-y-1/2 text-[22px] text-chalk transition-opacity duration-200 hover:opacity-70`) holding lucide `CircleX` size 22, strokeWidth 1.5. Click: `preventDefault`, `stopPropagation`, set `noticeOpen` false.

6. The Hero (`<section className="relative bg-ink">`):
- Photo frame: `relative h-[645px] overflow-hidden md:h-[calc(100vh-105px)] md:min-h-[600px]`.
  - Image: `https://picsum.photos/id/511/1920/1440` (alt "Mossy river gorge between steep cliffs", `absolute inset-0 h-full w-full object-cover`).
  - Dark veil: `absolute inset-0 bg-ink/30`.
  - Emblem row: `relative flex h-full w-full items-center justify-center gap-[20px] pb-[90px] md:gap-[40px] md:pb-[80px]` with two equal-width cells:
    - Cell 1 (`flex w-[150px] justify-end md:w-[260px]`): the wordmark box `w-[78px] border-[3px] border-chalk text-chalk md:w-[111px] md:border-4`. Upper part `flex h-[248px] justify-center gap-[6px] px-[6px] pt-[14px] md:h-[350px] md:gap-[10px] md:pt-[22px]` holds two letter columns with class `stack-letters font-display text-[34px] md:text-[48px]`: the first column also has `pt-[34px] md:pt-[46px]` and stacks E, M, B, E, R (one `<span>` per letter); the second stacks R, E, A, C, H. Lower part `flex flex-col items-center border-t-[3px] border-chalk py-[12px] md:border-t-4 md:py-[18px]`: "Wild" (`font-display text-[26px] leading-none tracking-[0.06em] md:text-[38px]`) above a bar `mt-[6px] block h-[3px] w-[48px] bg-chalk md:w-[70px]`.
    - Cell 2 (`flex w-[150px] justify-start md:w-[260px]`): this exact badge SVG with classes `w-[150px] text-chalk md:w-[240px]` (stroke currentColor, `fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"`, `viewBox="0 0 240 200"`):
      `<defs><path id="badge-arc" d="M22 124 A98 98 0 0 1 218 124"/></defs>`
      `<text class="font-display" font-size="25" fill="currentColor" stroke="none" letter-spacing="1"><textPath href="#badge-arc" startOffset="50%" text-anchor="middle">Follow the river</textPath></text>`
      `<path d="M84 132 L106 98 L118 114 L134 88 L158 132 Z"/><path d="M92 132 Q120 120 148 132"/><path d="M40 132 H76 M164 132 H200"/><path d="M134 74 V64 M150 82 L157 76 M118 80 L111 74"/><rect x="58" y="150" width="124" height="30"/>`
      `<text class="font-display" x="120" y="171" font-size="16" fill="currentColor" stroke="none" text-anchor="middle" letter-spacing="1">EMBER REACH</text>`
  - Headline `<h1>`: "Welcome to Ember Reach" (`font-display absolute inset-x-0 bottom-[34px] px-[16px] text-center text-[22px] leading-normal tracking-[0.44px] text-ember md:bottom-[40px] md:text-[50px] md:tracking-[1px]`).
- Animation (enter): the image, the emblem row and the h1 each `initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, ease: "easeInOut" }}`. Scroll reveal: none. Hover: none.
- Yellow strip: `flex flex-col items-center gap-[22px] bg-mustard px-[24px] py-[30px] md:h-[110px] md:flex-row md:justify-between md:gap-0 md:px-[100px] md:py-0`, three children:
  - "Book a stay" link (`href="#stay"`, `font-display order-3 inline-flex h-[39px] w-[200px] items-center justify-center border-2 border-ember text-[13px] tracking-[0.02em] text-ember transition-opacity duration-200 hover:opacity-70 md:order-1 md:h-[66px] md:w-[264px] md:border-4 md:text-[22px]`)
  - Tagline `<div>` (`font-display order-2 text-center text-[13px] leading-[1.2] tracking-[0.02em] text-ember md:text-[20px]`): "It only takes a long weekend" `<br>` "and a turn past the last bitumen"
  - "Play film" link (`href="#film"`, `font-display order-1 inline-flex h-[39px] items-stretch border-2 border-ember text-[13px] tracking-[0.02em] text-ember transition-opacity duration-200 hover:opacity-70 md:order-3 md:h-[66px] md:border-4 md:text-[22px]`): a cell `flex w-[40px] items-center justify-center border-r-2 border-ember md:w-[64px] md:border-r-4` with this play triangle `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4l14 8-14 8z"/></svg>`, then `<span className="flex items-center px-[22px] md:px-[40px]">Play film</span>`.

7. Plan your trip (`<div id="stay" className="bg-ember md:flex">`):
- Animation: none (enter, scroll reveal and hover all none).
- Left column `md:w-[428px] md:shrink-0`:
  - Badge box `flex h-[290px] items-center justify-center bg-paper` with this exact SVG (`viewBox="0 0 220 220"`, `w-[200px] text-ember md:w-[210px]`, `fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"`):
    `<defs><path id="ring-top" d="M30 110 A80 80 0 0 1 190 110"/><path id="ring-bottom" d="M22 110 A88 88 0 0 0 198 110"/></defs>`
    two `<text class="font-display" font-size="30" fill="currentColor" stroke="none" letter-spacing="2">` with `<textPath startOffset="50%" text-anchor="middle">`: "EMBER REACH" on `#ring-top`, "River trails" on `#ring-bottom`;
    `<path d="M72 128 L96 94 L110 110 L126 86 L150 128"/><path d="M64 140 Q80 130 96 140 T128 140 T160 140"/><path d="M116 150 L144 116 M140 112 L150 122"/>`
  - Navy block `bg-navy px-[24px] pb-[40px] pt-[40px] md:h-[648px] md:px-[40px]`:
    - `<h2>` "Plan your trip" (`font-display display-xl text-center text-[32px] leading-[1.35] tracking-[0.64px] text-ember md:text-[56px] md:tracking-[1.12px]`)
    - `<p>` (`mt-[22px] text-[14.5px] font-medium leading-[1.33] tracking-[0.02em] text-chalk md:text-[16px]`): "Find your way around the Reach – where to walk, paddle, eat and sleep in one of the wildest and least crowded corners of the map."
    - `<p>` (same classes but `mt-[16px]`): "Fair warning: plenty of people forget to go home...."
    - "Suggested itineraries" (`font-display mt-[40px] text-[20px] leading-[1.1] tracking-[0.02em] text-chalk md:mt-[56px] md:text-[22px]`)
    - `<ul className="mt-[18px]">` with three links (`font-display block border-b-2 border-ember py-[10px] text-[20px] tracking-[0.04em] text-ember md:text-[22px]`): "2 nights easy", "4 nights deeper", "6 nights far".
- Right column `md:min-w-0 md:flex-1`:
  - Image `https://picsum.photos/id/177/1400/1024` (alt "Hiker looking over a hazy mountain valley", `block h-[300px] w-full object-cover md:h-[680px]`, lazy).
  - Tile row `flow-root` (floats, not grid or flex) with four `<a>` tiles: `tile relative float-left flex h-[200px] w-1/2 flex-col items-center pt-[32px] text-chalk md:h-[258px] md:w-1/4 md:pt-[40px]`, plus `is-active` on the tile whose index equals `activeTile`; clicking a tile sets `activeTile` (preventDefault). Each tile: label (`font-display text-center text-[16px] leading-[1.1] tracking-[0.04em] md:text-[22px]`), "View" (`tile-view font-display mt-[22px] text-[12px] tracking-[0.04em]`), icon (`mt-auto mb-[30px] md:mb-[34px]`, size 72, strokeWidth 1.5). Tiles: "Trails" + `Footprints`; "On the water" + `Sailboat`; "Mines & makers" + `Landmark`; "Lookouts" + `Mountain`.

8. Field guide heading (`<div id="guide">`):
- Container: `relative bg-sand px-[24px] pb-[24px] pt-[40px] text-center text-ember md:px-[100px] md:pb-[50px] md:pt-[30px]`
- Animation: none.
- Content: phone-only title "Field guide" (`font-display display-xl text-[46px] leading-none tracking-[0.02em] md:hidden`); desktop words "Field" (`font-display absolute left-[100px] top-[30px] hidden text-[96px] leading-[1.08] tracking-[0.02em] md:block`) and "Guide" (same classes with `right-[100px]` in place of `left-[100px]`); centre line "Take it slow or take it hard. The Reach meets you either way" (`font-display mx-auto mt-[14px] w-[260px] text-[16px] leading-[1.25] tracking-[0.04em] md:mt-[10px] md:w-[300px] md:text-[18px]`).

9. Field guide carousel and towns (both `bg-sand`):
- Carousel container: `relative bg-sand pb-[20px] md:pb-[76px]`. Frame `relative mx-auto aspect-[4/3] w-full md:w-[86%]` stacks five `<img>` with `slide absolute inset-0 h-full w-full object-cover` (lazy) and `is-on` on index `town`:
  0 `https://picsum.photos/id/482/1600/1200` alt "Lake road winding below bare hills";
  1 `https://picsum.photos/id/483/1600/1200` alt "Sea stacks in a rough grey swell";
  2 `https://picsum.photos/id/519/1600/1200` alt "Empty highway through a green valley";
  3 `https://picsum.photos/id/485/1600/1200` alt "Shingle beach under pale cliffs in fog";
  4 `https://picsum.photos/id/507/1600/1200` alt "Long sound between rocky ridges".
- Caption row `mx-auto mt-[8px] w-full px-[16px] text-right md:w-[86%] md:px-0` with one `<small>` (`text-[9px] tracking-[0.02em] text-ink md:text-[10px]`) for the current town: "Lake road above Corrow", "Sea stacks, Tallow Bay", "Valley highway to Mirren", "Fog beach, Okarra", "Sound lookout, Lindquay".
- Next button (`aria-label="Next photo"`, `absolute right-[10px] top-[calc(50%-40px)] flex h-[56px] w-[34px] items-center justify-center border-2 border-ember bg-transparent text-ember transition-opacity duration-200 hover:opacity-70 md:right-[24px]`) with the play triangle at 14px; click → `town = (town + 1) % 5`.
- Towns container: `bg-sand px-[24px] pb-[35px] pt-[18px] text-center md:pt-[10px]`.
  - Name row `hidden md:block`: five `<button>` (`town font-display mx-[18px] inline-block pb-[4px] text-[18px] tracking-[0.06em]`), current one adds `is-current text-ember`, the others `text-ink opacity-40`: "Corrow", "Tallow Bay", "Mirren", "Okarra", "Lindquay". Click sets `town`.
  - Copy block `mx-auto mt-[18px] w-full max-w-[735px] text-ember` showing the current town: `<p>` (`font-display text-[14px] leading-[1.5] tracking-[0.04em] md:text-[16px]`) then a link (`font-display mt-[24px] inline-flex h-[39px] items-center border-2 border-ember px-[22px] text-[13px] tracking-[0.04em] text-ember transition-opacity duration-200 hover:opacity-70 md:h-[46px] md:text-[16px]`):
    - "An old copper town on a lake road, ringed by bare hills that glow red at sundown." / "Explore Corrow"
    - "A harbour of fishing sheds and sea stacks, where the swell rolls in from the far south." / "Explore Tallow Bay"
    - "A valley town on the only highway through the ranges, with a pub that never shuts early." / "Explore Mirren"
    - "A fog-bound beach settlement under pale cliffs, quiet enough to hear the shingle move." / "Explore Okarra"
    - "A lookout town above a long sound, the last place to buy fuel before the wild country." / "Explore Lindquay"
- Animation: slides cross-fade with the `.slide` CSS (opacity 1s ease). Scroll reveal: the explore link fades in once when it enters the viewport: `initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "0px 0px -60px 0px" }} transition={{ duration: 1, ease: "easeInOut" }}`. Hover: buttons `hover:opacity-70` only.

10. Our people and Portrait:
- Our people container: `bg-moss px-[24px] pb-[35px] pt-[44px] text-center text-mist md:px-[60px] md:pt-[60px]`. Content: "People think they know the south. They have not met us" (`font-display mx-auto w-full max-w-[735px] text-[14px] leading-[1.3] tracking-[0.04em] md:text-[16px]`); `<h3>` "Our people" (`font-display display-xl mt-[8px] text-[48px] leading-normal tracking-[-0.96px] md:text-[75px] md:tracking-[-1.5px]`); "Faces of the Reach – what staying put means to them" (same classes as the first line); link "Read on" (`href="#people"`, `font-display mt-[26px] inline-flex h-[39px] items-center border-2 border-mist px-[24px] text-[13px] tracking-[0.04em] text-mist transition-opacity duration-200 hover:opacity-70 md:h-[46px] md:text-[16px]`). Animation: none.
- Portrait (`<div id="people" className="relative bg-ink">`): frame `relative aspect-[4/5] w-full md:aspect-[4/3]` with two `slide absolute inset-0 h-full w-full object-cover` images: `https://picsum.photos/id/473/1800/1350` (alt "Man standing on a jetty in morning fog") and `https://picsum.photos/id/447/1280/853` (alt "Man on a lakeshore facing the mountains"); next button (`aria-label="Next photo"`, `absolute right-[10px] top-1/2 flex h-[56px] w-[34px] -translate-y-1/2 items-center justify-center border-2 border-ember bg-transparent text-ember transition-opacity duration-200 hover:opacity-70 md:right-[24px]`, play triangle 14px) toggles `portrait`. Animation: the 1s cross-fade only.

11. The side rail (`<header>`, rendered after `</main>`):
- Container: `fixed left-0 top-0 z-50 h-[70px] w-full bg-transparent md:h-screen md:w-[82px]`; inner bar `flex h-full flex-row bg-ember text-chalk shadow-[3px_0_3px_rgba(35,35,35,0.4)] md:flex-col`. On phones it is a 70px top bar, from `md` a full-height 82px left rail. Use `order-*` classes so one DOM serves both.
- Animation: none. Hover: none.
- Items in DOM order:
  1. Menu link `href="#menu"`: `font-display order-5 flex w-[56px] flex-col items-center justify-center gap-[6px] text-[18px] leading-none tracking-[0.04em] md:order-1 md:h-[98px] md:w-full md:border-b-2 md:border-chalk`, holding `<svg width="24" height="12" viewBox="0 0 24 12" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M0 3h24M0 9h24"/></svg>` and `<span className="hidden md:block">Menu</span>`.
  2. Search link `href="#search"` `aria-label="Search"`: `order-4 flex w-[52px] items-center justify-center border-l-2 border-chalk md:order-2 md:h-[85px] md:w-full md:border-b-2 md:border-l-0`, lucide `Search` size 20.
  3. Wrapper `order-2 flex flex-1 flex-col border-r-2 border-chalk md:contents` holding "Book now" (`href="#book"`, `font-display flex flex-1 items-center justify-center border-t-2 border-chalk text-center text-[14px] leading-[1.15] tracking-[0.04em] md:order-3 md:h-[85px] md:flex-none md:border-b-2 md:border-t-0 md:text-[18px]`) and "Gear shop" (`href="#shop"`, `font-display order-first flex flex-1 items-center justify-center text-center text-[14px] leading-[1.15] tracking-[0.04em] md:order-4 md:h-[85px] md:flex-none md:border-b-2 md:border-chalk md:px-[6px] md:text-[18px]`).
  4. Spacer `hidden md:order-5 md:block md:flex-1`.
  5. Language group (section 13).
  6. Instagram link `href="#instagram"` `aria-label="Instagram"`: `order-1 flex w-[56px] items-center justify-center border-r-2 border-chalk md:order-7 md:h-[82px] md:w-full md:border-r-0 md:border-t-2`, with this SVG (20px): `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>`.

12. Responsive Notes:
- Below `md`: the rail becomes the 70px top bar (Instagram | Gear shop over Book now | EN / 中文 | Search | Menu icon); the announcement bar is 70px with 15px text; hero photo is 645px tall, h1 22px; the yellow strip stacks Play film, tagline, Book a stay; the plan section stacks badge box, navy block, a 300px photo and a 2 × 2 float grid of 200px tiles; "Field guide" shows as one 46px line; the carousel is full width; the town name row hides; the portrait is 4:5.
- `prefers-reduced-motion`: the CSS in section 2 removes the fades.

13. Language (EN / 中文):
- The language group sits in the rail: `<div role="group" aria-label="Language" className="order-3 flex w-[48px] flex-col justify-center md:order-6 md:w-full md:pb-[14px]">` with two buttons: `<button data-lang="en">EN</button>` (`lang-btn font-display h-[26px] w-full text-[12px] tracking-[0.04em] text-chalk md:h-[30px] md:text-[13px]`) and `<button data-lang="zh">中文</button>` (`lang-btn h-[26px] w-full text-[12px] text-chalk md:h-[30px] md:text-[13px]`), each with `aria-pressed` set to whether it is active (the active one is chalk on ember by the CSS).
- Default language is English. Read and write `localStorage.lang` inside try/catch; on change set `document.documentElement.lang` to `en` or `zh-CN`.
- Keep `const ZH: Record<string, string>` with the dictionary below, a `LangContext` holding `{ lang, setLang }`, and `useT()` returning `t(s) => lang === "zh" ? ZH[s] ?? s : s`. Every visible string, alt, aria-label and the SVG badge texts go through `t()`. "EMBER REACH", "Ember Reach", the wordmark letters and "Instagram" stay English.
- The dictionary must be exactly this:
```json
{
  "Ember Reach — Wild country travel guide": "Ember Reach——荒野旅行指南",
  "Download the field map for getting properly lost": "下载官方野外地图，好好迷一次路",
  "Wild": "荒野",
  "Follow the river": "顺着河走",
  "Welcome to Ember Reach": "欢迎来到 Ember Reach",
  "Book a stay": "预订住宿",
  "It only takes a long weekend": "只需要一个长周末",
  "and a turn past the last bitumen": "再拐过柏油路的尽头",
  "Play film": "播放短片",
  "River trails": "河谷步道",
  "Plan your trip": "规划行程",
  "Find your way around the Reach – where to walk, paddle, eat and sleep in one of the wildest and least crowded corners of the map.": "看看在 Ember Reach 去哪儿徒步、划船、吃饭和过夜——这是地图上最荒野、人也最少的一角。",
  "Fair warning: plenty of people forget to go home....": "先说好：不少人来了就忘了回家……",
  "Suggested itineraries": "推荐行程",
  "2 nights easy": "两晚 · 轻松走",
  "4 nights deeper": "四晚 · 走深些",
  "6 nights far": "六晚 · 走更远",
  "Trails": "步道",
  "View": "查看",
  "On the water": "水上",
  "Mines & makers": "矿山与手艺",
  "Lookouts": "观景点",
  "Field guide": "野外指南",
  "Field": "野外",
  "Guide": "指南",
  "Take it slow or take it hard. The Reach meets you either way": "慢慢逛也行，拼尽全力也行，这里都接得住",
  "Lake road above Corrow": "科罗上方的湖边公路",
  "Sea stacks, Tallow Bay": "塔洛湾的海蚀柱",
  "Valley highway to Mirren": "通往米伦的山谷公路",
  "Fog beach, Okarra": "奥卡拉的雾中海滩",
  "Sound lookout, Lindquay": "林奎的海湾观景点",
  "Corrow": "科罗",
  "Tallow Bay": "塔洛湾",
  "Mirren": "米伦",
  "Okarra": "奥卡拉",
  "Lindquay": "林奎",
  "An old copper town on a lake road, ringed by bare hills that glow red at sundown.": "湖边公路上的老铜矿小镇，四周的秃山一到日落就泛起红光。",
  "Explore Corrow": "探索科罗",
  "A harbour of fishing sheds and sea stacks, where the swell rolls in from the far south.": "渔棚和海蚀柱围起的港湾，涌浪从遥远的南方一路推来。",
  "Explore Tallow Bay": "探索塔洛湾",
  "A valley town on the only highway through the ranges, with a pub that never shuts early.": "山谷小镇，坐落在翻越山脉的唯一一条公路上，镇上的酒馆从不早关门。",
  "Explore Mirren": "探索米伦",
  "A fog-bound beach settlement under pale cliffs, quiet enough to hear the shingle move.": "浅色悬崖下终年起雾的海滩聚落，静得能听见卵石滚动。",
  "Explore Okarra": "探索奥卡拉",
  "A lookout town above a long sound, the last place to buy fuel before the wild country.": "俯瞰狭长海湾的观景小镇，进入荒野前最后一个能加油的地方。",
  "Explore Lindquay": "探索林奎",
  "People think they know the south. They have not met us": "人们以为自己了解南方，其实还没见过我们",
  "Our people": "这里的人",
  "Faces of the Reach – what staying put means to them": "Ember Reach 的面孔——留下来对他们意味着什么",
  "Read on": "继续阅读",
  "Menu": "菜单",
  "Book now": "订房",
  "Gear shop": "周边商店",
  "Close banner": "关闭公告",
  "Mossy river gorge between steep cliffs": "陡崖之间长满青苔的河谷",
  "Hiker looking over a hazy mountain valley": "俯瞰雾中山谷的徒步者",
  "Lake road winding below bare hills": "秃山下蜿蜒的湖边公路",
  "Sea stacks in a rough grey swell": "灰色涌浪中的海蚀柱",
  "Empty highway through a green valley": "穿过绿色山谷的空旷公路",
  "Shingle beach under pale cliffs in fog": "雾中浅色悬崖下的卵石滩",
  "Long sound between rocky ridges": "岩石山脊之间的狭长海湾",
  "Next photo": "下一张",
  "Man standing on a jetty in morning fog": "晨雾中站在栈桥上的男人",
  "Man on a lakeshore facing the mountains": "湖岸边面朝群山的男人",
  "Search": "搜索",
  "Language": "语言"
}
```

14. Design Constraints (do not deviate):
- Use exactly these colours and no others: #f0582b, #2b337b, #e9b853, #2d5e41, #dad5c5, #f0eee1, #f5f4ed, #f8f9e7, #1a1a1a, white, plus `bg-ink/30` for the hero veil. Orange #f0582b is the only accent.
- No border-radius anywhere: every button, tile, box, image and the language switch has square corners.
- Buttons are outlines only (transparent fill, 2px or 4px border in ember or mist); never a filled button. Their only hover change is `opacity: 0.7`.
- Every heading, nav item, label and button uses `.font-display` (uppercase, Martian Mono 75 / 500); Inter appears only in the two paragraphs of the navy block.
- The only box-shadow is the rail's `3px 0 3px rgba(35,35,35,0.4)`; the only gradient is the 2px town underline. No blur, glow, glass or decorative patterns.
- The category tiles and town names are not grid or flex rows (floats and inline-blocks); do not turn them into card grids with gaps.
- Do not add sections, a footer, badges, icons or copy that are not listed above.
