Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a navy vet-endorsement testimonials section with a giant two-line light headline, a round portrait beside a large quote, three grayscale avatar switches with an arrow, and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Outfit:wght@300;400&family=DM+Mono:wght@400&family=Noto+Sans+SC:wght@300;400&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Outfit", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "DM Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-navy: #161345;
  --color-cream: #ebebeb;
}
html { background: #161345; color: #ebebeb; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .t-head { line-height: 1.3; }
html[lang="zh-CN"] .t-quote { line-height: 1.6; }
@media (max-width: 767px) { html[lang="zh-CN"] .t-head { font-size: 42px; } }
```
The `html` background (#161345) is the page around the section; the page also gets a fixed background layer of the same navy (see section 3).

2. Custom CSS Effects: none.

3. Main App Structure (`App.tsx`):
- Provide `LangContext` (see section 6) around everything.
- Background layer: `<div aria-hidden="true" data-s2t-ignore className="fixed inset-0 -z-10 bg-navy" />` (solid navy, no image).
- Wrap the block in `<main className="relative min-h-screen py-[10vh] font-sans">`; the 10vh above and below only frames the block. `<main>` holds exactly one child, the Endorsements section.
- Images come only from Lorem Picsum (Unsplash photos), at the exact URLs listed in section 4.

4. The Endorsements (`<section>`):
- Container: `<section className="endorse relative bg-navy px-[25px] pb-20 text-cream md:px-[30px] md:pb-[150px]">`.
- Language switch: absolutely positioned in the section's top-right corner, `<div data-s2t-ignore className="absolute right-[25px] top-4 z-20 md:right-[30px] md:top-6">` (switch markup in section 6).
- Header: `<div className="px-[10px] pt-16 md:px-5 md:pt-[70px]">` containing `<h2 className="t-head text-center text-[64px] font-light leading-none text-cream md:text-[133px]">` with two lines, each a `<span className="block">`: "Tails Wagging," and "Vets Nodding". At 1440px this is two lines, 266px tall; at 390px each line wraps once (four lines).
- Slider: `<div className="relative mx-auto max-w-[1200px] overflow-hidden pt-[50px] md:pt-[60px]">` containing a stack `<div className="grid">` with three slides. Every slide sits in the same cell (`[grid-area:1/1]`), so the stack height is the tallest slide.
  - Slide `i` (0–2): `<div className="grid grid-cols-1 justify-items-center gap-y-10 [grid-area:1/1] transition-[transform,opacity] duration-[600ms] ease-[cubic-bezier(0.4,0,0.2,1)] md:grid-cols-[460px_1fr] md:items-center md:justify-items-stretch md:gap-x-[50px]">`. Active slide: `translate-x-0 opacity-100`. Slides after the active one: `translate-x-full opacity-0 pointer-events-none` with `aria-hidden="true"`; slides before it: `-translate-x-full opacity-0 pointer-events-none` with `aria-hidden="true"`. Changing the active index therefore slides the new slide in from the side (0.6s, cubic-bezier(0.4, 0, 0.2, 1)) while the old one slides out and fades.
  - Left cell: `<div className="flex justify-center">` with `<img className="size-[220px] rounded-full border border-cream object-cover md:size-[375px]" />` (1px #ebebeb ring, perfect circle).
  - Right cell: `<figure className="text-center md:text-left">` containing `<p className="t-quote pb-[23px] text-[28px] font-light leading-[36px] md:pb-[66px] md:text-[36px] md:leading-[46px]">{quote}</p>` (four lines at 1440px) and `<figcaption className="border-t border-cream pt-[23px] font-mono text-[13px] uppercase leading-none tracking-[0.08em] md:border-0 md:pt-0">{name}</figcaption>`. Below `md` the 1px cream rule above the name spans the full column; from `md` there is no rule.
  - Slides, in order (curly quotes included):
    1. Portrait `https://picsum.photos/id/1027/750/750` (must be exactly this URL), alt "Portrait of Dr. Mara Ellison"; quote "“Thistlepaw is the first supplement line I recommend without a footnote. Clear doses, short labels, and chews my patients actually finish.”"; name "Dr. Mara Ellison, DVM".
    2. Portrait `https://picsum.photos/id/1012/750/750` (must be exactly this URL), alt "Portrait of Dr. Owen Hartley"; quote "“My clinic dog tried the hip and joint chews for a month. She takes the stairs again, and I finally stopped hiding her pills in cheese.”"; name "Dr. Owen Hartley, DVM".
    3. Portrait `https://picsum.photos/id/64/750/750` (must be exactly this URL), alt "Portrait of Dr. Elise Varga"; quote "“We test every gut blend on our own clinic shelf before clients see it. Thistlepaw is the one both the cats and the front desk agreed on.”"; name "Dr. Elise Varga, DVM".
- Controls: `<div className="mx-auto mt-8 flex max-w-[1200px] items-center justify-center gap-6 md:mt-0 md:justify-start md:gap-[18px] md:pl-[525px]">` (sits directly under the slider, inside the same centered 1200px column; from `md` it lines up under the quote column).
  - Three avatar buttons, one per slide: `<button type="button" aria-label="Show testimonial N" className="size-16 cursor-pointer overflow-hidden rounded-full border border-transparent p-[3px] transition-transform duration-300">` (N = 1–3) holding `<img alt="" className="size-full rounded-full object-cover grayscale transition-[filter] duration-300" />` with the slide's photo at `https://picsum.photos/id/{1027|1012|64}/160/160` (must be exactly these URLs). Active button: `scale-[1.3] border-cream md:scale-[1.15]` with `aria-current="true"`, and its image `grayscale-0` (full color); inactive buttons stay grayscale with a transparent border. Clicking an avatar shows that slide.
  - Next arrow: `<button type="button" aria-label="Next testimonial" className="ml-[10px] hidden h-16 w-6 cursor-pointer items-center justify-center text-cream md:flex">` with lucide `ArrowRight` (`size={20}`, `strokeWidth={2}`). Clicking it shows the next slide (3 wraps to 1). Hidden below `md`.
- Animation: slider only — slide + fade on change (0.6s cubic-bezier(0.4, 0, 0.2, 1), in motion terms `animate={{ x: offset, opacity: active ? 1 : 0 }} transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}`, or the Tailwind transition classes above), active avatar scale + grayscale-to-color over 300ms. No auto-advance, no entrance animation, no scroll reveal, no hover effects except the language buttons' background change, no pointer effects.

5. Responsive Notes:
- `md` (768px) and up: centered 133px headline (two lines); below it a 1200px-wide row: 460px portrait column (375px circle centered in it), 50px gap, quote column; avatars and arrow under the quote column; 150px bottom padding.
- Below `md`: headline 64px, centered (Chinese 42px); portrait (220px) on top, quote and name centered below it with a 1px cream rule above the name; three avatars centered (active one scaled 1.3), arrow hidden; 25px side padding, 80px bottom padding.
- Respect `prefers-reduced-motion`: no slide / fade transition and no avatar scale transition; avatars and arrow still switch slides.

6. Language (EN / 中文):
- Switch: `<div role="group" aria-label="Language" className="flex items-center gap-1">` with `<button data-lang="en">EN</button>` and `<button data-lang="zh">中文</button>`, each `h-8 cursor-pointer rounded-full border border-cream px-3 font-sans text-[13px] font-normal leading-none transition-[background-color,color] duration-200`; active `bg-cream text-navy` with `aria-pressed="true"`, inactive `bg-transparent text-cream hover:bg-cream/15`. Visible at every width.
- Default `en`; store the choice in `localStorage.lang` (wrap reads and writes in try/catch); set `<html lang>` to `en` / `zh-CN` on change.
- `LangContext` holds `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string, alt and aria-label goes through `t()`; the slide data is a function `slides(t)`. The brand name Thistlepaw and the doctors' names stay in English (the name lines are not translated).
- The Chinese dictionary must be exactly this:
```json
{
  "Tails Wagging,": "毛孩子摇尾巴，",
  "Vets Nodding": "兽医也点头",
  "“Thistlepaw is the first supplement line I recommend without a footnote. Clear doses, short labels, and chews my patients actually finish.”": "“Thistlepaw 是我第一个不用加注脚就敢推荐的营养品牌。剂量写得清楚，标签简短，病患真的会把咀嚼片吃完。”",
  "“My clinic dog tried the hip and joint chews for a month. She takes the stairs again, and I finally stopped hiding her pills in cheese.”": "“诊所的狗狗试吃了一个月髋关节咀嚼片，现在又能自己爬楼梯了，我也终于不用再把药片藏进奶酪里。”",
  "“We test every gut blend on our own clinic shelf before clients see it. Thistlepaw is the one both the cats and the front desk agreed on.”": "“每款肠胃配方上架前，我们都先在自己诊所试一轮。Thistlepaw 是唯一一款猫咪和前台同事都点头的。”",
  "Portrait of Dr. Mara Ellison": "Dr. Mara Ellison 的肖像",
  "Portrait of Dr. Owen Hartley": "Dr. Owen Hartley 的肖像",
  "Portrait of Dr. Elise Varga": "Dr. Elise Varga 的肖像",
  "Show testimonial 1": "查看第 1 条评价",
  "Show testimonial 2": "查看第 2 条评价",
  "Show testimonial 3": "查看第 3 条评价",
  "Next testimonial": "下一条评价",
  "Language": "语言"
}
```

7. Design Constraints (do not deviate):
- Use exactly these two colors and no others: #161345 (navy: section and page background) and #ebebeb (cream: headline, quote, name, rings, arrow). Lighter steps come only from opacity (the 15% hover on the language buttons).
- Use only Outfit 300 for the headline and quotes (Noto Sans SC 300 for Chinese) and DM Mono 400 uppercase for the name line; no bold, no italics.
- Do not add box-shadows, cards, quote-mark icons, star ratings, dots or counters; the quote sits directly on the navy, and the only rings are the 1px cream borders on the portrait and the active avatar.
- The only rounded shapes are full circles (portrait, avatars) and the pill-shaped language buttons; everything else is square.
- Do not add gradients, glows, blur or background textures; the background is flat navy.
- Do not add sections, buttons or copy that are not listed above.
