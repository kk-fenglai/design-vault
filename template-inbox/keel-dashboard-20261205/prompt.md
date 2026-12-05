# Prompt: Keel "Good morning, Mara" banking dashboard

Build a one-screen **logged-in banking dashboard for a fictional business bank, Keel**. The first view is a near-black app with a 240px black sidebar on the left and, on the right, a 40px light-weight greeting, a row of four account cards (the selected one turns cream), a cream cash-flow panel with an up-and-down bar chart drawn in SVG, a dark quick-actions panel, an account-details panel and a cream transactions list below. Picking an account or a time range shows a pulsing skeleton for 650ms and then new numbers and new bars from fake data; the transactions list can be searched and filtered, and an empty result shows a "Clear filters" state; hovering a bar shows a tooltip with that period's money in, money out and net. Use React with Tailwind CSS v4, motion/react for animation and lucide-react for icons. No images: everything is drawn in code, the chart included. Fonts: Inter 300, 400 and 500, JetBrains Mono 400 and Noto Sans SC 300–500, all from Google Fonts. No backend: every balance, bar and transaction is computed from data in the file. With an EN / 中文 switch (English by default).

## Scene and scale
- Background #040503 on the whole viewport; the sidebar paints #000000 on itself. No gradients, textures or images.
- Reference viewport 1440×900. The app fills exactly one viewport: root `flex h-dvh overflow-hidden`. The sidebar does not scroll; the main column is the scroll container (`min-w-0 flex-1 overflow-y-auto`).
- Columns at 1440: sidebar 240px, main column 1200px; inside it a content container `mx-auto w-full max-w-[1152px] px-10 pb-12 pt-8 max-md:px-4 max-md:pb-8 max-md:pt-5`.
- Sizes below are in px at 1440. Between 768px and 1100px the main grid stacks (see Responsive); below 768px the phone rules apply.
- Radius scale: 8px buttons, tiles, inputs and chips (`rounded-lg`), 16px panels and account cards (`rounded-2xl`), full for pills and avatars.

## Global styles
Load this exact Google Fonts stylesheet: `https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&family=JetBrains+Mono:wght@400&family=Noto+Sans+SC:wght@300;400;500&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-background: #040503;
  --color-surface: #efece6;
  --color-surface-deep: #e4e1da;
  --color-foreground: #efece6;
  --color-body: #bfbcb7;
  --color-muted: #8e8c87;
  --color-subtle: #5c5a56;
  --color-ink: #1a1a1a;
  --color-ink-2: #2a2a2a;
  --color-ink-3: #3a3a3a;
  --color-mint: #a5efd9;
  --color-mint-deep: #1f6f58;
  --color-line: #302f2f;
  --color-rule: #d6d3cc;
  --color-rule-soft: #e0ddd6;
  --color-skeleton: #dcd9d2;
}
html, body { height: 100%; overflow: hidden; }
html { background: #040503; color: #efece6; -webkit-font-smoothing: antialiased; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .display { line-height: 1.3; }
.panel-shadow { box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2); }
.tabular { font-variant-numeric: tabular-nums; }
.scroll-thin { scrollbar-width: thin; scrollbar-color: #302f2f transparent; }
@keyframes skeleton-pulse { 50% { opacity: 0.45; } }
.skeleton { background: #dcd9d2; animation: skeleton-pulse 1.2s ease-in-out infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
.spin { animation: spin 0.9s linear infinite; }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
```
- Headings (`h1`, `h2`) are Inter 300 (`font-light`), `tracking-[-0.01em]`, with the class `display`. Body text is Inter 400. Amounts and the wordmark are Inter 500. Labels are JetBrains Mono 400, 11px or 12px, uppercase, `tracking-[0.08em]`. Every amount carries `tabular`.
- Logo mark: this exact SVG inside a `size-9 rounded-lg bg-foreground p-2 text-ink` square: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="7" fill="currentColor"/></svg>`.
- Money format: two decimals with thousands commas (`1,284,920.40`); positive flows are written "+ 25,000.00", negative "− 4,200.00" (U+2212 minus, one space). Balances carry a `USD` prefix in `font-mono text-[11px] font-normal text-muted mr-1.5`. Compact chart labels: ≥ 1,000,000 → one decimal + "M" (`1.2M`), ≥ 1,000 → no decimals + "K" (`64K`), else the integer.

## Sidebar
- **Layout:** `<aside>` `hidden md:flex h-full w-[240px] shrink-0 flex-col border-r border-line bg-black`.
- **Style:** flat #000000, 1px right rule #302f2f, no shadow.
- **Content:**
  - Brand row `flex h-16 items-center gap-3 px-5`: logo mark + "Keel" (`text-[18px] font-medium tracking-[-0.01em]`).
  - Entity row (static, `role="presentation"`) `mx-3 mt-2 flex h-12 items-center gap-3 rounded-lg bg-ink px-3`: a `flex size-7 items-center justify-center rounded-md bg-ink-2 font-mono text-[11px]` box "NL", "Northbeam Labs" (`min-w-0 flex-1 truncate text-[14px]`), `lucide ChevronsUpDown 14` in `text-muted`.
  - Nav `mt-6 flex flex-col gap-1 px-3`: links `flex h-10 items-center gap-3 rounded-lg px-3 text-[15px] transition-colors duration-300` with lucide icons at 18: "Home" `House` (active: `bg-ink text-foreground`), "Accounts" `Landmark`, "Payments" `Send`, "Cards" `CreditCard`, "Raise" `Rocket` (inactive: `text-body hover:bg-ink hover:text-foreground`). Links are `<a href="#">` whose click is prevented; this template is one screen.
  - Bottom block `mt-auto px-3 pb-4`: a "Settings" link (`Settings` icon, same inactive style), then a user row `mt-3 flex items-center gap-3 border-t border-line px-2 pt-4`: avatar `flex size-9 items-center justify-center rounded-full bg-ink-2 font-mono text-[12px]` "ML", and a column "Mara Lindqvist" (`text-[14px]`) over "Admin" (`text-[12px] text-muted`).
- **Motion:** none.

## Header
- **Layout:** `flex items-end justify-between gap-6 max-md:flex-col max-md:items-stretch max-md:gap-4`.
- **Content:**
  - Left: date label `font-mono text-[12px] uppercase tracking-[0.08em] text-muted` "Saturday, December 5"; headline `<h1 class="display mt-2 text-[40px] font-light leading-[1.15] tracking-[-0.01em] max-md:text-[30px]">Good morning, Mara</h1>`.
  - Right `flex items-center gap-3`: the language switch (see Language), then the button `flex h-10 items-center gap-2 rounded-lg bg-foreground px-4 text-[14px] font-medium text-ink transition-opacity duration-300 hover:opacity-85` with `lucide Send 14` and "Send a payment" (opens the toast, see Interaction).
- **Motion:** part of the load stagger.

## Accounts row
- **Layout:** a caption row `mt-8 flex items-baseline justify-between font-mono text-[11px] uppercase tracking-[0.08em] text-muted` with "Accounts" on the left and "Total USD 8,221,351.15" on the right (`tabular`); then `mt-3 grid grid-cols-4 gap-3 max-lg:grid-cols-2 max-md:flex max-md:snap-x max-md:snap-mandatory max-md:overflow-x-auto max-md:-mx-4 max-md:px-4 max-md:pb-1`.
- **Style:** cards `flex h-[120px] flex-col justify-between rounded-2xl p-5 text-left transition-colors duration-300 max-md:w-[240px] max-md:shrink-0 max-md:snap-start`; selected `bg-surface text-ink`, unselected `bg-ink text-foreground hover:bg-ink-2`. Each card is a `<button aria-pressed>`.
- **Content:** per card (data in States and data):
  - Top row `flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.08em]`: left `flex items-center gap-2` the account name (`text-subtle` when selected, `text-body` otherwise) and, for accounts with an APY, a chip `rounded border px-1.5 py-0.5 text-[10px]` reading "{apy} APY" (`border-mint-deep/40 text-mint-deep` when selected, `border-mint/40 text-mint` otherwise); right `text-muted` "•• {last4}".
  - Amount `text-[26px] font-medium leading-none tracking-[-0.01em] tabular` with the `USD` prefix.
- **Motion:** background color 300ms on hover and on selection.

## Cash flow panel
- **Layout:** the main grid `mt-4 grid grid-cols-[minmax(0,1fr)_320px] gap-4 max-lg:grid-cols-1`; this panel is its first cell: `rounded-2xl bg-surface p-7 text-ink max-md:p-5`.
- **Content:**
  - Header `flex items-center justify-between gap-4`: `<h2 class="display whitespace-nowrap text-[24px] font-light leading-[1.15]">Cash flow</h2>` and the range control `flex rounded-lg bg-surface-deep p-1` with four `<button aria-pressed>` `h-8 min-w-[52px] rounded-md px-3 max-md:min-w-0 max-md:px-2.5 font-mono text-[12px] uppercase transition-colors duration-200`: pressed `bg-ink text-foreground`, otherwise `text-subtle hover:text-ink`. Labels "7D", "30D", "90D", "12M"; default 30D.
  - Stats (each item `max-md:flex max-md:items-baseline max-md:justify-between`) `mt-6 grid grid-cols-3 gap-6 border-b border-rule pb-6 max-md:grid-cols-1 max-md:gap-3`: each a label `font-mono text-[11px] uppercase tracking-[0.08em] text-muted` and a value `mt-2 text-[24px] font-medium leading-none tabular max-md:mt-0 max-md:text-[17px]`: "Money in" (+ sum of in), "Money out" (− sum of out), "Net change" (signed in − out; `text-mint-deep` when positive, `text-ink` otherwise).
  - Legend `mt-5 flex items-center gap-5 font-mono text-[11px] uppercase tracking-[0.08em] text-muted`: a `size-2 rounded-sm bg-ink` swatch + "Money in", a `size-2 rounded-sm bg-body` swatch + "Money out".
  - Chart `relative mt-4 h-[240px] max-md:h-[200px]`, drawn by the rules in Chart.
- **Motion:** after each load the bars fade in, opacity 0 → 1, 300ms easeOut.

## Chart
- **Implementation:** one inline `<svg>` sized to its container in CSS pixels. Measure the container width W with a `ResizeObserver`; H is 240 (200 below 768px). No chart library.
- **Geometry:** padding top 12, bottom 28, left 0, right 52. `plotW = W − 52`, `plotH = H − 40`, zero line at `mid = 12 + plotH / 2`. `M = 1.1 × max(largest in, largest out)`. Slot width `slot = plotW / n`; bar width `bw = min(0.56 × slot, 24)`; bar i is centered in slot i (x = i·slot + (slot − bw)/2).
- **Marks:** money-in bar spans y = `mid − in/M · plotH/2` to y = `mid`, fill #1a1a1a, `rx 2`; money-out bar spans y = `mid` to y = `mid + out/M · plotH/2`, fill #bfbcb7, `rx 2`. Top and bottom gridlines at y = 12 and y = 12 + plotH, `stroke #d6d3cc`, `stroke-dasharray "3 4"`, from x 0 to plotW; zero line solid `stroke #bfbcb7` 1px.
- **Labels:** right axis at x = plotW + 10, `font-family JetBrains Mono`, 10px, fill #8e8c87, `dominant-baseline middle`: "+{compact M}" at y 12, "0" at mid, "−{compact M}" at y 12 + plotH. X labels at y = H − 8, `text-anchor middle`, same font, under the slot centers of tick indices: every index i where `(n − 1 − i) % step === 0`, with step 1 (7D), 5 (30D), 2 (90D), 1 (12M).
- **Hover:** on `pointermove` over the svg, `i = clamp(floor(x / slot), 0, n − 1)` (x relative to the svg); `pointerleave` clears it. The hovered slot gets a band behind the bars: `rect` x = i·slot, y = 12, width slot, height plotH, fill #e4e1da. The tooltip is an HTML box `pointer-events-none absolute top-0 z-10 w-[188px] rounded-lg bg-ink px-3 py-2.5 text-foreground panel-shadow`, left = `clamp(i·slot + slot/2 − 94, 0, W − 188)` px: a title `font-mono text-[11px] uppercase tracking-[0.08em] text-muted` and three rows `mt-1.5 flex justify-between text-[13px] tabular`: "In" / "+ {in}", "Out" / "− {out}", "Net" / signed net (`font-medium`, `text-mint` when positive). It appears with opacity 0 → 1, 150ms.

## Quick actions
- **Layout:** the right column of the main grid `flex flex-col gap-4`; this panel `rounded-2xl bg-ink p-5`; tiles `mt-4 grid grid-cols-2 gap-2 max-lg:grid-cols-4 max-md:grid-cols-2`.
- **Content:** title `font-mono text-[11px] uppercase tracking-[0.08em] text-muted` "Quick actions"; four `<button>` tiles `flex h-[88px] flex-col justify-between rounded-lg bg-ink-2 p-3.5 text-left text-[14px] text-foreground transition-colors duration-300 hover:bg-ink-3` each with a lucide icon at 18 over its label: `Send` "Send", `ArrowDownLeft` "Request", `ArrowLeftRight` "Move", `Download` "Export".
- **Motion:** hover background 300ms. Export has its own saving states (States and data).

## Account details
- **Layout:** `rounded-2xl bg-surface p-5 text-ink` under Quick actions.
- **Content:** title `flex items-center gap-2 text-[16px]` with `lucide Landmark 16` and "Account details"; then four rows `flex items-center justify-between border-b border-rule-soft py-2.5 text-[13px] last:border-b-0` (labels `text-subtle`): "Account" / the account name; "Routing number" / `font-mono` "•••• 2210"; "Account number" / `font-mono` "•••• •••• {last4}"; "Interest" / "{apy} APY" or "—". It updates instantly on account change (no skeleton).

## Transactions panel
- **Layout:** `mt-4 rounded-2xl bg-surface p-7 text-ink max-md:p-5`.
- **Content:**
  - Header `flex flex-wrap items-center justify-between gap-4`: left `flex items-baseline gap-3 max-md:flex-col max-md:gap-1`: `<h2 class="display text-[24px] font-light leading-[1.15]">Transactions</h2>` and a scope label `font-mono text-[11px] uppercase tracking-[0.08em] text-muted` "{account name} · {period}" (period "Last 7 days", "Last 30 days", "Last 90 days", "Last 12 months"). Right `flex flex-wrap items-center gap-2 max-md:w-full`: a search field (`relative max-md:w-full`, `lucide Search 14` at `absolute left-3 top-1/2 -translate-y-1/2 text-muted`, input `h-9 w-[240px] rounded-lg border border-rule bg-transparent pl-9 pr-3 text-[14px] text-ink outline-none transition-colors duration-200 placeholder:text-muted focus:border-ink max-md:w-full`, placeholder "Search transactions"), then three filter pills `<button aria-pressed>` `h-9 rounded-full border px-4 text-[13px] transition-colors duration-200`: pressed `border-ink bg-ink text-foreground`, otherwise `border-rule text-subtle hover:border-muted`: "All", "Money in", "Money out".
  - Column header `mt-5 grid grid-cols-[96px_minmax(0,1fr)_120px_160px] gap-4 border-b border-rule pb-2 font-mono text-[11px] uppercase tracking-[0.08em] text-muted max-md:hidden`: "Date", "Counterparty", "Method", "Amount" (right aligned).
  - Rows `-mx-3 grid grid-cols-[96px_minmax(0,1fr)_120px_160px] items-center gap-4 rounded-lg border-b border-rule-soft px-3 py-3 text-[14px] transition-colors duration-200 hover:bg-[#e9e6e0] max-md:grid-cols-[minmax(0,1fr)_auto] max-md:gap-3`: date `font-mono text-[12px] text-subtle max-md:hidden`; counterparty `flex min-w-0 items-center gap-3` with an avatar `flex size-8 shrink-0 items-center justify-center rounded-full bg-ink font-mono text-[10px] text-foreground` (first letters of the first two words, uppercase), then a column with the name (`truncate`) and the category (`text-[12px] text-muted`; below 768px it reads "{date} · {category}"); method `font-mono text-[11px] uppercase tracking-[0.08em] text-subtle max-md:hidden`; amount `text-right font-mono text-[14px] tabular`, `text-mint-deep` with "+ " for money in, `text-ink` with "− " for money out.
  - Show more `mt-4 flex justify-center`: when more rows match than are visible, a button `h-9 rounded-full border border-rule px-4 text-[13px] transition-colors duration-200 hover:border-ink` "Show {k} more" (k = min(8, remaining)).
- **Motion:** row hover background 200ms; rows fade in with the bars after a load.

## Interaction
- Account card click: select the account and start a load (States and data). Range button click: same. Clicking the already selected account or range does nothing.
- Search: filters on every keystroke, case-insensitive, matching the counterparty name or the category in either language. Filter pills: "Money in" keeps amount > 0, "Money out" keeps amount < 0. Changing account, range, search or filter resets the visible count to 8.
- "Clear filters" empties the search and sets the filter to All.
- Toast: "Send a payment", "Send", "Request" and "Move" show a toast `fixed bottom-6 left-1/2 z-50 flex h-11 -translate-x-1/2 items-center gap-2 rounded-lg bg-foreground px-4 text-[14px] text-ink panel-shadow` with `lucide Info 16` and "Payments are off in this preview." for 2400ms, entering with `initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} transition={{ duration: 0.25, ease: [0.33, 1, 0.68, 1] }}`; a new toast restarts the timer.
- Chart hover: see Chart.

## States and data
- **Data shapes:**
  - `type AccountId = "operating" | "reserve" | "payroll" | "treasury"`
  - `type Range = "7D" | "30D" | "90D" | "12M"`
  - `type Account = { id: AccountId; name: string; last4: string; balance: number; apy?: string; dayIn: number; dayOut: number; seed: number; failsFirst?: boolean }`
  - `type Txn = { id: string; account: AccountId; daysAgo: number; name: string; category: string; method: "ACH" | "Wire" | "Card" | "Transfer"; amount: number }`
  - `type Point = { label: string; title: string; in: number; out: number }`
  - `type Status = "loading" | "ready" | "error"` (one status for the cash-flow and transactions panels)
- **Accounts, exact data:**
  - operating: "Operating", last4 "3844", balance 1284920.40, dayIn 18400, dayOut 15200, seed 0.4
  - reserve: "Reserve", "7120", 2650000.00, apy "4.1%", dayIn 2100, dayOut 600, seed 1.1
  - payroll: "Payroll", "5561", 186430.75, dayIn 9800, dayOut 9500, seed 2.3
  - treasury: "Treasury", "0094", 4100000.00, apy "4.6%", dayIn 4200, dayOut 1200, seed 3.0, failsFirst true
  - Default selection: operating, 30D.
- **Ranges:** 7D → n 7 points of d 1 day; 30D → n 30, d 1; 90D → n 13, d 7; 12M → n 12, d 30. Transactions shown for a range are those with `daysAgo < span`, span 7 / 30 / 90 / 365.
- **Series formula** (today is Saturday, December 5, 2026; i = 0 is the oldest point): `in_i = round2(dayIn · d · (1 + 0.32 · sin(1.9 · i + seed)))`, `out_i = round2(dayOut · d · (1 + 0.28 · cos(1.3 · i + 2 · seed)))`, where `round2(x) = Math.round(x · 100) / 100`. Labels: for d 1 the point's date is December 5 minus (n − 1 − i) days, label and title "Dec 5" (zh "12月5日"); for d 7 the point's end date is December 5 minus (n − 1 − i)·7 days, label "Dec 5", title "Week to Dec 5" (zh label "12月5日", title "截至12月5日的一周"); for 12M point i is month i of 2026, label "Jan"…"Dec" (zh "1月"…"12月"), title "Jan 2026" (zh "2026年1月"). Build dates with `new Date(2026, 11, 5 − k)`; month names Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec.
- **Transactions, exact data in this order** (account, daysAgo, name, category, method, amount):
  - t1 operating 0 "Harbor Ventures" "Investment" Wire 250000.00
  - t2 operating 0 "Lumen Studio" "Design" ACH −4200.00
  - t3 operating 1 "Arlo Benítez" "Contractor" ACH −8750.00
  - t4 operating 1 "Cloudmesh" "Infrastructure" Card −2318.42
  - t5 operating 3 "Pinecrest Realty" "Rent" ACH −18500.00
  - t6 operating 4 "Northwind Retail" "Customer payment" ACH 42600.00
  - t7 operating 6 "Fieldnote Legal" "Legal" Wire −6400.00
  - t8 operating 9 "Orbit Analytics" "Customer payment" Wire 31250.00
  - t9 operating 12 "Tessellate" "Software" Card −1188.00
  - t10 operating 15 "Kitebird Travel" "Travel" Card −3412.67
  - t11 operating 21 "Northwind Retail" "Customer payment" ACH 38900.00
  - t12 operating 27 "Pinecrest Realty" "Rent" ACH −18500.00
  - t13 operating 45 "Orbit Analytics" "Customer payment" Wire 29800.00
  - t14 operating 70 "Ferrous Hardware" "Equipment" Card −12940.00
  - t15 operating 160 "Juniper Seed Fund" "Investment" Wire 500000.00
  - r1 reserve 2 "Interest" "Yield" Transfer 8922.31
  - r2 reserve 18 "Transfer from Operating" "Transfer" Transfer 100000.00
  - r3 reserve 33 "Interest" "Yield" Transfer 8640.12
  - p1 payroll 1 "December payroll" "Payroll" ACH −142380.55
  - p2 payroll 2 "Transfer from Operating" "Transfer" Transfer 150000.00
  - p3 payroll 16 "Cobalt Benefits" "Benefits" ACH −11240.00
  - p4 payroll 31 "November payroll" "Payroll" ACH −139870.10
  - q1 treasury 9 "T-bill coupon" "Yield" Transfer 15720.00
  - q2 treasury 40 "Treasury purchase" "Investment" Transfer −1000000.00
  - Date column: daysAgo 0 → "Today", 1 → "Yesterday", otherwise the date ("Nov 27"; zh "11月27日").
- **State list:**
  - Loading: every account or range change sets status `loading` for 650ms (900ms for an account with `failsFirst` that has not loaded yet). Skeletons: each stat value becomes `skeleton mt-2 h-6 w-28 rounded-md`; the chart area becomes `skeleton h-full w-full rounded-xl`; the transactions list becomes six rows `flex items-center gap-3 border-b border-rule-soft py-3`, each a `skeleton size-8 rounded-full`, a `skeleton h-3 w-40 rounded` and a `skeleton ml-auto h-3 w-20 rounded`. The panel headers, range control, search and filters stay visible. A load started while another is running replaces it (keep a load counter and ignore stale timers).
  - Ready: stats, bars and rows render from the data; bars and rows fade in.
  - Error: the first load of Treasury ends in status `error`. The cash-flow panel keeps its header and replaces stats, legend and chart with `flex h-[330px] flex-col items-center justify-center text-center`: `lucide CloudOff 22` in `text-muted`, "Couldn't load Treasury activity" (`mt-3 text-[18px] font-light`), "The custodian didn't respond in time. The balance above is from 09:41." (`mt-1 max-w-[340px] text-[14px] text-subtle`), and a button `mt-5 flex h-10 items-center gap-2 rounded-lg bg-ink px-4 text-[14px] text-foreground panel-shadow transition-opacity duration-300 hover:opacity-85` with `lucide RotateCcw 14` and "Try again". The transactions list shows `py-14 text-center text-[14px] text-subtle` "Activity is unavailable until Treasury reconnects." Until Try again succeeds, every Treasury load (including a range change) ends in this error. Try again runs a normal 650ms load that succeeds; from then on Treasury loads normally until the page is reloaded.
  - Saving (Export tile): click → label "Preparing…" with `lucide LoaderCircle 18` spinning (`spin`) for 1200ms, the tile disabled → label "Exported" with `lucide Check 18` in `text-mint` for 1800ms → back to "Export" with `Download`.
  - Empty, filters: when the search or filter removes every row: `flex flex-col items-center py-14 text-center` with `lucide SearchX 22` in `text-muted`, "No transactions match these filters" (`mt-3 text-[18px] font-light`), "Try another search or show all transactions." (`mt-1 text-[14px] text-subtle`) and a button `mt-5 h-9 rounded-full border border-ink px-4 text-[13px] transition-colors duration-200 hover:bg-ink hover:text-foreground` "Clear filters". Reached with Reserve · 7D · Money out, or by searching "zzz".
  - Empty, period: when the account has no transactions in the range at all (Treasury · 7D): the same block with `lucide CalendarX 22`, "No transactions in this period" and "Pick a longer range to see older activity.", no button.
  - Many rows: Operating · 30D has 12 rows and Operating · 12M has 15; 8 show first, then "Show 4 more" / "Show 7 more". The main column is the only scroll container.
- **Main flow script:**
  1. Page opens on Operating · 30D: stats, 30 bars, 8 rows and "Show 4 more".
  2. Visitor hovers the chart → the slot band and the tooltip follow the pointer.
  3. Visitor clicks 90D → 650ms skeleton → 13 weekly bars, new totals, 14 rows with "Show 6 more".
  4. Visitor clicks the Reserve card → it turns cream, the Operating card turns ink → skeleton → Reserve numbers; Account details shows "4.1% APY".
  5. Visitor types "zzz" → "No transactions match these filters" → "Clear filters" brings the rows back.
  6. Visitor clicks Treasury → 900ms skeleton → error block → "Try again" → skeleton → Treasury data.
  7. Visitor clicks Export → "Preparing…" → "Exported" → "Export".
- **Local state:** selection, range, search, filter, visible count, status, the Treasury-loaded flag, the export phase and the toast live in memory and reset on reload; only the language persists (`localStorage.lang`).

## Language (EN / 中文)
- Switch: `<div role="group" aria-label="Language" class="flex h-10 items-center rounded-lg bg-ink p-1">` with `<button data-lang="en">EN</button>` and `<button data-lang="zh">中文</button>`, each `h-8 rounded-md px-3 text-[13px] text-body transition-colors duration-200 aria-pressed:bg-ink-2 aria-pressed:text-foreground`. Placed left of "Send a payment" at 1440 and in the phone top bar at 390.
- Default `en`; saved to `localStorage.lang` (reads and writes wrapped in try/catch); sets `<html lang>` to `en` or `zh-CN`.
- `t(s)` returns `ZH[s]` when the language is zh and the key exists, otherwise `s`. Static strings, account names, categories, transaction names and methods go through `t()`; counterparty company names have no key and stay English. Dates, range labels and periods use the per-language formats given in States and data and in the dictionary.
- The dictionary, must be exactly this:
```json
{
  "Keel": "Keel",
  "Northbeam Labs": "Northbeam Labs",
  "Home": "首页",
  "Accounts": "账户",
  "Payments": "付款",
  "Cards": "卡片",
  "Raise": "融资",
  "Settings": "设置",
  "Admin": "管理员",
  "Open menu": "打开菜单",
  "Close menu": "关闭菜单",
  "Saturday, December 5": "12月5日 星期六",
  "Good morning, Mara": "早上好，Mara",
  "Send a payment": "发起付款",
  "Total": "合计",
  "Operating": "运营",
  "Reserve": "储备",
  "Payroll": "工资",
  "Treasury": "国债",
  "APY": "年化",
  "Cash flow": "现金流",
  "7D": "7天",
  "30D": "30天",
  "90D": "90天",
  "12M": "12个月",
  "Money in": "收入",
  "Money out": "支出",
  "Net change": "净变化",
  "In": "收入",
  "Out": "支出",
  "Net": "净额",
  "Quick actions": "快捷操作",
  "Send": "付款",
  "Request": "收款",
  "Move": "转账",
  "Export": "导出",
  "Preparing…": "正在准备……",
  "Exported": "已导出",
  "Account details": "账户信息",
  "Account": "账户",
  "Routing number": "路由号",
  "Account number": "账号",
  "Interest": "利息",
  "Transactions": "交易记录",
  "Last 7 days": "近 7 天",
  "Last 30 days": "近 30 天",
  "Last 90 days": "近 90 天",
  "Last 12 months": "近 12 个月",
  "Search transactions": "搜索交易",
  "All": "全部",
  "Date": "日期",
  "Counterparty": "交易方",
  "Method": "方式",
  "Amount": "金额",
  "Today": "今天",
  "Yesterday": "昨天",
  "Show {k} more": "再显示 {k} 条",
  "No transactions match these filters": "没有符合筛选条件的交易",
  "Try another search or show all transactions.": "换个关键词，或者显示全部交易。",
  "Clear filters": "清除筛选",
  "No transactions in this period": "这段时间没有交易",
  "Pick a longer range to see older activity.": "选更长的时间范围，可以看到更早的记录。",
  "Couldn't load Treasury activity": "国债账户的记录没有加载出来",
  "The custodian didn't respond in time. The balance above is from 09:41.": "托管方没有及时响应。上方余额更新于 09:41。",
  "Try again": "重试",
  "Activity is unavailable until Treasury reconnects.": "国债账户重新连上之前，暂时看不到交易记录。",
  "Payments are off in this preview.": "预览里不能真的付款。",
  "Investment": "投资",
  "Design": "设计",
  "Contractor": "外包",
  "Infrastructure": "基础设施",
  "Rent": "房租",
  "Customer payment": "客户付款",
  "Legal": "法务",
  "Software": "软件",
  "Travel": "差旅",
  "Equipment": "设备",
  "Yield": "收益",
  "Transfer": "转账",
  "Benefits": "福利",
  "Wire": "电汇",
  "Card": "刷卡",
  "ACH": "ACH",
  "Transfer from Operating": "从运营账户转入",
  "December payroll": "12 月工资",
  "November payroll": "11 月工资",
  "T-bill coupon": "短期国债付息",
  "Treasury purchase": "买入短期国债"
}
```
- In "Show {k} more" replace `{k}` after translating. In the caption "Total USD 8,221,351.15" only "Total" is translated. The APY chip reads "{apy} APY" in English and "年化 {apy}" in Chinese.

## Load
- The header, accounts row, main grid and transactions panel enter in that order with `initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.06 · index, ease: [0.33, 1, 0.68, 1] }}` (delays 0, 60, 120, 180ms). The sidebar is static.
- The first data load does not show a skeleton: the page opens in status `ready`.

## Responsive
- 768–1100px: the main grid is one column; Quick actions tiles become four in a row; account cards two per row.
- At 390×844 (below 768px): the sidebar is not in the layout. A top bar `sticky top-0 z-30 flex h-14 items-center justify-between border-b border-line bg-background px-4 md:hidden` sits at the top of the main column: the logo mark at `size-8` + "Keel" on the left; the language switch and a menu button `flex size-10 items-center justify-center rounded-lg bg-ink` with `lucide Menu 18` (`aria-label="Open menu"`) on the right. The menu opens the sidebar content as a drawer `fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col bg-black` over a scrim `fixed inset-0 z-40 bg-black/60`, sliding with `initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }} transition={{ duration: 0.25, ease: [0.33, 1, 0.68, 1] }}`; the drawer's brand row gets a close button with `lucide X 18` (`aria-label="Close menu"`); the scrim and the close button close it. In the phone layout the header shows only the date and greeting (the language switch is in the top bar) and "Send a payment" moves under the greeting as a full-width button.
- Phone: headline 30px; account cards scroll sideways in a snap row (240px each); panels padding 20px; the three stats stack as label-left / value-right rows with 17px values; range buttons lose their 52px minimum width and get 10px side padding; chart 200px tall; transaction rows drop the date and method columns and show "{date} · {category}" under the name; search field full width.

## Reduced motion / fallback
- With `prefers-reduced-motion`: no entrance stagger, no bar or row fade, the skeleton stays static, the export spinner does not rotate, the toast and drawer appear without sliding. Loads still take the same 650ms / 900ms so every state stays reachable.

## Design constraints
- Use only these colors: #040503, #000000, #efece6, #e9e6e0, #e4e1da, #dcd9d2, #d6d3cc, #e0ddd6, #bfbcb7, #8e8c87, #5c5a56, #302f2f, #3a3a3a, #2a2a2a, #1a1a1a, #a5efd9, #1f6f58, black at 60 % for the scrim. No coral, no blue, no other accent.
- Headings weight 300 only; amounts and the wordmark 500; nothing heavier than 500; no uppercase except the mono labels.
- Shadows exist only on the chart tooltip, the toast and the "Try again" button (`panel-shadow`). Panels, cards and the sidebar have no shadow and no border except the sidebar's right rule.
- The chart is bars only: no lines, areas, gradients, 3D or animation beyond the fade.
- Do not add notifications, avatars with photos, charts, panels, badges, icons or copy that are not listed above.

## Acceptance check (1440×900 and 390×844)
- 1440×900 first view: black 240px sidebar with "Home" highlighted; "Good morning, Mara" at 40px light in the top left of the main column; four 120px account cards in one row with Operating cream; the cream Cash flow panel (30 dark bars up, 30 grey bars down around a zero line) beside the dark 2×2 Quick actions panel; the Transactions panel begins at the bottom edge.
- Clicking 90D shows pulsing skeletons in the stats, chart and list for 650ms, then 13 bars and new totals.
- Hovering the chart shows a #e4e1da band and a 188px ink tooltip with In, Out and Net that stays inside the panel at both ends.
- Clicking Treasury ends in "Couldn't load Treasury activity" with "Try again"; after it, Treasury data appears.
- Searching "zzz" shows "No transactions match these filters" with "Clear filters"; Treasury · 7D shows "No transactions in this period".
- 390×844: no sidebar, a sticky top bar with the menu button and EN / 中文; account cards scroll sideways; transaction rows show the date under the name; 中文 translates labels, account names and categories.
- Content: no real brands, logos or domains.
