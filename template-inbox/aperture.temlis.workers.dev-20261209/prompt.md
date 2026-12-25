# Prompt: Halftone "Framed by Lightcatchers" portrait studio site

Build a full-page **marketing site for a fictional portrait photography atelier, Halftone**. The first screen is a full-bleed looping portrait video with a two-row condensed cream headline set edge to edge at the bottom, opened by a black diamond-shaped opening that rotates and widens to reveal the page. Scrolling pins the first screen for 3.5 viewport heights: the video's frame folds into a small rotated square in the middle of a black "about" spread, then two half-width portrait panels wipe in and a split statement rises over them. Below come a paper-grey services block, a full-bleed "works" stage where hovering a project name swaps the photo through a diamond iris, a client quote with a scrubbed "True [photo] Words" band, and a closing block whose studio photo opens in horizontal bands under a glass contact form and a giant wordmark. Use React with Tailwind CSS v4, motion/react for the reveal animations, lucide-react (no icons are needed in this design) and lenis 1.1.13 for smooth scrolling. Images and video are listed with exact URLs below. Fonts come from Google Fonts: Anton 400 (display), Inter 500 / 600 (text), Playfair Display 500 (logo), plus ZCOOL QingKe HuangYou and Noto Sans SC 500 / 600 for Chinese. The page has an EN / 中文 switch (English by default).

## Scene and scale

- Page background `#000000`; three paper sections use `#f0efed`.
- Reference viewport 1440×900. Backgrounds, photos and video are full-bleed at every width. Content is capped at a 1440px layout: the unit `--vw: min(1vw, 14.4px)` stops growing past 1440, horizontal padding is `--pad: max(16px, 3.6·--vw)` (52px at 1440), and `.px-pad` centers a 1336px content column on wider screens (`padding-inline: max(var(--pad), (100% − 1336px) / 2)`).
- Desktop sizes are multiples of `--vw`, written as `calc(var(--vw)*n)` (Tailwind `text-[length:calc(var(--vw)*15.83)]`): 228px headline = 15.83, 96px = 6.67, 120px = 8.33, 72px = 5, 200px = 13.9, 48px = 3.33, 235px = 16.3, 386px = 26.8 (values at 1440). They scale down with the window and stop at 1440. Phone-only sizes stay in plain vw.
- Vertical rhythm: blocks use `py-[52px]` (52px top and bottom).

## Global styles

`index.css`:

```css
@import url("https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@500;600&family=Playfair+Display:wght@500&family=ZCOOL+QingKe+HuangYou&family=Noto+Sans+SC:wght@500;600&display=swap");
@import "tailwindcss";

@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Anton", "ZCOOL QingKe HuangYou", Impact, sans-serif;
  --font-serif: "Playfair Display", Georgia, serif;
  --color-ink: #131313;
  --color-cream: #fceece;
  --color-paper: #f0efed;
  --color-muted: #676767;
  --color-fog: #d5d5d5;
  --color-rule: #d9d9d9;
}

html { background: #000; color: #fceece; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html.lenis, html.lenis body { height: auto; }
.lenis.lenis-smooth { scroll-behavior: auto !important; }
:root { --vw: min(1vw, 14.4px); --pad: max(16px, calc(var(--vw) * 3.6)); }
.px-pad { padding-left: max(var(--pad), calc((100% - 1336px) / 2)); padding-right: max(var(--pad), calc((100% - 1336px) / 2)); }

/* text styles */
.t-small { font-family: Inter, "Noto Sans SC", sans-serif; font-size: 14px; line-height: 1.43; font-weight: 600; letter-spacing: -0.04em; text-transform: uppercase; }
.t-display { font-family: Anton, "ZCOOL QingKe HuangYou", Impact, sans-serif; font-weight: 400; line-height: 1; letter-spacing: -0.02em; text-transform: uppercase; }
html[lang="zh-CN"] [class*="tracking-"], html[lang="zh-CN"] .t-small, html[lang="zh-CN"] .t-display { letter-spacing: 0; }
html[lang="zh-CN"] .t-display { line-height: 1.12; }
html[lang="zh-CN"] .wordmark { letter-spacing: -0.02em; line-height: 1; }

/* links and buttons */
.ulink { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 3px; transition: opacity .2s ease; }
.ulink:hover { opacity: .6; }
.btn-cream { display: inline-flex; height: 44px; align-items: center; justify-content: center; padding: 0 24px; background: #fceece; color: #131313; transition: background-color .2s ease; }
.btn-cream:hover { background: #ffffff; }
.lang-btn { padding: 2px 6px; opacity: .55; transition: opacity .2s ease; }
.lang-btn[aria-pressed="true"] { opacity: 1; text-decoration: underline; text-underline-offset: 3px; }

/* split letters: every letter of a split word is its own inline-block */
.ch { display: inline-block; white-space: pre; transform-origin: 0% 100%; }
.clip-row { clip-path: inset(-0.3em -100vw 0 -100vw); }
.mask { clip-path: inset(-0.3em -100vw 0 -100vw); }

/* glass form */
.glass { background: rgba(0,0,0,.12); backdrop-filter: blur(15px); -webkit-backdrop-filter: blur(15px); }
.field { width: 100%; background: transparent; border: 0; border-bottom: 1px solid #d9d9d9; padding: 17px 0 6px; font: 500 14px/1.43 Inter, "Noto Sans SC", sans-serif; letter-spacing: -0.04em; color: #fff; outline: none; border-radius: 0; }
.field::placeholder { color: rgba(255,255,255,.5); text-transform: uppercase; }
.field:focus { border-bottom-color: #fceece; }
```

Fit rule (used by the hero headline and the footer wordmark): after fonts load, on resize and on language change, reset the element's font-size to its class value, measure the target line's width, and set `font-size = min(base × max, base × availableWidth / lineWidth)`. The hero uses max 1.1 and measures its second row; the wordmark uses max 1.05 and measures its word (an `inline-block whitespace-nowrap` span).

## Navigation

- **Layout:** `<header className="absolute inset-x-0 top-0 z-50 text-white">` with `<nav className="px-pad relative flex flex-wrap items-center justify-between py-3 md:h-14 md:py-0">`. At ≥ md five items sit on one 56px row, spread by `justify-between`: About, Services, the logo (absolutely centered with `md:absolute md:left-1/2 md:-translate-x-1/2`), Works, and a group of Contact + the language switch (`flex items-center gap-4`).
- **Style:** transparent, no background, no blur, no border.
- **Content:**
  - Links "About · Services · Works · Contact": `.ulink .t-small py-3` (Inter 600, 14px, uppercase, tracking −0.04em, white, 1px underline offset 3px; hover opacity 0.6 over 200ms).
  - Logo: a 12px diamond `<svg width="12" height="12" viewBox="0 0 12 12"><path d="M6 0 12 6 6 12 0 6Z" fill="currentColor"/></svg>` followed by "Halftone" in Playfair Display 500, `text-[26.67px] leading-[1.2] tracking-[-0.05em]`, gap 8px, aria-label "Halftone home".
  - Language switch: `<div role="group" aria-label="Language" className="t-small flex items-center">` with `<button data-lang="en" className="lang-btn">EN</button><span className="opacity-40">/</span><button data-lang="zh" className="lang-btn">中文</button>`.
- **Motion:** each nav item fades in (opacity 0 → 1, 0.8s, `cubic-bezier(.215,.61,.355,1)`) at 0.80s, 0.85s, 0.90s, 0.95s, 1.00s after load. No hover beyond the link opacity.

## Intro (pinned stage: Hero → About → Statement)

Structure: `<div id="intro" className="relative md:h-[450vh]">` containing `<div className="md:sticky md:top-0 md:h-screen md:overflow-hidden">` with three `<section>`s in this DOM order: Hero, About, Statement. At ≥ md (and motion allowed) all three are `absolute inset-0` layers stacked About `z-10`, Hero `z-20`, Statement `z-30`. Below md, or with reduced motion, they are ordinary stacked blocks in DOM order with no pin.

### Hero

- **Layout:** `relative h-[100svh] md:h-screen overflow-hidden`. Video layer `absolute inset-x-0 top-0 h-[62%] md:h-full overflow-hidden` (on phones the video fills the top 62 % and the bottom is black). Text block `px-pad absolute inset-x-0 bottom-0 pb-10`.
- **Style:** no overlay, no gradient over the video.
- **Content:**
  - Video (must be exactly this URL): `https://videos.pexels.com/video-files/8328452/8328452-hd_1920_1080_25fps.mp4`, poster `https://images.pexels.com/videos/8328452/pexels-photo-8328452.jpeg?auto=compress&w=1600`, `autoPlay muted loop playsInline`, `h-full w-full object-cover`.
  - Labels row "Portrait" (left) / "Atelier" (right): `.t-small flex justify-between text-cream`, directly above the headline.
  - Headline `<h1>` "Framed by / Lightcatchers": `.t-display text-[length:calc(var(--vw)*15.67)] md:text-[length:calc(var(--vw)*15.83)] text-cream` (Anton 400, 228px at 1440, leading 1, tracking −0.02em, `#fceece`). Row 1 is `flex justify-between` with "Framed" at the left edge and "by" at the right edge; row 2 is the single word "Lightcatchers" fitted to the full content width (fit rule, max 1.1). Each row has `.clip-row`. Each word is split into `.ch` letters.
- **Motion:** opening sequence in Load; scroll choreography in Interaction.

### About

- **Layout:** `bg-black px-pad flex flex-col gap-10 py-24 md:flex-row md:items-center md:justify-between md:py-0`. Two columns, each `max-w-[calc(var(--vw)*29.8)]` (429px at 1440); on phones a 40vw rotated-square photo sits between them.
- **Content (left column):** label row "About" / "Atelier" (`.t-small mb-3 flex justify-between`); heading "Slow Process" (`.t-display text-[44px] md:text-[length:calc(var(--vw)*6.67)]`, cream); paragraph `.t-small mt-6` "Halftone is a two-room portrait atelier built around window light, quiet direction and patient edits for people who want to look like themselves."
- **Content (right column):** label row "Method" / "Atelier"; heading "Honest Frames"; paragraph "Every sitting is planned around you, from wardrobe and posture to pace, so the lens stops feeling like a stranger in the room."
- **Phone-only diamond:** `mx-auto aspect-square w-[calc(var(--vw)*40)] rotate-45 overflow-hidden md:hidden` holding `https://images.pexels.com/photos/7408085/pexels-photo-7408085.jpeg?auto=compress&cs=tinysrgb&w=800` rotated back (`-rotate-45 scale-150 object-cover`).
- **Motion:** scroll-driven, see Interaction.

### Statement

- **Layout:** `relative grid md:grid-cols-2`. Two halves, each `relative overflow-hidden bg-rule h-[85svh] md:h-auto` (full stage height at ≥ md). Heading `<h2>` is `px-pad t-display pointer-events-none absolute inset-x-0 top-[134px] max-md:top-10 text-[length:calc(var(--vw)*9)] md:text-[length:calc(var(--vw)*6.67)] text-cream`.
- **Content:**
  - Left photo (must be exactly this URL): `https://images.pexels.com/photos/30743729/pexels-photo-30743729.jpeg?auto=compress&cs=tinysrgb&w=1400`, alt "Portrait of a man with a moustache in low warm light".
  - Right photo: `https://images.pexels.com/photos/32321525/pexels-photo-32321525.jpeg?auto=compress&cs=tinysrgb&w=1400`, alt "Young man with crossed arms against a grey wall".
  - Both photos `absolute inset-0 h-full w-full object-cover`, each with a black dim layer `absolute inset-0 bg-black` whose opacity is driven by scroll (starts at 0).
  - CTA per half, centered 48px above the bottom (`absolute inset-x-0 bottom-12 flex justify-center`): "View Works" (left, `#works`) and "Our Services" (right, `#services`), class `.btn-cream .t-small` (44px tall, 24px side padding, square corners, `#fceece` on `#131313` text, hover background `#ffffff` 200ms).
  - Heading in two `.clip-row flex items-start justify-between` rows. Row 1: "We" · "Frame" with a `.t-small mt-1` label "Halftone" right after it (gap 12px) · "Portraits". Row 2: "That Feel" · "Like" · "Yourself.".
- **Motion:** see Interaction (wipe, rise, dim, parallax).

## Services

- **Layout:** `<section id="services" className="bg-paper py-[52px] text-black">` with one inner `<div className="px-pad">`. Order: heading; lead paragraph `mt-10`, right-aligned block `md:ml-auto md:w-[calc(var(--vw)*29.8)]`; list `<ul className="mt-16 grid gap-10 md:mt-44 md:w-[calc(var(--vw)*53.4)] md:grid-cols-3">`.
- **Content:**
  - Heading "Every · Frame · Matters": `.t-display flex justify-between text-[44px] md:text-[length:calc(var(--vw)*8.33)]` (120px at 1440, black), three words spread to both edges, each split into `.ch` letters.
  - Lead `.t-small text-muted`: "We plan each sitting around you: wardrobe, light, posture and pace, so the camera stops feeling like a stranger and the frame starts to feel like home."
  - Three items, each a row `flex items-start justify-between gap-3` with a name (`.t-display text-[24px] md:text-[28px]`, black) and a number (`.t-small text-muted`), then `.t-small mt-2 text-muted` copy:
    - "Guided Posing" 01: "Small cues that keep you relaxed from the first frame to the last."
    - "Shaped Light" 02: "Soft directional light built for faces, never flat and never harsh."
    - "Honest Retouch" 03: "Gentle edits that keep skin, lines and character intact."
- **Motion:** when the heading's top crosses 90 % of the viewport, its letters stretch up: from `translateY(30%) scaleY(.2)` (origin bottom-left) to none, 1s `cubic-bezier(.22,1,.36,1)`, 0.05s stagger left to right. The lead fades up (opacity 0 → 1, y 24 → 0, 0.8s `cubic-bezier(.215,.61,.355,1)`, delay 0.2s). The three items fade up the same way with 0.08s stagger. Once only.

## Works

- **Layout:** `<section id="works" className="relative h-screen min-h-[640px] overflow-hidden bg-black py-[52px] text-cream">`. A photo stage `absolute inset-0` holds six stacked photos (`absolute inset-0 h-full w-full object-cover`, only the active one visible) and a scrim `absolute inset-0` of `rgba(0,0,0,.35)` (opacity 0). The project list sits top-right (`px-pad relative flex justify-end`); the title sits at the bottom (`px-pad t-display absolute inset-x-0 bottom-[52px]`).
- **Content:**
  - Photos in list order (must be exactly these URLs, each `?auto=compress&cs=tinysrgb&w=1920`): `https://images.pexels.com/photos/37105847/pexels-photo-37105847.jpeg`, `https://images.pexels.com/photos/16762656/pexels-photo-16762656.jpeg`, `https://images.pexels.com/photos/16577924/pexels-photo-16577924.jpeg`, `https://images.pexels.com/photos/12865900/pexels-photo-12865900.jpeg`, `https://images.pexels.com/photos/39849785/pexels-photo-39849785.jpeg`, `https://images.pexels.com/photos/33681512/pexels-photo-33681512.jpeg`.
  - List `t-display text-right text-[40px] md:text-[length:calc(var(--vw)*5)]` (72px at 1440, leading 1): "Quiet Hours · Salt & Silver · Low Light · The Long Look · North Window · Half Shadow". Each name is a link holding two stacked copies (`inline-grid overflow-hidden`, second copy starts at `translateY(100%)`). Resting state: item 3 "Low Light" is active (opacity 1, its photo shown); the others are at opacity 0.5.
  - Marker: a 24×24 `#fceece` square, 20px left of the active name, vertically centered on it.
  - Title: block with `text-justify [text-align-last:justify] text-[length:calc(var(--vw)*18)] md:text-[length:calc(var(--vw)*13.9)]` (200px at 1440) holding two `inline-flex items-start gap-4` groups: "Recent" + `.t-small mt-2` "Since 2017", and "Frames" + `.t-small mt-2` "(120+)". "Recent" and "Frames" are split into letters.
- **Motion:**
  - Enter (section top at 90 % of the viewport, once): the stage flashes and settles: keyframes over 1.2s `cubic-bezier(.77,0,.175,1)`: 0 % `filter: brightness(.12); transform: translateY(-40px) scale(1.1)`, 4 % `brightness(1.3)`, 100 % `brightness(1)` and no transform. The marker scales 0 → 1 (0.4s `cubic-bezier(.215,.61,.355,1)`, delay 1.1s). Title letters slide in from `translateX(100vw)` to 0, 1s `cubic-bezier(.165,.84,.44,1)`, delays spread evenly from 0.15s to 0.35s.
  - Hover: see Interaction.

## Client notes

- **Layout:** `<section id="notes" className="bg-paper overflow-hidden py-[52px] text-black">` with an inner `<div className="px-pad">`. A `md:grid md:grid-cols-12 gap-x-6` row: label in `md:col-span-4`, quote figure in `md:col-span-5 md:col-start-5`. Then the band `mt-[100px] flex items-center justify-center`.
- **Content:**
  - Label "Client Notes": `.t-small` black.
  - Quote: `.t-display text-[32px] md:w-[calc(var(--vw)*40.7)] md:text-[length:calc(var(--vw)*3.33)]` (48px at 1440), black: "“They turned a nervous afternoon into an easy one. The photos look like us on our best day, not like strangers in good lighting.”"
  - Author: `.t-small mt-8 text-muted` "Mara Ellison".
  - Band (aria-hidden): `.t-display text-[length:calc(var(--vw)*16.3)] text-fog` (235px, `#d5d5d5`): "True", a photo `h-[1em] object-cover` from `https://images.pexels.com/photos/7408085/pexels-photo-7408085.jpeg?auto=compress&cs=tinysrgb&w=900`, "Words".
- **Motion:** quote and author each sit in a `.mask` wrapper and rise from `translateY(110%)` to 0, 0.8s `cubic-bezier(.625,.05,0,1)`, when the figure enters. The band photo's width is scrubbed at ≥ md: progress p goes 0 → 1 as the band's top moves from 95 % of the viewport to the point where its center is at 65 %; photo `width = calc(var(--vw) * 24.7p)`, `opacity = p`. Because the band is a centered flex row, the two words start touching and are pushed apart as the photo grows. Below md the photo is a static `calc(var(--vw) * 24.7)`.

## Closing (contact + footer)

- **Layout:** `<div id="closing" className="relative overflow-hidden bg-black py-[52px] text-cream">` holding the photo (`absolute inset-0 h-full w-full object-cover`), then `<section id="contact" className="px-pad relative flex flex-col items-center">`, then `<footer className="px-pad relative mt-[60px]">`.
- **Content:**
  - Photo (must be exactly this URL): `https://images.pexels.com/photos/696407/pexels-photo-696407.jpeg?auto=compress&cs=tinysrgb&w=1920`.
  - Title `<h2>`: `.t-display w-max max-w-full whitespace-nowrap text-center text-[length:calc(var(--vw)*11)] md:text-[length:calc(var(--vw)*6.67)]` (96px at 1440). Row 1 is `flex justify-center gap-[0.5em]` with two groups, each `relative pr-[110px]` (no padding below md): "Step Into" with a `.t-small absolute right-0 top-1` label "Halftone", and "The Light" with label "Open Dates" (labels hidden below md). Row 2: "This Season?". Each row sits in a `.mask` wrapper.
  - Form: `glass mt-[70px] flex w-full max-w-[340px] flex-col gap-4 p-6`, `noValidate`. Two labels in Anton 24px white, leading 1: "Email*" with `<input className="field" type="email" required placeholder="you@example.com">` and "Message*" with `<input className="field" required placeholder="Tell us about your sitting">`. Submit `.btn-cream .t-small mt-6 w-full` "Send Inquiry". Status line `.t-small min-h-[20px] text-cream`, `aria-live="polite"`. On submit: if a field is empty or invalid, set `aria-invalid` on it, focus the first one and show "Please add your email and a short message."; otherwise reset and show "Thank you. We will reply within two days."
  - Footer nav "About · Services · Works · Notes · Contact": `flex justify-between text-white`, links `.ulink .t-small py-3`.
  - Wordmark: `<p className="wordmark t-display text-center text-[length:calc(var(--vw)*26.8)] leading-none">` with `<span className="inline-block whitespace-nowrap">Halftone</span>` split into letters, fitted to the content width (max 1.05). It stays "Halftone" in Chinese.
- **Motion:**
  - Photo bands: when the block's top passes 85 % of the viewport, the photo's `clip-path` opens as 30 horizontal bands (12 below md). Band i (0 = top) centered at `(i + .5)/n·100 %` grows its half-height from 0 to `50/n %` (plus 0.05 % overlap) over 0.5s with ease-out cubic; bands start from the bottom one upward, 20 ms apart. The clip is a single `polygon()` of all open bands; before any band opens the clip is `polygon(0 0, 0 0, 0 0)`; after the last band finishes remove the clip.
  - Title rows rise from `translateY(110%)`, 0.8s `cubic-bezier(.625,.05,0,1)`, 0.08s between rows.
  - Form: opacity 0 → 1 and y 30 → 0, 1s `cubic-bezier(.16,1,.3,1)` when it enters.
  - Wordmark letters: from `opacity: 0; transform: scale(10) translateX((i − mid) × 50 %); filter: blur(10px)` to normal, each 0.5s `cubic-bezier(.77,0,.175,1)`, delays spread evenly from 0 to 0.7s, when the wordmark enters.

## Interaction

**Smooth scroll.** `new Lenis({ lerp: 0.1 })` driven by `requestAnimationFrame`. Disabled with reduced motion.

**Pinned intro (≥ md, motion allowed).** Let `span = intro.offsetHeight − innerHeight` and `t = clamp(−intro.top / span, 0, 1) × 3.5`, computed every frame. W, H = viewport, `L = min(W, 1440)`, `D = 0.098·L` (sets the target diamond size; 141px at 1440). With `easeOut(x) = 1 − (1 − x)²`:
- Hero frame: `shape = easeOut(clamp(t / 0.8))`, `size = clamp(t / 2)`. `r = (min(W, H) / 2) × (D / min(W, H))^size`. The hero's `clip-path: polygon()` interpolates by `shape` from the corners (−1,−1), (W+1,−1), (W+1,H+1), (−1,H+1) to the diamond points (W/2, H/2 − r), (W/2 + r, H/2), (W/2, H/2 + r), (W/2 − r, H/2).
- Hero video: `transform: scale(k)`, `k = max(1.58·D / W, 1.02·D / H)^size`.
- Labels and the row-1 words slide outward: left items `translateX(−s)`, right items `translateX(s)`, `s = clamp(t / 0.8) × 0.0694·L`. Labels fade: `opacity = 1 − clamp(t / 0.44)`.
- Headline letters collapse from the row edges inward: for letter j in a row of n, `edge = min(j, n − 1 − j) / ((n − 1) / 2)`, `p = clamp((t − 0.13·edge) / 0.2)`, `transform: translateY(p·30 %) scaleY(1 − p)`.
- About: column opacity `clamp((t − 0.28) / 0.5)`; left column `translateX(−(1 − size)·0.0694·L)`, right column `translateX(+(1 − size)·0.0694·L)`, so they converge while the diamond shrinks.
- Statement wipe: `wipe = 1 − clamp((t − 2.1) / 0.8)`; left half `clip-path: inset(0 0 calc(wipe·100%) 0)` (opens top to bottom), right half `clip-path: inset(calc(wipe·100%) 0 0 0)` (opens bottom to top).
- Statement rise: when t ≥ 2.7 add an "on" state, removed below 2.7. Heading words go from `opacity 0; translateY(100%)` to visible, 0.6s `cubic-bezier(.645,.045,.355,1)`, row 2 delayed 0.05s; CTAs fade in 0.5s `cubic-bezier(.455,.03,.515,.955)` after 0.1s. Reversing runs the same transitions back.
- After the pin, over the next 100vh of scroll (`after = clamp((scrollY − (intro.offsetTop + span)) / H)`): both dim layers reach `opacity = after × 0.6` and both photos `translateY(after × 25 %)`.

**Works hover** (fine pointer with hover only). Entering a list item adds a "hovering" state to the section: the scrim goes to opacity 1 (0.4s `cubic-bezier(.25,.46,.45,.94)`), non-active items drop to opacity 0.3, the marker scales to 1.5 and moves to the hovered row (top transition 0.35s `cubic-bezier(.215,.61,.355,1)`), and the hovered name rolls: first copy to `translateY(−100%)`, second copy to 0, 0.5s `cubic-bezier(.19,1,.22,1)`. The hovered item's photo is placed on top (incrementing z-index) and revealed by a diamond iris centered on the marker: `clip-path: polygon(x y−R, x+R y, x y+R, x−R y)` with R growing from 0 to the farthest-corner Manhattan distance + 2px over 600ms (ease-out cubic), while the photo scales 1.06 → 1 over 0.9s; after the iris completes the clip is removed and the other photos are hidden. Leaving the list returns to the resting item 3 the same way. On touch devices a tap activates an item.

## Load

- 0 ms: a fixed black layer covers the page (`fixed inset-0 z-[80] pointer-events-none overflow-hidden`). Inside it a centered element of size 0×0 with `box-shadow: 0 0 0 200vmax #000` and `transform: translate(−50%, −50%) rotate(45deg)` forms a diamond hole. Over 1.8s `cubic-bezier(.215,.61,.355,1)` it animates to `width: 100vh; height: 100vw; rotate(90deg)`, so the hole turns from a 45° diamond into a rectangle exactly covering the viewport. Remove the layer at 1.9s.
- 0 ms: the hero video "develops": from `filter: brightness(2.1) contrast(.45) saturate(.35); scale: 1.3` to none, 1.6s `cubic-bezier(.455,.03,.515,.955)`.
- 150 ms: headline letters stretch up from `translateY(30%) scaleY(.2)` (origin bottom-left) to none, 1s `cubic-bezier(.22,1,.36,1)`, 50 ms apart. Row 1 runs left to right; row 2 runs right to left.
- 800–1000 ms: nav items and the label row fade in (see Navigation; labels at 0.95s).

## Responsive

Below 768px (390×844 reference):
- Nav: logo row on top, centered (`order-1 w-full`), language switch absolute at the top-right (`right: var(--pad); top: 18px`), the four links in a spread row below.
- Intro is not pinned: Hero (video top 62 %, headline 15.67vw with labels at the bottom), then About (columns stacked, phone-only diamond photo between them, `py-24`), then the two statement halves stacked at 85svh each with the heading over the first one (`top-10`, 9vw). The scroll formulas do not run.
- Services: heading 44px; list one column, `mt-16`. Works: list 40px, title 18vw. Notes: label and quote stacked, quote 32px. Closing: title 11vw without the side labels; form full width up to 340px.
- No horizontal scrolling (`overflow-x: clip`).

## Language (EN / 中文)

- Switch as described in Navigation, visible at 1440 and 390. Default `en`. The choice is stored in `localStorage.lang` (read and write wrapped in try/catch) and mirrored to `<html lang>` (`en` / `zh-CN`).
- One dictionary keyed by the English text. `t(s) => lang === "zh" ? ZH[s] ?? s : s`. Every visible string, alt text, placeholder and aria-label goes through `t()`. Split words are split after translation, so Chinese splits into characters. The Services heading's middle word looks up the key "Frame (services)". Brand "Halftone", "Mara Ellison", "EN", "(120+)" and the placeholder "you@example.com" stay as they are. The dictionary must be exactly this:

```json
{
 "Halftone · Portrait Atelier": "Halftone · 人像工作室",
 "About": "关于",
 "Services": "服务",
 "Works": "作品",
 "Contact": "联系",
 "Notes": "评价",
 "Halftone home": "Halftone 首页",
 "Language": "语言",
 "Main": "主导航",
 "Footer": "页脚导航",
 "Portrait": "人像",
 "Atelier": "工作室",
 "Method": "方法",
 "Framed": "追光人",
 "by": "定格",
 "Lightcatchers": "每一个你",
 "Slow Process": "慢慢来",
 "Honest Frames": "真实的画面",
 "Halftone is a two-room portrait atelier built around window light, quiet direction and patient edits for people who want to look like themselves.": "Halftone 是一间只有两个房间的人像工作室，靠窗光、轻声引导和耐心修图，为想拍出自己本来样子的人拍照。",
 "Every sitting is planned around you, from wardrobe and posture to pace, so the lens stops feeling like a stranger in the room.": "从服装、姿态到节奏，每次拍摄都围着你来安排，让镜头不再像屋里的陌生人。",
 "Portrait of a man with a moustache in low warm light": "暖色暗光下留着小胡子的男人肖像",
 "Young man with crossed arms against a grey wall": "灰墙前双臂交叉的年轻男人",
 "View Works": "看作品",
 "Our Services": "我们的服务",
 "We": "我们",
 "Frame": "拍下",
 "Portraits": "人像",
 "That Feel": "让你觉得",
 "Like": "这就是",
 "Yourself.": "自己。",
 "Every": "每一帧",
 "Frame (services)": "都很",
 "Matters": "要紧",
 "We plan each sitting around you: wardrobe, light, posture and pace, so the camera stops feeling like a stranger and the frame starts to feel like home.": "每次拍摄都围着你安排：服装、光线、姿态和节奏都提前想好，让相机不再陌生，让画面像在家里一样自在。",
 "Guided Posing": "姿态引导",
 "Small cues that keep you relaxed from the first frame to the last.": "一句句小提示，让你从第一张到最后一张都放松。",
 "Shaped Light": "塑形光线",
 "Soft directional light built for faces, never flat and never harsh.": "为脸打造的柔和方向光，不平，也不硬。",
 "Honest Retouch": "真实修图",
 "Gentle edits that keep skin, lines and character intact.": "下手很轻，皮肤纹理、细纹和个性都留着。",
 "Quiet Hours": "安静时刻",
 "Salt & Silver": "盐与银",
 "Low Light": "低光",
 "The Long Look": "长久凝视",
 "North Window": "北窗",
 "Half Shadow": "半影",
 "Recent": "近期",
 "Frames": "作品",
 "Since 2017": "始于 2017",
 "Client Notes": "客户评价",
 "“They turned a nervous afternoon into an easy one. The photos look like us on our best day, not like strangers in good lighting.”": "“紧张的一个下午，被他们变得轻松自在。照片里是状态最好的我们，而不是打了好光的陌生人。”",
 "True": "真心",
 "Words": "话",
 "Step Into": "走进",
 "The Light": "光里",
 "Open Dates": "可约档期",
 "This Season?": "就在这一季？",
 "Email*": "邮箱*",
 "Message*": "留言*",
 "you@example.com": "you@example.com",
 "Tell us about your sitting": "说说你想拍什么",
 "Send Inquiry": "发送咨询",
 "Please add your email and a short message.": "请填写邮箱和简短留言。",
 "Thank you. We will reply within two days.": "谢谢，我们会在两天内回复。"
}
```

## Reduced motion / fallback

With `prefers-reduced-motion: reduce`: no opening layer, no pin (the intro uses the stacked phone layout at every width), no Lenis, no letter or mask animations (everything starts in its final state), the closing photo has no clip, the band photo is a static `calc(var(--vw) * 24.7)`, and works photos swap instantly without the iris.

## Design constraints

- Use only these colors: `#000000`, `#fceece`, `#f0efed`, `#676767`, `#d5d5d5`, `#d9d9d9`, `#131313`, `#ffffff`, plus the `rgba(0,0,0,.12)` glass and `rgba(0,0,0,.35)` scrim. No other accent.
- No border-radius anywhere: buttons, photos, inputs and the form are square-cornered.
- No box-shadows (the opening hole's black spread is the only box-shadow and it is not visible as a shadow) and no gradients.
- Display type is only Anton 400 uppercase with tracking −0.02em; text is only Inter 600 14px uppercase (inputs Inter 500). No other sizes for small text.
- No icons, badges, cards or dividers. Do not add sections, buttons or copy that are not listed above.

## Acceptance check (1440×900)

- First screen: the portrait video fills the viewport; "FRAMED ⟷ BY" and "LIGHTCATCHERS" in cream Anton span the full 1336px content width at the bottom, the second row ending at the right padding; the nav row is 56px tall with the serif logo centered.
- On load a black diamond hole rotates from 45° to 90° and widens to the viewport in 1.8s while the video develops from washed-out to full color.
- Scrolling 1.6 viewport heights folds the video into a small diamond (about 141px across) centered between "SLOW PROCESS" and "HONEST FRAMES"; by 3.1 viewports the two portrait halves have wiped in and the statement words have risen; the stage releases after 3.5 viewports.
- Hovering "North Window" moves the cream marker to it, dims the other names and opens its photo through a diamond iris from the marker.
- The "True / Words" band words start together and part as the photo widens while scrolling.
- The closing photo opens in 30 horizontal bands from the bottom up; the "HALFTONE" wordmark spans the content width and its letters fly in from large and blurred.
- At 390×844: logo row, link row, video in the top 62 %, headline at the bottom; the intro is not pinned.
- Content: no real brands, logos or domains.
