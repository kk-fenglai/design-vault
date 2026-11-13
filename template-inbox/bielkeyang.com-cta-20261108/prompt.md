Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a navy studio contact CTA with three team portraits, a visit-us column, topic pills and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet (Instrument Serif for the headline, names and address, IBM Plex Mono for all small uppercase text, Noto Serif SC for the Chinese headline and names, Noto Sans SC for the Chinese small text) and set the Tailwind font variables:
`https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=IBM+Plex+Mono:wght@400&family=Noto+Sans+SC:wght@400&family=Noto+Serif+SC:wght@400&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Instrument Serif", "Noto Serif SC", ui-serif, Georgia, serif;
  --font-mono: "IBM Plex Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-night: #0e1527;
  --color-cream: #fffefb;
  --color-butter: #f5e3a3;
  --color-navy: #18306d;
  --color-ink: #1f2117;
}
html, body { background: #0e1527; color: #fffefb; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .cta-head { line-height: 1.4; }
.cta-accent { font-style: italic; }
html[lang="zh-CN"] .cta-accent { font-style: normal; }
```

2. The "bar-field" CSS:
Add this exact custom CSS for the page background: a flat `#0e1527` field with a faint grid of short vertical bars that fades out towards the edges (pure CSS, no canvas, no image):
```css
.bar-field { position: fixed; inset: 0; z-index: 0; background: #0e1527; pointer-events: none; }
.bar-field::before {
  content: ""; position: absolute; inset: 0;
  background-image:
    repeating-linear-gradient(180deg, transparent 0 18px, #0e1527 18px 21px),
    repeating-linear-gradient(90deg, rgba(36, 62, 128, 0.34) 0 10px, transparent 10px 14px);
  -webkit-mask-image: radial-gradient(ellipse 42% 62% at 46% 58%, #000 0%, rgba(0, 0, 0, 0.45) 55%, transparent 82%);
          mask-image: radial-gradient(ellipse 42% 62% at 46% 58%, #000 0%, rgba(0, 0, 0, 0.45) 55%, transparent 82%);
}
.reveal { opacity: 0; transform: translateX(15px); transition: transform 0.25s cubic-bezier(0.39, 0.575, 0.565, 1), opacity 0.25s cubic-bezier(0.47, 0, 0.745, 0.715); }
.reveal.in { opacity: 1; transform: none; }
@media (prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; } .reveal { opacity: 1; transform: none; } }
```

3. Main App Structure (`App.tsx`):
- The page shows only this one block on a `#0e1527` page. Render `<div data-s2t-ignore aria-hidden="true" className="bar-field" />` first (the page background layer; it covers the whole viewport behind everything).
- Then `<main className="relative z-10 py-[10vh] font-sans text-cream">` holding the `<section>` below. The 10vh padding keeps navy space above and below the block.
- Images: the three portraits only (URLs in section 7). No videos, no other images.

4. Content Wrapper:
- The block is `<section className="relative">` with exactly one child `<div className="inner mx-auto max-w-[1920px] px-5">` (20px side padding, full-bleed up to 1920px, centred beyond that). The inner div holds, in order: the header (section 6), the team row (section 7 + 8) and, last in the DOM, the language switch (section 5).
- Block height is about 695px at 1440px wide and about 1220px at 390px wide.

5. The Language Switch (EN / 中文):
- Container: `<div data-s2t-ignore role="group" aria-label="Language">` with classes `absolute right-5 top-0 flex items-center gap-1 font-mono text-[12px] uppercase` (top-right corner of the block, visible on mobile too).
- Content: two buttons `<button data-lang="en">EN</button>` and `<button data-lang="zh">中文</button>`, each `h-6 rounded-[40px] border border-cream/60 px-2.5 leading-none text-cream/70 transition-colors duration-150 hover:text-cream aria-pressed:bg-cream aria-pressed:text-night`. The active one has `aria-pressed="true"`.

6. The Header:
- Container: `<div className="pt-[30px]">`
- Headline: `<h2 className="cta-head reveal text-[28px] font-normal leading-[1.15] tracking-[-0.01em] md:text-[clamp(28px,2.7778vw,53.33px)] md:tracking-normal">` (40px at 1440px, growing with the viewport to 53.33px at 1920px) with two lines: `<span className="block">` "Want to build a project with us?" and `<span className="cta-accent block">` "Get in touch with Jonas, Ida or Selma." (the second line is set in the italic cut in English and upright in Chinese) Colour `#fffefb`, weight 400.
- Button: below the headline, `mt-[15px]`: `<a href="mailto:hello@ostralind.studio" className="cta-button reveal inline-flex h-10 items-center gap-2.5 rounded-[40px] bg-butter px-[16.8px] font-mono text-[11px] uppercase tracking-[0.3px] text-black shadow-[0_4px_20px_rgba(69,69,61,0.04)] transition-colors duration-[250ms] hover:bg-cream hover:text-ink md:text-[12px]">` with the text "Send us a message" followed by lucide `ArrowRight` (`size={14} strokeWidth={1.5}`).
- Animation: no entrance animation; scroll reveal on the headline and the button (see section 9).

7. The Team Row — portraits (left three quarters):
- Row container: `<div className="mt-20 flex flex-col gap-10 md:mt-[60px] md:flex-row md:gap-0">` holding the portraits block and the side column (section 8).
- Portraits block: `<div className="flex flex-wrap gap-x-5 gap-y-10 md:w-[calc(66.6667%-7.23px)] md:flex-nowrap md:gap-x-[2%]">` with three cards. Each card: `<div className="reveal w-[calc(50%-10px)] md:w-auto md:flex-1">` (on mobile two per row, the third wraps under the first).
- Card content, in order:
  - `<figure className="aspect-[4/5] overflow-hidden rounded-[10px]">` with an inline background tint (card 1 `rgba(8,135,194,0.067)`, card 2 `rgba(53,127,195,0.067)`, card 3 `rgba(5,101,204,0.067)`) containing `<img className="h-full w-full object-cover" loading="lazy">`. At 1440px each figure is 296×370.
  - Name: `<div className="mt-2.5 text-[20px] leading-[1.3] md:text-[24px]">`
  - Meta: `<div className="mt-1 font-mono text-[11px] uppercase leading-[18.6px] tracking-[0.3px] md:text-[12px]">` with three lines: the role in round brackets (`<div className="caption">`), the email (`<a className="block hover:underline">`), the phone (`<a className="block hover:underline">`).
- Cards (exact copy and URLs; each image must be exactly this URL):
  1. `https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&h=750&q=80&auto=format&fit=crop&crop=faces` — alt "Portrait of Jonas Ostra" — "Jonas Ostra" — "(Managing director)" — "jonas@ostralind.studio" — "+47 401 00 101"
  2. `https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=600&h=750&q=80&auto=format&fit=crop&crop=faces` — alt "Portrait of Ida Lind" — "Ida Lind" — "(Commercial lead)" — "ida@ostralind.studio" — "+47 401 00 102"
  3. `https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&h=750&q=80&auto=format&fit=crop&crop=faces` — alt "Portrait of Selma Varga" — "Selma Varga" — "(Acting studio lead)" — "selma@ostralind.studio" — "+47 401 00 103"
- Animation: scroll reveal (section 9); no hover effect on the images; emails and phones underline on hover.

8. The Team Row — side column (right quarter):
- Container: `<div className="flex flex-col justify-between gap-10 md:flex-1 md:pl-[140px]">` (on desktop it starts at x≈1086 and is about 334px wide; its top group aligns with the top of the portraits and its bottom group with the bottom of the contact lines).
- Top group `<div className="reveal">`:
  - `<h2 className="font-mono text-[11px] uppercase leading-[13.8px] tracking-[0.3px] md:text-[12px]">(Visit us)</h2>`
  - Address link `<a href="#" className="mt-5 block text-[16px] leading-[1.4] hover:underline">` with two lines "Brinkvei 14" `<br/>` "0461 Oslo" followed by the glyph "↗".
  - Links `<ul className="mt-[18px] font-mono text-[11px] uppercase leading-[13.8px] tracking-[0.3px] md:text-[12px]">` with three `<li className="mr-5 inline-block md:mr-0 md:block">` items: "Instagram ↗", "LinkedIn ↗", "Careers ↗" (each an `<a href="#" className="hover:underline">`; the ↗ is a text glyph after a space). Desktop: stacked lines; mobile: one row.
- Bottom group `<div className="reveal">`:
  - `<h2 className="font-mono text-[11px] uppercase leading-[13.8px] tracking-[0.3px] md:text-[12px]">Explore what we work on</h2>`
  - `<div className="mt-5 flex flex-wrap gap-[5px]">` with eight pills, each `<a href="#" className="inline-flex h-[30px] items-center gap-2 rounded-[40px] bg-navy px-[13px] font-mono text-[11px] uppercase tracking-[0.3px] text-cream transition-colors duration-150 hover:bg-black md:text-[12px]">`: "Public sector", "E-commerce", "Technology", "Nordic design", "Venues", "Food & drink", "Startups", and "See all" followed by lucide `ArrowRight` (`size={14} strokeWidth={1.5}`). Desktop: they wrap into three rows inside the 334px column.
- Animation: scroll reveal (section 9); pill hover darkens the background to `#000000` over 0.15s.

9. Animation:
- Entrance: none (the block sits low on the page).
- Scroll reveal: every element with `reveal` (headline, button, three cards, two side groups = 7 items) starts at `opacity: 0, x: 15` and moves to `opacity: 1, x: 0` when in view. In motion: `initial={{ opacity: 0, x: 15 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.25, ease: [0.39, 0.575, 0.565, 1], delay: i * 0.05 }}` where `i` is the item order (0–6).
- Hover: button background `#f5e3a3` → `#fffefb` and text → `#1f2117` (0.25s); pills `#18306d` → `#000000` (0.15s); text links underline.
- No pointer effects, no parallax, no smooth-scroll library.

10. Language (EN / 中文):
- Default language `en`. The choice is stored in `localStorage.lang` (wrap reads and writes in try/catch) and mirrored to `<html lang>` (`en` / `zh-CN`).
- Keep `const ZH: Record<string, string>` and a `LangContext` holding `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`. Every visible string and every alt / aria-label passes through `t()`. The brand Ostra & Lind, the people's names, the street address, emails, phone numbers and platforms (Instagram, LinkedIn) stay in English.
- Chinese uses Noto Serif SC 400 for the headline, names and address (serif display face → Chinese serif) and Noto Sans SC 400 for the mono lines; under `html[lang="zh-CN"]` all `tracking-*` letter-spacing becomes 0 and the headline line height becomes 1.4.
- The Chinese dictionary must be exactly this:
```json
{
  "Ostra & Lind · Team Contact CTA": "Ostra & Lind · 团队联系 CTA",
  "Language": "语言",
  "Want to build a project with us?": "想和我们一起做个项目？",
  "Get in touch with Jonas, Ida or Selma.": "找 Jonas、Ida 或 Selma 聊聊。",
  "Send us a message": "给我们留言",
  "Portrait of Jonas Ostra": "Jonas Ostra 的肖像",
  "Portrait of Ida Lind": "Ida Lind 的肖像",
  "Portrait of Selma Varga": "Selma Varga 的肖像",
  "(Managing director)": "（总经理）",
  "(Commercial lead)": "（商务负责人）",
  "(Acting studio lead)": "（代理工作室负责人）",
  "(Visit us)": "（欢迎来访）",
  "Careers": "加入我们",
  "Explore what we work on": "看看我们做什么",
  "Public sector": "公共部门",
  "E-commerce": "电商",
  "Technology": "科技",
  "Nordic design": "北欧设计",
  "Venues": "场馆空间",
  "Food & drink": "餐饮",
  "Startups": "初创公司",
  "See all": "查看全部"
}
```

11. Responsive Notes:
- Below `md` (390px): headline 24px with -0.02em tracking, wrapping to three or four lines; mono text 11px; the portraits sit two per row (165×206 each at 390px) with 20px column gap and 40px row gap, the third card wraps to the next row; the side column moves under the portraits, the three social links sit on one row, the pills wrap freely; the language switch stays in the top-right corner.
- From `md`: the team row is one line — portraits block `calc(66.6667% - 7.23px)` wide with a 2% gap between the three cards, then the side column with 140px left padding.
- Respect `prefers-reduced-motion`: reveals are shown immediately.

12. Design Constraints (do not deviate):
- Use exactly these colors and no others: #0e1527 (page and block background), #fffefb (all text, switch), #f5e3a3 (the one button), #18306d (topic pills), #000000 (button text, pill hover), #1f2117 (button hover text), plus the three 6.7%-alpha blue image tints listed above.
- Only two typefaces: Instrument Serif 400 (roman, plus its italic for the second headline line) for the headline, names and address; IBM Plex Mono 400 uppercase for every small label, contact line, link and pill. No bold weights anywhere.
- Only two corner radii: 40px pills (button, topic pills, switch) and 10px on the portrait frames. The only shadow is the 4px / 20px, 4%-alpha one on the yellow button.
- The background texture is the CSS bar grid from section 2 only; do not add glows, blurs, gradients on the block itself or extra decorative shapes.
- One yellow button only; do not add forms, inputs, icons other than the two `ArrowRight`s, social logos, badges or copy that are not listed above.
