# Prompt: Braidline "Data, braided into one stream" data-sync SaaS site

Build a full-page **marketing site for a fictional real-time data-sync platform, Braidline**. The first screen is split down the middle by a 1px rule: on the left a two-tone headline set very tight, on the right a full-height gray panel holding a 3D sculpture of two thick ropes made of black beads that cross in a large X, with beads flowing along their twisted strands. Hovering that panel inverts it (dark panel, pale beads). Everything below sits in a ruled grid of 1px lines with square corners and a single electric blue. Use React with Tailwind CSS v4, motion/react for animation, lucide-react for icons and three (0.169) for the 3D panel, including `three/examples/jsm/environments/RoomEnvironment.js`. No external images: the only visual is drawn in code. Fonts: Geist (400, 500, 600) and Geist Mono (400, 500) from Google Fonts, Noto Sans SC (400, 600) for Chinese. With an EN / 中文 switch (English by default).

## Scene and scale
- Background `#fdfdfd`. Text `#0b0b0b`. All dividers are 1px `#e8e8e8`.
- Reference viewport 1440×900. Layout is full bleed (no centered container); side padding 40px on desktop, 20px below 768px.
- The page splits at 51% / 49% (x = 734px at 1440). Hero, feature band and nav all honor that split.
- Headline size uses `clamp(44px, 5.83vw, 96px)` (84px at 1440).

## Global styles
Load this exact Google Fonts stylesheet: `https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&family=Noto+Sans+SC:wght@400;600&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Geist", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Geist Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-background: #fdfdfd;
  --color-foreground: #0b0b0b;
  --color-ink-soft: #4a4a4a;
  --color-muted: #6b6b6b;
  --color-line: #e8e8e8;
  --color-wash: #f3f3f3;
  --color-accent: #2b33ff;
  --color-accent-deep: #1f26d6;
}
html, body { overflow-x: clip; }
html { background: var(--color-background); color: var(--color-foreground); -webkit-font-smoothing: antialiased; }
.display { font-size: clamp(44px, 5.83vw, 96px); line-height: 1.04; letter-spacing: -0.045em; font-weight: 600; }
.mono-label { font-family: var(--font-mono); font-size: 11px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; }
html[lang="zh-CN"] .display { line-height: 1.3; letter-spacing: 0; }
html[lang="zh-CN"] [class*="tracking-"], html[lang="zh-CN"] .mono-label { letter-spacing: 0; }
@keyframes rise { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
@keyframes pulse-dot { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
.live-dot { animation: pulse-dot 1.6s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .live-dot { animation: none; } }
```

## Navigation
- **Layout:** 58px tall, `sticky top-0 z-40`, full width, `flex items-stretch justify-between border-b border-line bg-background`. Left: logo block `flex items-center gap-2.5 pl-10`. Right, from `lg` (1024px): a grid exactly 49% wide, `grid grid-cols-[0.8fr_1fr_1fr_1fr_1.25fr]`, each cell `border-l border-line`, so the first right-hand line sits on the page split.
- **Style:** solid `#fdfdfd`, no blur, no shadow.
- **Content:**
  - Logo: a 22px black circle holding a white braid mark, this exact SVG: `<svg viewBox="0 0 22 22" width="22" height="22"><circle cx="11" cy="11" r="11" fill="#0b0b0b"/><path d="M5.5 8.5c2.2 0 3.3 5 5.5 5s3.3-5 5.5-5M5.5 13.5c2.2 0 3.3-5 5.5-5s3.3 5 5.5 5" fill="none" stroke="#fdfdfd" stroke-width="1.6" stroke-linecap="round"/></svg>`, then "Braidline" (17px, 600, tracking -0.02em).
  - Cell 1: the language switch, `role="group"` with two buttons "EN" and "中文" (`mono-label`, 12px tall hit area padded `px-2 py-1`; active `text-foreground`, inactive `text-muted hover:text-foreground`, 200ms color), separated by a 1px × 12px `bg-line` bar, centered in the cell.
  - Cells 2–4: links "Product", "Sources", "Pricing" (15px, 500, `#0b0b0b`), centered; hover → cell background `#f3f3f3`, 200ms.
  - Cell 5: "Talk to sales" (15px, 500, white) centered on `#2b33ff`; hover → `#1f26d6`, 200ms.
  - Below 1024px: the right grid becomes `flex`: language cell (auto width, `px-3`) and a 58×58 accent cell with `lucide Menu 20` in white (`aria-label="Open menu"`); links and "Talk to sales" cells hide. The menu button toggles a panel directly under the nav: full width, `bg-background border-b border-line`, four stacked rows 56px tall each with `border-t border-line px-5` and 17px 500 text ("Product", "Sources", "Pricing", "Talk to sales", the last in `#2b33ff`). The Menu icon swaps to `lucide X 20` while open.
- **Motion:** none.

## Ruled spacer band
- Between nav and hero, between hero and features, and between every later section: an empty band `h-12 border-b border-line` with a 1px vertical line on the 51% split (`relative` + an absolute `left-[51%] top-0 bottom-0 w-px bg-line`, hidden below 768px).

## Hero
- **Layout:** `grid gap-px bg-line border-b border-line md:grid-cols-[51%_1fr]` (the 1px gap is the split rule). Left column `flex flex-col justify-center bg-background px-10 py-16 md:min-h-[728px]`. Right column `relative min-h-[440px] md:min-h-[728px]`.
- **Style:** left on `#fdfdfd`; right panel background `#c6c6c6` (the canvas paints it).
- **Content (left, in order):**
  - Status chip: inline-flex, `gap-2.5 px-3 py-2 rounded-[2px] bg-white`, `box-shadow: 0 1px 2px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.04)`; a 6px `#2b33ff` square dot with class `live-dot`, then "Live · 1.7B events synced today" (`mono-label`, color `#2b33ff`).
  - Headline (`h1.display`, `mt-8`): line 1 "Data, braided" in `#4a4a4a`, line 2 "into one stream" in `#0b0b0b`; each line a block span.
  - Paragraph (`mt-7 max-w-[440px]`, 16px / 1.6, 400, `#6b6b6b`): "Braidline streams every table, event and file into the warehouse you already use. Change capture in seconds, no scripts to babysit."
  - Buttons (`mt-9 flex flex-wrap gap-3`), both 50px tall, square corners, 15px 500:
    - "Start syncing": `px-7 bg-foreground text-white border border-foreground`; hover → `bg-accent border-accent`, 200ms.
    - "Watch a demo": `px-7 border border-foreground text-foreground bg-transparent`; hover → `bg-foreground text-white`, 200ms.
- **Content (right):** a `<canvas>` filling the column (`absolute inset-0 w-full h-full`), `aria-label="Twisted strands of beads flowing like data"`, `role="img"`. Spec in **Hero 3D scene**.
- **Motion:** the chip, headline, paragraph and buttons rise in on load: `initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut", delay: 0.12 + i * 0.08 }}` for i = 0..3.

## Hero 3D scene
- Renderer: `WebGLRenderer({ canvas, antialias: true })`, pixel ratio `Math.min(devicePixelRatio, 1.5)`, `toneMapping = ACESFilmicToneMapping`, exposure 1.0, `outputColorSpace = SRGBColorSpace`. Size from the canvas box via `ResizeObserver`.
- Camera: `PerspectiveCamera(32, w / h, 0.1, 100)` at (0, 0, 22) looking at the origin.
- Light: `scene.environment = new PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture`, plus one `DirectionalLight(#ffffff, 1.6)` at (-6, 8, 10).
- Bead: `SphereGeometry(0.22, 12, 8)` with `MeshStandardMaterial({ color: #2a2a2a, roughness: 0.32, metalness: 0.05 })`, drawn as one `InstancedMesh` of 3040 instances.
- Two ropes cross in an X. Rope A axis direction normalize(0.8, 1, 0) through (0, 0, 0.9); rope B axis direction normalize(-0.8, 1, 0) through (0, 0, -0.9). Each rope: 20 strands evenly spaced around the axis at radius 1.5, 76 beads per strand, axial spacing 0.4 (rope length 30.4, centered). Bead k of strand j sits at axial position `s = ((k * 0.4 + t * 0.9) mod 30.4) - 15.2` and angle `θ = j * 2π / 20 + s * 0.4 + ropePhase` (rope B adds phase 1.1), offset from the axis by `1.5 * (cos θ · u + sin θ · v)` where u, v are unit vectors perpendicular to the axis (u = axis × (0,0,1) normalized, v = axis × u). The `t * 0.9` term makes every bead travel up its helix at 0.9 units per second; the wrap happens off-frame.
- The whole group: `rotation.y = sin(t * 0.25) * 0.22 + pointerX * 0.12`, `rotation.x = -pointerY * 0.12`, where pointerX/Y are the pointer's position over the panel in −1..1, eased toward the target with `k = 1 − exp(−dt · 4)` per frame, dt in seconds capped at 0.05 (back to 0 on leave).
- Hover inversion: a value `m` eases toward 1 while the pointer is over the panel and toward 0 after it leaves, `m += (target − m) * (1 − exp(−dt · 6))` per frame (about 600ms, frame-rate independent). Clear color = mix(`#c6c6c6`, `#232323`, m); bead color = mix(`#2a2a2a`, `#dcdcdc`, m).
- Render only while the panel is on screen (`IntersectionObserver`); under reduced motion, render only when the size or `m` changes. Dispose geometry, material, environment and renderer on unmount.

## Feature band
- **Layout:** `grid gap-px bg-line border-b border-line md:grid-cols-[51%_1fr]`. Left `flex flex-col justify-between gap-10 bg-background px-10 py-10 md:min-h-[200px]`. Right `grid grid-cols-2 gap-px bg-line xl:grid-cols-4`, each cell `bg-background px-6 py-8`. Rules between cells are the 1px gaps showing the `bg-line` parent; every grid below uses this same technique.
- **Content:**
  - Left: h2 "Plumbing you never have to think about." (22px / 1.25, 600, tracking -0.02em, max 460px); note "Connect a source once. Braidline handles schema changes, retries and replays by itself." (13.5px / 1.55, `#6b6b6b`, max 390px).
  - Four cells, each: lucide icon 18px stroke 1.75 in `#0b0b0b`, then title (`mt-6`, 17px / 1.3, 600, tracking -0.01em), then text (`mt-2`, 13.5px / 1.55, `#6b6b6b`):
    1. `Zap` "Streaming capture": "Row-level changes land in seconds from relational and document databases."
    2. `LayoutGrid` "280+ sources": "Databases, SaaS apps, event buses and files, all prebuilt."
    3. `History` "Replay any hour": "Rewind a destination to any point in the last 30 days."
    4. `LockKeyhole` "Audited security": "Encrypted in transit and at rest, with regional data pinning."
- **Motion:** cells reveal once in view: `initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6, ease: "easeOut", delay: i * 0.08 }}`.

## How it works
- **Layout:** header row `px-10 pt-20 pb-12 border-b border-line flex flex-col gap-4 md:flex-row md:items-end md:justify-between`; then `grid gap-px bg-line border-b border-line md:grid-cols-3`, cells `bg-background px-10 py-10 min-h-[260px] flex flex-col`.
- **Content:**
  - Header: label "How it works" (`mono-label`, `#6b6b6b`) above h2 "From source to sheet in three moves." (36px / 1.1, 600, tracking -0.03em, max 560px).
  - Cells, each: number (`mono-label`, `#2b33ff`), title (`mt-auto pt-16`, 22px / 1.25, 600, tracking -0.02em), text (`mt-3`, 15px / 1.6, `#6b6b6b`, max 340px), meta (`mt-6 mono-label`, `#0b0b0b`):
    1. "01" · "Connect" · "Pick a source, paste credentials, choose tables. No agents to install." · "≈ 2 min"
    2. "02" · "Map" · "Braidline infers types and keys, then keeps them in step as the source changes." · "≈ 1 min"
    3. "03" · "Stream" · "Changes flow continuously. Alerts fire only when a human is actually needed." · "Always on"
  - Hover on a cell: background → `#f3f3f3`, 200ms.
- **Motion:** header and cells reveal once in view (same parameters as Feature band).

## Numbers band
- **Layout:** `grid grid-cols-2 gap-px bg-line border-b border-line xl:grid-cols-4`; cells `bg-background px-10 py-12`.
- **Content:** number (64px / 1, 600, tracking -0.045em; 44px below 768px) and caption (`mt-4`, 13.5px, `#6b6b6b`):
  "1.7B" · "events moved per day"; "99.99%" · "pipeline uptime, last 12 months"; "<3s" · "median change-to-warehouse lag"; "280+" · "prebuilt source connectors".
- **Motion:** reveal once in view.

## Sources grid
- **Layout:** `grid gap-px bg-line border-b border-line md:grid-cols-[51%_1fr]`. Left `bg-background px-10 py-16 flex flex-col gap-6`. Right `grid grid-cols-2 gap-px bg-line sm:grid-cols-3`, cells `bg-background min-h-[88px] flex items-center px-6` (rows stretch to the left column, so cells must fill them).
- **Content:**
  - Left: label "Sources" (`mono-label`, `#6b6b6b`), h2 "Plugs into the stack you already run." (36px / 1.1, 600, tracking -0.03em, max 460px), text "Every connector is maintained by us and versioned with your pipeline." (15px / 1.6, `#6b6b6b`, max 400px), link "Browse all sources" + `lucide ArrowUpRight 16` (15px, 500, `#0b0b0b`, underline offset 4px; hover → `#2b33ff`, 200ms).
  - Twelve cells, each a 6px `#0b0b0b` square then the name in `mono-label` `#0b0b0b`, gap 12px: "Relational DB", "Document store", "Event bus", "Object storage", "Billing API", "CRM", "Ad platform", "Product analytics", "Warehouse", "Lakehouse", "Spreadsheet", "Webhooks". Hover on a cell: background → `#f3f3f3` and the square turns `#2b33ff`, 200ms.
- **Motion:** reveal once in view.

## Pricing
- **Layout:** header row like How it works (`px-10 pt-20 pb-12 border-b border-line`); then `grid gap-px bg-line border-b border-line md:grid-cols-3`; tier cells `relative bg-background px-10 py-10 flex flex-col`.
- **Content:**
  - Header: label "Pricing" (`mono-label`, `#6b6b6b`), h2 "Pay for rows, not seats." (36px / 1.1, 600, tracking -0.03em).
  - Each tier: name (17px, 600), price (`mt-6`, 48px / 1, 600, tracking -0.04em) + unit "/ month" (15px, `#6b6b6b`, `ml-1`), allowance (`mt-3`, 13.5px, `#6b6b6b`), a list (`mt-8 flex-1 space-y-3`, 15px, so buttons align at the bottom) with `lucide Check 16` in `#0b0b0b` before each line, and a full-width 50px button at the bottom (`mt-10`).
    1. "Starter" · "$0" · "/ month" · "Up to 5M rows a month" · "10 sources", "Hourly syncs", "Community support" · button "Start free" (outlined: `border border-foreground`; hover → `bg-foreground text-white`).
    2. "Growth" · "$480" · "/ month" · "Up to 200M rows a month" · "Unlimited sources", "Streaming capture", "30-day replay", "Email + chat support" · button "Start a trial" (filled `bg-foreground text-white`; hover → `bg-accent`). This tier has a 3px `#2b33ff` bar across its top edge (`absolute inset-x-0 top-0 h-[3px] bg-accent`) and a tag "Most teams" (`mono-label`, `#2b33ff`) to the right of its name.
    3. "Scale" · "Custom" (no unit) · "Billions of rows, committed pricing" · "Private networking", "Regional data pinning", "Named engineer on call" · button "Talk to sales" (outlined).
- **Motion:** reveal once in view, 80ms stagger.

## Call to action
- **Layout:** `bg-foreground text-white px-10 py-24 grid md:grid-cols-[51%_49%] gap-10 items-end`.
- **Content:** h2 (`display`, white) line 1 "Stop babysitting" in `rgba(255,255,255,0.55)`, line 2 "pipelines." in white. Right: text "Start syncing in under ten minutes." (17px, `rgba(255,255,255,0.7)`) then buttons (`mt-8 flex flex-wrap gap-3`, 50px tall, 15px 500): "Start syncing" (`bg-accent text-white px-7`; hover → `bg-accent-deep`) and "Talk to sales" (`border border-white/40 text-white px-7`; hover → `bg-white text-foreground`), 200ms.
- **Motion:** reveal once in view.

## Footer
- **Layout:** `grid grid-cols-3 gap-px bg-line border-b border-line lg:grid-cols-[51%_1fr_1fr_1fr]`; brand cell `col-span-3 lg:col-span-1 bg-background px-10 py-12`; link cells `bg-background px-10 py-12`.
- **Content:** brand cell: logo SVG + "Braidline" as in the nav, then "Real-time data movement for teams that would rather ship." (`mt-4`, 13.5px / 1.55, `#6b6b6b`, max 300px). Link columns: heading in `mono-label` `#6b6b6b`, then links (`mt-5 space-y-3`, 15px, `#0b0b0b`, hover → `#2b33ff`, 200ms): Product: "Platform", "Sources", "Pricing", "Changelog"; Company: "About", "Careers", "Contact"; Resources: "Docs", "Status", "Security". Bottom bar `px-10 py-5 flex flex-col gap-2 md:flex-row md:justify-between`: "© 2026 Braidline Inc. All rights reserved." and, at right, a 6px `#2b33ff` dot with `live-dot` + "All systems streaming", both `mono-label` `#6b6b6b`.
- **Motion:** none.

## Interaction
- 3D panel: pointer tilt (±0.12 rad, eased with `1 − exp(−dt · 4)`) and hover inversion (eased with `1 − exp(−dt · 6)` on `m`), as in Hero 3D scene. Beads flow along the helices at 0.9 units/s at all times.
- Every hover listed above uses `transition-colors duration-200`.
- Scroll reveal for all sections below the hero. Inside `gap-px bg-line` grids, animate a wrapper inside each cell (`motion.div` inside the `bg-background` cell), never the cell itself, so the gray gap color never shows through a transparent cell: `initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6, ease: "easeOut" }}`.
- Language: see **Language (EN / 中文)**.

## Load
- 0ms nav and both panels are painted; the 3D canvas renders its first frame as soon as three is ready.
- 120ms status chip rises; 200ms headline; 280ms paragraph; 360ms buttons (each 600ms ease-out from y 24px, opacity 0).

## Responsive
- At 390×844: nav is logo + language cell + 58px accent Menu cell (see Navigation). Side padding 20px everywhere (`px-5`).
- Hero stacks: copy first (`py-14`, headline 44px), 3D panel below at 440px tall with a top border.
- Feature band: left block on top, the four cells become 2×2 with `border-t`.
- How it works, Pricing: one column. Numbers: 2×2 with 44px numbers. Sources: left block on top, cells in 2 columns. CTA: one column, `py-16`. Footer: brand full width, then the three link columns in one row.
- At 768 to 1023: nav keeps the phone version (logo, language cell, 58px Menu cell) and the menu panel; the footer keeps the brand full width with the three link columns below, padding `px-10`.
- Below 1280 the feature cells and the numbers stay 2×2; four in a row starts at `xl`.
- Spacer bands stay 48px; the vertical split line hides below 768px.

## Reduced motion / fallback
- With `prefers-reduced-motion`: no load rise, no scroll reveal (content shows at final state), `live-dot` stops pulsing, beads stop flowing (`t` frozen at 0) and the group neither sways nor tilts; hover inversion switches instantly.
- If WebGL is unavailable the panel stays a flat `#c6c6c6` block.

## Language (EN / 中文)
- Two buttons in the first nav cell, `role="group"`, `aria-label="Language"`, styled as described in Navigation. Default `en`. The choice is stored in `localStorage.lang` (read and write wrapped in try/catch) and applied to `<html lang>` as `en` or `zh-CN`.
- `LangContext` holds `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`. Every visible string, `aria-label` included, goes through `t()`. "Braidline", "CRM", numbers and prices stay as they are.
- The dictionary must be exactly this:
```json
{
  "Product": "产品",
  "Sources": "数据源",
  "Pricing": "价格",
  "Talk to sales": "联系销售",
  "Open menu": "打开菜单",
  "Live · 1.7B events synced today": "实时 · 今日已同步 17 亿条事件",
  "Data, braided": "每一份数据，",
  "into one stream": "拧成一股流",
  "Braidline streams every table, event and file into the warehouse you already use. Change capture in seconds, no scripts to babysit.": "Braidline 把每张表、每个事件、每个文件实时送进你现有的数仓。变更秒级捕获，不用再守着脚本。",
  "Start syncing": "开始同步",
  "Watch a demo": "观看演示",
  "Twisted strands of beads flowing like data": "像数据一样流动的串珠绞绳",
  "Plumbing you never have to think about.": "从此不用再操心的数据管道。",
  "Connect a source once. Braidline handles schema changes, retries and replays by itself.": "数据源只需连接一次。表结构变化、失败重试和数据回放，Braidline 全部自动处理。",
  "Streaming capture": "流式捕获",
  "Row-level changes land in seconds from relational and document databases.": "关系型和文档型数据库的行级变更，几秒内送达。",
  "280+ sources": "280+ 数据源",
  "Databases, SaaS apps, event buses and files, all prebuilt.": "数据库、SaaS 应用、事件总线和文件，全部开箱即用。",
  "Replay any hour": "任意时刻回放",
  "Rewind a destination to any point in the last 30 days.": "把目标库回退到过去 30 天里的任意时间点。",
  "Audited security": "通过审计的安全",
  "Encrypted in transit and at rest, with regional data pinning.": "传输和存储全程加密，数据可固定在指定地区。",
  "How it works": "工作方式",
  "From source to sheet in three moves.": "三步，从数据源到报表。",
  "Connect": "连接",
  "Pick a source, paste credentials, choose tables. No agents to install.": "选一个数据源，填入凭据，勾选要同步的表。无需安装任何代理。",
  "≈ 2 min": "约 2 分钟",
  "Map": "映射",
  "Braidline infers types and keys, then keeps them in step as the source changes.": "Braidline 自动推断字段类型和主键，源表变化时同步跟上。",
  "≈ 1 min": "约 1 分钟",
  "Stream": "同步",
  "Changes flow continuously. Alerts fire only when a human is actually needed.": "变更持续流入。只有真正需要人处理时才会发出告警。",
  "Always on": "全天候运行",
  "events moved per day": "每天搬运的事件数",
  "pipeline uptime, last 12 months": "过去 12 个月的管道可用率",
  "median change-to-warehouse lag": "变更到数仓的中位延迟",
  "prebuilt source connectors": "预置数据源连接器",
  "Plugs into the stack you already run.": "直接接入你现有的技术栈。",
  "Every connector is maintained by us and versioned with your pipeline.": "每个连接器都由我们维护，并随你的管道一起做版本管理。",
  "Browse all sources": "查看全部数据源",
  "Relational DB": "关系型数据库",
  "Document store": "文档数据库",
  "Event bus": "事件总线",
  "Object storage": "对象存储",
  "Billing API": "计费接口",
  "Ad platform": "广告平台",
  "Product analytics": "产品分析",
  "Warehouse": "数据仓库",
  "Lakehouse": "湖仓",
  "Spreadsheet": "电子表格",
  "Webhooks": "Webhook 回调",
  "Pay for rows, not seats.": "按数据行计费，不按席位。",
  "Starter": "入门版",
  "/ month": "/ 月",
  "Up to 5M rows a month": "每月最多 500 万行",
  "10 sources": "10 个数据源",
  "Hourly syncs": "每小时同步",
  "Community support": "社区支持",
  "Start free": "免费开始",
  "Growth": "成长版",
  "Most teams": "多数团队之选",
  "Up to 200M rows a month": "每月最多 2 亿行",
  "Unlimited sources": "不限数据源",
  "30-day replay": "30 天回放",
  "Email + chat support": "邮件和在线客服",
  "Start a trial": "开始试用",
  "Scale": "企业版",
  "Custom": "定制",
  "Billions of rows, committed pricing": "数十亿行，承诺用量价格",
  "Private networking": "私有网络",
  "Regional data pinning": "数据驻留指定地区",
  "Named engineer on call": "专属值班工程师",
  "Stop babysitting": "别再守着",
  "pipelines.": "数据管道了。",
  "Start syncing in under ten minutes.": "十分钟内开始同步。",
  "Real-time data movement for teams that would rather ship.": "给更想专注交付的团队的实时数据搬运。",
  "Company": "公司",
  "Resources": "资源",
  "Platform": "平台",
  "Changelog": "更新日志",
  "About": "关于我们",
  "Careers": "招聘",
  "Contact": "联系我们",
  "Docs": "文档",
  "Status": "运行状态",
  "Security": "安全",
  "© 2026 Braidline Inc. All rights reserved.": "© 2026 Braidline Inc. 保留所有权利。",
  "All systems streaming": "所有系统运行正常",
  "Language": "语言"
}
```

## Design constraints
- Use only these colors: `#fdfdfd`, `#ffffff`, `#0b0b0b`, `#4a4a4a`, `#6b6b6b`, `#e8e8e8`, `#f3f3f3`, `#2b33ff`, `#1f26d6`, plus the 3D panel's `#c6c6c6` / `#232323` and bead `#2a2a2a` / `#dcdcdc`. No other accent and no gradients.
- No box-shadows anywhere except the status chip's 1px lift; structure comes only from 1px `#e8e8e8` rules.
- No border radius on buttons, cells, panels or inputs (the status chip's 2px is the only one).
- The 3D sculpture is the only visual. No photos, illustrations, logo walls or real product names.
- Blue appears only on: the nav "Talk to sales" cell, status and footer dots, step numbers, the Growth bar and tag, the CTA primary button and hover states.
- Only font weights 400, 500 and 600.
- Do not add sections, badges, icons or copy that are not listed above.

## Acceptance check (1440×900 and 390×844)
- At 1440×900 the first screen shows nav, a 48px ruled band, then the hero: the two-tone headline on the left in two lines, the 3D bead X filling the right 49% edge to edge, its strands visibly moving upward.
- The first nav divider on the right lines up with the hero's split rule and the feature band's split.
- Hovering the 3D panel turns it dark gray with pale beads within about 600ms; leaving turns it back.
- Every section below is boxed by 1px rules with square corners; the only filled color block other than black is the blue nav cell and the CTA button.
- At 390×844 the nav shows logo, "EN / 中文" and a blue Menu cell; the hero copy is followed by a 440px 3D panel; nothing scrolls horizontally.
- Switching to 中文 translates every string, and the headline stays on two lines with no orphan character.
- Content: no real brands, logos or domains.
