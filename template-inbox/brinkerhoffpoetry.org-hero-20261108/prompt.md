Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a dark aubergine one-screen poetry-film hero: a large serif headline laid over the left edge of an inset landscape photo, with an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400&family=Noto+Serif+SC:wght@400&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Newsreader", "Noto Serif SC", ui-serif, Georgia, serif;
  --font-display: "Newsreader", "Noto Serif SC", ui-serif, Georgia, serif;
  --color-background: #231b1d;
  --color-foreground: #f3efeb;
  --color-photo: #685a47;
}
html, body { overflow-x: clip; }
html { background: #231b1d; color: #f3efeb; -webkit-font-smoothing: antialiased; font-optical-sizing: auto; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .hero-title { line-height: 1.3; }
```
Exactly three colors exist: background aubergine `#231b1d`, cream `#f3efeb` (all text, the link underline, the language switch) and the photo placeholder brown `#685a47` (only visible behind the photo before it loads). Every text uses font weight 400.

2. Custom CSS Effects:
The "hero motion" CSS (the enter animations; motion/react can reproduce the same values, the CSS is the reference):
```css
@keyframes title-rise { from { opacity: 0; transform: translateY(36px); } to { opacity: 1; transform: none; } }
@keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
@keyframes photo-fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes photo-settle { from { transform: scale(1.1); } to { transform: scale(1); } }
.title-rise { display: block; animation: title-rise 1.1s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.35s both; }
.link-fade { animation: fade-in 0.75s ease-out 0.9s both; }
.photo-in { transform-origin: 50% 50%; animation: photo-fade 0.75s ease-out both, photo-settle 3.5s cubic-bezier(0.075, 0.82, 0.165, 1) both; }
@media (prefers-reduced-motion: reduce) { .title-rise, .link-fade, .photo-in { animation: none; } }
```

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `relative min-h-screen bg-background text-foreground font-sans`.
- Background layer: `<div data-s2t-ignore aria-hidden="true" className="fixed inset-0 bg-background" />` as the first child of `<main>` (solid aubergine, no gradient, no texture).
- One image, which must be exactly this URL: `https://images.unsplash.com/photo-1696599282496-2504004b3638?w=1900&h=1330&q=80&auto=format&fit=crop` (dark coastal rocks in a still, misty sea at dusk; photo by Jean Vella on Unsplash). No video, no logo, no icons imported from `lucide-react`.

4. Content Wrapper:
No max-width container. `<main>` holds the background layer and then the hero `<section>`. Nothing else: no navigation bar above it (no logo, no search, no menu), no section below it.

5. The Hero (`<section>`):
- Container: `relative z-10 flex min-h-screen flex-col px-[28px] pt-[115px] pb-[45px] md:mx-auto md:block md:h-screen md:min-h-[640px] md:max-w-[2100px] md:p-0`. On desktop the section is exactly one viewport tall (900px at 1440×900) and every child is absolutely positioned.
- Language switch (top right of the section): `<div data-s2t-ignore role="group" aria-label="Language" className="absolute right-[28px] top-[28px] z-20 flex rounded-full border border-foreground p-[2px] md:right-[75px] md:top-[52px] min-[1920px]:right-[100px] min-[1920px]:top-[64px]">` with `<button type="button" data-lang="en">EN</button>` and `<button type="button" data-lang="zh">中文</button>`. Both buttons: `h-6 rounded-full px-2.5 text-[11px] uppercase leading-none tracking-[0.08em] transition-colors duration-300`; active `bg-foreground text-background`, inactive `text-foreground hover:bg-foreground/15`; set `aria-pressed`.
- Headline: `<h1 className="hero-title relative z-10 font-display text-[30px] font-normal leading-[35px] md:absolute md:left-[75px] md:top-[calc(50%+7px)] md:-translate-y-1/2 md:whitespace-nowrap md:text-[70px] md:leading-[75px] min-[1920px]:left-[100px] min-[1920px]:top-[calc(50%+20px)] min-[1920px]:text-[90px] min-[1920px]:leading-[100px]">` containing `<span className="title-rise">Verse in motion</span>`. On desktop its centre sits at 50% + 7px of the section (y 457 at 1440×900, 35px above the photo's centre) and it starts 75px from the left edge; the line is about 490px wide, so its last word sits on top of the photo's left edge (the photo starts at 28.75% = 414px). The headline is above the photo (`z-10`), never clipped, no text shadow.
- Link: `<a href="#films" className="link-fade relative z-10 mt-[23px] self-start border-b border-foreground text-[10px] uppercase leading-[20px] tracking-[0.04em] transition-[border-color] duration-300 ease-out hover:border-transparent md:absolute md:bottom-[75px] md:left-[75px] md:mt-0 md:text-[12px] min-[1920px]:bottom-[100px] min-[1920px]:left-[100px] min-[1920px]:text-[15px]">` with the text "Watch our films" followed by `<span aria-hidden="true"> ↓</span>`. Its underline lines up with the bottom edge of the photo on desktop.
- Photo wrapper: `<div className="relative mt-[55px] md:absolute md:inset-x-0 md:bottom-[75px] md:top-[160px] md:mt-0 min-[1920px]:bottom-[100px] min-[1920px]:top-[220px]">` (on desktop a full-width band from `top: 160px` to `bottom: 75px`) holding the frame `<div className="relative h-[550px] w-full overflow-hidden bg-photo md:absolute md:inset-y-0 md:left-[28.75%] md:right-[75px] md:h-auto md:w-auto min-[1920px]:right-[100px]">` and inside it `<img src="https://images.unsplash.com/photo-1696599282496-2504004b3638?w=1900&h=1330&q=80&auto=format&fit=crop" alt="Dark rocks in a still, misty sea at dusk" className="photo-in absolute inset-0 h-full w-full object-cover" />`. At 1440×900 the frame is 951×665 (left 414, top 160, 75px of aubergine on the right and below). Square corners, no border, no overlay.
- Animation: enter only. Headline: `initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}`. Link: `initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.75, delay: 0.9, ease: "easeOut" }}`. Photo: `initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1 }} transition={{ opacity: { duration: 0.75, ease: "easeOut" }, scale: { duration: 3.5, ease: [0.075, 0.82, 0.165, 1] } }}`. Scroll reveal: none. Hover: only the link (underline fades to transparent in 0.3s ease-out) and the language buttons.

6. Responsive Notes:
- At 1440×900: headline 70px / 75px with its centre at y 457, link 12px at the bottom-left (bottom 75px), photo 951×665 on the right. The photo keeps `left: 28.75%`, `right: 75px`, `top: 160px`, `bottom: 75px` at every desktop width, so it grows with the viewport.
- From 1920px wide (`min-[1920px]:` classes above) the section is capped at `max-w-[2100px]` and centred (`md:mx-auto`), the side and bottom margins become 100px, the photo band starts at `top: 220px`, the headline becomes 90px / 100px (centre at 50% + 20px) and the link 15px; at 1920×1080 the photo is 1268×760, at 2560×1440 it is 1396×1120 with 330px of aubergine on each side of the section.
- Below `md` (768px) the section becomes a column with 28px side padding: the headline (30px / 35px) at the top (y 115), the link (10px) 23px under it, then the photo at full content width (334px at 390px wide), 550px tall, starting at y 249, and 45px of aubergine below; the whole section is 844px tall at 390×844. The language switch stays at the top right.
- Respect `prefers-reduced-motion`: no enter animations (render everything in its final state).

7. Language (EN / 中文):
- Default language `en`. Read and write the choice in `localStorage.lang` (wrap both in try/catch). On change set `document.documentElement.lang` to `en` or `zh-CN`.
- A `LangContext` holds `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string goes through `t()`, including the `alt` text and the `aria-label` "Language". The Chinese headline uses Noto Serif SC 400 and line-height 1.3 (`.hero-title` rule above); it is 7 characters (about 490px at 70px), so it also overlaps the photo edge.
- The Chinese dictionary must be exactly this:
```json
{
  "Language": "语言",
  "Verse in motion": "写在胶片上的诗",
  "Watch our films": "观看我们的影片",
  "Dark rocks in a still, misty sea at dusk": "暮色里，平静如雾的海面与深色礁石"
}
```

8. Design Constraints (do not deviate):
- Use exactly these colors and no others: `#231b1d`, `#f3efeb`, `#685a47` (placeholder only). Do not add an accent color; the only light area on the page is the photo.
- Do not add box-shadows, gradients, blurs, overlays or rounded corners on the photo; depth comes only from the headline overlapping the photo edge.
- One serif family at weight 400 for everything; no bold, no italic, no sans-serif text.
- Do not add a navigation bar, logo, eyebrow, paragraph, buttons or any copy that is not listed above; the only call to action is the underlined text link.
- Keep the photo inset with aubergine on the top, right and bottom; never make it full-bleed on desktop.
