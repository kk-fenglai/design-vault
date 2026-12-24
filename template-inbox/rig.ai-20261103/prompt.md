Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a page with an electric-blue hero under a 2px scanline overlay, ink-dark sections ruled by 1px hairlines, CSS-drawn product mock-ups, chamfered buttons and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet and map the families to Tailwind variables:
`https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700&family=Instrument+Sans:wght@400;500;600&family=Chivo+Mono:wght@400;700&family=Noto+Sans+SC:wght@400;500;700&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-display: "Plus Jakarta Sans", "Noto Sans SC", ui-sans-serif, sans-serif;
  --font-sans: "Instrument Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Chivo Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-ink: #151e1d;
  --color-blue: #2981e0;
  --color-paper: #e0dcd1;
  --color-panel: #101214;
  --color-panelalt: #15181b;
  --color-footer: #0a0a0a;
  --color-amber: #d6a24a;
  --color-signal: #e5553a;
  --color-mint: #7fe0a0;
  --color-line: rgba(224, 220, 209, 0.18);
  --color-linedim: rgba(224, 220, 209, 0.14);
}
html { background: #151e1d; color: #e0dcd1; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .display { line-height: 1.3; }
@media (max-width: 767px) { html[lang="zh-CN"] h1.display { font-size: 48px; } }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
```
Every heading on the page uses `font-display` (Plus Jakarta Sans 700); body text uses `font-sans` (Instrument Sans); every label, badge, tab, button and the ticker uses `font-mono` (Chivo Mono). Add the class `display` to every `h1` and `h2` so the Chinese line-height rule applies.

2. The "scanlines" CSS:
Add this exact custom CSS for the CRT scanline overlay that covers the whole page:
```css
body::after { content: ""; position: fixed; inset: 0; z-index: 60; pointer-events: none;
  background: repeating-linear-gradient(0deg, transparent 0 2px, rgba(0, 0, 0, 0.08) 2px 4px); }
```

2b. The "chamfer" CSS:
Add this exact custom CSS for the cut-corner buttons (top-left and bottom-right corners are cut):
```css
.chamfer { clip-path: polygon(14px 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%, 0 14px); }
.chamfer-lg { clip-path: polygon(22px 0, 100% 0, 100% calc(100% - 22px), calc(100% - 22px) 100%, 0 100%, 0 22px); }
```

2c. The "btn-dark" CSS (dark CTA buttons with a glitch hover):
```css
.btn-dark { transition: all 0.2s cubic-bezier(0.25, 1, 0.5, 1); }
.btn-dark:hover { box-shadow: 4px 4px 0 #2981e0; text-shadow: -1px 0 rgba(43, 79, 255, 0.35), 1px 0 rgba(237, 70, 45, 0.35); animation: btn-glitch 0.3s ease-in-out; }
@keyframes btn-glitch { 20% { transform: translate(-1px, 1px); } 40% { transform: translate(1px, -1px); } 60% { transform: translate(-1px, 0); } 80% { transform: translate(1px, 1px); } }
.btn-blue { transition: box-shadow 0.2s cubic-bezier(0.25, 1, 0.5, 1); }
.btn-blue:hover { box-shadow: 6px 6px 0 #e0dcd1; }
```

2d. The "rails" CSS (1px vertical hairlines at the container edges, running through every dark section):
```css
.ruled { position: relative; }
.ruled::before, .ruled::after { content: ""; position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(224, 220, 209, 0.14); pointer-events: none; }
.ruled::before { left: max(0px, calc(50% - 600px)); }
.ruled::after { right: max(0px, calc(50% - 600px)); }
```

2e. The "badge" CSS (section label):
```css
.badge { display: inline-flex; align-items: center; gap: 10px; height: 32px; padding: 0 14px; background: #0a0a0a; border: 1px solid rgba(224, 220, 209, 0.14); color: #2981e0; font-family: "Chivo Mono", "Noto Sans SC", monospace; font-size: 12px; font-weight: 700; letter-spacing: 0.15em; text-transform: uppercase; }
```

2f. The "tab" CSS (step tabs under the demo window):
```css
.tab { height: 41px; border-top: 2px solid rgba(224, 220, 209, 0.15); background: transparent; color: rgba(240, 237, 230, 0.4); display: flex; align-items: flex-end; justify-content: space-between; padding-bottom: 8px; font-family: "Chivo Mono", monospace; font-size: 10.4px; letter-spacing: 0.08em; text-transform: uppercase; transition: all 0.2s ease; }
.tab:hover { background: rgba(41, 129, 224, 0.08); }
.tab.is-active { border-top-color: #2981e0; color: #e0dcd1; }
```

2g. Loop keyframes (the only motion besides hover; the page has no scroll-reveal animations):
```css
@keyframes ticker { to { transform: translateX(-50%); } }
.ticker { animation: ticker 40s linear infinite; }
@keyframes queue-build { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
.q1 { animation: queue-build 12s ease infinite; } .q2 { animation: queue-build 12s ease 2s infinite; } .q3 { animation: queue-build 12s ease 4s infinite; } .q4 { animation: queue-build 12s ease 6s infinite; } .q5 { animation: queue-build 12s ease 8s infinite; }
@keyframes thinking-dot { 0%, 80%, 100% { opacity: 0.25; } 40% { opacity: 1; } }
.dot1 { animation: thinking-dot 1.1s ease-in-out infinite; } .dot2 { animation: thinking-dot 1.1s ease-in-out 0.2s infinite; } .dot3 { animation: thinking-dot 1.1s ease-in-out 0.4s infinite; }
@keyframes chat-progress { from { width: 0; } to { width: 100%; } }
.progress { animation: chat-progress 6s linear infinite; }
@keyframes map-route { to { stroke-dashoffset: -40; } }
.route { stroke-dasharray: 6 6; animation: map-route 3s linear infinite; }
@keyframes wave-drift { to { transform: translateX(-80px); } }
.wave { animation: wave-drift 14s linear infinite; }
@keyframes blink { 50% { opacity: 0.2; } }
.blink { animation: blink 2s steps(2) infinite; }
```

2h. The accordion CSS (How-it-works steps and FAQ):
```css
.acc-body { display: grid; grid-template-rows: 0fr; opacity: 0; transition: grid-template-rows 0.4s ease, opacity 0.3s ease; }
.acc-body > div { overflow: hidden; }
.acc-body.is-open { grid-template-rows: 1fr; opacity: 1; }
```

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `relative min-h-screen bg-ink text-paper font-sans`.
- Background layer: the page background is the flat color `#151e1d` set on `html`. No external images or videos anywhere on the page; every illustration is inline SVG or CSS described below.

4. Content Wrapper:
Inside `<main>`, the sections follow in this exact order, each as a direct child of `<main>`: Hero (which contains the navigation), Problem, Intro, Difference, How, Benefits, Setup, FAQ, CTA, Footer. Every section except Hero and Footer gets the class `ruled`. Inside each section, the content container is `mx-auto max-w-[1200px] px-12 max-md:px-5`. Sections are separated with top margins, not padding: Problem `mt-16`, Intro `mt-[130px]`, Difference `mt-[129px]`, How `mt-32`, Benefits `mt-0`, Setup `mt-0`, FAQ `mt-[129px]`, CTA `mt-16`, Footer `mt-0`.

5. The Hero (`<section>` with the navigation inside):
- Container: `relative overflow-hidden bg-blue text-paper` with a fixed height `h-[648px] max-md:h-auto`.
- Animation: parent `initial="hidden" animate="show"` with `variants={{ show: { transition: { staggerChildren: 0.06 } } }}`; each child `variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } } }}`. Scroll reveal: none. Hover: `.btn-dark` glitch on the two buttons.
- Navigation (`<header>` as the first child, `mx-auto flex h-[94px] max-w-[1200px] items-center justify-between px-12 max-md:h-[70px] max-md:px-5`):
  - Logo: an `<a href="#">` with `flex items-center gap-2 text-ink` containing this exact SVG (`size-7`): `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="3"><path d="M4 28V4h24"/><path d="M11 28V11h17"/><path d="M18 28V18h10"/></svg>` followed by the wordmark "Lanternloop" (`font-display text-[22px] font-bold tracking-[-0.04em]`).
  - Right group (`flex items-center gap-4`): the language switch, a `<div role="group" aria-label="Language" class="flex items-center border border-ink/40">` with two `<button>`s: `<button data-lang="en" aria-pressed="true">EN</button>` and `<button data-lang="zh">中文</button>`, each `h-8 px-3 font-mono text-xs font-bold tracking-[0.05em] text-ink transition-colors aria-pressed:bg-ink aria-pressed:text-paper`; then the CTA `<a href="#" class="chamfer btn-dark inline-flex h-[46px] items-center bg-ink px-8 font-mono text-xs font-bold tracking-[0.05em] text-paper">Book a demo</a>` (hidden below `md`: `max-md:hidden`).
- Layout below the header: `mx-auto flex max-w-[1200px] items-start px-12 max-md:flex-col max-md:px-5`, two children each `w-1/2 max-md:w-full`.
- Content:
  - Left column (`pt-6 max-md:pt-12`):
    - Headline `<h1 class="display relative z-10 w-[980px] max-w-[calc(100vw-96px)] font-display text-[112px] font-bold leading-[0.88] text-paper max-md:w-full max-md:max-w-full max-md:text-[56px]">Put Guardrails In<br />The Agent Loop</h1>` (the headline is wider than its column on purpose and overlaps the mark; the `<br />` keeps it on two lines)
    - Paragraph (`mt-12 max-w-[600px] font-sans text-2xl font-semibold leading-[1.6] text-paper/75 max-md:mt-8 max-md:text-base`): "Catch exploitable flaws while coding agents work, steer them to a fix and confirm the patch, before anything turns into a ticket."
    - Button (`mt-12 max-md:mt-8`): `<a href="#" class="chamfer btn-dark inline-flex h-[46px] items-center bg-ink px-8 font-mono text-xs font-bold tracking-[0.05em] text-paper">Book a demo</a>`
  - Right column (`relative h-[420px] max-md:h-[220px]`): this exact SVG mark positioned `absolute right-0 top-0 h-[520px] w-[520px] text-paper/10 max-md:h-[260px] max-md:w-[260px]`: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M3 30V3h27"/><path d="M9 30V9h21"/><path d="M15 30V15h15"/><path d="M21 30V21h9"/></svg>`.
  - Ticker strip (`absolute inset-x-0 bottom-0 h-[52px] overflow-hidden border-t border-ink/20 bg-blue`): one `<div class="ticker flex h-full w-max items-center whitespace-nowrap font-mono text-[12px] uppercase tracking-[0.15em] text-ink/80">` containing these seven items, then the same seven items repeated once more (14 spans total so the 40s loop is seamless), every span `px-10` with a `·` separator span `text-ink/50` between them:
    "Autonomous agent opened 1,400 pull requests in a single week", "Prompt injection found in a popular package manager", "Coding assistant leaked secrets through a build log", "Researchers chain three agent plugins into one exploit", "Review queue at a fintech grows to 9 days", "Static scanner misses an injection that a test reproduces", "Agents now write 41% of new backend code".
- Below `md`: the header keeps the logo and the language switch (CTA hidden), columns stack, the mark shrinks to 260px.

6. The Problem (`<section class="ruled mt-16">`):
- Container: `mx-auto max-w-[1200px] px-12 max-md:px-5` with the block height arriving at about 642px on desktop.
- Animation: none on entry, no scroll reveal. Loop: the funnel tiles pulse with `queue-build` (classes `q1`–`q5`). Hover: none on cards.
- Layout: a header block (`pt-16 pb-12 max-md:pt-12`) then `grid grid-cols-3 border-t border-l border-line max-md:grid-cols-1`.
- Content:
  - Header: `<div class="badge"><X size={14} /> The problem</div>` centered (`flex justify-center`), then `<h2 class="display mt-10 font-display text-[72px] font-bold leading-[0.92] tracking-[-0.03em] max-md:text-[48px]">AI Moves Faster Than Review</h2>` (left aligned).
  - Funnel figure (`<figure>` with `row-span-2 border-r border-b border-line p-8 max-md:row-span-1`): this SVG, `viewBox="0 0 320 400"`, `w-full h-auto`, `fill="none" stroke="currentColor"`, classes `text-paper/60`: four corner brackets (`<path d="M20 30v-14h14M300 30v-14h-14M20 370v14h14M300 370v14h-14" stroke-width="1"/>`), the label `<text x="160" y="26" text-anchor="middle" font-family="Chivo Mono" font-size="11" fill="currentColor" stroke="none">PRs</text>`, the funnel outline `<path d="M96 60v96l40 56h48l40-56V60" stroke-width="1"/>`, five 24×24 tiles drawn as `<rect>` with `rx="2"` and a `</>` glyph `<text font-family="Chivo Mono" font-size="10" fill="currentColor" stroke="none">&lt;/&gt;</text>` at (108,100) `q1`, (188,100) `q2`, (148,140) `q3`, (108,180) `q4`, (188,180) `q5`; a blue bar `<rect x="60" y="240" width="88" height="22" stroke="#2981e0" fill="rgba(41,129,224,.12)"/>` and a second one at x=172, the caption `<text x="60" y="284" font-family="Chivo Mono" font-size="10" fill="#2981e0" stroke="none" letter-spacing="2">REVIEW</text>`, a dashed vertical spine `<path d="M160 60v320" stroke-dasharray="3 5" stroke-width="1"/>`, a vertical `REWORK` label `<text transform="rotate(90 262 180)" x="262" y="180" font-family="Chivo Mono" font-size="9" fill="#e5553a" stroke="none" letter-spacing="2">REWORK</text>` with a small red arrow `<path d="M250 110l-8 6 8 6" stroke="#e5553a"/>`, a chevron `<path d="M150 356l10 10 10-10" stroke="#2981e0" stroke-width="1.5"/>` and the caption `<text x="160" y="390" text-anchor="middle" font-family="Chivo Mono" font-size="11" fill="currentColor" stroke="none">SHIP</text>`.
  - Four cards (`<article class="border-r border-b border-line p-8">`), each: a top row `flex items-center justify-between font-mono text-[10.4px] uppercase tracking-[0.15em]` with the label in `text-blue` and the number in `text-paper/35`; then `<h3 class="mt-8 font-display text-[21.6px] font-bold leading-[1.05] tracking-[-0.02em]">`; then `<p class="mt-3 text-[15px] leading-[1.6] text-paper/60">`. Exact copy:
    1. "Queue" / "001" / "More Code to Read" / "Agents open pull requests faster than any team can read them, so review becomes the choke point."
    2. "Exposure" / "002" / "Attackers Use Agents Too" / "The same tooling lets bad actors find and exploit a weak endpoint in minutes instead of weeks."
    3. "Backlog" / "003" / "Findings Pile Up Unread" / "Dozens of static scanners feed a backlog that grows faster than anyone can triage it."
    4. "Noise" / "004" / "False Alarms Hide Real Ones" / "Yesterday's tools flag the wrong things, burn developer hours and train everyone to ignore alerts."

7. The Intro + Demo (`<section class="ruled mt-[130px]">`):
- Container: `mx-auto max-w-[1200px] px-12 max-md:px-5`, total height about 980px on desktop; three direct children: header, demo window, tabs block.
- Animation: none on entry. Loops: `dot1`–`dot3` thinking dots, `progress` bar. Hover: `.tab:hover` background.
- Layout: header centered (`pt-2 text-center`), then the demo window `grid grid-cols-2 max-md:grid-cols-1`, then the tabs block.
- Content:
  - Header: `<div class="badge"><Terminal size={14} /> Introducing Lanternloop</div>`, `<h2 class="display mx-auto mt-10 max-w-[760px] font-display text-[72px] font-bold leading-[0.92] tracking-[-0.03em] max-md:text-[48px]">Checks That Run Inside the Loop</h2>`, `<p class="mx-auto mt-6 max-w-[640px] text-lg leading-[1.6] text-paper/75">Lanternloop runs the moment a coding agent finishes a task. Findings go straight back to the agent while the code and the context are still in memory.</p>`.
  - Demo window (`<figure class="mt-12 border border-line bg-panel shadow-[0_24px_70px_rgba(0,0,0,0.13)]">`):
    - Title bar (`flex h-11 items-center gap-3 border-b border-line px-5 font-mono text-[11px] text-paper/50`): a `size-1.5 rounded-full bg-paper/60` dot and the text "workspace / search-api".
    - Body `grid grid-cols-2 max-md:grid-cols-1`:
      - Editor pane (`border-r border-line max-md:border-r-0 max-md:border-b`): a tab row `flex h-11 items-center justify-between border-b border-line font-mono text-[11px] text-paper/50` with a tab `h-full border-t-2 border-signal px-6 flex items-center gap-3 bg-panelalt` reading "× routes/search.ts" and a right label `pr-5` "modified"; then `<pre class="px-6 py-6 font-mono text-[12.5px] leading-[1.9] text-paper/80 max-md:overflow-x-auto max-md:px-4 max-md:text-[11px]">` (on phones the longest line, 46 characters, ends inside the pane; it never runs over the frame) with these 8 lines, each prefixed by its line number in `text-paper/35` and a 4-space gap: 12 `app.get('/search', async (req, res) => {`, 13 `  const name = req.query.name;`, 14 `  const users = await db.query(`, 15 `` `SELECT * FROM users` ``, 16 `` WHERE name = '${name}'` ``, 17 `  );`, 18 `  res.json(users.rows);`, 19 `});`; after the code a line `px-6 pb-6 font-mono text-[11px] text-mint/80` "+ Search endpoint added".
      - Agent pane (`relative flex flex-col`): a header row `flex h-11 items-center justify-between border-b border-line px-5` with a `size-6 border border-line font-mono text-[10px] flex items-center justify-center text-paper/60` box reading `>_`, the text "Agent chat" (`text-sm font-medium`), and `font-mono text-[11px] text-paper/40` "search-api"; then a `flex-1 px-5 pt-6`: a right-aligned bubble (`ml-auto max-w-[220px] border border-line bg-panelalt p-3`) with `font-mono text-[10px] text-paper/40` "You" and `text-[13px] text-paper/80` "Add a search endpoint for users."; below it (`mt-6 flex items-start gap-3`) the three dots (`flex gap-1 pt-2`, each `size-1 rounded-full bg-paper` with `dot1`/`dot2`/`dot3`) and a column with `text-[13px]` "Agent thinking…" and `font-mono text-[11px] text-paper/40` "Finishing the search endpoint"; then (`mt-6 flex gap-2 font-mono text-[10px] text-paper/40`) two chips `border border-line px-2 py-1`: "Est. cost $0.04" and "Today $0.12"; then a progress line `mt-6 h-px w-full bg-paper/10` containing `<div class="progress h-px bg-blue">`.
      - Message input (`mx-5 mb-5 mt-auto flex h-12 items-center justify-between border border-line px-4 font-mono text-[12px] text-paper/40`): the text "Message your agent…" and a `size-6 border border-line flex items-center justify-center text-paper/70` box with `<ArrowUp size={12} />`.
    - Status bar (`grid grid-cols-2 border-t border-line px-5 h-9 items-center font-mono text-[9px] uppercase tracking-[0.15em] text-paper/40`): left `<span class="flex items-center gap-2"><span class="size-1 rounded-full bg-mint"></span>Local workspace</span>`, right `<span class="text-right">Agent + Lanternloop</span>`.
  - Tabs block (`mt-6`): a row `grid grid-cols-[1fr_auto] items-end gap-8 max-md:grid-cols-1` whose first child is `<div class="grid grid-cols-4 gap-5">` with four `<button class="tab">` (the first also `is-active`), each with two spans: "01" + "Hook", "02" + "Test", "03" + "Fix", "04" + "Retest"; the second child `flex items-end gap-2`: two `size-10 border border-line flex items-center justify-center text-paper/70 transition-colors hover:bg-blue/10` buttons with `<ArrowLeft size={14} />` and `<ArrowRight size={14} />`, then `<button class="tab w-[104px] px-4" style="border-top-color:#2981e0">` with the spans "Pause" and `<Pause size={12} />`. Then (`mt-8 grid grid-cols-2 gap-16 max-md:grid-cols-1 max-md:gap-6`): left `<div class="font-mono text-[11px] uppercase tracking-[0.15em] text-blue">The loop / 01</div>` + `<h3 class="mt-4 font-display text-[32px] font-bold leading-[1.1] tracking-[-0.02em] max-md:text-2xl">The agent finishes a change. Lanternloop starts a check before anyone asks.</h3>`; right `<p class="pt-8 text-lg leading-[1.6] text-paper/75 max-md:pt-0">Lanternloop hooks the agent's completion event. The check starts on its own, without a developer remembering to run a scan.</p>`.

8. The Difference (`<section class="ruled mt-[129px]">`):
- Container: `mx-auto max-w-[1200px] px-12 max-md:px-5`, height about 980px on desktop; three direct children: header, panels figure, three-column block.
- Animation: none on entry, no loops. Hover: none.
- Layout: header `text-center pt-16`; panels `mt-12 grid grid-cols-2 max-md:grid-cols-1`; columns `mt-12 grid grid-cols-3 gap-10 max-md:grid-cols-1`.
- Content:
  - Header: `<div class="badge"><ScanSearch size={14} /> The difference</div>`, `<h2 class="display mx-auto mt-10 max-w-[840px] font-display text-[57.6px] font-bold leading-[0.95] tracking-[-0.02em] max-md:text-[40px]">Scanners read the source. Lanternloop runs the request.</h2>`, `<p class="mx-auto mt-6 max-w-[720px] text-lg leading-[1.6] text-paper/75">Static analysis lists what could go wrong in the code. Lanternloop adds evidence from the running application, separating what might happen from what did happen during a test.</p>`.
  - Panels (`<figure>`): two `<div class="border border-line p-7">` (the second with `border-t-2 border-t-blue`). Each has a `grid grid-cols-2 font-mono text-[10px] uppercase tracking-[0.15em] text-paper/40` header row: panel 1 "01 / Static analysis" + right-aligned "Source code"; panel 2 "02 / Lanternloop runtime test" + right-aligned `<span class="flex items-center justify-end gap-2"><span class="size-1.5 bg-blue"></span>Running app</span>`. Panel 1 body (`mt-10 font-mono text-[12.5px] leading-[2.2] text-paper/80`): line 12 `input = request.query`, 13 `query = buildQuery(input)`, 14 `database.execute(query)` in `text-amber` with a `<Diamond size={12} />` in `text-amber` floated right. Panel 2 body (`mt-10 flex items-center justify-center gap-6`): three `size-12 border border-paper/60 flex items-center justify-center font-mono text-sm` boxes reading `↳`, `{ }` and `!` (the third `border-signal text-signal`), separated by two `<MoveRight size={28} className="text-blue" />`, with captions underneath in `font-mono text-[10px] text-paper/60`: "Test input", "App code", "Database". Each panel ends with `mt-10 border-t border-line pt-6 flex items-start gap-4`: a `size-7 border flex items-center justify-center font-mono text-xs` box (`border-amber text-amber` reading `?`; `border-blue text-blue` reading `✓`), then `text-[15px] font-medium` "A possible weakness" / "A confirmed path" and `text-[13px] text-paper/50` "Found by reading the code." / "Observed while exercising the app.".
  - Columns: each `<div>` with `font-mono text-[11px] text-blue` number, `<h3 class="mt-4 font-display text-2xl font-bold tracking-[-0.02em]">`, `<p class="mt-4 text-[15px] leading-[1.7] text-paper/60">`:
    "01" / "Reachable, proven." / "A scanner can name a suspicious path. Lanternloop confirms the path actually executes in the running application before it reports anything."
    "02" / "Runtime context, attached." / "Static tools model how code may behave. Lanternloop watches how it behaves with the inputs, configuration and dependencies present during the test."
    "03" / "Evidence, ready to act on." / "A static finding leaves developers checking whether it matters. Lanternloop attaches the execution trace and the code location, so agents get a concrete fix."

9. How It Works (`<section class="ruled mt-32">`):
- Container: `mx-auto max-w-[1200px] px-12 max-md:px-5`, height about 887px.
- Animation: none on entry. Loop: `route` dash animation on the map polylines. Hover: step rows `hover:bg-paper/[0.03] transition-colors`.
- Layout: header `text-center pt-16`; then `mt-12 grid grid-cols-2 gap-0 border-t border-line max-md:grid-cols-1`.
- Content:
  - Header: `<div class="badge"><Cpu size={14} /> How it works</div>`, `<h2 class="display mt-10 font-display text-[56px] font-bold leading-[0.95] tracking-[-0.02em] max-md:text-[40px]">Mapped, Then Proven</h2>`, `<p class="mx-auto mt-5 max-w-[640px] text-lg text-paper/75">Lanternloop learns the shape of your application so it can test every path that matters.</p>`.
  - Steps column (`border-r border-line max-md:border-r-0`): three `<button class="block w-full border-b border-line px-5 py-7 text-left transition-colors hover:bg-paper/[0.03]" aria-expanded>`; the open one (first) has `border-l-2 border-l-blue`. Inside: `font-mono text-[10px] uppercase tracking-[0.2em]` label (`text-blue` when open, `text-paper/35` otherwise), `<h3 class="mt-2 font-display text-[32px] font-bold tracking-[-0.02em]">` (`text-paper` when open, `text-paper/35` otherwise), and an `.acc-body` (`is-open` on the open one) wrapping `<p class="pt-4 text-[15px] leading-[1.7] text-paper/60">`. Clicking a step opens it and closes the others. Copy:
    "Step 01" / "Runtime Discovery" / "Lanternloop builds a live map of the application: entry points, code paths and the sinks that touch data."
    "Step 02" / "Inline Tainting" / "Test inputs are tagged at the entry and followed through every function they reach."
    "Step 03" / "Proven Exploitability" / "A finding is reported only when a tagged input actually reaches a sink during the test."
  - Map figure (`<figure class="flex items-center justify-center p-10 max-md:p-4">`): an SVG `viewBox="0 0 420 300"` `w-full max-w-[420px]` `fill="none" stroke="currentColor"` `text-paper/60`: corner brackets at the four corners (same style as the funnel), three column labels `<text font-family="Chivo Mono" font-size="9" letter-spacing="2" fill="currentColor" stroke="none">` ENTRY (x=48,y=30), CODE PATHS (x=180,y=30), SINK (x=340,y=30); 28×28 tiles with `rx="1"` at (34,60) `≡`, (34,140) `>_` stroke blue, (34,220) `+`, (150,140) `< >`, (266,60) `< >` framed by red brackets `<path d="M258 54v-6h8M302 54v-6h-8M258 94v6h8M302 94v6h-8" stroke="#e5553a"/>`, (266,220) `>_`; a database cylinder at (340,150): `<ellipse cx="358" cy="142" rx="14" ry="5"/><path d="M344 142v16c0 3 6 5 14 5s14-2 14-5v-16"/>` stroke blue; polylines with class `route` and stroke `#2981e0`: `<polyline points="62,154 150,154"/>`, `<polyline points="178,154 220,154 220,74 266,74"/>`, `<polyline points="178,154 220,154 220,234 266,234"/>`, `<polyline points="294,74 320,74 320,150 344,150"/>`, plus grey connectors `<path d="M62 74h60v80M62 234h60v-80" stroke="currentColor" opacity=".4"/>`.

10. Benefits (`<section class="ruled">`):
- Container: `mx-auto max-w-[1200px] px-12 max-md:px-5 border-t border-line`, height about 747px.
- Animation: none on entry. Loop: funnel tiles `q1`–`q5`. Hover: none.
- Layout: `grid grid-cols-2 gap-16 items-center max-md:grid-cols-1`; below it `grid grid-cols-3 border-t border-l border-line max-md:grid-cols-1`.
- Content:
  - Left `<figure class="flex justify-center py-12">`: the same funnel SVG as section 6 (same markup) at `w-[400px]`, but every tile gets a blue check tick `<path d="M .. l3 3 5-6" stroke="#2981e0"/>` at its top-right corner and the REWORK label is omitted.
  - Right: `<div class="badge"><ShieldCheck size={14} /> Benefits</div>`, `<h2 class="display mt-8 font-display text-[56px] font-bold leading-[0.95] tracking-[-0.02em] max-md:text-[40px]">Fewer Flaws Reach the Reviewer</h2>`, `<p class="mt-6 max-w-[480px] text-lg leading-[1.6] text-paper/75">Find and fix exploitable issues while the agent is still working, in minutes rather than sprints.</p>`.
  - Row of three `<div class="border-r border-b border-line px-8 py-10 text-center">`: `<h3 class="font-display text-[32px] font-bold tracking-[-0.02em]">` + `<p class="mt-4 text-[15px] leading-[1.6] text-paper/60">`:
    "Catch More" / "Stop vulnerabilities before they reach review or production."
    "Chase Less" / "Spare developers the false positives so they stay on task."
    "Ship More" / "Teams spend their time shipping, not managing finding queues."

11. Setup (`<section class="ruled">`):
- Container: `mx-auto max-w-[1200px] px-12 max-md:px-5 border-t border-line`, height about 940px, `py-28`.
- Animation: none on entry, no loops. Hover: stack icons `text-paper/70 hover:text-paper transition-colors duration-300`.
- Layout: header `text-center`; `mt-14 grid grid-cols-3 gap-8 max-md:grid-cols-1`; note row; stack block.
- Content:
  - Header: `<div class="badge"><CornerDownRight size={14} /> Get started</div>`, `<h2 class="display mx-auto mt-10 max-w-[720px] font-display text-[64px] font-bold leading-[0.95] tracking-[-0.02em] max-md:text-[40px]">Install it where the code is written.</h2>`.
  - Three columns, each `<div class="border-t border-line pt-6">`: `font-mono text-[11px] uppercase tracking-[0.15em] text-blue` label, `<h3 class="mt-5 font-display text-[26.4px] font-bold tracking-[-0.02em]">`, `<p class="mt-4 text-[15px] leading-[1.7] text-paper/60">`:
    "01 / Install" / "Install the CLI." / "Lanternloop runs on the developer's machine, next to the application under test."
    "02 / Connect" / "Connect the coding agent." / "Point Lanternloop at the agent's completion hook so every finished task starts a check."
    "03 / Check" / "Run the first check." / "Review the first result, then let Lanternloop verify every later change through the agent workflow."
  - Note row (`mt-12 flex items-center justify-center gap-4 border-y border-line py-7 text-[15px] text-paper/60`): a `font-mono text-blue` `>_` glyph and "Need feedback outside an agent session? Developers can also start a check straight from the CLI."
  - Stack block (`mt-12 text-center`): `<h3 class="text-base font-medium">Works with your stack.</h3>` then `mt-10 grid grid-cols-4 gap-8 max-md:grid-cols-2 max-md:gap-x-4`; each group has a `font-mono text-[10px] uppercase tracking-[0.2em] text-paper/40` heading and a `mt-6 flex justify-center gap-8 max-md:gap-3` row of items, each item a column with a lucide icon (`size={24}`, `text-paper/70 transition-colors duration-300 hover:text-paper`) and a `mt-2 text-[11px] text-paper/50` caption:
    "Agents": Bot "Pilot", Sparkles "Muse", Terminal "Shell"
    "Editors & terminal": Code2 "Editor", SquareTerminal "Terminal"
    "Languages": Braces "TypeScript", FileCode "Python", Cog "Rust"
    "CI / CD": GitBranch "Git", Workflow "Pipelines", Boxes "Containers"

12. FAQ (`<section class="ruled mt-[129px]">`):
- Container: `mx-auto max-w-[1200px] px-12 max-md:px-5`, height about 621px with the answers closed.
- Animation: none on entry. Hover: rows `hover:text-paper transition-colors`. Accordion: `.acc-body` as in 2h.
- Layout: header `text-center pt-16`; list `mt-12 border-t border-line`.
- Content:
  - Header: `<div class="badge"><HelpCircle size={14} /> FAQ</div>`, `<h2 class="display mt-10 font-display text-[56px] font-bold leading-[0.95] tracking-[-0.02em] max-md:text-[40px]">Questions, answered plainly.</h2>`.
  - Six rows, each `<div class="border-b border-line">` holding `<button class="flex w-full items-center gap-6 py-6 text-left text-[21px] font-medium leading-tight text-paper/90 transition-colors hover:text-paper max-md:text-lg" aria-expanded="false">` with `font-mono text-[11px] text-blue` number, the question in a `flex-1` span and `<ChevronDown size={18} className="text-paper/60 transition-transform duration-300" />` (rotated 180° when open), then `.acc-body` → `<div><p class="pb-6 pl-12 text-[15px] leading-[1.7] text-paper/60">answer</p></div>`:
    "01" / "Does Lanternloop work with the coding agents we already use?" / "Yes. Lanternloop listens to the agent's completion hook, so any agent that exposes one can trigger a check without changing your workflow."
    "02" / "Who writes the fix for a reported finding?" / "The agent does. Lanternloop returns the finding with the execution trace and the code location, and the agent applies the change as part of the same task."
    "03" / "Is Lanternloop watching every keystroke?" / "No. Lanternloop runs only when a task finishes, or when a developer asks for a check from the CLI."
    "04" / "What happens when a fix does not hold?" / "Lanternloop re-tests the same path after the change. If the input still reaches the sink, the finding stays open and goes back to the agent."
    "05" / "Does a passing check mean the whole application is safe?" / "It means every path Lanternloop exercised during that run behaved. Coverage grows with every check, and the map shows what has and has not been tested."
    "06" / "Does Lanternloop send our code anywhere?" / "No. Checks run on the developer's machine against the local workspace. Nothing leaves the laptop."

13. The CTA (`<section class="ruled mt-16">`):
- Container: `relative overflow-hidden pt-48 pb-64 text-center max-md:pt-24 max-md:pb-32` (about 900px tall).
- Animation: none on entry. Loop: `wave` drift on the SVG group. Hover: `.btn-blue` offset shadow.
- Layout: a background SVG layer, then a centered column `relative z-10 mx-auto flex max-w-[1200px] flex-col items-center px-12`.
- Content:
  - Background (`absolute inset-0 text-blue/60`, with `style="-webkit-mask-image: radial-gradient(#151e1d 25%, transparent 60%); mask-image: radial-gradient(#151e1d 25%, transparent 60%)"` NOT applied — instead place a second layer above the SVG: `<div class="absolute inset-0" style="background: radial-gradient(#151e1d 25%, rgba(21,30,29,0) 60%)">` so the center stays dark): an SVG `viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"` `absolute inset-0 h-full w-full` `fill="none" stroke="currentColor" stroke-width="1"` whose `<g class="wave">` contains 12 horizontal sine paths of the form `M-80 Y c160 -70 320 70 480 0 s320 70 480 0 s320 70 480 0 s320 70 480 0` for Y = 300, 340, 380, 420, 460, 500, 540, 580, 620, 660, 700, 740, and 26 vertical lines `<path d="M{x} 260 v520"/>` for x = 0, 64, 128 … 1600.
  - Mark: the same nested-bracket SVG as the hero at `size-16 text-blue`.
  - Headline: `<h2 class="display mt-10 font-display text-[112px] font-bold leading-[0.88] max-md:text-[56px]">Ship With Proof</h2>`.
  - Button: `<a href="#" class="chamfer-lg btn-blue mt-14 inline-flex h-[89px] w-[498px] max-w-full items-center justify-center gap-3 bg-blue font-mono text-xl font-bold text-ink">Book a demo <CornerDownLeft size={18} /></a>`.

14. The Footer (`<footer>`):
- Container: `bg-footer pt-16 pb-40 max-md:pb-16`, inner `mx-auto max-w-[1200px] px-12 max-md:px-5` (about 429px tall).
- Animation: none. Loop: `blink` on the status dot. Hover: links `hover:text-paper transition-colors duration-200`.
- Layout: `grid grid-cols-[2fr_1fr_1fr] gap-8 max-md:grid-cols-1`, then a `mt-16 border-t border-line pt-10 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.15em] text-paper/40 max-md:flex-col max-md:gap-4`.
- Content:
  - Brand column: the logo SVG (`size-7`) + wordmark "Lanternloop" as in the navigation, then `<p class="mt-5 max-w-[220px] text-sm leading-[1.6] text-paper/50">Runtime security checks for coding agents</p>`.
  - Two link columns with `<h3 class="font-mono text-xs font-bold uppercase tracking-[0.15em] text-paper/40">` and a `mt-5 space-y-2` list of `<a class="text-[15px] text-paper/70 transition-colors duration-200 hover:text-paper">`: "Connect": Twitter, LinkedIn; "Legal": Terms of Service, Privacy Policy.
  - Bottom bar: "© 2026 Lanternloop Labs Inc. All rights reserved." and `<span class="flex items-center gap-2"><span class="blink size-1.5 rounded-full bg-mint"></span>All systems local</span>`.

15. Language (EN / 中文):
- The switch in the navigation (`role="group"`, two `<button data-lang="…">`, styles in section 5) is also the only switch on mobile; it stays visible at 390px because the CTA is hidden there.
- Default language is `en`. Store the choice in `localStorage.lang` (wrap reads and writes in try/catch) and set `<html lang>` to `en` or `zh-CN`.
- In React keep `{ lang, setLang }` in a `LangContext`; `useT()` returns `t = (s) => lang === "zh" ? ZH[s] ?? s : s`; every piece of copy, including `aria-label`s, passes through `t()`. Brand names (Lanternloop, Lanternloop Labs), platform names (Twitter, LinkedIn, TypeScript, Python, Rust, Git), code lines, numbers like "001", "$0.04", "01" and the `>_` glyph stay in English.
- The Chinese dictionary must be exactly this:
```json
{
  "Book a demo": "预约演示",
  "Put Guardrails In": "把安全护栏装进",
  "The Agent Loop": "Agent 循环",
  "Catch exploitable flaws while coding agents work, steer them to a fix and confirm the patch, before anything turns into a ticket.": "在编码 Agent 工作时发现可利用的漏洞，引导它修复并验证补丁，一切都在变成工单之前完成。",
  "Autonomous agent opened 1,400 pull requests in a single week": "自主 Agent 一周内提交了 1,400 个 PR",
  "Prompt injection found in a popular package manager": "某流行包管理器被发现提示注入漏洞",
  "Coding assistant leaked secrets through a build log": "编码助手通过构建日志泄露密钥",
  "Researchers chain three agent plugins into one exploit": "研究者把三个 Agent 插件串成一次攻击",
  "Review queue at a fintech grows to 9 days": "某金融科技公司的代码评审排队已达 9 天",
  "Static scanner misses an injection that a test reproduces": "静态扫描漏掉的注入漏洞被一次测试复现",
  "Agents now write 41% of new backend code": "41% 的新后端代码已由 Agent 编写",
  "The problem": "问题所在",
  "AI Moves Faster Than Review": "AI 跑得比评审快",
  "Queue": "队列",
  "Exposure": "暴露面",
  "Backlog": "积压",
  "Noise": "噪音",
  "More Code to Read": "要读的代码更多了",
  "Agents open pull requests faster than any team can read them, so review becomes the choke point.": "Agent 提交 PR 的速度超过任何团队的阅读速度，评审成了瓶颈。",
  "Attackers Use Agents Too": "攻击者也在用 Agent",
  "The same tooling lets bad actors find and exploit a weak endpoint in minutes instead of weeks.": "同样的工具让攻击者在几分钟内就能找到并利用薄弱接口，而不再是几周。",
  "Findings Pile Up Unread": "发现项越积越多",
  "Dozens of static scanners feed a backlog that grows faster than anyone can triage it.": "几十个静态扫描器不断制造积压，增长速度远超任何人的分诊速度。",
  "False Alarms Hide Real Ones": "误报淹没了真问题",
  "Yesterday's tools flag the wrong things, burn developer hours and train everyone to ignore alerts.": "旧工具报错对象、耗掉开发者的时间，还让所有人习惯了忽略告警。",
  "Introducing Lanternloop": "介绍 Lanternloop",
  "Checks That Run Inside the Loop": "在循环内部运行的安全检查",
  "Lanternloop runs the moment a coding agent finishes a task. Findings go straight back to the agent while the code and the context are still in memory.": "编码 Agent 一完成任务，Lanternloop 就开始检查。发现项直接返回给 Agent，此时代码和上下文都还在记忆里。",
  "modified": "已修改",
  "+ Search endpoint added": "+ 已添加搜索接口",
  "Agent chat": "Agent 对话",
  "You": "你",
  "Add a search endpoint for users.": "给用户加一个搜索接口。",
  "Agent thinking…": "Agent 思考中…",
  "Finishing the search endpoint": "正在完成搜索接口",
  "Est. cost $0.04": "预计费用 $0.04",
  "Today $0.12": "今日 $0.12",
  "Message your agent…": "给你的 Agent 发消息…",
  "Local workspace": "本地工作区",
  "Hook": "钩子",
  "Test": "测试",
  "Fix": "修复",
  "Retest": "复测",
  "Pause": "暂停",
  "Previous step": "上一步",
  "Next step": "下一步",
  "The loop / 01": "循环 / 01",
  "The agent finishes a change. Lanternloop starts a check before anyone asks.": "Agent 完成一次修改，Lanternloop 不等任何人开口就开始检查。",
  "Lanternloop hooks the agent's completion event. The check starts on its own, without a developer remembering to run a scan.": "Lanternloop 挂在 Agent 的完成事件上。检查自动开始，不需要开发者记得去跑扫描。",
  "The difference": "区别在哪",
  "Scanners read the source. Lanternloop runs the request.": "扫描器读源码，Lanternloop 真的发请求。",
  "Static analysis lists what could go wrong in the code. Lanternloop adds evidence from the running application, separating what might happen from what did happen during a test.": "静态分析列出代码里可能出错的地方；Lanternloop 补上来自运行中应用的证据，把「可能发生」和「测试中确实发生」分开。",
  "01 / Static analysis": "01 / 静态分析",
  "Source code": "源代码",
  "02 / Lanternloop runtime test": "02 / Lanternloop 运行时测试",
  "Running app": "运行中的应用",
  "Test input": "测试输入",
  "App code": "应用代码",
  "Database": "数据库",
  "A possible weakness": "一个可能的弱点",
  "Found by reading the code.": "通过阅读代码发现。",
  "A confirmed path": "一条已确认的路径",
  "Observed while exercising the app.": "在实际运行应用时观测到。",
  "Reachable, proven.": "可达，且已证明。",
  "A scanner can name a suspicious path. Lanternloop confirms the path actually executes in the running application before it reports anything.": "扫描器能指出可疑路径；Lanternloop 先确认这条路径在运行中的应用里真的会执行，然后才报告。",
  "Runtime context, attached.": "附带运行时上下文。",
  "Static tools model how code may behave. Lanternloop watches how it behaves with the inputs, configuration and dependencies present during the test.": "静态工具推测代码可能怎么跑；Lanternloop 观察它在测试时的输入、配置和依赖下实际怎么跑。",
  "Evidence, ready to act on.": "证据，可以直接处理。",
  "A static finding leaves developers checking whether it matters. Lanternloop attaches the execution trace and the code location, so agents get a concrete fix.": "静态发现项还得让开发者去确认要不要紧；Lanternloop 附上执行轨迹和代码位置，Agent 拿到的是具体的修法。",
  "How it works": "工作原理",
  "Mapped, Then Proven": "先建图，再证明",
  "Lanternloop learns the shape of your application so it can test every path that matters.": "Lanternloop 理解你应用的结构，所以能测到每一条要紧的路径。",
  "Step 01": "第 01 步",
  "Step 02": "第 02 步",
  "Step 03": "第 03 步",
  "Runtime Discovery": "运行时探测",
  "Lanternloop builds a live map of the application: entry points, code paths and the sinks that touch data.": "Lanternloop 为应用建立一张实时地图：入口、代码路径，以及触碰数据的汇点。",
  "Inline Tainting": "内联污点追踪",
  "Test inputs are tagged at the entry and followed through every function they reach.": "测试输入在入口处被打上标记，并被跟踪到它触达的每一个函数。",
  "Proven Exploitability": "已证实的可利用性",
  "A finding is reported only when a tagged input actually reaches a sink during the test.": "只有当带标记的输入在测试中真的到达汇点，才会报告一个发现项。",
  "Benefits": "收益",
  "Fewer Flaws Reach the Reviewer": "更少的漏洞走到评审这一步",
  "Find and fix exploitable issues while the agent is still working, in minutes rather than sprints.": "在 Agent 还在工作时就发现并修掉可利用的问题，用几分钟，而不是几个迭代。",
  "Catch More": "抓得更多",
  "Stop vulnerabilities before they reach review or production.": "在漏洞进入评审或生产之前拦住它。",
  "Chase Less": "追得更少",
  "Spare developers the false positives so they stay on task.": "让开发者不必追误报，专注手头的工作。",
  "Ship More": "发得更多",
  "Teams spend their time shipping, not managing finding queues.": "团队把时间花在交付上，而不是管理发现项队列。",
  "Get started": "开始使用",
  "Install it where the code is written.": "把它装在写代码的地方。",
  "01 / Install": "01 / 安装",
  "Install the CLI.": "安装命令行工具。",
  "Lanternloop runs on the developer's machine, next to the application under test.": "Lanternloop 运行在开发者的电脑上，紧挨着被测试的应用。",
  "02 / Connect": "02 / 连接",
  "Connect the coding agent.": "接上编码 Agent。",
  "Point Lanternloop at the agent's completion hook so every finished task starts a check.": "把 Lanternloop 指向 Agent 的完成钩子，每个完成的任务都会触发一次检查。",
  "03 / Check": "03 / 检查",
  "Run the first check.": "跑第一次检查。",
  "Review the first result, then let Lanternloop verify every later change through the agent workflow.": "看一眼第一次的结果，之后让 Lanternloop 通过 Agent 工作流验证每一次后续修改。",
  "Need feedback outside an agent session? Developers can also start a check straight from the CLI.": "不在 Agent 会话里也想要反馈？开发者也可以直接从命令行发起检查。",
  "Works with your stack.": "适配你的技术栈。",
  "Agents": "Agent",
  "Editors & terminal": "编辑器与终端",
  "Languages": "语言",
  "CI / CD": "CI / CD",
  "Pilot": "Pilot",
  "Muse": "Muse",
  "Shell": "Shell",
  "Editor": "编辑器",
  "Terminal": "终端",
  "Pipelines": "流水线",
  "Containers": "容器",
  "FAQ": "常见问题",
  "Questions, answered plainly.": "常见问题，直接回答。",
  "Does Lanternloop work with the coding agents we already use?": "Lanternloop 能配合我们正在用的编码 Agent 吗？",
  "Yes. Lanternloop listens to the agent's completion hook, so any agent that exposes one can trigger a check without changing your workflow.": "可以。Lanternloop 监听 Agent 的完成钩子，任何提供这个钩子的 Agent 都能触发检查，不用改你的工作流。",
  "Who writes the fix for a reported finding?": "报告的发现项由谁来修？",
  "The agent does. Lanternloop returns the finding with the execution trace and the code location, and the agent applies the change as part of the same task.": "由 Agent 修。Lanternloop 把发现项连同执行轨迹和代码位置一起返回，Agent 在同一个任务里完成修改。",
  "Is Lanternloop watching every keystroke?": "Lanternloop 会盯着每一次按键吗？",
  "No. Lanternloop runs only when a task finishes, or when a developer asks for a check from the CLI.": "不会。Lanternloop 只在任务完成时运行，或者在开发者从命令行主动发起检查时运行。",
  "What happens when a fix does not hold?": "如果修复没起作用会怎样？",
  "Lanternloop re-tests the same path after the change. If the input still reaches the sink, the finding stays open and goes back to the agent.": "修改之后 Lanternloop 会复测同一条路径。如果输入仍然能到达汇点，发现项保持打开并再次交回给 Agent。",
  "Does a passing check mean the whole application is safe?": "一次检查没问题，就代表整个应用安全吗？",
  "It means every path Lanternloop exercised during that run behaved. Coverage grows with every check, and the map shows what has and has not been tested.": "它代表这一轮 Lanternloop 跑过的每条路径都表现正常。覆盖率随每次检查增长，地图上能看到哪些测过、哪些还没测。",
  "Does Lanternloop send our code anywhere?": "Lanternloop 会把我们的代码发到别处吗？",
  "No. Checks run on the developer's machine against the local workspace. Nothing leaves the laptop.": "不会。检查在开发者的电脑上针对本地工作区运行，什么都不会离开这台电脑。",
  "Ship With Proof": "带着证据发布",
  "Runtime security checks for coding agents": "为编码 Agent 提供运行时安全检查",
  "Connect": "联系",
  "Legal": "法律",
  "Terms of Service": "服务条款",
  "Privacy Policy": "隐私政策",
  "© 2026 Lanternloop Labs Inc. All rights reserved.": "© 2026 Lanternloop Labs Inc. 保留所有权利。",
  "All systems local": "一切都在本地",
  "Lanternloop · Security checks inside the agent loop": "Lanternloop · Agent 循环内的安全检查"
}
```

16. Responsive Notes:
- Below `md` (768px): the hero columns stack, the h1 is `text-[56px]`, the navigation is 70px tall and hides the CTA (logo and language switch remain, no menu button on any width); every grid collapses to one column (the demo window stacks editor over chat; the step tabs keep four columns; the stack icon groups become two columns); section h2s drop to `text-[48px]` / `text-[40px]`; the CTA headline is `text-[56px]` and its button is `w-full`; the footer stacks and its bottom bar becomes a column.
- Respect `prefers-reduced-motion`: disable every animation and transition (rule in section 1).

17. Design Constraints (do not deviate):
- Use exactly these colors and no others: `#151e1d`, `#2981e0`, `#e0dcd1` (and its 10% / 35% / 40% / 50% / 60% / 70% / 75% / 90% opacities), `#101214`, `#15181b`, `#0a0a0a`, `#d6a24a`, `#e5553a`, `#7fe0a0`, `rgba(224,220,209,0.18)`, `rgba(224,220,209,0.14)`. Do not introduce any other accent color.
- Blue is the only accent: it appears as the hero background, badge text, active tab edges, diagram strokes and the final button. Do not use it for body text or card backgrounds.
- Do not give cards, panels, badges or buttons any border-radius; the only rounded elements are the status / thinking dots (`rounded-full`). Button shapes come from the chamfer clip-paths only.
- Do not add box-shadows beyond the demo window shadow and the two hover offset shadows; depth comes from the 1px `border-line` hairlines.
- Do not add gradients, glows, blurs or glass effects beyond the scanline overlay and the CTA radial mask.
- Do not add scroll-reveal or entrance animations to any section except the hero; the only motion is the hero entrance, the loop keyframes listed in 2g, the accordions and the hover rules.
- Headings use only Plus Jakarta Sans 700; body uses Instrument Sans 400 / 500 / 600; labels, tabs, buttons and the ticker use Chivo Mono 400 / 700. Do not use any other font or weight.
- Do not add photos, screenshots, logos of real products or any external image; every illustration is the inline SVG / CSS described above.
- Do not add sections, badges, icons or copy that are not listed above.
