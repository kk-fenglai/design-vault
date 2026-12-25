Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a full-bleed green poster page for a community cycling club: stacked uppercase headlines, a tilted white strip button, cut-paper stickers, a skewed paper form and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet: `https://fonts.googleapis.com/css2?family=Archivo:wght@800;900&family=Archivo+Black&family=Noto+Sans+SC:wght@700;900&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Archivo", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-cta: "Archivo Black", "Noto Sans SC", sans-serif;
  --color-forest: #347e3d;
  --color-lime: #7baa27;
  --color-pine: #00664e;
  --color-paper: #ffffff;
  --color-ink: #000000;
  --color-hint: #b3b3b3;
}
```
All sizes on this page are viewport units: mobile values first, `md:` (768px+) values for desktop. At 1440px wide the desktop type scale is h1 112px (7.78vw), section h2 96px (6.67vw), promise h2 110px (7.64vw), body copy 30px (2.08vw), strip button 114px (7.92vw); at 390px the h1 is 43.68px (11.2vw).

2. Custom CSS Effects:
Add this exact custom CSS (poster type, body copy, the tilted strip button `.cta-btn`, the language buttons, the skewed paper inputs `.field`, the slide-in send strip `.send-btn`, the FAQ accordion and the sticker fade-in):
```css
html, body { overflow-x: clip; }
html { background: #347e3d; color: #000000; -webkit-font-smoothing: antialiased; }
body { background: #347e3d; margin: 0; }
.poster { font-family: "Archivo", "Noto Sans SC", sans-serif; font-weight: 800; text-transform: uppercase; letter-spacing: -0.02em; }
.copy { font-family: "Archivo", "Noto Sans SC", sans-serif; font-weight: 900; line-height: 1; letter-spacing: -0.01em; }
.copy a, .foot-link { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 3px; transition: color .3s ease; }
.copy a:hover, .foot-link:hover { color: #ffffff; }
html[lang="zh-CN"] .poster, html[lang="zh-CN"] .copy, html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .poster { font-weight: 900; }
html[lang="zh-CN"] .zh-tall { line-height: 1.3; }
html[lang="zh-CN"] .zh-h1 { max-width: 58vw; }
@media (min-width: 768px) { html[lang="zh-CN"] .perk-last { margin-left: 0; } html[lang="zh-CN"] .zh-h1 { max-width: 44vw; } html[lang="zh-CN"] .zh-h2 { font-size: 5.8vw; } }
html[lang="zh-CN"] .copy { line-height: 1.35; font-weight: 700; }

/* tilted white strip button */
.cta-btn { position: absolute; font-family: "Archivo Black", "Noto Sans SC", sans-serif; font-weight: 400; display: flex; align-items: center; justify-content: center; background: #ffffff; color: #000000; transform: rotate(-6deg);
  clip-path: polygon(3% 0, 97% 0, 100% 32%, 99% 72%, 96% 100%, 4% 100%, 0 70%, 1% 30%); transition: transform .5s ease; }
.cta-btn span { font-family: "Archivo Black", "Noto Sans SC", sans-serif; font-weight: 400; text-transform: uppercase; letter-spacing: -0.01em; line-height: 1; transition: letter-spacing .3s ease; }
.cta-btn:hover { transform: rotate(-4deg); }
.cta-btn:hover span { letter-spacing: 0.03em; }
@media (max-width: 767px) { .cta-btn { transform: rotate(-20deg); } .cta-btn:hover { transform: rotate(-18deg); } }

/* language switch */
.lang-btn { font-family: "Archivo", "Noto Sans SC", sans-serif; font-weight: 800; text-transform: uppercase; line-height: 1; color: #000000; transition: color .3s ease, opacity .3s ease; cursor: pointer; background: none; border: 0; padding: 0; }
.lang-btn[aria-pressed="true"] { color: #ffffff; }
.lang-btn:hover { opacity: .7; }

/* skewed paper inputs */
.field { position: relative; display: block; background: #ffffff; box-shadow: 0 4px 34px rgba(0,0,0,.25); }
.field input, .field select { width: 100%; height: 100%; border: 0; outline: 0; background: transparent; appearance: none; -webkit-appearance: none; color: #000000;
  font-family: "Archivo", "Noto Sans SC", sans-serif; font-weight: 800; text-transform: uppercase; letter-spacing: -0.03em; font-size: inherit; padding: 0 1em; cursor: text; }
.field select { cursor: pointer; }
.field-hint { position: absolute; left: 1em; top: 50%; transform: translateY(-50%); color: #b3b3b3; pointer-events: none; font-family: "Archivo", "Noto Sans SC", sans-serif; font-weight: 800; text-transform: uppercase; letter-spacing: -0.03em; transition: opacity .3s ease; white-space: nowrap; }
.field input:not(:placeholder-shown) ~ .field-hint, .field select:valid ~ .field-hint { opacity: 0; }
.field:focus-within { outline: 4px solid #000000; outline-offset: 0; }

.send-btn { display: flex; align-items: center; justify-content: center; background: #ffffff; color: #000000; cursor: pointer; border: 0;
  clip-path: polygon(3% 0, 97% 0, 100% 35%, 98% 100%, 2% 100%, 0 65%); transform: rotate(-7deg) translateX(-60px); opacity: 0; transition: transform .5s ease, opacity .5s ease, letter-spacing .3s ease; }
.send-btn.in { transform: rotate(-7deg); opacity: 1; }
.send-btn:hover { letter-spacing: 0.03em; }

/* FAQ */
.faq-panel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .5s ease; }
.faq-item.open .faq-panel { grid-template-rows: 1fr; }
.faq-plus { transition: transform .5s ease; flex: none; }
.faq-item.open .faq-plus { transform: rotate(45deg); }

/* sticker fade-in */
.sticker { opacity: 0; transition: opacity .6s ease; }
.sticker.in { opacity: 1; }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { transition: none !important; animation: none !important; } .sticker, .send-btn { opacity: 1; } }
```

3. Main App Structure (`App.tsx`):
- Wrap the page in `<main className="relative font-sans">`. The page background is `#347e3d`; every section paints its own full-width flat color. No images, no videos, no gradients.
- First child of `<main>`: a hidden SVG sprite `<svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true"><defs>…</defs></svg>` with these exact five cut-paper symbols (black shapes; the cut lines inside use `var(--cut)`, which every section sets to its own background color with `style={{ "--cut": "<hex>" }}` so the cuts look punched through):
```html
<symbol id="s-bike" viewBox="0 0 200 200">
  <g fill="none" stroke="#000000" stroke-width="14" stroke-linejoin="miter" stroke-linecap="butt">
    <polygon points="87,150 65,172 35,172 13,150 13,120 35,98 65,98 87,120"/>
    <polygon points="187,150 165,172 135,172 113,150 113,120 135,98 165,98 187,120"/>
    <path d="M50 135 L92 135 L132 80 L74 80 Z M92 135 L68 50 M150 135 L124 42 M52 50 L86 50 M108 38 L144 46"/>
  </g>
  <polygon points="82,125 102,125 102,145 82,145" fill="#000000"/>
</symbol>
<symbol id="s-tree" viewBox="0 0 200 200">
  <polygon fill="#000000" points="100,8 128,22 150,18 160,44 182,58 170,84 186,108 160,122 140,142 112,132 100,150 86,132 58,144 40,122 14,108 30,84 18,58 42,44 52,18 74,22"/>
  <polygon fill="#000000" points="90,128 110,128 116,196 84,196"/>
  <path d="M100 160 L100 56 M100 104 L66 76 M100 90 L134 62 M100 124 L130 106" fill="none" stroke="var(--cut)" stroke-width="9" stroke-linejoin="miter"/>
  <polygon fill="var(--cut)" points="56,66 68,48 78,70"/>
  <polygon fill="var(--cut)" points="132,88 150,78 148,100"/>
</symbol>
<symbol id="s-pine" viewBox="0 0 200 200">
  <polygon fill="#000000" points="100,4 120,30 108,32 134,62 116,64 146,98 124,100 156,138 112,140 114,196 86,196 88,140 44,138 76,100 54,98 84,64 66,62 92,32 80,30"/>
  <path d="M100 40 L100 176" fill="none" stroke="var(--cut)" stroke-width="8"/>
</symbol>
<symbol id="s-sun" viewBox="0 0 200 200">
  <g fill="#000000">
    <polygon points="88,49 100,6 111,49"/><polygon points="127,55 166,33 144,72"/><polygon points="150,88 194,100 150,111"/><polygon points="144,127 166,166 127,144"/>
    <polygon points="111,150 100,194 88,150"/><polygon points="72,144 33,166 55,127"/><polygon points="49,111 6,100 49,88"/><polygon points="55,72 33,33 72,55"/>
    <polygon points="138,116 116,138 83,138 61,116 61,83 83,61 116,61 138,83"/>
  </g>
  <polygon fill="var(--cut)" points="80,92 92,92 92,104 80,104"/><polygon fill="var(--cut)" points="108,92 120,92 120,104 108,104"/>
  <polygon fill="var(--cut)" points="80,116 120,116 112,126 88,126"/>
</symbol>
<symbol id="s-plus" viewBox="0 0 60 60">
  <polygon fill="#000000" points="23,2 37,4 36,23 58,23 57,37 37,36 38,58 23,57 24,37 2,38 3,23 23,24"/>
</symbol>
  
```
- Every sticker is drawn as `<svg viewBox="0 0 200 200" className="…" aria-hidden="true"><use href="#s-<name>" /></svg>` (the plus uses `viewBox="0 0 60 60"`).

4. Content Wrapper:
No max-width wrapper. Sections run edge to edge in this exact order: Hero, Manifesto, Routes, Perks, Apply, FAQ, Footer. Horizontal padding everywhere is `px-[3.2vw] md:px-[2.78vw]`.

5. The Hero (`<section>`, background `#347e3d`):
- Container: `relative min-h-[176vw] overflow-hidden bg-forest px-[3.2vw] pt-[4vw] md:min-h-[56.6vw] md:px-[2.78vw] md:pt-[2.78vw]`, `--cut: #347e3d`.
- Animation: entrance none; scroll reveal none; hover on the strip button only (from `.cta-btn`: rotate −6° → −4° in 0.5s, label letter-spacing −0.01em → 0.03em in 0.3s).
- Layout: logo in flow on mobile (top-left), `md:absolute md:right-[2.78vw] md:top-[2.78vw]` on desktop; h1 below it; strip button and language switch absolutely positioned.
- Content:
  - Logo link (`href="#"`, `aria-label="Crankside Cycle Club home"`, `flex items-start gap-[2vw] md:gap-[1vw]`): the bike sticker (`hidden h-[8.5vw] w-[8.5vw] md:block`) and a three-line wordmark `poster block text-[9vw] leading-[0.82] md:text-[3.9vw]` with block spans "Crankside" / "Cycle" / "Club".
  - h1 `poster zh-tall zh-h1 mt-[3vw] max-w-[80vw] text-[11.2vw] leading-[0.93] md:mt-0 md:max-w-[71vw] md:text-[7.78vw]` with two block spans: "City-wide community cycling club" (`text-paper`) and "with night-ride roots" (`text-ink`). At 1440px it breaks into CITY-WIDE / COMMUNITY / CYCLING CLUB (white) and WITH NIGHT-RIDE / ROOTS (black).
  - Strip button: `<a href="#apply" className="cta-btn left-[3vw] top-[112vw] h-[17vw] w-[84vw] text-[8.8vw] md:left-[1.7vw] md:top-[37vw] md:h-[13.5vw] md:w-[97vw] md:text-[7.92vw]"><span>Join the ride</span></a>` — a white chamfered band rotated −6° (−20° below `md`) that crosses the full width under the headline.
  - Mobile-only tree sticker: `absolute bottom-[4vw] right-[6vw] h-[36vw] w-[36vw] md:hidden`.
  - Language switch (see section 12): `absolute right-[3.2vw] top-[4vw] flex gap-[3vw] md:bottom-[3.2vw] md:right-[2.78vw] md:top-auto md:gap-[1.6vw]` — top-right on mobile, bottom-right on desktop.

6. The Manifesto (`<section>`, background `#7baa27`):
- Container: `relative overflow-hidden bg-lime px-[3.2vw] pb-[10vw] pt-[6vw] md:px-[2.78vw] md:pb-[80px] md:pt-[40px]`, `--cut: #7baa27`.
- Animation: scroll reveal on the two sticker groups: `initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "0px 0px -80px 0px" }} transition={{ duration: 0.6, ease: "easeOut" }}`, second group `delay: 0.15`. Hover: copy links turn `#ffffff` in 0.3s. No entrance animation.
- Layout: block flow; on desktop the sticker row is `md:absolute md:bottom-[4vw] md:right-[4.9vw] md:h-[40vw] md:w-[37.5vw]`, copy on the left `md:max-w-[47vw]`.
- Content:
  - h2 `poster zh-tall zh-h2 max-w-[1088px] text-[12vw] leading-[0.99] md:text-[6.67vw]`: "We ride together and keep our streets moving" (3 lines at 1440px).
  - Sticker row `stickers mt-[8vw] flex h-[86vw] items-end justify-between md:mt-0 …` with two `relative h-full w-[48%]` groups: group 1 = sun (`absolute left-0 top-[18%] w-[56%]`) + tree (`absolute bottom-0 right-[-6%] w-[96%]`); group 2 = pine (`absolute right-0 top-0 w-[84%] rotate-[14deg]`) + bike (`absolute bottom-[2%] left-[-4%] w-[104%] -rotate-[8deg]`).
  - Copy block 1 `copy mt-[8vw] space-y-[4vw] text-[5.33vw] md:mt-[100px] md:max-w-[47vw] md:space-y-[1.05vw] md:text-[2.08vw]`:
    - "We are a crew of everyday riders from the river district who have been reclaiming city streets for bikes since 2011"
    - "Our volunteers drew up the first protected-lane petition in town, ran free repair nights under the railway bridge, and hosted winter workshops and [open-air film screenings] to make riding safer for commuters, kids and couriers." (bracketed part is an `<a href="#">`)
  - Copy block 2 `copy mt-[4vw] text-[5.33vw] md:mt-[1.05vw] md:max-w-[47vw] md:text-[2.08vw]`: "Our Lights On campaign in 2023 was backed by [Bike Kitchen Collective], [Street Space Weekly], [The Commuter Gazette] and others." (three links; the ", " separators go through `t()` so Chinese shows "、").

7. The Routes (`<section>`, background `#00664e`):
- Container: `relative bg-pine px-[3.2vw] pb-[12vw] pt-[6vw] md:min-h-[62.7vw] md:px-[2.78vw] md:pb-[170px] md:pt-[40px]`, `--cut: #00664e`.
- Animation: none.
- Layout: one stacked headline; the heart sticker follows in flow on mobile (`relative mx-auto mt-[8vw] w-[86vw]`) and sits `md:absolute md:right-[5vw] md:top-[30vw] md:mt-0 md:w-[39vw]` on desktop.
- Content:
  - h2 `poster zh-tall text-[12.8vw] leading-[0.9] md:text-[7.64vw]` with block spans "Our routes are hand-picked" (`text-ink`) and "We only lead rides we'd want to join ourselves" (`text-paper md:max-w-[54vw]`) — 7 lines at 1440px.
  - Heart: `<svg viewBox="0 0 200 180" className="block w-full"><polygon fill="#ffffff" points="30,22 70,8 100,36 130,6 174,18 194,58 180,102 102,176 22,104 6,60" /></svg>` with an overlaid `<p className="poster zh-tall absolute left-0 right-0 top-[30%] -rotate-[5deg] text-center text-[9vw] leading-[0.9] md:text-[4.4vw]">` holding block spans "Steady" / "Social" / "Scenic".

8. The Perks (`<section>`, background `#347e3d`):
- Container: `relative overflow-hidden bg-forest px-[3.2vw] pb-[8vw] pt-[6vw] md:px-[2.78vw] md:pb-[100px] md:pt-[53px]`, `--cut: #347e3d`; inner `relative md:h-[52.5vw]`.
- Animation: none.
- Layout: mobile stacks title, a `relative mt-[4vw] h-[52vw]` sticker box and the list; desktop pins the list top-right and the stickers bottom-left (`md:static` sticker box, absolute stickers).
- Content:
  - h3 `poster zh-tall max-w-[80vw] text-[11.2vw] leading-[0.88] md:max-w-[45vw] md:text-[6.4vw]`: block spans "Membership perks" and "(16+)".
  - Tree `absolute left-0 top-0 w-[44vw] md:left-[2vw] md:top-[30vw] md:w-[21vw]`; bike `absolute right-0 top-[2vw] w-[50vw] -rotate-[12deg] md:left-[21vw] md:right-auto md:top-[21vw] md:w-[22vw]`.
  - List `poster mt-[4vw] space-y-[3.4vw] text-[4.9vw] leading-[1.02] text-paper md:absolute md:right-0 md:top-[1vw] md:mt-0 md:w-[41vw] md:space-y-[3.6vw] md:text-[2.5vw]`, five items with a staircase indent: "A weekly calendar of social, gravel and night routes for every pace" (`md:ml-[6vw]`), "Learn new skills at our monthly repair and tune-up nights" (`md:ml-[4.6vw]`), "Ride easy knowing every route is scouted and marshalled" (`md:ml-[2vw]`), "Meet and ride with friendly neighbours across the city" (`md:ml-0`), "Discounted parts and service at partner workshops" (`perk-last md:-ml-[19vw]`).

9. The Apply form (`<section id="apply">`, background `#7baa27`):
- Container: `relative bg-lime px-[3.2vw] pb-[10vw] pt-[6vw] md:px-[2.78vw] md:pb-[60px] md:pt-[40px]`.
- Animation: the send strip slides in when it enters the viewport (IntersectionObserver, `rootMargin: "0px 0px -80px 0px"`, adds class `in`: `translateX(-60px)` + opacity 0 → 0 offset + opacity 1, 0.5s ease, rotation stays −7°). Hover: send strip letter-spacing → 0.03em in 0.3s. Field hints fade out (0.3s) once a value is entered.
- Layout: `form` is `mt-[6vw] flex flex-col md:mt-[2.8vw] md:h-[51.5vw]`; each field is a white tilted band with its own left offset and width.
- Content:
  - h2 `poster zh-tall text-[11.2vw] leading-[0.99] md:text-[6.67vw]`: "Request a membership".
  - Sub line `poster mt-[1vw] text-[4.6vw] leading-none text-paper md:mt-[0.4vw] md:text-[2.5vw]`: "No fees to start. We never share your details."
  - Five `<label className="field h-[13vw] text-[4.2vw] md:h-[6.6vw] md:text-[2.8vw] …">` each holding the control (`placeholder=" "`) followed by `<span className="field-hint">`:
    1. "Full name*" — text, required, `w-[94%] -rotate-[1.5deg] md:ml-[0.7vw] md:w-[91.7vw]`
    2. "Neighbourhood*" — text, required, `mt-[2.4vw] ml-[5vw] w-[80%] rotate-[0.6deg] md:ml-[37.5vw] md:mt-[0.6vw] md:w-[45vw]`
    3. "Email*" — email, required, `mt-[2.4vw] ml-[1vw] w-[96%] -rotate-[0.6deg] md:ml-[12.2vw] md:mt-[0.6vw] md:w-[71.7vw]`
    4. "Phone or messenger" — text, optional, `mt-[2.4vw] w-[96%] rotate-[0.5deg] md:ml-[1.2vw] md:mt-[0.6vw] md:w-[86.3vw]`
    5. "Usual riding pace*" — required `<select>` with an empty hidden first option and "Easy cruiser", "Steady commuter", "Fast and far"; `mt-[2.4vw] ml-[2vw] w-[94%] -rotate-[1.5deg] md:ml-[6.9vw] md:mt-[0.6vw] md:w-[64vw]`; a grey down triangle `<svg viewBox="0 0 20 16" className="pointer-events-none absolute right-[1em] top-1/2 h-[0.5em] w-[0.6em] -translate-y-1/2"><polygon points="0,0 20,0 10,16" fill="#b3b3b3" /></svg>`.
  - Submit: `<button type="submit" className="send-btn mt-[8vw] ml-[8vw] h-[16vw] w-[80vw] md:ml-[48vw] md:mt-[4vw] md:h-[8.4vw] md:w-[42vw]"><span className="font-cta text-[7vw] uppercase leading-none md:text-[4.4vw]">Send request</span></button>`. On submit, `preventDefault()` and swap the label to "Thanks — see you out there".

10. The FAQ (`<section>`, background `#347e3d`):
- Container: `relative bg-forest px-[3.2vw] py-[6vw] md:px-[2.78vw] md:py-[40px]`; list `faq-list space-y-[5vw] md:space-y-[4.6vw]`.
- Animation: accordion — `.faq-panel` grid rows 0fr → 1fr in 0.5s; the plus rotates 45° in 0.5s. Several items can be open at once. No scroll reveal.
- Layout: each `faq-item` is a full-width `<button type="button" aria-expanded={open} className="flex w-full items-start justify-between gap-[4vw] text-left">` with the question and the plus, then the panel.
- Content: question `poster zh-tall text-[7.2vw] leading-[0.94] md:text-[4.3vw]`; plus sticker `faq-plus mt-[0.6vw] h-[6vw] w-[6vw] md:h-[4.2vw] md:w-[4.2vw]`; answer `<div className="faq-panel"><div className="overflow-hidden"><p className="copy pt-[3vw] text-[5vw] md:max-w-[1088px] md:pt-[1.4vw] md:text-[2.08vw]">`. Items:
  - "Who can join Crankside Cycle Club?" — "Anyone aged 16 or over who lives, works or studies in the city. Under-18s ride with a signed parent form."
  - "How much does membership cost?" — "Joining is free. Supporting members chip in four euros a month, which pays for tools, lights and route maps."
  - "Do I need my own bike or special gear?" — "Any working bike is fine. We lend helmets and lights, and the repair crew can get an old bike rolling again."
  - "When does the riding season start?" — "We ride all year. Spring opens with a big group ride on the first Sunday of March."
  - "Can I bring a friend along?" — "Yes. Every member can bring a guest to two rides before they decide to sign up."
  - "What happens if it rains on ride day?" — "Light rain, we roll. Storm warning, we move to the workshop for coffee and a repair session."

11. The Footer (`<footer>`, background `#00664e`):
- Container: `relative bg-pine px-[3.2vw] py-[8vw] md:h-[43.75vw] md:px-[2.78vw] md:py-[62px]`, `--cut: #00664e`.
- Animation: none; links turn `#ffffff` on hover in 0.3s (`.foot-link`).
- Layout: wordmark top-left; sticker cluster centered (`relative mx-auto mt-[4vw] h-[50vw] w-[86vw] md:absolute md:left-[24vw] md:top-[4.4vw] md:mt-0 md:h-[33vw] md:w-[52vw]`); link row `mt-[8vw] flex -rotate-[8deg] flex-wrap justify-between gap-y-[4vw] md:contents` — a tilted 2×2 row on mobile, corner-pinned links on desktop.
- Content:
  - Wordmark `poster text-[9vw] leading-[0.82] md:text-[3.9vw]`: block spans "Crankside" / "Cycle" / "Club".
  - Cluster: tree `absolute bottom-0 left-0 w-[36%]`, pine `absolute bottom-[4%] left-[30%] w-[34%] rotate-[4deg]`, sun `absolute right-0 top-0 w-[22%] md:right-[13%]`, bike `absolute bottom-0 right-0 w-[40%] -rotate-[10deg]`.
  - Links (all `copy foot-link w-[47%] text-[4.6vw] md:absolute md:w-auto md:text-[2.08vw]`): "ride@crankside.example" (`mailto:`, `md:right-[2.78vw] md:top-[62px]`), "Instagram" (`text-right md:bottom-[62px] md:left-[2.78vw] md:text-left`), "Strava" (`md:bottom-[62px] md:left-[18vw]`), "Privacy & Terms" (`text-right md:bottom-[62px] md:right-[2.78vw]`).

12. Language (EN / 中文):
- The page ships in English by default with a Chinese version on the same page. Switch: `<div role="group" aria-label="Language">` with `<button type="button" className="lang-btn text-[6.2vw] md:text-[4vw]" aria-pressed>` "EN" and "中文"; the active button is white (`#ffffff`), the other black; hover opacity 0.7 in 0.3s. It sits in the hero (top-right on mobile, bottom-right on desktop), never hidden.
- Keep `lang` in a `LangContext` (`{ lang, setLang }`), read and write `localStorage.lang` inside try/catch, and set `<html lang>` to `en` / `zh-CN`. `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string, `aria-label` and option goes through `t()`. Brand words (Crankside, Cycle, Club, Instagram, Strava, the three publication names, the email) stay English.
- Chinese uses Noto Sans SC 900 for poster type and 700 for copy, `letter-spacing: 0`, poster line-height 1.3 (`.zh-tall`), narrower `.zh-h1` and smaller `.zh-h2` on desktop, and `.perk-last` loses its negative indent (all in section 2's CSS).
- The Chinese dictionary must be exactly this:
```json
{
  "Crankside Cycle Club — Community riding for the whole city": "Crankside Cycle Club — 全城街坊一起骑",
  "City-wide community cycling club": "全城街坊的骑行俱乐部",
  "with night-ride roots": "从夜骑起家",
  "Join the ride": "一起来骑",
  "We ride together and keep our streets moving": "一起骑车，让街道保持流动",
  "We are a crew of everyday riders from the river district who have been reclaiming city streets for bikes since 2011": "我们是一群来自河畔街区的日常骑手，从 2011 年起一直在为自行车争取城市街道",
  "Our volunteers drew up the first protected-lane petition in town, ran free repair nights under the railway bridge, and hosted winter workshops and": "我们的志愿者发起了城里第一份保护性车道请愿，在铁路桥下办免费修车夜，还组织冬季工作坊和",
  "open-air film screenings": "露天电影放映",
  "to make riding safer for commuters, kids and couriers.": "，让通勤族、孩子和送件骑手都骑得更安全。",
  "Our Lights On campaign in 2023 was backed by": "我们 2023 年的「亮灯骑行」行动得到了",
  "and others.": "等媒体和团体的支持。",
  "Our routes are hand-picked": "每条路线都亲自踩过",
  "We only lead rides we'd want to join ourselves": "只带我们自己也想骑的路",
  "Steady": "稳当",
  "Social": "热闹",
  "Scenic": "风景好",
  "Membership perks": "会员福利",
  "A weekly calendar of social, gravel and night routes for every pace": "每周排满社交骑、砂石路和夜骑路线，快慢都有",
  "Learn new skills at our monthly repair and tune-up nights": "每月修车夜，学会自己调车补胎",
  "Ride easy knowing every route is scouted and marshalled": "每条路线都提前踩点、有人护航，骑得安心",
  "Meet and ride with friendly neighbours across the city": "认识全城的热心街坊，结伴出发",
  "Discounted parts and service at partner workshops": "合作车行的配件和保养都有折扣",
  "Request a membership": "申请入会",
  "No fees to start. We never share your details.": "入会免费，个人信息绝不外传。",
  "Full name*": "姓名*",
  "Neighbourhood*": "所在街区*",
  "Email*": "邮箱*",
  "Phone or messenger": "电话或聊天账号",
  "Easy cruiser": "悠闲慢骑",
  "Steady commuter": "稳定通勤",
  "Fast and far": "又快又远",
  "Usual riding pace*": "平时的骑行节奏*",
  "Send request": "提交申请",
  "Thanks — see you out there": "收到啦，路上见",
  "Who can join Crankside Cycle Club?": "谁可以加入 Crankside Cycle Club？",
  "Anyone aged 16 or over who lives, works or studies in the city. Under-18s ride with a signed parent form.": "年满 16 岁、在本市生活、工作或上学的人都可以。未满 18 岁需要家长签署同意书。",
  "How much does membership cost?": "会员要交多少钱？",
  "Joining is free. Supporting members chip in four euros a month, which pays for tools, lights and route maps.": "入会免费。支持会员每月出 4 欧元，用来添置工具、车灯和路线图。",
  "Do I need my own bike or special gear?": "需要自己的车或专业装备吗？",
  "Any working bike is fine. We lend helmets and lights, and the repair crew can get an old bike rolling again.": "能骑的车就行。头盔和车灯可以借，修车组也能帮你把旧车修好。",
  "When does the riding season start?": "骑行季什么时候开始？",
  "We ride all year. Spring opens with a big group ride on the first Sunday of March.": "我们全年都骑。春季在三月第一个周日用一场大型集体骑行开场。",
  "Can I bring a friend along?": "可以带朋友一起来吗？",
  "Yes. Every member can bring a guest to two rides before they decide to sign up.": "可以。每位会员都能带朋友试骑两次，再决定要不要入会。",
  "What happens if it rains on ride day?": "骑行当天下雨怎么办？",
  "Light rain, we roll. Storm warning, we move to the workshop for coffee and a repair session.": "小雨照骑；有暴雨预警就改去车间，喝咖啡、修车。",
  "Privacy & Terms": "隐私与条款",
  "Crankside Cycle Club home": "Crankside Cycle Club 首页",
  "Language": "语言",
  "Full name": "姓名",
  "Neighbourhood": "所在街区",
  "Email": "邮箱",
  "Usual riding pace": "平时的骑行节奏",
  "(16+)": "（16 岁起）",
  ", ": "、"
}
```

13. Responsive Notes:
- Below `md` every desktop absolute layer returns to flow: logo above the h1, language switch top-right, the strip button rotates −20° (`top-[112vw]`), a tree sticker fills the hero's bottom-right, the manifesto sticker row becomes a two-group row under the h2, the heart and the perks stickers sit under their headings, the form fields stack at 13vw height, and the footer links form a tilted two-by-two row.
- Respect `prefers-reduced-motion` (CSS in section 2 disables transitions and shows stickers and the send strip immediately).

14. Design Constraints (do not deviate):
- Use exactly these colors and no others: #347e3d, #7baa27, #00664e, #ffffff, #000000, plus #b3b3b3 only for form hints and the select triangle.
- Every section is one flat full-bleed color; do not add gradients, photos, videos, textures or background patterns.
- No rounded corners anywhere: buttons are chamfered with `clip-path`, inputs are square white bands, stickers are straight-edged polygons.
- The only box-shadow is the `0 4px 34px rgba(0,0,0,.25)` on the form fields; nothing else casts a shadow.
- Type is only uppercase Archivo 800 (headlines, list, fields), Archivo 900 (body copy, links) and Archivo Black 400 (the two strip buttons); no sentence-case headings and no other weights.
- Stickers are black or white only and move only by the 0.6s opacity fade in the manifesto; no other scroll animations, parallax or entrance animations.
- Do not add a navigation bar, icons from lucide, badges, sections or copy that are not listed above.
