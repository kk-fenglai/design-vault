# Prompt: Quell "Your inbox. Untangled" AI mail client landing page

Build a full-page **landing page for a fictional AI mail client for the Mac, Quell**. The first screen is near-black (#0c0c0c) with a glowing blue silk ribbon drawn on a fixed full-screen canvas. It sweeps from the lower-left corner up to the top-right corner and slowly twists. Over it sit a centered two-line 72px headline whose second word shimmers with a moving cyan gradient, one white pill button, and a thin Mac-style menu bar strip pinned to the bottom of the first screen. Below come a realistic three-pane inbox window, an AI triage card, a wordmark row, three glass testimonial cards, a giant two-line watermark behind a three-tier pricing grid with a yearly toggle, and a glass closing card. Use React with Tailwind CSS v4, motion/react for animation and lucide-react for icons. No images or video: the ribbon, logo and grain are drawn in code. Font: Inter from Google Fonts, weights 400, 500, 600 and 800. With an EN / 中文 switch (English by default).

## Scene and scale
- Page background #0c0c0c, text #ffffff. Root wrapper: `relative min-h-screen overflow-x-clip bg-[#0c0c0c] text-white selection:bg-[#3D81E3]/30`.
- Background layer 1: a `<canvas>` fixed at `fixed inset-0 z-0 pointer-events-none h-full w-full`, drawn by the ribbon routine in **Interaction**. It stays still while the page scrolls over it.
- Background layer 2: a grain overlay `fixed inset-0 z-[1] pointer-events-none opacity-[0.07] mix-blend-overlay`, filled with an inline SVG `<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch"/>` rectangle (width and height 100%).
- Two guide lines at the content edges, hidden below 768px: `hidden md:block pointer-events-none fixed inset-y-0 left-1/2 z-[5] w-px bg-white/10`, one with `-translate-x-[calc(50%+36rem)]` and one with `translate-x-[calc(-50%+36rem)]`.
- All content sits above at `relative z-10`. Reference viewport 1440×900. Content container `mx-auto max-w-6xl px-6` (1152px plus 24px side padding). The page itself always fills the window edge to edge: no max-width page sheet and no side margins around the background.
- **First screen fills the window exactly:** the nav, the hero and the menu bar strip are wrapped in `flex min-h-[100svh] flex-col` (with `min-height: 100vh` as the fallback before it). The hero takes the remaining height (`flex-1`) and centers its content vertically. The menu bar strip is the last child, so it always touches the bottom edge of the first screen.

## Global styles
Load this exact Google Fonts stylesheet: `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;800&family=Noto+Sans+SC:wght@400;500;600;800&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-brand: #3D81E3;
}
html, body { font-family: "Inter", "Noto Sans SC", system-ui, sans-serif; -webkit-font-smoothing: antialiased; background: #0c0c0c; overflow-x: clip; }

/* shimmering headline word */
.shine {
  background-image: linear-gradient(to right, #091020 0%, #0B2551 12.5%, #A4F4FD 32.5%, #00d2ff 50%, #0B2551 67.5%, #091020 87.5%, #091020 100%);
  background-size: 200% auto;
  -webkit-background-clip: text; background-clip: text;
  color: transparent; -webkit-text-fill-color: transparent;
  animation: shine 6s linear infinite;
}
@keyframes shine { 0% { background-position: -200% center; } 100% { background-position: 200% center; } }

/* glass card with a gradient hairline */
.glass {
  background: rgba(255,255,255,0.01);
  background-blend-mode: luminosity;
  backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px);
  box-shadow: inset 0 1px 1px rgba(255,255,255,0.1);
  position: relative; overflow: hidden;
}
.glass::before {
  content: ""; position: absolute; inset: 0; border-radius: inherit; padding: 1.4px;
  background: linear-gradient(180deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.15) 20%, rgba(255,255,255,0) 40%, rgba(255,255,255,0) 60%, rgba(255,255,255,0.15) 80%, rgba(255,255,255,0.45) 100%);
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor; mask-composite: exclude;
  pointer-events: none;
}

/* pricing */
.pr-section { position: relative; padding: 40px 20px 80px; display: flex; flex-direction: column; align-items: center; overflow-x: clip; }
.pr-mark { position: relative; width: 100%; max-width: 1100px; margin-top: 40px; text-align: center; z-index: 2; }
.pr-mark-main { display: flex; flex-direction: column; align-items: center; font-size: 9rem; font-weight: 800; line-height: 0.9; letter-spacing: -0.05em; }
.pr-mark-1 { color: #fff; }
.pr-mark-2 { padding-bottom: .2em; margin-bottom: -.2em; background: linear-gradient(to right, #091020 0%, #0B2551 25%, #A4F4FD 65%, #00d2ff 100%); -webkit-background-clip: text; background-clip: text; color: transparent; -webkit-text-fill-color: transparent; }
.pr-grid { position: relative; z-index: 3; display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; width: 100%; max-width: 1100px; margin-top: 60px; }
.pr-card { position: relative; display: flex; flex-direction: column; min-height: 580px; padding: 50px 24px; border: 1px solid #fff; border-radius: 44px; overflow: hidden;
  background: linear-gradient(135deg, rgba(0,0,0,0.7), rgba(0,0,0,0.4)); backdrop-filter: blur(14px) brightness(0.91); -webkit-backdrop-filter: blur(14px) brightness(0.91);
  transition: all 0.6s cubic-bezier(.22,1,.36,1); }
.pr-card::before { content: ""; position: absolute; inset: 0; border-radius: inherit; background: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 50%); pointer-events: none; }
.pr-card:hover { background: rgba(15,15,15,0.6); border-color: rgba(34,211,238,0.7); transform: translateY(-12px) scale(1.01); }
.pr-card-top { background: linear-gradient(135deg, rgba(0,0,0,0.85), rgba(0,0,0,0.55)); }
.pr-tier { font-size: 1.1rem; font-weight: 400; color: rgba(255,255,255,0.6); }
.pr-price { margin-top: 8px; font-size: 2.8rem; font-weight: 500; letter-spacing: -0.02em; color: #fff; }
.pr-desc { min-height: 3.2em; margin: 16px 0 40px; font-size: 0.88rem; line-height: 1.5; color: rgba(255,255,255,0.45); }
.pr-list li { display: flex; align-items: flex-start; gap: 14px; margin-bottom: 18px; font-size: 0.92rem; line-height: 1.4; color: rgba(255,255,255,0.8); }
.pr-check { display: inline-flex; flex-shrink: 0; align-items: center; justify-content: center; width: 28px; height: 28px; border-radius: 50%; background: rgba(255,255,255,0.15); }
.pr-btn { align-self: center; margin-top: auto; padding: 10px 32px; border: none; border-radius: 100px; background: #fff; color: #000; font-size: 0.88rem; font-weight: 600; cursor: pointer; transition: all 0.3s cubic-bezier(.22,1,.36,1); }
.pr-btn:hover { background: #f5f5f5; transform: scale(1.02); box-shadow: 0 8px 24px rgba(255,255,255,0.15); }
.pr-toggle-row { display: flex; align-items: center; justify-content: flex-end; gap: 12px; width: 100%; max-width: 1100px; margin-top: 32px; padding-right: 20px; font-size: 14px; color: rgba(255,255,255,0.7); }
.pr-toggle { position: relative; width: 52px; height: 28px; padding: 0; border: none; border-radius: 100px; background: #fff; cursor: pointer; transition: background 0.3s cubic-bezier(.4,0,.2,1); }
.pr-knob { position: absolute; top: 4px; left: 4px; width: 20px; height: 20px; border-radius: 50%; background: #000; transition: all 0.3s cubic-bezier(.4,0,.2,1); }
.pr-toggle.on { background: rgba(255,255,255,0.2); }
.pr-toggle.on .pr-knob { transform: translateX(24px); background: #fff; }
@media (max-width: 1024px) {
  .pr-mark-main { font-size: 3.5rem; }
  .pr-mark-2 { background: none; color: #00d2ff; -webkit-text-fill-color: #00d2ff; }
  .pr-grid { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; width: 100vw; padding: 0 20px; gap: 16px; scrollbar-width: none; }
  .pr-grid::-webkit-scrollbar { display: none; }
  .pr-card { flex: 0 0 320px; scroll-snap-align: center; }
  .pr-toggle-row { justify-content: center; padding-right: 0; }
}

/* language */
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .hero-title, html[lang="zh-CN"] .pr-mark-main { line-height: 1.2; }
html[lang="zh-CN"] .h2-title { line-height: 1.3; }
```

## Shared pieces
- **Logo (QuellMark):** this exact SVG, white, `h-8 w-8` in the nav and `h-3.5 w-3.5` in the menu bar: `<svg viewBox="0 0 32 32" fill="none"><rect x="3" y="5" width="26" height="22" rx="6" stroke="currentColor" stroke-width="2.5"/><path d="M8 11l8 6 8-6" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="25" cy="25" r="4.5" fill="currentColor"/></svg>`. Label `aria-label="Quell"`.
- **PillButton:** `btn-pill group inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition-all duration-200 hover:bg-white/90 active:scale-[0.98]` (41px tall). Content: lucide `Download` 16, the label as a bare text node (no wrapping span; default "Download Quell"), lucide `ChevronRight` 16 with `transition-transform duration-200 group-hover:translate-x-px`.
- **Eyebrow:** a `<div class="flex items-center gap-2 text-sm font-medium text-white">`: a 6px white dot (`h-1.5 w-1.5 rounded-full bg-white`), the label as a bare text node, and an optional tag pill `rounded-full border border-white/10 px-2 py-0.5 text-xs text-white/50`.
- **Reveal on scroll:** `initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}`. Used where a section says "Reveal".

## Navigation
- **Layout:** `<header>` 76px tall, static (scrolls away, not positioned), `mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4`. The first-screen wrapper is `relative` so the mobile menu anchors to it.
- **Style:** transparent, no border, no blur.
- **Content:**
  - Left: QuellMark only (no wordmark), 32×32.
  - Center (`hidden md:flex items-center gap-8`): links "Product · Pricing · Changelog · Docs · Company", each `text-sm font-medium text-white/70 transition-colors duration-200 hover:text-white`.
  - Right (`flex items-center gap-3`): PillButton "Download Quell" (`hidden md:inline-flex`), then the EN / 中文 switch (see **Language**), then on mobile a menu button `md:hidden flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5` with lucide `Menu` 18 (`X` 18 when open, `aria-expanded`).
  - Mobile menu (below 768px, when open): an absolutely positioned panel `absolute left-4 right-4 top-[68px] z-30 glass rounded-2xl bg-black/70 p-4` listing the five links as `block rounded-lg px-3 py-2.5 text-[15px] text-white/80 hover:bg-white/5`, then a full-width PillButton "Download Quell" (`mt-3 flex w-full`). Choosing a link closes it.
- **Motion:** header `initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut" }}`; each center link starts at y −10 and opacity 0 with delay 0.1 + i × 0.05 s, 0.5s.

## Hero
- **Layout:** `<section>` `flex flex-1 flex-col items-center justify-center px-6 pt-16 pb-20 text-center md:pt-28`.
- **Content:**
  - Headline `h1.hero-title` `text-4xl md:text-7xl font-semibold tracking-tight leading-[0.9]` (72px / 600 / −1.8px at desktop, 36px on phones), two lines: "Your inbox." in white, line break, then "Untangled" inside `<span class="shine">`.
  - Paragraph `mt-8 max-w-md text-base leading-[1.5] text-white/60`: "Quell is a mail client for people who think in priorities. Private AI on your Mac sorts, summarizes and drafts, so every thread arrives already understood."
  - Actions `mt-10 flex flex-col items-center gap-3`: PillButton "Download Quell", then a `<small class="text-xs text-white/40">` "For macOS 14 or later · Apple silicon and Intel".
- **Motion:** h1 `initial={{ opacity: 0, y: 24 }}` → visible, 0.8s, ease [0.22, 1, 0.36, 1], delay 0.3s; paragraph same with delay 0.5s; actions same with delay 0.7s.

## Menu bar strip
- **Layout:** full-bleed `h-10 border-y border-white/10 bg-black/40 backdrop-blur-md`; inside `mx-auto flex h-full max-w-6xl items-center justify-between px-6 text-xs`.
- **Content:**
  - Left `flex items-center gap-4`: QuellMark 14×14, "Quell" (`font-semibold text-white`), then "File · Edit · View · Mailbox · Message · Help" in `text-white/70`. Items with index > 2 are `hidden sm:inline`, index > 3 also `hidden md:inline`.
  - Right `flex items-center gap-2 text-white/80`: lucide `Search` 14, then "Thu Mar 12  9:24 AM".
- **Motion:** opacity 0 → 1, 0.6s, delay 0.9s.

## Inbox window
- **Layout:** `<section>` `mx-auto max-w-6xl px-6 py-16 md:py-24`. Window `relative overflow-hidden rounded-2xl border border-white/10 bg-[#0e1014]/90 backdrop-blur-2xl`.
- **Content:**
  - Title bar `relative flex h-10 items-center gap-2 border-b border-white/10 px-4`: three 12px dots `#ff5f57`, `#febc2e`, `#28c840` as direct children, and the label "Quell — Inbox" centered on the bar (`absolute left-1/2 -translate-x-1/2 text-xs text-white/50`).
  - Body `grid h-[520px] grid-cols-12`.
  - **Sidebar** `col-span-3 hidden md:flex flex-col gap-1 border-r border-white/10 bg-black/30 p-4`:
    - Button "Compose with Quell": `mb-3 flex w-full items-center justify-center gap-2 rounded-lg bg-white px-3 py-2 text-xs font-semibold text-black`, lucide `Sparkles` 14.
    - Folder rows `flex items-center justify-between rounded-md px-3 py-2 text-xs`, icon 14 + label + count (`text-white/50`): Inbox (`Inbox`, 9, active: `bg-white/10 text-white`), Flagged (`Flag`, 4), Sent (`Send`), Drafts (`File`, 1), Archive (`Archive`), Trash (`Trash2`). Inactive: `text-white/60 hover:bg-white/5`.
    - "Labels" title `mt-5 mb-2 px-3 text-[10px] font-semibold uppercase tracking-widest text-white/40`, then four rows `flex items-center gap-2 px-3 py-1.5 text-xs text-white/70` with an 8px dot: Product #00d2ff, Home #A4F4FD, Trips #f59e0b, Billing #10b981.
  - **Message list** `col-span-12 md:col-span-4 border-r border-white/10 flex flex-col`:
    - Search row `flex items-center gap-2 border-b border-white/10 px-4 py-3 text-xs text-white/40`: lucide `Search` 14, "Search mail".
    - Six rows `border-b border-white/5 px-4 py-3`, the active one `bg-white/[0.06]`. Row: top line sender (`text-xs font-semibold text-white`, with a 6px #3D81E3 dot before it when unread) and time (`text-[11px] text-white/40`), then subject (`mt-1 text-xs text-white/85`), then preview (`mt-0.5 truncate text-[11px] text-white/45`).
      1. Northbeam · "Sprint 41 wrap-up" · "Your squad closed 31 tickets and cut two releases…" · 9:12 AM · unread, active
      2. Ines Morales · "Re: pricing page copy" · "I left comments on the second draft, mostly small…" · 8:47 AM · unread
      3. Paperkite · "Theo mentioned you in Onboarding v3" · "Could we try the darker variant for the hero?" · Yesterday
      4. Ledgerly · "Transfer of $8,920.00 complete" · "Funds should arrive within one business day…" · Yesterday
      5. Shipyard · "Build 1.8.2 is live" · "All 214 checks passed on the release branch." · Tue
      6. Forkline · "Review requested on #1093" · "mara-k asked you to review a pull request." · Tue
  - **Reader** `col-span-5 hidden md:flex flex-col`:
    - Toolbar `flex items-center justify-between border-b border-white/10 px-4 py-2.5`: four icon buttons `flex h-7 w-7 items-center justify-center rounded-md text-white/60 hover:bg-white/5` with lucide `Reply`, `Forward`, `Archive`, `Trash2` (16), and `MoreHorizontal` 16 on the right.
    - Header `px-5 pt-5`: subject `<h3>` "Sprint 41 wrap-up" (`text-[15px] font-semibold`); row `mt-3 flex items-center gap-2.5`: avatar `flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#00d2ff] to-[#0B2551] text-xs font-semibold` with "N", then "Northbeam" (`text-xs font-medium`) over "to me · 9:12 AM" (`text-[11px] text-white/45`), and on the right a pill "Product" (`rounded-full border border-white/10 px-2 py-0.5 text-[10px] text-white/60`).
    - Body `flex-1 space-y-3 overflow-hidden px-5 py-4 text-xs leading-[1.6] text-white/75`:
      - Summary card `rounded-lg border border-white/10 bg-white/[0.04] p-3`: lucide `Sparkles` 13 in #A4F4FD + "Quell summary" (`text-[11px] font-semibold text-[#A4F4FD]`), then "31 tickets closed, 18 merges and one hotfix. Release 1.8 shipped on Tuesday. Nothing needs your reply." (`mt-1.5 text-white/80`).
      - Paragraphs: "Hi all," / "Here is the wrap-up for sprint 41. It was a steady two weeks, and the onboarding rework is now ahead of plan." / "Thirty-one tickets were closed, eighteen branches merged and one hotfix went out on Thursday. Cycle time dropped for the third sprint in a row." / "Reply here if you want the numbers split by team." / "— The Northbeam bot" (`text-white/50`).
      - Attachment pill `inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-[11px] text-white/70`: lucide `Paperclip` 13 + "sprint-41-report.pdf".
- **Motion:** the window enters `initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}`, 0.9s, ease [0.22, 1, 0.36, 1], delay 1.1s.

## Triage
- **Layout:** `<section class="py-20 md:py-28">` holding one container `<div class="mx-auto grid max-w-6xl items-start gap-10 px-6 md:grid-cols-2 md:gap-16">`.
- **Content, left column (Reveal):**
  - Eyebrow "Sorting" with tag "On-device".
  - h2 `.h2-title mt-5 text-3xl md:text-5xl font-semibold tracking-tight leading-[1.02]` (48px / 600 / −1.2px): "Every message," line break "in its place.".
  - Paragraph `mt-6 max-w-md text-base leading-[1.6] text-white/60`: "Quell reads each thread, works out what it wants from you and files the rest out of sight. Your morning starts with five replies, not ninety tabs."
  - Chips `mt-8 flex flex-wrap gap-2`, each `rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-white/70`: "Smart folders", "Remind me later", "Mute digests", "Bulk unsubscribe".
- **Content, right column (Reveal):** card `glass rounded-2xl p-5`:
  - Caption `text-xs text-white/50`: "This morning · 57 messages sorted".
  - Four rows `mt-3 space-y-2`, each `glass rounded-lg p-3`: header `flex items-center justify-between` with a 6px dot in the row color + name (`text-[13px] font-semibold`) and the count (`text-xs text-white/50`), then items `mt-1.5 space-y-1 text-xs text-white/60`:
    - Needs reply (5), dot #ffffff: "Ines Morales — pricing copy", "Owen Park — lease renewal"
    - Waiting on (9), dot #e5e5e5: "Theo — onboarding review", "Paperkite — mention thread"
    - FYI (26), dot #a3a3a3: "Shipyard — build 1.8.2 live", "Forkline — review #1093"
    - Filed away (17), dot #525252: "Ledgerly transfer · Digests · Invoices"
- **Motion:** both columns Reveal.

## Wordmark row
- **Layout:** `<section>` `mx-auto max-w-6xl px-6 py-16 md:py-20`.
- **Content:** kicker `text-center text-xs uppercase tracking-widest text-white/40`: "Chosen by teams who guard their focus". Grid `mt-10 grid grid-cols-2 gap-6 text-center sm:grid-cols-4 lg:grid-cols-8`, each a text wordmark `text-sm font-semibold tracking-tight text-white/50 transition-colors duration-200 hover:text-white`: Northbeam, Paperkite, Ledgerly, Shipyard, Forkline, Tallow, Brightfold, Orrery.
- **Motion:** each name fades in (opacity 0 → 1, y 10 → 0) when in view, 0.5s, staggered 0.05s.

## Testimonials
- **Layout:** `<section>` `mx-auto grid max-w-6xl gap-6 border-t border-white/10 px-6 py-20 md:grid-cols-3 md:py-28`.
- **Content:** three `<figure class="glass rounded-2xl p-6">`: blockquote `text-sm leading-[1.6] text-white/80` wrapped in “ ”; `<figcaption class="mt-6 border-t border-white/10 pt-5">` with name `text-sm font-semibold`, role `text-xs text-white/50`, company `mt-1 text-xs font-semibold uppercase tracking-wide text-white`.
  1. "Our managers got back half a day every week. Quell opens to the three things that matter and hides the other two hundred." · Dana Whitlock · Head of Operations · TALLOW
  2. "The keyboard palette rewired how I read mail. Going back to a folder tree now feels like paperwork." · Ravi Menon · Staff Engineer · BRIGHTFOLD
  3. "It knows a contract from a newsletter without being told. Monday mornings stopped being a chore for the whole team." · Lena Okafor · Design Lead · ORRERY
- **Motion:** each figure Reveal.

## Pricing
- **Layout:** `<section class="pr-section">`, centered column.
- **Content:**
  - Watermark `.pr-mark > .pr-mark-main`: "Your inbox." (`.pr-mark-1`, white) over "Untangled" (`.pr-mark-2`, gradient), 144px / 800 / −0.05em at desktop. A clipped gradient only paints inside its own box, so `.pr-mark-2` carries .2em of bottom padding for the tail of the g and takes it back with a negative margin.
  - Grid `.pr-grid` with three `article.pr-card` (the third also `.pr-card-top`), each: `.pr-tier`, `.pr-price`, `.pr-desc`, `ul.pr-list` of five rows (each row a `.pr-check` circle holding a white lucide `Check` 14 with stroke 3, then the text), then `button.pr-btn` "Choose plan".
    1. Starter · "Free" · "For one person getting a handle on a single busy inbox." · One account / Smart folders and search / Daily digest of what you missed / Remind me later / Mac and iPhone apps
    2. Plus · monthly "$8/mo", yearly "$80/yr" · "For freelancers and founders juggling several inboxes and clients." · Up to 5 accounts / AI summaries on every thread / Drafts in your own voice / Shared labels with one teammate / Priority support
    3. Team · monthly "$16/mo", yearly "$160/yr" · "For teams that share inboxes, hand off threads and answer as one." · Unlimited accounts / Shared inboxes and assignments / Team-wide triage rules / Admin console and SSO / Audit log and data controls
  - Toggle row `.pr-toggle-row`: "Yearly", then `button.pr-toggle` (`role="switch"`, `aria-checked`) holding `.pr-knob`. Off: white track, black knob. On (`.on`): track rgba(255,255,255,0.2), knob white at translateX(24px). Toggling swaps the Plus and Team prices; Starter stays "Free".
- **Motion:** cards lift on hover as in `.pr-card:hover` (600ms). No entrance animation in this section.

## Closing card
- **Layout:** `<section>` `mx-auto max-w-6xl px-6 py-20 md:py-32`. Card `glass relative overflow-hidden rounded-3xl px-8 py-16 text-center md:py-24`.
- **Style:** an inner overlay `pointer-events-none absolute inset-0 opacity-30` with `background: radial-gradient(600px circle at 50% 0%, rgba(255,255,255,0.15), transparent 70%)`.
- **Content:**
  - h2 `.h2-title relative text-4xl md:text-6xl font-semibold tracking-tight leading-[1.02]` (60px / 600): "Mute the noise." line break "Hear what matters.".
  - Paragraph `relative mx-auto mt-6 max-w-md text-sm leading-[1.6] text-white/60`: "Thousands of founders, engineers and operators now open their mail once in the morning and close it before lunch."
  - Buttons `relative mt-10 flex flex-wrap items-center justify-center gap-3`: PillButton "Download Quell", and a ghost button `inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-white/5` with "Book a demo" + lucide `ChevronRight` 16.
- **Motion:** card Reveal. There is no footer after this card.

## Interaction
- **Ribbon (canvas, plain 2D context):** the centerline is a cubic Bézier with control points (−0.15W, 0.95H), (0.4W, 1.05H), (0.72W, 0.95H), (1.0W, −0.12H), where W × H is the window size. On portrait windows (H > W) use (−0.3W, 0.95H), (0.3W, 1.05H), (1.0W, 0.9H), (1.25W, 0.35H) instead, so the ribbon stays in the lower right and does not cross the headline and paragraph; every point is shifted vertically by `sin(t·0.35 + s·3.1) · 0.025H` (t in seconds, s ∈ [0, 1] along the curve). Sample it at 65 points (s = i/64). At each point take the unit normal, a twist angle `θ = 5.2s − 0.3t`, a signed half-width `w = 0.13·max(W, H) · (0.35 + 0.65·sin(πs)) · cos θ` and a facing value `f = |cos θ|`.
  - Glow pass: for each of the 64 segments draw one round-capped stroke along the centerline, width `2|w| + 30`, color `ramp(0.35 + 0.5g)` at alpha `0.035g`, where `g = f · sin(πs)`.
  - Strand pass: 111 strands, strand k at offset `o = 2k/110 − 1`, edge boost `e = |o|⁶`. For each segment draw a 1.2px butt-capped line between the two offset points `p + n·w·o`, brightness `L = (0.25 + 0.75f)(0.45 + 0.55 sin πs) + 0.5ef`, color `ramp(L)` at alpha `0.13 + 0.42L²`.
  - `ramp(v)` interpolates linearly through #091020 → #0B2551 → #00d2ff → #A4F4FD at v = 0, ⅓, ⅔, 1 (clamped). Use `globalCompositeOperation = "lighter"` for both passes and clear the canvas each frame.
  - Device pixel ratio capped at 1.5; redraw at most every 33ms (about 30 fps) with `requestAnimationFrame`; resize the canvas on window resize; cancel the loop on unmount.
- **Reveal:** sections marked Reveal use the shared Reveal values (opacity 0 → 1, y 20px → 0, 700ms, cubic-bezier(.22,1,.36,1), once, root margin −80px).
- **Pricing toggle:** click flips yearly on and off; prices swap instantly; track and knob transition 300ms cubic-bezier(.4,0,.2,1).
- **Hover:** links white/70 → white (200ms); PillButton bg white → white/90 and chevron +1px; folder rows gain bg-white/5; wordmarks white/50 → white; pricing cards lift 12px, scale 1.01 and the border turns rgba(34,211,238,0.7).

## Load
- 0ms nav (600ms); 100–300ms nav links one by one; 300ms headline (800ms); 500ms paragraph; 700ms button and note; 900ms menu bar strip; 1100ms inbox window rises 40px (900ms). The ribbon is drawing from the first frame.

## Responsive
- At 390×844: nav shows QuellMark, the language switch and the round menu button; the center links and the nav PillButton are hidden. Headline 36px on two lines. The first screen still fills 100svh with the menu bar strip at its bottom edge; the strip shows the mark, "Quell", File, Edit, View and the clock.
- Inbox window: only the message list is visible (12 columns); sidebar and reader are hidden.
- Triage: one column, card below the copy. Wordmarks: 2 columns. Testimonials: 1 column.
- Pricing: watermark 56px with "Untangled" in solid #00d2ff; the cards become a horizontal scroll-snap row of 320px cards; the toggle row is centered.
- Closing card: h2 36px, buttons wrap.

## Reduced motion / fallback
- With `prefers-reduced-motion: reduce`: draw the ribbon once at t = 8s and do not animate it; no shimmer (the gradient word stays at background-position 0 center); entrance and Reveal animations are skipped and every element is shown in its final state.

## Language (EN / 中文)
- Switch: `<div role="group" aria-label="Language" class="flex items-center rounded-full border border-white/10 bg-white/5 p-0.5 text-xs font-medium">` holding `<button data-lang="en">EN</button>` and `<button data-lang="zh">中文</button>`, each `rounded-full px-2.5 py-1 transition-colors duration-200`; the active one is `bg-white text-black`, the other `text-white/60 hover:text-white`. It sits in the nav right group, after the PillButton and before the mobile menu button, at every width.
- English is the default. The choice is stored in `localStorage.lang` (read and write wrapped in try/catch) and mirrored to `<html lang>` (`en` / `zh-CN`).
- All copy goes through `t(s)`: `lang === "zh" ? ZH[s] ?? s : s`. Brand, people and company names, prices, file names and times stay in English. Chinese uses Noto Sans SC (already in the font link); in Chinese, `tracking-*` letter spacing is 0 and the large titles get line-height 1.2–1.3.
- The dictionary must be exactly this:

```json
{
 "Quell · Your inbox. Untangled": "Quell · 收件箱，从此理清",
 "Product": "产品",
 "Pricing": "价格",
 "Changelog": "更新日志",
 "Docs": "文档",
 "Company": "公司",
 "Download Quell": "下载 Quell",
 "Your inbox.": "你的收件箱",
 "Untangled": "从此理清",
 "Quell is a mail client for people who think in priorities. Private AI on your Mac sorts, summarizes and drafts, so every thread arrives already understood.": "Quell 是为按轻重缓急做事的人打造的邮件客户端。AI 在你的 Mac 本地完成分类、摘要和起草，每封邮件到你面前时，要点都已理好。",
 "For macOS 14 or later · Apple silicon and Intel": "适用于 macOS 14 及以上 · 支持 Apple 芯片与 Intel",
 "File": "文件",
 "Edit": "编辑",
 "View": "显示",
 "Mailbox": "邮箱",
 "Message": "邮件",
 "Help": "帮助",
 "Thu Mar 12 9:24 AM": "3月12日 周四 上午9:24",
 "Quell — Inbox": "Quell — 收件箱",
 "Compose with Quell": "用 Quell 写邮件",
 "Inbox": "收件箱",
 "Flagged": "已标记",
 "Sent": "已发送",
 "Drafts": "草稿",
 "Archive": "归档",
 "Trash": "废纸篓",
 "Labels": "标签",
 "Home": "家庭",
 "Trips": "出行",
 "Billing": "账单",
 "Search mail": "搜索邮件",
 "9:12 AM": "上午9:12",
 "8:47 AM": "上午8:47",
 "Sprint 41 wrap-up": "第 41 轮迭代总结",
 "Your squad closed 31 tickets and cut two releases…": "你的小组关闭了 31 个工单，发布了两个版本……",
 "Re: pricing page copy": "回复：价格页文案",
 "I left comments on the second draft, mostly small…": "第二稿我留了批注，大多是小改动……",
 "Yesterday": "昨天",
 "Theo mentioned you in Onboarding v3": "Theo 在「新手引导 v3」里提到了你",
 "Could we try the darker variant for the hero?": "首屏能不能试试深色那一版？",
 "Transfer of $8,920.00 complete": "$8,920.00 转账已完成",
 "Funds should arrive within one business day…": "款项预计一个工作日内到账……",
 "Tue": "周二",
 "Build 1.8.2 is live": "1.8.2 版本已上线",
 "All 214 checks passed on the release branch.": "发布分支上的 214 项检查全部通过。",
 "Review requested on #1093": "#1093 请你审阅",
 "mara-k asked you to review a pull request.": "mara-k 请你审阅一个合并请求。",
 "to me · 9:12 AM": "发给我 · 上午9:12",
 "Quell summary": "Quell 摘要",
 "31 tickets closed, 18 merges and one hotfix. Release 1.8 shipped on Tuesday. Nothing needs your reply.": "关闭 31 个工单，合并 18 次，修复一个紧急问题。1.8 版已在周二发布。无需你回复。",
 "Hi all,": "大家好：",
 "Here is the wrap-up for sprint 41. It was a steady two weeks, and the onboarding rework is now ahead of plan.": "这是第 41 轮迭代的总结。这两周进展平稳，新手引导的改版已经提前于计划。",
 "Thirty-one tickets were closed, eighteen branches merged and one hotfix went out on Thursday. Cycle time dropped for the third sprint in a row.": "本轮关闭了三十一个工单，合并了十八个分支，周四发出一个紧急修复。交付周期已连续第三轮缩短。",
 "Reply here if you want the numbers split by team.": "如需按团队拆分的数据，直接回复这封邮件。",
 "— The Northbeam bot": "—— Northbeam 机器人",
 "Sorting": "自动分拣",
 "On-device": "本地运行",
 "Every message,": "每一封邮件，",
 "in its place.": "各归其位。",
 "Quell reads each thread, works out what it wants from you and files the rest out of sight. Your morning starts with five replies, not ninety tabs.": "Quell 会读懂每一串邮件，判断它需要你做什么，其余的都替你收好。早上打开，只剩五封要回，而不是九十个标签页。",
 "Smart folders": "智能文件夹",
 "Remind me later": "稍后提醒",
 "Mute digests": "静音简报",
 "Bulk unsubscribe": "批量退订",
 "This morning · 57 messages sorted": "今天上午 · 已分拣 57 封",
 "Needs reply": "待回复",
 "Ines Morales — pricing copy": "Ines Morales — 价格页文案",
 "Owen Park — lease renewal": "Owen Park — 续租合同",
 "Waiting on": "等待对方",
 "Theo — onboarding review": "Theo — 新手引导审阅",
 "Paperkite — mention thread": "Paperkite — 提及讨论",
 "FYI": "仅供知悉",
 "Shipyard — build 1.8.2 live": "Shipyard — 1.8.2 已上线",
 "Forkline — review #1093": "Forkline — 审阅 #1093",
 "Filed away": "已归档",
 "Ledgerly transfer · Digests · Invoices": "Ledgerly 转账 · 简报 · 发票",
 "Chosen by teams who guard their focus": "珍惜专注力的团队都在用",
 "Our managers got back half a day every week. Quell opens to the three things that matter and hides the other two hundred.": "我们的经理每周省下半天。打开 Quell 只看到最要紧的三件事，另外两百封都被收了起来。",
 "Head of Operations": "运营负责人",
 "The keyboard palette rewired how I read mail. Going back to a folder tree now feels like paperwork.": "快捷命令面板彻底改变了我看邮件的方式。再回到层层文件夹，感觉就像在填表。",
 "Staff Engineer": "资深工程师",
 "It knows a contract from a newsletter without being told. Monday mornings stopped being a chore for the whole team.": "不用教它，它就分得清合同和简报。整个团队的周一早上不再是苦差事。",
 "Design Lead": "设计负责人",
 "Starter": "入门版",
 "Free": "免费",
 "For one person getting a handle on a single busy inbox.": "适合想先理清一个繁忙邮箱的个人。",
 "One account": "一个账户",
 "Smart folders and search": "智能文件夹与搜索",
 "Daily digest of what you missed": "每日错过邮件简报",
 "Mac and iPhone apps": "Mac 与 iPhone 应用",
 "Choose plan": "选择方案",
 "For freelancers and founders juggling several inboxes and clients.": "适合同时照看多个邮箱与客户的自由职业者。",
 "Up to 5 accounts": "最多 5 个账户",
 "AI summaries on every thread": "每串邮件都有 AI 摘要",
 "Drafts in your own voice": "按你的口吻起草回复",
 "Shared labels with one teammate": "与一位同事共享标签",
 "Priority support": "优先支持",
 "Team": "团队版",
 "For teams that share inboxes, hand off threads and answer as one.": "适合共用邮箱、交接邮件、统一回复的团队。",
 "Unlimited accounts": "账户数量不限",
 "Shared inboxes and assignments": "共享邮箱与任务分派",
 "Team-wide triage rules": "全团队统一的分拣规则",
 "Admin console and SSO": "管理后台与单点登录",
 "Audit log and data controls": "审计日志与数据管控",
 "Yearly": "按年付费",
 "Mute the noise.": "关掉噪音，",
 "Hear what matters.": "只听要紧事。",
 "Thousands of founders, engineers and operators now open their mail once in the morning and close it before lunch.": "成千上万的创业者、工程师和运营人，如今早上打开一次邮箱，午饭前就能合上。",
 "Book a demo": "预约演示",
 "Language": "语言",
 "Menu": "菜单",
 "Reply": "回复",
 "Forward": "转发",
 "Delete": "删除",
 "More": "更多"
}
```

## Design constraints
- Colors are only #0c0c0c, #0e1014, white at the listed opacities, the gradient stops #091020 / #0B2551 / #A4F4FD / #00d2ff, the brand dot #3D81E3, the window dots and the four label dots. No other accent.
- Depth comes from translucency, blur and 1px white hairlines. The only drop shadow on the page is the pricing button's hover glow.
- Gradients appear only on the shimmering word, the watermark, the avatar bubble, the glass hairline, the pricing cards and the closing card glow.
- Every button is a full pill. Cards use 8px, 16px, 24px or 44px radii only.
- One family, Inter, at weights 400, 500, 600 and 800 (800 only in the watermark).
- No photos, no video, no real company names or logos, and no footer.
- Do not add sections, badges, icons or copy that are not listed above.

## Acceptance check (1440×900 and 390×844)
- The first screen fills the window exactly: nav at the top, the two-line headline centered, the 40px menu bar strip touching the bottom edge; no horizontal scroll at 2560, 1440, 1280 or 390 wide.
- The blue ribbon runs from the lower-left corner to the top-right corner behind the headline and visibly twists over a few seconds.
- "Untangled" shows a cyan highlight sliding left to right every 6s.
- The inbox window rises in after the menu bar strip; at 390 only the message list shows.
- Clicking the Yearly toggle changes $8/mo → $80/yr and $16/mo → $160/yr and moves the knob right.
- Switching to 中文 translates every label, and the choice survives a reload.
- Content: no real brands, logos or domains.
