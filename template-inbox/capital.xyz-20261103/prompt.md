Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a dark business-banking landing page with a floating bottom dock, 90px light headlines, cream product panels built from CSS fake UI, a sticky four-step walkthrough, three founder video cards, a 522px coral circle CTA and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet and map the families to Tailwind font variables:
`https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&family=JetBrains+Mono:wght@400&family=Noto+Sans+SC:wght@300;400;500&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-background: #040503;
  --color-black: #000000;
  --color-surface: #efece6;
  --color-surface-deep: #e9e6e0;
  --color-foreground: #efece6;
  --color-body: #bfbcb7;
  --color-muted: #8e8c87;
  --color-ink: #1a1a1a;
  --color-ink-deep: #161616;
  --color-accent: #ed5145;
  --color-mint: #a5efd9;
  --color-line: #302f2f;
}
html, body { overflow-x: clip; }
html { background: #040503; color: #efece6; -webkit-font-smoothing: antialiased; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .display { line-height: 1.3; }
```
Every headline (`h1` hero, `h2`, `h3`, the "Join" circle, the "Keel wherever you work" heading) uses `font-sans` at weight 300 (`font-light`), `leading-[1.15]`, `tracking-[-0.01em]` and carries the class `display`. Body copy is weight 300 at 20px. Small labels are `font-mono`, 12px, uppercase, `tracking-[0.08em]`. Weight 400 is used only for 12px text and buttons, weight 500 only for the wordmark, the dock CTA and fake-UI amounts. No other weights.

2. Custom CSS Effects:

The "dock" CSS (the floating bottom navigation):
```css
.dock { background: linear-gradient(270deg, rgba(26,26,26,0.8), rgba(10,10,10,0.8)); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); box-shadow: 0 8px 24px rgba(26,26,26,0.4); }
.dock-link { color: #bfbcb7; transition: color 0.6s cubic-bezier(0.33,1,0.68,1); }
.dock-link:hover { color: #efece6; }
.dock-step { position: relative; }
.dock-step::after { content: ""; position: absolute; left: 12px; right: 12px; bottom: -8px; height: 2px; background: #efece6; opacity: 0; transition: opacity 0.4s cubic-bezier(0.33,1,0.68,1); }
.dock-step[aria-current="step"]::after { opacity: 1; }
```

The "pill" CSS (the Founders / Investors segmented switch inside the Raise panel; this is the page's primary button shape):
```css
.pill { height: 41px; padding: 0 24px; border-radius: 24px; border: 1px solid #bfbcb7; background: transparent; color: #1a1a1a; font-size: 16px; font-weight: 400; transition: opacity 0.4s cubic-bezier(0.33,1,0.68,1), border-color 0.4s cubic-bezier(0.33,1,0.68,1); }
.pill:hover { opacity: 0.76; border-color: #8e8c87; }
.pill[aria-pressed="true"] { border-color: #1a1a1a; }
```

The "circle-glow" CSS (the 522px coral CTA and the rotating halo behind it):
```css
@keyframes glow-rotate { to { transform: rotate(360deg); } }
.glow { box-shadow: 0 4px 4px rgba(0,0,0,0.05), inset 0 0 20px -1px rgba(255,122,112,0.5), inset 0 4px 20px -1px #ff7a70; transition: transform 0.2s; }
.glow:hover { transform: scale(1.03); }
.glow-ring { background: conic-gradient(from 0deg, rgba(255,122,112,0) 0deg, rgba(255,122,112,0.35) 120deg, rgba(255,122,112,0) 240deg); filter: blur(25px); animation: glow-rotate 4s linear infinite; }
```

The "panel-shadow" CSS (the dark buttons inside the cream fake UI):
```css
.panel-shadow { box-shadow: 0 6px 20px rgba(0,0,0,0.2); }
```

The "reveal" scroll animation is written with motion: `initial={{ opacity: 0, y: 104 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ y: { duration: 0.8, ease: [0.33, 1, 0.68, 1] }, opacity: { duration: 0.4, ease: [0.33, 1, 0.68, 1] } }}`. It is the only scroll animation on the page.

```css
@media (prefers-reduced-motion: reduce) { .glow-ring { animation: none; } }
```

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `relative min-h-screen bg-background text-foreground font-sans`.
- Background layer: the solid `#040503` from `html`; the top bar and the CTA section paint `#000000` on themselves; no page-level gradients, patterns, images or videos. The only videos on the page are the three founder clips in section 12.
- No product screenshots: every product surface (tablet dashboard, phone, the four step panels) is a hand-built fake UI made of `div`/`span` blocks described below. Fake-UI controls are `div`s with `role="presentation"`, never `<button>` or `<a>`, and their text is never inside `<p>` or heading tags.
- All ten blocks are direct children of `<main>` in this order: Dock (fixed), Top bar, Hero (wrapper holding the headline block and the device block), Intro, Steps, Anywhere, Founders, CTA.

4. Content Wrapper:
Sections share the container `mx-auto w-full max-w-[1328px] px-16 max-md:px-6`. The device frame, the cream Anywhere block and the founders row are also inside that container. There is no `max-w` on the hero headline wrapper other than this container.

5. The Dock (`<nav aria-label="Primary">`):
- Container: `dock fixed inset-x-0 bottom-6 z-50 mx-auto flex h-[60px] w-[calc(100%-112px)] max-w-[1328px] items-center justify-between rounded-xl px-[10px] max-lg:hidden`
- Animation: `initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4, ease: [0.33, 1, 0.68, 1] }}`
- Layout: `flex items-center justify-between`; left cluster `flex items-center gap-[14px]`; right cluster `flex items-center gap-8`.
- Content, left cluster:
  - Logo mark: this exact SVG (`size-10 rounded-lg bg-foreground p-2 text-ink`): `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="7" fill="currentColor"/></svg>`
  - A vertical divider `h-5 w-px bg-white/20`.
  - Four step buttons, one per step, each `dock-step flex size-10 items-center justify-center rounded-lg bg-ink text-[16px] font-normal text-foreground` with `aria-label` "Raise", "Hold", "Spend", "Pay" and these lucide icons at size 18: `Rocket`, `Landmark`, `CreditCard`, `Send`. Clicking one scrolls smoothly to the matching step (`scrollIntoView({ behavior: "smooth", block: "center" })`). The button of the step currently in view gets `aria-current="step"` (an `IntersectionObserver` with `threshold: 0.5` over the four step blocks).
- Content, right cluster:
  - Links: Blog, Stories, Company, Help (`dock-link text-[16px] font-normal`), each an `<a href="#">`.
  - Language switch: see section 14 (placed after the links).
  - CTA: "Get started" (`<a href="#join" className="flex h-10 items-center rounded-lg bg-accent px-6 text-[16px] font-medium text-white transition-transform duration-200 hover:scale-[1.03]">`).
- Below `lg` the dock is hidden; instead a fixed pill `<a href="#join" className="fixed bottom-5 right-5 z-50 flex h-10 items-center rounded-lg bg-accent px-6 text-[16px] font-medium text-white lg:hidden">Get started</a>` sits in the corner.

6. The Top Bar (`<header>`):
- Container: `relative z-40 bg-black px-16 py-10 max-md:px-6 max-md:py-7` (108px tall on desktop, 96px on mobile).
- Animation: none.
- Layout: `relative flex items-center justify-center` on desktop; on mobile the wordmark sits left and a right cluster is absolutely positioned.
- Content:
  - Wordmark link: `<a href="#" className="flex items-center gap-2 max-lg:mr-auto">` holding the logo square (`size-7 rounded-md bg-foreground p-[6px] text-ink`, same SVG circle as the dock) and an `<h1 className="text-[16px] font-medium leading-[1.15] tracking-[-0.02em] text-foreground max-md:text-[13.75px]">Keel</h1>`.
  - Right cluster (`absolute right-6 top-1/2 flex -translate-y-1/2 items-center gap-2 lg:hidden`): the language switch from section 14 (mobile copy) and a `<button type="button" aria-label="Open menu" aria-expanded={open} className="flex size-10 items-center justify-center rounded-lg bg-ink text-foreground">` with `Menu size={18}` (switches to `X size={18}` when open). When open, a panel `absolute inset-x-6 top-full z-40 mt-2 flex flex-col gap-1 rounded-xl bg-ink p-2 lg:hidden` lists Blog, Stories, Company, Help as `<a className="rounded-lg px-3 py-2 text-[16px] text-foreground hover:bg-white/10">`. Clicking a link closes the panel.

7. The Hero (`<div>` wrapper, then two child blocks):
- Wrapper: `relative pb-0`.
- Badge (a `<div className="flex justify-center px-6 pb-8 pt-1">` placed before the headline): `<a href="#" className="inline-flex h-8 items-center gap-2 rounded-lg bg-mint px-4 font-mono text-[12px] uppercase tracking-[0.08em] text-ink max-md:px-3 max-md:text-[10px]">Keel now supports multi-entity · Read more <ArrowUpRight size={14} /></a>`.
- Headline block (`<div className="px-6">`): `<h1 className="display mx-auto max-w-[1120px] text-center text-[min(8vw,120px)] font-light leading-[1.15] tracking-[-0.01em] max-md:text-[48px]">Run your company on a better bank</h1>` (8vw capped at 120px: 115.2px at 1440, two lines). Below `md` only, add a `<div className="mt-6 flex gap-2 md:hidden">` with two equal buttons `flex-1 h-11 rounded-lg text-[16px]`: "Open an account" (`bg-foreground text-ink font-medium`) and "See how it works" (`border border-line text-foreground`).
  - Animation: wrapper `initial="hidden" animate="show"` with `variants={{ show: { transition: { staggerChildren: 0.1 } } }}`; badge, h1 and device each `variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.33, 1, 0.68, 1] } } }}`.
- Device block (`<div className="relative mx-auto mt-14 h-[980px] w-[92%] overflow-hidden max-md:mt-10 max-md:h-[692px] max-md:w-full max-md:px-6">`), two desktop layers drawn as siblings so the bezel sits on top of the screen:
  - Screen (`hidden md:block absolute left-[10px] right-[10px] top-[10px] h-[1080px] overflow-hidden rounded-[30px] bg-ink-deep`) holding a `<video autoPlay loop muted playsInline preload="metadata" className="h-full w-full object-cover">` whose `src` must be exactly this URL: `https://assets.mixkit.co/videos/9035/9035-720.mp4` (a person using a banking app on a phone in a café; the video is cropped by the screen's rounded corners, no controls, no overlay).
  - Bezel (`hidden md:block pointer-events-none absolute inset-x-0 top-0 h-[1100px] rounded-[40px] border-[10px] border-[#2a2a2a] shadow-[inset_0_0_0_2px_#3a3a3a]`, `aria-hidden`); the 1100px frame inside the 980px block is cropped at the bottom by the block's `overflow-hidden`.
  - Mobile phone frame (`md:hidden`): `relative mx-auto h-[692px] w-[320px] overflow-hidden rounded-[44px] border-[8px] border-[#2a2a2a] bg-ink-deep` holding the same `<video>` element (same URL, same classes) cropped to the portrait frame.
  - Animation: part of the hero stagger above; no scroll reveal; no hover.

8. The "dashboard" fake UI (used inside the Anywhere tablet; `role="presentation"`, all text in `div`/`span`):
- Root: `flex h-full w-full overflow-hidden rounded-2xl bg-ink-deep text-foreground`.
- Sidebar (`flex w-[72px] flex-col items-center gap-3 border-r border-line py-5`): the logo square `size-7 rounded-md bg-foreground p-[6px] text-ink`, then four `size-9 rounded-lg bg-ink` icon tiles with lucide `Landmark`, `CreditCard`, `Rocket`, `Settings` at size 16 (first tile `bg-[#2a2a2a]`).
- Content column (`flex min-w-0 flex-1 flex-col`):
  - Getting-started bar (`flex items-center justify-between gap-4 bg-ink px-8 py-5`): left `flex-1` holding `<span className="block font-mono text-[11px] uppercase tracking-[0.08em] text-muted">Getting started</span>` and `<span className="mt-1 block text-[16px] text-foreground">Welcome to your new Keel business account</span>`; right a chip `flex h-9 w-[150px] items-center justify-center gap-2 rounded-lg border border-line text-[13px] text-foreground` with "Show suggestions" and `ChevronDown size={14}`.
  - Balance card (`mt-4 flex-1 rounded-t-2xl bg-surface px-10 py-8 text-ink`):
    - Header row (`flex items-center justify-between`): `<span className="text-[26px] font-light">Balance</span>` and a group `flex items-center gap-3` with a chip `flex h-10 w-[88px] items-center justify-center rounded-lg border border-[#d6d3cc] text-[13px]` "Options" and a dark chip `panel-shadow flex h-10 w-[172px] items-center justify-center gap-2 rounded-lg bg-ink text-[13px] text-foreground` with `Send size={12}` and "Send a payment".
    - A rule `my-6 h-px bg-[#d6d3cc]`.
    - Two-column row (`flex gap-8`): left column `w-[42%] shrink-0 rounded-xl bg-surface-deep p-6` with `<span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">Available now</span>`, a chip `ml-3 inline-flex h-6 items-center rounded border border-mint px-2 font-mono text-[10px] uppercase tracking-[0.08em] text-[#1f6f58]` "Earning 4.1% APY", then `<span className="mt-3 block text-[36px] font-medium leading-none"><span className="mr-1 text-[14px] font-normal text-muted">USD</span>1,284,920.40</span>`, then `<span className="mt-5 block font-mono text-[11px] uppercase tracking-[0.08em] text-muted">On its way</span>` and `<span className="mt-1 block text-[22px] font-medium">36,000.00</span>`; right column `flex-1 p-2` with a title row `flex items-center gap-2 text-[16px]` (`Landmark size={16}` + "Account details"), then two rows (`mt-5 flex items-center justify-between text-[13px]`): "Routing number" / `font-mono` "•••• •••• 2210" and "Account number" / `font-mono` "•••• •••• 3844".
    - Transactions: `<span className="mt-8 block text-[20px] font-light">Transactions</span>`, `<span className="mt-3 block font-mono text-[11px] uppercase tracking-[0.08em] text-muted">Today</span>`, then three rows `flex items-center justify-between border-b border-[#e0ddd6] py-3 text-[13px]`: each left is `flex items-center gap-3` with a `size-8 rounded-full bg-ink` dot, a name span and a muted sub-line; right is a `font-mono` amount. Rows: "Harbor Ventures" / "Investor · SAFE" / "+ 25,000.00"; "Lumen Studio" / "Vendor · Design" / "− 4,200.00"; "Arlo Benítez" / "Contractor · Engineering" / "− 8,750.00".

9. The Intro (`<section>`):
- Container: `bg-surface px-6 py-[90px] text-black max-md:py-[50px]`
- Animation: the inner block uses the reveal from section 2.
- Layout: `mx-auto w-full max-w-[1328px] px-16 text-center max-md:px-4`, everything centered, one column.
- Content:
  - Headline: `<h2 className="display mx-auto max-w-[820px] text-[90px] font-light leading-[1.15] tracking-[-0.01em] text-ink max-md:text-[48px]">Put idle cash to work from day one</h2>`
  - Sub headline: `<h4 className="mx-auto mt-6 max-w-[620px] text-[32px] font-light leading-[1.4] tracking-[-0.01em] text-[#5c5a56] max-md:text-[24px]">No fees, no minimums, and fundraising tools built into the same account.</h4>`
  - Logo row: `<div className="mx-auto mt-16 flex max-w-[640px] items-center justify-center gap-10 text-[#9a9892] max-md:mt-10 max-md:gap-0">` with five `<span className="flex items-center justify-center max-md:flex-1">` wordmarks: 1) a `size-7` lucide `CircleHalf`-style mark drawn as this SVG `<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M12 2a10 10 0 0 1 0 20z"/><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/></svg>`; 2) lucide `Hexagon size={24}`; 3) "ORBITAL LABS" (`text-[18px] font-medium tracking-[0.04em]`); 4) "JUNE & CO" (`font-mono text-[13px] tracking-[0.12em]`); 5) lucide `Fingerprint size={26}`. Wordmarks 3 and 4 carry `max-md:hidden` text and `max-md:block` lucide `Hexagon size={20}` replacements so that all five cells are equal on mobile.
  - Caption: `<span className="mt-10 block font-mono text-[11px] uppercase tracking-[0.12em] text-[#9a9892]">Trusted by 2,400+ companies</span>`

10. The "phone" fake UI (used inside the Anywhere block; `role="presentation"`):
- Root: `flex h-full w-full flex-col overflow-hidden rounded-[32px] bg-surface p-4 text-ink`.
- Status row (`flex items-center justify-between font-mono text-[11px] text-muted`): "9:41" and lucide `Wifi size={12}`.
- Title row (`mt-6 flex items-center justify-between`): `<span className="text-[28px] font-light">Raise</span>` and a `size-9 rounded-full bg-ink` dot.
- Two stacked buttons (`mt-5 flex flex-col gap-2`): `panel-shadow flex h-11 items-center justify-center gap-2 rounded-lg bg-ink text-[13px] text-foreground` with `Plus size={14}` "Create a SAFE"; `flex h-11 items-center justify-center gap-2 rounded-lg border border-[#d6d3cc] text-[13px]` with `UserPlus size={14}` "Invite investor".
- Search chip: `mt-5 flex h-10 items-center gap-2 rounded-lg bg-surface-deep px-3 text-[13px] text-muted` with `Search size={14}` and "Search".
- Round card (`mt-5 rounded-xl bg-white p-4`): row `flex items-center gap-2 text-[11px] text-muted` holding a `size-2 rounded-full bg-mint` dot, "Active", "·", "3 investors"; then `<span className="mt-2 block text-[13px]">Post-money, 8M cap, 20% discount</span>`.
- Investor row (`mt-3 flex items-center gap-3 rounded-xl bg-white p-4 text-[13px]`): `<span className="flex-1">Noor Haddad</span>` and a chip `rounded bg-mint px-2 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#1f6f58]` "Done".

11. The Steps (`<section>`):
- Container: `px-16 py-[120px] max-md:px-6 max-md:py-16`
- Animation: every step copy block uses the reveal from section 2; the sticky panel crossfades its four layers with `transition-opacity duration-[600ms] ease-[cubic-bezier(0.33,1,0.68,1)]`.
- Layout: `mx-auto grid w-full max-w-[1328px] grid-cols-[min(40vw,800px)_minmax(0,1fr)_minmax(0,1fr)] gap-16 max-lg:grid-cols-1 max-lg:gap-0`. Column 1 holds the sticky panel (`hidden lg:block`); the copy column spans `col-span-2 pl-20 max-lg:col-span-1 max-lg:pl-0`.
- Sticky panel (576×720 at 1440×900, scales with the viewport): `sticky top-[7.5vh] h-[80vh] w-full overflow-hidden rounded-2xl bg-surface`; inside, four absolutely stacked layers `absolute inset-0 flex items-center justify-center p-10`, the active one `opacity-100`, the others `opacity-0 pointer-events-none` (so the hidden layers never block the pills). The active index comes from the same `IntersectionObserver` as the dock (`threshold: 0.5` on each step block).
- Four step blocks, each `flex min-h-[560px] flex-col justify-end pb-10 max-lg:min-h-0 max-lg:pb-16`; on mobile each block starts with its own panel copy (`mb-8 h-[420px] w-full overflow-hidden rounded-2xl bg-surface p-6 lg:hidden`) holding the same fake UI as the sticky layer.
  - Step heading: `<h2 className="display text-[90px] font-light leading-[1.15] tracking-[-0.01em] text-foreground max-md:text-[48px]">`
  - First paragraph: `<p className="mt-8 max-w-[440px] text-[20px] font-light leading-7 text-foreground max-md:mt-5 max-md:text-[16px]">`
  - Second paragraph: `<p className="mt-5 max-w-[460px] text-[20px] font-light leading-7 text-body max-md:text-[16px]">`
  - Copy:
    1. "Raise" / "Open a round, collect signed SAFEs and watch the money land in the same account." / "Set the round size, the cap and the discount once. Investors sign and wire in a few taps, and every dollar shows up next to your operating balance."
    2. "Hold" / "Park operating cash and reserves in one account that pays yield from day one." / "Balances are swept into treasury funds every evening and back before you need them. No tiers, no lock-ups, and a single statement at month end."
    3. "Spend" / "Issue a team card in a tap and spend the money as soon as it arrives." / "Create virtual cards for each vendor, freeze any of them from your phone and add them to your wallet for contactless payments. Spending has never been this easy to see."
    4. "Pay" / "Pay contractors and vendors straight from your balance without a third-party tool." / "Enter the recipient once, choose an amount and send a domestic wire or an ACH transfer for free. Recurring payments run themselves."
- The four fake-UI layers (`role="presentation"`, all `div`/`span`, each centered in the panel):
  1. Raise: a segmented switch `flex w-full gap-2` inside a `w-full max-w-[320px]` wrapper with two `<button type="button" className="pill flex-1">` "Founders" (`aria-pressed="true"`) and "Investors" (`aria-pressed="false"`); clicking toggles `aria-pressed`. Below it a card `mt-6 w-[320px] rounded-xl bg-surface-deep p-6` with `<span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">Round size · USD</span>`, `<span className="mt-2 block text-[36px] font-medium leading-none text-ink">30,000</span>`, then three rows `mt-4 flex items-center justify-between border-t border-[#dcd9d2] pt-3 text-[13px] text-ink` with muted labels and values: "SAFE · post-money" / "—", "Valuation cap" / "8,000,000", "Discount" / "20%"; and a dark chip `panel-shadow mt-5 flex h-11 items-center justify-center gap-2 rounded-lg bg-ink text-[13px] text-foreground` with the text "Share round link" (no icon).
  2. Hold: a card `w-[328px] rounded-2xl border border-[#dcd9d2] bg-surface-deep p-5` with `<span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">Available now</span>`, `<span className="mt-2 block text-[36px] font-medium leading-none text-ink"><span className="mr-1 text-[14px] font-normal text-muted">USD</span>1,284,920.40</span>`, then two stacked chips `mt-6 flex flex-col gap-3`: `flex h-11 items-center justify-center rounded-lg border border-[#d6d3cc] text-[13px] text-ink` "Account details" and `panel-shadow flex h-11 items-center justify-center gap-2 rounded-lg bg-ink text-[13px] text-foreground` "Move money" (no icon).
  3. Spend: three `Wifi`-like arcs drawn as lucide `Nfc size={44}` (`rotate-90 text-muted`) above a dark card `mt-4 w-[320px] rounded-xl bg-ink p-5 text-foreground shadow-[0_6px_20px_rgba(0,0,0,0.2)]`: top row `flex items-start justify-between` with a left block (`<span className="block font-mono text-[11px] uppercase tracking-[0.08em] text-mint">Active</span>` + `<span className="mt-1 block text-[16px]">Team card</span>`) and the logo circle SVG at `size-6`; then `<span className="mt-8 block font-mono text-[15px] tracking-[0.12em]">4021 7733 0190 2286</span>`; then a row `mt-4 flex items-center gap-6 font-mono text-[12px] text-body` with `<span className="w-[150px]">Expires 09 / 2029</span>` and `<span>CVV 381</span>`. Below the card two stacked chips `mt-5 flex w-[320px] flex-col gap-3`: `flex h-11 items-center justify-center gap-2 rounded-lg bg-white text-[13px] text-ink shadow-[0_6px_20px_rgba(0,0,0,0.08)]` "Freeze card", and the same chip "Add to wallet" (no icons).
  4. Pay: a card `w-[368px] rounded-2xl border border-[#dcd9d2] bg-surface-deep` with a header `rounded-t-2xl bg-[#e4e1da] px-6 py-5 text-[16px] text-ink` "Choose an amount", then body `p-5`: a field `rounded-lg border border-ink bg-surface px-4 py-3` (`<span className="block text-[11px] text-ink">Amount (USD)</span>` + `<span className="block text-[15px] font-medium text-ink">12,500</span>`), a second field `mt-3 rounded-lg border border-[#dcd9d2] px-4 py-4 text-[13px] text-muted` "Memo", and a row `mt-5 flex justify-end` holding `<span className="panel-shadow flex size-12 items-center justify-center rounded-full bg-ink text-foreground" aria-label="Continue"><ArrowRight size={18} /></span>`.

12. The Anywhere block (`<section>`):
- Container: `px-16 pb-[150px] max-md:px-6 max-md:pb-16`
- Animation: the copy column uses the reveal from section 2.
- Layout: `mx-auto flex min-h-[1200px] w-full max-w-[1328px] overflow-hidden rounded-2xl bg-surface text-ink max-xl:min-h-0 max-xl:flex-col`; copy column `w-[40%] shrink-0 py-[120px] pl-[72px] pr-6 max-xl:w-full max-xl:px-6 max-xl:py-10`; device column `relative min-h-[1200px] flex-1 max-xl:min-h-[440px]`.
- Content, copy column:
  - Heading: `<div role="heading" aria-level={2} className="display text-[90px] font-light leading-[1.15] tracking-[-0.01em] max-md:text-[48px] md:max-xl:text-balance">Keel wherever you work</div>`
  - Line: `<p className="mt-10 text-[20px] font-light leading-7 text-[#8e8c87] max-md:mt-6 max-md:text-[16px]">Your account on iOS and the web.</p>`
  - Button: `<a href="#" className="mt-8 inline-flex h-11 items-center gap-2 rounded-lg bg-ink px-5 text-[14px] font-medium text-foreground"><Smartphone size={16} /> Get the iOS app</a>`
- Content, device column: the phone frame from section 7 (`absolute bottom-[120px] left-0 z-10 h-[560px] w-[300px] rounded-[44px] border-[8px] border-[#2a2a2a] bg-ink-deep p-3 max-xl:static max-xl:mx-auto max-xl:mt-0 max-xl:h-[440px]`) holding the phone fake UI from section 10, and behind it the tablet frame (`absolute left-[200px] top-[160px] h-[1000px] w-[1000px] rounded-[40px] border-[10px] border-[#2a2a2a] bg-ink-deep p-8 max-xl:hidden`) holding the dashboard fake UI from section 8.

13. The Founders (`<section>`):
- Container: `px-16 pb-[120px] pt-[140px] max-md:px-6 max-md:py-8`
- Animation: the `h3` and each of the three cards use the reveal from section 2 (cards delayed 0 / 0.1 / 0.2 s).
- Layout: heading block `mx-auto w-full max-w-[1328px] text-center`, then the row `mx-auto mt-16 flex w-full max-w-[1400px] gap-[5%] max-md:mt-8 max-md:grid max-md:grid-cols-2 max-md:gap-4`.
- Content:
  - Eyebrow pill: `<a href="#" className="inline-flex h-7 items-center gap-2 rounded border border-line px-3 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">Keel founder series <ArrowRight size={12} /></a>`
  - Heading: `<h3 className="display mx-auto mt-6 w-full max-w-[880px] text-[72px] font-light leading-[1.15] tracking-[-0.01em] text-foreground max-md:mt-4 max-md:text-[40px]">Built around the way founders actually work</h3>` (two lines on desktop).
  - Three cards, each `flex-1 min-w-0`: a `<video autoPlay loop muted playsInline preload="metadata" className="block aspect-[0.69/1] w-full object-cover bg-ink">` (no rounded corners, no shadow) with these exact sources, in this order: `https://assets.mixkit.co/videos/4801/4801-720.mp4`, `https://assets.mixkit.co/videos/13218/13218-720.mp4`, `https://assets.mixkit.co/videos/4813/4813-720.mp4` (each must be exactly this URL); below each, `<span className="mt-4 block text-[14px] text-foreground">` with the name and `<span className="mt-1 block text-[14px] text-body">` with the role: "Mara Lindqvist" / "Co-founder of Alder"; "Theo Okafor" / "Co-founder of Strand"; "Ines Moreau" / "Co-founder of Plinth".

14. The CTA + legal lines (`<section id="join">`):
- Container: `bg-black px-6 pb-[112px] pt-[60px] text-center max-md:py-16`
- Animation: the circle wrapper uses the reveal from section 2; the ring rotates with `glow-rotate` (section 2).
- Layout: a `relative mx-auto flex size-[522px] items-center justify-center max-md:size-[300px]` wrapper, then the link row, then the disclaimer.
- Content:
  - Halo: `<div className="glow-ring absolute inset-[-40px] rounded-full" aria-hidden="true" />`
  - Circle: `<a href="#" className="glow display relative flex size-full items-center justify-center rounded-full bg-accent text-[90px] font-light leading-none tracking-[-0.01em] text-foreground max-md:text-[48px]">Join</a>` — wrap the word in `<h2 className="font-light">` inside the link so the circle headline is a real heading.
  - Link row: `<div className="mx-auto mt-16 flex w-max items-center text-[12px] font-normal text-body">` with five children: `<a href="#"><small className="text-[12px]">Terms</small></a>`, `<span className="px-4 text-muted">|</span>`, `<a href="#"><small className="text-[12px]">Privacy</small></a>`, `<span className="px-4 text-muted">|</span>`, `<a href="#"><small className="text-[12px]">Contact</small></a>`.
  - Disclaimer: `<small className="mx-auto mt-4 block max-w-[640px] text-[12px] font-normal text-muted">Keel Financial Inc. is a financial technology company, not a bank. Banking services are provided by partner banks.</small>`

15. Language (EN / 中文):
- Two copies of the switch exist: one in the dock (desktop, after the links) and one in the top bar's mobile cluster. Each is `<div role="group" aria-label="Language" className="flex items-center gap-1">` with two buttons `<button type="button" data-lang="en">EN</button>` and `<button type="button" data-lang="zh">中文</button>`, classes `flex h-10 w-11 items-center justify-center rounded-lg bg-ink text-[13px] font-normal text-body transition-colors duration-300 aria-pressed:bg-foreground aria-pressed:text-ink` (use `data-[active=true]` or a conditional class if `aria-pressed:` is unavailable). The active one has `aria-pressed="true"`.
- Default language is `en`. The choice is stored in `localStorage.lang` (reads and writes wrapped in try/catch) and `document.documentElement.lang` is set to `en` or `zh-CN`.
- Implement a `LangContext` holding `{ lang, setLang }` and a `useT()` hook returning `t = (s) => lang === "zh" ? ZH[s] ?? s : s`. Every visible string, `alt`, `aria-label` and `placeholder` passes through `t()`. Brand names (Keel, Northwind, Glyph, ORBITAL LABS, JUNE & CO, Pattern, Harbor Ventures, Lumen Studio, Alder, Strand, Plinth), people's names, "EN", "中文", numbers, "USD", "SAFE", "ACH", "APY", "CVV" and "iOS" stay in English. Amounts carry a small "USD" label instead of a "$" sign.
- Under `html[lang="zh-CN"]` every `tracking-*` becomes 0 and `.display` line-height becomes 1.3 (section 1). Chinese headings use Noto Sans SC at weight 300, body at 300/400.
- The dictionary `ZH` must be exactly this:
```json
{
  "Keel · Business banking for growing companies": "Keel · 成长型公司的企业银行账户",
  "Blog": "博客",
  "Stories": "创始人故事",
  "Company": "公司",
  "Help": "帮助",
  "Get started": "立即开户",
  "Open menu": "打开菜单",
  "Close menu": "关闭菜单",
  "Primary": "主导航",
  "Language": "语言",
  "Raise": "融资",
  "Hold": "存放",
  "Spend": "消费",
  "Pay": "付款",
  "Keel now supports multi-entity · Read more": "Keel 现已支持多主体账户 · 了解更多",
  "Run your company on a better bank": "让公司跑在更好的银行账户上",
  "Open an account": "开设账户",
  "See how it works": "看看怎么用",
  "Getting started": "开始使用",
  "Welcome to your new Keel business account": "欢迎使用你的 Keel 企业账户",
  "Show suggestions": "查看建议",
  "Balance": "余额",
  "Options": "选项",
  "Send a payment": "发起付款",
  "Available now": "可用余额",
  "Earning 4.1% APY": "年化收益 4.1%",
  "On its way": "在途",
  "Account details": "账户信息",
  "Routing number": "路由号码",
  "Account number": "账号",
  "Transactions": "交易记录",
  "Today": "今天",
  "Investor · SAFE": "投资人 · SAFE",
  "Vendor · Design": "供应商 · 设计",
  "Contractor · Engineering": "承包商 · 工程",
  "Put idle cash to work from day one": "从第一天起，让闲置资金产生收益",
  "No fees, no minimums, and fundraising tools built into the same account.": "没有手续费、没有最低余额，融资工具也内置在同一个账户里。",
  "Trusted by 2,400+ companies": "2,400 多家公司的选择",
  "Create a SAFE": "创建 SAFE",
  "Invite investor": "邀请投资人",
  "Search": "搜索",
  "Active": "已激活",
  "3 investors": "3 位投资人",
  "Post-money, 8M cap, 20% discount": "投后估值，上限 8M，折扣 20%",
  "Done": "已完成",
  "Open a round, collect signed SAFEs and watch the money land in the same account.": "开启一轮融资，收集签好的 SAFE，款项直接到同一个账户。",
  "Set the round size, the cap and the discount once. Investors sign and wire in a few taps, and every dollar shows up next to your operating balance.": "本轮额度、估值上限和折扣只需设置一次。投资人几步就能签署并汇款，每一笔都显示在你的运营余额旁边。",
  "Park operating cash and reserves in one account that pays yield from day one.": "把运营资金和储备金放在同一个账户里，从第一天起就有收益。",
  "Balances are swept into treasury funds every evening and back before you need them. No tiers, no lock-ups, and a single statement at month end.": "余额每天傍晚自动转入货币基金，需要用时再转回来。没有分级、没有锁定期，月底只有一张对账单。",
  "Issue a team card in a tap and spend the money as soon as it arrives.": "一键开出团队卡，资金到账即可使用。",
  "Create virtual cards for each vendor, freeze any of them from your phone and add them to your wallet for contactless payments. Spending has never been this easy to see.": "为每家供应商创建虚拟卡，随时在手机上冻结，也可以加入钱包进行免接触支付。花出去的每一笔都看得清清楚楚。",
  "Pay contractors and vendors straight from your balance without a third-party tool.": "直接从余额向承包商和供应商付款，不需要第三方工具。",
  "Enter the recipient once, choose an amount and send a domestic wire or an ACH transfer for free. Recurring payments run themselves.": "收款人只需录入一次，选好金额就能免费发起本地电汇或 ACH 转账。定期付款会自动执行。",
  "Founders": "创始人",
  "Investors": "投资人",
  "Round size · USD": "本轮融资额 · USD",
  "SAFE · post-money": "SAFE · 投后估值",
  "Valuation cap": "估值上限",
  "Discount": "折扣",
  "Share round link": "分享融资链接",
  "Move money": "转账",
  "Team card": "团队卡",
  "Expires 09 / 2029": "有效期至 09 / 2029",
  "CVV 381": "CVV 381",
  "Freeze card": "冻结卡片",
  "Add to wallet": "添加到钱包",
  "Choose an amount": "选择金额",
  "Amount (USD)": "金额（USD）",
  "Memo": "备注",
  "Continue": "继续",
  "Keel wherever you work": "无论在哪里办公，Keel 都在",
  "Your account on iOS and the web.": "在 iOS 和网页上随时查看账户。",
  "Get the iOS app": "获取 iOS 应用",
  "Keel founder series": "Keel 创始人系列",
  "Built around the way founders actually work": "按创始人真实的工作方式打造",
  "Co-founder of Alder": "Alder 联合创始人",
  "Co-founder of Strand": "Strand 联合创始人",
  "Co-founder of Plinth": "Plinth 联合创始人",
  "Join": "加入",
  "Terms": "条款",
  "Privacy": "隐私",
  "Contact": "联系我们",
  "Keel Financial Inc. is a financial technology company, not a bank. Banking services are provided by partner banks.": "Keel Financial Inc. 是一家金融科技公司，不是银行。银行服务由合作银行提供。"
}
```

16. Responsive Notes:
- Below `lg` (1024px, tablets included; the dock and the 90px headlines beside the panels need that room): the dock is hidden and the corner "Get started" pill appears; the top bar shows the wordmark left and the language switch + menu button right; the steps hide the sticky panel and each step shows its own 420px panel; below `xl` (1280px) the Anywhere block stacks (copy, then phone; the tablet is hidden), because beside the 90px heading its amounts would be cut off.
- Below `md`: the hero gets the two-button row and swaps the tablet for the phone frame (same video inside); the intro logo row becomes five equal cells; the founders row becomes a two-column grid; the circle is 300px.
- Headline sizes below `md`: 90px → 48px, 72px → 40px, 32px → 24px, body 20px → 16px, wordmark 16px → 13.75px.
- Respect `prefers-reduced-motion`: disable the hero stagger, the dock entrance, the reveal and the halo rotation.

17. Design Constraints (do not deviate):
- Use exactly these colors and no others: #040503, #000000, #efece6, #e9e6e0, #e4e1da, #dcd9d2, #d6d3cc, #e0ddd6, #bfbcb7, #9a9892, #8e8c87, #5c5a56, #302f2f, #2a2a2a, #3a3a3a, #1a1a1a, #161616, #ed5145, #ff7a70, #a5efd9, #1f6f58, #ffffff, rgba(255,255,255,0.2), rgba(255,255,255,0.1). Do not introduce additional accent colors; #ed5145 appears only on the dock CTA, the mobile corner pill and the circle.
- Headlines use weight 300 only; never 400 or heavier, never uppercase, never gradient text.
- Box-shadows exist only on the dock, the circle and the dark chips inside the fake UI; founder cards, panels and the top bar have no shadow and no border.
- Border radius is 8px for buttons, tiles and chips, 16px for panels, 24px for the pills and 50% for the circle; founder videos have 0 radius.
- Do not add glass effects, grain, background gradients, decorative blobs, badges, icons, sections or copy that are not listed above.
- No external images or product screenshots; the only external media are the three Mixkit videos.
