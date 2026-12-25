Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a page with a rotating canvas dot sphere beside a 130px headline, hairline-split mint panels, a code window and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet (Inter roman + italic 400, JetBrains Mono 400, Noto Sans SC 400 for Chinese) and set Inter as the root Tailwind `--font-sans` and JetBrains Mono as `--font-mono`:
`https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,400;1,14..32,400&family=JetBrains+Mono:wght@400&family=Noto+Sans+SC:wght@400&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-background: #0a0a0a;
  --color-surface: #121212;
  --color-code: #050505;
  --color-foreground: #ffffff;
  --color-muted: #b8b8b8;
  --color-dim: #8c8c8c;
  --color-faint: #5a5a5a;
  --color-accent: #6ef0dc;
  --color-accent-dim: #4fb8a8;
  --color-rule: #232323;
}
html { background: #0a0a0a; color: #ffffff; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
body { margin: 0; font-family: var(--font-sans); font-weight: 400; letter-spacing: -0.004em; }
h1, h2, h3 { font-weight: 400; margin: 0; }
.caption { font-size: 11px; line-height: 1; letter-spacing: 0.14em; text-transform: uppercase; }
html[lang="zh-CN"] [class*="tracking-"], html[lang="zh-CN"] .caption { letter-spacing: 0 !important; }
html[lang="zh-CN"] h1, html[lang="zh-CN"] h2 { line-height: 1.3 !important; }
html[lang="zh-CN"] h3 { line-height: 1.35 !important; }
html[lang="zh-CN"] .sp { display: none; }
html[lang="zh-CN"] .hl-a { display: block; }
html[lang="zh-CN"] .hl-b { white-space: nowrap; }
html[lang="zh-CN"] .zh-h1 { font-size: clamp(48px, 7.8vw, 116px) !important; }
html[lang="zh-CN"] .zh-h2 { font-size: clamp(36px, 4.4vw, 64px) !important; }
html[lang="zh-CN"] h1 em, html[lang="zh-CN"] h2 em { padding-right: 0 !important; }
```

2. Custom CSS Effects:

2a. The "hairline" CSS — every split panel is a grid whose 1px gaps let a mint-tinted parent show through:
```css
.hairline { background: rgba(110, 240, 220, 0.18); border: 1px solid rgba(110, 240, 220, 0.18); gap: 1px; }
.hairline > * { background: #0a0a0a; }
.hairline > .bg-code { background: #050505; }
```

2b. The "breathe-glow" CSS — a slow mint glow: on the product section it is the section's own `::before` layer (class `breathe-glow` on the `<section>`); in the footer it is a real `glow-layer slow` child `<div>`:
```css
.breathe-glow::before, .glow-layer { content: ""; position: absolute; inset: 0; pointer-events: none; background: radial-gradient(60% 55% at 78% 70%, rgba(110, 240, 220, 0.07), rgba(110, 240, 220, 0) 70%), radial-gradient(40% 40% at 12% 20%, rgba(110, 240, 220, 0.035), rgba(110, 240, 220, 0) 70%); animation: breatheGlow 7s cubic-bezier(0.65, 0, 0.35, 1) infinite alternate; }
.glow-layer.slow { animation-duration: 14s; background: radial-gradient(70% 60% at 50% 100%, rgba(110, 240, 220, 0.06), rgba(110, 240, 220, 0) 70%); }
@keyframes breatheGlow { from { opacity: 0.55; } to { opacity: 1; } }
```

2c. The "pulse-dot" CSS:
```css
.pulse-dot { width: 8px; height: 8px; border-radius: 9999px; background: #6ef0dc; animation: pulseDot 2.2s cubic-bezier(0.22, 1, 0.36, 1) infinite; }
@keyframes pulseDot { 0% { box-shadow: 0 0 0 0 rgba(110, 240, 220, 0.45); } 100% { box-shadow: 0 0 0 8px rgba(110, 240, 220, 0); } }
```

2d. The "breathe" CSS for the italic headline word (it also follows the pointer, see section 6):
```css
.breathe { display: inline-block; animation: breathe 5.2s cubic-bezier(0.65, 0, 0.35, 1) infinite alternate; transform-origin: 30% 60%; }
@keyframes breathe { from { scale: 1; } to { scale: 1.0175; } }
@media (prefers-reduced-motion: reduce) { .breathe, .breathe-glow::before, .glow-layer, .pulse-dot { animation: none; } }
```

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `relative min-h-screen bg-background text-foreground font-sans`.
- Background layer: solid `#0a0a0a` only. No external images or videos anywhere on the page; the two visuals are generated in `<canvas>` (sections 6 and 9).

4. Content Wrapper:
The fixed `<header>` sits above everything (`z-50`). Sections follow in this exact order, each full width with its own inner `mx-auto max-w-[1440px] px-6 lg:px-12` container unless stated otherwise: Hero, Product ("Slipstream"), Notes, Footer.

5. The Navigation (`<header>`):
- Container: `fixed inset-x-0 top-0 z-50 h-[68px] border-b transition-[background-color,border-color] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)]`. At scrollY ≤ 8 it is `border-transparent bg-transparent`; after 8px it becomes `border-[rgba(110,240,220,0.14)] bg-[rgba(10,10,10,0.86)]`. No backdrop blur.
- Animation: `initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.54, ease: [0.22, 1, 0.36, 1] }}`.
- Layout: inner `mx-auto flex h-full max-w-[1440px] items-center justify-between px-6 lg:px-12`; the link list is absolutely centered (`absolute left-1/2 -translate-x-1/2`).
- Content:
  - Logo link (`flex items-center gap-2.5 text-white`): this exact SVG at `size-[22px]`: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 2h14l-3 5H2z"/><path d="M8 9.5h14l-3 5H5z" opacity=".7"/><path d="M5 17h14l-3 5H2z" opacity=".4"/></svg>` followed by the wordmark "Epochline" (`text-[19px] tracking-[-0.02em]`).
  - Center links (`hidden lg:flex items-center gap-12`), each `caption text-muted hover:text-accent transition-colors duration-[120ms]`: Team, Slipstream, Validators, Notes, Open source, Press.
  - Right group (`flex items-center gap-6`): link "Careers" + lucide `ArrowRight size={12}` (`hidden lg:inline-flex items-center gap-2 caption text-muted hover:text-accent transition-colors duration-[120ms]`), then the language switch (section 11), then below `lg` a menu button (`lg:hidden grid size-10 place-items-center text-white`, lucide `Menu size={22}`, toggles to `X size={22}`, `aria-label="Open menu"`, `aria-expanded`).
  - Mobile panel (open state only, `lg:hidden`): `fixed inset-x-0 top-[68px] border-b border-[rgba(110,240,220,0.14)] bg-[rgba(10,10,10,0.96)] px-6 py-6` holding the same seven links (Team, Slipstream, Validators, Notes, Open source, Press, Careers) as `block py-3 text-[13px] uppercase tracking-[0.14em] text-muted hover:text-accent`. Clicking a link closes it.

6. The Hero (`<section>`):
- Container: `relative overflow-hidden`.
- Visual: a `<canvas aria-hidden="true">` in `pointer-events-none absolute inset-x-0 bottom-0 h-[520px] opacity-60 lg:inset-x-auto lg:right-0 lg:top-0 lg:h-full lg:w-[56%] lg:opacity-100`, drawn with `requestAnimationFrame` (devicePixelRatio-aware):
  - 5200 points on a Fibonacci sphere (`y = 1 − 2(i + 0.5)/N`, `r = √(1 − y²)`, `θ = i · 2.39996`), each point jittered by a random ±0.012 on all three axes once at start.
  - Radius `0.46 × min(width, height)`, centered in the canvas. Rotate around Y by `0.08 rad/s` (time based) with a fixed X tilt of `0.35 rad`.
  - Each dot is a `1.5px` square filled `rgba(110, 240, 220, a)` where `a = 0.22 + 0.68 × (z + 1) / 2` (z after rotation, −1 back … 1 front). Clear the canvas each frame. Under `prefers-reduced-motion` draw one still frame.
- Inner: `relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-6 pb-24 pt-[160px] lg:grid-cols-2 lg:px-12 lg:pt-[192px]`; the text sits in the first column, the second column is empty (`hidden lg:block`).
- Animation: parent `initial="hidden" animate="show"` with `variants={{ show: { transition: { staggerChildren: 0.08 } } }}`; each child `variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] } } }}`.
- Content:
  - Headline `<h1>` (`zh-h1 text-[clamp(64px,9vw,144px)] leading-[0.95] tracking-[-0.035em] text-white lg:w-[min(760px,48.6vw)]`): `<span class="hl-a">` "Redrawing the limits of on‑chain" + `<span class="sp"> </span>` + `<span class="hl-b">` wrapping `<em>` "speed" and `<span>` "." with no other whitespace between the parts (the space lives in the `.sp` span so the Chinese version can hide it; in Chinese `.hl-a` becomes its own line and `.hl-b` never wraps); the hyphen in "on‑chain" is a non-breaking hyphen (U+2011) so the word never splits. The `<em>` is `breathe pr-[0.06em] italic text-accent`; the final "." `<span>` is white. Pointer follow on the `<em>`: on `pointermove`, target offset = (pointer − viewport center) × 0.002 px, clamped to ±4px, and rotate = (pointerX − centerX) / centerX × 0.6deg; ease toward the target with lerp 0.1 per animation frame and apply it as `style.transform = translate(x, y) rotate(r)` (the `breathe` keyframes use the separate `scale` property, so they do not collide).
  - Paragraph (`mt-12 max-w-[660px] text-[20px] leading-[1.6] text-muted`): "An independent research lab working where market microstructure, consensus networking and applied cryptography meet. Low-latency engineers shipping production systems for validators, trading desks and the protocols that come next."
  - Buttons (`mt-12 flex flex-wrap gap-3`):
    - Primary "Explore Slipstream" + lucide `ArrowRight size={16}`: `inline-flex h-[51px] items-center gap-2 bg-accent px-7 text-[17px] text-background transition-colors duration-[120ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-accent-dim`
    - Secondary "Read the notes": `inline-flex h-[51px] items-center border border-white px-7 text-[17px] text-white transition-colors duration-[120ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white hover:text-background`

7. The Product (`<section id="slipstream">`):
- Container: `breathe-glow relative overflow-hidden py-24 lg:py-[192px]` (the glow is its `::before`; no extra glow element).
- Inner: `relative mx-auto max-w-[1440px] px-6 lg:px-12`.
- Animation: scroll reveal. Text-panel children use `initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1], delay: 0.12 + index × 0.06 }}`. The code window uses `initial={{ opacity: 0, y: 32 }}` with `delay: 0.18`. Hover: buttons only.
- Content:
  - Eyebrow (`flex items-center gap-3 text-[15px] text-accent`): `<span class="pulse-dot">` + "Slipstream".
  - Card (`hairline mt-10 grid grid-cols-1 lg:grid-cols-2 shadow-[0_0_60px_rgba(110,240,220,0.06),0_0_120px_rgba(110,240,220,0.04)]`):
    - Text panel (`px-6 py-14 sm:p-12`):
      - `<h2>` (`zh-h2 text-[clamp(40px,5vw,72px)] leading-none tracking-[-0.03em] text-white`): `<span class="hl-a">` "The shortest, steadiest path to" + `<span class="sp"> </span>` + `<span class="hl-b">` wrapping `<em class="italic text-accent">settle</em>`, `<span class="sp"> </span>` and "orders under live load." with no other whitespace around the `<em>`
      - Paragraph (`mt-8 max-w-[560px] text-[20px] leading-[1.6] text-muted`): "Made for bots, market makers, routers and desks that need inclusion to stay predictable when every block is contested."
      - Buttons (`mt-10 flex flex-wrap gap-3`): "Try Slipstream" + `ArrowRight size={14}` (`inline-flex h-[42px] items-center gap-2 bg-accent px-5 text-[15px] text-background transition-colors duration-[120ms] hover:bg-accent-dim`) and "Learn more" (`inline-flex h-[42px] items-center border border-white px-5 text-[15px] text-white transition-colors duration-[120ms] hover:bg-white hover:text-background`).
    - Code window (`bg-code flex min-h-[380px] flex-col`; inside `.hairline` it keeps `#050505` via `.hairline > .bg-code { background: #050505; }`):
      - Title bar (`flex h-10 items-center border-b border-rule px-4`): a `flex gap-2` group of three `size-[7px] rounded-full bg-faint` dots, then "slipstream.toml" (`ml-4 flex-1 text-[12px] text-dim`).
      - `<pre>` (`overflow-x-auto p-6 sm:p-8 font-mono text-[12px] sm:text-[13px] leading-[1.65] text-[#e5e5e5]`) with exactly these lines; comments are `italic text-faint`, the URL, `auto`, `accepted ✓`, `18_204_377` and `39ms` are `text-accent`:
        ```
        # Submit a signed order through Slipstream
        $ slip submit --endpoint https://relay.example/v1 \
            --key $SLIP_KEY --tx ./order.bin \
            --priority auto --region fra1

        # median: same block · p90: +1 block
        > accepted ✓  id: 7Qm2…aZ4
        > block 18_204_377
        > roundtrip 39ms
        ```

8. The Notes (`<section id="notes">`):
- Container: `px-6 pb-[160px] pt-24 lg:px-12 lg:pb-[224px] lg:pt-[128px]`. Its three children are direct children of the section, each `notes-preview mx-auto max-w-[1344px]`.
- Animation: each child reveals with `initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}`; the three cards stagger by 0.08s. Hover: "Browse all notes" link color only.
- Child 1, header (`flex flex-col gap-8 pb-12 sm:flex-row sm:items-end sm:justify-between`):
  - Left: eyebrow "Notes" (`caption text-dim`), then `<h2>` (`mt-6 max-w-[600px] text-[clamp(28px,3.2vw,48px)] leading-[1.1] tracking-[-0.02em] text-white`): "Papers, field notes & engineering" + `<span class="sp"> </span>` + `<span class="hl-b">` wrapping `<em class="pr-[0.04em] italic text-accent">teardowns</em>` and `<span>` "." with no other whitespace between the parts.
  - Right: link "Browse all notes" + `ArrowRight size={14}` (`inline-flex items-center gap-2 text-[15px] text-muted transition-colors duration-[120ms] hover:text-accent`).
- Child 2, featured note `<article>` (`hairline grid grid-cols-1 lg:grid-cols-[1.1fr_1fr]`):
  - Text panel (`px-6 py-12 sm:px-12 sm:py-20`):
    - Tags (`flex gap-3`): "Featured" (`caption bg-accent px-3 py-1.5 text-background`) and "economics" (`border border-[rgba(110,240,220,0.5)] px-2.5 py-1 text-[13px] text-accent`).
    - `<h3>` (`mt-6 text-[clamp(28px,3.2vw,48px)] leading-[1.1] tracking-[-0.02em] text-white`): "Blockspace Is a Product. Right Now the Market Prices It at Almost Zero."
    - Paragraph (`mt-6 text-[20px] leading-[1.6] text-muted`): "Our protocol lead has written up the complete argument for a fee floor on scarce execution. A full hour of contested compute can clear for less than a sandwich, and the essay traces what that underpricing does downstream: quoting desks burning budget just to stay visible, arbitrage bots capturing spreads at no real cost, and programs with zero incentive to get leaner."
    - Meta (`mt-10 flex items-center gap-3 text-[15px] text-accent`): "Sep 12, 2026", a `text-faint` "/", "Ines Calder".
  - Visual panel (`relative min-h-[360px] overflow-hidden`): `<canvas aria-hidden="true" class="absolute inset-0 size-full">` drawing a dot wave with `requestAnimationFrame`: a 90 × 46 grid of points on a plane, x from −1.6 to 1.6, depth z from 0.2 (near) to 4 (far); height `h = 0.28·sin(1.7x + t·0.6) · cos(1.1z − t·0.4) + 0.12·sin(2.3z + x)`; project with `sx = W/2 + x · W·0.62 / (z + 0.9)`, `sy = H·0.3 + (0.55 − h) · H·0.62 / (z + 0.9)`; dot size `1.6 / (z + 0.9)` px, color `rgba(110, 240, 220, a)` with `a = 0.85 × (1 − z/4.4)`; t is seconds. Under `prefers-reduced-motion` draw t = 0 once.
- Child 3, cards `<ul>` (`hairline mt-12 grid grid-cols-1 lg:grid-cols-3`), each `<li>` `flex min-h-[260px] flex-col p-8`:
  - Row (`flex items-center gap-3`): tag (`border border-[rgba(110,240,220,0.5)] px-2 py-0.5 text-[12px] text-accent`) + date (`text-[15px] text-accent`).
  - `<h3>` (`mt-5 text-[clamp(20px,2vw,28px)] leading-[1.1] tracking-[-0.01em] text-white`).
  - Author (`mt-auto pt-8 text-[15px] text-accent`).
  - Items: economics · "Aug 28, 2026" · "Fees Should Track Contention, Not Bytes. A Proposal for Metered Execution." · "Ines Calder"; research · "Mar 03, 2026" · "Deterministic Ordering Through Sealed Batch Auctions (SBAs)" · "Ines Calder & Tomas Reyna"; postmortem · "Nov 18, 2025" · "Signature Verification Drift: A Root Cause Walkthrough" · "Tomas Reyna".

9. The Footer (`<footer>`):
- Container: `relative overflow-hidden border-t border-[rgba(110,240,220,0.14)]` with a first child `<div class="glow-layer slow" aria-hidden="true">`.
- Inner: `relative mx-auto max-w-[1280px] px-6 pb-20 pt-32 lg:px-12 lg:pb-[100px] lg:pt-[200px]`.
- Animation: none (only the glow loop). Hover: email link and bottom links color only.
- Content:
  - "Start a conversation." (`text-[15px] text-accent`)
  - Email link `team@epochline.example` + lucide `ArrowRight` sized `0.8em` with `strokeWidth={1.5}` (`mt-6 inline-flex items-center gap-[0.25em] text-[clamp(20px,6.4vw,92px)] leading-none tracking-[-0.03em] text-white transition-colors duration-[120ms] hover:text-accent`).
  - Giant wordmark (`mt-16 lg:mt-24 flex items-center gap-[0.18em] text-[clamp(52px,16.4vw,236px)] leading-[0.9] tracking-[-0.04em] text-accent` with `aria-hidden="true"`): the logo SVG from section 5 at `h-[0.86em] w-[0.86em]`, then the word "Epochline".
- Bottom bar (`relative border-t border-[rgba(110,240,220,0.14)]`), inner `mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-6 py-6 lg:px-12`:
  - Links (`flex gap-6 text-[15px] text-muted`, each `transition-colors duration-[120ms] hover:text-white`): X, LinkedIn, GitHub, Docs.
  - "©2026 Epochline" (`text-[15px] text-faint`).

10. Responsive Notes:
- Below `lg` (1024px): nav links and Careers hide, the Menu button shows; all split grids become one column; the hero canvas moves behind the lower part of the hero at 60% opacity.
- h1 is 64px at 390px wide, h2 40px, featured h3 28px, card h3 20px (all from the `clamp()` values above).
- Respect `prefers-reduced-motion`: skip enter / reveal motion (render final state), stop the CSS loops and draw each canvas once.

11. Language (EN / 中文):
- The page defaults to English and has an EN / 中文 switch in the navigation right group (visible at every width): a `role="group" aria-label="Language"` wrapper `flex border border-rule` holding two buttons `<button data-lang="en">EN</button>` and `<button data-lang="zh">中文</button>`, each `h-8 px-2.5 text-[15px] leading-none transition-colors duration-[120ms]`; the active one is `bg-accent text-background` with `aria-pressed="true"`, the inactive one `text-dim hover:text-white`.
- Store the choice in `localStorage.lang` (wrap reads and writes in try/catch) and set `<html lang>` to `en` or `zh-CN`.
- Keep a `LangContext` with `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : EN[s] ?? s` where `EN = { "hero-tail": ".", "notes-tail": "." }`; every string goes through `t()`. In App.tsx render the `.sp` spaces only when `lang === "en"`. Brand names (Epochline, Slipstream), people's names, X, LinkedIn, GitHub, the email address and the code lines stay in English. The headline tails "." use separate keys: `"hero-tail"` → "." / "的极限。", `"notes-tail"` → "." / "。".
- The Chinese dictionary must be exactly this:
```json
{
  "Team": "团队",
  "Validators": "验证节点",
  "Notes": "文章",
  "Open source": "开源",
  "Press": "媒体报道",
  "Careers": "加入我们",
  "Open menu": "打开菜单",
  "Language": "语言",
  "Redrawing the limits of on‑chain": "改写链上",
  "speed": "速度",
  "hero-tail": "的极限。",
  "An independent research lab working where market microstructure, consensus networking and applied cryptography meet. Low-latency engineers shipping production systems for validators, trading desks and the protocols that come next.": "一家独立研究实验室，站在市场微观结构、共识网络与应用密码学的交汇处。我们是做低延迟的工程师，为验证节点、交易团队和下一代协议交付生产级系统。",
  "Explore Slipstream": "了解 Slipstream",
  "Read the notes": "阅读文章",
  "The shortest, steadiest path to": "即使全网拥堵，",
  "settle": "结算",
  "orders under live load.": "依旧快而稳。",
  "Made for bots, market makers, routers and desks that need inclusion to stay predictable when every block is contested.": "为机器人、做市商、路由器和交易团队而做：每个区块都在争抢时，上链结果依然可以预期。",
  "Try Slipstream": "试用 Slipstream",
  "Learn more": "了解更多",
  "# Submit a signed order through Slipstream": "# 通过 Slipstream 提交一笔已签名的订单",
  "# median: same block · p90: +1 block": "# 中位数：同一区块 · p90：晚 1 个区块",
  "Papers, field notes & engineering": "论文、现场笔记与工程",
  "teardowns": "拆解",
  "notes-tail": "。",
  "Browse all notes": "查看全部文章",
  "Featured": "精选",
  "economics": "经济",
  "research": "研究",
  "postmortem": "复盘",
  "Blockspace Is a Product. Right Now the Market Prices It at Almost Zero.": "区块空间是一种商品，而眼下市场几乎没给它定价。",
  "Our protocol lead has written up the complete argument for a fee floor on scarce execution. A full hour of contested compute can clear for less than a sandwich, and the essay traces what that underpricing does downstream: quoting desks burning budget just to stay visible, arbitrage bots capturing spreads at no real cost, and programs with zero incentive to get leaner.": "我们的协议负责人完整写下了为稀缺执行资源设定费用下限的理由。一整个小时的竞争性算力，成交价可能还不如一个三明治。文章顺着这种低估往下追：报价团队烧预算只为保持可见，套利机器人几乎零成本拿走价差，链上程序则毫无动力变得更精简。",
  "Sep 12, 2026": "2026 年 9 月 12 日",
  "Aug 28, 2026": "2026 年 8 月 28 日",
  "Mar 03, 2026": "2026 年 3 月 3 日",
  "Nov 18, 2025": "2025 年 11 月 18 日",
  "Fees Should Track Contention, Not Bytes. A Proposal for Metered Execution.": "费用应该跟着拥堵走，而不是跟着字节走：一份按量计费的执行方案。",
  "Deterministic Ordering Through Sealed Batch Auctions (SBAs)": "用密封批量拍卖（SBA）实现确定性排序",
  "Signature Verification Drift: A Root Cause Walkthrough": "签名校验漂移：一次根因排查全记录",
  "Start a conversation.": "和我们聊聊。",
  "Docs": "文档"
}
```

12. Design Constraints (do not deviate):
- Use exactly these colors and no others: #0a0a0a, #050505, #ffffff, #b8b8b8, #8c8c8c, #5a5a5a, #6ef0dc, #4fb8a8, #232323, #e5e5e5 and the rgba mint tints listed above (0.04–0.5). Do not introduce a second accent color.
- Every headline has exactly one italic mint word; everything else in the headline stays white. Do not use gradient text or text glows.
- Use only font weight 400 (roman and italic). No bold anywhere.
- All buttons, panels, tags and cards have square corners (radius 0); only the pulse dot and the three code-window dots are round.
- Panels are separated only by the 1px `hairline` gaps. The only box-shadow on the page is the faint mint halo on the product card; do not add shadows to buttons, cards or the nav.
- Hover effects change color only (120ms). Do not add translate, scale or underline effects on hover.
- No photos, illustrations, icons in cards, logos walls or 3D libraries; the only visuals are the two canvases described above.
- Do not add sections, badges or copy that are not listed above.
