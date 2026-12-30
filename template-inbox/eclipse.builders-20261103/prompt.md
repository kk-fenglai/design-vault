Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a page with a black Layer-2 network landing: 182px condensed headline over a CSS corona ring, white marquee bands, a video block, mint bento cells, a giant serif NEWS header, a mint footer, and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load these exact Google Fonts stylesheets:
`https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;700&family=Instrument+Serif:ital@0;1&family=IBM+Plex+Mono:wght@400&display=swap`
`https://fonts.googleapis.com/css2?family=ZCOOL+QingKe+HuangYou&family=Noto+Sans+SC:wght@300;400;500;700&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-display: "Barlow Condensed", "ZCOOL QingKe HuangYou", "Noto Sans SC", sans-serif;
  --font-serif: "Instrument Serif", "Noto Sans SC", serif;
  --font-mono: "IBM Plex Mono", "Noto Sans SC", monospace;
  --color-background: #000000;
  --color-surface: #ffffff;
  --color-foreground: #ffffff;
  --color-ink: #000000;
  --color-accent: #a1fea0;
  --color-line: #000000;
}
html { background: #000000; color: #ffffff; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
.serif-thin { font-family: var(--font-serif); font-weight: 100; }
html[lang="zh-CN"] .serif-thin { font-weight: 300; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] .h-display { line-height: 1.1; }
html[lang="zh-CN"] .font-mono { font-family: "Noto Sans SC", sans-serif; }
```

2. The "marquee" CSS:
Add this exact custom CSS for the two scrolling text bands:
```css
.marquee { display: flex; width: max-content; animation: marquee 20s linear infinite; }
@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
```

2b. The "corona-hero" CSS (hero background, no images):
```css
.stars { position: absolute; inset: 0; background-image:
  radial-gradient(1.5px 1.5px at 12% 22%, #ffffff 50%, transparent 52%),
  radial-gradient(1px 1px at 48% 11%, #ffffff 50%, transparent 52%),
  radial-gradient(2px 2px at 73% 31%, #ffffff 50%, transparent 52%),
  radial-gradient(1px 1px at 88% 58%, #ffffff 50%, transparent 52%),
  radial-gradient(1.5px 1.5px at 31% 64%, #ffffff 50%, transparent 52%),
  radial-gradient(1px 1px at 62% 72%, #ffffff 50%, transparent 52%),
  radial-gradient(2px 2px at 8% 86%, #a1fea0 50%, transparent 52%);
  background-size: 420px 300px; opacity: .9; }
.corona { position: absolute; left: 50%; top: 64px; width: 350px; height: 290px; margin-left: -175px; border-radius: 50%; background: #000000;
  box-shadow: 14px -12px 34px 4px rgba(161,254,160,.9), 6px -5px 8px 1px #d9ffd8, -4px 6px 30px 0 rgba(161,254,160,.25); }
@media (min-width: 1024px) { .corona { top: -26px; width: 1134px; height: 1134px; margin-left: -567px; } }
@layer components { .cloud-row { position: absolute; left: -20px; right: -20px; bottom: 16px; display: flex; align-items: flex-end; } }
.cloud-row > span { flex: 1 0 0; margin: 0 -12px; border-radius: 50%; background: #a1fea0; border: 3px solid #000000; }
.cloud { position: absolute; border-radius: 50%; background: #a1fea0; border: 3px solid #000000; }
.play-ring { position: absolute; inset: -12px; border-radius: 50%; border: 2px dashed #ffffff; animation: spin 10s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
```

2c. The "giant-news" CSS (fading serif headline):
```css
.giant-news { font-family: var(--font-serif); font-style: italic; font-weight: 100; font-size: 560px; line-height: .77; letter-spacing: -.04em;
  background: linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,.75) 45%, rgba(255,255,255,0) 100%); -webkit-background-clip: text; background-clip: text; color: transparent; }
html[lang="zh-CN"] .giant-news { font-family: "ZCOOL QingKe HuangYou", "Noto Sans SC", sans-serif; font-style: normal; font-weight: 400; font-size: 432px; line-height: 1; }
@media (max-width: 1023px) { .giant-news { font-size: 150px; } html[lang="zh-CN"] .giant-news { font-size: 116px; } }
@media (min-width: 1024px) and (max-width: 1151px) { .giant-news { font-size: calc(75vw - 304px); line-height: 431px; } }
```

2d. The "focus-cycle" CSS (investor names drift in and out of focus, no JS):
```css
.focus { filter: blur(6px); animation: focus 9s linear infinite; }
.focus:hover { animation-play-state: paused; filter: blur(0); }
@keyframes focus { 0%, 22% { filter: blur(0); } 32%, 100% { filter: blur(6px); } }
```

2e. The "blob" and "burst" CSS (build-section ellipse, push-section disc):
```css
.blob { background: #a1fea0; border-radius: 52% 48% 47% 53% / 55% 45% 55% 45%; }
.burst { position: absolute; top: 10px; left: max(calc(100% - 134px), calc(55vw + 68px)); width: min(230px, 59vw); height: min(230px, 59vw); border-radius: 50%; background: #a1fea0; }
@media (min-width: 1024px) { .burst { top: 0; left: max(calc(100% - 373px), 700px); width: 740px; height: 740px; } }
html[lang="zh-CN"] .bow-word { font-size: min(64px, 16.5vw); }
@media (min-width: 1024px) { html[lang="zh-CN"] .bow-word { font-size: min(64px, 5.4vw); } }
```

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `relative min-h-screen bg-background text-foreground font-display`.
- Background layer: the page background is flat `#000000`. No external images; the only external media is the feature video in section 8 (URL given there).
- Language: a `LangContext` holding `{ lang, setLang }` (`"en" | "zh"`), default `"en"`, read from `localStorage.lang` inside try/catch and written back on change; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`. Every visible string goes through `t()`. Set `document.documentElement.lang` to `"en"` or `"zh-CN"` whenever `lang` changes. The full dictionary is in section 18.

4. Content Wrapper:
The `<main>` holds the sections below in this exact order, each full-bleed (no shared centered container): Nav (fixed), Hero, Marquee, Video, Marquee, Chain bento, Push, Stats, Build, News, Investors, CTA, Footer.

5. The Navigation (`<nav>`):
- Container: `fixed inset-x-0 top-0 z-50 flex h-[65px] items-center justify-between px-5 lg:px-9 transition-colors duration-300` plus `bg-black` once `window.scrollY > 80` (state from a scroll listener), transparent otherwise. On screens below `lg` the bar is `h-[71px]`.
- Animation: none (it is static). Links: `hover:opacity-70 transition-opacity duration-200`.
- Layout: left link group, centered logo (`absolute left-1/2 -translate-x-1/2`), right group.
- Content:
  - Links (`hidden lg:flex items-center gap-7 text-[12px] font-medium uppercase tracking-[0.13em] text-white`): About, Builders, Careers, Ecosystem. "About" and "Builders" each carry a `ChevronDown size={12}` after the word.
  - Logo (link `aria-label="Perigee home"`): this exact SVG at `h-5 w-auto text-white` (the seven stroke letters spell PERIGEE):
    `<svg viewBox="0 0 660 100" fill="none" stroke="currentColor" stroke-width="22" stroke-linejoin="miter"><g transform="skewX(-12) translate(22 0)"><path d="M11 100V11h32a22 22 0 0 1 0 44H11"/><path transform="translate(90 0)" d="M62 11H11v89h51M11 55h41"/><path transform="translate(180 0)" d="M11 100V11h32a22 22 0 0 1 0 44H11M40 55l24 45"/><path transform="translate(270 0)" d="M35 11v89"/><path transform="translate(340 0)" d="M62 11H11v89h51V58H40"/><path transform="translate(430 0)" d="M62 11H11v89h51M11 55h41"/><path transform="translate(520 0)" d="M62 11H11v89h51M11 55h41"/></g></svg>`
  - Right group (`flex items-center gap-4`): four icon links `hidden lg:flex items-center gap-[10px] text-white` each `hover:opacity-70 transition-opacity duration-200` with lucide `Instagram, Youtube, MessageCircle, Twitter (size 18)` and `aria-label`s "Instagram", "YouTube", "Discord", "X"; then the language switch; then "Start building" (`hidden lg:inline-flex h-[41px] items-center justify-center rounded-[100px] bg-white px-[18px] text-[12px] font-medium uppercase tracking-[0.13em] text-black transition-colors duration-300 hover:bg-accent`); below `lg` (1024px, tablets included) a button `-mr-2.5 flex size-11 items-center justify-center text-white lg:hidden` with `aria-label="Menu"` (菜单 in Chinese), `aria-expanded` and `aria-controls="site-menu"`: lucide `Menu size={22}` when closed, `X size={22}` when open.
  - The menu: `<div id="site-menu">` inside the bar, so it starts at the bar's bottom edge: `absolute inset-x-0 top-full max-h-[calc(100dvh-100%)] overflow-y-auto border-t border-white/20 bg-black px-5 pb-8 text-white lg:hidden`. The four links (About, Builders, Careers, Ecosystem), each `block border-b border-white/20 py-5 text-[32px] font-bold uppercase leading-none tracking-[-0.03em]`, then "Start building" (the white pill above, `mt-6 inline-flex`). While it is open the bar is `bg-black`. The button, any link and Escape close it; Escape puts the focus back on the button. No animation.
  - Language switch: `<div role="group" aria-label="Language" class="flex h-8 items-center rounded-[100px] border border-white p-[2px]">` with two `<button data-lang="en">EN</button>` and `<button data-lang="zh">中文</button>`, each `h-full rounded-[100px] px-3 font-display text-[12px] font-medium uppercase tracking-[0.13em] transition-colors duration-300`; the active one adds `bg-white text-black`, the other one adds `text-white` (never both colours on one button). Default `en`, persisted in `localStorage.lang`, sets `<html lang>` to `en` / `zh-CN`.

6. The Hero (`<header>`):
- Container: `relative flex h-[618px] lg:h-[900px] items-start overflow-hidden bg-black pt-[88px] lg:pt-32`.
- Animation: text block parent `initial="hidden" animate="show"` with `variants={{ show: { transition: { staggerChildren: 0.08 } } }}`; each child `variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } }}`.
- Background (all absolute, behind the text): `<div class="stars">`; `<div class="corona">` (a 350×290 rim behind the headline on mobile, the 1134px disc from `lg`); left cloud bank: three `.cloud` divs at `left:-120px; bottom:-140px; width:520px; height:360px`, `left:220px; bottom:-60px; width:260px; height:190px`, `left:60px; bottom:-30px; width:200px; height:120px`; right cloud bank mirrored: `right:-120px; bottom:-140px; width:520px; height:360px`, `right:220px; bottom:-60px; width:260px; height:190px`, `right:60px; bottom:-30px; width:200px; height:120px`; a ground strip `absolute inset-x-0 bottom-0 h-10 bg-accent border-t-[3px] border-black`. The six clouds are `hidden lg:block`; on mobile they are replaced by `<div class="cloud-row lg:hidden">` holding five `<span>`s with heights 110px, 70px, 40px, 70px, 110px (two banks rising at the edges).
- Layout: `relative z-10 mx-auto w-full max-w-[1400px] px-5 lg:px-9 text-center`.
- Content:
  - Eyebrow: "Perigee is" (`font-mono text-[12px] lg:text-[18px] uppercase tracking-[0.2em] text-white`)
  - Headline `<h1>` (`h-display mt-4 font-serif font-thin text-[44.8px] lg:text-[88px] leading-none`) containing three block lines: `<span class="block font-display text-[72px] lg:text-[182px] font-bold leading-[0.8] tracking-[-0.03em] uppercase">Velara</span>`, `<span class="serif-thin block text-[64px] lg:text-[120px] leading-[0.8] tracking-[-0.04em] uppercase">on</span>`, `<span class="block font-display text-[72px] lg:text-[182px] font-bold leading-[0.8] tracking-[-0.03em] uppercase">Meridian</span>`.
  - Sub line: "Meridian's first VVM L2" (`mt-7 font-mono text-[12px] lg:text-[18px] uppercase tracking-[0.2em] text-white`)
  - Buttons row (`mt-7 flex w-full flex-col items-stretch justify-center gap-4 lg:flex-row lg:items-center lg:gap-4`): "Bridge to Perigee ↗" (`inline-flex h-[50px] lg:h-[41px] items-center justify-center rounded-[100px] bg-white px-[18px] text-[16px] lg:text-[12px] font-medium uppercase tracking-[0.13em] text-black transition-colors duration-300 hover:bg-accent`, the arrow is lucide `ArrowUpRight size={12}` after the text) and "Build on Perigee" (`inline-flex h-[50px] lg:h-[41px] items-center justify-center rounded-[100px] bg-accent px-[18px] text-[16px] lg:text-[12px] font-medium uppercase tracking-[0.13em] text-black transition-colors duration-300 hover:bg-white`).

7. The Marquee (`<section>`, used twice, identical):
- Container: `flex h-[70px] lg:h-[84px] items-center overflow-hidden bg-white text-black`.
- Animation: the inner `.marquee` runs the 20s CSS loop; nothing else.
- Layout: `<div class="marquee">` containing two identical `<div class="flex shrink-0 items-center">` tracks (the second is `aria-hidden`), each track = this group repeated 3 times: `<span class="flex items-center whitespace-nowrap text-[24px] lg:text-[44px] font-bold leading-none tracking-[-0.02em] uppercase">Meridian's <i class="serif-thin not-italic mx-2 normal-case">fastest</i> Layer 2</span>`, divider `<span class="mx-12 h-px w-[84px] shrink-0 bg-black"></span>`, `<span class="flex items-center whitespace-nowrap text-[24px] lg:text-[44px] font-bold leading-none tracking-[-0.02em] uppercase">Powered by <i class="serif-thin not-italic ml-2">VVM</i></span>`, divider.

8. The Video (`<section>`):
- Container: `bg-black py-6`.
- Animation: the `.play-ring` spins 10s; the play button `hover:opacity-70 transition-opacity duration-200`.
- Layout: `<div class="relative aspect-video w-full overflow-hidden">`.
- Content: `<video autoPlay loop muted playsInline class="h-full w-full object-cover">` whose `src` must be exactly this URL: `https://assets.mixkit.co/videos/20055/20055-720.mp4` and `poster` exactly `https://assets.mixkit.co/videos/20055/20055-thumb-720-0.jpg`; over it a centered `button aria-label="Play film"` (`absolute left-1/2 top-1/2 flex size-[120px] lg:size-[173px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white text-white`) containing `<span class="play-ring">` and lucide `Play size={56} fill="currentColor"` (`size={32}` below md). Clicking toggles `video.pause()` / `video.play()`.

9. The Chain bento (`<section>`):
- Container: `grid grid-cols-1 gap-px bg-black lg:grid-cols-2`.
- Animation: none (no transitions on opacity or transform in this section; buttons only transition colors).
- Layout: four cells. Row 1: text cell (mint) then logo cell (white). Row 2: logo cell (white) then text cell (mint). Text cells set the row height: 720px or more, so a longer title pushes the row taller instead of pushing the button out; the logo cell beside it is always as tall as its row. Text cell: `flex flex-col bg-accent px-5 py-10 text-black lg:min-h-[720px] lg:px-[52px] lg:pr-[140px] lg:py-[60px]`. Logo cell: the `<svg>` itself is the grid cell (no wrapper div): `block h-[273px] w-full bg-white p-[36px] lg:h-0 lg:min-h-full lg:p-[185px]`, so the 360-unit drawing renders about 200px tall on mobile and 350px on desktop; the cell-3 logo also gets `order-4 lg:order-none` and the cell-4 text cell `order-3 lg:order-none`, so mobile reads text, logo, text, logo.
- Content:
  - Cell 1 text: eyebrow "Prioritize scale and UX" (`text-[12px] lg:text-[16px] font-medium uppercase tracking-[0.2em]`); `<h2 class="h-display mt-6 lg:mt-[92px] text-[48px] lg:text-[120px] font-bold leading-[0.9] tracking-[-0.03em] uppercase">Velara's <span class="serif-thin block leading-[0.8] tracking-[-0.04em]">speed</span></h2>`; copy `<div class="mt-8 lg:mt-[108px] font-mono text-[12px] lg:text-[16px] uppercase leading-[18.75px] lg:leading-[25px]">The highest-throughput, production-proven execution environment in crypto, built for sustained TPS</div>`; button "Learn more" (`mt-6 lg:mt-10 inline-flex h-[41px] w-fit items-center justify-center rounded-[100px] bg-black px-[18px] text-[12px] font-medium uppercase tracking-[0.13em] text-white transition-colors duration-300 hover:bg-white hover:text-black`).
  - Cell 2 logo (fictional chain Velara, `aria-label="Velara"`): `<svg viewBox="0 0 360 360"><polygon points="30,70 92,70 198,290 150,290" fill="#a1fea0"/><polygon points="268,70 330,70 210,290 162,290" fill="#a1fea0"/><rect x="150" y="300" width="60" height="30" fill="#000000"/></svg>`
  - Cell 3 logo (fictional chain Meridian, `aria-label="Meridian"`): `<svg viewBox="0 0 360 360" fill="none"><polygon points="180,20 318,100 318,260 180,340 42,260 42,100" fill="#a1fea0"/><ellipse cx="180" cy="180" rx="60" ry="150" stroke="#000000" stroke-width="4"/><line x1="42" y1="180" x2="318" y2="180" stroke="#000000" stroke-width="4"/></svg>`
  - Cell 4 text: eyebrow "Build where the users and assets are"; `<h2>` "Meridian's" + serif line "liquidity"; copy "Meridian holds $70B in stablecoins, $58B in TVL and the second-largest asset in crypto, MRD, with a market cap of $410B."; button "Learn more" (same classes as cell 1).

10. The Push (`<section>`):
- Container: `relative flex items-start lg:block h-[249px] lg:h-[460px] overflow-hidden bg-white px-5 py-10 text-black lg:px-[52px] lg:py-[120px]`.
- Animation: none.
- Layout: text left, decorative disc clipped at the right edge (230px on mobile, 740px from `lg`). The disc starts to the right of the headline and never touches it: 134px of it shows (373px from `lg`), less on narrow windows; below 390px the headline and the disc shrink with the window.
- Content:
  - `<h2 class="h-display text-[min(48px,12.3vw)] lg:text-[120px] font-bold leading-[0.9] tracking-[-0.03em] uppercase">Push onchain<br/><span class="serif-thin tracking-[-0.04em]">with</span> Perigee</h2>`
  - Disc: `<div class="burst">` containing `<svg viewBox="0 0 740 740" class="h-full w-full" stroke="#ffffff" stroke-width="6" stroke-linecap="round"><path d="M250 230 L150 90 M250 230 L330 60 M250 230 L420 170 M250 230 L440 320 M250 230 L300 440 M250 230 L140 400 M250 230 L60 250 M250 230 L420 450"/></svg>`.

11. The Stats (`<section>`):
- Container: `grid grid-cols-1 gap-px bg-black lg:grid-cols-3`.
- Animation: none.
- Layout: three white columns `flex flex-col bg-white text-black`, each = a word block `flex h-[166px] lg:h-[256px] items-center justify-center px-4 pb-2 pt-6 lg:pb-10 lg:pt-16` + two stat blocks `min-h-[160px] lg:min-h-[200px] px-4 pt-6 lg:pt-12 text-center` and `min-h-[160px] lg:min-h-[200px] px-4 pt-4 lg:pt-10 text-center` (486px per column on mobile, 656px on desktop).
- Content:
  - Word block: `<div class="relative flex h-[152px] w-full max-w-[447px] items-center justify-center">` with this exact SVG behind (`absolute inset-0 h-full w-full`): `<svg viewBox="0 0 447 152" fill="none" stroke="#000000" stroke-width="1"><path d="M70 2C18 38 18 114 70 150"/><path d="M377 2c52 36 52 112 0 148"/></svg>` and the word `<span class="bow-word serif-thin relative text-[64px] italic leading-[1.125] tracking-[-0.06em]">`. In Chinese `.bow-word` shrinks with the window so the word stays clear of both arcs. Words: column 1 "Defi", column 2 "Gaming", column 3 "Consumer".
  - Stat blocks: `<h3 class="text-[32px] lg:text-[48px] font-bold leading-[1.2] tracking-[-0.03em] uppercase">` + `<div class="mt-[15px] font-mono text-[12px] lg:text-[16px] uppercase leading-[25px]">`. Column 1: "$480B+" / "Assets on Meridian"; "$0.0003" / "Est. transaction fee". Column 2: "Onchain frameworks" / "Spin up on-chain games in days"; "Next-gen 2D engines" / "Optimize for game quality and time to market". Column 3: "420K+" / "Active Meridian addresses"; "Existing identity layer" / "Compatible with all ecosystems".

12. The Build (`<section>`):
- Container: `grid grid-cols-1 gap-4 bg-white px-5 py-6 text-black lg:grid-cols-2 lg:px-[52px]`.
- Animation: none.
- Layout: left column `flex flex-col items-center justify-center text-center lg:items-start lg:text-left`, right column `flex items-center justify-center`.
- Content:
  - Title (not a heading element): `<div role="heading" aria-level="2" class="h-display text-[64px] lg:text-[120px] font-bold leading-[0.9] tracking-[-0.03em] uppercase">Build<span class="serif-thin block leading-[0.8] tracking-[-0.04em]">on</span>Perigee</div>`
  - Button "Resources" (`mt-6 lg:mt-10 inline-flex h-[70px] w-full lg:w-auto items-center justify-center rounded-[100px] bg-accent px-10 text-[16px] font-medium uppercase tracking-[0.13em] text-black transition-colors duration-300 hover:bg-white hover:outline hover:outline-1 hover:outline-black`)
  - Blob: `<div class="blob flex h-[520px] w-full lg:h-[620px] lg:w-[660px] items-center justify-center p-10">` with `<div class="max-w-[448px] text-center font-mono text-[12px] lg:text-[16px] uppercase leading-[18.75px] lg:leading-[25px]">Perigee Network, a Meridian VVM L2, combines the best of Meridian and Velara. It's where the fastest execution environment meets the deepest liquidity.</div>`.

13. The News (`<section>`):
- Container: `bg-black px-5 pb-[72px] pt-[88px] text-white lg:px-9 lg:pt-[150px]`.
- Animation: card links `transition-opacity duration-200 hover:opacity-80`; the "See all" button hover as the white pill.
- Layout: `mx-auto max-w-[1400px]`: a `relative h-[116px] lg:h-[432px] overflow-hidden text-center` header, then the rail `flex flex-col gap-5 pb-2 lg:flex-row lg:overflow-x-auto [scrollbar-width:none]` of 71 cards (the original has a CMS feed of 71 posts; render the array below in a loop). On mobile the rail is a vertical stack showing only the first three cards (cards with index > 2 get `hidden lg:flex`), followed by `<div class="mt-5 flex justify-center lg:hidden">` with a mint "See all" pill (`inline-flex h-[41px] items-center justify-center rounded-[100px] bg-accent px-[18px] text-[12px] font-medium uppercase tracking-[0.13em] text-black transition-colors duration-300 hover:bg-white`).
- Content:
  - Header: `<div class="giant-news select-none">News</div>` and, absolutely positioned bottom-right of the header (`absolute bottom-0 right-0 hidden lg:inline-flex`), "See all" (`h-[41px] items-center justify-center rounded-[100px] bg-white px-[18px] text-[12px] font-medium uppercase tracking-[0.13em] text-black transition-colors duration-300 hover:bg-accent`).
  - Card: `<a href="#" class="flex h-[240px] w-full lg:h-[320px] lg:w-[380px] shrink-0 flex-col justify-between rounded-[25px] border border-black bg-white p-6 lg:p-8 text-black transition-opacity duration-200 hover:opacity-80">`; top row `flex items-center justify-between font-mono text-[12px] uppercase leading-[19.2px]`: left `<span class="flex items-center gap-2 opacity-70"><svg class="size-2" viewBox="0 0 8 8" fill="#a1fea0"><circle cx="4" cy="4" r="4"/></svg>Announcements</span>`, right date `<span class="opacity-40">`; bottom: `<h3 class="serif-thin text-[20px] lg:text-[24px] leading-[1.16] tracking-[-0.03em]">` title + `<p class="mt-2 font-mono text-[12px] uppercase leading-[19.2px]">` excerpt.
  - Items (date / title / excerpt). First eight: `9.6.2026` / `Updated $PRG tokenomics` / `PRG is the token of the Perigee network. We are announcing our updated tokenomics.`; `17.7.2025` / `Everything Perigee (Ed. 12)` / `Perigee is Velara on Meridian, the best place for apps. The Everything Perigee newsletter keeps you up to date with the ecosystem.`; `1.7.2025` / `Everything Perigee (Ed. 11)` / same excerpt as Ed. 12; `12.6.2025` / `Mainnet upgrade: local fee markets` / `Hot accounts no longer price out the rest of the chain. Fees stay flat while one app spikes.`; `28.5.2025` / `$1M bug bounty is live` / `Perigee Labs and an audit partner open a $1M bounty across the bridge, sequencer and prover.`; `9.5.2025` / `Creator program is open` / `Grants, co-marketing and office hours for teams shipping consumer apps on Perigee.`; `22.4.2025` / `Perigee Labs raises $40M` / `A Series A led by Northline and Halcyon to scale the VVM rollup and its bridge.`; `3.4.2025` / `Everything Perigee (Ed. 10)` / same excerpt as Ed. 12. Then 63 more cards generated in a loop: `Everything Perigee (Ed. N)` with N counting down from 9 to 1 (9 cards, excerpt same as Ed. 12), followed by `Community call #N` with N counting down from 54 to 1 (54 cards, excerpt `Recording and notes from the monthly builder call: upgrades shipped, grants awarded and what comes next.`); every generated card is dated `1.3.2025`. Total 71 cards.

14. The Investors (`<section>`):
- Container: `bg-white py-6 text-black`.
- Animation: each name cell gets class `focus` with `style={{ animationDelay: `${i}s` }}` (i = 0…8), running the 9s focus-cycle CSS.
- Layout: centered header, then `grid grid-cols-1 gap-6 px-5 md:grid-cols-2 lg:grid-cols-3 lg:px-0 mt-[70px]`.
- Content:
  - `<h2 class="text-center font-mono text-[16px] uppercase tracking-[0.2em] leading-[25px]">Backed by<span class="h-display mt-2 block font-display text-[40px] lg:text-[80px] font-bold leading-[0.8] tracking-[-0.02em]">Great investors<br/>&amp; angels</span></h2>`
  - Checker glyph below it (`mx-auto mt-4 block`): `<svg viewBox="0 0 46 34" width="46" height="34" fill="#000000"><rect x="0" y="0" width="8" height="8"/><rect x="16" y="0" width="8" height="8"/><rect x="32" y="0" width="8" height="8"/><rect x="8" y="8" width="8" height="8"/><rect x="24" y="8" width="8" height="8"/><rect x="0" y="16" width="8" height="8"/><rect x="16" y="16" width="8" height="8"/><rect x="32" y="16" width="8" height="8"/><rect x="8" y="26" width="8" height="8"/><rect x="24" y="26" width="8" height="8"/></svg>`
  - Nine cells `<div class="relative flex h-[152px] items-center justify-center">`: arcs SVG `absolute inset-0 h-full w-full` `<svg viewBox="0 0 464 152" fill="none" stroke="#000000" stroke-width="1" preserveAspectRatio="none"><path d="M72 2C18 38 18 114 72 150"/><path d="M392 2c54 36 54 112 0 148"/></svg>` and the name `<span class="focus serif-thin relative text-[46px] leading-none tracking-[-0.01em]">`. Names in order: Northline, Halcyon, Tern Capital, Oriel Ventures, Basalt, Quill Labs, Ada Kerr, Tomas Reyes, Lin Okafor.

15. The CTA (`<section>`):
- Container: `flex h-[540px] lg:h-[640px] flex-col items-center justify-center bg-black px-5 text-center text-white`.
- Animation: social links `transition-opacity duration-200 hover:opacity-70`.
- Layout: label, `<h2>`, letter row, heading line, icons.
- Content:
  - Label "Perigee everything" (`font-mono text-[16px] uppercase tracking-[0.2em] leading-[25px]`)
  - `<h2 class="h-display mt-4 text-[64px] lg:text-[96px] font-bold leading-[0.83] tracking-[-0.03em] uppercase">Join the</h2>`
  - Letter row (`my-6 flex items-center justify-center gap-0 text-accent`, `aria-label="Perigee"`): seven SVGs, each `h-[40px] w-[44px] lg:h-[72px] lg:w-[96px]`, `viewBox="0 0 92 100" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="22" stroke-linejoin="miter"`, with `<g transform="skewX(-12) translate(18 0)">` and one of these paths in order: P `M11 100V11h32a22 22 0 0 1 0 44H11`, E `M62 11H11v89h51M11 55h41`, R `M11 100V11h32a22 22 0 0 1 0 44H11M40 55l24 45`, I `M35 11v89`, G `M62 11H11v89h51V58H40`, E, E.
  - `<div class="h-display text-[64px] lg:text-[96px] font-bold leading-[0.83] tracking-[-0.03em] uppercase">Community</div>`
  - Icons row (`mt-14 flex items-center justify-center gap-8 text-accent`): links with lucide `Twitter (size 32)` and `MessageCircle (size 32)`, `aria-label`s "X" and "Discord".

16. The Footer (`<footer>`):
- Container: `bg-accent p-5 text-black lg:p-12`.
- Animation: links `transition-opacity duration-200 hover:opacity-70`.
- Layout: `grid grid-cols-2 gap-4 lg:grid-cols-9`, then the wordmark below.
- Content:
  - Column 1 (`flex flex-col gap-[2px] text-[12px] font-bold uppercase tracking-[0.13em] leading-[19px]`): Blog, Contact, Terms, Privacy policy, Cookie policy.
  - Column 2 (same classes): Why Perigee?, Careers, Onchain data, Developer docs, Brand kit, Hackathon.
  - Column 3 (`col-span-2 lg:col-span-7 flex flex-col items-start lg:items-end gap-4`): tagline `<div class="text-[24px] lg:text-[32px] font-bold leading-none tracking-[-0.03em] uppercase">Velara <span class="serif-thin normal-case tracking-[-0.03em]">( on )</span> Meridian</div>`; icon row `flex items-center gap-4` with lucide `Instagram, Youtube, MessageCircle, Twitter (size 24)` links (`aria-label`s "Instagram", "YouTube", "Discord", "X"); `<div class="font-mono text-[12px] uppercase">© 2026 Perigee Labs</div>`.
  - Wordmark (`mt-10 lg:mt-12 block h-[64px] w-full lg:h-[144px]`, `aria-label="Perigee"`): the nav SVG from section 5 with `preserveAspectRatio="none"` so it stretches to the full width.

17. Responsive Notes:
- Below `lg` (1024px, tablets included): nav shows logo, language switch and the menu button; hero headline lines are 72px / 64px / 72px inside a 44.8px `<h1>`, hero buttons stack full-width at 50px; marquee 70px tall with 24px text; bento, stats and build collapse to one column, investors to two (one below `md`); push disc shrinks to 230px (and with the window below 390px); stats columns are 486px; the news rail becomes a vertical stack of three 240px cards plus a mint "See all"; CTA letters 44×40px.
- Respect `prefers-reduced-motion`: stop the marquee, the spin and the focus-cycle (`animation: none`) and skip the hero enter animation.

18. Language (EN / 中文):
- The switch from section 5 toggles `lang`; `localStorage.lang` persists it (read/write wrapped in try/catch); `<html lang>` becomes `en` or `zh-CN`; `<title>` is "Perigee — Velara on Meridian" in English and "Perigee — Meridian 上的 Velara" in Chinese.
- In Chinese: Chinese glyphs in display headings fall back to ZCOOL QingKe HuangYou (Latin words keep Barlow Condensed 700), body uses Noto Sans SC, thin serif words become weight 300, letter-spacing on `tracking-*` classes is zeroed, and `.h-display` line-height becomes 1.1.
- Brand and chain names (Perigee, Velara, Meridian, VVM, PRG, MRD, Northline, Halcyon, Tern Capital, Oriel Ventures, Basalt, Quill Labs, Ada Kerr, Tomas Reyes, Lin Okafor, Defi) stay in English. The dictionary must be exactly this:
```json
{
  "About": "关于",
  "Builders": "开发者",
  "Careers": "招聘",
  "Ecosystem": "生态",
  "Start building": "开始构建",
  "Menu": "菜单",
  "Perigee home": "Perigee 首页",
  "Perigee is": "Perigee 就是",
  "on": "搭在",
  "Meridian's first VVM L2": "Meridian 上第一条 VVM 二层网络",
  "Bridge to Perigee": "跨链到 Perigee",
  "Build on Perigee": "在 Perigee 上构建",
  "Meridian's": "Meridian",
  "fastest": "最快的",
  "Layer 2": "二层网络",
  "Powered by": "由",
  "VVM": "VVM 驱动",
  "Play film": "播放影片",
  "Prioritize scale and UX": "把规模和体验放在第一位",
  "Velara's": "Velara 的",
  "speed": "速度",
  "The highest-throughput, production-proven execution environment in crypto, built for sustained TPS": "加密世界里吞吐量最高、经过生产验证的执行环境，为持续高 TPS 而生",
  "Learn more": "了解更多",
  "Build where the users and assets are": "去用户和资产所在的地方构建",
  "liquidity": "流动性",
  "Meridian holds $70B in stablecoins, $58B in TVL and the second-largest asset in crypto, MRD, with a market cap of $410B.": "Meridian 上有 700 亿美元稳定币、580 亿美元 TVL，以及市值 4100 亿美元、全加密第二大的资产 MRD。",
  "Push onchain": "把一切推上链",
  "with": "就用",
  "Defi": "Defi",
  "Gaming": "游戏",
  "Consumer": "消费应用",
  "$480B+": "4800 亿美元+",
  "Assets on Meridian": "Meridian 上的资产",
  "$0.0003": "0.0003 美元",
  "Est. transaction fee": "预估单笔手续费",
  "Onchain frameworks": "链上游戏框架",
  "Spin up on-chain games in days": "几天内上线一款链游",
  "Next-gen 2D engines": "新一代 2D 引擎",
  "Optimize for game quality and time to market": "为游戏品质和上线速度优化",
  "420K+": "42 万+",
  "Active Meridian addresses": "Meridian 活跃地址",
  "Existing identity layer": "现成的身份层",
  "Compatible with all ecosystems": "兼容所有生态",
  "Build": "构建",
  "Resources": "开发资源",
  "Perigee Network, a Meridian VVM L2, combines the best of Meridian and Velara. It's where the fastest execution environment meets the deepest liquidity.": "Perigee 网络是 Meridian 上的 VVM 二层，集 Meridian 与 Velara 之长：最快的执行环境，遇上最深的流动性。",
  "News": "新闻",
  "See all": "查看全部",
  "Announcements": "公告",
  "Updated $PRG tokenomics": "$PRG 代币经济更新",
  "PRG is the token of the Perigee network. We are announcing our updated tokenomics.": "PRG 是 Perigee 网络的代币，我们公布了更新后的代币经济模型。",
  "Everything Perigee (Ed. 12)": "Perigee 周报（第 12 期）",
  "Everything Perigee (Ed. 11)": "Perigee 周报（第 11 期）",
  "Everything Perigee (Ed. 10)": "Perigee 周报（第 10 期）",
  "Everything Perigee (Ed. 9)": "Perigee 周报（第 9 期）",
  "Everything Perigee (Ed. 8)": "Perigee 周报（第 8 期）",
  "Everything Perigee (Ed. 7)": "Perigee 周报（第 7 期）",
  "Everything Perigee (Ed. 6)": "Perigee 周报（第 6 期）",
  "Everything Perigee (Ed. 5)": "Perigee 周报（第 5 期）",
  "Everything Perigee (Ed. 4)": "Perigee 周报（第 4 期）",
  "Everything Perigee (Ed. 3)": "Perigee 周报（第 3 期）",
  "Everything Perigee (Ed. 2)": "Perigee 周报（第 2 期）",
  "Everything Perigee (Ed. 1)": "Perigee 周报（第 1 期）",
  "Perigee is Velara on Meridian, the best place for apps. The Everything Perigee newsletter keeps you up to date with the ecosystem.": "Perigee 是 Meridian 上的 Velara，最适合做应用的地方。Perigee 周报带你跟上生态的每一步。",
  "Mainnet upgrade: local fee markets": "主网升级：本地费用市场",
  "Hot accounts no longer price out the rest of the chain. Fees stay flat while one app spikes.": "热门账户不再挤占整条链，一个应用爆火时其他人的手续费依然平稳。",
  "$1M bug bounty is live": "100 万美元漏洞赏金上线",
  "Perigee Labs and an audit partner open a $1M bounty across the bridge, sequencer and prover.": "Perigee Labs 联合审计伙伴，面向跨链桥、排序器和证明器开放 100 万美元赏金。",
  "Creator program is open": "创作者计划开放申请",
  "Grants, co-marketing and office hours for teams shipping consumer apps on Perigee.": "为在 Perigee 上做消费应用的团队提供资助、联合推广和答疑时间。",
  "Perigee Labs raises $40M": "Perigee Labs 完成 4000 万美元融资",
  "A Series A led by Northline and Halcyon to scale the VVM rollup and its bridge.": "由 Northline 和 Halcyon 领投的 A 轮，用于扩展 VVM Rollup 及其跨链桥。",
  "Recording and notes from the monthly builder call: upgrades shipped, grants awarded and what comes next.": "每月开发者电话会的录音与纪要：已上线的升级、已发放的资助，以及接下来的计划。",
  "Backed by": "支持方",
  "Great investors": "优秀的投资机构",
  "& angels": "与天使投资人",
  "Perigee everything": "一切皆 Perigee",
  "Join the": "加入",
  "Community": "社区",
  "Blog": "博客",
  "Contact": "联系我们",
  "Terms": "条款",
  "Privacy policy": "隐私政策",
  "Cookie policy": "Cookie 政策",
  "Why Perigee?": "为什么选 Perigee？",
  "Onchain data": "链上数据",
  "Developer docs": "开发文档",
  "Brand kit": "品牌素材",
  "Hackathon": "黑客松",
  "( on )": "（搭在）",
  "© 2026 Perigee Labs": "© 2026 Perigee Labs",
  "Instagram": "Instagram",
  "YouTube": "YouTube",
  "Discord": "Discord",
  "X": "X",
  "Language": "语言",
  "Velara": "Velara",
  "Meridian": "Meridian",
  "Perigee": "Perigee"
}
```
  Generated card titles `Community call #N` translate as `社区电话会 #N`; `Everything Perigee (Ed. N)` as `Perigee 周报（第 N 期）` (build the key at render time, the twelve explicit entries above cover Ed. 1–12).

19. Design Constraints (do not deviate):
- Use exactly these colors and no others: `#000000`, `#ffffff`, `#a1fea0`, plus `rgba(255,255,255,…)` only inside the giant NEWS fade and black at 70% / 40% opacity for the card meta row. Do not introduce additional accent colors, tints or greens.
- Do not add box-shadows anywhere; depth between white cells comes only from the 1px black gaps (`gap-px bg-black`).
- Do not add gradients, glows or background patterns beyond the corona ring glow, the starfield dots and the NEWS text fade specified above.
- Use only these type voices: Barlow Condensed 700 / 500, Instrument Serif 100 (rendered 400) and IBM Plex Mono 400. Do not use weights 300–600 of Barlow Condensed.
- Do not add scroll-reveal animations, parallax or hover lifts on cards; the only motion is the hero enter stagger, the two marquees, the spinning play ring, the investor focus cycle and the hover color swaps.
- Do not add sections, badges, icons or copy that are not listed above.
