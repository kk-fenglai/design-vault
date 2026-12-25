# Mainframe: a one-screen agency landing where the mouse scrubs the video

Build a single-file, one-screen landing page for a fictional creative agency, Mainframe. A full-screen background video never plays on its own. Moving the mouse right scrubs it forward, moving left scrubs it back. Over the video sit a minimal white nav, a blurred two-line intro from the agency's agent A.R.I.A, a line that types itself out, and a row of pill buttons. An EN / 中文 switch sits in the nav. Plain HTML, CSS and vanilla JS in one file, no framework, no build step.

---

## Scene and scale

- The page is exactly one screen: `html, body { height: 100%; overflow: hidden; background: #000 }`. Nothing scrolls.
- Layers from back to front: video (fixed, z-index 0), hero (z-index 1), mobile menu overlay (z-index 9), nav (fixed, z-index 10).
- Breakpoints: `sm` = 640px, `md` = 768px. Reference sizes 1440 × 900 and 390 × 844.
- At 1440 × 900 the hero copy block is 576px wide at x 40, vertically centred (about y 316–584). At 390 × 844 it sits at the bottom with 48px below it.

## Media and fonts (must be exactly these URLs)

| What | URL |
|---|---|
| Background video, MP4 (HEVC / H.265, about 810 KB) | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260826_041744_63efcd78-bf7d-4039-99e2-2461e8a61903.mp4 |
| Heading font stylesheet | https://db.onlinewebfonts.com/c/5ac3fe7c6abd2f62067f266d89671492?family=HelveticaNowDisplay-Medium |
| Body font stylesheet | https://db.onlinewebfonts.com/c/1aa3377e489837a26d019bba501e779d?family=HelveticaNowDisplayW01-Rg |
| Chinese fallback | Google Fonts `Noto Sans SC` 400 and 500 |

## Global styles

```css
:root {
  --font-heading: 'HelveticaNowDisplay-Medium', 'Helvetica Neue', Arial, 'Noto Sans SC', sans-serif;
  --font-body: 'HelveticaNowDisplayW01-Rg', 'Helvetica Neue', Arial, 'Noto Sans SC', sans-serif;
}
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html, body { height: 100%; overflow: hidden; background: #000; }
body { font-family: var(--font-body); color: #fff; -webkit-font-smoothing: antialiased; touch-action: none; }
:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
```

Everything uses `var(--font-body)` except the logo text, which uses `var(--font-heading)`. All text is white.

## Background video

- `<video muted playsinline preload="auto" aria-hidden="true">`, no `autoplay`, no `loop`.
- `position: fixed; inset: 0; z-index: 0; width: 100%; height: 100%; object-fit: cover; object-position: 70% center; pointer-events: none`.
- On `loadedmetadata`, seek to 0.001s so the first frame paints (iOS Safari shows nothing otherwise).

## Nav (fixed, z-index 10)

- `position: fixed; top: 0; left: 0; right: 0; display: flex; justify-content: space-between; align-items: center`. Padding 16px 20px, from 640px up 20px 32px.
- **Logo (left), a link.** Flex row, gap 12px.
  - Text `Mainframe®` in `var(--font-heading)`, 21px (26px from 640px), letter-spacing -0.025em, line-height 1.2.
  - Then `✳︎` (U+2733 U+FE0E), 25px (30px from 640px), line-height 1, letter-spacing -0.02em, `user-select: none`, `aria-hidden`.
- **Links (centre, from 768px).** One run of text at 23px, line-height 1.2: `Labs, Studio, Openings, Shop`. Each word is a link and the `, ` separators are plain spans. Links fade to opacity 0.6 on hover (0.15s).
- **Right (from 768px).** Flex row, gap 28px:
  - Language switch: `EN / 中文` at 15px, gap 6px. The inactive option and the slash are at opacity 0.45, the active one at 1.
  - `Get in touch`, 23px, `text-decoration: underline; text-underline-offset: 2px`, hover opacity 0.6. It is a `mailto:hello@mainframe.example` link.
- **Burger (below 768px).** A button with three bars, each 24 × 2px white, `flex-direction: column; gap: 5px`, padding 6px 0 6px 6px. Open state: bar 1 `translateY(7px) rotate(45deg)`, bar 2 opacity 0, bar 3 `translateY(-7px) rotate(-45deg)`, all `transition: transform .3s, opacity .3s`. Updates `aria-expanded` and its label (Open menu / Close menu).

## Mobile menu overlay (z-index 9, below 768px only)

- `position: fixed; inset: 0; background: rgba(0,0,0,.9); backdrop-filter: blur(12px)`; flex column, vertically centred, left-aligned, padding 0 32px, gap 32px.
- Items: Labs, Studio, Openings, Shop, then `Get in touch` underlined, all 32px weight 500; then the `EN / 中文` switch at 18px.
- Hidden state: opacity 0 and `pointer-events: none`; open: opacity 1 and `pointer-events: auto`; `transition: opacity .3s`. Tapping a link or pressing Esc closes it.

## Hero (z-index 1)

- `<main>`: `height: 100dvh` (100vh fallback); flex column; overflow hidden; `pointer-events: none` so the mouse still reaches the window for scrubbing.
- Below 768px: `justify-content: flex-end`, padding 0 20px 48px (0 32px 48px from 640px). From 768px: `justify-content: center`, padding 0 40px.
- Copy block: `max-width: 36rem` (576px), relative, z-index 10, `pointer-events: auto`.

**1. Blurred intro.** `pointer-events: none; user-select: none; aria-hidden`. Margin-bottom 20px (24px from 640px). Font size `clamp(18px, 4vw, 26px)`, line-height 1.3, weight 400, `filter: blur(4px)`. Two lines split by `<br>`:
- `Hey there, meet A.R.I.A,`
- `Mainframe's Adaptive Response Interface Agent`

**2. Typewriter line.** A `<p aria-live="polite">`, margin-bottom 20px (24px from 640px), `clamp(18px, 4vw, 26px)`, line-height 1.35, weight 400, `min-height: 54px`. Text: `Glad you stopped in. Good taste tends to find us. Now, what are we building?`
- After a 600ms delay, a 38ms interval reveals one more character each tick (about 3.5s for the whole line).
- While typing, a caret follows the text: `display: inline-block; width: 2px; height: 1.1em; background: #fff; vertical-align: middle; margin-left: 2px; animation: blink 1s step-end infinite` with `@keyframes blink { 0%, 100% { opacity: 1 } 50% { opacity: 0 } }`. The caret is removed when the last character appears.

**3. Pill buttons.** Container `display: flex; flex-wrap: wrap; row-gap: 4px`. It starts at opacity 0 and `translateY(8px)` and goes to opacity 1 and no transform at 400ms after load, with `transition: opacity .4s ease, transform .4s ease`. It does not wait for the typewriter.

Every pill: `inline-flex`, centred, `white-space: nowrap`, `border-radius: 999px`, 13px (15px from 640px), line-height 1.5, padding `.3em 16px` (`.3em 20px` from 640px), margin `0 .2em .4em`, `transition: background-color .2s, color .2s`.
- Four solid pills, links: `Pitch us an idea`, `Come work here`, `Send a brief hello`, `See how we operate`. White background, black text, `1px solid rgba(0,0,0,.1)`. Hover: black background, white text.
- One outline pill, a button: `Reach us: ` then `hello@mainframe.example` underlined (`text-underline-offset: 1px`), then a 12 × 12 copy icon (SVG, two overlapping 7.5 × 7.5 rounded rectangles at (1,1) and (3.5,3.5), stroke 1.1, no fill). Transparent background, white text, `1px solid #fff`, gap 8px (12px from 640px). Hover: white background, black text. Click: `navigator.clipboard.writeText("hello@mainframe.example")`, and the `Reach us:` label reads `Copied` for 1.4s.

## Language (EN / 中文)

Every visible string swaps. The brand `Mainframe®`, `A.R.I.A`, `EN`, `中文` and the email stay as they are. The link separator becomes `、`. Switching retypes the typewriter line in the new language after 200ms. The choice is saved in `localStorage.lang` and `<html lang>` becomes `zh-CN`, which raises the intro and typewriter line-height to 1.5.

| Key | EN | 中文 |
|---|---|---|
| Links | Labs / Studio / Openings / Shop | 实验室 / 工作室 / 招聘 / 商店 |
| CTA | Get in touch | 联系我们 |
| Intro line 1 | Hey there, meet A.R.I.A, | 你好，认识一下 A.R.I.A， |
| Intro line 2 | Mainframe's Adaptive Response Interface Agent | Mainframe 的自适应响应界面助理 |
| Typewriter | Glad you stopped in. Good taste tends to find us. Now, what are we building? | 欢迎光临。好品味总会找到我们。那么，我们要做点什么？ |
| Pills | Pitch us an idea / Come work here / Send a brief hello / See how we operate | 提个创意 / 加入我们 / 简单打个招呼 / 看看我们怎么工作 |
| Email label | Reach us: / Copied | 联系： / 已复制 |
| Burger label | Open menu / Close menu | 打开菜单 / 关闭菜单 |

## Interaction (mouse scrub)

Use `pointermove` on `window` (it covers the mouse, and touch drags on phones; `pointerdown` resets `prevX` so a new finger does not jump).

```js
const SENSITIVITY = 0.8;
let prevX = null, targetTime = 0, seeking = false;
function seek() {
  if (!video.duration) return;
  if (Math.abs(video.currentTime - targetTime) < 0.001) { seeking = false; return; }
  seeking = true;
  video.currentTime = targetTime;
}
video.addEventListener("seeked", () => {
  seeking = false;
  if (Math.abs(video.currentTime - targetTime) >= 0.001) seek();
});
window.addEventListener("pointermove", e => {
  if (prevX === null) { prevX = e.clientX; return; }
  const delta = e.clientX - prevX;
  prevX = e.clientX;
  if (!video.duration) return;
  targetTime = Math.min(video.duration, Math.max(0,
    targetTime + (delta / window.innerWidth) * SENSITIVITY * video.duration));
  if (!seeking) seek();
});
```

The result: sweeping the mouse across the whole width moves 80% of the clip; only one seek is in flight at a time, and the latest target wins.

## Load

0ms video metadata loads and the first frame shows. 400ms pills fade up. 600ms typing starts. About 3.5s the line is complete and the caret disappears.

## Responsive

- Below 768px: burger instead of links, switch and CTA; copy anchored to the bottom with 48px under it; pills wrap two to a row at 390px.
- 390 × 844: the intro wraps to three lines and the typewriter line to two.

## Reduced motion

With `prefers-reduced-motion: reduce` the typewriter line appears complete at once with no caret, and the pills appear without the transition. Scrubbing stays, since the user drives it.

## Design constraints

- No autoplay, no loop, no controls on the video.
- No other colours: white text and pills on the video, black only in pill hovers and the menu overlay.
- The hero must not catch pointer events outside the copy block, so scrubbing works over the whole screen.
- Fictional brand only. `hello@mainframe.example` is a placeholder email.

## Acceptance check (1440×900 and 390×844)

- 1440: video fills the screen, framed at 70% horizontally. Nav reads `Mainframe® ✳︎`, then `Labs, Studio, Openings, Shop` centred at 23px, then `EN / 中文` and underlined `Get in touch` on the right.
- Copy block vertically centred at x 40: two blurred lines, a line typing at 38ms per character with a blinking caret, then four white pills and an outline email pill, faded in at 400ms.
- Moving the mouse 720px to the right on the 1440 screen moves the video forward by 0.4 × duration; moving back 360px moves it back by 0.2 × duration; it never goes below 0 or past the end.
- Clicking the outline pill copies `hello@mainframe.example` and shows `Copied` for 1.4s.
- 中文: every string listed above swaps and the line retypes in Chinese.
- 390: burger on the right; tapping it turns it into an X and fades in a black blurred menu with 32px links. Copy sits at the bottom. No horizontal scroll.
