Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a stacked three-tier price list on oat paper: serif tier names left, monospace price rows right, with an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Montagu+Slab:wght@400&family=IBM+Plex+Mono:wght@400&family=Noto+Serif+SC:wght@400&family=Noto+Sans+SC:wght@400&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-serif: "Montagu Slab", "Noto Serif SC", ui-serif, Georgia, serif;
  --font-mono: "IBM Plex Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-background: #f5f3ec;
  --color-surface: #ebeae3;
  --color-foreground: #000000;
  --color-muted: #8d8c88;
  --color-highlight: #f4bb40;
}
html { background: var(--color-background); color: var(--color-foreground); -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .tier-name { line-height: 1.3; }
```

2. The "price-split" CSS:
Add this exact custom CSS for the hairline that separates the two price cells of a row (desktop only):
```css
.price-split { position: relative; }
@media (min-width: 768px) {
  .price-split::after { content: ""; position: absolute; top: 0; right: -9px; width: 0.5px; height: 100%; background: #000000; }
}
```

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `min-h-screen bg-background text-foreground font-mono py-[10vh] md:px-[100px]`.
- No background image, video, gradient or texture; the page is the flat `#f5f3ec` colour.
- The page holds exactly one `<section>`: the price list below. The brand is the fictional design studio "Quietmark Studio" (used only in the section `aria-label`).

4. The Price List (`<section aria-label="Quietmark Studio price list">`):
- Container: `relative mx-auto flex max-w-[1240px] flex-col gap-2`
- Animation: entrance none; scroll reveal none; hover only on the row bar, the "Book now" button and the "Get a quote" link as written below. Every hover uses `transition-all duration-300`.
- Language switch (top-right corner of the section, outside the panels): `<div role="group" aria-label="Language" class="absolute -top-8 right-2 md:right-0 flex items-center gap-2 text-[18px] leading-5 uppercase">` with `<button data-lang="en">EN</button>`, a `<span class="text-muted">/</span>`, and `<button data-lang="zh">中文</button>`. Each button: `uppercase transition-colors duration-200 text-muted hover:text-foreground`; the active language button adds `text-foreground` and `aria-pressed="true"`.
- Layout: three tier rows stacked with `gap-2` (8px of page colour between tiers). Each tier row is `grid grid-cols-1 gap-2 md:grid-cols-2`.
- Each tier row contains two panels:
  - Left panel: `bg-surface p-2 h-[208px] md:h-auto` holding the tier name `<h3 class="tier-name font-serif text-[32px] leading-[40px] font-normal tracking-[-1px]">`. Nothing else is in this panel; it stretches to the height of the right panel.
  - Right panel: `bg-surface px-2 py-1` holding the price rows. Each price row is `flex flex-col pb-4 last:pb-0` and contains:
    - Row bar: `group flex items-center justify-between border-b border-foreground pt-1 pb-px text-[18px] leading-5 uppercase transition-all duration-300 hover:bg-highlight hover:pl-2`, plus `border-t` on every row except the first row of the panel. Left: the service name as `<a href="#">` (`text-foreground`). Right: `<button type="button">Book now</button>` with `uppercase text-muted transition-colors duration-300 group-hover:text-foreground hover:text-foreground`.
    - Price cells: `grid grid-cols-1 gap-4 pt-px pb-1 text-[18px] leading-5 uppercase md:grid-cols-2`, two cells:
      - Cell 1 (`price-split py-1`): line 1 is `grid grid-cols-[1fr_auto]` with "Flat fee" (`text-muted`) and the link `<a href="#">Get a quote</a>` (`text-muted transition-colors duration-300 hover:text-foreground`); line 2 is the flat price as a `<p class="text-foreground">`.
      - Cell 2 (`py-1`): line 1 is `<p class="text-muted">Retainer (first year)</p>`; line 2 is a `<p class="text-foreground">` with the monthly price followed by `<span>/month</span>`.
- Content (exact copy; service names are written in title case and shown uppercase by the `uppercase` class):
  - Tier "Flagship": Brand System — $48,000 — $2,400/month; Web Flagship — $36,000 — $1,800/month; Launch Film — $30,000 — $1,500/month
  - Tier "Standard": Packaging Line — $22,000 — $1,100/month; Editorial Site — $18,000 — $900/month; Social Kit — $12,000 — $650/month
  - Tier "Starter": Logo Refresh — $8,000 — $420/month; Landing Page — $6,500 — $380/month; Pitch Deck — $4,800 — $300/month; Type Audit — $3,200 — $240/month
- Icons: none.

5. Language (EN / 中文):
- Default language is `en`. The choice is stored in `localStorage.lang` (wrap reads and writes in try/catch) and mirrored on `<html lang>` (`en` / `zh-CN`).
- Keep `{ lang, setLang }` in a `LangContext`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`. Every visible string goes through `t()`; prices and the brand name stay as written.
- The Chinese dictionary must be exactly this:
```json
{
  "Quietmark Studio price list": "Quietmark Studio 价目表",
  "Language": "语言",
  "Flagship": "旗舰档",
  "Standard": "标准档",
  "Starter": "入门档",
  "Brand System": "品牌系统",
  "Web Flagship": "官网旗舰版",
  "Launch Film": "发布短片",
  "Packaging Line": "包装系列",
  "Editorial Site": "编辑型网站",
  "Social Kit": "社媒套件",
  "Logo Refresh": "标志焕新",
  "Landing Page": "落地页",
  "Pitch Deck": "路演幻灯片",
  "Type Audit": "字体体检",
  "Book now": "立即预约",
  "Flat fee": "一次买断",
  "Get a quote": "咨询报价",
  "Retainer (first year)": "年度陪跑（首年）",
  "/month": "/月"
}
```

6. Responsive Notes:
- Below `md` (768px): the page loses its side padding and the panels run edge to edge; each tier stacks the name panel (fixed `h-[208px]`) above the price panel; the two price cells of a row stack vertically with `gap-4` and the 0.5px divider is hidden. Type sizes stay 32px / 18px.
- The language switch stays visible at all widths.
- `prefers-reduced-motion: reduce`: drop the hover transitions.

7. Design Constraints (do not deviate):
- Use exactly these colours: `#f5f3ec` page, `#ebeae3` panels, `#000000` text and rules, `#8d8c88` labels, `#f4bb40` only for the hovered row bar. No other colours.
- No border-radius anywhere, no box-shadows, no gradients, no icons, no images.
- Separation comes only from the 8px page-colour gaps between panels, the 1px black rules above and below each row bar and the 0.5px vertical divider between the two price cells.
- Only two typefaces: the slab serif for the three tier names, the monospace for everything else; all monospace text is 18px / 20px, weight 400, uppercase, letter-spacing 0.
- No entrance or scroll animations; the only motion is the 0.3s row-bar hover (yellow fill, 8px left indent, "Book now" turns black).
- Do not add headings, descriptions, badges, feature lists or buttons beyond those listed above.
