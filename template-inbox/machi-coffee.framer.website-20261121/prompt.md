Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a cold brew café page with a full-bleed sky photo hero under a faded scrolling headline, four pastel drink cards, a pale-blue story band, a photo CTA, a giant wordmark footer and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet and set it as the root Tailwind `--font-sans`:
`https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+SC:wght@400;500;700&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-background: #ffffff;
  --color-ink: #0c0e0f;
  --color-muted: #5a5f66;
  --color-accent: #0a7cc4;
  --color-sky: #ddf2fd;
  --color-field: #f4f5f6;
  --color-peach: #f6e1d0;
  --color-sage: #e3ead2;
  --color-butter: #fbedcb;
  --color-blush: #f6dcdd;
}
html, body { overflow-x: clip; }
html { background: #ffffff; color: #0c0e0f; -webkit-font-smoothing: antialiased; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] h1, html[lang="zh-CN"] h2 { line-height: 1.3; }
```
Font rules: every heading, paragraph, button and link is Inter. Weights used: 400 (paragraphs, links), 500 (nav links), 600 (buttons, h3, stats, CTA headline), 700 (h1, h2, logo, ticker, footer wordmark). Chinese text falls back to Noto Sans SC at the same weights.

2. Custom CSS Effects:

The "ticker" CSS (the faded headline line that slides across the hero; the track holds the phrase twice and moves left by half its width, linear, forever):
```css
.ticker-track { display: flex; width: max-content; animation: ticker 36s linear infinite; }
@keyframes ticker { to { transform: translateX(-50%); } }
@media (prefers-reduced-motion: reduce) { .ticker-track { animation: none; } }
```

The pill buttons (every button except the newsletter "Subscribe" and the language switch). Keep the class strings in three constants:
```ts
const BTN = "group inline-flex h-[62px] w-fit items-center rounded-[99px] px-10 text-base font-semibold transition-colors duration-300 ease-[cubic-bezier(0.44,0,0.56,1)]";
const BTN_DARK = `${BTN} bg-ink text-white hover:bg-accent`;   // on white or light-blue fills; hover turns #0a7cc4
const BTN_LIGHT = `${BTN} bg-white text-ink hover:bg-field`;   // on photos or pastel fills; hover turns #f4f5f6
```
Inside every pill button the label rolls up on hover. Render the label with this `Roll` component (the label is written twice; the second copy is `aria-hidden`):
```tsx
<span className="block h-[19px] overflow-hidden leading-[19px]">
  <span className="flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.44,0,0.56,1)] group-hover:-translate-y-1/2">
    <span>{label}</span>
    <span aria-hidden="true">{label}</span>
  </span>
</span>
```

The wide breakpoint: at `min-[1470px]:` the page switches to a wide layout (larger type, split hero, two-column story, three-column footer). Every `min-[1470px]:` class below belongs to it.

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `relative min-h-screen bg-background text-ink font-sans`.
- No page-level background layer; color comes from the photos and the section fills below.
- Order: Hero (with the Nav as its first child), Products, Story, Photo CTA, Footer.

4. Content Wrapper:
Full-bleed sections (Hero, Story band, Photo CTA) span the viewport. Inside them, and for Products, content sits in `mx-auto w-full max-w-[1350px] px-5 xl:px-0`. Vertical rhythm between Products, Story and CTA is 100px (`pt-[100px]`, 120px in the wide layout).

5. The Navigation (`<header>`, the first child inside the Hero `<section>`, in normal flow above the absolutely positioned photo):
- Container: `relative z-30 flex h-[72px] md:h-[88px] items-center justify-between px-5 md:px-8 min-[1470px]:px-[60px] text-white`
- Animation: `initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.44, 0, 0.56, 1] }}`
- Layout: logo left; links absolutely centered (`absolute left-1/2 -translate-x-1/2 hidden md:flex gap-6`); right group `flex items-center gap-3`.
- Content:
  - Logo: an `<a>` with `flex items-center gap-2`, this exact SVG (`size-7`, `fill="currentColor"`): `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M9 24a6 6 0 0 1-.6-11.97A8 8 0 0 1 23.6 10.2 7 7 0 0 1 23 24H9z"/></svg>` followed by the wordmark "kumo" (`text-[30px] font-bold leading-none tracking-[-0.04em]`).
  - Links: "Menu", "Our story", "Sourcing" (`text-base font-medium text-white transition-opacity duration-200 ease-[cubic-bezier(0.44,0,0.56,1)] hover:opacity-70`).
  - Language switch (see section 12) before the CTA.
  - CTA: "Find a cafe", `BTN_LIGHT` plus `hidden md:inline-flex`.
  - Below `md`: a `Menu` icon button (`lucide Menu size={24}`, `md:hidden grid size-10 place-items-center text-white`, `aria-label="Open menu"`).

6. The Hero (`<section>`):
- Container: `relative h-[844px] md:h-screen md:max-h-[900px] md:min-h-[700px] min-[1470px]:max-h-none overflow-hidden` (full viewport height in the wide layout).
- Background photo: `<img>` with `absolute inset-0 size-full object-cover object-[50%_45%]`, alt "Two hands clinking iced drinks against a blue sky". Must be exactly this URL: `https://images.pexels.com/photos/8679624/pexels-photo-8679624.jpeg?auto=compress&cs=tinysrgb&w=1920`
- Scrim: `absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-white/55 to-transparent` (keeps the black headline readable).
- Ticker: `absolute inset-x-0 top-[15%] md:top-[21%] min-[1470px]:top-[33%] overflow-hidden pointer-events-none select-none` containing a `ticker-track` with two identical `<p>`s (`whitespace-nowrap pr-8 text-[56px] md:text-[100px] min-[1470px]:text-[180px] font-bold uppercase leading-none tracking-[-0.04em] text-ink/10`), each reading "Slow steeped overnight • Poured over clear ice •". Mark the track `aria-hidden="true"`.
- Copy block: `absolute inset-x-0 bottom-0 px-5 pb-10 md:px-8 md:pb-[60px] min-[1470px]:flex min-[1470px]:items-end min-[1470px]:justify-between min-[1470px]:px-[60px]`, parent `initial="hidden" animate="show"` with `variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } } }}`; its two children each `variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.44, 0, 0.56, 1] } } }}`.
  - Headline `<h1>` (`text-5xl md:text-[72px] min-[1470px]:text-[96px] font-bold leading-none tracking-[-0.04em] text-ink`): "Cold cups." `<br />` "Warm afternoons."
  - A `<div class="min-[1470px]:w-[520px]">` (sits bottom-right in the wide layout) holding:
    - Paragraph (`mt-6 max-w-[440px] text-lg leading-[1.5] text-ink min-[1470px]:mt-0 min-[1470px]:max-w-none min-[1470px]:text-xl`): "Single-origin beans, steeped for a full night and served over clear ice. Smooth, bright and ready when you are."
    - Button: "See the menu", `BTN_DARK` plus `mt-8 min-[1470px]:mt-6`.

7. Products (`<section>`):
- Container: `pt-[100px] min-[1470px]:pt-[120px]`, inner wrapper `mx-auto w-full max-w-[1350px] px-5 xl:px-0`.
- Heading row: `flex items-end justify-between gap-6`, scroll reveal `initial={{ opacity: 0, y: 80 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8, ease: [0.44, 0, 0.56, 1] }}`.
  - `<h2>` (`text-[40px] md:text-[52px] min-[1470px]:text-[64px] font-bold leading-[1.05] tracking-[-0.03em]`): "Four cold cups," `<br />` "made to share"
  - Button: "View all drinks", `BTN_LIGHT` plus `hidden sm:inline-flex shadow-[inset_0_0_0_1px_rgba(12,14,15,0.1)]`.
- Grid: `mt-12 grid gap-8 md:grid-cols-2`. Each card has its own scroll reveal `initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8, ease: [0.44, 0, 0.56, 1], delay: (index % 2) * 0.1 }}`.
- Card: `relative flex h-[560px] md:h-[640px] min-[1470px]:h-[760px] flex-col overflow-hidden rounded-[28px] px-8 pt-9 min-[1470px]:px-12 min-[1470px]:pt-12` with the background below; no border, no shadow, no hover effect on the card itself.
  - `<h3>` (`text-2xl md:text-[28px] min-[1470px]:text-[32px] font-semibold leading-[1.2] tracking-[-0.01em]`)
  - `<p>` (`mt-4 max-w-[360px] min-[1470px]:max-w-[400px] text-base leading-[1.55] text-ink`)
  - Button: "Find a cafe", `BTN_LIGHT` plus `mt-8`.
  - Photo frame: `mt-auto mx-auto h-[300px] md:h-[330px] min-[1470px]:h-[420px] w-[240px] md:w-[260px] min-[1470px]:w-[300px] overflow-hidden rounded-t-[20px]` with an `<img class="size-full object-cover" loading="lazy">`.
- The four cards, in order:
  1. `bg-peach`, "Iced oat latte", "Double espresso over creamy oat milk and big ice. Toasty, round and easy to love.", image `https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=800&q=80&auto=format&fit=crop`, alt "Iced latte in a tall glass"
  2. `bg-sage`, "Iced matcha cloud", "Ceremonial matcha whisked smooth and poured over cold milk. Calm, grassy focus.", image `https://images.unsplash.com/photo-1749280447307-31a68eb38673?w=800&q=80&auto=format&fit=crop`, alt "Layered iced matcha with a black straw"
  3. `bg-butter`, "Mango cold cream", "Sun-ripe mango folded into chilled cream. Sweet, thick and a little bit tropical.", image `https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=800&q=80&auto=format&fit=crop`, alt "Mango drink with a striped straw"
  4. `bg-blush`, "Hibiscus berry fizz", "Tart hibiscus and crushed berries topped with sparkling water. Bright and zippy.", image `https://images.unsplash.com/photo-1560351520-48e05f3d7d16?w=800&q=80&auto=format&fit=crop`, alt "Red berry drink with ice and a straw"
  These URLs must be exactly as written.

8. Story (`<section>`):
- Container: `mt-[100px] bg-sky py-[60px] md:py-[100px]`, inner wrapper `mx-auto w-full max-w-[1350px] px-5 xl:px-0 min-[1470px]:grid min-[1470px]:grid-cols-2 min-[1470px]:items-center min-[1470px]:gap-24` (image and text stack; side by side in the wide layout).
- Image card: `relative aspect-[1.3/1] md:aspect-[2.41/1] min-[1470px]:aspect-auto min-[1470px]:h-[760px] overflow-hidden rounded-[28px]`, scroll reveal `initial={{ opacity: 0, y: 40 }}` (same whileInView / viewport / transition as section 7). Inside:
  - `<img class="absolute inset-0 size-full object-cover" loading="lazy">`, alt "A tall iced drink on a ledge above the sea". Must be exactly this URL: `https://images.pexels.com/photos/12652901/pexels-photo-12652901.jpeg?auto=compress&cs=tinysrgb&w=1800`
  - Wordmark: `absolute inset-0 grid place-items-center text-[28vw] md:text-[240px] min-[1470px]:text-[211px] font-bold leading-none tracking-[-0.05em] text-ink/10 pointer-events-none select-none` reading "kumo" (`aria-hidden="true"`).
- Text block: a full-width `<div class="mt-12 min-[1470px]:mt-0">` holding the copy column, the divider, the stats and the button below.
- Copy column: `max-w-[520px] min-[1470px]:max-w-none` (paragraphs keep `max-w-[520px]`), scroll reveal `initial={{ opacity: 0, y: 80 }}`.
  - Eyebrow (`text-xs min-[1470px]:text-[13px] font-semibold uppercase tracking-[0.12em] text-accent`): "Our story"
  - `<h2>` (`mt-3 text-[40px] md:text-[52px] min-[1470px]:text-[64px] font-bold leading-[1.05] tracking-[-0.03em]`): "Steeped slowly," `<br />` "poured for sunshine"
  - Paragraph 1 (`mt-6 max-w-[520px] text-lg min-[1470px]:text-xl leading-[1.5] text-muted`): "kumo began on a hot balcony with one jar and a long wait. We still steep every batch cold and slow, so each glass comes out smooth, low in bitterness and gently sweet."
  - Paragraph 2 (`mt-4 max-w-[520px] text-lg min-[1470px]:text-xl leading-[1.5] text-muted`): "We work with three small farms and roast in short runs, keeping the list of ingredients short too."
- Divider: `mt-12 h-px bg-accent/35`.
- Stats: `mt-8 grid grid-cols-3 gap-4 md:gap-8`, scroll reveal `initial={{ opacity: 0, y: 60 }}`. Each stat: number (`text-[32px] md:text-[40px] font-semibold leading-none tracking-[-0.02em]`) and label (`mt-2 text-sm text-muted`):
  - "16h" / "Cold steep, every batch"
  - "3" / "Partner farms we visit"
  - "0g" / "Added sugar in black brew"
- Button: "Meet our farms", `BTN_DARK` plus `mt-10`.

9. Photo CTA (`<section>`):
- Container: `relative h-[560px] md:h-[640px] min-[1470px]:h-[820px] overflow-hidden`
- Photo: `<img class="absolute inset-0 size-full object-cover" loading="lazy">`, alt "Iced drink with a striped straw on a sunny garden table". Must be exactly this URL: `https://images.unsplash.com/photo-1633379207988-01066ba8a55d?w=1920&q=80&auto=format&fit=crop`
- Scrim: `absolute inset-0` with `background: linear-gradient(160deg, rgba(12,14,15,0.5) 0%, rgba(12,14,15,0.18) 35%, rgba(12,14,15,0) 60%)`.
- Copy: `relative px-5 pt-12 md:px-10 md:pt-14 min-[1470px]:mx-auto min-[1470px]:max-w-[1350px] min-[1470px]:px-0 min-[1470px]:pt-[72px]`, scroll reveal `initial={{ opacity: 0, y: 80 }}` (same whileInView / viewport / transition as section 7).
  - `<h2>` (`max-w-[560px] min-[1470px]:max-w-[640px] text-[32px] md:text-[40px] min-[1470px]:text-[48px] font-semibold leading-[1.1] tracking-[-0.025em] text-white`): "Clear ice. Honest beans." `<br />` "A better cold brew."
  - Button: "Learn more", `BTN_LIGHT` plus `mt-8`.

10. The Footer (`<footer>`):
- Container: `bg-white px-5 pt-16 pb-7 md:px-10 min-[1470px]:px-[60px] min-[1470px]:pt-20`.
- Top part: one `<div class="min-[1470px]:grid min-[1470px]:grid-cols-2">` with scroll reveal `initial={{ opacity: 0, y: 60 }}` (same whileInView / viewport / transition as section 7), holding a left `<div>` (blurb + newsletter) and the link columns:
  - Blurb `<h3>` (`max-w-[400px] min-[1470px]:max-w-[380px] text-2xl md:text-[28px] min-[1470px]:text-[32px] font-semibold leading-[1.2] tracking-[-0.01em]`): "Cold brew made slowly, inspired by long summer afternoons"
  - Newsletter: label (`mt-12 min-[1470px]:mt-9 text-sm`): "Newsletter"; below it a `<form>` (`mt-3 flex h-[52px] w-full max-w-[400px] items-center rounded-[99px] bg-field p-1 pl-5`) with an email `<input>` (`min-w-0 flex-1 bg-transparent text-base text-ink placeholder:text-muted outline-none`, placeholder "you@example.com", `aria-label="Email address"`) and a submit button (`h-full rounded-[99px] bg-white px-6 text-base font-semibold text-ink`): "Subscribe". Prevent default on submit.
  - Link columns: `mt-14 min-[1470px]:mt-0 grid gap-12 md:grid-cols-2`. Column heading `text-2xl md:text-[28px] min-[1470px]:text-[32px] font-semibold tracking-[-0.01em]`; list `mt-6 flex flex-col gap-4 text-base`, links `transition-opacity duration-200 hover:opacity-70`.
    - "Drinks": Iced oat latte, Iced matcha cloud, Cold brew, Find a cafe
    - "Company": Our story, Sourcing, Contact; then label (`mt-8 text-sm`): "Follow" and three round icon links (`mt-3 flex gap-2`; each `grid size-10 place-items-center rounded-full bg-field text-ink`) with aria-labels "Instagram", "Facebook", "YouTube". Each holds an inline `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">` (current lucide-react no longer ships brand icons) with exactly these children:
      - Instagram: `<rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>`
      - Facebook: `<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>`
      - YouTube: `<path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/>`
- Wordmark: a full-width SVG that always spans the footer width, exactly: `<svg viewBox="0 0 1000 290" aria-hidden="true" class="mt-16 md:mt-20 block h-auto w-full select-none"><text x="500" y="276" text-anchor="middle" textLength="980" lengthAdjust="spacingAndGlyphs" font-family="Inter, sans-serif" font-weight="700" font-size="360" fill="#0c0e0f">kumo</text></svg>`.
- Bottom bar: `mt-10 flex items-center justify-between text-sm`: "© 2026 kumo coffee" and "Brewed in small batches".

11. Responsive Notes:
- Below `md`: nav links and the "Find a cafe" CTA hide; the language switch and the Menu button stay visible. Nav height 72px.
- h1 drops to `text-5xl` (48px), section h2s to 40px, card titles to 24px, cards to 560px tall; the products grid becomes one column; stats stay three columns with `gap-4`.
- From 1470px wide: hero fills the viewport with the paragraph and button bottom-right, h1 96px, ticker 180px, section h2s 64px, card titles 32px and cards 760px tall, story becomes image left / text right, CTA copy aligns to the 1350px container with a 48px headline, footer becomes blurb left / two link columns right.
- Respect `prefers-reduced-motion`: disable the enter and scroll animations and the ticker.

12. Language (EN / 中文):
- The switch is `<div role="group" aria-label="Language" class="flex items-center rounded-[99px] bg-white/20 p-1 backdrop-blur-[2px]">` with two buttons `<button type="button" data-lang="en">EN</button>` and `<button type="button" data-lang="zh">中文</button>` (`h-8 rounded-[99px] px-3 text-sm font-semibold text-white`); the active one has `aria-pressed="true"` and becomes `bg-white text-ink`. It sits in the nav right group before the CTA and stays visible below `md`.
- Default language is `en`. The choice is stored in `localStorage.lang` (wrap reads and writes in try/catch). Switching sets `<html lang>` to `en` or `zh-CN`.
- In React keep `{ lang, setLang }` in a `LangContext`; `useT()` returns `t = (s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string, `alt`, `placeholder` and `aria-label` goes through `t()`. Module-level copy arrays become functions of `t`.
- The brand "kumo", the platform names (Instagram, Facebook, YouTube) and the email placeholder stay in English. The `ZH` dictionary must be exactly this:
```json
{
  "Menu": "饮品",
  "Our story": "品牌故事",
  "Sourcing": "原料产地",
  "Find a cafe": "查找门店",
  "Open menu": "打开菜单",
  "Language": "语言",
  "Two hands clinking iced drinks against a blue sky": "蓝天下两只手碰杯的冰饮",
  "Slow steeped overnight • Poured over clear ice •": "整夜慢萃 • 倒在透亮冰块上 •",
  "Cold cups.": "冰凉一杯，",
  "Warm afternoons.": "暖暖午后。",
  "Single-origin beans, steeped for a full night and served over clear ice. Smooth, bright and ready when you are.": "单一产地咖啡豆，整夜冷萃，倒在透亮的冰块上。顺滑、明亮，随时等你来一杯。",
  "See the menu": "查看饮品",
  "Four cold cups,": "四杯冰饮，",
  "made to share": "适合分享",
  "View all drinks": "查看全部饮品",
  "Iced oat latte": "冰燕麦拿铁",
  "Double espresso over creamy oat milk and big ice. Toasty, round and easy to love.": "双份浓缩倒进绵密燕麦奶和大冰块。带一点烘烤香，圆润好入口。",
  "Iced latte in a tall glass": "高玻璃杯里的冰拿铁",
  "Iced matcha cloud": "冰抹茶云朵",
  "Ceremonial matcha whisked smooth and poured over cold milk. Calm, grassy focus.": "礼仪级抹茶细细打匀，倒在冰牛奶上。清新草本，安静提神。",
  "Layered iced matcha with a black straw": "插着黑吸管的分层冰抹茶",
  "Mango cold cream": "芒果冰奶霜",
  "Sun-ripe mango folded into chilled cream. Sweet, thick and a little bit tropical.": "熟透的芒果拌进冰凉奶霜。香甜浓稠，带一点热带风味。",
  "Mango drink with a striped straw": "插着条纹吸管的芒果饮",
  "Hibiscus berry fizz": "洛神莓果气泡",
  "Tart hibiscus and crushed berries topped with sparkling water. Bright and zippy.": "微酸洛神花配碾碎莓果，再加一层气泡水。明亮又爽口。",
  "Red berry drink with ice and a straw": "加冰插吸管的红色莓果饮",
  "A tall iced drink on a ledge above the sea": "海边矮墙上的一杯冰饮",
  "Steeped slowly,": "慢慢浸泡，",
  "poured for sunshine": "为晴天而倒",
  "kumo began on a hot balcony with one jar and a long wait. We still steep every batch cold and slow, so each glass comes out smooth, low in bitterness and gently sweet.": "kumo 起步于一个炎热的阳台：一个玻璃罐，一夜的等待。现在每一批依然低温慢萃，所以每一杯都顺滑、少苦涩，带着自然的回甘。",
  "We work with three small farms and roast in short runs, keeping the list of ingredients short too.": "我们只和三家小农场合作，小批量烘焙，配料表也一样短。",
  "Cold steep, every batch": "每批冷萃时长",
  "Partner farms we visit": "定期拜访的合作农场",
  "Added sugar in black brew": "黑咖啡里的添加糖",
  "Meet our farms": "认识我们的农场",
  "Iced drink with a striped straw on a sunny garden table": "阳光花园桌上插着条纹吸管的冰饮",
  "Clear ice. Honest beans.": "透亮冰块，诚实好豆，",
  "A better cold brew.": "一杯更好的冷萃。",
  "Learn more": "了解更多",
  "Cold brew made slowly, inspired by long summer afternoons": "慢慢做的冷萃，灵感来自漫长的夏日午后",
  "Newsletter": "订阅通讯",
  "Email address": "邮箱地址",
  "Subscribe": "订阅",
  "Drinks": "饮品",
  "Cold brew": "冷萃咖啡",
  "Company": "关于我们",
  "Contact": "联系我们",
  "Follow": "关注我们",
  "Brewed in small batches": "小批量酿造",
  "© 2026 kumo coffee": "© 2026 kumo 咖啡"
}
```
(The eyebrow "Our story" is rendered uppercase by CSS; its key is "Our story".)

13. Design Constraints (do not deviate):
- Use exactly these colors and no others: #ffffff, #0c0e0f, #5a5f66, #0a7cc4, #ddf2fd, #f4f5f6, #f6e1d0, #e3ead2, #fbedcb, #f6dcdd, plus the opacities written above. #0a7cc4 appears only on the story eyebrow, the story divider and the dark buttons' hover fill.
- Do not add box-shadows or borders to cards or images; the only ring on the page is the inset 1px `rgba(12,14,15,0.1)` shadow on "View all drinks".
- Every button is a pill (`rounded-[99px]`); white buttons sit on photos or colored fills, black buttons sit on white or light-blue fills.
- Cards and image frames use `rounded-[28px]` (the product photo frames `rounded-t-[20px]`); the hero and CTA photos are full-bleed with no radius.
- Cards never lift, scale or change color. Pill buttons only change background (dark → #0a7cc4, white → #f4f5f6) and roll their label; nav and footer links fade to 70% opacity.
- The ticker is the only looping animation. Do not add parallax, cursor effects or smooth-scroll libraries.
- Do not add sections, badges, icons or copy that are not listed above.
