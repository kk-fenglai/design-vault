Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a dark-brown testimonials section with a five-line bold headline, a fading quote carousel with four dots, a pixel-dither bottom edge and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;700&family=Noto+Sans+SC:wght@400;500;700&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter Tight", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-bark: #291a02;
  --color-linen: #ece9e4;
}
html { background: #ece9e4; color: #291a02; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .t-head { line-height: 1.3; }
html[lang="zh-CN"] .t-quote { line-height: 1.45; }
```
The `html` background (#ece9e4) is only the page around the section.

2. The "pixel dither" CSS:
Add this exact CSS for the bottom edge. Fifteen stacked layers of 3px linen squares (each layer tiles six offset copies of one square at different spacings), every layer starting a little lower and adding more squares, then a solid linen strip in the last 6%, so the brown breaks up into pixels and ends in solid linen:
```css
.dither { position: relative; height: 76px; overflow: hidden; }
@media (min-width: 768px) { .dither { height: 123px; } }
.dither > i { position: absolute; inset: 0; display: block; --px: conic-gradient(at 3px 3px, transparent 75%, #ece9e4 0); background-image: var(--px), var(--px), var(--px), var(--px), var(--px), var(--px); }
.dither > .d1 { background-size: 42px 42px, 57px 33px, 45px 39px, 36px 51px, 48px 36px, 42px 42px; background-position: 24px 39px, 42px 21px, 27px 9px, 24px 45px, 15px 3px, 6px 3px; -webkit-mask-image: linear-gradient(transparent 0.0%, #000 0.0%); mask-image: linear-gradient(transparent 0.0%, #000 0.0%); }
.dither > .d2 { background-size: 78px 66px, 54px 96px, 84px 63px, 60px 87px, 78px 66px, 60px 87px; background-position: 66px 60px, 36px 84px, 57px 60px, 0px 78px, 3px 3px, 21px 57px; -webkit-mask-image: linear-gradient(transparent 6.2%, #000 6.2%); mask-image: linear-gradient(transparent 6.2%, #000 6.2%); }
.dither > .d3 { background-size: 36px 72px, 51px 51px, 45px 57px, 36px 72px, 60px 42px, 72px 36px; background-position: 21px 30px, 18px 48px, 12px 45px, 3px 42px, 39px 24px, 6px 33px; -webkit-mask-image: linear-gradient(transparent 12.5%, #000 12.5%); mask-image: linear-gradient(transparent 12.5%, #000 12.5%); }
.dither > .d4 { background-size: 45px 57px, 54px 48px, 54px 48px, 39px 66px, 39px 66px, 36px 72px; background-position: 36px 21px, 0px 6px, 9px 36px, 12px 36px, 0px 63px, 9px 3px; -webkit-mask-image: linear-gradient(transparent 18.8%, #000 18.8%); mask-image: linear-gradient(transparent 18.8%, #000 18.8%); }
.dither > .d5 { background-size: 51px 48px, 36px 69px, 63px 39px, 39px 63px, 69px 36px, 42px 60px; background-position: 36px 39px, 30px 18px, 24px 15px, 15px 0px, 9px 6px, 3px 0px; -webkit-mask-image: linear-gradient(transparent 25.0%, #000 25.0%); mask-image: linear-gradient(transparent 25.0%, #000 25.0%); }
.dither > .d6 { background-size: 30px 54px, 48px 33px, 42px 39px, 33px 48px, 30px 54px, 27px 60px; background-position: 21px 15px, 18px 21px, 33px 36px, 30px 36px, 18px 18px, 12px 0px; -webkit-mask-image: linear-gradient(transparent 31.2%, #000 31.2%); mask-image: linear-gradient(transparent 31.2%, #000 31.2%); }
.dither > .d7 { background-size: 30px 39px, 39px 30px, 48px 24px, 30px 39px, 45px 27px, 27px 42px; background-position: 18px 27px, 3px 0px, 18px 21px, 27px 15px, 18px 3px, 9px 27px; -webkit-mask-image: linear-gradient(transparent 37.5%, #000 37.5%); mask-image: linear-gradient(transparent 37.5%, #000 37.5%); }
.dither > .d8 { background-size: 39px 30px, 33px 33px, 27px 42px, 36px 30px, 39px 30px, 42px 27px; background-position: 0px 27px, 27px 21px, 21px 39px, 18px 6px, 12px 9px, 9px 9px; -webkit-mask-image: linear-gradient(transparent 43.8%, #000 43.8%); mask-image: linear-gradient(transparent 43.8%, #000 43.8%); }
.dither > .d9 { background-size: 24px 36px, 39px 21px, 21px 42px, 24px 36px, 36px 24px, 30px 27px; background-position: 9px 30px, 21px 12px, 0px 3px, 12px 9px, 18px 12px, 27px 21px; -webkit-mask-image: linear-gradient(transparent 50.0%, #000 50.0%); mask-image: linear-gradient(transparent 50.0%, #000 50.0%); }
.dither > .d10 { background-size: 27px 30px, 21px 39px, 33px 24px, 24px 33px, 21px 39px, 24px 33px; background-position: 6px 3px, 9px 24px, 27px 3px, 9px 0px, 9px 21px, 0px 6px; -webkit-mask-image: linear-gradient(transparent 56.2%, #000 56.2%); mask-image: linear-gradient(transparent 56.2%, #000 56.2%); }
.dither > .d11 { background-size: 21px 24px, 18px 30px, 33px 15px, 27px 21px, 18px 30px, 30px 18px; background-position: 12px 6px, 3px 21px, 30px 12px, 6px 12px, 0px 21px, 12px 0px; -webkit-mask-image: linear-gradient(transparent 62.5%, #000 62.5%); mask-image: linear-gradient(transparent 62.5%, #000 62.5%); }
.dither > .d12 { background-size: 15px 27px, 15px 27px, 15px 27px, 21px 21px, 15px 27px, 18px 24px; background-position: 0px 21px, 6px 15px, 0px 3px, 6px 15px, 3px 15px, 15px 21px; -webkit-mask-image: linear-gradient(transparent 68.8%, #000 68.8%); mask-image: linear-gradient(transparent 68.8%, #000 68.8%); }
.dither > .d13 { background-size: 24px 12px, 24px 12px, 18px 18px, 15px 21px, 15px 21px, 21px 15px; background-position: 18px 0px, 0px 9px, 0px 12px, 0px 15px, 6px 9px, 9px 12px; -webkit-mask-image: linear-gradient(transparent 75.0%, #000 75.0%); mask-image: linear-gradient(transparent 75.0%, #000 75.0%); }
.dither > .d14 { background-size: 18px 15px, 12px 24px, 18px 15px, 15px 18px, 21px 12px, 15px 18px; background-position: 9px 12px, 0px 12px, 9px 0px, 0px 9px, 15px 9px, 0px 6px; -webkit-mask-image: linear-gradient(transparent 81.2%, #000 81.2%); mask-image: linear-gradient(transparent 81.2%, #000 81.2%); }
.dither > .d15 { background-size: 12px 15px, 12px 15px, 15px 12px, 15px 12px, 15px 12px, 15px 12px; background-position: 3px 12px, 6px 9px, 3px 6px, 6px 3px, 3px 3px, 12px 6px; -webkit-mask-image: linear-gradient(transparent 87.5%, #000 87.5%); mask-image: linear-gradient(transparent 87.5%, #000 87.5%); }
.dither > .d16 { background: #ece9e4; -webkit-mask-image: linear-gradient(transparent 93.8%, #000 93.8%); mask-image: linear-gradient(transparent 93.8%, #000 93.8%); }
```

3. Main App Structure (`App.tsx`):
- Wrap everything in `<main className="min-h-screen bg-linen py-[10vh] font-sans">`. The 10vh above and below only frames the block; it holds exactly one child, the Testimonials section.
- Provide `LangContext` (see section 6) around `<main>`.
- No external images or videos anywhere; the dither edge is pure CSS.

4. The Testimonials (`<section>`):
- Container: `<section className="testimonials relative overflow-hidden bg-bark text-linen">`.
- Inner wrapper: `<div className="mx-auto max-w-[1440px] px-[clamp(13px,calc(5.94px+1.81vw),32px)] pb-12 pt-12 md:pb-20 md:pt-20">`.
- Grid: `<div className="grid grid-cols-1 gap-x-5 gap-y-6 md:grid-cols-[repeat(auto-fit,minmax(200px,1fr))]">` with two children (left headline, right carousel). The auto-fit tracks collapse, so the two children split the width 50 / 50 from `md`.
- Left: `<h2 className="t-head text-pretty text-[clamp(36px,calc(19.88px+4.175vw),80px)] font-bold leading-[1.1] tracking-[-0.01em]">What equipment rental and field service teams say about running on Crewbase.</h2>` (wraps to five lines at 1440px, four at 390px).
- Right: `<div>` holding the slide track and the dots.
  - Track: `<div className="flex">` with four slides. Slide `i` (0–3) is `<figure className="w-full shrink-0 transition-opacity duration-[600ms] ease-in-out">` with inline `style={{ transform: \`translateX(-${i * 100}%)\` }}` so all four sit on top of each other; the active slide has `opacity-100`, the others `pointer-events-none opacity-0` and `aria-hidden="true"`. The track height is the tallest slide, so nothing jumps.
  - Each slide: `<blockquote><p className="t-quote mb-12 text-[clamp(16px,calc(11.72px+1.27vw),30px)] font-bold leading-[1.1] tracking-[-0.01em]">{quote}</p></blockquote>` then `<figcaption>` with the name `<h3 className="mb-3 text-[clamp(16px,calc(11.72px+1.27vw),30px)] font-bold leading-[1.1] tracking-[-0.01em]">` and the role `<p className="text-[18px] font-normal leading-[1.3] tracking-[0.02em] md:text-[21px]">`.
  - Slides, in order (quote marks included):
    1. "“Crewbase pulled our depots, vans and invoices into one view. Dispatch stopped guessing, billing stopped chasing paperwork, and month-end close went from nine days to three.”" — "Mara Okonkwo", "Head of Operations, Tidewell Hire"
    2. "“We had outgrown spreadsheets and a patchwork of apps that never agreed with each other. Crewbase gave us one system that grows with every new branch and every new fleet, without adding people just to keep it running.”" — "Julian Ferre", "Finance Director, Northgate Plant Co."
    3. "“Their consultants pick up the phone, know our equipment by name and fix issues before we even spot them. Two years in, they still feel like part of our own team, not a vendor we call when something breaks.”" — "Priya Sandhu", "CEO, Ridgeback Lifts"
    4. "“No other partner we met came close on both the functional and the technical side. They mapped every depot process before touching a single setting, trained each branch manager in person, and go-live landed on the exact date they promised. Our crews barely noticed the switch.”" — "Tomas Lindqvist", "IT Systems Lead, Halvard Tools"
  - Dots: `<div className="mt-10 flex gap-2">` with four `<button type="button" aria-label="Show testimonial N" className="h-4 w-4 cursor-pointer rounded-[80px] bg-linen transition-opacity duration-200">` (N = 1–4); active dot `opacity-100` with `aria-current="true"`, others `opacity-50`. No hover change.
- Dither edge: last block of the section, `<div className="dither" aria-hidden="true">` with sixteen children `<i className="d1" />` … `<i className="d16" />` (render them with `Array.from({ length: 16 })`).
- Language switch: absolutely positioned in the section's top-right corner, `absolute right-[clamp(13px,calc(5.94px+1.81vw),32px)] top-3 z-20 md:top-6` (see section 6).
- Animation: carousel only. Auto-advance to the next slide every 6000 ms (wraps 4 → 1); clicking a dot shows that slide and restarts the 6 s timer; slides cross-fade with `transition-opacity duration-[600ms] ease-in-out` (in motion terms `animate={{ opacity: active ? 1 : 0 }} transition={{ duration: 0.6, ease: "easeInOut" }}`). No entrance animation, no scroll reveal, no hover effects except the language buttons' color change, no pointer effects.

5. Responsive Notes:
- `md` (768px) and up: headline left, carousel right, 50 / 50, 20px column gap; 80px top and bottom padding above the 123px dither edge.
- Below `md`: one column, headline first then carousel (24px gap); 48px top and bottom padding; dither edge 76px. Headline and quote sizes scale with the viewport through the `clamp(… vw …)` values above (36px / 16px at 390px wide, 80px / 30px at 1440px).
- Respect `prefers-reduced-motion`: no cross-fade transition and no auto-advance; dots still switch slides.

6. Language (EN / 中文):
- Switch: `<div role="group" aria-label="Language" className="flex items-center gap-1">` with `<button data-lang="en">EN</button>` and `<button data-lang="zh">中文</button>`, each `h-8 cursor-pointer rounded-[80px] border-[1.5px] border-linen px-3 text-[14px] font-medium leading-none transition-[background-color,color] duration-200`; active `bg-linen text-bark` with `aria-pressed="true"`, inactive `bg-transparent text-linen hover:bg-linen/15`. Visible at every width.
- Default `en`; store the choice in `localStorage.lang` (wrap reads and writes in try/catch); set `<html lang>` to `en` / `zh-CN` on change.
- `LangContext` holds `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string and aria-label goes through `t()`; the slide data is a function `slides(t)`. Names and company names stay in English.
- The Chinese dictionary must be exactly this:
```json
{
  "What equipment rental and field service teams say about running on Crewbase.": "设备租赁与外勤服务团队，聊聊在 Crewbase 上跑业务的感受。",
  "“Crewbase pulled our depots, vans and invoices into one view. Dispatch stopped guessing, billing stopped chasing paperwork, and month-end close went from nine days to three.”": "“Crewbase 把我们的仓库、车辆和账单收进同一个视图。调度不用再靠猜，开票不用再追单据，月结从九天缩短到三天。”",
  "“We had outgrown spreadsheets and a patchwork of apps that never agreed with each other. Crewbase gave us one system that grows with every new branch and every new fleet, without adding people just to keep it running.”": "“表格和一堆互不相通的零散应用早就撑不住了。Crewbase 让我们只用一套系统，每开一家分店、每添一支车队都能跟上，不必为了维护它再加人手。”",
  "“Their consultants pick up the phone, know our equipment by name and fix issues before we even spot them. Two years in, they still feel like part of our own team, not a vendor we call when something breaks.”": "“他们的顾问随叫随到，叫得出我们每台设备的名字，问题往往在我们察觉之前就解决了。合作两年，他们依然像自己团队的一员，而不是出了故障才打电话的供应商。”",
  "“No other partner we met came close on both the functional and the technical side. They mapped every depot process before touching a single setting, trained each branch manager in person, and go-live landed on the exact date they promised. Our crews barely noticed the switch.”": "“我们接触过的合作方里，没有谁能在业务和技术两方面都做到这么深。动任何配置之前，他们先把每个仓库的流程摸了一遍，又挨个当面培训分店经理，上线就在承诺的那一天。现场团队几乎没感觉到切换。”",
  "Head of Operations, Tidewell Hire": "运营负责人，Tidewell Hire",
  "Finance Director, Northgate Plant Co.": "财务总监，Northgate Plant Co.",
  "CEO, Ridgeback Lifts": "首席执行官，Ridgeback Lifts",
  "IT Systems Lead, Halvard Tools": "IT 系统主管，Halvard Tools",
  "Show testimonial 1": "查看第 1 条评价",
  "Show testimonial 2": "查看第 2 条评价",
  "Show testimonial 3": "查看第 3 条评价",
  "Show testimonial 4": "查看第 4 条评价",
  "Language": "语言"
}
```

7. Design Constraints (do not deviate):
- Use exactly these two colors and no others: #291a02 (section background) and #ece9e4 (text, dots, dither, page). Lighter steps come only from opacity (the 50% dots).
- Use only Inter Tight 700 for the headline, quotes and names and 400 for the role line (Noto Sans SC 700 / 400 for Chinese); no italics, no uppercase.
- Do not add box-shadows, borders around the quote, cards, quote-mark icons, avatars, arrows or star ratings; the quote sits directly on the brown.
- The only rounded shapes are the 80px-radius dots and language buttons; everything else is square.
- Do not add gradients, glows or blur; the only texture is the pixel dither at the bottom edge, built from the CSS above (no image files).
- Do not add sections, buttons or copy that are not listed above.
