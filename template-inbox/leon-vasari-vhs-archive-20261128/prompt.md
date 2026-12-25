# Leon Vasari — Curved VHS Archive: recreation prompt

Build a single-screen **film archive hero** for a fictional director, Leon Vasari, as one self-contained HTML file (inline CSS and vanilla JavaScript, no framework, no libraries, no build step), with an **EN / 中文** switch.

The page is warm off-white paper.
- **The shelf:** across the middle, about 11 worn VHS tapes per side stand on a **curved arc that recedes into depth**. Spines get smaller, darker and more tightly packed toward both edges. They turn slightly and sink lower as they go back, like a shelf bent into a shallow bowl.
- **The active tape:** the tape at the centre is **turned 90° in 3D** so its illustrated front cover faces you, pushed slightly forward, over a soft floor shadow.
- **Background:** two columns of giant halftone kanji sit behind the shelf, **映画** on the left and **の記憶** on the right.
- **Caption:** under the cover, the film's title is set big in cobalt, with its romanised and kanji titles, a short rule and "YEAR — GENRE". Arrows sit on either side.
- **Timeline:** a ruler from 1955 to 1990 runs along the bottom. A cobalt dot glides to the active film's year.
- **Detail sheet:** clicking the cover grows a sheet of paper out of it into a full-screen detail page, and the poster bleeds in like ink.

Everything runs on one `requestAnimationFrame` loop plus the Web Animations API. **There are no opacity fades:** every reveal is a mask slide, a clip or a scale.

## 1. Document

- `lang="en"`, title `Leon Vasari — Film Archive`, viewport `width=device-width, initial-scale=1, viewport-fit=cover`.
- Border-box sizing, margins zeroed. html and body are 100% tall.
- `body` is paper (`--paper`) with ink text, `overflow: hidden`, `user-select: none` and antialiasing.
- Buttons have no chrome and inherit font and colour. Links have no underline.
- A probe `<div id="probe">` with `position: fixed; height: var(--H); width: 0; visibility: hidden` is used to measure the tape height in pixels.

## 2. Fonts

Preconnect to fonts.googleapis.com and fonts.gstatic.com (crossorigin), then load two stylesheets, exactly:

1. `https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600&family=Newsreader:ital,opsz,wght@0,6..72,400;1,6..72,400&family=Noto+Sans+JP:wght@500&family=Noto+Sans+SC:wght@500;600&family=Noto+Serif+SC:wght@500&display=swap`
2. `https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@800&text=%E6%98%A0%E7%94%BB%E3%81%AE%E8%A8%98%E6%86%B6&display=block`. This is a subset of Noto Sans JP 800 containing only 映画の記憶, used only for the giant kanji. `display=block` keeps the fallback from flashing.

| Family | Weight | Use |
|---|---|---|
| Inter Tight | 500, 600 | Every label, the caption title, the detail title, years |
| Newsreader | 400 roman and italic | Detail synopsis and italic credit |
| Noto Sans JP | 500 / 800 | All small Japanese text (`[lang="ja"]`); 800 for the giant kanji |
| Noto Sans SC | 500, 600 | Chinese UI text when the page is in 中文 |
| Noto Serif SC | 500 | Chinese synopsis |

- `--sans: "Inter Tight","Noto Sans JP",system-ui,sans-serif`. `--serif: "Newsreader",Georgia,serif`.
- Under `html[lang="zh-CN"]`: `--sans: "Inter Tight","Noto Sans SC","Noto Sans JP",system-ui,sans-serif` and `--serif: "Newsreader","Noto Serif SC",Georgia,serif`.
- Every Japanese fragment is wrapped in `<span lang="ja">`, styled `font-family: "Inter Tight","Noto Sans JP",system-ui,sans-serif`, so it keeps Japanese glyph shapes in both languages.

## 3. Media: every asset URL

All 24 images come from **four sprite sheets** with transparent backgrounds, served as WebP through the Higgsfield image proxy (it sends `Access-Control-Allow-Origin: *`). The art is fictional, unbranded VHS art. Each spine and cover is a rectangle cropped out of a sheet with CSS backgrounds; there are no separate image files. Each URL must be exactly as written.

| Sheet id | Size (px) | Contents | URL |
|---|---|---|---|
| covers | 1744 × 2336 | all 12 covers in a 4 × 3 grid | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261029_010644_837e04ca-2418-45c1-b8e0-0233265c4cd5.png&w=1744&q=85 |
| spines | 2688 × 1152 | 12 spines in one row (9 used) | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261029_010738_a3e47ead-18f2-4974-9468-06d16a25edc5.png&w=2688&q=85 |
| fix | 1520 × 2688 | re-drawn spine RIVER OF SALT | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261029_010831_3ebb874b-93dc-433e-87ed-6299aba720f0.png&w=1520&q=85 |
| fix2 | 1520 × 2688 | re-drawn spines THE OBSERVER and LIGHT IN THE STORM | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261029_092020_f96bc094-db7b-46de-9298-074a24e0a3b8.png&w=1520&q=85 |

**What the art looks like:**
- **Spines** (about 1:6): worn cardboard, a small illustration at the top, the title running vertically in a condensed serif, then "VASARI" and a boxed "VHS".
- **Covers** (about 1:1.95): "A LEON VASARI FILM" at the top, a big condensed serif title, a duotone screen-print illustration in ink, cobalt, vermilion and cream, and a "VHS" badge.

Crop boxes are in sheet pixels, `x, y, w, h`:

| Film id | Spine sheet | Spine box | Cover sheet | Cover box |
|---|---|---|---|---|
| valley | spines | 266, 31, 189, 1089 | covers | 497, 72, 344, 659 |
| bluehour | spines | 492, 31, 189, 1089 | covers | 914, 72, 342, 659 |
| river | fix | 197, 54, 324, 2566 | covers | 1332, 72, 344, 659 |
| summer | spines | 937, 31, 188, 1089 | covers | 74, 813, 344, 676 |
| green | spines | 1157, 31, 185, 1090 | covers | 497, 815, 344, 674 |
| noon | spines | 44, 32, 184, 1088 | covers | 74, 72, 347, 659 |
| observer | fix2 | 371, 15, 349, 2655 | covers | 915, 815, 342, 675 |
| birds | spines | 1573, 31, 183, 1089 | covers | 1331, 815, 345, 675 |
| storm | fix2 | 808, 15, 347, 2656 | covers | 74, 1571, 345, 681 |
| tide | spines | 2012, 31, 188, 1089 | covers | 496, 1577, 343, 678 |
| war | spines | 2236, 31, 189, 1089 | covers | 913, 1579, 343, 676 |
| door | spines | 2462, 31, 188, 1089 | covers | 1331, 1579, 344, 677 |

**Cropping:**
- Store the sheets as `SHEET[id] = [url, W, H]` and each film's boxes as `spine` and `cover` arrays `[sheet, x, y, w, h]`.
- A face's background is `background-image: url(sheet); background-size: (W/w·100)% (H/h·100)%; background-position: (x/(W−w)·100)% (y/(H−h)·100)%; background-repeat: no-repeat`.
- **Detail poster:** an SVG `<image>` of the sheet with `x = −x·474/w`, `y = −y·900/h`, `width = W·474/w`, `height = H·900/h` and `preserveAspectRatio="none"`, clipped to a 474 × 900 rect.
- Preload the four sheets as `Image()` objects on start.

## 4. Tokens

```css
:root {
  --paper:#ECE8E0; --sheet:#F3F0EA; --ink:#141414; --muted:#6D6A63; --cobalt:#1F3FB0; --rule:rgba(20,20,20,.9);
  --ease:cubic-bezier(.2,.8,.2,1);
  --H:min(47vh,33vw);  /* tape height */
  --cy:41%;            /* shelf centre line */
  --ws:70px; --d:220px; /* overwritten by JS with the measured spine width and cover width */
}
```

- On `(pointer: fine)`, once the first mouse move arrives, add class `cursor` to `<html>`: that hides the native cursor (`cursor: none !important` on everything) and shows the custom cursor (section 12).
- **Paper grain:** a fixed full-screen layer (z 40, no pointer events, `mix-blend-mode: multiply`, opacity .6). It is a 220px SVG data-URI tile: `feTurbulence` fractalNoise (baseFrequency .85, 3 octaves, stitchTiles) through `feColorMatrix` `0 0 0 0 .45 / 0 0 0 0 .42 / 0 0 0 0 .38 / 0 0 0 .22 0`, filling a full rect.
- **`.lbl`:** Inter Tight 600, 10.5px, line-height 1, letter-spacing .14em, uppercase.
- **`.box`:** inline-flex, centred, 21px tall, padding 0 8px, 1px `--rule` border.

## 5. Top bar

Fixed, 76px tall, 36px side padding, space-between, z 30, all cobalt.
- **Left:** a link `.lbl` "LEON VASARI", a 40 × 1px line, then "FILM ARCHIVE", with 16px gaps.
- **Right** (34px gaps): the language switch (section 14), "FILMS", "ABOUT", "JOURNAL" as `.lbl` links in one `.links` group (34px gaps). There is no burger at this size; phones get one (section 17).

## 6. Halftone kanji

- Two fixed `<div lang="ja" aria-hidden="true">` at z 1, no pointer events, `writing-mode: vertical-rl`, font Noto Sans JP 800 at `min(19vh,12.5vw)`, line-height 1.02, letter-spacing .02em.
- The fill is a dot screen: `color: transparent; background-color: rgba(110,122,160,.26); background-image: radial-gradient(circle at 50% 50%, rgba(64,82,138,.55) 0 36%, transparent 40%); background-size: 3px 3px; background-clip: text` (with the `-webkit-` prefix).
- **映画** sits at left 2.4vw, top 13vh. **の記憶** sits at right 2.4vw, top 9vh.

## 7. Floor shadow

Fixed, z 2, centred (`translate(-50%,-50%)`) at `left: 50%; top: calc(var(--cy) + var(--H)*.47)`, width `min(96vw, H×3.6)`, height `H×.26`, fill `radial-gradient(50% 50% at 50% 40%, rgba(40,32,20,.30), rgba(40,32,20,.10) 55%, transparent 72%)`.

## 8. Shelf

- `<section class="shelf">` spans the full width, fixed, top `calc(var(--cy) − var(--H)/2 − 50px)`, height `calc(var(--H) + 100px)`, `perspective: 1400px` at `50% 50%`, z 10, `touch-action: pan-y`.
- Inside it, a zero-size `.stage` at left 50%, top 50% with `transform-style: preserve-3d`.
- **36 tapes** (the 12 films rendered three times, virtual index `v = copy×12 + i`). Each is a zero-size `preserve-3d` box with two faces. Faces are `var(--H)` tall, top `−H/2`, `backface-visibility: hidden`, radius 2px.
  - **Spine face `.sp`:** width `var(--ws)`, left `−ws/2`, `transform: translateZ(calc(var(--d)/2))`.
  - **Cover face `.cv`:** width `var(--d)`, left `−d/2`, `transform: rotateY(90deg) translateZ(calc(var(--ws)/2))`, shadow `0 34px 60px -30px rgba(20,16,10,.6)`.
  - **Shading:** each face has a black `::after` (inset 0, inherited radius) whose opacity is `var(--shade)`.

## 9. Play ring

A fixed 42px circle button centred on its point (negative 21px margins), with a 1px cobalt border, `rgba(236,232,224,.8)` fill and a 12px cobalt play triangle. It sits on the cover's lower-left corner: `left = W/2 − d/2 − 6`, `top = shelfCentreY + .36·H`. It scales with section 11; at scale 0 it is `visibility: hidden`. Clicking it opens the detail.

## 10. Caption, arrows, timeline, footer

**Caption:** a fixed, centred grid (`left: 50%; translateX(−50%)`) at `top: calc(var(--cy) + var(--H)/2 + 4.2vh)`, 10px gap, z 20, no pointer events. Each text line is an overflow-hidden mask, `min(80vw,640px)` wide, `display: grid`, whose spans all sit in `grid-area: 1/1` and do not wrap.
1. **Title:** Inter Tight 600, `clamp(28px,3.4vw,46px)`, line-height 1.12, letter-spacing −.015em, cobalt (e.g. **Noon in Ashes**).
2. **Subtitle:** a cobalt `.lbl` at 9.5px, letter-spacing .24em: `ROMAJI / <span lang="ja">kanji</span>` (e.g. `HAI NO SHOGO / 灰の正午`).
3. **Rule:** 18 × 1px, cobalt.
4. **Year line:** Inter Tight 500, 10.5px, letter-spacing .08em, uppercase, ink: `YEAR — GENRE` (e.g. `1971 — WESTERN`).

**Arrows:** two 44px cobalt buttons centred on the title's line, at `left: 50% ± min(19vw,250px)` with `translateX(−50%)`. They hold 24 × 12 arrow SVGs with a 1.2px stroke: `M6 1L1 6l5 5M1 6h23` (previous) and `M18 1l5 5-5 5M23 6H0` (next).

**Timeline:** fixed, left and right 36px, bottom 64px, 40px tall, cobalt, z 20.
- A 1px line at top 12px (opacity .75).
- A tick for every year 1955–1990, hanging down from the line. Majors every 5 years are 13px tall at .75 opacity; minors are 7px at .4.
- Year labels in Inter Tight 500 9.5px at top 29px, centred under the majors (1955 left-aligned, 1990 right-aligned).
- A 9px cobalt dot centred on the line.
- A transparent click area covers it.

**Footer:** fixed, left/right 36px, bottom 24px, space-between, cobalt `.lbl`s: "© LEON VASARI. ALL RIGHTS RESERVED." on the left and "FB / TW" (two links) on the right.

## 11. Arc geometry and motion (the core of this design)

### Measured values
Measure H with the probe. Then `ws = H·142/840`, `d = H·474/900`, `gap = H·.035`, `U = H·1.3` (or `H·1.05` below 768px wide), `P = 1400`. Write `ws` and `d` into `--ws` and `--d`. Re-measure on resize and after `document.fonts.ready`.

### Functions
- **Relative index:** `rel(v,s) = ((v−s) mod 36)`, mapped into [−18, 18).
- **Arc length from the centre:** `F(r) = r·(ws+gap) + (d − ws + 1.4·gap)·B(r)`, where `B(r) = (r + sin(πr)/π)/2` for |r| < 1, else `sign(r)·.5`. The open cover pushes its neighbours apart smoothly.
- **Screen scale at arc length u:** `scl(u) = 1/(1 + (|u|/U)^1.6)`.
- **Screen x:** the integral of `scl`. Precompute `XS[0] = 0`, then step u from 0 to 3U+4 in 2px steps, pushing the running sum of `2/(1+(u/U)^1.6)`. `xsc(u) = sign(u)·XS(|u|/2)`, linearly interpolated between entries. Far spines pack tighter in screen space.
- `smoothstep(x) = x²(3−2x)`.

### Per tape, every frame
- `o = smoothstep(max(0, 1−|r|))`: 0 for a spine, 1 for the open cover. `u = F(r)`. If `|u| > U·1.95`, set the tape to `display: none`.
- `sc = scl(u)`, `k = 1/sc`. The tape sits at the depth that gives this on-screen scale:
  - `z = P·(1−k) + o·H·.1`
  - `x = xsc(u)·k`
  - `y = (H·.5·(1−sc)·.42 + o·H·.012 − lift·H·.05)·k`, so far tapes sink a little, forming the bowl.
- `rotateY = sign(u)·min(1,|u|/U)·26°·(1−o) − 90°·o + tiltY·o`, `rotateX = tiltX·o`.
- Transform: `translate3d(x,y,z) rotateX() rotateY()`. z-index `round(3000+z)`.
- **Shading:** the spine's `--shade` is `min(.6, o·.55 + (1−sc)·.32)`, so far spines darken. The cover's `--shade` is `(1−o)·.82`.
- **Hover lift:** a hovered tape that is not the active one (`|r| > .5`) eases its lift toward 1 at `1−e^(−12dt)`, and back to 0 otherwise.

### Motion
- **Spring:** `s += (T−s)·(1−e^(−k·dt))`, with k = 5.2, or 18 while dragging. `dt` is capped at 50ms. Start at `s = T = 5 + 12`. When `s` drifts more than 4 loops (48) from the start, shift `s`, `T` and the drag origin by whole multiples of 48.
- **Active film:** `round(s) mod 12`. When it changes, swap the caption (section 13) with `dir = sign(T−s)` (1 if zero). The first render has no animation.
- **Timeline dot:** interpolate the year between the films at `floor(s)` and `floor(s)+1`. On the 1989 → 1958 wrap, jump at the halfway point. The dot eases at `1−e^(−14dt)` and jumps directly when more than 6 years away. Left is `(year−1955)/35·100%`.
- **Cover tilt:**
  - The pointer is "on the cover" when it is within `.55·d` of the screen's horizontal centre and `.55·H` of the shelf centre, the shelf has settled (`|T−s| < .3`) and the detail is closed.
  - On the cover: `tiltY → (mx−W/2)/(.55d)·8°` and `tiltX → −(my−cy)/(H/2)·5°`.
  - Elsewhere: `tiltY → (mx−W/2)/W·4°` and `tiltX → 0`.
  - Both ease at `1−e^(−7dt)`.
- **Play ring scale:** `smoothstep(max(0, 1−|T−s|·3))`, or 0 while the detail is open.

### Inputs
- **Click a tape:** if `|rel(v,T)| < .5`, open the detail; otherwise glide to `round(T + rel(v,T))`. Clicks are ignored right after a drag.
- **Arrows and keys:** the arrow buttons and ←/→ step `T = round(T) ± 1`. Enter opens (unless focus is on a button or link). Escape closes. Arrows, keys, wheel and timeline do nothing while the detail is open.
- **Drag:** pointerdown on the shelf records x and T. Once the pointer has moved more than 5px, `T = T0 − dx/(ws+gap)`. Release snaps T to the nearest integer.
- **Wheel:** `T += delta/(ws+gap)·.5`, using whichever of deltaX and deltaY is larger, then snap after 160ms idle (passive listener).
- **Timeline click:** convert x to a year, pick the film with the nearest year and go there the shortest way round the loop.

## 12. Cursor (fine pointers only)

58px, fixed, z 100, no pointer events, centred on the pointer with negative margins, following with `1 − e^(−16dt)` smoothing.
- **Parts:** a 1.5px ink ring, a 6px ink dot, and a white label "OPEN" over `<span lang="ja">開く</span>` (Inter Tight 600 10px, letter-spacing .12em) at `scale(0)`.
- **States:**
  - `.open` (on the settled cover, section 11): the ring scales to 1.75 and fills cobalt (border too), the dot scales to 0 and the label scales to 1.
  - `.spine` (over any other tape): ring .72.
  - `.btn` (over buttons, links or the timeline): ring .55, dot 0.
- **Transitions:** ring transform .5s `--ease`, colours .4s, dot .4s, label .45s.

## 13. Caption swap (mask slide)

- Append a new span over the old ones inside each mask.
- The new span slides from `translateY(dir·105%)` to none.
- Each old span: read its current computed transform, cancel its animations, then slide from that transform to `translateY(−dir·105%)` and remove it on finish.
- Timing: 650ms, `cubic-bezier(.2,.8,.2,1)`, fill both.

## 14. Language (EN / 中文)

- **Switch:** a `role="group"` (aria-label "Language") of two buttons, `EN` and `中文`, with `data-lang="en|zh"` and `aria-pressed`. It is a 21px-tall box with a 1px cobalt border. Each button has 0 7px padding, Inter Tight 600 10px, letter-spacing .1em, in cobalt. The pressed button is filled cobalt with paper text. It sits first in the top bar's right group and stays visible on phones.
- Default `en`. Read and write the choice in `localStorage.lang` inside try/catch. On change, set `<html lang>` to `en` or `zh-CN`, update `document.title` and re-render the caption and detail without sliding.
- **Translation:** `t(s) = lang === "zh" ? ZH[s] ?? s : s`. Static text carries `data-t` (the English text is remembered in `data-en` on first run); aria-labels carry `data-ta` with the English label. The romaji, the Japanese kanji, "LEON VASARI", "FB / TW", years and the Japanese halves of the buttons stay the same in both languages.
- Film titles, genres and synopses come from each film's own fields. In Chinese, the credit line is upright, not italic.

The static dictionary must be exactly this:

```json
{
  "Film archive": "电影档案", "Films": "作品", "About": "关于", "Journal": "手记", "Language": "语言", "Menu": "菜单",
  "Film shelf": "影片架", "Open film details": "查看影片详情", "Previous film": "上一部", "Next film": "下一部", "Timeline": "年表",
  "© Leon Vasari. All rights reserved.": "© Leon Vasari 版权所有", "Close": "关闭", "Open": "打开",
  "Written and directed by Leon Vasari.": "编剧、导演：Leon Vasari。", "Watch the film": "观看影片",
  "Drama": "剧情片", "Romance": "爱情片", "Mystery": "悬疑片", "Western": "西部片", "Thriller": "惊悚片", "Comedy": "喜剧片",
  "min": "分钟", "Leon Vasari — Film Archive": "Leon Vasari — 电影档案"
}
```

(Labels are written in sentence case in the markup and uppercased by `.lbl`.)

## 15. Film data (shelf order; the page opens on index 5)

| # | id | Title | Chinese title | Romaji | Kanji | Year | Genre | Min |
|---|---|---|---|---|---|---|---|---|
| 0 | valley | The Silent Valley | 寂静山谷 | SHIZUKANA TANI | 静かな谷 | 1958 | Drama | 104 |
| 1 | bluehour | The Blue Hour | 蓝色时分 | AO NO TOKI | 青の刻 | 1962 | Romance | 97 |
| 2 | river | River of Salt | 盐之河 | SHIO NO KAWA | 塩の川 | 1964 | Drama | 121 |
| 3 | summer | The Last Summer | 最后的夏天 | SAIGO NO NATSU | 最後の夏 | 1966 | Drama | 109 |
| 4 | green | The Green Road | 绿色之路 | MIDORI NO MICHI | 緑の道 | 1969 | Mystery | 101 |
| 5 | noon | Noon in Ashes | 灰烬正午 | HAI NO SHOGO | 灰の正午 | 1971 | Western | 112 |
| 6 | observer | The Observer | 观察者 | KANSATSUSHA | 観察者 | 1973 | Thriller | 96 |
| 7 | birds | The Fallen Birds | 坠落的鸟 | OCHITA TORI | 落ちた鳥 | 1975 | Drama | 118 |
| 8 | storm | Light in the Storm | 风暴中的灯 | ARASHI NO HI | 嵐の灯 | 1978 | Drama | 127 |
| 9 | tide | The Long Tide | 漫长潮汐 | NAGAI SHIO | 長い潮 | 1981 | Drama | 99 |
| 10 | war | A Quiet War | 无声的战争 | SHIZUKANA SENSO | 静かな戦争 | 1985 | Comedy | 103 |
| 11 | door | Red Door | 红门 | AKAI TOBIRA | 赤い扉 | 1989 | Thriller | 114 |

Synopses, exactly (English, then Chinese):

0. A schoolteacher returns to the mountain village that exiled her father, and finds the valley has kept every one of its secrets. / 一位乡村教师回到当年放逐她父亲的山村，发现这座山谷把每一个秘密都留到了今天。
1. Over one long evening in a harbour town, a widow and a stranger trade small lies until the light runs out. / 港口小镇一个漫长的傍晚，一位寡妇和一个陌生人互相说着小谎，直到天光散尽。
2. Two brothers drag a salt barge downriver to a city that no longer wants anything they carry. / 兄弟俩拖着一条运盐驳船顺流而下，驶向一座早已不需要他们任何货物的城市。
3. The summer before the dam floods their village, three friends set fire to everything they cannot take with them. / 水坝淹没村子前的最后一个夏天，三个朋友把带不走的东西统统点了火。
4. A surveyor mapping a forest road keeps finding the same footprints, always one day ahead of him. / 测量员在林间勘测道路，总能看到同一串脚印，永远比他早到一天。
5. A rider crosses a white desert to settle an old debt, and learns too late who sent him. / 一名骑手穿越白色沙漠去了结一笔旧债，等他明白是谁派他来时，已经太迟。
6. A night watchman begins to suspect that the building he guards has started watching him back. / 一名夜班保安开始怀疑，他看守的这栋楼也在反过来看着他。
7. When the birds stop singing over a frontier town, the mayor’s daughter is the only one who goes looking for the reason. / 边境小镇上空的鸟忽然不再鸣叫，只有镇长的女儿出门去找原因。
8. A lighthouse keeper and his son wait out a three-day storm with a shipwrecked sailor who will not give his name. / 灯塔看守人和儿子熬过一场三天的风暴，身边是一个不肯说出名字的落难水手。
9. A fisherman’s wife counts the tides on the harbour wall while her husband’s boat fails to come home. / 渔夫的妻子在港口堤墙上数着潮汐，丈夫的船却一直没有回来。
10. Two neighbours fight a silent war over a garden wall for thirty years, and neither will say how it began. / 两个邻居为一堵花园墙暗暗较劲了三十年，谁也不肯说当初是怎么开始的。
11. A projectionist follows a reel of unknown film through the corridors of a cinema on its final night. / 影院营业的最后一晚，一名放映员追着一卷来历不明的胶片，穿过一道道走廊。

## 16. Detail sheet

**Structure:** a fixed full-screen `.detail` (`role="dialog"`, `aria-modal="true"`) in `--sheet`, z 60, `display: none` until opened (then grid).
- **Grid:** two columns with a 4vw gap, rows `minmax(0,1fr)`, padding `110px 6vw 56px 7vw`.
- **Close button:** a boxed ink `.lbl` "CLOSE / <span lang="ja">閉じる</span>" at left 36px, top 28px.
- **Brand:** a cobalt copy of the top-bar brand ("LEON VASARI —— FILM ARCHIVE") at right 36px, top 33px.

**Left column:** centred vertically, max 520px, 18px gap. Every line sits in its own overflow-hidden mask:
1. The cobalt subtitle `.lbl` at 9.5px, letter-spacing .24em.
2. The title (h2) in Inter Tight 600, `clamp(44px,5.2vw,80px)`, line-height 1.04, letter-spacing −.03em, cobalt.
3. The muted `.lbl` meta line `YEAR / GENRE / N MIN`.
4. The synopsis in Newsreader 17px/1.5, max 42ch.
5. The italic muted credit (Newsreader 15px) "Written and directed by Leon Vasari. <span lang="ja">監督作品</span>".
6. A 44px cobalt-bordered link button with a small play triangle: "WATCH THE FILM / <span lang="ja">映画を見る</span>".

**Right column:** the poster SVG (viewBox 474 × 900, `height: min(100%,78vh)`, aspect-ratio 474/900), centred.
- **Image:** the cover crop (section 3), clipped to the 474 × 900 rect and masked by a user-space mask (0, 0, 474, 900) holding a group of seven white circles.
- **Ink filter on that group** (user-space region −200, −200, 874 × 1300): `feTurbulence` fractalNoise, baseFrequency .011, 3 octaves, seed 7, into `feDisplacementMap` with scale 120 on the R/G channels.
- **Circles** (cx, cy, delay ms): (150,330,0) (340,600,120) (250,120,220) (90,760,300) (400,250,360) (260,860,420) (230,470,180).

**Open:**
1. Snap T, fill in the texts, aim the poster image, and reset the radii to 0.
2. Read the active cover face's projected `getBoundingClientRect()`.
3. Show the sheet and animate its `clip-path` from `inset(top right bottom left round 3px)` (the cover rect) to `inset(0 round 0)` over **1050ms** with `cubic-bezier(.76,0,.18,1)`. A blank rectangle of paper grows straight out of the cover to fill the screen.
4. The text lines rise from `translateY(110%)` over 900ms, with delays of `620 + i·75` ms, `cubic-bezier(.2,.8,.2,1)`.
5. From 520ms, each circle grows from 0 to r = 720 over 1250ms after its delay (ease-out cubic), driven by the rAF loop. The poster bleeds in as ragged ink blots.
6. Move focus to the close button.

**Close:** animate from the current computed clip-path back to the current cover rect over 850ms (same easing). On finish, hide the sheet and cancel all its animations.

## 17. Phones (≤ 767px)

- `--H: min(68vw,40svh)` and `--cy: 43%`.
- **Top bar:** 60px, 16px padding. The nav text links are hidden until the menu is open; the language switch stays, followed by a burger button (18px gap): two 1.5px lines, 26 × 12px (one at the top, one at the bottom), aria-label "Menu", with an `::after` at `inset: -16px -9px` to enlarge the tap area. The brand line is 22px with 10px gaps.
- **Menu:** the burger toggles class `open` on `.nav` and its own `aria-expanded` (`aria-controls="links"`).
  - Open, the same three links become a full-width paper panel under the top bar (top 60px, 16px side padding, 1px cobalt bottom border): one per row, 13px, 18px vertical padding, 1px cobalt top border.
  - The two burger lines cross into an X (±45°).
  - Opening moves focus to the first link. The burger, a click on a link, or Escape closes it; Escape also returns focus to the burger. No animation.
- **Kanji:** 22vw at .8 opacity.
- **Caption:** the title is 27px. The arrows drop to bottom 118px at the screen edges (left 8px / right 8px, no translate).
- **Timeline:** 16px sides, bottom 54px. The 1960, 1970 and 1980 labels are hidden.
- **Footer:** 16px sides.
- **Detail:** one scrolling column (gap 28px, padding `76px 20px 40px`) with the poster first at 46svh, then the text column, and a 42px title. The detail brand is hidden; the close button sits at 16px, 22px.
- No custom cursor; finger drag scrubs the shelf.

## 18. Reduced motion

- The spring, tilt and lift are instant.
- Captions swap without sliding.
- The sheet clip and text animations take 1ms.
- The ink starts 5s in the past, so the poster shows at once.

## 19. Design constraints

- Keep every title, romaji, kanji, year, genre, runtime and synopsis exactly as listed.
- No opacity fades anywhere: reveals are mask slides, clip-paths or scales.
- No drop-shadow stacks beyond the cover shadow and the floor shadow; no gradients other than the floor shadow and the halftone dots; no purple, no emoji.
- One accent colour (cobalt #1F3FB0) on paper; ink only for the year line, the close button and the cursor.
- The shelf is real CSS 3D (perspective + preserve-3d), never a flat carousel or a canvas.
