Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a poster-style FAQ accordion: six huge uppercase black questions with solid plus signs on a flat green field, plus an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet (Archivo with its width axis, plus Noto Sans SC for Chinese):
`https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,800..900&family=Noto+Sans+SC:wght@700;900&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Archivo", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-forest: #347e3d;
  --color-ink: #000000;
  --color-paper: #ffffff;
}
html { background: #347e3d; color: #000000; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
```

2. The "poster accordion" CSS:
Add this exact custom CSS for the question type, the answer type, the sliding panel, the rotating plus and the language pill:
```css
.faq-q { font-family: "Archivo", "Noto Sans SC", sans-serif; font-weight: 900; font-stretch: 80%; text-transform: uppercase; letter-spacing: -0.01em; }
.faq-a { font-family: "Archivo", "Noto Sans SC", sans-serif; font-weight: 900; font-stretch: 112%; }
.faq-panel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 0.45s ease-in-out; }
.faq-item.is-open .faq-panel { grid-template-rows: 1fr; }
.faq-plus { transition: transform 0.5s ease; }
.faq-item.is-open .faq-plus { transform: rotate(45deg); }
.faq-plus-path { fill: #000000; transition: fill 0.3s ease; }
@media (min-width: 1201px) { .faq-top:hover .faq-plus-path { fill: #ffffff; } }
.lang-btn { font-family: "Archivo", "Noto Sans SC", sans-serif; font-weight: 800; }
.lang-btn[aria-pressed="true"] { background: #000000; color: #347e3d; }
html[lang="zh-CN"] .faq-q { font-weight: 900; font-stretch: 100%; letter-spacing: 0; line-height: 1.3; text-wrap: pretty; }
@media (max-width: 1200px) { html[lang="zh-CN"] .faq-q { font-size: 7.4vw; } }
html[lang="zh-CN"] .faq-a { font-weight: 700; font-stretch: 100%; line-height: 1.4; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
@media (prefers-reduced-motion: reduce) { .faq-panel, .faq-plus, .faq-plus-path { transition: none; } }
```

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `relative min-h-screen py-[10vh] font-sans text-ink`.
- Background layer: a first child `<div aria-hidden="true" data-s2t-ignore className="fixed inset-0 -z-10 bg-forest" />`. No external images or videos; the page is one flat `#347e3d` field.

4. Content Wrapper:
No max-width wrapper. The single FAQ `<section>` runs edge to edge inside `<main>`, vertically centred by the `py-[10vh]` on `<main>`. All sizes below 1201px use the unprefixed classes; from 1201px the `min-[1201px]:` classes apply.

5. The FAQ (`<section aria-label="Frequently asked questions">`):
- Container: `faq relative bg-forest pb-[5.8667vw] pl-[3.2vw] pr-[2.6667vw] pt-[17vw] min-[1201px]:p-[2.7778vw] min-[1201px]:pt-[6.6667vw]`; inside it a list `<div className="faq-list">`.
- Animation: no entrance animation, no scroll reveal. Accordion only: the `.faq-panel` grid rows go `0fr → 1fr` in 0.45s ease-in-out and the plus rotates 45° (becomes an ×) in 0.5s ease when an item has the class `is-open`. Exactly one item can be open at a time: opening an item closes the open one; clicking the open item closes it. All items start closed. Hover (only from 1201px): the plus path fill changes `#000000 → #ffffff` in 0.3s; nothing else changes.
- Layout: each item is `<div className={"faq-item mb-[5.3333vw] last:mb-0 min-[1201px]:mb-[4.1667vw]" + (open ? " is-open" : "")}>` containing a full-width row button `<button type="button" aria-expanded={open} className="faq-top group flex w-full cursor-pointer items-start justify-between gap-[2.4vw] text-left min-[1201px]:gap-[1.3889vw]">` and then the panel.
- Content:
  - Question: `<span className="faq-q flex-1 text-[8.5333vw] leading-none min-[1201px]:text-[4.8611vw] min-[1201px]:leading-[0.9]">`
  - Plus: `<svg className="faq-plus h-[8vw] w-[8vw] shrink-0 min-[1201px]:h-[5.5556vw] min-[1201px]:w-[5.5556vw]" viewBox="0 0 80 80" aria-hidden="true"><path className="faq-plus-path" d="M33 10h14v23h23v14H47v23H33V47H10V33h23z" /></svg>` (this exact SVG; no lucide icon is used)
  - Panel: `<div className="faq-panel"><div className="overflow-hidden"><p className="faq-a pb-[1.3333vw] pr-[10.4vw] pt-[1.8667vw] text-[5.3333vw] leading-[1.18] tracking-[-0.3px] min-[1201px]:w-[61.8vw] min-[1201px]:pb-[0.3472vw] min-[1201px]:pr-0 min-[1201px]:pt-[2.5vw] min-[1201px]:text-[2.0833vw] min-[1201px]:leading-none min-[1201px]:tracking-[-0.0694vw]">…</p></div></div>`
  - Items, in this exact order (question / answer). Item 1's question has a forced `<br />` after "Who can become":
    1. "Who can become" + `<br />` + "a member of Furrow Commons?" / "Anyone aged 16 or over who lives in the city. No green thumb needed — we'll show you which end of the trowel to hold :)"
    2. "What does a yearly plot cost?" / "€48 a year covers your plot, the shared tool shed and all the water you can carry. Students and pensioners pay half."
    3. "Do I need to bring my own tools and seeds?" / "No. The shed is stocked with spades, forks and hoses, and every spring we hold a seed swap at the front gate."
    4. "When does the season begin?" / "The gates open on the first Saturday of March. Plot keys are handed out over coffee at the kick-off breakfast."
    5. "Can I bring a friend along?" / "Yes. Every member can bring up to two guests per visit — just sign them in on the board by the shed."
    6. "Still curious? How do I reach the garden crew?" / "Write to hello@furrowcommons.club or find us by the compost bins on Sunday mornings."

6. The Language switch (top-right of the FAQ block):
- Container: `<div role="group" aria-label="Language" data-s2t-ignore className="absolute right-[2.6667vw] top-[5.3333vw] flex items-center gap-[2px] rounded-full border-2 border-ink p-[3px] min-[1201px]:right-[2.7778vw] min-[1201px]:top-[2.2222vw]">`, placed inside the `<section>` after the list.
- Two buttons, "EN" and "中文": `<button type="button" data-lang="en|zh" aria-pressed={active} className="lang-btn rounded-full px-[10px] py-[5px] text-[12px] leading-none text-ink transition-colors duration-300">`. The pressed one is black with green text (from the `.lang-btn[aria-pressed="true"]` rule). No other hover effect.
- Animation: none besides the 0.3s colour transition.

7. Language (EN / 中文):
- Default language is English. The choice is stored in `localStorage.lang` (`"en"` or `"zh"`; wrap reads and writes in try/catch) and mirrored to `<html lang>` (`en` / `zh-CN`).
- Keep a `LangContext` with `{ lang, setLang }` and a `useT()` hook returning `t(s) => lang === "zh" ? ZH[s] ?? s : s`. Every visible string and the aria-labels go through `t()`. The brand name "Furrow Commons" and the email address stay in English.
- The Chinese dictionary must be exactly this:
```json
{
  "Frequently asked questions": "常见问题",
  "Language": "语言",
  "Who can become": "谁可以成为",
  "a member of Furrow Commons?": "Furrow Commons 的会员？",
  "Anyone aged 16 or over who lives in the city. No green thumb needed — we'll show you which end of the trowel to hold :)": "住在本市、年满 16 岁的人都可以加入。不会种地也没关系，我们会教你铲子该握哪一头 :)",
  "What does a yearly plot cost?": "一块地一年多少钱？",
  "€48 a year covers your plot, the shared tool shed and all the water you can carry. Students and pensioners pay half.": "每年 48 欧元，包含你的地块、共用工具棚和不限量的浇水。学生和退休人士半价。",
  "Do I need to bring my own tools and seeds?": "工具和种子要自己带吗？",
  "No. The shed is stocked with spades, forks and hoses, and every spring we hold a seed swap at the front gate.": "不用。工具棚里铁锹、草叉、水管一应俱全，每年春天我们还会在大门口办换种会。",
  "When does the season begin?": "种植季什么时候开始？",
  "The gates open on the first Saturday of March. Plot keys are handed out over coffee at the kick-off breakfast.": "三月的第一个星期六开园。开季早餐会上，边喝咖啡边领地块钥匙。",
  "Can I bring a friend along?": "可以带朋友一起来吗？",
  "Yes. Every member can bring up to two guests per visit — just sign them in on the board by the shed.": "可以。每位会员每次最多带两位客人，在工具棚旁的登记板上写个名字就行。",
  "Still curious? How do I reach the garden crew?": "还有别的问题？怎么联系园子里的人？",
  "Write to hello@furrowcommons.club or find us by the compost bins on Sunday mornings.": "写信到 hello@furrowcommons.club，或者周日上午来堆肥箱旁边找我们。"
}
```

8. Responsive Notes:
- Below 1201px: questions `8.5333vw` with line-height 1, plus `8vw` square, row gap `2.4vw`, item spacing `5.3333vw`, answers `5.3333vw` with line-height 1.18 and a `10.4vw` right padding; the plus stays at the right edge, top-aligned with the first question line.
- From 1201px: questions `4.8611vw` (70px at 1440) with line-height 0.9, plus `5.5556vw` (80px at 1440), item spacing `4.1667vw`, answers `2.0833vw` (30px at 1440), `61.8vw` wide.
- Respect `prefers-reduced-motion`: the panel, plus rotation and fill change switch instantly.

9. Design Constraints (do not deviate):
- Use exactly these colors and no others: `#347e3d` (page and block), `#000000` (all text, plus, switch outline), `#ffffff` (plus on hover only). No tints, no opacity variants.
- No section heading, eyebrow, intro paragraph or call-to-action above or below the list; the first question starts the block.
- Separate items with empty space only: no dividers, borders, cards, background tints or rounded boxes (the language pill is the only rounded element).
- Do not add box-shadows, gradients, blurs, textures or decorative shapes.
- No entrance or scroll-reveal animation; the only motion is the accordion (0.45s panel, 0.5s plus rotation) and the 0.3s hover fill.
- Questions are always uppercase Archivo 900 at 80% width; answers are Archivo 900 at 112% width. The language pill is Archivo 800; no other weights in English.
