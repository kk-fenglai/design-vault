# Prompt: Marula Field Journeys "Giraffe" editorial species page

Build a three-section species page for a fictional safari outfitter, **Marula Field Journeys**. The first screen is a full-bleed photo of a Masai giraffe on a green escarpment with the word GIRAFFE set in huge brown-plum Didone capitals behind the animal's neck, so the neck and head pass in front of the letters. Scrolling melts the photo into warm cream paper, then a centred three-line statement climbs in letter by letter with two round photos popping into the gaps, then a three-column "field notes" block with a facts table and a tall portrait that wipes up. Use React with Tailwind CSS v4, motion/react for animation and lucide-react for icons. Images are listed with exact URLs below (Unsplash). Fonts: Bodoni Moda (weight 500, optical size axis) and Inter (400, 600) from Google Fonts, plus Noto Serif SC 500 and Noto Sans SC 400/600 for Chinese. With an EN / 中文 switch (English by default).

## Scene and scale
- Page background paper `#ECE3D1`. Text ink `#43282A`. No max-width page sheet: every section spans the full window width.
- Reference viewport 1440×900. Three sections: the hero is exactly one screen tall (`height: 100svh`), the statement is as tall as its content plus padding 150px top / 64px bottom, and the field-notes section is as tall as its content plus a closing colophon row (about 2390px total at 1440×900).
- The hero scales with a container: the photo stage uses `container-type: inline-size` and every hero size is in `cqw`, so the composition is identical on any screen. Section 2 and 3 sizes are in px / `clamp()` as written.
- A fixed grain layer sits over everything: `position: fixed; inset: 0; z-index: 60; pointer-events: none; mix-blend-mode: multiply; opacity: .38`, background = an inline SVG data URI 220×220 with `<feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" stitchTiles="stitch"/>` and `<feColorMatrix values="0 0 0 0 .55  0 0 0 0 .5  0 0 0 0 .45  0 0 0 .55 0"/>`.

## Global styles
Load this exact Google Fonts stylesheet: `https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@6..96,500&family=Inter:wght@400;600&family=Noto+Sans+SC:wght@400;600&family=Noto+Serif+SC:wght@500&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Bodoni Moda", "Noto Serif SC", serif;
  --color-paper: #ECE3D1;
  --color-paper2: #E6DCC8;
  --color-ink: #43282A;
  --color-rust: #8F5230;
  --color-cream: #F4EDE0;
}
:root { --ink-2: rgba(67,40,42,.72); --rule: rgba(67,40,42,.16); --out: cubic-bezier(.25,1,.5,1); --inout: cubic-bezier(.76,0,.24,1); }
html, body { overflow-x: clip; }
html { background: #ECE3D1; color: #43282A; -webkit-font-smoothing: antialiased; }
.serif { font-family: var(--font-serif); font-weight: 500; font-variation-settings: "opsz" 11; text-transform: uppercase; }
.label { font-size: 10.5px; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; line-height: 1.2; }
html[lang="zh-CN"] .label, html[lang="zh-CN"] .serif, html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .serif { line-height: 1.3; }
/* Chinese labels: 12px with .1em tracking (field-notes label and caption 15px); hero eyebrow .8cqw (12px on phones) */
```
- Display type is Bodoni Moda 500 with the optical size pinned to 11 (`font-variation-settings: "opsz" 11`) so the hairlines stay sturdy at every size; all display text is uppercase.
- Rust `#8F5230` is the colour for every small label and table value (4.9:1 on the paper). The emblem line art uses `#A86438`.
- Eases: `Out = cubic-bezier(.25,1,.5,1)`, `InOut = cubic-bezier(.76,0,.24,1)`.

## Navigation
- **Layout:** `absolute top-0 inset-x-0 z-10`, 76px tall, 34px side padding, `grid grid-cols-[1fr_auto_1fr] items-center`. It sits over the hero photo and scrolls away with it.
- **Style:** no background, no border, no blur.
- **Content:**
  - Left (`aria-label="Menu"`): a 18×10 two-line menu icon (`<path d="M1 2h16M1 8h11"/>`, stroke 1.4) + "Menu" in the label style (10.5px, 600, tracking .2em, uppercase), 10px gap, ink.
  - Centre: brand stack, centred, 3px gap: "Marula" in Bodoni Moda 500, 19px, line height 1, normal case; under it a `<small>` "Field Journeys" in Inter 600, 7.5px, tracking .32em, uppercase.
  - Right (22px gap): a link with `aria-label="Search"`: `lucide Search 14` + "Search" (label style), then the language switch: a pill `rounded-full p-[3px] bg-[rgba(244,237,224,.94)]` holding two buttons "EN" and "中文" (Inter 600 10.5px, tracking .12em, padding 7px 10px, radius 999px); the active one is ink `#43282A` with cream `#F4EDE0` text, transition 300ms.
  - Below 760px: hide the words "Menu" and "Search" (icons only), side padding 18px, right gap 12px; the switch stays visible.
- **Motion:** nav fades down from y −12px, 800ms Out, 150ms delay.

## Hero
- **Layout:** `relative h-svh overflow-clip bg-paper` (clip, not hidden, so nothing can scroll the hero sideways). Inside, a stage `absolute top-0 left-1/2` with `width: max(100vw, 100svh * 1.3316)`, `aspect-ratio: 2000 / 1502`, `transform: translate3d(-50%, var(--drift), 0)`, `container-type: inline-size`. The stage is pinned to the top of the hero (the bottom of the photo is cropped on wide screens).
- **Layers in the stage (bottom to top):**
  1. Photo, `absolute inset-0 size-full object-cover`, `crossOrigin="anonymous"`: `https://images.unsplash.com/photo-1566198672579-b8bc88c028fd?w=2000&q=80&auto=format` (must be exactly this URL; a Masai giraffe facing right in tall grass, its neck and head against a flat pale sky).
  2. Title block, `absolute top-[19.2%] right-0 text-center whitespace-nowrap` with `left: -16%` (Chinese: `left: -22%`), which centres the word slightly left of the stage centre so the neck covers only the last letter's right half; no z-index and no transform on it, holding one `inline-block` wrapper:
     - Eyebrow "Giraffa tippelskirchi": label style at `0.66cqw`, ink, centred, `relative z-[4]` so it stays above the cut-out.
     - `<h1>` "GIRAFFE": `relative z-[2]`, Bodoni Moda 500, `9.6cqw`, line height .8, tracking .01em, ink, `margin-top: 0.9cqw`; rendered one `<span>` per letter.
  3. Cut-out canvas, `absolute inset-0 size-full z-[3]`: the giraffe's head and neck keyed out of the same photo at runtime (see Interaction), so the neck crosses in front of the right half of the final E.
  Photo and canvas share one wrapper that plays the load zoom, so they stay aligned.
- **Melt layer:** `absolute inset-x-0 bottom-0 z-[4] pointer-events-none`, height `calc(34% + p × 66%)`, opacity `p`, background `linear-gradient(to bottom, rgba(236,227,209,0) 0%, rgba(236,227,209,.82) 46%, #ECE3D1 78%)`; `p` is the scroll progress defined in Interaction.
- **Map pill:** `absolute bottom-[26px] left-1/2 -translate-x-1/2 z-[3]`, 34px tall, `rounded-full`, padding 0 14px 0 6px, gap 14px, `white-space: nowrap`, background `rgba(244,237,224,.94)`, `box-shadow: 0 1px 0 rgba(67,40,42,.06)`. Content: a 22px circle with a 1px `rgba(67,40,42,.16)` border holding `lucide MapPin 12`; "View sightings" in the label style; `lucide ArrowRight 12`. Hover: background solid `#F4EDE0`, arrow moves 3px right, 300ms Out. It sits under the melt layer, so it disappears with the photo.
- **Motion:** see Load.

## Statement
- **Layout:** `<section>` `flex flex-col items-center justify-center px-6 pt-[150px] pb-16 text-center` (64px from the emblem to the next section, which adds 56px before its hairline).
- **Content:**
  - Label "Giraffes of East Africa": label style, rust `#8F5230`, 40px below it.
  - `<h2>` three lines, Bodoni Moda 500 uppercase, `clamp(40px, 7.2vw, 132px)`, line height 1.06, tracking .01em, ink: "THE ● TALLEST / WATCHER ● ON / THE SAVANNA". Each line is a block `<span>`, letters are one `<span>` each inside a `nowrap` word span.
  - Each ● is a round photo pill inline in the line: `inline-block size-[.86em] rounded-full overflow-hidden align-[-.06em] mx-[.16em]`, no extra spaces around it. Photo 1: `https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=360&h=360&fit=crop&q=80&auto=format` (giraffe behind an acacia in amber evening light). Photo 2: `https://images.unsplash.com/photo-1506865529340-f533fd39958b?w=360&h=360&fit=crop&q=80&auto=format` (three giraffes looking over green bush). Both must be exactly these URLs, `object-cover`.
  - Emblem: 66×66 SVG, 56px below the headline, stroke `#A86438` 1px, no fill: outer circle r 32, inner dotted circle r 28 (`stroke-dasharray: 1 2.4`), and a line drawing of a giraffe head and neck in the centre (ossicones, ear, eye dot r .9).
- **Motion (when 35% of the section is visible, once):**
  - Every letter rises from `translateY(.55em) rotate(4deg)` and opacity 0 to rest, opacity 700ms / transform 900ms Out, 26ms apart in reading order.
  - The pills spring in from scale 0 (`cubic-bezier(.34,1.56,.64,1)`, 900ms, 250ms delay) while their photo zooms from scale 1.5 to 1 (1200ms Out, 250ms delay).
  - The emblem turns in from `rotate(-90deg) scale(.6)` and opacity 0, 1200ms Out, 500ms delay.

## Field notes
- **Layout:** `<section>` `flex flex-col px-6 pt-14` (56px). Inner column `w-full max-w-[1180px] mx-auto mb-24 border-t border-[rgba(67,40,42,.16)] pt-[54px] grid grid-cols-[1.12fr_1.12fr_.96fr] gap-16`, followed by the colophon row.
- **Left column:**
  - Label "Giraffe": Inter 400, 14px, tracking .14em, uppercase, rust, 22px below.
  - `<h2>` "FIELD / NOTES / ON THE / GIRAFFE", one line per block span, Bodoni Moda 500, `clamp(34px, 4.25vw, 66px)`, line height .92, tracking .01em, ink.
  - Play badge, 44px below: 84×84; a ring of 48 radial ticks (lines from radius 33 to 41 around centre 42,42, stroke 1.2, colour ink at 72%) rotating 360° every 16s linear, infinite; a 14px filled play triangle in the centre, ink.
  - Caption "5 minute film": Inter 400, 14px, tracking .14em, uppercase, rust, 14px below the badge.
- **Middle column:**
  - Paragraph, Inter 400, 13.4px, line height 1.72, ink at 72%, max 340px, `text-wrap: pretty` (no single-character last line in Chinese): "Most travellers first meet the Masai giraffe at a waterhole, front legs splayed wide so its head can reach the surface. It is the tallest of the four giraffe species and the one most at home in the acacia country of Kenya and Tanzania. Browsing the crowns of thorn trees, it prunes the woodland, carries seeds across the plains and keeps sightlines open for the herds grazing below. Its numbers have halved in thirty years, so every sighting our guides log is shared with field researchers."
  - Facts `<dl>`, 30px below, max 370px, top border and one bottom border per row in `rgba(67,40,42,.16)`; each row `flex justify-between gap-4 py-3`; label (`<dt>`) Inter 600, 10.5px, tracking .16em, uppercase, ink; value (`<dd>`) Inter 600, 10.5px, tracking .12em, uppercase, rust, right-aligned. Rows: Habitat: / Acacia woodland and open plains; Scientific name: / Giraffa tippelskirchi; Adult height: / 4.5 – 5.8 m; IUCN status: / Endangered.
- **Right column:** portrait frame `aspect-[2/3] overflow-hidden rounded-[2px]` with `https://images.unsplash.com/photo-1530824395616-b1ec7fac4aff?w=900&h=1350&fit=crop&crop=focalpoint&fp-x=.56&fp-y=.5&q=80&auto=format` (must be exactly this URL; a giraffe's head in profile on a pale sky), image `w-full h-[114%] -mt-[7%] object-cover`, `filter: sepia(.15)` plus `mix-blend-mode: multiply` over a paper `#ECE3D1` frame (`isolation: isolate`), so the pale sky takes the paper colour instead of reading as a white box, `loading="lazy"`.
- **Colophon row** (inside the same section, the page's last element): `role="contentinfo"`, `max-w-[1180px] mx-auto w-full flex items-center justify-between gap-6 border-t border-[rgba(67,40,42,.16)] pt-[26px] pb-[30px]`, Inter 600 10.5px tracking .2em uppercase, ink. Left "Marula" in Bodoni Moda 500 19px normal case; centre a `<nav aria-label="Footer">` with "Journeys", "Field notes", "Conservation", "Contact" 28px apart (hover: a 1px underline grows from 0 to 100% width, 300ms Out); right "© 2026 Marula Field Journeys" in Inter 400, ink at 72%.
- **Motion (when 30% of the column is visible, once):**
  - Title letters rise like the statement's, 30ms apart.
  - Badge, caption and paragraph rise from y 22px and opacity 0, 800ms Out.
  - Table rows fade in one by one: delays 500 / 620 / 740 / 860ms, 700ms Out.
  - The portrait wipes up: `clip-path: inset(100% 0 0 0)` → `inset(0 0 0 0)`, 1200ms InOut, while the image settles from scale 1.25 to 1, 1200ms Out.

## Interaction
- **Scroll progress** `p = clamp(scrollY / (0.6 × innerHeight), 0, 1)`, read in a `requestAnimationFrame` after each passive `scroll` event.
- **Hero drift:** `--drift = scrollY × 0.32` px on the stage (it moves down at a third of the scroll speed).
- **Melt:** melt layer height `34% + p × 66%`, opacity `p`.
- **Blur:** photo and cut-out both get `filter: blur(p × 6px)`; the title is not blurred.
- **Portrait parallax:** `t = (rect.top + rect.height/2 − vh/2) / (vh/2 + rect.height/2)`, clamped to −1…1; the image translates `t × 7%` vertically (±7%).
- **Cut-out (runtime keying):** when the hero photo has loaded, draw it into an offscreen canvas at natural size W×H and read pixels for rows 0…0.36H. For each row, the sky reference colour is the mean RGB of columns 2%…8% of W; `dist` = RGB distance from that reference. Flood-fill "sky" from the top row and the left and right edges through pixels with `dist < 56`. Write a W×H canvas where, inside columns 0.45W…0.86W and rows 0…0.36H, non-sky pixels are opaque and sky pixels get alpha `clamp((dist − 26) / 30, 0, 1)`; everything else stays transparent. Show the canvas (opacity 0 → 1, 300ms) only after it is drawn; if `getImageData` throws, leave the title over the photo.

## Load
- 0ms: the photo + cut-out wrapper settles from scale 1.06 to 1 over 2200ms Out.
- 150ms: nav and eyebrow fade down from y −12px, 800ms Out.
- 350ms + i × 95ms: each letter of GIRAFFE rises from `translateY(.18em)`, `blur(10px)` and opacity 0 to rest, 1000ms Out, left to right.
- 1050ms: the map pill rises from y 16px and opacity 0, 800ms Out.

## Responsive
- At ≤ 760px (390×844 reference): the stage is height-driven (1124px wide at 844px tall) and shifted to `translate3d(-64%, drift, 0)` so the giraffe stands in frame; the title block moves to `top: 17%; left: 28%; right: 0` so it centres on the giraffe-shifted frame (Chinese: `left: 14%`), eyebrow 10px and left-aligned to the title's left edge so it clears the neck, title `15.6vw` with 10px top margin. At this width the title sits in front of the cut-out (`z-index: 4`) so all seven letters stay readable; the behind-the-neck layering is a desktop effect.
- Statement: padding 112px 24px 56px; headline `8.6vw`.
- Field notes: section padding 56px 20px 0, one column, gap 40px, top padding 40px, 64px above the colophon; title `12vw`; paragraph and table full width; the portrait full width at 2:3. The colophon stacks: brand, links in a 2×2 grid (`grid-template-columns: repeat(2, auto)`, gaps 12px / 32px), copyright, 16px apart.
- No sideways scroll at any width (`overflow-x: clip` on html and body).

## Language (EN / 中文)
- The switch lives in the nav (see Navigation). English is the default. The choice is stored in `localStorage.lang` (reads and writes in try/catch) and mirrored on `<html lang>` (`en` / `zh-CN`).
- `const ZH: Record<string, string>` holds the dictionary below; `LangContext` stores `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`. Every visible string, alt text and aria-label goes through `t()`.
- Split headings use one key each: "|" separates lines and "{0}" / "{1}" mark where the round photos sit. In Chinese, letter spacing is 0 and serif line height 1.3. Switching language after load swaps the letters in place without replaying the hero load animation.
- The brand name "Marula" stays in English. The dictionary must be exactly this:
```json
{
  "Marula Field Journeys · Giraffe": "Marula 野径旅行 · 长颈鹿",
  "Giraffa tippelskirchi": "马赛长颈鹿",
  "Menu": "菜单",
  "Field Journeys": "野径旅行",
  "Search": "搜索",
  "View sightings": "查看目击地图",
  "Giraffes of East Africa": "东非的长颈鹿",
  "Giraffe": "长颈鹿",
  "5 minute film": "五分钟短片",
  "Most travellers first meet the Masai giraffe at a waterhole, front legs splayed wide so its head can reach the surface. It is the tallest of the four giraffe species and the one most at home in the acacia country of Kenya and Tanzania. Browsing the crowns of thorn trees, it prunes the woodland, carries seeds across the plains and keeps sightlines open for the herds grazing below. Its numbers have halved in thirty years, so every sighting our guides log is shared with field researchers.": "多数旅人第一次见到马赛长颈鹿，是在水塘边：它把前腿大大张开，才能把头低到水面。它是四种长颈鹿里最高的一种，也最适应肯尼亚和坦桑尼亚的金合欢林地。它啃食刺槐树冠，等于替林地修枝，又把种子带过整片草原，还让下面吃草的兽群视野开阔。三十年来它的数量减少了一半，所以向导记下的每一次目击，都会同步给野外研究人员。",
  "Habitat:": "栖息地：",
  "Acacia woodland and open plains": "金合欢林地与开阔草原",
  "Scientific name:": "学名：",
  "Adult height:": "成年身高：",
  "4.5 – 5.8 m": "4.5–5.8 米",
  "IUCN status:": "保护等级：",
  "Endangered": "濒危",
  "A Masai giraffe standing in tall savanna grass below a green escarpment": "一只马赛长颈鹿站在高高的草丛里，身后是绿色的山崖",
  "Language": "语言",
  "The tallest watcher on the savanna": "站得最高、看得最远的草原守望者",
  "A giraffe behind an acacia tree in amber evening light": "傍晚琥珀色的光里，一只长颈鹿站在金合欢树后",
  "Three giraffes looking over the green bush": "三只长颈鹿从绿色灌木丛上探出头来",
  "Field notes on the giraffe": "关于长颈鹿的野外笔记",
  "A giraffe's head in profile against a pale sky": "淡色天空下长颈鹿头部的侧影",
  "GIRAFFE": "长颈鹿",
  "THE {0} TALLEST|WATCHER {1} ON|THE SAVANNA": "站得最高 {0}|看得最远 {1} 的|草原守望者",
  "FIELD|NOTES|ON THE|GIRAFFE": "长颈鹿|野外笔记",
  "Footer": "页脚",
  "Journeys": "行程",
  "Field notes": "野外笔记",
  "Conservation": "保护计划",
  "Contact": "联系我们",
  "© 2026 Marula Field Journeys": "© 2026 Marula 野径旅行"
}
```

## Reduced motion / fallback
- With `prefers-reduced-motion: reduce`: no load animations, no reveals, no scroll effects (no drift, melt, blur or parallax), the badge does not spin; every letter, row, pill, emblem and the portrait are shown in their final state.
- If an image fails, the paper colour #ECE3D1 shows through; no placeholder text. The 16s badge spin also stops.

## Design constraints
- Use only these colours: paper #ECE3D1, paper-2 #E6DCC8, ink #43282A, ink at 72%, hairlines ink at 16%, rust #8F5230, emblem #A86438, cream #F4EDE0. No other accent.
- No drop shadows except the 1px hairline shadow on the map pill.
- No cards, borders or backgrounds around the text blocks; structure comes from hairlines only.
- Only two Latin families: Bodoni Moda 500 for display and Inter 400/600 for labels and body. No italics.
- All display text is uppercase; all labels are 10.5px or 14px uppercase tracked caps.
- No separate footer section: the page closes with the colophon row inside the field-notes section. No extra sections, buttons or icons beyond those listed.

## Acceptance check (1440×900 and 390×844)
- On load the giraffe stands in the grass and GIRAFFE rises letter by letter with the giraffe's neck crossing in front of the last letters.
- First scroll: the photo blurs and melts into the cream paper, then the statement climbs in letter by letter and the two round photos pop into the gaps.
- Second scroll: the field-notes title climbs in, the table rows fade up one by one, the portrait wipes up and the badge ticks keep turning.
- At 390×844 the whole giraffe head is in frame, the pill text stays on one line and the page has no sideways scroll.
- Switching to 中文 changes every string, including the split headings.
- Content: no real brands, logos or domains.
