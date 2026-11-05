Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a charcoal stationery-shop footer: four small-caps link columns, a newsletter field, grey payment tiles, a giant cropped wordmark and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Inter:wght@400;500;900&family=Noto+Sans+SC:wght@400;500;900&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-page: #faf9f7;
  --color-panel: #242424;
  --color-ink: #faf9f7;
  --color-link: #d3d3d3;
  --color-soft: #b4b5b5;
  --color-label: #8d9090;
  --color-edge: #727272;
  --color-rule: #3d3d3d;
  --color-legal: #585a5a;
}
html { background: #faf9f7; color: #242424; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
  html { -webkit-text-size-adjust: 100%; text-size-adjust: 100%; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
```

2. Custom CSS Effects:
Add this exact CSS for the cropped wordmark (it scales with the viewport width at every breakpoint, and only its upper part is visible because the box clips it):
```css
.wordmark-box { position: relative; height: 15.4vw; overflow: hidden; }
.wordmark-text {
  position: absolute; left: -0.045em; top: -0.06em;
  font-size: 20.6vw; line-height: 1; font-weight: 900;
  letter-spacing: -0.07em; color: #faf9f7; white-space: nowrap;
}
.wordmark-badge { position: absolute; right: 0.6vw; top: 0; width: 10.4vw; height: 10.4vw; }
```

3. Main App Structure (`App.tsx`):
- The page is a preview of the footer block. Render a `<div className="min-h-screen bg-page font-sans">` containing, in this order: a spacer `<div data-s2t-ignore className="h-[10vh]" />` and the `<footer>` (section 4). Nothing else on the page.
- No external images or videos. Every icon, payment tile and badge is an inline SVG given below.
- Keep `lang` state (`"en"` default) in a `LangContext` (see section 6).

4. The Footer (`<footer>`):
- Container: `<footer className="relative overflow-hidden rounded-t-[16px] bg-panel">`.
- Animation: none (no enter animation, no scroll reveal). Hover: none — link colors do not change on hover; the two inline legal links inside the consent line are always underlined.
- Inside the footer, in this order:
  a. Language switch (top-right corner of the block): `<div role="group" aria-label="Language" className="absolute right-[20px] top-[22px] z-10 flex rounded-[8px] border border-edge p-[3px] lg:right-[30px] lg:top-[30px]">` with two `<button data-lang="en">EN</button>` and `<button data-lang="zh">中文</button>`, each `h-[24px] rounded-[6px] px-[10px] text-[12px] font-medium tracking-[1.2px] transition-colors duration-200`; active = `bg-ink text-panel`, inactive = `text-soft hover:text-ink`; `aria-pressed` follows the active state.
  b. Dark section: `<section className="rounded-t-[16px] bg-panel px-[20px] pt-[30px] text-[14px] leading-[19.6px] text-link lg:px-[30px] lg:pt-[40px]">`.
  c. Bottom bar (section 4.9).

4.1 Top grid (inside the section): `<div className="flex flex-col lg:grid lg:grid-cols-6 lg:gap-x-[30px] lg:gap-y-[44px]">`. Children in DOM order: four link columns, the newsletter (`order-first lg:order-none lg:col-span-2`), the payment block (`lg:col-span-4`), the right info block (`lg:col-span-2`).

4.2 Link columns (desktop ≥ lg): each column is `<div>` with a heading `<h2 className="hidden text-[12px] font-medium uppercase leading-[15.6px] tracking-[1.2px] text-label lg:block">` and a `<ul className="mt-[24px] space-y-[13.5px]">` of `<li><a className="text-[14px] leading-[18px] text-link">`. Exact copy:
  - "Shop": "Wall planners", "Refill packs", "Sketchbooks", "Gift sets"
  - "Weekfold": "Our story", "Journal", "Partnerships"
  - "Help": "Get in touch", "Delivery", "Returns"
  - "Follow us": "Facebook", "LinkedIn", "Instagram", "YouTube"
  Below lg the first three columns become accordions: the column is `border-t border-rule`, the heading is replaced by `<button aria-expanded className="flex h-[65px] w-full items-center justify-between text-[12px] font-medium uppercase tracking-[1.2px] text-label lg:hidden">` with the same label and a lucide `Plus` (size 22, strokeWidth 1.25, `text-ink`) that becomes `Minus` when open; the `<ul>` is hidden until open (`pb-[24px]` when open) and always visible at lg (`lg:block lg:pb-0`). All start closed. The "Follow us" column is `hidden lg:block`; below lg it is replaced by a social row: `<div className="flex gap-[36px] border-t border-rule py-[28px] text-ink lg:hidden">` with lucide `Facebook`, `Linkedin`, `Instagram`, `Youtube` (size 20, strokeWidth 1.5), each in an `<a aria-label="Facebook">` etc.

4.3 Newsletter (`order-first pb-[30px] lg:order-none lg:col-span-2 lg:pb-0`):
  - Label: "Newsletter" (`text-[12px] font-medium uppercase leading-[15.6px] tracking-[1.2px] text-label`) — an `<h2>`
  - Heading `<h3>`: "Take 10% off your first order" (`mt-[18px] text-[25px] font-normal leading-[31.25px] tracking-[-0.5px] text-ink`)
  - `<p>`: "One short letter a month. Nothing else, promise." (`mt-[8px] text-soft`)
  - `<label>`: "Email" (`mt-[23px] block text-soft`)
  - Field: `<div className="relative mt-[6px]">` with `<input type="email" placeholder="Your email address" className="h-[46px] w-full rounded-[8px] border border-edge bg-transparent pl-[20px] pr-[52px] text-[14px] text-ink placeholder:text-label focus:outline-none focus:border-soft">` and `<button aria-label="Subscribe" className="absolute right-[14px] top-1/2 -translate-y-1/2 p-[4px] text-ink">` holding lucide `ArrowRight` (size 16, strokeWidth 1.5).
  - Consent: `<label className="mt-[12px] flex items-start gap-[6px] text-soft">` with `<input type="checkbox" className="mt-[4px] size-[12px] appearance-none rounded-[1px] border border-soft checked:bg-soft">` then the text "I have read and accept the" + `<a className="underline underline-offset-2">terms of sale</a>` + "and" + `<a className="underline underline-offset-2">privacy notice</a>` + "." (single spaces between the parts, no space before the period).

4.4 Payment block (`max-w-[950px] border-t border-rule py-[28px] lg:border-0 lg:py-0`):
  - Heading `<h4>`: "Payment options" (`text-[12px] font-medium uppercase leading-[15.6px] tracking-[1.2px] text-link`)
  - Tiles: `<div className="mt-[16px] flex flex-wrap gap-[10px]">` with 13 inline SVGs, each `viewBox="0 0 38 24"` and `className="h-[24px] w-[38px]"`. Every tile is `<rect width="38" height="24" rx="3" fill={F} />` plus a small grey mark — no real card brand logos. Exact list (fill → mark):
    1. `#5f5f5f` → two `rect`s `x=9 y=8 w=20 h=3 rx=1.5` and `x=9 y=13 w=12 h=3 rx=1.5` fill `#d3d3d3`
    2. `#faf9f7` → `circle cx=19 cy=12 r=6` fill `#242424`
    3. `#faf9f7` → `rect x=8 y=10 w=22 h=4 rx=2` fill `#8d9090`
    4. `#3a3a3a` → `path d="M12 8h6l-3 8h-6z M20 8h6l-3 8h-6z"` fill `#d3d3d3`
    5. `#faf9f7` → `circle cx=15 cy=12 r=4` fill `none` stroke `#727272` strokeWidth 2, plus `rect x=21 y=10 w=8 h=4 rx=2` fill `#727272`
    6. `#b4b5b5` → `rect x=9 y=9 w=20 h=6 rx=3` fill `#242424`
    7. `#faf9f7` → `circle cx=16 cy=12 r=5` fill `#585a5a` and `circle cx=22 cy=12 r=5` fill `#b4b5b5`
    8. `#2e2e2e` → `circle cx=16 cy=12 r=5` fill `#585a5a` and `circle cx=22 cy=12 r=5` fill `#d3d3d3`
    9. `#faf9f7` → `rect x=12 y=6 w=14 h=12 rx=2` fill `none` stroke `#585a5a` strokeWidth 1.5
    10. `#faf9f7` → `path d="M15 6h6a4 4 0 0 1 0 8h-3l-1 4h-3z"` fill `#585a5a`
    11. `#5f5f5f` → `path d="M19 6l6 6-6 6-6-6z"` fill `#faf9f7`
    12. `#5f5f5f` → `rect x=9 y=10 w=20 h=4 rx=2` fill `#faf9f7`
    13. `#727272` → `rect x=8 y=8 w=9 h=8 rx=1` fill `#d3d3d3` and `rect x=20 y=8 w=10 h=8 rx=1` fill `#b4b5b5`

4.5 Right info block (`border-t border-rule py-[28px] lg:border-0 lg:pt-[16px] lg:pb-0`):
  - Badge row `<div className="flex items-center gap-[8px]">`: a 40×40 SVG `viewBox="0 0 40 40"`: `<circle cx="20" cy="20" r="19" fill="#b4b5b5"/><path d="M20 30c-6-3-8-8-6-14 4 1 7 4 6 9 1-6 4-10 9-11 1 7-2 13-9 16z" fill="#242424"/>`, then `<div className="text-[11px] font-black uppercase leading-[12px] tracking-[0.4px] text-soft">` with two lines "Printed on" / "replanted paper" (each in its own `<span className="block">`).
  - Credits `<p className="mt-[30px] text-[12px] leading-[15.6px] text-label">`: "Designed by" + `<a className="underline underline-offset-2">AM & JR</a>` + `<span className="mx-[8px]">·</span>` + "Built by" + `<a className="underline underline-offset-2">Studio Nine</a>`.

4.6 Wordmark (last child of the section, `<div aria-hidden className="wordmark-box -mx-[20px] mt-[26px] lg:-mx-[30px] lg:mt-[26px]">`):
  - `<span className="wordmark-text">Weekfold</span>`
  - The circular badge (bottom-right of the block, at the end of the wordmark): `<svg className="wordmark-badge" viewBox="0 0 100 100" fill="none"><circle cx="50" cy="50" r="45" stroke="#faf9f7" stroke-width="7"/><path d="M38 72V28h15a12 12 0 0 1 0 24H38m15 0 13 20" stroke="#faf9f7" stroke-width="7" stroke-linejoin="round"/></svg>`.

4.9 Bottom bar (inside `<footer>`, after the section): `<div className="flex flex-col bg-white px-[20px] text-[14px] text-legal lg:h-[51px] lg:flex-row lg:items-center lg:justify-between lg:px-[30px]">`:
  - Left `<div className="flex flex-col gap-[16px] py-[20px] lg:flex-row lg:gap-[24px] lg:py-0">`: links "Terms of sale", "Privacy notice".
  - Right `<div className="flex gap-[28px] border-t border-[#f0f0f0] py-[20px] lg:border-0 lg:py-0">`: two `<button className="flex items-center gap-[8px]">`: lucide `MapPin` (size 16, strokeWidth 1.25) + "United Kingdom" + lucide `ChevronDown` (size 12); lucide `Banknote` (size 16, strokeWidth 1.25) + "GBP £" + `ChevronDown` (size 12).

5. Responsive Notes:
- Below lg (1024px) the section is one column in this order: newsletter, three accordions, social icon row, payment block, right info block, wordmark; then the bottom bar stacks the two legal links above the two selectors.
- The wordmark, the badge circle and their offsets are all in `vw` (section 2), so the word fills the block width at 390px, 1440px and 2560px.
- Respect `prefers-reduced-motion`: the only transitions are the language-button color changes.

6. Language (EN / 中文):
- The switch is the `role="group"` in section 4a (top-right of the block, visible at every width). Default `en`. Store the choice in `localStorage.lang` (wrap read and write in try/catch) and set `<html lang>` to `en` or `zh-CN`.
- `LangContext` holds `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string, `placeholder` and `aria-label` goes through `t()`. "Weekfold", "AM & JR", "Studio Nine", "Facebook", "LinkedIn", "Instagram", "YouTube" and "GBP £" stay in English. Chinese text uses Noto Sans SC (already in the font stack); letter-spacing on `tracking-*` classes is 0 in Chinese.
- The Chinese dictionary must be exactly this:
```json
{
  "Language": "语言",
  "Shop": "选购",
  "Wall planners": "挂墙计划表",
  "Refill packs": "替换内页",
  "Sketchbooks": "速写本",
  "Gift sets": "礼盒套装",
  "Our story": "品牌故事",
  "Journal": "随笔",
  "Partnerships": "品牌合作",
  "Help": "帮助",
  "Get in touch": "联系我们",
  "Delivery": "配送",
  "Returns": "退换货",
  "Follow us": "关注我们",
  "Newsletter": "订阅通讯",
  "Take 10% off your first order": "首单立减 10%",
  "One short letter a month. Nothing else, promise.": "每月只发一封短信，绝不打扰。",
  "Email": "邮箱",
  "Your email address": "你的邮箱地址",
  "Subscribe": "订阅",
  "I have read and accept the": "我已阅读并同意",
  "terms of sale": "销售条款",
  "and": "和",
  "privacy notice": "隐私声明",
  ".": "。",
  "Payment options": "支付方式",
  "Payment method": "支付方式图标",
  "Printed on": "内页采用",
  "replanted paper": "再植林纸张",
  "Designed by": "设计：",
  "Built by": "开发：",
  "Terms of sale": "销售条款",
  "Privacy notice": "隐私声明",
  "United Kingdom": "英国",
  "Weekfold · Cropped Wordmark Footer": "Weekfold · 截断字标页脚"
}
```

7. Design Constraints (do not deviate):
- Use exactly these colors and no others: `#faf9f7`, `#242424`, `#ffffff`, `#d3d3d3`, `#b4b5b5`, `#8d9090`, `#727272`, `#5f5f5f`, `#585a5a`, `#3d3d3d`, `#3a3a3a`, `#2e2e2e`, `#f0f0f0`. No accent color anywhere in the footer.
- Do not add box-shadows, gradients, blurs or background patterns; separation comes only from the `#242424` panel against `#faf9f7`, 1px `#3d3d3d` rules on mobile and the white bottom bar.
- Typography is two sizes plus one display size: 12px/500 uppercase tracked labels, 14px/400 body and links, 25px/400 for the newsletter heading, and the 900-weight wordmark. No other sizes or weights except the 11px badge text.
- The wordmark is always cropped by the bottom bar; never show its baseline or shrink it into a container width.
- Do not add a logo above the columns, a back-to-top button, a copyright line or any popup.
