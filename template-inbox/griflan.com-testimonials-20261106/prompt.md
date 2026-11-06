Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a near-black testimonials block: a two-line serif headline over a scroll-shifting band of eleven tilted, overlapping red and cream quote cards, plus an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;700&family=Noto+Serif+SC:wght@400&family=Noto+Sans+SC:wght@400;700&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Instrument Serif", "Noto Serif SC", ui-serif, Georgia, serif;
  --color-ink: #181616;
  --color-ember: #ff3831;
  --color-cream: #fffddb;
}
html {
  background: #181616;
  color: #fffddb;
  -webkit-font-smoothing: antialiased;
}
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .headline { line-height: 1.3; }
html[lang="zh-CN"] .headline em { font-style: normal; }
.band-scroller { scrollbar-width: none; }
.band-scroller::-webkit-scrollbar { display: none; }
```
The `html` background is the page around the section; it is the same near-black as the section.

2. Custom CSS Effects: none (no gradients, glows, blurs, shadows or textures).

3. Main App Structure (`App.tsx`):
- Provide `LangContext` (see section 7) around everything.
- Wrap the page in `<main className="bg-ink py-[10vh] font-sans text-cream">`. The 10vh above and below only frames the block; `<main>` holds exactly one child, the Testimonials section.
- No images or videos. The only graphic is the quote-mark SVG in section 5.

4. The Testimonials (`<section aria-label="Client testimonials">`):
- Container: `<section ref={sectionRef} className="relative overflow-hidden bg-ink pb-10 pt-16 text-center md:pt-0">` (full width, no max-width; the band is clipped at both screen edges).
- Headline: `<h2 className="headline font-serif text-[48px] font-normal leading-[56px] text-cream md:text-[84px] md:leading-[98.8px]">` with two lines: "Partner" (upright), then `<br />`, then `<em className="italic">Admissions</em>`. Centered, no letter-spacing.
- Band wrapper: `<div className="band-scroller mt-8 overflow-x-auto md:mt-12 md:overflow-visible">`.
- Band: `<motion.div style={{ x }} className="flex w-max snap-x snap-mandatory items-start gap-4 px-6 py-8 md:snap-none md:gap-0 md:px-0 md:py-4 md:-ml-[120px]">`.
- Each card sits in a wrapper `<div className="w-[320px] shrink-0 snap-center md:w-[438px] md:-mr-[123px]">` (on desktop the cards step 315px and overlap by 123px); the wrappers of the bottom-row cards (2nd, 4th, 6th, 8th, 10th) also get `md:mt-[245px]`, so the band zig-zags between a top row and a bottom row and the rows overlap vertically. Later cards paint above earlier ones (normal DOM order, no z-index).
- Language switch: last child of the section, `absolute right-4 top-3 z-10 md:right-11 md:top-2` (see section 7).
- Animation:
  - Entrance: none. Scroll reveal: none. Hover: none (cards, headline and band have no hover states).
  - Scroll-linked shift, `md` and up only: `const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] })`, `const x = useTransform(scrollYProgress, [0, 1], [0, -240])`; below `md` and under `prefers-reduced-motion` pass `x = 0` (use `useReducedMotion()` and a `matchMedia("(min-width: 768px)")` state). The band drifts 240px to the left while the section crosses the viewport, linear, no spring.
  - Below `md` the band is a native horizontal swipe row (`overflow-x-auto`, `snap-x snap-mandatory`, cards `snap-center`), scrollbar hidden.

5. The Quote Card (`<figure>`):
- Card: `<figure style={{ rotate: `${deg}deg` }} className="relative rounded-lg px-4 pb-8 pt-12 text-center md:px-11 md:pb-11 md:pt-12">` plus the color classes listed per card below. Radius 8px, no border, no shadow.
- Quote mark: this exact SVG, `aria-hidden="true"`, `width="23" height="22"`, positioned `absolute right-[18px] top-[18px]` (top-row cards) or `absolute bottom-[18px] left-[18px]` (bottom-row cards):
  `<svg viewBox="0 0 24 22" fill="currentColor"><path d="M0 6a5 5 0 1 1 10 0c0 7-4 12.5-9.5 15.5l-.9-1.8C3 17.6 4.6 14.8 5 11.9A5 5 0 0 1 0 6Zm13 0a5 5 0 1 1 10 0c0 7-4 12.5-9.5 15.5l-.9-1.8c3.4-1.9 5-4.7 5.4-7.6A5 5 0 0 1 13 6Z"/></svg>`
- Quote: `<blockquote className="text-[16px] leading-[22px] md:text-[17.6px]">` with the quote text (no quotation marks added).
- Caption: `<figcaption className="mt-5 flex flex-col items-center gap-y-0.5 text-[12px] leading-[18px]">` with `<span className="font-bold">{name}</span>` and `<span>{role}</span>`.
- Cards in this exact order (colors alternate cream / red; rotations -4, 4.2, -3.6, 3.5, -4.3, 4.8, -5, 3.9, -3.2, 4.4, -4.6 degrees):
  1. cream card (`bg-cream text-ember`, quote mark `text-ember`), top row, quote mark top-right, rotate `-4deg`. Quote: "Rookery rebuilt our identity from the ground up and somehow made a fifty-year-old hardware chain feel brand new. Foot traffic is up, and our staff finally wear the uniforms with pride." Name: "Dana Whitlock" Role: "Pellow Hardware, Marketing Lead"
  2. red card (`bg-ember text-cream`, quote mark `text-cream`), bottom row (`md:mt-[245px]`), quote mark bottom-left, rotate `4.2deg`. Quote: "They asked better questions in the first workshop than our last agency asked in a year. The new site launched on time and demo requests doubled within a month." Name: "Marcus Oyelaran" Role: "Tidegate, Head of Growth"
  3. cream card (`bg-cream text-ember`, quote mark `text-ember`), top row, quote mark top-right, rotate `-3.6deg`. Quote: "Working with Rookery felt like adding a senior team overnight. They pushed back when we were wrong, listened when we were right, and the packaging they designed sold out its first run in nine days." Name: "Priya Castell" Role: "Juniper Pantry, Founder"
  4. red card (`bg-ember text-cream`, quote mark `text-cream`), bottom row (`md:mt-[245px]`), quote mark bottom-left, rotate `3.5deg`. Quote: "Our donors kept telling us the old brand looked tired. Rookery gave us a voice that is warm, a little cheeky and impossible to ignore, and giving season beat every record we had." Name: "Owen Barraclough" Role: "Northfield Trust, Director of Development"
  5. cream card (`bg-cream text-ember`, quote mark `text-ember`), top row, quote mark top-right, rotate `-4.3deg`. Quote: "Fast, funny and frighteningly organized. Every deadline was met and every file was labeled exactly the way our developers wanted." Name: "@tessbuilds" Role: "Lumen Forge"
  6. red card (`bg-ember text-cream`, quote mark `text-cream`), bottom row (`md:mt-[245px]`), quote mark bottom-left, rotate `4.8deg`. Quote: "Since the relaunch, visitors stay on our product pages almost three times longer, and checkout drop-off has fallen by a third." Name: "Hugo Lindqvist" Role: "Brightfold, E-commerce Manager"
  7. cream card (`bg-cream text-ember`, quote mark `text-ember`), top row, quote mark top-right, rotate `-5deg`. Quote: "I have hired a lot of studios. Rookery is the first one I would hire again without a pitch. They understood the business before they ever opened a design file." Name: "Selma Arroyo" Role: "Quayline Logistics, CEO"
  8. red card (`bg-ember text-cream`, quote mark `text-cream`), bottom row (`md:mt-[245px]`), quote mark bottom-left, rotate `3.9deg`. Quote: "The motion system they built for our launch film is now used across every channel we own, from billboards to the onboarding screens inside the app." Name: "Jonah Feld" Role: "Parcelle, Creative Director"
  9. cream card (`bg-cream text-ember`, quote mark `text-ember`), top row, quote mark top-right, rotate `-3.2deg`. Quote: "Rookery took a pile of half-finished ideas and turned them into a brand our whole team can explain in one sentence. That clarity has been worth more than any campaign." Name: "Amara Nwosu" Role: "Bellhop Health, COO"
  10. red card (`bg-ember text-cream`, quote mark `text-cream`), bottom row (`md:mt-[245px]`), quote mark bottom-left, rotate `4.4deg`. Quote: "Sharp strategy, generous people and not a single wasted meeting. Our investors noticed the new deck before they noticed the numbers." Name: "Felix Marangoni" Role: "Driftwell, Co-founder"
  11. cream card (`bg-cream text-ember`, quote mark `text-ember`), top row, quote mark top-right, rotate `-4.6deg`. Quote: "From naming to signage, they handled every detail with care. On opening weekend the line went around the block." Name: "Ines Moreau" Role: "Café Solenne, Owner"

6. Responsive Notes:
- `md` and up: headline 84px / 98.8px; cards 438px wide with 48px top, 44px side and 44px bottom padding; zig-zag rows with the 245px drop; band starts 120px left of the screen edge and drifts with scroll.
- Below `md`: headline 48px / 56px with 64px space above it (room for the switch); one straight swipe row of 320px cards, 16px gaps, 24px side padding, same rotations, 48px top / 16px side / 32px bottom card padding.
- Respect `prefers-reduced-motion`: no scroll-linked shift.

7. Language (EN / 中文):
- Switch: `<div role="group" aria-label="Language" className="flex items-center gap-1 rounded-[5px] bg-ember p-1">` with `<button data-lang="en">EN</button>` and `<button data-lang="zh">中文</button>`. Each button: `rounded-[4px] px-3 py-1.5 font-serif text-[18px] leading-none transition-colors duration-300`; active `bg-cream text-ember` with `aria-pressed="true"`; inactive `text-cream hover:text-ink`. Visible at every width.
- Default `en`; store the choice in `localStorage.lang` (wrap reads and writes in try/catch); set `<html lang>` to `en` / `zh-CN` on change.
- `LangContext` holds `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string and aria-label goes through `t()` (names, the `@handle` and company-only roles stay English because they are not in the dictionary); the card list is a function `cards(t)`.
- Chinese headline uses Noto Serif SC 400 at line-height 1.3 and no italic; Chinese card text uses Noto Sans SC.
- The Chinese dictionary must be exactly this:
```json
{
  "Partner": "合作伙伴",
  "Admissions": "的真心话",
  "Language": "语言",
  "Client testimonials": "客户评价",
  "Rookery · Tilted Quote Card Band": "Rookery · 倾斜引文卡片带",
  "Rookery rebuilt our identity from the ground up and somehow made a fifty-year-old hardware chain feel brand new. Foot traffic is up, and our staff finally wear the uniforms with pride.": "Rookery 从零重塑了我们的品牌形象，硬是让一家开了五十年的五金连锁店焕然一新。进店客流涨了，店员也终于愿意骄傲地穿上制服。",
  "Pellow Hardware, Marketing Lead": "Pellow Hardware，市场负责人",
  "They asked better questions in the first workshop than our last agency asked in a year. The new site launched on time and demo requests doubled within a month.": "第一次工作坊上，他们问出的问题比我们上一家代理商一整年问的都到位。新网站按时上线，一个月内预约演示的人数翻了一倍。",
  "Tidegate, Head of Growth": "Tidegate，增长负责人",
  "Working with Rookery felt like adding a senior team overnight. They pushed back when we were wrong, listened when we were right, and the packaging they designed sold out its first run in nine days.": "和 Rookery 合作，就像一夜之间多了一支资深团队。我们错了，他们会直说；我们对了，他们会认真听。他们设计的包装，首批货九天就卖光了。",
  "Juniper Pantry, Founder": "Juniper Pantry，创始人",
  "Our donors kept telling us the old brand looked tired. Rookery gave us a voice that is warm, a little cheeky and impossible to ignore, and giving season beat every record we had.": "捐赠人总说我们的旧品牌显得疲惫。Rookery 给了我们一种温暖、带点俏皮、让人无法忽视的语气，年底募捐季刷新了所有纪录。",
  "Northfield Trust, Director of Development": "Northfield Trust，发展总监",
  "Fast, funny and frighteningly organized. Every deadline was met and every file was labeled exactly the way our developers wanted.": "又快又有趣，条理清楚得吓人。每个截止日期都按时交付，每个文件的命名都正合我们开发同事的心意。",
  "Since the relaunch, visitors stay on our product pages almost three times longer, and checkout drop-off has fallen by a third.": "改版上线以来，访客在商品页的停留时间涨到原来的近三倍，结账环节的流失率降低了三分之一。",
  "Brightfold, E-commerce Manager": "Brightfold，电商经理",
  "I have hired a lot of studios. Rookery is the first one I would hire again without a pitch. They understood the business before they ever opened a design file.": "我请过很多工作室，Rookery 是第一家我愿意不比稿就再次合作的。还没打开设计文件，他们就已经把我们的生意摸透了。",
  "Quayline Logistics, CEO": "Quayline Logistics，首席执行官",
  "The motion system they built for our launch film is now used across every channel we own, from billboards to the onboarding screens inside the app.": "他们为发布短片做的动态系统，现在用在了我们所有的渠道上，从户外广告牌一直到 App 里的新手引导页。",
  "Parcelle, Creative Director": "Parcelle，创意总监",
  "Rookery took a pile of half-finished ideas and turned them into a brand our whole team can explain in one sentence. That clarity has been worth more than any campaign.": "Rookery 把一堆没想完的点子，变成了全公司都能用一句话讲清楚的品牌。这份清晰，比任何一次营销活动都值钱。",
  "Bellhop Health, COO": "Bellhop Health，首席运营官",
  "Sharp strategy, generous people and not a single wasted meeting. Our investors noticed the new deck before they noticed the numbers.": "策略犀利，人也大方，没有一场会是白开的。投资人还没看数字，就先注意到了我们的新路演稿。",
  "Driftwell, Co-founder": "Driftwell，联合创始人",
  "From naming to signage, they handled every detail with care. On opening weekend the line went around the block.": "从起名到招牌，每个细节他们都用心打磨。开业那个周末，排队的人绕了整整一个街区。",
  "Café Solenne, Owner": "Café Solenne，店主"
}
```

8. Design Constraints (do not deviate):
- Use exactly these colors: #181616 (page, section, hover text in the switch), #ff3831 (red cards, red text, switch pill) and #fffddb (headline, cream cards, cream text). Do not add grays, opacity variants, borders or another accent.
- The only typefaces are Instrument Serif 400 (headline and switch, upright + italic) and Inter 400 / 700 (card text); do not bold the headline and do not use a serif inside the cards.
- No shadows, no gradients, no borders; depth comes only from the tilt, the overlap and the red / cream alternation.
- Every card is tilted between 3.2° and 5°: top-row cards counter-clockwise, bottom-row cards clockwise. Do not straighten them or add hover lift.
- No avatars, star ratings, logos, arrows, dots, buttons or headings other than the ones listed; the band never wraps to a grid and always runs off both edges of the screen.
