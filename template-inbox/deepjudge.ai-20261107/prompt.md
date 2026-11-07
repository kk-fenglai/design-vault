Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a beige enterprise-AI site with 96px serif headlines, barcode-line graphics, a scattered-documents scroll story and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400&family=Inter:wght@400;500&family=JetBrains+Mono:wght@400&family=Noto+Serif+SC:wght@400&family=Noto+Sans+SC:wght@400;500&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Fraunces", "Noto Serif SC", ui-serif, Georgia, serif;
  --font-mono: "JetBrains Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-background: #ede9e5;
  --color-sand: #e0dbd6;
  --color-paper: #f2f0ed;
  --color-stone: #e6e0db;
  --color-ink: #1a1a1a;
  --color-coal: #242422;
  --color-muted: #808080;
  --color-violet: #9478fc;
  --color-lilac: #cbc1f1;
  --color-mist: #dbd2f4;
  --color-line: #cfc9c2;
}
html { background: #ede9e5; color: #1a1a1a; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
body { margin: 0; font-family: var(--font-sans); font-size: 16px; line-height: 1.3; letter-spacing: -0.02em; }
h1, h2 { font-weight: 400; }
.font-serif { font-optical-sizing: none; font-variation-settings: "opsz" 36, "SOFT" 0, "WONK" 0; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] h1, html[lang="zh-CN"] h2, html[lang="zh-CN"] .serif-line { line-height: 1.3 !important; }
html[lang="zh-CN"] h1, html[lang="zh-CN"] h2 { word-break: keep-all; overflow-wrap: anywhere; }
```

2. Custom CSS Effects:
Add this exact CSS (barcode rows, striped band, typing caret, scroll reveal, dashed connectors, language buttons, reduced motion):
```css
.bar-row { position: relative; display: flex; height: 177px; }
.bar-cell { position: relative; flex: 1 1 0%; }
.bar-line { position: absolute; top: 0; bottom: 0; left: 50%; transform: translateX(-50%); background: #1a1a1a; }
.bar-line.is-violet { background: #9478fc; }
.bar-line.is-tilt { transform-origin: 50% 0; }
@media (max-width: 767px) {
  .bar-row { display: block; height: 110px; }
  .bar-cell { position: absolute; top: 0; bottom: 0; left: calc(var(--i) * 100% / 41); width: calc(100% / 41); }
}
.band-row { display: flex; flex: 1 1 0%; }
.band-cell { position: relative; flex: 1 1 0%; }
.band-cell > i { position: absolute; top: 0; bottom: 0; left: 50%; transform: translateX(-50%); }
.caret { display: inline-block; width: 1px; height: 1.1em; margin-left: 2px; vertical-align: -0.2em; background: #1a1a1a; animation: blink 0.5s ease infinite; }
@keyframes blink { 50% { opacity: 0; } }
.dash-v { position: absolute; top: 0; bottom: 0; width: 0; border-left: 1px dashed #cfc9c2; }
.dash-v::before { content: ""; position: absolute; top: -3px; left: -4px; width: 7px; height: 7px; border-radius: 9999px; background: #9478fc; }
.lang-btn { white-space: nowrap; height: 24px; padding: 0 6px; border-radius: 4px; font-family: "JetBrains Mono", "Noto Sans SC", monospace; font-size: 11px; color: rgba(255,255,255,0.6); transition: color 0.2s ease, background-color 0.2s ease; }
.lang-btn[aria-pressed="true"] { background: #ede9e5; color: #1a1a1a; }
@media (prefers-reduced-motion: reduce) { .caret { animation: none; } }
```

3. Main App Structure (`App.tsx`):
- Wrap everything in a `LangProvider` (section 22) and a `<main>` with exactly these classes: `relative min-h-screen bg-background text-ink font-sans`.
- No background image or video. The page is flat `#ede9e5` until the dark part, which is `bg-coal` (`#242422`).
- No external images or videos anywhere. Every graphic is CSS lines, inline SVG or lucide icons.
- Scroll reveal used by the sections marked "Reveal": `initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -50px 0px" }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}`. Write it once as `const reveal = {...}` and spread it.
- State in `App`: `const [demoOpen, setDemoOpen] = useState(false)`. `openDemo = () => { window.scrollTo({ top: 0, behavior: "smooth" }); setDemoOpen(true); }`. Escape key closes it.

4. Content order (all direct children of `<main>`):
DemoDrawer, Nav, Overlay, Hero, PlatformIntro, Story, BuildSection, AutomateSection, DiagramSection, StatsSection, LogoRow, then a `<div className="bg-coal">` that holds Testimonials, Blog, FinalCta and Footer.

5. The Demo Drawer (`<div>`, first child of main):
- Container: `absolute inset-x-0 top-0 z-30 h-auto md:h-[931px] border-b-[125px] border-transparent bg-background bg-clip-padding pt-[86px] pb-[40px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]` (the transparent 125px bottom border keeps the beige fill off the page under the strip), with inline style `transform: demoOpen ? "translateY(0)" : "translateY(calc(-100% + 165px))"`. Only the bottom 165px (the announcement strip plus empty space under it) sit on the page while closed. Give the drawer `pointer-events-none` and its two inner blocks `pointer-events-auto`. Add `aria-hidden={!demoOpen}` on the form wrapper.
- Animation: slide only (the transform above). No reveal, no hover.
- Layout: inner wrapper `mx-auto flex max-w-[1328px] flex-col gap-10 px-4 md:h-[680px] md:flex-row md:items-start md:justify-between`.
- Content:
  - Intro `<div className="pointer-events-auto w-full md:w-[480px]">`: a `<button type="button" className="text-[16px] text-ink underline underline-offset-4">Close</button>` (calls `setDemoOpen(false)`); then `<p className="serif-line mt-8 font-serif text-[40px] leading-[1.05] tracking-[-0.04em]">See Clearfold on your own files</p>`; then `<p className="mt-4 max-w-[420px] text-[16px] leading-[1.3] tracking-[-0.02em]">Book a 30-minute walkthrough with our team. We will connect a sample of your records and show answers grounded in them.</p>`.
  - Form `<form className="pointer-events-auto w-full rounded-[8px] bg-paper p-6 md:w-[600px] md:p-8">` (onSubmit preventDefault, then close): a `grid gap-[10px] md:grid-cols-2` of these fields, each `h-[40px] w-full rounded-[4px] bg-white px-3 text-[14px] text-ink placeholder:text-muted outline-none` with `aria-label` equal to the placeholder: inputs "First name", "Last name", "Work email" (type email), "Company", "Job title", "Phone", "Website", selects "Country" (options Country, United States, United Kingdom, Germany, Switzerland, Singapore, Other) and "Firm size" (options Firm size, 1–50, 51–250, 251–1,000, 1,000+), input "How did you hear about us?"; then a full-width `<textarea>` "Message" (`mt-[10px] h-[90px] w-full rounded-[4px] bg-white p-3 text-[14px]`); then two checkbox rows `mt-3 flex items-center gap-2 text-[13px] text-ink` with `accent-[#9478fc]`: "Send me product updates", "I agree to the privacy policy"; then submit `mt-5 h-[45px] rounded-[4px] bg-background px-5 font-mono text-[12px] uppercase text-ink transition-colors duration-200 hover:text-violet`: "Request a walkthrough".
  - Announcement strip, after the inner wrapper: `<div className="pointer-events-auto absolute inset-x-0 bottom-0 flex h-[40px] items-center justify-center bg-lilac text-[13px]">` containing `<a href="#" className="underline underline-offset-2">New: Clearfold now reads scanned receipts</a>`.

6. The Navigation (`<nav>`):
- Container: `sticky top-0 z-40 h-[120px] px-4 pt-[54px] pb-[20px]` (transparent, no blur).
- Animation: none. Hover: none on links.
- Layout: pill `mx-auto grid h-[46px] max-w-[800px] grid-cols-[auto_1fr] items-center gap-[30px] rounded-[4px] bg-ink px-3 text-white`.
- Content:
  - Logo link `flex items-center gap-2`: this exact SVG (`h-[18px] w-[18px]`): `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="2" y="3" width="2" height="18" fill="currentColor"/><rect x="7" y="3" width="4" height="18" fill="currentColor"/><rect x="14" y="3" width="1.5" height="18" fill="currentColor"/><rect x="18" y="3" width="4" height="18" fill="#9478fc"/></svg>` followed by "Clearfold" (`text-[15px] tracking-[-0.03em]`).
  - Right group `flex items-center justify-end gap-3 whitespace-nowrap`:
    - Links (`hidden md:flex items-center gap-3 text-[13px]`): Platform, Security, Integrations, then three dropdown links "Customers", "Company", "Resources", each an `<a>` with a lucide `ChevronDown size={12}` after the text, wrapped in a `group relative`; the dropdown is `invisible absolute left-0 top-full z-50 mt-3 w-[180px] rounded-[4px] bg-ink p-2 opacity-0 transition-opacity duration-200 group-hover:visible group-hover:opacity-100` with links `block rounded-[4px] px-2 py-1.5 text-[13px]`: Customers → Case studies, Firm stories; Company → About, Careers; Resources → Blog, Guides.
    - Language switch `<div role="group" aria-label="Language" className="flex items-center gap-0.5">` with `<button type="button" data-lang="en" className="lang-btn">EN</button>` and `<button type="button" data-lang="zh" className="lang-btn">中文</button>` (`aria-pressed` on the active one).
    - Book demo: `<button type="button" className="hidden h-[27px] rounded-[4px] bg-white px-2 text-[13px] text-ink md:block">Book demo</button>` → `openDemo`.
    - Below `md`: `<button type="button" aria-expanded={menuOpen} className="h-[27px] rounded-[4px] bg-white px-2.5 text-[13px] text-ink md:hidden">Menu</button>`; it toggles a panel `absolute inset-x-4 top-[108px] rounded-[4px] bg-ink p-4 text-white md:hidden` listing Platform, Security, Integrations, Customers, Company, Resources (`block py-2 text-[15px]`) and a `Book demo` text button (`mt-2 text-[15px] underline`).

7. The Overlay (`<div>`):
- Container: `absolute inset-x-0 top-0 z-20 h-[101vh] bg-black/70 transition-opacity duration-500`, plus `opacity-100 pointer-events-auto` when `demoOpen`, otherwise `opacity-0 pointer-events-none`. Click closes the drawer. `aria-hidden="true"`.

8. The Hero (`<section>`):
- Container: `flex flex-col items-center px-4 pt-[60px] pb-[80px] text-center md:pb-[160px]`.
- Animation: no entrance. The two bar rows move with scroll: row A `translateX(min(30, scrollY * 0.03)px)`, row B `translateX(-min(30, scrollY * 0.03)px)` (use motion `useScroll` + `useTransform(scrollY, [0, 1000], [0, 30])` and `[0, -30]`, clamped).
- Content:
  - `<h1 className="max-w-[1100px] font-serif text-[42px] leading-none tracking-[-0.05em] md:text-[96px]">`: "Firm AI built on every file you've ever kept"
  - `<p className="mt-[28px] max-w-[540px] text-[14.5px] leading-[1.3] tracking-[-0.02em] md:text-[17px]">`: "Built on enterprise-grade search, Clearfold turns your firm's records into structured, permissioned intelligence, so audit, tax and advisory teams can build AI applications and run LLM agents and workflows."
  - Bars wrapper `mx-auto mt-[44px] w-full max-w-[1384px] px-0 md:px-[28px]` holding two `.bar-row` divs (A, then B). Each row has 41 `.bar-cell` children (`style={{ "--i": i }}`), each with one `<i className="bar-line">`:
    - width in px: row A `Math.max(1, Math.round(6 * Math.abs(Math.sin(i * 0.37 + 1.2))))`, row B `Math.max(1, Math.round(6 * Math.abs(Math.sin(i * 0.37 + 0.4))))`
    - violet (`is-violet`, width 6px): row A cells 14 and 28, row B cell 8
    - tilted (`is-tilt`): row A cell 4 → width 2px, `transform: translateX(-50%) rotate(-14deg)`; row B cell 34 → width 6px, `transform: translateX(-50%) rotate(14deg)`
    - row B starts `mt-0` directly under row A.

9. The Platform Intro (`<section>`):
- Container: `bg-background px-4 py-[80px]`, inner `mx-auto max-w-[1328px]`.
- Animation: Reveal on the heading block and on the band.
- Layout: `grid gap-4 md:grid-cols-2`.
- Content:
  - Left `<h2 className="max-w-[640px] font-serif text-[34px] leading-[1.1] tracking-[-0.04em] md:text-[64px]">`: "The only AI layer that has read every file your firm keeps"
  - Right `<div className="md:justify-self-end md:w-[330px]">`: a meta row `flex items-center justify-between font-mono text-[12px] uppercase` with `<h3 className="font-mono text-[12px] leading-[0.9] tracking-[-0.02em] uppercase"><span className="mr-2 inline-block size-[6px] rounded-full bg-violet"></span>What we are</h3>` and `<span className="text-muted">Est. 2021</span>`; then `<p className="mt-4 text-[14px] leading-[1.3]">`: "Started by former search-infrastructure engineers and Big Four veterans, Clearfold changes how firms reach and reuse what they know, opening every ledger, memo and workpaper to improve the whole practice."
  - Band `relative mt-16 aspect-[3.66/1] w-full flex flex-col` (mobile `aspect-[2.2/1]`): 3 `.band-row`s × 96 `.band-cell`s; cell i in row r holds `<i>` with: `k = (i * 7 + r * 3) % 9`; `k === 0` → `#9478fc`, width 3px; else `k % 2 === 0` → `#cbc1f1`, width `1 + ((i + r) % 3)` px; else `#e0dbd6`, width 2px.
  - Search pill centered on the band: `absolute left-1/2 top-1/2 flex h-[56px] w-[90%] max-w-[660px] -translate-x-1/2 -translate-y-1/2 items-center justify-between rounded-full bg-white pl-6 pr-3 shadow-[0_0_0_10px_#f4f2ef]`; left text `text-[14px]` typing "Which clients are exposed to the new lease rules?" at 55ms per character once in view, followed by `<span className="caret" />`; right button `h-[24px] rounded-full bg-ink px-4 font-mono text-[10px] uppercase text-white`: "Search".

10. The Story (`<div>`, a 3083px track):
- Container: `relative px-4 md:h-[3083px] md:px-0`. Every stage below is `relative` on mobile and `md:absolute md:inset-x-0` with the given `md:top-[…]` and `md:h-[…]`.
- Animation: Reveal on stage A heading, stage D heading/paragraph/pill and the stage G card. Stage B chips drift: with `useScroll({ target: stageB, offset: ["start end", "end start"] })`, each chip translates by `(dx, dy) × progress`.
- Stage A `<div className="flex h-[520px] flex-col items-center justify-center text-center md:top-0 md:h-[865px]">` (z-10): `<h2 className="max-w-[640px] font-serif text-[34px] leading-[1.1] tracking-[-0.04em] md:text-[64px]">`: "Your firm's knowledge is its sharpest asset"; `<p className="mt-4 text-[16px]">`: "Yet it sits in forty different places".
- Stage B `<div className="h-[560px] md:top-[95px] md:h-[900px]">` (z-0, `pointer-events-none`):
  - `<svg viewBox="0 0 1440 900" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" fill="none" stroke="#cfc9c2" strokeWidth="1" strokeDasharray="3 5">` with paths `M200 80 C300 200 420 300 520 380`, `M110 380 C230 410 360 440 470 450`, `M380 650 C440 610 500 585 560 560`, `M1080 110 C1020 220 970 310 920 380`, `M1180 470 C1100 465 1030 460 970 455`, `M1000 720 C950 650 910 600 880 560`, `M780 40 C760 140 735 230 720 300`.
  - Seven chips, `absolute`, positioned with `left`/`top` percentages: chip box `rounded-[4px] bg-paper px-2 py-1.5 font-mono text-[11px] uppercase text-ink/70`; image chips add `rounded-[8px] p-2` and show the label above an `<img>` (`mt-1.5 h-[44px] w-[64px]`, `alt=""`) using this exact data URI: `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 44'%3E%3Crect width='64' height='44' rx='3' fill='%23ffffff'/%3E%3Cg fill='%231a1a1a'%3E%3Crect x='7' y='8' width='1' height='28'/%3E%3Crect x='11' y='8' width='3' height='28'/%3E%3Crect x='17' y='8' width='1' height='28'/%3E%3Crect x='21' y='8' width='2' height='28'/%3E%3Crect x='26' y='8' width='1' height='28'/%3E%3Crect x='30' y='8' width='3' height='28'/%3E%3Crect x='36' y='8' width='1' height='28'/%3E%3Crect x='40' y='8' width='2' height='28'/%3E%3Crect x='45' y='8' width='3' height='28'/%3E%3Crect x='51' y='8' width='1' height='28'/%3E%3Crect x='55' y='8' width='2' height='28'/%3E%3C/g%3E%3C/svg%3E`.
    - "Workpapers" (image) left 12%, top 4%, dx 60, dy 50
    - "ERP" (image) left 4%, top 40%, dx 70, dy 10
    - "CRM" (text, a `<p>`) left 24%, top 70%, dx 40, dy -40
    - "SharePoint" (image) left 72%, top 8%, dx -60, dy 50
    - "Tax engine" (image) left 80%, top 50%, dx -70, dy -10
    - "Email" (text, a `<p>`) left 66%, top 78%, dx -40, dy -50
    - "Drive" (text, a `<p>`) left 52%, top 2%, dx -10, dy 60
- Stage C `<div className="h-[100px] md:top-[410px] md:h-[450px]">` with `<span className="dash-v left-1/2" />`.
- Stage D `<section className="flex h-auto flex-col items-center justify-center py-16 text-center md:top-[995px] md:h-[900px] md:py-0">` (z-10): `<h2 className="max-w-[640px] font-serif text-[34px] leading-[1.1] tracking-[-0.04em] md:text-[64px]">`: "Ask the way you think and find everything"; `<p className="mt-5 max-w-[520px] text-[14px] leading-[1.3]">`: "Give every team grounded answers in seconds instead of hours. Clearfold Knowledge Search indexes and understands your records wherever they live, with one place to ask across all of them. No heavy rollout, no data migration, just fast and governed search from day one."; then pill `mt-10 flex h-[48px] w-full max-w-[340px] items-center rounded-full bg-white px-5 text-[13px] text-muted shadow-[0_0_0_10px_#f4f2ef]`: "Ask the way you think".
- Stages E and F (`hidden md:block`): `md:top-[1085px] md:h-[450px]` with `<span className="dash-v left-[25%]" />`, and `md:top-[1535px] md:h-[450px]` with `<span className="dash-v left-[75%]" />`.
- Stage G `<div className="py-10 md:top-[2165px] md:h-[630px] md:py-0">`: `<span className="dash-v left-1/2 hidden md:block" />` and a card `relative mx-auto w-full max-w-[620px] rounded-[8px] bg-white p-6 text-left md:mt-[100px] md:p-8`:
  - `font-mono text-[11px] uppercase text-muted`: "Answer · 3 sources"
  - `mt-4 text-[17px] leading-[1.4]`: "Seven clients hold leases that fall under the revised standard." `<sup className="text-violet">1</sup>` " Northwind & Co and Strand carry the largest balances" `<sup className="text-violet">2</sup>` ", and both renew inside the next two quarters." `<sup className="text-violet">3</sup>`
  - `mt-6 flex flex-col items-start gap-2 sm:flex-row sm:flex-wrap`: three chips `rounded-[4px] bg-paper px-2 py-1 font-mono text-[11px] text-ink/70`: "1 · FY24_close_memo.pdf", "2 · Lease_schedule.xlsx", "3 · Client_email_0312.eml".
- Stage H `<div className="h-[100px] md:top-[2885px] md:h-[450px]">` with `<span className="dash-v left-1/2" />`.

11. The Build Section (`<section>`):
- Container: `px-4 py-[80px] text-center`.
- Animation: Reveal on the small line, heading, paragraph and each card (cards stagger 0.08s).
- Content: `relative mx-auto h-[100px] w-px md:h-[200px]` holding `<span className="dash-v left-0" />`; `<p className="mx-auto max-w-[210px] text-[14px] leading-[1.3]">`: "Finding the right record is where every engagement begins"; a second `relative mx-auto h-[100px] w-px md:h-[200px]` connector; `<h2 className="mx-auto max-w-[640px] font-serif text-[34px] leading-[1.1] tracking-[-0.04em] md:text-[64px]">`: "Build, run and orchestrate AI agents grounded in your data"; `<p className="mx-auto mt-4 max-w-[400px] text-[13px] leading-[1.3]">`: "Give your AI apps and agents workflows that work the way your teams do and know what your firm knows."
- Cards: `mx-auto mt-16 max-w-[1328px] border-t border-line pt-10 md:mt-[120px]`, row `flex flex-col gap-4 md:flex-row md:gap-[40px]`, five cards `relative flex-1 rounded-[8px] bg-white p-5 text-left md:h-[190px]`, each with a 12px tick above (`absolute -top-[52px] left-1/2 hidden h-3 w-px bg-line md:block`), then the document thumbnail `<img className="mb-4 h-[22px] w-[32px]" alt="">` using the same data URI as the story chips (section 10), title `<p className="text-[14px] text-ink">` and description `<p className="mt-2 text-[13px] leading-[1.3] text-muted">`:
  - "Variance Explainer" — "Explain every swing above threshold between two periods, with the source entries attached."
  - "Engagement Q&A" — "Ask questions about a client folder, a binder or any set of files and get cited answers."
  - "Client Overview" — "Build a timeline of every event tied to the records of a chosen client or engagement."
  - "Policy Checker" — "Compare a draft against firm methodology and flag the paragraphs that need review."
  - "Fee Benchmark" — "Set a new quote against past engagements of similar size, scope and industry."

12. The Automate Section (`<section>`):
- Container: `px-4 py-[80px] md:py-[160px]`, inner `mx-auto grid max-w-[1328px] items-center gap-12 md:grid-cols-[1fr_1fr]`.
- Animation: Reveal on both columns.
- Left: `<h2 className="max-w-[600px] font-serif text-[34px] leading-[1.1] tracking-[-0.04em] md:text-[64px]">`: "Automate the close, the audit and everything between"; `<p className="mt-5 max-w-[540px] text-[14px] leading-[1.3]">`: "Clearfold AI Workflows let you build, deploy, orchestrate and govern AI agents that pay back. Model-agnostic agentic reasoning carries out multi-step tasks, pulling data from many sources and acting with full transparency and precision."
- Right: `grid grid-cols-2 gap-3`; five faded cards `rounded-[8px] bg-paper p-4 opacity-40` (`h-[130px]`) and one highlighted card in second position `rounded-[8px] bg-lilac p-4 ring-4 ring-mist h-[130px]`:
  1. faded: `text-[18px] text-ink/60` "Engagement Letter Review" + `mt-2 text-[12px] text-muted` "Check scope, fees and terms against firm policy"
  2. highlighted: top row `flex justify-between` with `text-[18px] leading-[1.1]` "My Custom AI Workflow" and `text-[11px] text-ink/60` "Edit"; bottom row `mt-6 flex justify-between text-[12px]` with "Input" over `text-[10px] text-ink/60` "String [ ]" and "Results" over `text-[10px] text-ink/60` "URL [ ]" (right aligned)
  3. faded: `font-mono text-[10px] uppercase text-muted` "Documents", `mt-2 text-[18px] text-ink/60` "Summarize a Client File", `mt-3 flex items-center gap-2 text-[12px] text-muted` with a `size-5 rounded-full bg-sand` dot and "Priya Natarajan"
  4. faded: `text-[18px] text-ink/60` "Draft a Close Checklist"
  5. faded: `font-mono text-[10px] uppercase text-muted` "Ledger", `mt-2 text-[18px] text-ink/60` "Reconcile Intercompany"
  6. faded: `text-[18px] text-ink/60` "Benchmark a Fee Quote"

13. The Diagram Section (`<section>`):
- Container: `px-4 pb-[120px] text-center`.
- Animation: Reveal on the heading and on the diagram.
- Content: `<h2 className="mx-auto max-w-[620px] font-serif text-[34px] leading-[1.1] tracking-[-0.04em] md:text-[64px]">`: "One platform for your whole AI plan".
- Diagram `relative mx-auto mt-10 w-full max-w-[424px]`, captions sit `md:absolute md:left-[calc(100%+24px)] md:w-[200px] border-l border-line pl-3 text-left text-[12px] leading-[1.3] text-muted`:
  - Top row `grid grid-cols-3 gap-1`: three tiles `rounded-[4px] bg-white p-1.5 pb-2 text-[12px]` each with an icon box `flex h-[56px] items-center justify-center rounded-[4px] bg-stone` and label below `mt-2`: lucide `Users size={16}` "Users", `LayoutGrid size={16}` "Apps & Agents", `Code2 size={16}` "Developers".
  - Connector `mx-auto h-8 w-[70%] border-x border-b border-dashed border-line`, then `mx-auto h-6 w-px border-l border-dashed border-line`.
  - Core `rounded-[4px] bg-lilac p-1.5`: header `flex items-center justify-center gap-2 py-3 text-[15px]` with the logo SVG (section 6, `h-[16px] w-[16px]`, text color ink) and "Clearfold"; row `grid grid-cols-3 gap-1` of three `rounded-[4px] bg-violet py-3 text-[12px] text-ink` tiles "Search UI", "AI Workflows", "Workflow Builder"; then two full-width `mt-1 rounded-[4px] bg-violet py-3 text-[12px]` bars "Clearfold Knowledge Index" and "Security & Governance". Captions beside: "Transparent, grounded and customizable AI automation" (top 64px), "Fast, accurate and compliant access to all your data" (top 128px), "Built-in ethical walls and access controls" (top 176px), each `md:top-[…]` relative to the core.
  - Connector `mx-auto h-6 w-px border-l border-dashed border-line`, then `mx-auto h-8 w-[70%] border-x border-t border-dashed border-line`.
  - Sources tile `relative rounded-[4px] bg-white p-1.5 pb-2 text-[12px]`: inner `grid grid-cols-7 gap-y-3 rounded-[4px] bg-stone px-4 py-4 text-ink/70` of 14 lucide icons `size={16}` (Database, FileText, Mail, Cloud, Folder, Sheet, Calendar, MessageSquare, HardDrive, Server, Archive, BookOpen, Receipt, Table), label "Data Sources" below `mt-2`; caption "Out-of-the-box integrations" beside it (top 24px).

14. The Stats Section (`<section>`):
- Container: `px-4 pb-[120px]`, inner `mx-auto max-w-[1328px]`.
- Animation: Reveal on the line; cards use `initial={{ opacity: 0, y: 40 }}` with the same whileInView/transition and `delay: index * 0.08`.
- Content: `<p className="serif-line max-w-[600px] font-serif text-[30px] leading-[1.1] tracking-[-0.03em] md:text-[40px]">`: "Trusted by accountants at leading firms and in-house finance teams"; grid `mt-14 grid gap-2 md:grid-cols-5`; five cards `flex h-[150px] flex-col justify-between rounded-[4px] bg-stone p-4 md:h-[188px]` with value `font-serif text-[64px] leading-none tracking-[-0.04em]` (unit in `<sup className="ml-1 align-top font-sans text-[13px] tracking-normal">`) and caption `max-w-[180px] text-[12px] leading-[1.3]`:
  - "+72" sup "h" — "Saved per accountant per year on search"
  - "+88" sup "%" — "Adoption within the first quarter"
  - "+31" — "Questions per user per day across 10+ workflows"
  - "+5x" sup "ROI" — "In the first twelve months"
  - "94" sup "%" — "Say answers arrive faster than with legacy tools"

15. The Logo Row (`<section>`):
- Container: `overflow-hidden px-4 pb-[110px] text-center`.
- Animation: none.
- Content: `<p className="text-[12px]">`: "Chosen by audit and advisory teams worldwide"; row `mx-auto mt-10 flex max-w-[1408px] items-center justify-between gap-10 whitespace-nowrap text-ink` with seven text wordmarks: "Northwind & Co" (`font-serif text-[26px]`), "LEDGERA" (`text-[24px] font-medium tracking-[0.2em]`), "Harrow Bell" (`text-[26px] tracking-[-0.03em]`), "OAKMONT LLP" (`bg-ink px-2 py-0.5 font-mono text-[15px] text-background`), "Fairhaven" (`font-serif text-[26px] italic`), "KITE & MASON" (`text-[20px] font-medium tracking-[0.3em]`), "Strand" (`font-serif text-[28px]`). On mobile the row scrolls horizontally (`overflow-x-auto`).

16. The Testimonials (`<section>`, inside `bg-coal`):
- Container: `px-4 pt-[100px] pb-[120px] text-center text-background`.
- Animation: Reveal on the heading and on each card.
- Content: `<h2 className="mx-auto max-w-[620px] font-serif text-[34px] leading-[1.1] tracking-[-0.04em] text-background md:text-[64px]">`: "What partners say about Clearfold"; a `mx-auto mt-10 flex max-w-[416px] flex-col gap-6`; three cards `flex min-h-[386px] flex-col rounded-[4px] bg-stone p-6 text-left text-ink`: `<h3 className="font-mono text-[12px] leading-[0.9] tracking-[-0.02em] uppercase">` firm, quote `mt-10 text-[15px] leading-[1.3]`, footer `mt-auto flex items-center gap-3` with a `flex size-[52px] items-center justify-center rounded-[4px] bg-lilac font-serif text-[18px]` initials square, name `text-[12px]` over role `text-[12px] text-muted`; the first card ends with a `ml-auto flex size-11 items-center justify-center rounded-full bg-white` button holding lucide `ArrowRight size={16}` (`aria-label="Read the story"`):
  - "Harrow Bell" — "“Within one quarter, more than 80% of our audit staff were using it every day. Nothing else we have rolled out has come close to that level of pull.”" — "ML", "Marta Lindqvist", "Partner, Assurance at Harrow Bell"
  - "Oakmont LLP" — "“We stopped exporting files into yet another tool. The knowledge is already there, permissioned and current, and every workflow we build sits on top of it. That changed what our tax team thinks is possible in a busy season.”" — "DO", "Daniel Okafor", "Chief Innovation Officer at Oakmont LLP"
  - "Fairhaven" — "“Our standards for client confidentiality are strict. Clearfold let us put firm knowledge to work in bespoke workflows without loosening any of them, and that is what our clients expect from us.”" — "SB", "Sofia Brandt", "Head of Digital at Fairhaven"

17. The Blog (`<section>`, inside `bg-coal`):
- Container: `px-4 pb-[120px]`, inner `mx-auto max-w-[1328px]`.
- Animation: Reveal on the header row and each card (stagger 0.08s).
- Header: `flex items-end justify-between gap-6`: `<h2 className="font-serif text-[34px] leading-[1.1] tracking-[-0.04em] text-background md:text-[64px]">`: "Notes from the ledger"; button `h-[45px] shrink-0 rounded-[4px] bg-background px-5 font-mono text-[12px] uppercase text-ink transition-colors duration-200 hover:text-violet`: "View all".
- Cards: `mt-10 grid gap-6 md:grid-cols-3`; each `<a href="#" className="flex min-h-[488px] flex-col rounded-[8px] p-4">` with a cover `flex aspect-[1.65/1] items-center justify-center rounded-[4px] px-8 text-center font-serif text-[24px] leading-[1.1] tracking-[-0.03em]`, excerpt `mt-4 px-3 text-[14px] leading-[1.3]`, author `mt-auto px-3 pb-1 text-[11px]`: "Clearfold Team".
  - card `bg-stone`, cover `bg-[#c9bfb3]`: "Clearfold + Ledgera: Firm Knowledge Inside Every Engagement" — "Clearfold and Ledgera connect your team's know-how directly to AI-assisted engagement work."
  - card `bg-lilac`, cover `bg-violet`: "Cross-Client Insight: Taking Firm Search from Lookup to Review-Ready Answers" — "We are launching Insight Mode, a new way to search across every engagement and get structured analysis grounded in your own records."
  - card `bg-white`, cover `bg-[#ededed]`: "Agents Need Context, Not Magic." — "An agent is only as good as what it can read. Here is how Clearfold gives AI systems governed access to firm records without custom integration work."

18. The Final CTA (`<section>`, inside `bg-coal`):
- Container: `px-4 pb-[180px] text-center text-background`.
- Animation: Reveal on the whole block.
- Content: `<p className="font-mono text-[12px] uppercase text-muted">`: "Get started"; `<h2 className="mx-auto mt-4 max-w-[640px] font-serif text-[44px] leading-[1] tracking-[-0.05em] text-background md:text-[96px]">`: "Past search, into understanding."; buttons `mt-8 flex flex-col items-center justify-center gap-2 sm:flex-row`: `h-[45px] rounded-[4px] bg-black px-5 font-mono text-[12px] uppercase text-white transition-colors duration-200 hover:text-lilac`: "Explore the platform" and `flex h-[45px] items-center gap-2 rounded-[4px] bg-background px-5 font-mono text-[12px] uppercase text-ink transition-colors duration-200 hover:text-violet`: "Book a demo" + the logo SVG (`h-[14px] w-[14px]`) → `openDemo`.

19. The Footer (`<footer>`, inside `bg-coal`):
- Container: `px-5 pb-5`, card `mx-auto flex min-h-[392px] max-w-[1400px] flex-col rounded-[8px] bg-stone p-6 text-ink md:p-9`.
- Animation: Reveal on the card.
- Layout: top `flex flex-col gap-10 md:flex-row md:justify-between`; bottom `mt-auto flex flex-col gap-3 pt-16 text-[12px] text-muted md:flex-row md:justify-between`.
- Content:
  - Wordmark `flex items-center gap-3`: the logo SVG `h-[36px] w-[36px]` + "Clearfold" (`text-[30px] tracking-[-0.04em]`).
  - Columns `grid grid-cols-3 gap-6 md:gap-[110px]`, heading `font-mono text-[12px] leading-[0.9] uppercase text-muted`, links `mt-5 flex flex-col gap-2 text-[13px]`: Explore → Platform, Integrations, Customers, Security, About; Learn → Blog, News, Guides; Connect → Newsletter (followed by `ml-2 rounded-full bg-violet px-2 py-0.5 font-mono text-[10px] uppercase text-white` "New"), Careers, Press Kit, LinkedIn, Bluesky, X.
  - Bottom: "© 2026 Clearfold Inc. All rights reserved." and `flex flex-wrap gap-x-6 gap-y-1 md:gap-x-8`: Terms of Service, Privacy Policy, Cookie Settings.

20. Responsive Notes:
- Below `md`: nav links and Book demo hide, the pill keeps logo, EN / 中文 and the "Menu" button; the drawer intro and form stack; every grid becomes one column; h1 is 42px, h2 34px; story stages stack in normal flow (E and F hidden, connectors 100px); the bar rows switch to the absolute-cell layout in section 2 and are 110px tall.
- Respect `prefers-reduced-motion`: skip the typing (show the full query) and the bar / chip scroll shifts.

21. Hover summary: primary beige buttons change text to `#9478fc`, the black button to `#cbc1f1`, 200ms color transition. No hover on nav links, cards, stats or blog cards.

22. Language (EN / 中文):
- Default language is English. `type Lang = "en" | "zh"`. `LangContext` holds `{ lang, setLang }`; initial value reads `localStorage.lang` inside try/catch (`"zh"` → zh, else en); `setLang` writes `localStorage.lang` in try/catch and sets `document.documentElement.lang` to `en` or `zh-CN`.
- `useT()` returns `t = (s) => lang === "zh" ? ZH[s] ?? s : s`. Every visible string, `aria-label` and placeholder goes through `t()`. Module-level copy arrays are functions of `t`. Brand and person names (Clearfold, Ledgera, Northwind & Co, Strand, Harrow Bell, Oakmont LLP, Fairhaven, Kite & Mason, Marta Lindqvist, Daniel Okafor, Sofia Brandt, Priya Natarajan), file names and platform names (SharePoint, ERP, CRM, LinkedIn, Bluesky, X) stay English.
- The switch lives in the nav pill (section 6) and is visible at every width; buttons use `.lang-btn` with `aria-pressed`.
- The Chinese dictionary must be exactly this:
```json
{
  "Clearfold · AI built on everything your firm knows": "Clearfold · 建在事务所全部知识之上的 AI",
  "Close": "关闭",
  "See Clearfold on your own files": "用你自己的文件看 Clearfold",
  "Book a 30-minute walkthrough with our team. We will connect a sample of your records and show answers grounded in them.": "预约 30 分钟的演示。我们会接入你的一部分档案，现场给出有出处的答案。",
  "First name": "名",
  "Last name": "姓",
  "Work email": "工作邮箱",
  "Company": "公司",
  "Job title": "职位",
  "Phone": "电话",
  "Website": "网站",
  "Country": "国家 / 地区",
  "United States": "美国",
  "United Kingdom": "英国",
  "Germany": "德国",
  "Switzerland": "瑞士",
  "Singapore": "新加坡",
  "Other": "其他",
  "Firm size": "事务所规模",
  "How did you hear about us?": "你从哪里知道我们？",
  "Message": "留言",
  "Send me product updates": "给我发送产品动态",
  "I agree to the privacy policy": "我同意隐私政策",
  "Request a walkthrough": "预约演示",
  "New: Clearfold now reads scanned receipts": "新功能：Clearfold 现在能读扫描版票据",
  "Platform": "平台",
  "Security": "安全",
  "Integrations": "集成",
  "Customers": "客户",
  "Resources": "资源",
  "Case studies": "案例",
  "Firm stories": "事务所故事",
  "About": "关于我们",
  "Careers": "招聘",
  "Blog": "博客",
  "Guides": "指南",
  "Language": "语言",
  "Book demo": "预约演示",
  "Menu": "菜单",
  "Firm AI built on every file you've ever kept": "事务所 AI，从你存过的每份文件出发",
  "Built on enterprise-grade search, Clearfold turns your firm's records into structured, permissioned intelligence, so audit, tax and advisory teams can build AI applications and run LLM agents and workflows.": "Clearfold 以企业级搜索为底座，把事务所的档案变成结构化、有权限管控的知识，让审计、税务和咨询团队在上面搭建 AI 应用，运行大模型智能体和工作流。",
  "The only AI layer that has read every file your firm keeps": "唯一读过你事务所，每一份文件的 AI 层",
  "What we are": "我们是谁",
  "Est. 2021": "创立于 2021",
  "Started by former search-infrastructure engineers and Big Four veterans, Clearfold changes how firms reach and reuse what they know, opening every ledger, memo and workpaper to improve the whole practice.": "Clearfold 由搜索基础设施工程师和四大会计师事务所的老将创立，改变事务所查找和复用已有知识的方式：每一本账、每一份备忘录和底稿都能派上用场，带动整个业务。",
  "Which clients are exposed to the new lease rules?": "哪些客户会受新租赁准则影响？",
  "Search": "搜索",
  "Your firm's knowledge is its sharpest asset": "事务所的知识，是它最锋利的资产",
  "Yet it sits in forty different places": "可它散落在四十个不同的地方",
  "Workpapers": "底稿",
  "Tax engine": "税务引擎",
  "Email": "邮件",
  "Drive": "网盘",
  "Ask the way you think and find everything": "怎么想就怎么问，什么都找得到",
  "Give every team grounded answers in seconds instead of hours. Clearfold Knowledge Search indexes and understands your records wherever they live, with one place to ask across all of them. No heavy rollout, no data migration, just fast and governed search from day one.": "让每个团队在几秒内拿到有出处的答案，而不是花上几个小时。Clearfold 知识搜索为散落各处的档案建索引、读懂内容，一个入口问遍所有资料。无需繁重部署，无需迁移数据，第一天就能用上快速、合规的搜索。",
  "Ask the way you think": "怎么想就怎么问",
  "Answer · 3 sources": "答案 · 3 个出处",
  "Seven clients hold leases that fall under the revised standard.": "有七家客户的租赁适用修订后的准则。",
  "Northwind & Co and Strand carry the largest balances": "Northwind & Co 和 Strand 的余额最大",
  ", and both renew inside the next two quarters.": "，两家都会在未来两个季度内续约。",
  "Finding the right record is where every engagement begins": "找到对的档案，是每个项目的起点",
  "Build, run and orchestrate AI agents grounded in your data": "基于你的数据，搭建、运行、编排 AI 智能体",
  "Give your AI apps and agents workflows that work the way your teams do and know what your firm knows.": "让 AI 应用和智能体按团队的方式干活，并且知道事务所知道的一切。",
  "Variance Explainer": "差异解读",
  "Explain every swing above threshold between two periods, with the source entries attached.": "解释两期之间所有超过阈值的波动，并附上原始分录。",
  "Engagement Q&A": "项目问答",
  "Ask questions about a client folder, a binder or any set of files and get cited answers.": "就一个客户文件夹、一套卷宗或任意文件提问，得到带引用的答案。",
  "Client Overview": "客户概览",
  "Build a timeline of every event tied to the records of a chosen client or engagement.": "为选定客户或项目的档案整理出完整的事件时间线。",
  "Policy Checker": "政策核对",
  "Compare a draft against firm methodology and flag the paragraphs that need review.": "把草稿与事务所方法论对照，标出需要复核的段落。",
  "Fee Benchmark": "报价对标",
  "Set a new quote against past engagements of similar size, scope and industry.": "把新报价与规模、范围、行业相近的过往项目对比。",
  "Automate the close, the audit and everything between": "结账、审计，以及中间的一切，都交给自动化",
  "Clearfold AI Workflows let you build, deploy, orchestrate and govern AI agents that pay back. Model-agnostic agentic reasoning carries out multi-step tasks, pulling data from many sources and acting with full transparency and precision.": "Clearfold AI 工作流让你搭建、部署、编排并管控真正有回报的 AI 智能体。与模型无关的智能体推理能完成多步骤任务，从多个来源调取数据并采取行动，全程透明、准确。",
  "Engagement Letter Review": "业务约定书审阅",
  "Check scope, fees and terms against firm policy": "按事务所政策核对范围、收费和条款",
  "My Custom AI Workflow": "我的自定义 AI 工作流",
  "Edit": "编辑",
  "Input": "输入",
  "Results": "结果",
  "Documents": "文档",
  "Summarize a Client File": "总结客户档案",
  "Draft a Close Checklist": "起草结账清单",
  "Ledger": "账簿",
  "Reconcile Intercompany": "核对关联往来",
  "Benchmark a Fee Quote": "对标一份报价",
  "One platform for your whole AI plan": "一个平台，承载你全部的 AI 计划",
  "Users": "用户",
  "Apps & Agents": "应用与智能体",
  "Developers": "开发者",
  "Search UI": "搜索界面",
  "AI Workflows": "AI 工作流",
  "Workflow Builder": "工作流搭建器",
  "Clearfold Knowledge Index": "Clearfold 知识索引",
  "Security & Governance": "安全与治理",
  "Transparent, grounded and customizable AI automation": "透明、有出处、可定制的 AI 自动化",
  "Fast, accurate and compliant access to all your data": "快速、准确、合规地访问全部数据",
  "Built-in ethical walls and access controls": "内置信息隔离墙和访问控制",
  "Data Sources": "数据源",
  "Out-of-the-box integrations": "开箱即用的集成",
  "Trusted by accountants at leading firms and in-house finance teams": "深受领先事务所会计师和企业财务团队信赖",
  "h": "小时",
  "Saved per accountant per year on search": "每位会计师每年节省的搜索时间",
  "Adoption within the first quarter": "首个季度内的使用率",
  "Questions per user per day across 10+ workflows": "每人每天在 10 多个工作流里提出的问题数",
  "In the first twelve months": "上线头十二个月",
  "Say answers arrive faster than with legacy tools": "认为比旧工具更快拿到答案",
  "Chosen by audit and advisory teams worldwide": "全球审计与咨询团队的选择",
  "What partners say about Clearfold": "合伙人怎么评价 Clearfold",
  "“Within one quarter, more than 80% of our audit staff were using it every day. Nothing else we have rolled out has come close to that level of pull.”": "“一个季度之内，八成以上的审计人员每天都在用。我们推过的其他工具，没有一个能做到这么受欢迎。”",
  "Partner, Assurance at Harrow Bell": "Harrow Bell 鉴证业务合伙人",
  "Read the story": "阅读案例",
  "“We stopped exporting files into yet another tool. The knowledge is already there, permissioned and current, and every workflow we build sits on top of it. That changed what our tax team thinks is possible in a busy season.”": "“我们再也不用把文件导进又一个新工具了。知识本来就在那里，权限清楚、随时最新，我们搭的每个工作流都建在它上面。这改变了税务团队对旺季的想象。”",
  "Chief Innovation Officer at Oakmont LLP": "Oakmont LLP 首席创新官",
  "“Our standards for client confidentiality are strict. Clearfold let us put firm knowledge to work in bespoke workflows without loosening any of them, and that is what our clients expect from us.”": "“我们对客户保密的要求很严。Clearfold 让我们在定制工作流里用上事务所的知识，同时一条要求都不用放松，这正是客户对我们的期待。”",
  "Head of Digital at Fairhaven": "Fairhaven 数字化负责人",
  "Notes from the ledger": "账本边的笔记",
  "View all": "查看全部",
  "Clearfold + Ledgera: Firm Knowledge Inside Every Engagement": "Clearfold + Ledgera：让事务所知识走进每个项目",
  "Clearfold and Ledgera connect your team's know-how directly to AI-assisted engagement work.": "Clearfold 与 Ledgera 把团队的经验直接接入 AI 辅助的项目工作。",
  "Cross-Client Insight: Taking Firm Search from Lookup to Review-Ready Answers": "跨客户洞察：让事务所搜索从查找走到可直接复核的答案",
  "We are launching Insight Mode, a new way to search across every engagement and get structured analysis grounded in your own records.": "我们推出洞察模式：跨所有项目搜索，并基于你自己的档案给出结构化分析。",
  "Agents Need Context, Not Magic.": "智能体需要的是上下文，不是魔法。",
  "An agent is only as good as what it can read. Here is how Clearfold gives AI systems governed access to firm records without custom integration work.": "智能体的上限取决于它能读到什么。这篇讲 Clearfold 如何让 AI 系统在受管控的前提下访问事务所档案，而且不用做定制集成。",
  "Clearfold Team": "Clearfold 团队",
  "Get started": "开始使用",
  "Past search, into understanding.": "越过搜索，走向理解。",
  "Explore the platform": "了解平台",
  "Book a demo": "预约演示",
  "Explore": "探索",
  "Learn": "学习",
  "Connect": "联系",
  "News": "新闻",
  "Newsletter": "订阅通讯",
  "New": "新",
  "Press Kit": "媒体资料",
  "© 2026 Clearfold Inc. All rights reserved.": "© 2026 Clearfold Inc. 保留所有权利。",
  "Terms of Service": "服务条款",
  "Privacy Policy": "隐私政策",
  "Cookie Settings": "Cookie 设置"
}
```

23. Design Constraints (do not deviate):
- Use only these colors: #ede9e5, #e0dbd6, #f2f0ed, #e6e0db, #ffffff, #1a1a1a, #242422, #000000, #808080, #9478fc, #cbc1f1, #dbd2f4, #cfc9c2, #f4f2ef, #c9bfb3, #ededed and black/70 for the overlay. Violet is the only accent.
- Do not add drop shadows; the only `box-shadow` is the 10px `#f4f2ef` ring on the two search pills.
- Do not add photos, illustrations, gradients or background patterns; graphics are only the barcode lines, the striped band, dashed connectors, the data-URI document thumbnail and lucide icons.
- Headlines use only the serif at weight 400; never bold a headline. Labels are mono uppercase.
- Corners: 4px for buttons, inputs, nav pill, stat and testimonial cards; 8px for feature, blog, form and footer cards; pills only for the search fields, the arrow button and the "New" badge.
- No entrance animation on load, no hover lift, no parallax beyond the two scroll shifts described.
- Do not add sections, badges, icons or copy that are not listed above.
