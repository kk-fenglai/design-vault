Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a single near-black "problem" features block with scanlines, a blue wireframe review-flow diagram, a 2×2 hairline issue grid and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Inter+Tight:wght@700&family=Instrument+Sans:wght@400&family=Chivo+Mono:wght@400&family=Noto+Sans+SC:wght@400;700&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Instrument Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Inter Tight", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Chivo Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-ink: #151e1d;
  --color-paper: #e0dcd1;
  --color-signal: #2981e0;
  --color-alert: #ed462d;
  --color-line: rgba(224, 220, 209, 0.18);
}
html { background: #151e1d; color: #e0dcd1; -webkit-font-smoothing: antialiased; }
body { font-family: var(--font-sans); }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .t-headline { line-height: 1.3; word-break: keep-all; }
html[lang="zh-CN"] .diagram .dg-vert { transform: translate(376px, 178px); writing-mode: vertical-rl; text-orientation: upright; letter-spacing: 0.2em; }
```

2. Custom CSS Effects:
Add this exact custom CSS for the page scanlines, the wireframe diagram and the language switch:
```css
.scanlines { position: fixed; inset: 0; z-index: 30; pointer-events: none; background-image: repeating-linear-gradient(0deg, transparent 0 2px, rgba(0, 0, 0, 0.08) 2px 4px); }

.diagram text { font-family: "Chivo Mono", "Noto Sans SC", monospace; letter-spacing: 0.1em; fill: #e0dcd1; }
.diagram .dg-label { font-size: 12px; }
.diagram .dg-small { font-size: 10px; }
.diagram .dg-blue { fill: #2981e0; }
.diagram .dg-red { fill: #ed462d; }
.diagram .dg-guide { fill: none; stroke: rgba(224, 220, 209, 0.3); stroke-width: 1; }
.diagram .dg-box rect { fill: none; stroke: rgba(224, 220, 209, 0.45); stroke-width: 1; }
.diagram .dg-box text { font-size: 11px; letter-spacing: 0; text-anchor: middle; }
.diagram .dg-band rect { fill: rgba(41, 129, 224, 0.15); stroke: #2981e0; stroke-width: 1; }
.diagram .dg-band path { fill: none; stroke: #2981e0; stroke-width: 1; opacity: 0.7; }
.diagram .dg-rework { fill: none; stroke: #ed462d; stroke-width: 1; }
.diagram .dg-ship { fill: none; stroke: #2981e0; stroke-width: 1.2; }
.queued { animation: queue 12s ease-in-out infinite; }
.flow { animation: flow 1.6s linear infinite; }
@keyframes queue { 0%, 100% { opacity: 0.25; } 20%, 70% { opacity: 1; } }
@keyframes flow { to { stroke-dashoffset: -14; } }

.lang-switch { position: absolute; top: 12px; right: 12px; z-index: 20; display: flex; gap: 2px; padding: 2px; border: 1px solid rgba(224, 220, 209, 0.6); border-radius: 9999px; }
.lang-switch button { height: 24px; padding: 0 10px; border: 0; border-radius: 9999px; background: transparent; color: rgba(224, 220, 209, 0.75); font: 400 11px/1 "Chivo Mono", "Noto Sans SC", monospace; letter-spacing: 0.06em; cursor: pointer; transition: background-color 0.15s ease, color 0.15s ease; }
.lang-switch button:hover { color: #e0dcd1; }
.lang-switch button[aria-pressed="true"] { background: #e0dcd1; color: #151e1d; }
@media (min-width: 1024px) { .lang-switch { top: 16px; right: 16px; } }

@media (prefers-reduced-motion: reduce) { .queued, .flow { animation: none; } .queued { opacity: 1; } }
```

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `relative min-h-screen bg-ink py-[10vh] text-paper font-sans`.
- Background layer: a sibling `<div className="scanlines" aria-hidden="true" />` placed before the section (not wrapping it). No external images or videos anywhere in this block.
- Keep the current language in a `LangContext` (`{ lang, setLang }`), default `"en"`, read and write `localStorage.lang` inside try/catch, and set `document.documentElement.lang` to `en` or `zh-CN` whenever it changes.

4. The Problem Block (`<section>`):
- Container: `relative mx-auto w-full max-w-[1200px] border-x border-line`
- Animation: entrance none; scroll reveal none; hover none. The only motion is the looping diagram animation in section 5 (`.queued` and `.flow`).
- Layout: three stacked parts — top, a 1px rule, and the grid.
- Content:
  - Language switch (first child, `absolute` in the top-right corner): `<div className="lang-switch" role="group" aria-label="Language">` with two buttons `<button type="button" data-lang="en">EN</button>` and `<button type="button" data-lang="zh">中文</button>`; the active one has `aria-pressed="true"`.
  - Top (`px-5 pt-6 pb-6 lg:px-12 lg:pt-12 lg:pb-10`):
    - Badge row `flex justify-center`, containing the badge `inline-flex items-center gap-3 border border-line bg-[rgba(10,10,10,0.88)] px-4 py-2 font-mono text-[12px] uppercase leading-none tracking-[0.12em] text-signal`: lucide `X` (`size={14} strokeWidth={1.5}`) followed by "What breaks".
    - Headline `<h2>`: "Speed Outran the Review" (`t-headline mt-8 font-display text-[48px] font-bold leading-[0.92] tracking-[-0.03em] text-paper lg:text-[72px]`).
  - Rule: `<div className="border-t border-line" />`.
  - Grid (`grid grid-cols-1 lg:grid-cols-3 lg:grid-rows-[210px_210px]`):
    - Diagram cell `flex items-center justify-center px-5 py-8 lg:row-span-2 lg:border-r lg:border-line lg:p-0`, holding the SVG from section 5 at `w-full max-w-[350px] lg:max-w-[400px]`.
    - Four issue cells, in this order, each `border-t border-line p-6 lg:border-t-0 lg:p-8` plus these extra borders: cell 1 `lg:border-r lg:border-b`, cell 2 `lg:border-b`, cell 3 `lg:border-r`, cell 4 nothing. Inside each cell:
      - Header `flex items-baseline justify-between`: label `font-mono text-[10.4px] uppercase tracking-[0.1em] text-signal` and number `font-mono text-[9.6px] tracking-[0.2em] text-[rgba(240,237,230,0.2)]`
      - Title `<h3>` `mt-3 font-display text-[21.6px] font-bold leading-[1.05] tracking-[-0.02em] text-paper`
      - Paragraph `<p>` `mt-3 max-w-[336px] text-[12.8px] leading-[1.6] text-paper/75`
    - Cell copy, exactly:
      1. "Queue" · "001" · "Pull Requests Pile Up" · "Agents open branches by the dozen, yet reviewers still read every diff one at a time, line by line."
      2. "Blast radius" · "002" · "One Bad Merge Travels Far" · "A single unchecked dependency can reach every service before anyone has looked at the change."
      3. "Drift" · "003" · "Standards Slip Quietly" · "Each team patches its own lint rules, so the same mistake passes in one repo and fails in the next."
      4. "Static" · "004" · "Alerts Nobody Reads Anymore" · "Legacy scanners flag hundreds of harmless lines. The real issues hide in that noise until they reach production."

5. The Wireframe Diagram (inline SVG, must be exactly this):
```html
<svg viewBox="0 0 400 420" class="diagram block h-auto w-full" role="img" aria-label="Review flow diagram">
  <path class="dg-guide" d="M24 48V24h24M352 24h24v24M24 372v24h24M352 396h24v-24"/>
  <text class="dg-label" x="200" y="60" text-anchor="middle">PRs</text>
  <path class="dg-guide" d="M96 84v112l54 40v114"/>
  <path class="dg-guide" d="M304 84v112l-54 40v114"/>
  <path class="dg-guide flow" d="M200 76v284" stroke-dasharray="2 5"/>
  <g class="dg-box queued" style="animation-delay:0s"><rect x="112" y="96" width="44" height="26"/><text x="134" y="113">&lt;/&gt;</text></g>
  <g class="dg-box queued" style="animation-delay:1.5s"><rect x="112" y="134" width="44" height="26"/><text x="134" y="151">&lt;/&gt;</text></g>
  <g class="dg-box queued" style="animation-delay:3s"><rect x="112" y="172" width="44" height="26"/><text x="134" y="189">&lt;/&gt;</text></g>
  <g class="dg-box queued" style="animation-delay:0.75s"><rect x="244" y="96" width="44" height="26"/><text x="266" y="113">&lt;/&gt;</text></g>
  <g class="dg-box queued" style="animation-delay:2.25s"><rect x="244" y="134" width="44" height="26"/><text x="266" y="151">&lt;/&gt;</text></g>
  <g class="dg-box queued" style="animation-delay:3.75s"><rect x="244" y="172" width="44" height="26"/><text x="266" y="189">&lt;/&gt;</text></g>
  <g class="dg-band"><rect x="70" y="236" width="80" height="24"/><path d="M84 254l10-12M104 254l10-12M124 254l10-12"/></g>
  <g class="dg-band"><rect x="250" y="236" width="80" height="24"/><path d="M264 242l10 12M284 242l10 12M304 242l10 12"/></g>
  <text class="dg-small dg-blue" x="70" y="280">REVIEW</text>
  <g class="dg-box"><rect x="178" y="290" width="44" height="26"/><text x="200" y="307">&lt;/&gt;</text></g>
  <path class="dg-rework flow" d="M330 248h30V109h-64" stroke-dasharray="3 4"/>
  <path class="dg-rework" d="M302 103l-6 6 6 6"/>
  <text class="dg-small dg-red dg-vert" transform="translate(376 178) rotate(-90)" text-anchor="middle">REWORK</text>
  <path class="dg-ship" d="M194 364l6 6 6-6"/>
  <text class="dg-label" x="200" y="394" text-anchor="middle">SHIP</text>
</svg>
```
In JSX write `className`, `strokeDasharray`, `textAnchor`, `style={{ animationDelay: "1.5s" }}` and `{"</>"}` for the box text; the aria-label goes through `t()`.

6. Language (EN / 中文):
- The switch sits in the block's top-right corner (section 4). Default language is English; the choice is stored in `localStorage.lang` (try/catch) and mirrored to `<html lang>` (`en` / `zh-CN`).
- `useT()` returns `t = (s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string, the diagram labels and the `aria-label`s go through `t()`. "EN", "中文" and "PRs" stay as they are.
- In Chinese, `[class*="tracking-"]` letter-spacing is 0, the headline line-height is 1.3 with `word-break: keep-all` (so it only breaks after the full-width comma), and the REWORK label (`.dg-vert`) drops its rotation and is set upright with `writing-mode: vertical-rl` (section 1 CSS). Chinese uses Noto Sans SC 700 for headings and 400 for body text through the font stacks.
- The Chinese dictionary must be exactly this:
```json
{
  "Vettrail · Problem Grid": "Vettrail · 问题网格",
  "Language": "语言",
  "What breaks": "症结所在",
  "Speed Outran the Review": "写得太快，审得太慢",
  "Review flow diagram": "代码审阅流程图",
  "REVIEW": "审阅",
  "REWORK": "返工",
  "SHIP": "上线",
  "Queue": "积压",
  "Pull Requests Pile Up": "待审的合并请求越堆越高",
  "Agents open branches by the dozen, yet reviewers still read every diff one at a time, line by line.": "代理一口气开出几十个分支，审阅的人却还得一份一份、一行一行地看。",
  "Blast radius": "波及面",
  "One Bad Merge Travels Far": "一次错误合并，殃及全线",
  "A single unchecked dependency can reach every service before anyone has looked at the change.": "一个没人检查过的依赖，可能在有人看到改动之前，就已经扩散到所有服务。",
  "Drift": "漂移",
  "Standards Slip Quietly": "规范在悄悄走样",
  "Each team patches its own lint rules, so the same mistake passes in one repo and fails in the next.": "各团队各改各的检查规则，同一个错误在这个仓库能过，换个仓库就报错。",
  "Static": "噪音",
  "Alerts Nobody Reads Anymore": "告警多到没人再看",
  "Legacy scanners flag hundreds of harmless lines. The real issues hide in that noise until they reach production.": "老旧扫描器标出成百上千行无害代码，真正的问题就藏在这些噪音里，一路混进生产环境。"
}
```

7. Responsive Notes:
- Below `lg` (1024px): the grid becomes one column — the diagram first (`max-w-[350px]`, centered, `px-5 py-8`), then the four issue cells stacked, each with a 1px top rule and `p-6`; the headline is `text-[48px]` and the top area uses `px-5 pt-6 pb-6`.
- From `lg`: three 400px columns; the diagram spans both 210px rows; the four cells form a 2×2 grid separated by 1px rules.
- Respect `prefers-reduced-motion`: stop `.queued` and `.flow` (section 2 CSS).

8. Design Constraints (do not deviate):
- Use exactly these colors and no others: #151e1d, #e0dcd1, rgba(224,220,209,0.75), rgba(240,237,230,0.2), #2981e0, rgba(41,129,224,0.15), #ed462d, rgba(224,220,209,0.18), rgba(10,10,10,0.88), and rgba(224,220,209,0.6) for the language switch outline only.
- #ed462d appears only on the REWORK loop, its arrow and its label; #2981e0 only on the badge text, the four cell labels, the REVIEW bands, the REVIEW label and the SHIP chevron.
- Do not add box-shadows, border-radius (except the language switch pill), card backgrounds or gradients; the cells are separated only by 1px `border-line` rules.
- Do not add images, photos, icons other than the single lucide `X`, or a background pattern other than the `.scanlines` overlay.
- Small text is always Chivo Mono, uppercase where specified, with the tracking given; headings are Inter Tight 700 only; body text is Instrument Sans 400 only.
- Do not add entrance, scroll-reveal or hover animations to the block; only the diagram loops.
- Do not add sections, buttons, links or copy that are not listed above.
