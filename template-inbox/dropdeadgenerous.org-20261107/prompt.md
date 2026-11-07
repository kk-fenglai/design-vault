Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a one-page site for a micro-grant charity experiment: a highlighter-yellow hero with swapped pixel glyphs, giant uppercase statements, a pinned counter under scattered polaroids, and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Inter:wght@400;500;900&family=Silkscreen:wght@700&family=Jacquard+12&family=Noto+Sans+SC:wght@400;500;900&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-canvas: #f1f1f2;
  --color-ink: #2c2c2c;
  --color-sun: #fcff51;
  --color-iris: #9887ff;
  --color-mint: #55bd74;
  --color-smoke: #616161;
  --color-line: #d9d9d9;
  --color-heart: #ef2b2b;
}
html, body { overflow-x: clip; }
html { background: #f1f1f2; color: #2c2c2c; -webkit-font-smoothing: antialiased; }
body {
  background-color: #f1f1f2;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='164' height='164'%3E%3Cpath d='M80 80l4 4M84 80l-4 4' stroke='%23c4c4c8' stroke-width='1.3'/%3E%3C/svg%3E");
}
```

2. Custom CSS Effects (add all of this exactly to `index.css`):

2a. "Swapped glyphs" for the three display headlines (Hero, Invite window, Talks quote). Single letters are wrapped in spans: `.gl-px` swaps the letter to a bold pixel face, `.gl-bl` to a pixel blackletter face, `.gl-heavy` makes it Inter 900, `.gl-shift` splits the letter into two horizontally offset halves via pseudo-elements (`data-ch` holds the letter):
```css
.gl-px { font-family: "Silkscreen", "Noto Sans SC", monospace; font-weight: 700; font-size: .86em; line-height: 0; }
.gl-bl { font-family: "Jacquard 12", "Noto Sans SC", serif; font-size: 1.18em; line-height: 0; }
.gl-heavy { font-weight: 900; }
.gl-shift { position: relative; display: inline-block; -webkit-text-fill-color: transparent; }
.gl-shift::before, .gl-shift::after { content: attr(data-ch); position: absolute; left: 0; top: 0; -webkit-text-fill-color: currentColor; }
.gl-shift::before { clip-path: inset(0 0 52% 0); transform: translateX(-0.07em); }
.gl-shift::after { clip-path: inset(48% 0 0 0); transform: translateX(0.09em); }
```

2b. "Highlighter swipe" for the three highlighted words in the Statement (`--hl` is set inline per word). It is paused until the word enters the viewport, then the colour block grows from left to right:
```css
.hl { background-image: linear-gradient(transparent 0 8px, var(--hl) 8px calc(100% - 8px), transparent calc(100% - 8px) 100%); background-repeat: no-repeat; background-size: 0% 100%; padding: 0 8px; margin: 0 -2px; animation: hlSwipe 1.4s cubic-bezier(0.23, 1, 0.32, 1) both paused; }
.hl.in { animation-play-state: running; }
@keyframes hlSwipe { from { background-size: 0% 100%; } to { background-size: 100% 100%; } }
@media (max-width: 639px) { .hl { background-image: linear-gradient(transparent 0 2.8px, var(--hl) 2.8px calc(100% - 2.8px), transparent calc(100% - 2.8px) 100%); padding: 0 3px; } }
```

2c. Marquees and edge fade:
```css
.marquee-team { animation: slideThird 60s linear infinite; }
@keyframes slideThird { to { transform: translateX(-33.3333%); } }
.marquee-row { display: inline-block; white-space: nowrap; animation: slideHalf 80s linear infinite; }
.marquee-row.rev { animation-direction: reverse; animation-duration: 95s; }
@keyframes slideHalf { to { transform: translateX(-50%); } }
.fade-edges { -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 8%, #000 92%, transparent 100%); mask-image: linear-gradient(90deg, transparent 0, #000 8%, #000 92%, transparent 100%); }
```

2d. Pill-nav active states, language buttons, Chinese overrides and reduced motion:
```css
.nav-btn[data-active="grants"] { background: #fcff51; }
.nav-btn[data-active="talks"] { background: #9887ff; }
.nav-btn[data-active="dispatches"] { background: #55bd74; }
.lang-btn { height: 30px; padding: 0 10px; border-radius: 4px; font-size: 15px; color: #2c2c2c; background: #ffffff; transition: background-color .2s ease, color .2s ease; }
.lang-btn[aria-pressed="true"] { background: #2c2c2c; color: #ffffff; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .display-zh { line-height: 1.3; }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
  .hl { background-size: 100% 100%; }
}
```

3. Main App Structure (`App.tsx`):
- Render, in this order: the Mobile letter strip, a `<main className="relative">` holding sections 6–16 below, the fixed Pill nav (17) and the fixed Letter card (18).
- Background: only the `body` × pattern from section 1 (grey `#f1f1f2` with a small × every 164px). No external background images or videos.
- Every content section except the Hero is its own centred container with exactly `mx-auto w-[calc(100%-20px)] max-w-[1872px] max-sm:max-w-[480px]`; inside it, text sections use a single centred column `mx-auto w-full max-w-[655px] max-sm:px-[4px]`.
- Section labels (h2) all use `inline-block rounded-[2px] px-1 text-[18.08px] leading-[23.5px] tracking-[0.04em] uppercase` plus a colour: Grants `bg-sun`, Talks `bg-iris`, Field notes `bg-mint`, Our crew and Press `bg-smoke text-white`.
- Body copy in those sections: `text-[22px] font-medium leading-[24px] tracking-[-0.0175em] max-sm:text-[18px] max-sm:leading-[19.8px]`, paragraphs stacked with `space-y-6`.
- Media frames: `overflow-hidden rounded-[8px] border border-ink shadow-[0_0_4px_rgba(0,0,0,0.16)]`.
- Button family (all `h-[38px] rounded-[4px] text-[18px] shadow-[1px_1px_1px_rgba(0,0,0,0.25)]`):
  - White: `border border-line bg-white px-[13px] transition-colors duration-200 ease-[cubic-bezier(0.445,0.05,0.55,0.95)] hover:border-smoke hover:bg-ink hover:text-white`
  - Grey: `border border-line bg-smoke px-4 text-white transition-transform duration-200 hover:-translate-y-px`, with an 18px lucide icon and `gap-2`
  - Dark: `border border-ink bg-ink px-[13px] text-white transition-transform duration-200 hover:-translate-y-px`
- "Read more" chip (used in Field notes and Press): `<a className="inline-flex h-6 w-fit items-center gap-1 rounded-[2px] bg-canvas pl-1 text-[18px]">` with the text "Read more" and a `grid size-5 place-items-center rounded-[2.08px] bg-sun` box holding lucide `ArrowUpRight size={12} strokeWidth={2.5}`.

4. Images (all from Lorem Picsum, each must be exactly this URL):
- Grants still: `https://picsum.photos/id/129/655/819`
- Polaroids (in this order): `https://picsum.photos/id/64/360/450`, `https://picsum.photos/id/325/360/450`, `https://picsum.photos/id/832/940/700`, `https://picsum.photos/id/669/544/364`, `https://picsum.photos/id/838/356/428`, `https://picsum.photos/id/777/820/700`, `https://picsum.photos/id/633/320/380`, `https://picsum.photos/id/1012/328/220`, `https://picsum.photos/id/375/300/390`, `https://picsum.photos/id/177/400/500`, `https://picsum.photos/id/883/380/380`, `https://picsum.photos/id/646/460/344`
- Talks photo: `https://picsum.photos/id/692/1170/1040`; Talks side stack: `https://picsum.photos/id/504/368/368`
- Field notes photo: `https://picsum.photos/id/1062/1310/874`
- Crew portraits: `https://picsum.photos/id/1005/552/690`, `https://picsum.photos/id/1027/552/690`, `https://picsum.photos/id/65/552/690`, `https://picsum.photos/id/804/552/690`, `https://picsum.photos/id/1011/552/690`
- Press thumbnails: `https://picsum.photos/id/225/256/256`, `https://picsum.photos/id/239/256/256`, `https://picsum.photos/id/659/256/256`; Press side stack: `https://picsum.photos/id/742/368/368`
- Letter card: `https://picsum.photos/id/996/596/336`

5. Mobile letter strip (`<div>`, mobile only):
- Container: `sm:hidden flex h-8 items-center justify-between bg-white px-3 text-[13px]`
- Content: "Join our letter" as an underlined link (`underline underline-offset-2`, href `#letter`) followed by ". Weekly-ish."; on the right the language group (see section 19) with smaller buttons: `!h-6 !px-2 !text-[12px]`.
- Animation: none.

6. The Hero (`<section id="top">`):
- Container: `relative flex h-screen min-h-[640px] flex-col items-center justify-center bg-sun px-4 text-center`
- Animation: none on load, no scroll reveal, no hover (the headline is static).
- Content, wrapped in `<div className="-mt-[70px] max-sm:-mt-[40px]">`:
  - Headline `<div>` (not an h1): `display-zh text-[106px] leading-[1] tracking-[0.02em] uppercase max-sm:text-[40px]`. English, on two lines with a `<br>`: "Every [kin" + `<span className="gl-bl">d</span>` + "] " + `<span className="gl-px">a</span>` + "ct" / "finds an e" + `<span className="gl-heavy">c</span>` + `<span className="gl-shift" data-ch="H">h</span>` + "o". Chinese: "每一份" + `<span className="gl-heavy">善</span>` + "意，" / "都会有" + `<span className="gl-shift" data-ch="回">回</span>` + "响".
  - Sub line `<div>`: "Tracking what happens after people give" (`mt-[26px] text-[24px] tracking-[0.02em] uppercase max-sm:mt-5 max-sm:px-6 max-sm:text-[22px] max-sm:leading-[1.1]`).
  - Bottom fade: `pointer-events-none absolute inset-x-0 bottom-0 h-[10%] bg-gradient-to-b from-transparent to-canvas`.

7. The Statement (`<section id="about">`):
- Container: `mx-auto mt-16 w-[calc(100%-20px)] max-w-[1872px] px-[22px] max-sm:max-w-[480px] max-sm:px-[14px]`
- Content:
  - h1: "Passalong is an open-ended test of human kindness." (`max-w-[1120px] text-[80px] leading-[86px] tracking-[0.01em] uppercase max-sm:text-[28px] max-sm:leading-[28px]`)
  - h2 (same classes plus `mt-[86px] max-sm:mt-[28px]`): "We back small good ideas with" [link "$400 grants", href `#grants`, `--hl: #fcff51`] "→ study what follows → tell the story on" [link "stage", href `#talks`, `--hl: #9887ff`] "→ and write it all down in" [link "field notes", href `#dispatches`, `--hl: #55bd74`]. Each link has `className="hl"`.
- Animation: each `.hl` link gets the class `in` the first time it is in view or already above the viewport (`isIntersecting || boundingClientRect.top < 0`) (IntersectionObserver, `rootMargin: "0px 0px -80px 0px"`), which runs the 1.4s swipe from section 2b. No hover.

8. Grants (`<section id="grants">`):
- Container: `mx-auto w-[calc(100%-20px)] max-w-[1872px] py-[160px] max-sm:max-w-[480px] max-sm:pb-0 max-sm:pt-14`
- Content inside the 655px column:
  - Video-style window: `relative overflow-hidden rounded-[8px] border border-ink bg-white shadow-[0_0_4px_rgba(0,0,0,0.16)]`; title bar `flex h-9 items-center px-3 text-[16px]` reading "first_payout_day.mov"; the Grants still image `aspect-[0.8] w-full object-cover` (alt "Two friends on a bench looking out at the hills"); three decorative control tiles (spans, not buttons) in `absolute bottom-3 right-3 flex flex-col gap-2`, each `grid size-10 place-items-center rounded-[4px] border border-line text-ink`: `RotateCw` (`bg-white/80`), `Play` (`bg-sun`), `VolumeX` (`bg-white/80`), all size 18.
  - Label h2 "Grants" (`mt-10`, `bg-sun`).
  - Copy (`mt-5`), three paragraphs: "Passalong began with a question scribbled on a napkin: what happens if strangers simply trust each other with a little money? We suspect the answer is better than most people expect." / "We are giving away $400,000 as $400 grants to 1,000 people across the planet. Nobody has told us what they will do with it." / "We're betting it turns out well."
- Animation: none (no reveal, no hover).

9. Pinned counter + polaroid wall (`<section id="wall">`):
- Container: `relative mx-auto h-[2800px] w-[calc(100%-20px)] max-w-[1872px] max-sm:max-w-[480px]`
- Pinned layer: `sticky top-0 grid h-screen place-items-center text-center` holding two `<p>` in the same grid cell (`col-start-1 row-start-1 text-[80px] leading-[86px] tracking-[0.01em] uppercase max-sm:px-4 max-sm:text-[34px] max-sm:leading-[36px]`): `<span>412</span>` + " people funded" and "$" + `<span>235,200</span>` + " still to go". Scroll progress through the section = `-rect.top / (rect.height - innerHeight)`, clamped 0–1: below 0.5 show the first line (opacity 1, second 0), from 0.5 show the second. Switch instantly, no transition.
- Photo layer: `pointer-events-none absolute inset-0 z-10` with 12 polaroids scrolling past the pinned text. Each polaroid is a wrapper `absolute` + position + rotation, holding an `<img>` with `rounded-[8px] border-[5px] border-white object-cover outline outline-1 outline-ink` and a number tag `absolute bottom-2 right-[-12px] rounded-[2.08px] bg-white/25 px-1 text-[17px] text-white backdrop-blur-[10px]`. Positions (left / top / rotate / img aspect + width / mobile overrides / tag / alt):
  1. `left-[8%] top-[380px] -rotate-3` · `aspect-[0.8] w-[180px]` · `max-sm:left-[2%]`, img `max-sm:w-[150px]` · "#0130" · "Woman in sunglasses holding wild daisies"
  2. `left-[46%] top-[440px] rotate-[4deg]` · `aspect-[0.8] w-[180px]` · `max-sm:left-[40%]`, img `max-sm:w-[130px]` · "#0297" · "Barefoot walk through the woods in a white dress"
  3. `left-[54%] top-[270px] -rotate-2` · `aspect-[1.34] w-[470px]` · `max-sm:left-[48%] max-sm:top-[180px]`, img `max-sm:w-[190px]` · "#0285" · "Woman reading on a sunny afternoon"
  4. `left-[23%] top-[1080px] rotate-[3deg]` · `aspect-[1.5] w-[272px]` · `max-sm:left-[4%]`, img `max-sm:w-[180px]` · "#0025" · "Hiker in a knit hat and amber jacket"
  5. `left-[70%] top-[1075px] -rotate-[4deg]` · `aspect-[0.83] w-[178px]` · `max-sm:left-[58%]`, img `max-sm:w-[140px]` · "#0311" · "Mother and daughter hugging on a cobbled street"
  6. `left-[10%] top-[1520px] rotate-[2deg]` · `aspect-[1.17] w-[410px]` · `max-sm:left-[3%]`, img `max-sm:w-[220px]` · "#0260" · "Woman sitting on rocks at golden hour"
  7. `left-[60%] top-[1710px] -rotate-3` · `aspect-[0.84] w-[160px]` · `max-sm:left-[55%]`, img `max-sm:w-[140px]` · "#0183" · "Camper reading by the trees"
  8. `left-[21%] top-[2090px] rotate-[4deg]` · `aspect-[1.5] w-[164px]` · `max-sm:left-[8%]`, img `max-sm:w-[150px]` · "#0147" · "Two friends and a dog resting in tall grass"
  9. `left-[80%] top-[620px] rotate-[3deg]` · `aspect-[0.77] w-[150px]` · `max-sm:left-[66%] max-sm:top-[700px]`, img `max-sm:w-[110px]` · "#0402" · "Person in a hoodie among daisies"
  10. `left-[38%] top-[1960px] -rotate-2` · `aspect-[0.8] w-[200px]` · `max-sm:left-[40%] max-sm:top-[2200px]`, img `max-sm:w-[150px]` · "#0058" · "Backpacker overlooking a misty valley"
  11. `left-[78%] top-[2300px] rotate-[5deg]` · `aspect-square w-[190px]` · `max-sm:left-[60%] max-sm:top-[2480px]`, img `max-sm:w-[130px]` · "#0219" · "Traveller standing by a mountain lake"
  12. `left-[4%] top-[2480px] -rotate-[4deg]` · `aspect-[1.34] w-[230px]` · `max-sm:top-[2560px]`, img `max-sm:w-[170px]` · "#0366" · "Girl walking through a sunlit meadow"
- Three hand-drawn stickers in the same layer (inline SVG, `aria-hidden`), exactly:
  - Sun, `absolute left-[6%] top-[520px] w-[110px] -rotate-12 max-sm:hidden`: `<svg viewBox="0 0 100 100"><g stroke="#2c2c2c" stroke-width="3"><circle cx="50" cy="50" r="26" fill="#fcff51"/><path d="M50 8v12M50 80v12M8 50h12M80 50h12M20 20l9 9M71 71l9 9M80 20l-9 9M29 71l-9 9" stroke-linecap="round"/></g><circle cx="42" cy="46" r="3" fill="#2c2c2c"/><circle cx="58" cy="46" r="3" fill="#2c2c2c"/><path d="M40 57q10 9 20 0" fill="none" stroke="#2c2c2c" stroke-width="3" stroke-linecap="round"/></svg>`
  - Nested heart, `absolute left-[83%] top-[1010px] w-[96px] rotate-12 max-sm:left-[78%] max-sm:w-[70px]`: `<svg viewBox="0 0 100 100"><path d="M50 90S8 64 8 36a21 21 0 0 1 42-8 21 21 0 0 1 42 8c0 28-42 54-42 54z" fill="#9887ff" stroke="#2c2c2c" stroke-width="3"/><path d="M50 76S20 57 20 38a13 13 0 0 1 30-5 13 13 0 0 1 30 5c0 19-30 38-30 38z" fill="#55bd74"/><path d="M50 62S32 50 32 40a7 7 0 0 1 18-3 7 7 0 0 1 18 3c0 10-18 22-18 22z" fill="#fcff51"/></svg>`
  - Star, `absolute left-[19%] top-[2050px] w-[80px] -rotate-6 max-sm:hidden`: `<svg viewBox="0 0 100 100"><path d="M50 6l12 28 30 3-23 20 7 30-26-16-26 16 7-30L8 37l30-3z" fill="#55bd74" stroke="#2c2c2c" stroke-width="3" stroke-linejoin="round"/></svg>`
- Animation: only the scroll-driven line swap; polaroids are static (no transitions, no hover).

10. Invite window (`<section id="invite">`):
- Container: `mx-auto w-[calc(100%-20px)] max-w-[1872px] pb-[160px] pt-[70px] max-sm:max-w-[480px] max-sm:pb-[80px] max-sm:pt-10`
- Animation (scroll reveal, once): `initial={{ opacity: 0, y: 20, scale: 0.985 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, margin: "0px 0px -80px 0px" }} transition={{ duration: 0.42, ease: [0.19, 1, 0.22, 1] }}` on the `relative mx-auto max-w-[640px]` wrapper.
- Content:
  - Two stacked plates behind the window: `absolute inset-x-8 -bottom-6 h-24 rounded-b-[8px] border border-ink bg-sun` and `absolute inset-x-4 -bottom-3 h-24 rounded-b-[8px] border border-ink bg-sun` (empty divs).
  - Window: `relative overflow-hidden rounded-[8px] border border-ink bg-sun`; title bar `flex h-9 items-center bg-white px-3 text-[16px]` "Invite_Window_v2"; body `px-6 pb-14 pt-12 text-center max-sm:px-4 max-sm:pb-10 max-sm:pt-8`.
  - Headline `<div>`: `display-zh text-[64px] leading-[1] tracking-[0.02em] uppercase max-sm:text-[40px]`. English: "Y" + `<span className="gl-px">o</span>` + "ur turn t" + `<span className="gl-bl">o</span>` / "pass " + `<span className="gl-shift" data-ch="I">i</span>` + "t o" + `<span className="gl-px">n</span>`. Chinese: "轮到" + `<span className="gl-heavy">你</span>` + "，" / "把它" + `<span className="gl-shift" data-ch="传">传</span>` + "下去".
  - Heart, `mx-auto mt-12 w-[92px]`: `<svg viewBox="0 0 100 90"><path d="M50 86S4 58 4 28A23 23 0 0 1 50 16a23 23 0 0 1 46 12c0 30-46 58-46 58z" fill="#ef2b2b"/><ellipse cx="74" cy="26" rx="7" ry="11" transform="rotate(-30 74 26)" fill="#ffffff" opacity=".75"/></svg>`
  - Paragraph (`mx-auto mt-12 max-w-[420px] text-[22px] font-medium leading-[24px] tracking-[-0.0175em] max-sm:text-[18px] max-sm:leading-[20px]`): "Got an idea that $400 could set in motion? We'll stick with you from start to finish."
  - Buttons in `mx-auto mt-10 flex w-fit justify-center gap-2`: white "Browse funded ideas" (href `#dispatches`) and dark "Apply for a grant" (href `#letter`), both `max-sm:px-[10px] max-sm:text-[15px]`.

11. Talks (`<section id="talks">`):
- Container: `relative mx-auto w-[calc(100%-20px)] max-w-[1872px] pb-[80px] max-sm:max-w-[480px] max-sm:pb-0`
- Content inside the 655px column:
  - Label h2 "Talks" (`bg-iris`).
  - Copy (`mt-5`): "We bring the experiment into offices and conference halls, sharing what the grants have taught us about trust at work." / "Teams get a front-row view of a live experiment in giving: the surprises, the stumbles and the stories. Want the full rundown on sessions? There's a separate page for that."
  - Media frame `mt-10` with the Talks photo `aspect-[1.5] w-full object-cover` (alt "Crowd moving through a grand hall with tall arched windows").
  - Quote card `<blockquote>`: `display-zh mt-4 rounded-[8px] border border-ink bg-iris px-8 py-10 text-center text-[64px] leading-[1.02] tracking-[0.01em] text-white uppercase max-sm:px-4 max-sm:py-7 max-sm:text-[30px]`. English, three lines: "Every speaking f" + `<span className="gl-px">e</span>` + "e" / "goes back " + `<span className="gl-heavy">i</span>` + "nto" / "gr" + `<span className="gl-shift" data-ch="A">a</span>` + "nts". Chinese: "每一笔" + `<span className="gl-heavy">演讲</span>` + "费，" / "都回到" + `<span className="gl-shift" data-ch="资">资</span>` + "助里".
  - Grey button "Book a talk" with lucide `Mic`, in `mt-6 flex justify-center`.
- Side stack (desktop only): `absolute left-[60px] top-[52%] hidden size-[184px] lg:block`, three copies of the Talks side-stack image, `absolute size-[164px] rounded-[4px] border border-ink object-cover grayscale`, at `left-0 top-0`, `left-[10px] top-[10px]`, `left-[20px] top-[20px]`.
- Animation: none except the grey button hover.

12. Field notes (`<section id="dispatches">`):
- Container: `mx-auto w-[calc(100%-20px)] max-w-[1872px] py-[80px] max-sm:max-w-[480px] max-sm:pb-0 max-sm:pt-16`
- Content inside the 655px column:
  - Intro `<div>`: label h2 "Field notes" (`bg-mint`) + `<p className="mt-5 …body copy…">` "Our newsletter is where we think out loud about what the grants are teaching us, week by week."
  - Media frame `mt-10` with the Field notes photo `aspect-[1.5] w-full object-cover` (alt "A pug wrapped in a blanket on the bed").
  - Three `<article>` in `mt-10 space-y-4`. Each: tag `inline-block bg-mint px-1 text-[18px] tracking-[0.04em] uppercase` "Field notes", then card `border border-line bg-white px-[10px] pb-2 pt-4` (square corners) with a title `<p className="text-[18px] leading-[23.5px]">`, an excerpt `<blockquote className="text-[18px] leading-[23.5px] text-smoke">` and a footer `mt-4 grid grid-cols-2 items-center`: Read more chip (href `#letter`) + `<span className="text-right text-[14px] text-smoke">`.
    1. "Why are so many grantees night owls?" / "And what late-night habits might reveal about the people who choose to give." / "4 min read"
    2. "A $400 picnic that fed an entire street" / "Grantee #0174 planned lunch for twelve neighbours. Ninety turned up, and nobody went home hungry." / "6 min read"
    3. "Twelve months, one experiment" / "Our first birthday is close, so here is an honest look back at what worked and what didn't." / "9 min read"
  - Grey button "Join the letter" with lucide `Mail`, `mt-6 flex justify-center`.
- Animation: none except the button hover.

13. Our crew (`<section id="crew">`):
- Container: `mx-auto w-[calc(100%-20px)] max-w-[1872px] py-[80px] max-sm:max-w-[480px] max-sm:py-10`
- Content: 655px column with label h2 "Our crew" (`bg-smoke text-white`) and copy (`mt-5`): "A tiny core crew runs things day to day, with a long tail of volunteers spread around the globe." / "Like what we're up to? Say hello."
- Marquee: `fade-edges mt-12 overflow-hidden` > `marquee-team flex w-max gap-4`, holding the five people rendered three times (copies 2 and 3 `aria-hidden`). Card: `w-[288px] shrink-0 rounded-[8px] bg-white p-[6px] pb-3`; portrait `aspect-[0.8] w-full rounded-[4px] object-cover` (alt "Portrait of {name}"); row `mt-2 flex items-start justify-between gap-2` with `<h3 className="text-[15px] leading-[19.5px] tracking-[-0.01em] uppercase">` name and a square `grid size-5 shrink-0 place-items-center bg-sun` holding `ArrowUpRight size={12} strokeWidth={2.5}`; role `<p className="text-[15px] leading-[19.5px] text-smoke">`. People: Mara Okonjo — "Founder / Big ideas"; Dev Anand — "Co-founder / Community"; Lucia Ferreira — "Community lead"; Tomas Brek — "Partnerships"; Ada Nwosu — "Talks lead" (portraits in the order listed in section 4).
- Animation: the 60s linear marquee from 2c; no hover.

14. Press (`<section id="press">`):
- Container: `relative mx-auto w-[calc(100%-20px)] max-w-[1872px] py-[80px] max-sm:max-w-[480px] max-sm:py-10`
- Content inside the 655px column:
  - Intro `<div>`: label h2 "Press" (`bg-smoke text-white`) + `<p className="mt-5 …body copy…">` "A handful of newsrooms and podcasts have covered us so far, which has been lovely."
  - Wordmark tiles `mt-10 grid grid-cols-2 gap-[10px]`, each `grid h-[180px] place-items-center rounded-[8px] border border-ink shadow-[0_0_4px_rgba(0,0,0,0.16)] max-sm:h-[100px]`:
    1. `bg-sun`: "the morning ledger" (`whitespace-nowrap text-[30px] font-black lowercase leading-none tracking-[-0.04em] max-sm:text-[16px]`)
    2. `bg-mint`: a ring `size-5 rounded-full border-[5px] border-ink max-sm:size-3 max-sm:border-[3px]` + "Harbour Radio" (`flex items-center gap-2 whitespace-nowrap text-[32px] font-black leading-none tracking-[-0.03em] max-sm:text-[16px]`)
    3. `bg-ink`: "civic/wire" (`text-[40px] font-medium italic leading-none tracking-[-0.02em] text-white max-sm:text-[20px]`)
    4. `bg-iris`: "small " + `<span className="bg-sun px-1">wins</span>` + " weekly" (classes of tile 1)
  - Three cards in `mt-5 space-y-4`, each `grid grid-cols-[1fr_128px] gap-4 rounded-[2px] border border-line bg-white p-[10px] max-sm:grid-cols-[1fr_130px] max-sm:p-[12px]`: left `flex flex-col` with outlet `<p className="text-[18px] leading-[23.5px] text-smoke">`, title `<p className="text-[18px] leading-[23.5px]">` and a Read more chip (`mt-auto max-sm:mt-3`, href `#press`); right the thumbnail `size-[128px] object-cover max-sm:size-[130px]`.
    1. "Harbour Radio" / "Retired teacher turns $400 into a free bike repair stall" / thumbnail 225 (alt "Tea brewing in a glass pot")
    2. "Small Wins Weekly" / "What would you build with a small grant?" / thumbnail 239 (alt "Hand holding a dandelion clock")
    3. "Civic Wire" / "Inside the kindness experiment" / thumbnail 659 (alt "Husky dog in a harness")
  - Grey button "Send a press note" with lucide `Newspaper`, `mt-6 flex justify-center`.
- Side stack (desktop only): `absolute right-[90px] top-[58%] hidden size-[184px] lg:block`, three copies of the Press side-stack image with the same classes and offsets as the Talks stack.
- Animation: none except the button hover.

15. Funded ideas marquee (`<section id="ideas" aria-label="Funded ideas">`):
- Container: `mx-auto w-[calc(100%-20px)] max-w-[1872px] overflow-hidden pb-[192px] pt-[96px] max-sm:max-w-[480px] max-sm:pb-20 max-sm:pt-12`
- Two rows, each `text-[80px] leading-[96px] uppercase max-sm:text-[34px] max-sm:leading-[42px]` wrapping a `marquee-row` (second row also `rev`). Each row renders its four items twice; after every item a red heart `mx-[0.25em] inline-block h-[0.62em] w-[0.7em] -translate-y-[0.04em] align-middle`: `<svg viewBox="0 0 100 90"><path d="M50 86S4 58 4 28A23 23 0 0 1 50 16a23 23 0 0 1 46 12c0 30-46 58-46 58z" fill="#ef2b2b"/></svg>`.
  - Row 1: "A free bike repair stall", "Karaoke night for the night shift", "A fridge anyone can fill", "Swim lessons for grandparents"
  - Row 2: "The bus stop book swap", "Tea for the whole tower block", "A mural for #KindStreet", "Hot meals on wheels"
- Animation: the two marquees from 2c (80s and 95s reversed).

16. Footer (`<div role="contentinfo">`):
- Container: `relative mx-auto mb-3 w-[calc(100%-24px)] max-w-[1872px] rounded-[8px] bg-ink px-6 pb-[120px] pt-[150px] text-center text-white max-sm:max-w-[480px] max-sm:pb-28 max-sm:pt-24`
- Back-to-top sticker `<button aria-label="Back to top">` `absolute right-6 top-6 w-[124px] text-ink max-sm:w-[84px]`, smooth-scrolls to top: `<svg viewBox="0 0 120 120"><path d="M60 4l9 16 17-8 1 19 19-1-8 17 16 9-16 9 8 17-19-1-1 19-17-8-9 16-9-16-17 8-1-19-19 1 8-17-16-9 16-9-8-17 19 1 1-19 17 8z" fill="#fcff51"/><text x="60" y="56" text-anchor="middle" font-family="Inter" font-size="15" font-weight="500" transform="rotate(14 60 60)">BACK TO</text><text x="60" y="74" text-anchor="middle" font-family="Inter" font-size="15" font-weight="500" transform="rotate(14 60 60)">TOP</text></svg>`
- All remaining content sits in one wrapper `<div>`:
  - Wordmark (`aria-label="Passalong"`): `mx-auto w-fit text-left text-[150px] font-black uppercase leading-[0.82] tracking-[-0.03em] max-sm:text-[64px]`; line 1 `<div className="pl-[22%]">Pass</div>`; line 2 `<div className="flex items-center">` "Al" + heart `mx-[0.02em] h-[0.74em] w-[0.8em]` (`<svg viewBox="0 0 100 90"><path d="M50 88S2 58 2 27A24 24 0 0 1 50 14a24 24 0 0 1 48 13c0 31-48 61-48 61z" fill="#ffffff"/></svg>`) + "ng".
  - Contact `mt-[110px] text-[18px] leading-[24px] max-sm:mt-16`: `<div className="uppercase">Say hello</div>`, `<div className="mx-auto max-w-[340px]">Got an idea, a partnership or just a question?</div>`, link `mt-4 inline-block border-b border-dashed border-white` "hello@passalong.example" (mailto).
  - Explore `mt-[90px] text-[18px] leading-[29px] max-sm:mt-14`: `<div className="uppercase">Explore</div>` and four links `block transition-colors duration-200 hover:text-sun`: "The grant experiment" (#grants), "Talks & sessions" (#talks), "Field notes letter" (#dispatches), "Meet the crew" (#crew).
  - `<div className="mt-[90px] text-[18px] text-white/40">© Passalong 2026</div>`
- Labels are divs, not headings.

17. Pill nav (`<nav aria-label="Sections">`, fixed):
- Container: `fixed bottom-8 left-1/2 z-50 flex -translate-x-1/2 gap-[2px] max-sm:bottom-5 max-sm:w-[calc(100%-32px)]`
- Logo pill `<a href="#top" aria-label="Passalong home">`: `flex h-[38px] items-center rounded-[4px] bg-black px-3 max-sm:flex-1 max-sm:justify-center` with this exact SVG (`width="58" height="20"`): `<svg viewBox="0 0 72 24" fill="#ffffff"><path d="M12 2C12 2 4 11 4 16a8 8 0 0 0 16 0c0-5-8-14-8-14z"/><circle cx="36" cy="13" r="6"/><path d="M36 1v4M36 21v2M25 13h-2M49 13h-2M28 5l2 2M44 5l-2 2" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/><path d="M60 22s-9-5.8-9-11.5a4.6 4.6 0 0 1 9-1.6 4.6 4.6 0 0 1 9 1.6C69 16.2 60 22 60 22z"/></svg>`
- Three white pills (`nav-btn flex items-center gap-2` + the white button classes + `max-sm:flex-1 max-sm:justify-center max-sm:px-2 max-sm:text-[16px]`), each with a 20px lucide icon hidden below `sm`: `Banknote` "Grants" (#grants), `Megaphone` "Talks" (#talks), `Eye` "Notes" (#dispatches).
- Scroll-spy: the pill whose range contains the viewport middle gets `data-active` = its key (grants: from the Grants section top to the Invite window bottom; talks: the Talks section; dispatches: the Field notes section); the CSS in 2d paints it yellow / purple / green. Outside those ranges no pill is active.
- Language group (desktop): `ml-2 hidden h-[38px] items-center gap-1 rounded-[4px] border border-line bg-white px-1 shadow-[1px_1px_1px_rgba(0,0,0,0.25)] sm:flex` (see section 19).

18. Letter card (`<aside id="letter">`, fixed, desktop only):
- Container: `fixed bottom-8 right-10 z-40 hidden w-[320px] rounded-[8px] border border-ink bg-canvas p-[10px] lg:block`
- Content: row `flex items-center justify-between` with "The letter" (`text-[17px] uppercase tracking-[0.02em]`) and a close button (`grid size-6 place-items-center`, lucide `X size={18}`, `aria-label="Close"`) that hides the card; "Good news, sent weekly. Mostly." (`mt-4 text-[15px]`); the Letter image `mt-4 aspect-[1.78] w-full rounded-[4px] border border-ink object-cover` (alt "Woman with her hand in her hair in soft pink light"); a grey button "Subscribe by email" (`mt-3 flex justify-center`, full width, no icon).
- Animation: none.

19. Language (EN / 中文):
- Two `<button data-lang="en|zh" className="lang-btn">` labelled "EN" and "中文" inside `<div role="group" aria-label="Language">`; one group sits at the right end of the Pill nav (desktop), the other in the Mobile letter strip. The active button has `aria-pressed="true"` (dark fill from 2d).
- Default language `en`. Read and write the choice in `localStorage.lang` (wrap both in try/catch) and mirror it to `<html lang>` (`en` / `zh-CN`) and `document.title`.
- `LangContext` holds `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`. Every visible string, `alt` and `aria-label` goes through `t()`. Names (Mara Okonjo, Dev Anand, Lucia Ferreira, Tomas Brek, Ada Nwosu), the brand Passalong, the outlet names (the morning ledger, Harbour Radio, civic/wire, small wins weekly, Small Wins Weekly, Civic Wire) and the email stay in English. The three swapped-glyph headlines render their English or Chinese markup directly (given in sections 6, 10 and 11).
- Chinese font: Noto Sans SC (already in the font stack, weights 400 / 500 / 900).
- `ZH` must be exactly this:
```json
{
  "Passalong · A Global Micro-Grant Experiment": "Passalong · 一场全球小额资助实验",
  "Join our letter": "订阅我们的周报",
  ". Weekly-ish.": "，大概每周一封。",
  "Tracking what happens after people give": "记录人们给予之后发生的一切",
  "Passalong is an open-ended test of human kindness.": "Passalong 是一场没有终点的人类善意实验。",
  "We back small good ideas with": "我们用",
  "$400 grants": "400 美元小额资助",
  "→ study what follows → tell the story on": "扶持善意的小点子 → 追踪后续 → 把故事讲上",
  "stage": "讲台",
  "→ and write it all down in": "→ 再把一切写进",
  "field notes": "田野笔记",
  "first_payout_day.mov": "首次发放日_录像",
  "Grants": "资助",
  "Passalong began with a question scribbled on a napkin: what happens if strangers simply trust each other with a little money? We suspect the answer is better than most people expect.": "Passalong 起源于餐巾纸上潦草写下的一个问题：如果陌生人之间愿意把一点钱托付给彼此，会发生什么？我们猜，答案会比大多数人想的更好。",
  "We are giving away $400,000 as $400 grants to 1,000 people across the planet. Nobody has told us what they will do with it.": "我们正把 40 万美元拆成 1,000 份、每份 400 美元，送给世界各地的人。没人告诉我们他们会拿它做什么。",
  "We're betting it turns out well.": "我们赌它会有个好结果。",
  "people funded": "人已获资助",
  "still to go": "美元待送出",
  "Invite_Window_v2": "邀请窗口_v2",
  "Got an idea that $400 could set in motion? We'll stick with you from start to finish.": "有个 400 美元就能启动的点子？从头到尾，我们都陪着你。",
  "Browse funded ideas": "看看已资助的点子",
  "Apply for a grant": "申请资助",
  "Talks": "演讲",
  "We bring the experiment into offices and conference halls, sharing what the grants have taught us about trust at work.": "我们把这场实验带进办公室和会场，分享资助教会我们的事：职场里的信任是怎么回事。",
  "Teams get a front-row view of a live experiment in giving: the surprises, the stumbles and the stories. Want the full rundown on sessions? There's a separate page for that.": "团队可以坐在第一排，看一场正在进行的给予实验：惊喜、波折和故事都有。想了解每场演讲的详情？我们另有一页专门介绍。",
  "Book a talk": "预约演讲",
  "Field notes": "田野笔记",
  "Our newsletter is where we think out loud about what the grants are teaching us, week by week.": "我们的周报是一边想一边写的地方：每周记下这些资助又教会了我们什么。",
  "Why are so many grantees night owls?": "为什么这么多受助人是夜猫子？",
  "And what late-night habits might reveal about the people who choose to give.": "以及深夜习惯能告诉我们，选择给予的都是些什么人。",
  "Read more": "阅读全文",
  "4 min read": "4 分钟读完",
  "A $400 picnic that fed an entire street": "一场 400 美元的野餐，喂饱了整条街",
  "Grantee #0174 planned lunch for twelve neighbours. Ninety turned up, and nobody went home hungry.": "0174 号受助人原本只准备了十二位邻居的午饭，结果来了九十个人，没有一个饿着肚子回家。",
  "6 min read": "6 分钟读完",
  "Twelve months, one experiment": "十二个月，一场实验",
  "Our first birthday is close, so here is an honest look back at what worked and what didn't.": "一周年快到了，我们老老实实回头看看：哪些做对了，哪些没有。",
  "9 min read": "9 分钟读完",
  "Join the letter": "订阅周报",
  "Our crew": "我们的团队",
  "A tiny core crew runs things day to day, with a long tail of volunteers spread around the globe.": "日常运转靠一个很小的核心团队，背后还有散落在世界各地的一大群志愿者。",
  "Like what we're up to? Say hello.": "喜欢我们在做的事？来打个招呼吧。",
  "Founder / Big ideas": "创始人 / 大点子",
  "Co-founder / Community": "联合创始人 / 社区",
  "Community lead": "社区负责人",
  "Partnerships": "合作伙伴",
  "Talks lead": "演讲负责人",
  "Press": "媒体报道",
  "A handful of newsrooms and podcasts have covered us so far, which has been lovely.": "到目前为止，已有几家媒体和播客报道过我们，这让人很开心。",
  "Retired teacher turns $400 into a free bike repair stall": "退休老师用 400 美元开了个免费修车摊",
  "What would you build with a small grant?": "如果有一笔小额资助，你会做点什么？",
  "Inside the kindness experiment": "走进这场善意实验",
  "Send a press note": "媒体联系",
  "A free bike repair stall": "免费修车摊",
  "Karaoke night for the night shift": "夜班工人的卡拉 OK 之夜",
  "A fridge anyone can fill": "人人都能补货的共享冰箱",
  "Swim lessons for grandparents": "给爷爷奶奶的游泳课",
  "The bus stop book swap": "公交站换书角",
  "Tea for the whole tower block": "请整栋楼喝茶",
  "A mural for #KindStreet": "#KindStreet 街头壁画",
  "Hot meals on wheels": "流动热饭车",
  "BACK TO": "回到",
  "TOP": "顶部",
  "Say hello": "打个招呼",
  "Got an idea, a partnership or just a question?": "有点子、想合作，或者只是有个问题？",
  "Explore": "浏览",
  "The grant experiment": "资助实验",
  "Talks & sessions": "演讲与分享",
  "Field notes letter": "田野笔记周报",
  "Meet the crew": "认识团队",
  "Notes": "笔记",
  "The letter": "周报",
  "Good news, sent weekly. Mostly.": "好消息，每周一封。大多数时候。",
  "Subscribe by email": "邮件订阅",
  "Language": "语言",
  "Two friends on a bench looking out at the hills": "两位朋友坐在长椅上眺望山丘",
  "Woman in sunglasses holding wild daisies": "戴墨镜、手捧野雏菊的女人",
  "Barefoot walk through the woods in a white dress": "穿白裙赤脚走在林间",
  "Woman reading on a sunny afternoon": "午后阳光里读书的女人",
  "Hiker in a knit hat and amber jacket": "戴毛线帽、穿琥珀色外套的徒步者",
  "Mother and daughter hugging on a cobbled street": "在石板街上相拥的母女",
  "Woman sitting on rocks at golden hour": "黄昏时坐在岩石上的女人",
  "Camper reading by the trees": "在树旁读书的露营者",
  "Two friends and a dog resting in tall grass": "躺在高草里休息的两个朋友和一只狗",
  "Person in a hoodie among daisies": "雏菊丛中穿连帽衫的人",
  "Backpacker overlooking a misty valley": "俯瞰雾中山谷的背包客",
  "Traveller standing by a mountain lake": "站在高山湖边的旅人",
  "Girl walking through a sunlit meadow": "走过阳光草地的女孩",
  "Crowd moving through a grand hall with tall arched windows": "人群穿过有高大拱窗的大厅",
  "A pug wrapped in a blanket on the bed": "床上裹着毯子的巴哥犬",
  "Portrait of Mara Okonjo": "Mara Okonjo 的照片",
  "Portrait of Dev Anand": "Dev Anand 的照片",
  "Portrait of Lucia Ferreira": "Lucia Ferreira 的照片",
  "Portrait of Tomas Brek": "Tomas Brek 的照片",
  "Portrait of Ada Nwosu": "Ada Nwosu 的照片",
  "Tea brewing in a glass pot": "玻璃壶里正在泡的茶",
  "Hand holding a dandelion clock": "手里的蒲公英绒球",
  "Husky dog in a harness": "戴着胸背带的哈士奇",
  "Funded ideas": "已资助的点子",
  "Back to top": "回到顶部",
  "Sections": "栏目",
  "Passalong home": "Passalong 首页",
  "Close": "关闭"
}
```

20. Responsive Notes:
- Below `sm` (640px): the Mobile letter strip appears; the Letter card is hidden below `lg`; the Pill nav stretches to `w-[calc(100%-32px)]` with equal pills and no icons; Statement text drops to 28px; Hero headline to 40px; the Invite buttons stay side by side at 15px; press tiles become 100px tall; side stacks are hidden below `lg`.
- Respect `prefers-reduced-motion` with the rules in 2d (no marquee, highlights shown filled, invite window shown without motion).

21. Design Constraints (do not deviate):
- Use only these colours: #f1f1f2, #ffffff, #2c2c2c, #000000 (logo pill only), #fcff51, #9887ff, #55bd74, #616161, #d9d9d9, and #ef2b2b for hearts only. Yellow, purple and green are used only as flat highlight fills (labels, highlighted words, tiles, active pill, quote card); never as text colours (the one exception is the footer link hover `hover:text-sun`).
- Display type is Inter 400, uppercase, at 80px (statements, counter, marquee) or 106px (hero); never bold except single `.gl-heavy` glyphs and the footer wordmark.
- The only shadows are `0 0 4px rgba(0,0,0,0.16)` on media frames and tiles and `1px 1px 1px rgba(0,0,0,0.25)` on buttons; do not add other shadows, glows or blurs (the only blur is the 10px backdrop on polaroid number tags).
- Corners: 8px for frames, cards, windows, polaroids and the footer; 4px for buttons and pills; 2px for labels, chips and press cards; Field notes cards stay square.
- Only the gradients listed above (hero bottom fade, highlighter fills, marquee edge mask). No gradient text.
- There is no top navigation bar: navigation lives only in the fixed bottom Pill nav.
- Motion is limited to: the highlighter swipe, the invite window reveal, the pinned counter swap, the three marquees and button hovers. Do not add entrance animations to the Hero or fade-ins to other sections.
- Do not add sections, badges, icons or copy that are not listed above.
