# Vocari: a voice-AI hero where the equaliser talks

Build a single-file, one-screen hero section for a fictional voice-AI platform, Vocari, with an EN / 中文 language switch in the top-right corner. A deep navy night sky glows into bright cyan and then white at the horizon. About 2,000 small square cyan dots stand in columns along that glow like an audio equaliser, and they move like someone speaking. In front stands a flat, dark side-profile silhouette of a young man with thick curly hair and a beard, rising from the bottom edge, his head among the dots. Two small UI cards float over the silhouette: a pale glass "Create Agent" card on the left and a dotted chat card on the right whose round mic button glows with the voice.

It is a hero section only: no navigation bar, no footer. Plain HTML, CSS and vanilla JS in one file, no framework, no build step.

---

## 1. Scene and scale

- The section is `position: relative; height: 100vh; min-height: 640px; overflow: hidden; isolation: isolate`, background #091523.
- Layers from back to front: sky top slice, glow slice, equaliser SVG (z-index 1), silhouette (2), copy block (3), cards (4), language switch (6).
- Reference size is 1440 × 900. At that size the headline sits at y 126, the cyan line of the glow runs across at about y 745 (dipping to about 770 under the speaker), the silhouette spans x 570–941 and y 432–900, the agent card spans x 470–694 and y 666–804, and the chat card spans x 910–1210 and y 626–790.

## 2. Media (must be exactly these URLs; both are CORS-open)

| What | URL | Notes |
|---|---|---|
| Background gradient, 745 × 194 PNG | https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/35281788-af1d-4637-b2bf-24ebe55f11bb.png | Rows 0–60 are flat navy (about #091321). From row 80 it brightens through teal to a cyan line at rows 112–118 (#46DCEC-ish at the sides), which dips to rows 125–135 in the middle, then pure white from row 140 down. |
| Silhouette, 900 × 1134 transparent PNG | https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/b5703dce-12a2-4177-8b07-8c158121d986.png | One flat navy-black shape (#0A0F15) of a young man in right-facing side profile: curly hair, beard, neck and shoulders. `alt=""`. |

**3-slice background.** Define `--bw: max(100vw, 1180px)` (the slice width; at phone width it stays 1180px and is centred, so the glow keeps its shape instead of becoming a thin line).
- `.sky-top`: absolute, top 0, left 50%, translateX(−50%), width var(--bw), height calc(var(--bw) × 50 / 745), background the PNG at `center top / var(--bw) auto`, no-repeat. This shows rows 0–50.
- Middle: the section's own background #091523 (the colour of row 50) stretches between the two slices.
- `.glow`: absolute, bottom 0, same left, transform and width, height calc(var(--bw) × 144 / 745), background the PNG at `center bottom / var(--bw) auto`. This shows rows 50–194. Its top edge is feathered with `mask-image: linear-gradient(to bottom, transparent 0, #000 40px)` (plus the -webkit- prefix).
- Both slices are pointer-events none and aria-hidden.

## 3. Global styles

```css
:root {
  --navy: #09131f; --navy-mid: #091523; --ink: #0a0f15; --cyan: #46dcec; --pale: #bff3f8;
  --mist: #9fb1c4; --cream: #f3ead8; --bw: max(100vw, 1180px);
  --serif: "Roboto Serif", "Noto Serif SC", Georgia, serif;
  --sans: "Inter", "Noto Sans SC", system-ui, sans-serif;
  --ease: cubic-bezier(.22, 1, .36, 1);
}
* { box-sizing: border-box; margin: 0; padding: 0; }
[hidden] { display: none !important; }
html, body { height: 100%; overflow-x: clip; }
body { background: var(--navy); color: #fff; font-family: var(--sans); -webkit-font-smoothing: antialiased; }
a { color: inherit; text-decoration: none; }
button { font: inherit; color: inherit; border: 0; background: none; cursor: pointer; }
```

Fonts from Google Fonts in one link: `Roboto+Serif:opsz,wdth,wght@8..144,50..150,300..400`, `Inter:wght@400;500;600`, `Noto+Serif+SC:wght@300;400`, `Noto+Sans+SC:wght@400;500;600`, display swap, with preconnects to fonts.googleapis.com and fonts.gstatic.com (crossorigin).

## 4. Copy block

`.copy`: relative, z-index 3, centred text, padding clamp(96px, 14vh, 140px) 20px 0.

- **Headline** `<h1>`: `<span class="l">Create reliable</span> <span class="l">AI assistants</span><br class="dk"><span class="l">for daily challenges</span>`. Roboto Serif, weight 330, condensed (`font-stretch: 78%; font-variation-settings: "wdth" 78, "opsz" 96`), font-size clamp(40px, 5.7vw, 82px) (82px at 1440), line-height 1.06, letter-spacing −.02em, white. On desktop the spans are inline and the `<br>` breaks after "AI assistants", giving two lines.
- **Subline** `<p class="sub">`: "Vocari improves LLMs with business logic for reliable AI conversations." margin 22px auto 0, max-width 560px, clamp(15px, 1.2vw, 17px), line-height 1.55, colour var(--mist) (grey-blue).
- **Buttons** `.ctas`: flex, gap 12px, centred, margin-top 30px. Each `.btn` is a link: height 46px, padding 0 22px, radius 12px, 15px, weight 500, inline-flex centred, transitions transform .25s var(--ease), background-color .25s, box-shadow .25s; hover lifts translateY(−1px); focus-visible gets a 2px cyan outline offset 3px.
  - "Book a Demo" (`.btn--cream`): background var(--cream), colour #12161c, box-shadow 0 8px 24px −10px rgba(243,234,216,.45); hover background #fbf4e6.
  - "Try Now" (`.btn--glass`): background rgba(255,255,255,.06), white text, inset 1px ring rgba(255,255,255,.16), backdrop-filter blur(12px); hover background rgba(255,255,255,.11).

## 5. Equaliser (inline SVG built by script)

`<svg id="eq" viewBox="0 0 1440 498" aria-hidden="true">`, absolute, left 50%, bottom 0, width var(--bw), height auto, translateX(−50%), z-index 1, pointer-events none. The viewBox bottom 278 units line up exactly with the `.glow` slice (rows 50–194 of the PNG at a scale of 1440 / 745), and the top 220 units are room for the columns.

Build it with a seeded PRNG (mulberry32, seed 20261129) so it is identical on every load:
- Dot size 6, pitch 9. Columns: n = floor(1440 / 9) = 160, column i at x = i × 9 + (1440 − n × 9) / 2 + 1.5.
- Speaker centre CX = 760 (the silhouette's head).
- **Slanted baseline** follows the cyan line of the glow: `row = 113 + 13 × exp(−(((x + 3) − CX) / 260)²)` in PNG rows, then `base = 220 + (row − 50) × 1440 / 745` in viewBox units. Dot r of a column sits at y = base − (r + 1) × 9.
- **Rest height** in dots: `near = exp(−((x − CX) / 430)²)`; `rest = max(2, round(3 + 12 × near + 4 × rand() + 3 × sin(x × .013)² + 2 × (rand() < .12)))`. Tall in the middle, uneven at the sides, a few random spikes. That totals about 2,100 visible dots.
- Each column gets rest + 4 rects; the top 4 start with `visibility="hidden"` (that's the headroom for speech).
- **Row colours** by row index r from the baseline (so a dot added on top always takes the row colour of its neighbours): `["#e9fbfd", "#d3f6fa", "#bff3f8", "#a5eef6", "#8be9f3", "#72e4f0", "#5be0ee", "#46dcec"]`, row 7 and above are #46dcec. Fill-opacity .35 for row 0, .6 for row 1, .85 for row 2, 1 above, so the bottom of each column melts into the white glow.

## 6. Silhouette

`<img class="man">`: absolute, bottom 0, left calc(50% − 150px) (its centre sits about 36px right of the middle), height min(52vh, 520px), width auto, z-index 2, pointer-events none, user-select none. Its head overlaps the equaliser columns.

## 7. Cards

Both are `.card`: absolute, z-index 4, colour #0b1a26.

**Logo** (used in the agent card): a 22 × 22 tile, radius 6px, background var(--cyan), holding a 14 × 14 SVG of three dark (#0a0f15) rounded bars: x 2 / 5.9 / 9.8, width 2.2, heights 6 / 10 / 4, y 4 / 2 / 5, rx 1.1.

**Create Agent card** `.agent`: left calc(50% − 250px), bottom 96px, width 224px, padding 14px, radius 16px, background rgba(214,246,250,.62), box-shadow inset 0 0 0 1px rgba(255,255,255,.65) and 0 20px 40px −18px rgba(9,19,31,.45), backdrop-filter blur(14px) saturate(1.2).
- Head: flex, gap 8px, 13px weight 600: logo + "Create Agent".
- Field: margin-top 12px, height 34px, padding 0 10px, radius 10px, background rgba(255,255,255,.72), flex space-between, 12px, colour #4b5b68: "Select model" and a 14px chevron-down (Lucide path `m6 9 6 6 6-6`, stroke 2).
- `<button class="deploy">` "Deploy": margin-top 8px, full width, height 34px, radius 10px, background #0d3b45, colour var(--cyan), 12.5px weight 600.

**Chat card** `.chat`: left calc(50% + 190px), bottom 110px, width 300px, padding 12px, radius 18px, background `#eef1f4 radial-gradient(#cfd6dd 1px, transparent 1.3px) 0 0 / 10px 10px` (a light-grey dot grid), box-shadow inset 0 0 0 1px rgba(255,255,255,.8) and 0 24px 48px −20px rgba(9,19,31,.5).
- Tools row (aria-hidden): flex, gap 6px, four 26 × 26 white chips (radius 8px, colour #4b5b68, shadow 0 1px 2px rgba(9,19,31,.08)) with 14px Lucide-style stroke icons: paperclip, globe, sliders, sparkle.
- Bubble `<p class="bubble">`: "Metro Suites Phase II is under construction, completion by Q4 2025." margin-top 10px, padding 10px 12px, radius 14px 14px 14px 4px, background #0c1724, white, 12.5px, line-height 1.45.
- Input row: margin-top 10px, flex, gap 8px, align center.
  - `.input__box`: flex 1, height 38px, padding 0 6px 0 12px, pill, white, 12.5px, colour #7b8894, shadow as the chips. Text "What is most ROI…" (single line, ellipsis) and a `<button class="send" aria-label="Send">` 28 × 28 round with a 15px arrow-up icon in #0c1724.
  - `<button class="mic" aria-label="Voice input">`: 38 × 38 round, background #0c1724, colour var(--cyan), 15px mic icon. It reads a custom property `--v` (0…1, the voice level): `box-shadow: 0 0 0 calc(2px + var(--v) × 6px) rgba(70,220,236, calc(.12 + var(--v) × .3)), 0 0 calc(6px + var(--v) × 26px) rgba(70,220,236, calc(var(--v) × .6))`. At rest it shows a faint 2px cyan ring.

## 8. Language switch

`<div class="lang" role="group" aria-label="Language">` with `<button type="button" data-lang="en" aria-pressed="true">EN</button>` and `<button type="button" data-lang="zh" aria-pressed="false">中文</button>`. Absolute, z-index 6, top 22px, right clamp(16px, 3vw, 40px), flex, gap 2px, padding 3px, pill, background rgba(255,255,255,.05), inset 1px ring rgba(255,255,255,.14), backdrop-filter blur(10px). Buttons: padding 6px 11px, pill, 12.5px weight 500, line-height 1, opacity .6, transitions .25s; hover and focus go to opacity 1 (focus-visible 2px cyan outline); the pressed one is opacity 1, white background, navy text.

## 9. Load (entrance, about 1.6 s)

All CSS keyframes, fill `both`:
- `.lang`: fade in .6s, delay .1s.
- `h1`: settle (from opacity 0 and translateY(18px)) .9s, delay .1s, var(--ease). `.sub` the same with delay .25s, `.ctas` with delay .4s.
- `#eq`: fade in 1.2s, delay .3s, ease.
- `.man`: rise (from opacity 0 and translateY(14px)) 1.2s, delay .2s, var(--ease).
- `.agent`: from translateX(−24px) and opacity 0, .8s, delay .8s. `.chat`: from translateX(24px), .8s, delay .9s.

## 10. Live voice (starts 1.1 s in, loops forever)

**Clock.** Everything is a pure function of one time value so it can be recorded frame by frame: `const clock = document.body.animate([], { duration: 864e5, id: "vocari-clock" })`, and every requestAnimationFrame reads `t = clock.currentTime / 1000`. Pausing or seeking that animation (and the CSS ones) freezes or scrubs the whole hero.

**Phrases.** With a second seeded PRNG (seed 7), precompute 64 phrases: duration 1.6 + 1.2 × rand() seconds, each followed by a pause of 0.2 + 0.3 × rand() seconds; the sum is the loop length.

**voice(t)** (0 for t ≤ 0): take t modulo the loop, find the current phrase by binary search; in a pause return 0. Otherwise with u = time into the phrase:
- envelope = smoothstep(0, .12, u) × smoothstep(0, .18, duration − u);
- syllables: s = u × 6 × (1 + .15 × sin(u × 1.7 + k)) where k is the phrase index (about 6 per second, slightly uneven); burst = sin(π × frac(s))^1.5;
- strength = .45 + .55 × hash(k × 97 + floor(s)), hash(n) = fract(sin(n × 127.1 + 311.7) × 43758.5453);
- return envelope × burst × strength.

**Spectral band per column:** band(x, t) = .55 + .45 × sin(x × .021 + t × 1.1 + 1.7 × sin(x × .006 − t × .43)).

**Ripple:** each column's delay = |x − CX| / 720 × .28 s, so the edges answer about .3 s after the centre.

**Per frame:** v = t − 1.1; for each column level = voice(v − delay) × band(x, t); shown = rest + min(4, round(4 × level)). Only touch the rects whose visibility changes. Set the mic's `--v` to voice(v) with three decimals.

## 11. Language (EN / 中文)

- Default English. The choice is stored in `localStorage.lang` ("en" or "zh", reads and writes in try/catch) and restored on load. Switching sets `<html lang>` to "en" or "zh-CN", updates `aria-pressed`, and swaps `document.title` ("Vocari — Reliable AI Assistants").
- Every text element carries `data-t`; its English textContent is the dictionary key. Elements with `data-ta` swap their aria-label the same way (the switch group, Send, Voice input). "Vocari" and "Metro Suites" stay in English.
- Chinese type: the headline falls back to Noto Serif SC and the rest to Noto Sans SC through the font stacks. Under `html[lang="zh-CN"]`: h1 weight 300, letter-spacing .02em, line-height 1.25, font-size clamp(36px, 5vw, 72px); `.sub` line-height 1.7.

The Chinese dictionary must be exactly this:

```json
{
  "Vocari — Reliable AI Assistants": "Vocari · 可靠的 AI 助手",
  "Language": "语言",
  "Create reliable": "打造可靠的",
  "AI assistants": "AI 助手",
  "for daily challenges": "从容应对日常挑战",
  "Vocari improves LLMs with business logic for reliable AI conversations.": "Vocari 用业务逻辑增强大模型，让每一次 AI 对话都稳定可靠。",
  "Book a Demo": "预约演示",
  "Try Now": "立即试用",
  "Create Agent": "创建智能体",
  "Select model": "选择模型",
  "Deploy": "部署",
  "Metro Suites Phase II is under construction, completion by Q4 2025.": "Metro Suites 二期正在施工，预计 2025 年第四季度完工。",
  "What is most ROI…": "哪个项目回报率最高…",
  "Send": "发送",
  "Voice input": "语音输入"
}
```

## 12. Responsive (max-width 760px)

```css
.copy { padding-top: 88px; }
h1 .l { display: block; }          /* three lines: Create reliable / AI assistants / for daily challenges */
h1 .dk { display: none; }
.ctas .btn { height: 44px; padding: 0 18px; }
.man { height: 48vh; left: calc(50% - 128px); }
.agent { left: 12px; bottom: 18px; width: calc(44vw - 6px); padding: 11px; }
.agent__head { font-size: 12px; }
.chat { left: auto; right: 12px; bottom: 18px; width: calc(56vw - 30px); padding: 10px; }
.tools span { width: 22px; height: 22px; }
.tools span:nth-child(n+3) { display: none; }
.bubble { font-size: 11.5px; padding: 8px 10px; }
.input__box { height: 34px; font-size: 11.5px; }
.send { display: none; }
.mic { width: 34px; height: 34px; }
```
The glow slices and the equaliser keep their 1180px width and are centred, so on a phone you see the middle of the equaliser at about 0.8× scale. The two cards sit side by side over the bottom of the silhouette.

## 13. Reduced motion

Under `prefers-reduced-motion: reduce`: no entrance animations (`animation: none` on .lang, h1, .sub, .ctas, #eq, .man, .agent, .chat), and the voice loop never starts, so the equaliser stays at its rest heights and the mic shows only its faint resting ring.

## 14. Design Constraints

- No navigation bar, footer or extra sections. This is a single hero screen.
- The only accent is cyan (#46DCEC and its pale tints) plus the cream button. No purple, no gradients on text, no glow on the headline.
- The silhouette stays one flat colour. Do not add a rim light, outline or face detail.
- Equaliser dots are squares on a fixed 9-unit grid. Columns change height only in whole dots; never scale, blur or animate the dots' size or colour.
- The equaliser never moves without the voice: during pauses every column returns exactly to its rest height.
- No real brand names or logos.

## 15. Acceptance check

- The navy-to-cyan glow reads as a horizon with white below it, and the dot equaliser stands along it, tallest around the curly-haired profile.
- About 1.1 s after load the columns start bouncing in syllable bursts, phrases of about 2 s separated by short still pauses; the outer columns lag slightly behind the centre.
- The mic button's cyan ring and glow swell and fade with the same rhythm.
- Pausing all of `document.getAnimations()` freezes the equaliser on its current frame.
- 中文 switches all copy, aria-labels and the title, persists across reloads; EN restores the original.
- At 390px wide: three-line headline, cards side by side over the bottom of the silhouette, no horizontal scroll.
- With reduced motion: no entrance, static equaliser.
