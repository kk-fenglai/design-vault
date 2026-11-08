Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a cobalt-blue footer with mono link columns, a giant serif wordmark and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet: `https://fonts.googleapis.com/css2?family=DM+Mono:wght@400&family=Libre+Caslon+Display&family=Inter:wght@400&family=Noto+Sans+SC:wght@400&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "DM Mono", "Noto Sans SC", ui-monospace, monospace;
  --font-display: "Libre Caslon Display", ui-serif, Georgia, serif;
  --color-cobalt: #003db7;
}
html { background: #ffffff; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; margin: 0; }
body { font-family: var(--font-sans); }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
```

2. Custom CSS Effects:
Add this exact CSS. The wordmark scales with the viewport width: the outer `.wordmark` sets a base size of 77vw on mobile and 23.6vw from 768px, the serif word is 0.59 of that (≈200px at 1440px wide, 340px wide on screen) and the uppercase sans line under it is 0.0856 of that, letter-spaced so both lines end at the same width (in Chinese the five characters of the sans line are spread with 1.25em letter-spacing to keep that width).
```css
.wordmark { display: inline-block; color: #ffffff; text-decoration: none; font-size: 77vw; line-height: 1; }
@media (min-width: 768px) { .wordmark { font-size: 23.6vw; } }
.wordmark-word { display: block; font-family: var(--font-display); font-weight: 400; font-size: 0.59em; line-height: 0.8; letter-spacing: -0.035em; margin-left: -0.03em; }
.wordmark-sub { display: block; margin-top: 0.035em; font-family: "Inter", ui-sans-serif, system-ui, sans-serif; font-weight: 400; font-size: 0.0856em; line-height: 1; letter-spacing: 0.06em; text-transform: uppercase; white-space: nowrap; }
html[lang="zh-CN"] .wordmark-sub { letter-spacing: 1.25em; }
.ul-hover:hover { text-decoration: underline; }
.pill { display: inline-flex; align-items: center; border: 1px solid #ffffff; border-radius: 20px; color: #ffffff; background: transparent; }
.pill:hover, .pill[aria-pressed="true"] { background: #ffffff; color: #003db7; }
@media (prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; } }
```

3. Main App Structure (`App.tsx`):
- Wrap everything in a `<main className="bg-white">`.
- First child: an empty spacer `<div data-s2t-ignore aria-hidden="true" className="h-[10vh]" />`; last child: the same spacer. The footer sits between them on the white page (#ffffff is the page color above the footer).
- No external images or videos. No icons are needed (lucide-react stays a dependency but nothing is imported from it).

4. Content Wrapper:
None: the `<footer>` spans the full viewport width with no max width.

5. The Footer (`<footer>`):
- Container: `relative bg-cobalt px-[10px] pt-[20px] pb-0 text-white md:grid md:grid-cols-2 md:pb-[20px]` (about 445px tall at 1440px wide).
- Animation: no entrance animation and no scroll reveal. Hover only: every text link gets an underline (`.ul-hover`, instant, no transition); the Instagram pill and the language pills turn `#ffffff` with `#003db7` text on hover (instant).
- Layout: from `md` a two-column grid. Left column: intro paragraph (row 1) and the wordmark (row 2). Right column (spanning both rows) is a flex row of three blocks: Information (262px wide), Navigation (flex-1) and a right-aligned legal list (124px wide). Below `md` everything stacks in this order: intro, Information, Navigation, legal list, wordmark.
- Content:
  - Intro: `<p className="mt-[60px] max-w-[440px] pl-[10px] pr-[10px] text-[16px] leading-[20px] tracking-[0.2px] md:col-start-1 md:row-start-1 md:mt-0 md:max-w-[450px] md:pr-0">` with exactly: "At Tove, brewing live-culture tea slowly and passing on what we learn is the whole point. From our taproom by the old harbour warehouses we open the doors for tastings, brewery walks and private evenings for teams and friends. Every batch ferments for three weeks in small vessels and is bottled raw, never pasteurised. Follow along for new flavours, fermentation notes and the odd open-house night. Come by and say hello any Saturday."
  - Then a `<div className="md:contents">` holding the link columns and the wordmark.
  - Link columns wrapper: `<div className="font-mono pl-[10px] text-[14px] uppercase leading-[20px] tracking-[0.2px] md:col-start-2 md:row-span-2 md:row-start-1 md:flex md:pl-[15px]">`.
    - Information block `<div className="mt-[30px] md:mt-0 md:w-[262px] md:shrink-0">`: `<p>Information</p>`; `<p className="mt-[20px]">` with three lines separated by `<br />`: "Tove Brewing", "Kølhusvej 12", "2450 Copenhagen SV"; `<p className="mt-[40px]">` with `<span>Mail</span>`, a non-breaking space plus a space, then `<a href="mailto:hello@tovetea.com" className="ul-hover">hello@tovetea.com</a>`; then `<a href="#" className="pill mt-[30px] h-[40px] px-[20px] text-[14px] uppercase">Instagram</a>` (40px tall, 20px radius, 1px white outline, transparent fill).
    - Navigation block `<div className="mt-[30px] md:mt-0 md:flex-1">`: `<p>Navigation</p>` and `<ul className="mt-[20px]">` with eight `<li><a href="#" className="ul-hover">[X] <span>Label</span></a></li>` rows, letter prefix in square brackets: [S] Shop, [T] Taproom, [B] Batches, [H] Home Fermenting Guide, [J] Journal, [C] Culture Club, [A] Account, [C] Contact.
    - Legal list `<ul className="mt-[30px] w-[124px] text-[12px] leading-[16px] md:mt-[44px] md:shrink-0 md:text-right">` with four `<li><a href="#" className="ul-hover">` links (12px / 16px, wrapping inside 124px): Hygiene Inspection Report, Privacy Policy, Terms of Sale, Returns and Withdrawal. The 44px top margin on desktop leaves room for the language switch above it.
  - Wordmark: `<div className="pb-[20px] pl-[10px] pt-[30px] md:col-start-1 md:row-start-2 md:pb-0 md:pl-[14px] md:pt-[34px]">` → `<a href="#" aria-label="Tove" className="wordmark">` → `<span className="wordmark-word">Tove</span><span className="wordmark-sub">Live Culture Tea</span>`.
  - Language switch: see section 6.

6. Language (EN / 中文):
- Switch: `<div role="group" aria-label="Language" className="absolute right-[10px] top-[20px] z-10 flex gap-[6px]">` with `<button type="button" data-lang="en">EN</button>` and `<button type="button" data-lang="zh">中文</button>`, both `pill font-mono h-[32px] px-[14px] text-[14px] uppercase leading-none` (the same white outline pill as Instagram, 32px tall). The active one gets `aria-pressed="true"`, which fills it white with cobalt text. It sits in the footer's top-right corner on every width, mobile included (on mobile the intro's 60px top margin keeps it clear).
- Default language is `en`. Store the choice in `localStorage.lang` (reads and writes wrapped in try/catch) and set `<html lang>` to `en` or `zh-CN` on change; also set `document.title` through `t()`.
- Keep a `LangContext` with `{ lang, setLang }` and a `useT()` hook returning `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string and every `aria-label` goes through `t()`. "Tove", "Kølhusvej 12", "Instagram", the email address and the bracketed letter prefixes stay as they are.
- Chinese text uses Noto Sans SC 400 (it follows Inter and DM Mono in the font stacks); the wordmark word stays in English.
- The Chinese dictionary must be exactly this:
```json
{
  "Tove · Cobalt Wordmark Footer": "Tove · 钴蓝巨型字标页脚",
  "Language": "语言",
  "At Tove, brewing live-culture tea slowly and passing on what we learn is the whole point. From our taproom by the old harbour warehouses we open the doors for tastings, brewery walks and private evenings for teams and friends. Every batch ferments for three weeks in small vessels and is bottled raw, never pasteurised. Follow along for new flavours, fermentation notes and the odd open-house night. Come by and say hello any Saturday.": "在 Tove，慢慢酿一壶活菌茶，再把学到的东西分享出去，就是我们做这件事的全部意义。品饮室就在老港口的仓库旁，平时开放品鉴和酒坊参观，也承接团队和朋友的私人聚会。每一批茶都在小罐里发酵三周，生鲜装瓶，从不巴氏杀菌。关注我们，第一时间收到新口味、发酵笔记和不定期的开放日消息。每个周六都欢迎来坐坐。",
  "Information": "信息",
  "Tove Brewing": "Tove 酿造坊",
  "2450 Copenhagen SV": "2450 哥本哈根西南区",
  "Mail": "邮箱",
  "Navigation": "导航",
  "Shop": "商店",
  "Taproom": "品饮室",
  "Batches": "本季批次",
  "Home Fermenting Guide": "家庭发酵指南",
  "Journal": "手记",
  "Culture Club": "菌种俱乐部",
  "Account": "我的账户",
  "Contact": "联系我们",
  "Hygiene Inspection Report": "卫生检查报告",
  "Privacy Policy": "隐私政策",
  "Terms of Sale": "销售条款",
  "Returns and Withdrawal": "退货与撤销",
  "Live Culture Tea": "鲜活发酵茶"
}
```

7. Responsive Notes:
- Below `md` (768px): single column, 10px footer gutter + 10px inner padding (text starts 20px from the edge); the intro starts 60px from the top, below the language switch; Information, Navigation and the legal list each start 30px below the previous block and the legal list is left-aligned; the wordmark is last, 77vw base size (about 300px wide at 390px), 20px from the bottom edge.
- From `md`: the two-column grid; the right half starts with Information 15px in from the centre line; the legal list is right-aligned against the right edge, 10px in; the wordmark sits 34px under the intro, about 340px wide at 1440px, and keeps scaling with the viewport.
- Respect `prefers-reduced-motion` (nothing animates anyway).

8. Design Constraints (do not deviate):
- Use exactly two colors inside the footer: `#003db7` for the background and `#ffffff` for all text, outlines and hover fills; the only text on a white fill is `#003db7`. No other accent colors.
- Use only font weight 400 everywhere, including the wordmark.
- Every label, address line, navigation link, legal link and button is uppercase DM Mono; only the intro paragraph is sentence-case Inter, and only the wordmark is serif.
- Do not add box-shadows, gradients, blurs, dividers or background images; the only shapes are the 1px white outline pills with a 20px radius.
- Do not add entrance or scroll animations; hover is an instant underline or an instant white fill.
- Do not add social icons, a newsletter field, payment logos or any copy beyond the strings listed above.
