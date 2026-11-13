Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a cream two-column FAQ: serif headline, four hairline accordion rows with circle-plus toggles, a full-height grape photo, plus an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400&family=DM+Mono:wght@500&family=Noto+Serif+SC:wght@400&family=Noto+Sans+SC:wght@500&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-display: "Fraunces", "Noto Serif SC", ui-serif, Georgia, serif;
  --font-mono: "DM Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-cloud: #f9f5ee;
  --color-earth: #3a6443;
  --color-sand: #f4ebde;
  --color-vine: #29a45a;
}
html {
  background-color: #f9f5ee;
  color: #3a6443;
  font-family: var(--font-display);
  -webkit-font-smoothing: antialiased;
}
html, body { overflow-x: clip; margin: 0; }
.font-display { font-variation-settings: "WONK" 0; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .bc-title { line-height: 1.3; word-break: keep-all; }
html[lang="zh-CN"] .bc-q { line-height: 1.3; }
html[lang="zh-CN"] p { text-wrap: pretty; }
```

2. The "Circle toggle & accordion" CSS:
Add this exact CSS for the 36px hairline circle "+" (it turns into "×" by rotating 45°), the collapsing answer (grid-rows 0fr → 1fr) and the photo fade-in:
```css
.bc-toggle { position: relative; flex: none; width: 36px; height: 36px; box-sizing: border-box; border: 1px solid currentColor; border-radius: 100%; transition: transform 0.3s ease-in-out; }
.bc-toggle::before, .bc-toggle::after { content: ""; position: absolute; left: 50%; top: 50%; width: 16px; height: 1px; margin: -0.5px 0 0 -8px; background: currentColor; }
.bc-toggle::after { transform: rotate(90deg); }
.bc-item.is-open .bc-toggle { transform: rotate(45deg); }
.bc-a { display: grid; grid-template-rows: 0fr; visibility: hidden; transition: grid-template-rows 0.3s ease-in-out, visibility 0.3s; }
.bc-item.is-open .bc-a { grid-template-rows: 1fr; visibility: visible; }
.bc-a > div { overflow: hidden; min-height: 0; }
.bc-photo img { opacity: 0; transition: opacity 0.3s ease-in-out; }
.bc-photo img.is-loaded { opacity: 1; }
.bc-lang[aria-pressed="true"] { background: #3a6443; color: #f9f5ee; }
@media (prefers-reduced-motion: reduce) { .bc-toggle, .bc-a, .bc-photo img { transition: none; } }
```

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `relative isolate min-h-screen py-[10vh] font-display text-earth`.
- Background layer: a first child `<div aria-hidden="true" data-s2t-ignore className="absolute inset-0 -z-10 bg-cloud" />` (solid `#f9f5ee`, no image, no gradient).

4. The FAQ section (`<section>`):
- Container: `relative mx-[0.87rem] md:mx-6 min-[1920px]:mx-auto min-[1920px]:max-w-[1872px]` (at 1440px wide the block is 1392px wide; at 390px it is 362px; from 1920px it stops growing at 1872px and centers).
- Inner wrapper: `flex flex-col lg:flex-row lg:items-stretch`.
- Left column (`lg:w-3/5`): `flex flex-col justify-center lg:px-[116px] lg:py-[45px]`. Inside, in this order:
  - Eyebrow (an `<h2>`): "How we choose" with classes `font-mono text-[0.87rem] font-medium uppercase leading-none tracking-[0.02em]`.
  - Headline (a `<p>`, two lines at 1440): "Grown slowly. Poured with care." with classes `bc-title mt-4 font-display text-[44px] font-normal leading-[0.89] tracking-[-0.02em] lg:text-[64px]`.
  - Accordion list `mt-6`, four items. Each item is a `<div className="bc-item border-b border-earth py-6">` (no top border on the first item), holding:
    - A `<button type="button" aria-expanded={open} aria-controls={id}>` with classes `bc-q flex w-full items-center justify-between gap-4 text-left font-display text-[32px] font-normal leading-[0.9] tracking-[-0.02em]`; inside it a `<span>` with the question and a `<span className="bc-toggle" aria-hidden="true" />`.
    - The answer: `<div id={id} className="bc-a"><div><p className="pr-9 pt-4 text-[16px] leading-[1.14] tracking-[-0.02em] lg:text-[24px]">…</p></div></div>`.
  - The four questions and answers, exactly:
    1. "Nothing added" — "Most bottles on the shelf carry added sulfites, sugar and lab-grown yeast. Ours ferment on wild yeast from the vineyard, with a whisper of sulfur at most, so what you taste is the fruit and the year."
    2. "Family-run growers" — "We buy only from small estates where the people who prune the vines also pick the grapes. Most make fewer than ten thousand bottles a year, and we visit each one before it joins a box."
    3. "Certified organic fruit" — "Every grape we pour is farmed without synthetic sprays or fertilisers. Cover crops, sheep and compost keep the soil alive, and each grower holds an organic or biodynamic certificate."
    4. "Bottled unfiltered" — "Big wineries fine, filter and flash-heat their wine until it tastes the same every year. Our growers skip all of that, so a little haze in the glass is a sign of a wine left alone."
  - All items start closed. Clicking a question toggles only that item (several can be open at once): add `is-open` to the item and flip `aria-expanded`.
  - Button (an `<a href="#">`): "Our process" with classes `mt-6 inline-flex h-[70px] min-w-[160px] items-center justify-center self-start rounded-[100%] border border-earth bg-cloud px-4 font-mono text-[0.87rem] font-medium uppercase leading-none tracking-[0.02em] text-earth transition-colors duration-300 ease-in-out hover:border-vine hover:bg-vine hover:text-cloud lg:h-20 lg:min-w-[192px] lg:px-5` (a 1px outlined ellipse, 192×80 at desktop, 160×70 on mobile).
- Right column (`hidden lg:block lg:w-2/5`): `<figure className="bc-photo relative m-0 aspect-[557/702] overflow-hidden rounded-[20px] bg-sand">` with `<img className="absolute inset-0 h-full w-full object-cover" alt="A pair of hands holding a bunch of dark grapes">`. The image must be exactly this URL: `https://images.unsplash.com/photo-1423483641154-5411ec9c0ddf?w=1114&h=1404&fit=crop&q=75&auto=format` (photo by Maja Petric on Unsplash). It touches the top, bottom and right edges of the block. The photo keeps a 557:702 ratio and sets the block height (557×702 at 1440, 749×944 at 1920); the copy column is vertically centered beside it.
- Animation:
  - No entrance animation, no scroll reveal and no parallax on any text.
  - Photo: starts at `opacity: 0` and fades to 1 over 0.3s `ease-in-out` once loaded (add `is-loaded` on the image's load event, or immediately if it is already complete). With motion: `initial={{ opacity: 0 }} animate={{ opacity: loaded ? 1 : 0 }} transition={{ duration: 0.3, ease: "easeInOut" }}`.
  - Accordion: the answer height animates via `grid-template-rows` 0fr → 1fr in 0.3s `ease-in-out`; the circle toggle rotates 0° → 45° in 0.3s `ease-in-out` ("+" becomes "×").
  - Hover: only the "Our process" button changes (background `cloud` → `vine`, border `earth` → `vine`, text `earth` → `cloud`, 0.3s ease-in-out) and the language buttons. Questions have no hover state.
- Mobile (below `lg`): one column with no side padding inside the block; the photo column is hidden (`hidden lg:block`); headline 44px; questions stay 32px and may wrap to two lines; answers 16px.

5. Language (EN / 中文):
- Switch: placed after the columns inside the section, a `role="group"` with `aria-label="Language"` and attribute `data-s2t-ignore`, classes `absolute right-0 top-0 z-10 flex items-center gap-0.5 rounded-[20px] border border-earth bg-cloud p-0.5 lg:right-4 lg:top-4`, holding two `<button type="button">` with `data-lang="en"` ("EN") and `data-lang="zh"` ("中文"), each `bc-lang rounded-[20px] px-2.5 py-1 font-mono text-[11px] font-medium uppercase leading-none tracking-[0.06em] text-earth transition-colors duration-200`; the active one has `aria-pressed="true"` (filled `earth` with `cloud` text via `.bc-lang[aria-pressed="true"]`). At desktop it sits on the photo's top-right corner.
- Default language is English. Store the choice in `localStorage.lang` (wrap reads and writes in try/catch) and set `<html lang>` to `en` or `zh-CN`.
- Keep a `LangContext` with `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string (and the image alt) goes through `t()`. The brand name Bramblecup stays in English.
- The Chinese dictionary must be exactly this:
```json
{
  "How we choose": "我们怎么选",
  "Grown slowly. Poured with care.": "慢慢地种，用心地斟。",
  "Nothing added": "什么都不加",
  "Most bottles on the shelf carry added sulfites, sugar and lab-grown yeast. Ours ferment on wild yeast from the vineyard, with a whisper of sulfur at most, so what you taste is the fruit and the year.": "货架上的大多数酒都添加了亚硫酸盐、糖和人工培养的酵母。我们的酒只靠葡萄园里的野生酵母发酵，最多加一点点硫，你喝到的就是果实和那一年的风土。",
  "Family-run growers": "家族小酒农",
  "We buy only from small estates where the people who prune the vines also pick the grapes. Most make fewer than ten thousand bottles a year, and we visit each one before it joins a box.": "我们只向小酒庄采购：修剪葡萄藤的人，也是采摘葡萄的人。大多数酒庄一年产量不到一万瓶，每一家我们都亲自拜访过，才放进订阅盒。",
  "Certified organic fruit": "有机认证葡萄",
  "Every grape we pour is farmed without synthetic sprays or fertilisers. Cover crops, sheep and compost keep the soil alive, and each grower holds an organic or biodynamic certificate.": "我们倒出的每一颗葡萄都不用化学农药和化肥。覆盖作物、羊群和堆肥让土壤保持活力，每位酒农都持有有机或生物动力认证。",
  "Bottled unfiltered": "不过滤装瓶",
  "Big wineries fine, filter and flash-heat their wine until it tastes the same every year. Our growers skip all of that, so a little haze in the glass is a sign of a wine left alone.": "大酒厂会澄清、过滤、瞬间加热，让酒年年一个味道。我们的酒农把这些步骤都省了，杯中带一点浑浊，正说明这瓶酒没被打扰。",
  "Our process": "了解酿造方式",
  "A pair of hands holding a bunch of dark grapes": "一双手捧着一串深色葡萄",
  "Language": "语言",
  "Bramblecup — FAQ": "Bramblecup — 常见问题"
}
```

6. Design Constraints:
- Use exactly these colors and no others: `#f9f5ee` (page and button fill), `#3a6443` (all text, hairlines, outlines), `#f4ebde` (photo placeholder), `#29a45a` (button hover only). No other accents.
- Do not add box-shadows, gradients, blurs or background textures anywhere.
- Rows are separated only by a 1px `#3a6443` bottom border; do not put rows in cards or give them fills or rounded corners.
- Toggles and the button are outline-only ellipses (`border-radius: 100%`); do not fill them at rest and do not use lucide icons for the "+" (it is drawn with two 1px lines).
- Keep every serif at weight 400 and the mono labels at weight 500, uppercase; do not bold the headline or questions.
- Do not animate any text on enter or scroll; the only motion is the photo fade, the accordion and hover colors.
