# Lithos: cursor spotlight reveal hero

Build a full-screen, dark hero for a geology learning brand called **Lithos**, with an EN / 中文 language switch. The signature feature is a **cursor-following spotlight that reveals a second image** through a soft circular mask on top of a base image: bare volcanic rock layers with glowing orange seams, and inside the spotlight the same layers grown over with moss and wildflowers. Match every detail below exactly.

Deliver it as **one HTML file with plain CSS and a small inline script**, no build step and no framework. Tailwind class names are quoted below only as the value reference; write the equivalent CSS (Tailwind defaults: `sm` = 640px, `md` = 768px, `text-5xl` 48px, `text-7xl` 72px, `text-8xl` 96px, `text-sm` 14px/20px, `text-xs` 12px/16px). Icons are inline lucide SVGs.

## 1. Fonts

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@1,400;1,500;1,600&family=Noto+Sans+SC:wght@400;500;600&family=Noto+Serif+SC:wght@500&display=swap">
```
- Body/UI font: **Inter**, stack `'Inter', 'Noto Sans SC', sans-serif`, applied to every element.
- Display/wordmark accent (`.font-playfair`): **Playfair Display, italic**, stack `'Playfair Display', 'Noto Serif SC', serif`.

## 2. Asset URLs (must be exactly these)

- Base image (`BG_IMAGE_1`, 1280×724 WebP):
  `https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_195923_b0ba8ace-1d1d-4f2c-9a28-1ab84b330680.png&w=1280&q=85`
- Reveal image (`BG_IMAGE_2`, 1280×724 WebP, pixel-aligned with the base):
  `https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_201152_bba90a12-bf12-459f-91f0-51f237dbaf3b.png&w=1280&q=85`

Put both in CSS custom properties (`--img1`, `--img2`) as `url("…")`.

## 3. Layout and structure

Root wrapper: `min-h-screen bg-white tracking-[-0.02em]` (letter-spacing −0.02em), antialiased. `html, body { margin: 0; overflow-x: clip }`, and `[hidden] { display: none !important }` so the mobile menu and icon swaps hide reliably.

**Section** (`<section class="hero">`): `relative w-full overflow-hidden bg-black`, height `100vh` then `100dvh`. Layers, by z-index:
1. **Base image** (`z-10`): `absolute inset-0 bg-center bg-cover bg-no-repeat`, background `BG_IMAGE_1`, plus `hero-zoom`.
2. **Reveal layer** (`z-30`): `absolute inset-0 bg-center bg-cover bg-no-repeat pointer-events-none`, `aria-hidden`, background `BG_IMAGE_2`, masked by the spotlight (section 4).
3. **Heading** (`z-50`): `absolute top-[14%] left-0 right-0 flex flex-col items-center text-center px-5 pointer-events-none`. An `<h1>` with white text, `leading-[0.95]`, weight 400, containing two block spans:
   - Line 1: Playfair italic, weight 400, `text-5xl sm:text-7xl md:text-8xl`, letter-spacing −0.05em, text **"Layers hold"**, classes `hero-anim hero-reveal`, `animation-delay: 0.25s`.
   - Line 2: Inter 400, same sizes, `-mt-1` (−4px), letter-spacing −0.08em, text **"tales of time"**, `hero-anim hero-reveal`, `animation-delay: 0.42s`.
4. **Bottom-left paragraph** (`z-50`): `hidden sm:block absolute bottom-14 left-10 md:left-14 max-w-[260px]` (56px from bottom, 40px then 56px from left), `hero-anim hero-fade`, `animation-delay: 0.7s`. `<p>` 14px, `rgba(255,255,255,.8)`, line-height 1.625: "Every layer of sediment records a chapter of our planet, from ancient seabeds to drifting ash, layered across millions of years beneath us."
5. **Bottom-right block** (`z-50`): `absolute bottom-10 sm:bottom-24 left-5 right-5 sm:left-auto sm:right-10 md:right-14 max-w-full sm:max-w-[260px] flex flex-col items-start gap-4 sm:gap-5`, `hero-anim hero-fade`, `animation-delay: 0.85s`. A `<p>` 12px (14px from `sm`), `rgba(255,255,255,.8)`, line-height 1.625: "Our interactive maps let you peel back the crust to trace how stones, fossils, and deep time combine to shape the ground beneath your feet." Then a **Start Digging** button: background `#e8702a`, hover `#d2611f`, white, 14px/20px weight 500, padding 12px 28px, fully rounded, `transition: all .15s cubic-bezier(.4,0,.2,1)`; hover `scale(1.03)` with `box-shadow: 0 10px 15px -3px rgba(232,112,42,.3), 0 4px 6px -4px rgba(232,112,42,.3)`; active `scale(.95)`.

## 4. The cursor spotlight reveal (core mechanic)

- `SPOTLIGHT_R = 260` (px).
- Track the pointer with smoothing: `mouse` (raw) and `smooth` (eased), both starting at `{x: -999, y: -999}`. `pointermove` and `pointerdown` on window store raw `clientX/clientY` (pointer events, so a tap or drag on a phone also moves the spotlight).
- A `requestAnimationFrame` loop lerps `smooth.x += (mouse.x - smooth.x) * 0.1` (same for y) and writes them to the reveal layer as CSS variables `--x` and `--y` in px.
- The reveal layer's mask (set both `mask-image` and `-webkit-mask-image`, `mask-size: 100% 100%`, `mask-repeat: no-repeat`):

```css
radial-gradient(circle 260px at var(--x) var(--y),
  rgba(255,255,255,1) 0%, rgba(255,255,255,1) 40%, rgba(255,255,255,.75) 60%,
  rgba(255,255,255,.4) 75%, rgba(255,255,255,.12) 88%, rgba(255,255,255,0) 100%)
```

The second image is visible only inside the soft glowing circle that trails the cursor. Do not render the mask through a canvas and `toDataURL()` every frame: the CSS gradient draws the same falloff without encoding a full-screen PNG 60 times a second.

## 5. Navigation (fixed, over hero)

`<nav>`: `fixed top-0 left-0 right-0 z-[100] flex items-center justify-between p-4 sm:p-5`.
- **Left**: a link (`aria-label="Lithos home"`, flex, gap 8px) with an inline SVG logo (26×26, viewBox `0 0 256 256`, `fill="#ffffff"`, path `M 256 256 L 128 256 L 0 128 L 128 128 Z M 256 128 L 128 128 L 0 0 L 128 0 Z`) and the wordmark `<span class="font-playfair">Lithos</span>`, white, 24px/32px italic.
- **Center pill** (`hidden md:flex absolute left-1/2 -translate-x-1/2`, `rgba(255,255,255,.2)` background, `backdrop-filter: blur(12px)`, 1px `rgba(255,255,255,.3)` border, fully rounded, padding 8px, gap 4px): buttons **Course** (`aria-current="page"`, full white text), then **Field Guides, Geology, Plans, Live Tour** (`rgba(255,255,255,.8)`, hover background `rgba(255,255,255,.2)` and white text, colour transitions .15s). All buttons: padding 6px 16px, fully rounded, 14px/20px weight 500, no wrapping.
- **Right group** (flex, gap 10px), in order:
  - **Language switch** (section 7).
  - **Sign Up** (`hidden md:block`): white background, `#111827` text, 14px/20px weight 600, padding 10px 24px, fully rounded, hover `#f3f4f6`.
  - **Hamburger** (`md:hidden`): 40×40 circle with the same glass style as the pill, white lucide `menu` icon (20px, stroke 2). `aria-label="Menu"`, `aria-expanded`, `aria-controls="menu"`. When open it swaps to the lucide `x` icon.
- **Mobile menu** (`#menu`, `hidden` until the hamburger opens it, never shown from `md`): fixed, z 99, top 72px, left and right 16px, flex column, gap 4px, padding 8px, radius 24px, background `rgba(20,16,14,.6)`, `backdrop-filter: blur(16px)`, 1px `rgba(255,255,255,.2)` border. It lists the five nav items (left-aligned, padding 12px 16px, radius 16px, 15px weight 500, `rgba(255,255,255,.8)`; hover and current item white text on `rgba(255,255,255,.12)`) and a full-width white **Sign Up** button.

## 6. Animations (on load)

```css
@keyframes heroReveal { 0%{opacity:0;transform:translateY(28px);filter:blur(12px)} 100%{opacity:1;transform:translateY(0);filter:blur(0)} }
@keyframes heroFadeUp { 0%{opacity:0;transform:translateY(20px)} 100%{opacity:1;transform:translateY(0)} }
@keyframes heroZoom { 0%{transform:scale(1.12)} 100%{transform:scale(1)} }
.hero-anim { opacity:0; animation-fill-mode:forwards; animation-timing-function:cubic-bezier(0.16,1,0.3,1); }
.hero-reveal { animation-name:heroReveal; animation-duration:1.1s; }
.hero-fade { animation-name:heroFadeUp; animation-duration:1s; }
.hero-zoom { animation:heroZoom 1.8s cubic-bezier(0.16,1,0.3,1) forwards; }
@media (prefers-reduced-motion: reduce){ .hero-anim,.hero-zoom{ animation:none; opacity:1; } }
```
Base image zooms out (Ken Burns), heading lines blur-rise at 0.25s and 0.42s, bottom-left paragraph fades up at 0.7s, bottom-right block at 0.85s. No scroll-reveal animations (the page is one screen). Hover effects are only those listed on the nav buttons, Sign Up and Start Digging.

## 7. Language (EN / 中文)

- The switch is a glass pill in the nav's right group, visible at every width: `role="group"`, `aria-label="Language"`, padding 3px, gap 2px, `rgba(255,255,255,.2)` background, `blur(12px)`, 1px `rgba(255,255,255,.3)` border, fully rounded. Two buttons `data-lang="en"` "EN" and `data-lang="zh"` "中文": 12px/16px weight 500, padding 6px 10px, fully rounded, `rgba(255,255,255,.8)`, hover white; the pressed one (`aria-pressed="true"`) is white background with `#111827` text.
- Default English. The choice is saved in `localStorage.lang` (reads and writes in try/catch) and restored on load. Switching sets `<html lang>` to `en` / `zh-CN`, the document title, and every element's text from `data-t` (English key) and aria-label from `data-ta`. `t(s)` returns `ZH[s] ?? s` in Chinese. The brand name "Lithos" is not translated.
- Chinese typography: heading line 1 uses Noto Serif SC 500, upright (no faux italic), letter-spacing 0; line 2 Noto Sans SC with letter-spacing 0.02em and no negative margin; h1 line-height 1.2; heading size 40px, 60px from `sm`, 76px from `md`; root and wordmark letter-spacing 0.
- Title: "Lithos · Layers hold tales of time".

The Chinese dictionary must be exactly this:

```json
{
  "Lithos · Layers hold tales of time": "Lithos · 岩层深处，藏着时间的故事",
  "Lithos home": "Lithos 首页",
  "Course": "课程",
  "Field Guides": "野外指南",
  "Geology": "地质学",
  "Plans": "价格方案",
  "Live Tour": "实景导览",
  "Sign Up": "注册",
  "Language": "语言",
  "Menu": "菜单",
  "Layers hold": "岩层深处",
  "tales of time": "藏着时间的故事",
  "Every layer of sediment records a chapter of our planet, from ancient seabeds to drifting ash, layered across millions of years beneath us.": "每一层沉积物都记下了地球的一个篇章：从远古海床到飘落的火山灰，在我们脚下层层堆积了数百万年。",
  "Our interactive maps let you peel back the crust to trace how stones, fossils, and deep time combine to shape the ground beneath your feet.": "我们的交互地图让你一层层揭开地壳，看清岩石、化石和漫长的地质年代如何一起塑造你脚下的土地。",
  "Start Digging": "开始挖掘"
}
```

## 8. Responsiveness

- Heading scales 48px → 72px (`sm`) → 96px (`md`).
- Center nav pill and desktop Sign Up are hidden below `md`; the hamburger and mobile menu exist only below `md`.
- Bottom-left paragraph is hidden below `sm`; the bottom-right block is full-width on mobile (20px side insets, 40px from bottom) and right-anchored from `sm` (96px from bottom).
- `100dvh` keeps mobile browser chrome from clipping the section. No horizontal scroll at 390px.

## Design Constraints

- Only one accent colour: the orange `#e8702a` on Start Digging. Everything else is white, white at reduced opacity, or black.
- No extra sections below the hero, no cards, no gradients over the images.
- No drop shadows except the orange glow on the Start Digging hover.
- The reveal is only the soft spotlight; no click-to-toggle, no hard-edged circle, no cursor replacement.
