# Wild — Pill Hero: recreation prompt

Build a single-file, one-screen **travel hero for a fictional rental brand, Wild**, in plain HTML, CSS and vanilla JS (no framework, no build step), with an **EN / 中文** switch.

The page opens on white with the word **WILD** and a hairline between the I and the L. That line opens into a slit, then a circle, then a wide stadium-shaped pill that pushes "WI" and "LD" apart. The pill shows a looping video of a floating island with a waterfall over sunset clouds. As the pill opens, a soft paper background with flowing white lines fades in, the nav drops in from the top and the footer bar rises from the bottom.

## 1. Document

- `lang="en"`, title `Wild — Travel Rentals`, viewport `width=device-width, initial-scale=1, viewport-fit=cover`.
- Border-box sizing, margins zeroed. html and body are 100% tall; body `overflow: hidden`, background `--page`, colour `--ink`, antialiased.
- Links have no underline; buttons have no chrome, inherit font and colour, and use a pointer cursor. `:focus-visible` gets a 2px ink outline at 3px offset.

## 2. Media

Each URL must be exactly as written.

- **Scene video:** https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/175fbbcd-e50a-480c-bab2-ca16d4678322.mp4
  - 1280×720, 60 fps, 4.25 s, H.264, no audio track needed.
  - `<video muted loop playsinline preload="auto">` with a `<source type="video/mp4">`. It loops with a hard loop: no crossfade, no reverse. JS calls `play()` on start (not the autoplay attribute) so reduced motion can keep it paused.
  - The island sits centred with sky above and clouds below. The waterfall pours, clouds drift, birds glide and the small islands bob.
- **Poster (first frame):** https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/726b168c-da47-4682-a255-cc3e02f89bae.jpg
  - Used as the video's `poster`, as a `<link rel="preload" as="image">`, and as an `<img class="poster" alt="">` under the video inside the pill, so the pill is never empty.
- **Display:** video and poster sit inside the pill at full pill height, `left: 50%; translateX(−50%)`, `width: max(100%, 4.2em)`, so they cover-crop at every pill width. `object-fit: cover; object-position: center top`. Both are always fully opaque; only the pill's own width and clip reveal them.

## 3. Type and colour

- **Fonts:** one Google Fonts stylesheet (preconnect to fonts.googleapis.com and fonts.gstatic.com):
  `https://fonts.googleapis.com/css2?family=Inter:wght@400..800&family=Noto+Sans+SC:wght@400;500;700&display=swap`
  Stack: `"Inter","Noto Sans SC",system-ui,sans-serif`. Noto Sans SC covers the Chinese text.
- **Word:** "WILD" in weight 800, letter-spacing −0.045em, line-height 0.8.
- **Colours:** `--page:#ffffff` (start), `--paper:#f2f2f1`, `--ink:#1d1d1d`, `--ink2:#3a3a3a` (paragraph), `--rule:#a9a9a6`, `--btn:#1b1b1b` with white text. Pill placeholder `#d8d3cf`, hairline overlay `#b9b9b9`.

## 4. Scale

- `--fs: min(19.6vh, 13.2vw)` on desktop: the font size of the word. Everything in the hero is sized from it (`em` inside the hero, `calc(var(--fs)*n)` outside).
- `--side: calc(var(--fs)*.27)`: the page side padding.

## 5. Layout

**Background** `.bg`: fixed, inset 0, background `--paper`, opacity 0 (animated), no pointer events. It holds an SVG stretched to the viewport (`viewBox="0 0 1440 960" preserveAspectRatio="none"`, fill none, stroke #fff, round caps) with 15 white S-curves sweeping up and to the right. Every path has `vector-effect="non-scaling-stroke"`. The paths must be exactly these:

```html
<path d="M-260 1027C316 927 122 103 785 -48" stroke-width="3.2" stroke-opacity="0.71"/>
<path d="M-124 1015C513 897 451 10 1184 -50" stroke-width="3.0" stroke-opacity="0.69"/>
<path d="M-15 1022C548 904 397 68 946 -61" stroke-width="3.7" stroke-opacity="0.82"/>
<path d="M47 1003C637 929 556 37 1366 -53" stroke-width="3.7" stroke-opacity="0.72"/>
<path d="M164 1025C648 927 521 28 1093 -51" stroke-width="3.7" stroke-opacity="0.57"/>
<path d="M237 1004C869 943 707 14 1469 -77" stroke-width="2.2" stroke-opacity="0.68"/>
<path d="M330 1011C1034 920 900 85 1537 -49" stroke-width="2.9" stroke-opacity="0.70"/>
<path d="M435 1018C1185 948 1007 43 1805 -56" stroke-width="2.1" stroke-opacity="0.67"/>
<path d="M548 1025C963 936 864 -8 1504 -73" stroke-width="3.9" stroke-opacity="0.62"/>
<path d="M633 996C1135 856 1171 102 1762 -64" stroke-width="3.6" stroke-opacity="0.82"/>
<path d="M736 1001C1128 959 1119 32 1641 -50" stroke-width="3.2" stroke-opacity="0.70"/>
<path d="M826 1000C1479 864 1260 65 2167 -49" stroke-width="1.2" stroke-opacity="0.82"/>
<path d="M918 1027C1331 876 1294 69 1828 -76" stroke-width="1.9" stroke-opacity="0.62"/>
<path d="M988 1013C1494 892 1358 -13 1914 -71" stroke-width="1.5" stroke-opacity="0.83"/>
<path d="M1078 1018C1858 884 1750 133 2425 -41" stroke-width="3.3" stroke-opacity="0.68"/>
```

**Nav** (`<nav aria-label="Main">`, fixed top, z 3): flex, space-between, centred. Padding `calc(fs*.14)` top and `--side` on both sides. Size `max(12px, calc(fs*.072))`, weight 450, letter-spacing −.005em. Two `<ul>` rows with 2.1em gaps:
- Left: "Home", "Features", "Templates", "Contact Us".
- Right: "Instagram", "Facebook" (plain text, no logos), then the language switch (section 8).

**Hero** (`<h1 aria-label="Wild">`, fixed, z 2): `left: 50%; top: 43%; translate(−50%,−50%)`. Font size `--fs`, weight 800, letter-spacing −.045em, line-height .8, no wrap. A flex row, centred, gap .026em (animated): `<span>WI</span>`, the pill, `<span>LD</span>` (the letter spans are aria-hidden).

**Pill** `.pill`: `flex: none`, width 3.62em, height 1.81em, `border-radius: 999px`, overflow hidden, background `#d8d3cf`, `clip-path: inset(0)`, `isolation: isolate`. Inside, bottom to top:
1. the poster `<img>` (z 0) and the `<video>` (z 1), as in section 2;
2. two tiny white line icons (z 2), each .1em square, vertically centred, opacity 0 (animated to .85):
   - left (.2em from the left edge): a breeze icon, `<path d="M2 7h10a3 3 0 1 0-3-3M2 11h14a3 3 0 1 1-3 3M2 15h6"/>` in a 20×20 viewBox;
   - right (.2em from the right edge): a speaker `<button aria-pressed="true" aria-label="Sound waves">` with `<path d="M3 8h3l4-3.5v11L6 12H3z"/>` and a wave path `<path class="wave" d="M13 7.5a3.5 3.5 0 0 1 0 5M15.5 5a7 7 0 0 1 0 10"/>`;
   - stroke 1.6, round caps and joins, no fill;
3. the hairline overlay `.hair` (z 3): inset 0, `#b9b9b9`, `pointer-events: none` so the speaker stays clickable.

**Footer** (fixed bottom, z 3): flex row, `align-items: flex-end`, gap `calc(fs*.12)`, padding `0 --side calc(fs*.14)`.
- **Left:** a paragraph `calc(fs*1.42)` wide, size `max(12px, calc(fs*.066))`, line-height 1.45, colour `--ink2`: "Embark on a wild ride around the world with our travel rental service. Discover breathtaking landscapes and hidden gems on your unforgettable journey."
  - Drop cap via `::first-letter`: float left, 2.35em, weight 650, line-height .86, margin `.06em .07em 0 0`, colour `--ink`.
- **Right:** a flex group (flex 1, centred, same gap) holding:
  - the rule: flex 1, 1px tall, `--rule`, `transform-origin: 50% 50%`, starting at `scaleX(0)`;
  - the button "Let’s Get Wild": black pill, white text, height `max(40px, calc(fs*.25))`, padding 0 1.5em, size `max(12.5px, calc(fs*.074))`, weight 550, no wrap.

## 6. Motion: the reveal

- **The timeline:** a set of Web Animations, each 2100 ms with `fill: both` and linear overall easing, built paused at time 0 and played together once `document.fonts.ready` resolves.
- **Holds:** every segment is a keyframe list with offsets. A hold is two equal keyframes. A per-segment easing is set on the keyframe that starts the segment.

| Track | Keyframes (offset → value) | Segment easing |
|---|---|---|
| Pill width | 0 → .012em, .14 → .012em, .30 → .16em, .58 → 1.81em, 1 → 3.62em | from .14 `(.5,0,.3,1)`, from .30 `(.45,0,.3,1)`, from .58 `(.4,0,.2,1)` |
| Pill clip-path | 0 → `inset(50% 0%)`, .14 → `inset(0% 0%)`, 1 → same | `(.5,0,.3,1)` |
| Hairline opacity | 0 → 1, .14 → 1, .30 → 0, 1 → 0 | linear |
| Hero gap | 0 → .026em, .14 → .026em, .58 → .05em, 1 → .085em | `(.45,0,.3,1)`, then `(.4,0,.2,1)` |
| Background opacity | 0, hold to .45, 1 at .78 | ease-in-out |
| Nav transform | `translateY(−140%)`, hold to .50, `translateY(0%)` at .86 | `(.2,.8,.2,1)` |
| Footer transform | `translateY(160%)`, hold to .52, `translateY(0%)` at .90 | `(.2,.8,.2,1)` |
| Rule transform | `scaleX(0)`, hold to .40, `scaleX(1)` at .95 | `(.2,.8,.2,1)` |
| Icon opacity (each) | 0, hold to .80, .85 at 1 | ease-out |

Reading: the clip draws the hairline from the middle outward, grey because the overlay covers it. The overlay fades away as the slit opens on the image; the fade is on the overlay, never on the video. The opening pill pushes "WI" and "LD" outward.

## 7. Interaction

- **"Let’s Get Wild":** replays the reveal. Disable the button, call `reverse()` on every animation (everything collapses back to the hairline and leaves), wait for all to finish, then play forward again (playbackRate 1) and re-enable. The button is also disabled during the first reveal.
- **Resize:** finish every animation and rebuild the tracks at the end state (time 2100), which resets the pill size for the new viewport and breakpoint.
- **Speaker icon:** toggles `aria-pressed`. When false, its `.wave` path goes to opacity 0 (.25s). The clip stays silent.
- **Reduced motion:** build at the end state, never call `play()` on the video, so it shows the poster frame.

## 8. Language (EN / 中文)

- **Switch:** the last item of the nav's right row. A `role="group"` (aria-label "Language") holding two text buttons, `EN` and `中文`, separated by a "/". They are the nav's size and weight. Both are in `--rule` grey, and the pressed one (`aria-pressed="true"`) is ink, with a .25s colour transition. It stays visible on phones.
- Default `en`. Read and write `localStorage.lang` inside try/catch. On change, set `<html lang>` to `en` or `zh-CN` and update `document.title`.
- **Translation:** `t(s) = lang === "zh" ? ZH[s] ?? s : s`. Text elements carry `data-t` (the English is remembered in `data-en` on first run). aria-labels carry `data-ta` with the English label. "WILD", "Instagram" and "Facebook" stay in English. The drop cap applies to the first Chinese character too.

The dictionary must be exactly this:

```json
{
  "Home": "首页", "Features": "功能", "Templates": "模板", "Contact Us": "联系我们",
  "Main": "主导航", "Language": "语言", "Sound waves": "声波",
  "Embark on a wild ride around the world with our travel rental service. Discover breathtaking landscapes and hidden gems on your unforgettable journey.": "踏上环游世界的狂野旅程，交给我们的旅行租赁服务。一路发现壮丽风景与隐秘角落，留下一段难忘的旅途。",
  "Let’s Get Wild": "出发，去野",
  "Wild — Travel Rentals": "Wild — 旅行租赁"
}
```

## 9. Recording mode (`?rec=1`)

- The reveal plays at 0 s without waiting for fonts. The reverse collapse starts at 4.9 s (`setTimeout`), matching the reference loop.
- `window.__recVideo(t)` returns `(t mod duration) + 1/120` (duration falls back to 4.25), so a frame-by-frame recorder seeks the clip to a fresh frame every step.

## 10. Phone (≤ 720 px)

- `--fs: min(34vw, 16.5vh)`, `--side: 20px`.
- **Nav:** padding 18px 20px 0, 12.5px text, 1.15em gaps. Instagram and Facebook are hidden; the four links and the language switch stay.
- **Hero:** a column centred 47% from the top: "WI", the pill, "LD".
- **Pill:** width `100vw − 40px`, final height `(100vw − 40px) / 1.85`. It opens **vertically**:
  - the clip goes `inset(0% 50%)` → `inset(0% 0%)` over 0–.14 (`(.5,0,.3,1)`), so a horizontal grey hairline draws from the centre outward;
  - the height goes 1.5px (held to .14) → 10% of the final height at .30 → 55% at .58 → 100% at 1, on the same three easings, computed in px from the viewport width;
  - the column gap goes .03em (held to .14) → .06em at .58 → .1em, pushing the halves apart vertically.
- **Video and poster** inside: `left: 0; top: 50%; translateY(−50%)`, full pill width, the final pill height, anchored top (`object-position: center top`).
- **Icons:** 15px, 18px from each end.
- **Footer:** a column with even 20px margins and a 14px gap: the paragraph at full width (13px / 1.5), then a row (16px gap) with the rule and a 38px-tall black button at 13px.

## 11. Acceptance check (1440×960)

- The hairline draws between I and L, opens into a slit, a circle, then a wide pill (681 × 341 px), while the halves glide apart. The nav drops in, the footer rises and the rule draws from its centre.
- The island video keeps moving inside the pill and loops with no jump.
- "Let’s Get Wild" collapses the hero to the line and reopens it.
- No real brands or logos.

## 12. Design constraints

- Keep every string exactly as listed; the brand word is always "WILD".
- No fade on the video or poster: only the pill's size and clip reveal them.
- No gradients, no shadows, no colour accent beyond the video itself: a white or paper page, ink type, grey rule, black button.
- The background lines are the only decoration; no icons other than the two in the pill.
