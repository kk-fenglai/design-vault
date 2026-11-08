Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a black rounded particle-size panel: serif headline over a macro photo, a seven-row size accordion with proportional bars, and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Inter:wght@300;400;700&family=Newsreader:ital,opsz,wght@0,6..72,400;1,6..72,400&family=Noto+Sans+SC:wght@300;400;700&family=Noto+Serif+SC:wght@400&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Newsreader", "Noto Serif SC", ui-serif, Georgia, serif;
  --color-paper: #ffffff;
  --color-ink: #000000;
  --color-snow: #f9fbf9;
  --color-mist: #d4d5d4;
  --color-sage: #dce7db;
  --color-mint: #a4f4c9;
  --color-hair: #dfe0df;
}
html {
  min-height: 100%;
  background-color: #ffffff;
  color: #f9fbf9;
  -webkit-font-smoothing: antialiased;
}
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .hl-em { display: inline-block; font-style: normal; margin-left: 0; }
html[lang="zh-CN"] .hl { line-height: 1.3; }
```

2. The "size accordion" CSS:
Add this exact custom CSS. A row is open when it carries `data-open`; only one row is open at a time.
```css
.size-row {
  border-top: 1px solid rgba(152, 155, 151, 0.5);
  background-color: rgba(0, 0, 0, 0);
  transition: background-color 0.5s ease, border-color 0.5s ease;
}
.size-row[data-open] { background-color: rgba(0, 0, 0, 0.45); border-top-color: transparent; }
.size-trigger { color: #d4d5d4; opacity: 0.55; transition: opacity 0.4s ease, color 0.4s ease; }
.size-row[data-open] .size-trigger { color: #ffffff; opacity: 1; }
.size-name { font-weight: 400; }
.size-row[data-open] .size-name { font-weight: 700; }
.size-panel {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition: grid-template-rows 0.5s ease, opacity 0.5s ease;
}
.size-row[data-open] .size-panel { grid-template-rows: 1fr; opacity: 1; }
.size-bar { display: block; height: 2px; width: 0; min-width: 0; transition: width 0.5s ease; }
.size-row[data-open] .size-bar { width: calc(var(--ref) * var(--r)); min-width: 2px; }
.lang-btn { color: #d4d5d4; border-radius: 0; transition: background-color 0.2s ease, color 0.2s ease; }
.lang-btn[aria-pressed="true"] { background-color: #d4d5d4; color: #000000; border-radius: 9999px; }
@media (prefers-reduced-motion: reduce) {
  .size-row, .size-trigger, .size-panel, .size-bar, .lang-btn { transition: none; }
}
```

3. Main App Structure (`App.tsx`):
- Wrap everything in `<main className="relative flex min-h-screen flex-col justify-center px-[24px] py-[10vh] font-sans md:px-[70px]">`. The 10vh above and below only frames the block; `<main>` holds exactly one child, the Particle section.
- Page background: the first child of the page is `<div aria-hidden="true" className="fixed inset-0 -z-10 bg-paper" />`, plain white #ffffff, no image, no pattern.
- Provide `LangContext` (section 6) around `<main>`.
- One image only, in section 4: `https://picsum.photos/id/239/1100/1400` (must be exactly this URL), alt "Dandelion seed head held up against a dark background".

4. The Particle panel (`<section>`):
- Container: `<section aria-label="Particle sizes" className="relative mx-auto w-full max-w-[1300px] overflow-hidden rounded-[20px] bg-ink">`. At 1440px wide the panel is 1300px wide and 936px tall.
- Inside, in this DOM order: the two-column body, the controls row, the language switch.
- Two-column body: `<div className="flex flex-col md:flex-row">` with exactly two children, each `md:w-1/2`.
- Left column: `<div className="relative flex flex-col md:min-h-[936px] md:w-1/2">`:
  - Text block `<div className="relative z-10 px-[24px] pt-[32px] md:px-[60px] md:pt-[76px]">`:
    - Eyebrow `<p className="text-[14px] font-bold uppercase leading-[20px] tracking-[0.5px] text-mint">`: "Layered capture" (rendered uppercase by the class).
    - Headline `<h2 className="hl mt-[17px] font-serif text-[36px] font-normal leading-[44px] text-white md:text-[45px] md:leading-[52px]">` containing `<span>Filter what</span>` followed by `<em className="hl-em ml-[0.25em] italic">slips past you.</em>`.
    - Intro `<p className="mt-[22px] max-w-[531px] text-[16px] leading-[24px] tracking-[0.5px] text-snow md:text-[22px] md:leading-[28px] md:tracking-normal">`: "Sunlight catches the dust on a windowsill—but most of what drifts indoors is far too fine to spot. Stillair units sense it, trap it, and break it down."
  - Media `<div className="relative mt-[24px] h-[300px] md:absolute md:inset-x-0 md:bottom-0 md:top-[240px] md:mt-0 md:h-auto">`:
    - `<img src="https://picsum.photos/id/239/1100/1400" alt="Dandelion seed head held up against a dark background" className="absolute inset-0 h-full w-full object-cover object-[50%_15%]" />`
    - Fade `<div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.96)_0%,rgba(0,0,0,0.3)_45%,rgba(0,0,0,0.3)_100%)]" />` so the photo dissolves into solid black upward and the rest of it is dimmed by 30% black.
    - Mobile bottom fade `<div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[30%] bg-[linear-gradient(to_top,#000000,rgba(0,0,0,0))] md:hidden" />` so the 300px photo melts into the list below it.
- Right column (list): `<div className="relative bg-ink/20 [--ref:150px] md:w-1/2 md:[--ref:384px]">` holding the seven rows below. `--ref` is the pixel length of the reference bar.
- Each row: `<div className="size-row" data-open={open || undefined}>`:
  - `<h3 className="text-[16px] font-normal leading-[24px]">` wrapping `<button type="button" aria-expanded={open} className="size-trigger flex w-full flex-wrap items-baseline gap-x-[16px] px-[24px] py-[24px] text-left text-[24px] leading-[32px] md:px-[50px] md:py-[33px] md:text-[28px] md:leading-[36px]">` with `<span className="size-name">{name}</span>` and `<span className="font-light">{range}</span>`.
  - `<div className="size-panel">` → `<div className="overflow-hidden">` → `<div className="px-[24px] pb-[37px] md:pl-[50px] md:pr-[44px]">` containing:
    - `<p className="text-[16px] leading-[24px] tracking-[0.5px] text-snow">{body}</p>`
    - `<p className="mt-[24px] text-[14px] font-bold uppercase leading-[20px] tracking-[0.5px] text-sage">Side by side:</p>`
    - `<div className="mt-[16px]">` holding two comparison lines, each `<div className="grid grid-cols-[auto_1fr] items-center gap-x-[22px]">` with a bar and its label, so every label starts 22px after the end of its own bar: line 1 short bar `<span className="size-bar bg-mint" style={{ "--r": ratioA }} />` + label A; line 2 long bar `<span className="size-bar bg-hair" style={{ "--r": 1 }} />` + label B. Labels are `<span className="text-[14px] leading-[20px] tracking-[0.25px] text-snow">{label} <strong className="font-bold">{value}</strong></span>`.
- Row content, exactly (name | range | body | label A + value | label B + value | ratioA):
  1. Pollen | 12–90 microns | "Pollen rides in on jackets, pets and open windows, then settles into rugs and bedding. Its size makes it one of the first things a dense fiber layer pulls out of circulating air." | Pollen grain 12µm | Human hair 70µm | 0.171
  2. Pet dander | 1–9 microns | "Tiny flakes of skin shed by cats and dogs stay airborne for hours and cling to fabric. A sealed intake keeps them moving toward the filter instead of back onto the sofa." | Dander flake 6µm | Fine sand 50µm | 0.12
  3. Mold spores | 3–12 microns | "Spores float through a room long before any patch appears on a wall. Continuous low-speed airflow lifts them from corners where damp air tends to linger." | Mold spore 4µm | Skin cell 30µm | 0.133
  4. Bacteria | 0.4–4 microns | "Airborne bacteria travel on droplets from coughs, cooking steam and shaken towels. The capture layer holds them in place so the reactive stage can break them apart." | Bacterium 1.5µm | Red blood cell 7µm | 0.214
  5. Fine dust | 0.1–2.5 microns | "Smoke, traffic exhaust and the haze from a hot pan all land in this range. Particles this small slip deep into the lungs, so the sensor ramps the fan up the moment levels rise." | Smoke particle 0.8µm | Bacterium 3µm | 0.267
  6. Viruses | 0.02–0.3 microns | "Viruses move on the smallest droplets and can hang in still air for a long time. Steady air changes per hour keep them from collecting in shared rooms." | Virus 0.1µm | Bacterium 1µm | 0.1
  7. VOCs | < 0.002 microns | "Volatile compounds are gases released by paint, solvents and new furniture. They are too small for any fiber to hold, so a catalytic stage breaks them down into harmless traces." | VOC molecule 0.001µm | Virus 0.1µm | 0.01
- Behaviour: row 1 is open on load. Clicking a closed row's button opens it and closes the open one; clicking the open row does nothing. Keep the open index in `useState(0)`.
- Controls row: `<div className="relative z-10 flex items-center justify-between px-[24px] pb-[28px] pt-[20px] md:absolute md:bottom-[37px] md:left-[60px] md:w-[calc(50%-100px)] md:p-0">`:
  - Progress `<div role="progressbar" aria-label="Playback progress" aria-valuenow={40} aria-valuemin={0} aria-valuemax={100} className="relative h-[4px] w-[120px] overflow-hidden rounded-[4px] bg-[rgba(220,231,219,0.37)]">` with fill `<span className="absolute inset-y-0 left-0 w-[40%] rounded-[4px] bg-sage" />`. Static, no animation.
  - Pause `<button type="button" aria-label="Pause" className="flex size-[32px] items-center justify-center rounded-[50%] border-[1.5px] border-mist text-mist">` with lucide `Pause` (`size={14}`, `strokeWidth={2}`). Static: it has no action.
- Animation: no entrance animation, no scroll reveal, no hover effects. Only the accordion transitions from section 2 (row background 0.5s ease, trigger opacity / colour 0.4s ease, panel `grid-template-rows` 0fr → 1fr with opacity 0.5s ease, bars grow from 0 to `calc(var(--ref) * var(--r))` in 0.5s ease).

5. Responsive Notes:
- `md` (768px) and up: two equal columns; the photo fills the left column from 240px down to the panel bottom and fades to black upward; the controls sit over the photo at the bottom-left, the pause button 40px left of the column split; reference bar 384px.
- Below `md`: one column in DOM order — text block, a 300px photo, the seven rows, then the controls row at the bottom of the panel; page gutter 24px; headline 36px / 44px; intro 16px / 24px; row titles 24px / 32px with 24px padding; reference bar 150px.

6. Language (EN / 中文):
- Switch: `<div role="group" aria-label="Language" className="absolute right-[16px] top-[16px] z-20 flex items-center gap-[2px] rounded-full border border-mist/60 p-[2px] text-[12px] leading-none md:right-[20px] md:top-[20px]">`, the last child of the section (top-right corner of the panel).
- Buttons: `<button type="button" data-lang="en" className="lang-btn px-[10px] py-[5px]">EN</button>` and `<button type="button" data-lang="zh" className="lang-btn px-[10px] py-[5px]">中文</button>`; the active one gets `aria-pressed="true"` (section 2 gives it the #d4d5d4 pill with black text), the other `aria-pressed="false"`.
- Default `en`; store the choice in `localStorage.lang` (wrap reads and writes in try/catch); set `<html lang>` to `en` / `zh-CN` on change.
- `LangContext` holds `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string, the alt and the aria-labels go through `t()`. The brand name Stillair and the µm values stay as written. The rows are a module-level function `const rows = (t: T) => [...]`.
- Chinese uses Noto Serif SC for the headline and Noto Sans SC for everything else (already in the font stacks); `html[lang="zh-CN"]` resets letter-spacing, turns off the italic and the 0.25em gap on the headline's second half and makes it `inline-block` so it never splits across lines, and sets the headline line-height to 1.3.
- The Chinese dictionary must be exactly this:
```json
{
  "Particle sizes": "颗粒尺寸",
  "Language": "语言",
  "Layered capture": "分层捕集",
  "Filter what": "把看不见的",
  "slips past you.": "一并滤掉。",
  "Sunlight catches the dust on a windowsill—but most of what drifts indoors is far too fine to spot. Stillair units sense it, trap it, and break it down.": "阳光照得见窗台浮尘，飘进屋里的多数颗粒却细到看不见。Stillair 会感知、捕集并分解它们。",
  "Dandelion seed head held up against a dark background": "深色背景前举起的一朵蒲公英绒球",
  "Side by side:": "大小对比：",
  "Playback progress": "播放进度",
  "Pause": "暂停",
  "Pollen": "花粉",
  "12–90 microns": "12–90 微米",
  "Pollen rides in on jackets, pets and open windows, then settles into rugs and bedding. Its size makes it one of the first things a dense fiber layer pulls out of circulating air.": "花粉会跟着外套、宠物和敞开的窗户进屋，再落进地毯和床品里。它个头大，是致密纤维层最先从循环空气中拦下的颗粒之一。",
  "Pollen grain": "花粉粒",
  "Human hair": "头发丝",
  "Pet dander": "宠物皮屑",
  "1–9 microns": "1–9 微米",
  "Tiny flakes of skin shed by cats and dogs stay airborne for hours and cling to fabric. A sealed intake keeps them moving toward the filter instead of back onto the sofa.": "猫狗脱落的细小皮屑能在空气中飘上好几个小时，还爱粘在织物上。密封进风口让它们一路流向滤网，而不是落回沙发。",
  "Dander flake": "皮屑碎片",
  "Fine sand": "细沙粒",
  "Mold spores": "霉菌孢子",
  "3–12 microns": "3–12 微米",
  "Spores float through a room long before any patch appears on a wall. Continuous low-speed airflow lifts them from corners where damp air tends to linger.": "墙上还没长出霉斑，孢子早已在房间里飘荡。持续的低速气流会把它们从潮气聚集的角落里带出来。",
  "Mold spore": "单个孢子",
  "Skin cell": "皮肤细胞",
  "Bacteria": "细菌",
  "0.4–4 microns": "0.4–4 微米",
  "Airborne bacteria travel on droplets from coughs, cooking steam and shaken towels. The capture layer holds them in place so the reactive stage can break them apart.": "空气中的细菌搭着咳嗽飞沫、烹饪蒸汽和抖毛巾扬起的水汽四处移动。捕集层先把它们固定住，再交给反应层分解。",
  "Bacterium": "单个细菌",
  "Red blood cell": "红细胞",
  "Fine dust": "细颗粒物",
  "0.1–2.5 microns": "0.1–2.5 微米",
  "Smoke, traffic exhaust and the haze from a hot pan all land in this range. Particles this small slip deep into the lungs, so the sensor ramps the fan up the moment levels rise.": "烟雾、汽车尾气和热锅冒出的油烟都在这个范围。这么小的颗粒能深入肺部，所以浓度一升高，传感器就立刻调高风速。",
  "Smoke particle": "烟雾颗粒",
  "Viruses": "病毒",
  "0.02–0.3 microns": "0.02–0.3 微米",
  "Viruses move on the smallest droplets and can hang in still air for a long time. Steady air changes per hour keep them from collecting in shared rooms.": "病毒附着在最微小的飞沫上，能在静止的空气中滞留很久。稳定的每小时换气次数让它们无法在共用空间里积聚。",
  "Virus": "病毒颗粒",
  "VOCs": "挥发性有机物",
  "< 0.002 microns": "< 0.002 微米",
  "Volatile compounds are gases released by paint, solvents and new furniture. They are too small for any fiber to hold, so a catalytic stage breaks them down into harmless traces.": "挥发性化合物是油漆、溶剂和新家具释放的气体。它们小到任何纤维都拦不住，只能靠催化层分解成无害的微量物质。",
  "VOC molecule": "VOC 分子"
}
```

7. Design Constraints (do not deviate):
- Use exactly these colors and no others: #ffffff (page), #000000 (panel, plus the black overlays at 20%, 45% and the photo fade), #f9fbf9, #d4d5d4, #dce7db, #a4f4c9, #dfe0df, rgba(152,155,151,0.5) for row rules and rgba(220,231,219,0.37) for the progress track.
- #a4f4c9 appears only on the eyebrow and the short comparison bars; do not add a second accent colour.
- No box-shadows anywhere; depth comes only from the black overlays on the photo.
- Rounded corners only on the panel (20px), the progress track and fill (4px), the pause button (50%) and the language switch pill; rows, bars and the photo stay square.
- Serif only on the headline; every other text uses the sans stack. Weights: 400 everywhere, 700 for the eyebrow, the open row name, the "Side by side:" label and the µm values, 300 for the size ranges.
- No icons in the rows, no chevrons or plus signs; the open state is shown only by brightness, weight and the darker row background.
- Do not add headings, buttons, links, badges or copy beyond what is listed above.
