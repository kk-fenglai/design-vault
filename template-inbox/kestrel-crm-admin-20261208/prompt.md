# Kestrel CRM: sales back office (recreation prompt)

Build a single-file logged-in inner page set (dashboard type) for **Kestrel CRM**, a fictional sales CRM back office used by a sales director, with an EN / 中文 language switch in the top bar and a light / dark toggle. The look is a neutral zinc admin shell: white sidebar and top bar on a pale blue-grey canvas, white cards with a 1px hairline border and 16px corners, no shadows, near-black primary buttons, and one saturated blue for chart data. It has five screens switched in place without page loads: a Workspace dashboard with four KPI cards and four hand-drawn SVG charts, a Customers list with a filter form, tabs and a sticky action column, a Customer detail page, a To-dos page with a category rail, and a split-screen Sign-in page. Every other menu item opens a generic empty list. Each screen loads behind a skeleton, searches can come back empty, the Reports page fails once and recovers on retry, and Export shows a busy state. No images: all content is drawn in code.

Recreate it exactly as specified below: same text, sizes, colours, data and behaviour. Plain HTML, CSS and JS in one file, no libraries, no build step. All data is fake and hard-coded.

---

## 1. Head, fonts and icons

- Title "Kestrel CRM". Meta description "Kestrel CRM is a sales back office for leads, customers, deals, contracts and receivables."
- Favicon: inline SVG data URI, a 32×32 `#18181b` square with rx 8, a white open arc `M21.5 11.2A7 7 0 1 0 21.5 20.8` (stroke 3.2, round caps) and a white dot at (20.6, 16) r 2.1. The same mark (arc + dot, `currentColor`, viewBox `6 6 20 20`) sits inside the 32px logo tile.
- Font: the system stack `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans SC", "Noto Sans", sans-serif`, base 14px / 1.5, antialiased. Link Noto Sans SC 400/500/600/700 from Google Fonts for Chinese.
- Icons: inline Lucide-style SVGs, 24 viewBox, drawn at 16px (14px inside buttons), `stroke: currentColor`, stroke-width 2, round caps and joins, no fill. Build them from one map of path strings and a helper `ic(name)`.

## 2. Colour tokens

Light values on `:root`, dark values on `:root[data-theme="dark"]` (dark mode is only switched by the moon button, not by the OS).

| Token | Light | Dark | Use |
|---|---|---|---|
| --deep | #f1f3f6 | #0c0c0e | canvas behind cards, `body` background |
| --card | #ffffff | #18181b | sidebar, top bar, cards, inputs |
| --fg | #09090b | #fafafa | text |
| --muted | #71717a | #a1a1aa | labels, subtitles, axis text |
| --faint | #a1a1aa | #71717a | placeholders, empty state |
| --border | #e4e4e7 | #27272a | card and input borders |
| --line | #ececef | #2a2a2e | table rules, chart grid lines |
| --soft | #f4f4f5 | #232327 | search pill, language group, plain tags, rank circles |
| --hover | #f4f4f5 | #232327 | hover fill |
| --active | #e4e4e7 | #2e2e33 | selected menu item and to-do category |
| --primary | #18181b | #fafafa | primary buttons, #1 rank, active tab underline |
| --on-primary | #fafafa | #18181b | text on primary |
| --th | #f8f8f9 | #1f1f23 | table header row |
| --danger | #ff3860 | same | negative delta, Delete links, bell dot, to-do counts |
| --ok | #22a06b | same | positive and flat delta |
| --blue | #2563eb | same | "This year" bars, "Collected" bars |
| --blue-soft | #93c5fd | same | "Due" bars |
| --gray-line | #cbd5e1 | #52525b | last-year line |
| --amber | #f59e0b | same | collection-rate line |
| --c1 … --c6 | #4f6fdc, #b5d334, #4b4f6e, #ff9a4a, #10a5dc, #ffd10d | same | funnel stages and donut slices |
| tag amber bg / border / text | #fff7e6 / #ffd591 / #d46b08 | #2b1d08 / #7c4a0b / #fbbf24 | "Price-sensitive" |
| tag green | #f0fdf4 / #86efac / #15803d | #0b2416 / #166534 / #4ade80 | "High intent" |
| tag blue | #eff6ff / #93c5fd / #1d4ed8 | #0d1a33 / #1e3a8a / #93c5fd | "Decision maker" |
| --badge-a | #52525b | #3f3f46 | level A badge fill (text #f4f4f5) |

Set `color-scheme` to match on both. SVG chart colours are written as `style="fill:var(--blue)"` so they follow the theme.

## 3. App shell

- `.app` is a full-viewport flex row (`height: 100dvh`). Only `.content` scrolls.
- **Sidebar** `aside.side`: 224px wide, `--card`, 1px right border. Top: a 50px brand row, padding 0 12px, gap 10px, holding the 32px logo tile (radius 8, `--primary` fill, mark in `--on-primary`) and "Kestrel CRM" at 18px / 700. Middle: the menu, scrollable, padding 4px 8px 8px. Bottom: a 48px row with two 24px square buttons (radius 6, `--soft`, muted 14px icons): "«" (collapse) on the left and a pin on the right.
- **Menu rows**: 44px tall, padding 0 8px, gap 8px, radius 8, 14px text, nowrap. Group rows show icon, label and a 14px chevron that turns 180° when open. Child rows are indented to 32px left padding. Hover fills `--hover`. The current page's row fills `--active` with weight 500. The Customer detail page keeps "Customers" active.
- **Menu tree** (icon in brackets):
  - Overview [layout-grid] → Workspace [layout-dashboard]
  - CRM [send] → To-dos [list-checks], Leads [sprout], Customers [square-user], Contacts [book-user], Customer pool [waves], Deals [briefcase], Contracts [file-text], Receivables [banknote], Payment plans [calendar-clock], Reconciliation [scale], Products [package], Reports [presentation], Settings [sliders]
  - Approvals [stamp] → My requests [file-pen], Waiting on me [clock], Approved [check], CC'd to me [mail]
  - Overview and CRM start open. Approvals starts closed.
- **Collapsed sidebar** (`.app.mini`, from the hamburger or "«" on desktop): width 64px, labels, chevrons, child lists and the pin hide, rows centre their icon, the "«" icon flips. Clicking a group icon while collapsed expands the sidebar and opens that group. Width animates over .2s.
- **Top bar**: 50px, `--card`, 1px bottom border, padding 0 16px 0 8px, gap 4px. From the left: hamburger icon button, a flexible spacer, then:
  1. a search pill (32px tall, radius 16, `--soft`, muted 13px "Search" and a `⌘K` key chip with `--card` fill and radius 6);
  2. the language group (section 9);
  3. icon buttons, 36px square, radius 8, hover `--hover`: preferences (gear), theme (moon, sun in dark mode), full screen, refresh, bell (a 6px `--danger` dot at top 8px / right 9px), lock, sign out;
  4. a 32px round avatar (`--soft`, 13px / 600 initials "ZJ", "建国" at 11px in Chinese) with a 9px green (#22c55e) status dot ringed 2px in `--card` at its bottom right.
- **Content**: `main.content`, padding 16px, `overflow-y: auto`, smooth scroll.

## 4. Shared components

- **Card**: `--card`, 1px `--border`, radius 16px, padding 24px, no shadow. Card titles are `h3` at 20px / 700, margin 0 0 16px.
- **Buttons**: 32px tall, padding 0 14px, radius 8, 14px, gap 6px, 14px icons. Primary is `--primary` on `--on-primary` and goes to 88% opacity on hover. Outline is `--card` with a 1px `--border`. Link buttons ("Edit", "Delete") have no box, gap 4px; Delete is `--danger`. Round tool buttons are 32px circles with a 1px border; the search one is filled `--primary`.
- **Inputs and selects**: 32px tall, 1px `--border`, radius 16px (pill), padding 0 12px, focus border `--primary`. Selects have no native arrow; draw a 12px grey chevron at right 12px. A select whose empty option is chosen shows its text in `--faint`, like a placeholder.
- **Form field**: a label column right-aligned, 112px wide (64px on phones), gap 12px, then the control.
- **Tags**: 22px tall, padding 0 7px, radius 4, 12px text, 1px `--border` on `--soft`. Coloured variants as in the token table. Level badges: "A (key account)" is filled `--badge-a`. "B (standard)" and "C (low priority)" are outlined on `--card`.
- **Tabs**: a row with gap 32px and a 1px bottom border. Each tab is 40px tall, 14px. The selected tab is weight 600 with a 2px `--primary` bar on the border.
- **Tables**: inside a scroll box with a 1px `--line` border and radius 4. `min-width: 980px`, 13px, tabular figures. Header row 40px, `--th` fill, weight 700, centred. Body rows 40px with `--line` rules, cells centred and nowrap, hover `--hover`. The first column (customer name) is left-aligned at 14px; clicking a name opens that customer's detail page. The "Actions" column is `position: sticky; right: 0` with a soft left shadow (`-6px 0 8px -6px rgba(0,0,0,.12)`) and holds Edit (pencil-square icon) and Delete (trash icon).
- **Empty state**: 420px tall, centred, a 64×44 grey open-inbox drawing above "No data" at 12px in `--faint`.
- **Pager** under each table, padding 14px 4px 2px, 13px. Left: "Total N records" and a 108×28 select with radius 4 ("20 / page", "50 / page"). Right: first, previous-ten, previous icons, a 26px current-page square "1" filled `--primary` (radius 4, 12px / 600), then next, next-ten, last icons in `--muted`.
- **Toast**: fixed, centred, 64px from the top, `--primary` with `--on-primary` text, 13px, radius 8, padding 8px 14px. It slides 8px down and fades in over .2s and hides after 1.6s. Demo actions use it (section 10).
- **Chart tooltip**: a fixed box that follows the pointer 14px below-right (clamped to the viewport): `--card`, 1px border, radius 8, 12px, shadow `0 6px 20px rgba(0,0,0,.12)`. It shows the hovered mark's `data-tip` text.

## 5. Workspace (start screen)

Outer padding 4px.

- **Greeting**: `h1` "Hello, Zhang Jianguo" at 24px / 700, then a 14px muted line "December 2026 at a glance, covering your department and the teams under it", margin 2px 0 20px.
- **KPI row**: four equal cards, gap 20px. Each has a 14px muted label, a 30px / 700 tabular value (margin 6px 0 4px) and a 12px delta line:
  1. New customers this month · 18 · "+12.5% vs last month" in `--ok`
  2. New deal value this month · ¥486,000 · "+8.3% vs last month" in `--ok`
  3. Contract value this month · ¥312,400 · "-4.1% vs last month" in `--danger`
  4. Collected this month · ¥268,900 · "Flat vs last month" in `--ok`
- **Second row**: two cards in columns 2.6fr and 1.25fr, gap 20px, margin-top 20px.
  - **Monthly performance (contract value)**: a centred legend ("This year" swatch 22×12 radius 3 in `--blue`; "Same month last year" as a 22px grey line with a hollow 6px circle), then an SVG with viewBox 720×290 (400×320 on phones). Plot area: left 58, right 6, top 18, bottom 30. Y axis 0–700,000 in 7 steps with `--line` grid lines and right-aligned labels such as "700,000". X labels Jan–Dec. This-year bars are `--blue`, radius 3, width `min(28, step × .55)`, values 82,000 / 96,000 / 120,000 / 104,000 / 138,000 / 156,000 / 612,000 / 228,000 / 176,000 / 42,000 / 174,000 / 96,000. Last year is a 1.5px `--gray-line` polyline with hollow r 3.5 circles at 61,000 / 72,000 / 88,000 / 95,000 / 110,000 / 121,000 / 180,000 / 162,000 / 150,000 / 90,000 / 131,000 / 140,000. Bars grow from the baseline (`scaleY` 0→1, .7s `cubic-bezier(.2,.7,.2,1)`, 40ms stagger). The line and dots fade in after .2s. Each bar and dot has a tooltip like "Jul · This year ¥612,000".
  - **Leaderboard**: an ordered list, gap 22px. Each row is a 32px number circle (`--soft`, muted; #1 is `--primary` filled) and, on the right, the name and a bold tabular amount on one line, then a 6px progress bar (`--soft` track, `--primary` fill, width relative to the leader, grows from the left over .8s, 80ms stagger) with the team name at 12px muted to its right (min-width 64px). Data: Wang Fang ¥349,000 Sales Team 2 · Wu Xue ¥221,400 Sales Team 2 · Li Ming ¥215,400 Sales Team 1 · Zhao Lei ¥171,800 Sales Team 1 · Sun Li ¥139,000 Sales Team 1.
- **Third row**: three equal cards, gap 20px, margin-top 20px.
  - **Sales funnel**: SVG 340×300. Four stacked trapezoids with 4px gaps, centred. Each top width is `90 + 210 × value / 12`, each bottom equals the next top (the last bottom is 62% of its top). Stages: First contact 12 (`--c1`), Needs confirmed 8 (`--c2`), Proposal sent 5 (`--c3`), Negotiation 3 (`--c4`), each labelled inside in white 12px as "First contact  12". Shapes fade in with 90ms stagger.
  - **Collections by month**: legend Due (`--blue-soft`), Collected (`--blue`), Collection rate (amber line). SVG 340×300, plot left 58, right 34, top 34, bottom 30. Axis captions "Amount (¥)" above the left axis and "Rate (%)" above the right axis. Left axis 0–350,000 in steps of 50,000. Right axis 0–120 in steps of 20. Twelve months of paired 6px bars: due 120,000 / 98,000 / 140,000 / 132,000 / 160,000 / 175,000 / 310,000 / 268,000 / 220,000 / 150,000 / 205,000 / 96,000; collected 104,000 / 92,000 / 121,000 / 118,000 / 151,000 / 166,000 / 296,000 / 312,000 / 132,000 / 117,000 / 160,000 / 48,000. The rate line is collected ÷ due × 100 (capped at 120 on the axis), 1.6px amber with hollow r 2.6 dots. X labels only for 2026-01, 2026-06 and 2026-11.
  - **Customer sources**: SVG 340×260, a donut centred at (170, 128), outer radius 104, inner 68, slices separated by a 3px `--card` stroke, starting at 12 o'clock and running clockwise: Referral 28, Ads 18, Phone inquiry 14, Online signup 22, Trade show 10, Booked visit 8 (colours `--c1` to `--c6`). In the hole, "100" at 26px / 700 and "Customers" below. A wrapping centred legend under it. Tooltips read like "Referral 28 (28%)".

## 6. Customers

- **Filter card** (radius 12, padding 20px 12px 20px 24px): a 3-column grid, gaps 10px × 24px:
  - Customer name (text input, placeholder "Enter customer name"), Mobile ("Enter mobile number"), Industry (select: Manufacturing, Retail, Real estate, Healthcare, Education);
  - Level (A / B / C labels), Source (the six sources), Label (Price-sensitive, Long-term nurture, Decision maker, High intent).
  - The second row hides when collapsed. It starts expanded on desktop and collapsed on phones.
  - Right-aligned actions, margin-top 10px: outline "Reset", primary "Search", and a text toggle "Collapse ^" / "Expand v" at 13px.
  - Search filters the table by name (case-insensitive, in either language) and by level. Reset clears both.
- **Table card** (radius 12, padding 12px 8px, margin-top 12px):
  - Toolbar row: tabs "Mine", "I'm on", "My team's" on the left; on the right, primary buttons "+ New customer", "Import" (upload icon), "Export" (download icon), a 4px gap, then round tool buttons for search (filled), refresh, full screen and column settings (gear).
  - Columns: Customer name, Source (plain tag), Label (coloured tag or empty), Mobile, Phone, Email, Level (badge), Owner, Next contact, Actions.
  - Data (name · source · label · mobile · phone · email · level · industry · owner · next contact · deal status · created · tabs):
    1. Harbor Sporting Goods Co. · Referral · Price-sensitive (amber) · 177****0001 · 0571-****0001 · buyer@harbor-sports.example · A · Retail · Zhang Jianguo · 2026-12-09 10:00 · Open · 2026-10-25 07:43 · Mine, My team's
    2. Evergreen Property Services · Ads · Long-term nurture (plain) · 186****0002 · — · ops@evergreen-pm.example · B · Real estate · Wang Fang · 2026-12-12 15:30 · Open · 2026-10-28 14:10 · I'm on, My team's
    3. Web inquiry · Mr. Zhou · Phone inquiry · — · 187****0003 · — · — · A · Manufacturing · Zhang Jianguo · 2026-12-08 16:00 · Open · 2026-11-02 09:21 · Mine, My team's
    4. Online signup · Manager Xu · Online signup · — · 187****0004 · — · xu.m@example.com · B · Education · Zhao Lei · 2026-12-15 11:00 · Open · 2026-11-06 18:02 · My team's
    5. Cold visit · Manager He · Online inquiry · Decision maker (blue) · 189****0005 · 029-****0005 · — · C · Manufacturing · Sun Li · 2026-12-18 09:30 · Open · 2026-11-10 10:45 · I'm on, My team's
    6. Referral · Mr. Xie · Online signup · — · 158****0006 · — · — · C · Retail · Zhou Hang · 2026-12-20 14:00 · Open · 2026-11-14 16:37 · My team's
    7. Cold visit · Mr. Deng · Booked visit · High intent (green) · 186****0007 · — · deng@lingfeng-tech.example · A · Manufacturing · Zhang Jianguo · 2026-12-08 14:30 · Won · 2026-11-19 11:12 · Mine, My team's
    8. Lumen Medical Devices · Trade show · High intent (green) · 139****0008 · 021-****0008 · purchasing@lumen-med.example · B · Healthcare · Wang Fang · 2026-12-11 10:30 · Open · 2026-11-27 08:55 · My team's
  - "Mine" is selected whenever Customers is opened from the menu. The pager total follows the visible rows.

## 7. Customer detail

- A header band that bleeds to the content edges (negative margins equal to the content padding): `--card`, 1px bottom border, padding 20px 24px. On the left, the customer name at 18px / 700. On the right, an outline "Back" button with an arrow-left icon that returns to Customers.
- A summary card in a 4-column grid: "Level:" with the level badge, "Deal status:" Open or Won, "Owner:", "Created:" with seconds appended (":00"). Labels are muted. The colon is ": " in English and "：" in Chinese.
- A second card joined under it (no top border, square top corners) holding tabs: Follow-ups, Details, Contacts, Team, Deals, Contracts, Receivables, Activity log.
  - **Follow-ups** (default): a right-aligned toolbar with primary "Log follow-up" (pencil-square icon) and the refresh, full screen and settings round buttons, then a table with columns Time, By, Type (plain tag), Notes (left-aligned, wraps, min-width 320px), Next contact, Actions. Rows:
    - 2026-12-05 16:20 · Zhang Jianguo · Phone call · "Sent the spring catalogue and the volume price sheet; buyer is comparing two suppliers." · 2026-12-09 10:00
    - 2026-11-28 10:05 · Wu Xue · Site visit · "Walked the warehouse with their ops lead; they want delivery split across two sites." · 2026-12-05 16:00
    - 2026-11-21 14:40 · Wu Xue · WeChat · "Confirmed the budget owner is the GM; set up a call for next week." · 2026-11-28 10:00
  - **Details**: a 3-column definition grid (muted 13px label above the value): Customer name, Source, Industry, Level, Mobile, Phone, Email, Owner, Next contact, Remarks ("Key account since the 2025 renewal; prefers quarterly invoicing."). Missing values show "-".
  - All other tabs: an empty table (Name, Owner, Status, Updated, Actions) with the empty state and "Total 0 records".

## 8. To-dos, generic pages and Sign-in

- **To-dos**: a grid of a 250px category card and the rest (`min-width: 0`), gap 16px.
  - Category card (padding 24px, radius 16): eight 51px rows, padding 0 8px 0 24px, divided by `--line` rules, each with a right-aligned count pill (20px tall, radius 10, `--danger` with white 11px text; zero counts are `--soft` and muted). The selected row fills `--active` at weight 600. Rows: Contact today 3, Leads assigned to me 2, Customers assigned to me 1, About to enter the pool 4, Contracts to review 2, Receivables to review 1, Payment reminders 3, Contracts expiring soon 0.
  - Right column: a filter card with Status (Due today / Overdue / Contacted), Ownership (Mine / I'm on / My team's), Reset and Search, then a table card.
  - The first four categories show the customer table with the first N customers. The last four show contracts with columns Contract no., Customer, Amount, Due date, Owner, Actions (Edit only). Contracts: HT-20261126-014 · Harbor Sporting Goods Co. · ¥186,000 · 2026-12-15 · Wu Xue; HT-20261119-009 · Cold visit · Mr. Deng · ¥92,400 · 2026-12-20 · Zhang Jianguo; HT-20261103-003 · Lumen Medical Devices · ¥248,000 · 2026-12-31 · Wang Fang. A count of 0 shows the empty state.
- **Every other menu item**: a filter card (Name input with placeholder "Search", Owner select, Reset, Search) and a table card whose single tab is the page name. Its toolbar has "+ New" and the three round tool buttons. The table has columns Name, Owner, Status, Created, Updated, Actions and shows the empty state.
- **Sign-in** (opened by the sign-out button; a fixed full-screen layer over the app, grid 60% / 40%):
  - Left art panel: background `#e6e7eb` with two soft grey radial glows (`#c4c6cc` at 32% 42%, `#c9cbd0` at 70% 30%). The brand row sits at top-left (16px, 14px) with the name at 20px / 500. The centre holds a 300px isometric SVG: a blue gradient platform (#6d8cff → #2346d8 top, darker sides) carrying two blue bars and one pink bar, a white round podium with a dark navy figure, a small line-chart card and a donut card floating above, and two purple balls. Under it, "Every customer, deal and payment in one place" at 24px / 500 and "From first lead to final payment, every step on record" at 14px.
  - Right panel: a control pill at top 16px / right 8px (`--soft`, radius 22, padding 4px) holding the language group and the theme button. A centred form, `width: min(448px, 84vw)`: "Kestrel CRM" at 36px / 700; "Sign in with your company account" muted 14px, margin 4px 0 28px. Two 40px inputs with radius 8 and margin-bottom 18px, prefilled "zhang.jianguo" and a masked password. The password has an eye-off button that toggles visibility (eye when shown). A checked "Remember me" checkbox (16px, accent `--primary`). A full-width 36px primary "Sign in" button. Submitting hides the layer and opens the Workspace.
  - Under 860px the art panel hides and the form fills the screen.

## 9. Language (EN / 中文)

- The switch is two `<button data-lang="en|zh">` ("EN", "中文") in a `role="group"` with `aria-label="Language"`. It sits in the top bar between the search pill and the gear, and again in the sign-in control pill. Container: `--soft`, padding 2px, radius 8. Buttons are 28px tall, padding 0 10px, radius 6, 13px muted. The pressed one (`aria-pressed="true"`) is `--card` with `--fg` text, weight 500 and a `0 1px 2px rgba(0,0,0,.08)` shadow.
- Default is English. The choice is saved in `localStorage.lang` (reads and writes in try/catch) and sets `<html lang>` to `en` or `zh-CN`. Switching re-renders the menu and the current screen and keeps the current page and state.
- One dictionary `ZH`, keyed by the English string. `t(s)` returns `ZH[s] ?? s` in Chinese and `s` in English. Static text uses `data-t`, placeholders `data-tp`, aria-labels and titles `data-ta`. Everything rendered from JS goes through `t()`.
- Not translated: the brand "Kestrel CRM", phone numbers, emails, dates, contract numbers and money. Money is always "¥" plus en-US grouping. Chinese headings use letter-spacing 0.
- The dictionary must be exactly this:

```json
{
  "Kestrel CRM": "Kestrel CRM",
  "Every customer, deal and payment in one place": "客户、商机、回款，一处看全",
  "From first lead to final payment, every step on record": "从第一条线索到最后一笔回款，每一步都有记录",
  "Sign in with your company account": "请使用公司账号登录",
  "Username": "用户名",
  "Password": "密码",
  "Show password": "显示密码",
  "Remember me": "记住账号",
  "Sign in": "登录",
  "Language": "语言",
  "Main": "主菜单",
  "Page size": "每页条数",
  "Toggle dark mode": "切换深色模式",
  "Collapse sidebar": "收起侧栏",
  "Pin sidebar": "固定侧栏",
  "Toggle menu": "切换菜单",
  "Search": "搜索",
  "Preferences": "偏好设置",
  "Full screen": "全屏",
  "Refresh": "刷新",
  "Notifications": "通知",
  "Lock screen": "锁屏",
  "Sign out": "退出登录",
  "Overview": "概览",
  "Workspace": "工作台",
  "CRM": "CRM",
  "To-dos": "待办事项",
  "Leads": "线索管理",
  "Customers": "客户管理",
  "Contacts": "联系人管理",
  "Customer pool": "客户公海",
  "Deals": "商机管理",
  "Contracts": "合同管理",
  "Receivables": "回款管理",
  "Payment plans": "回款计划",
  "Reconciliation": "财务对账",
  "Products": "产品管理",
  "Reports": "数据统计",
  "Settings": "系统配置",
  "Approvals": "审批流程",
  "My requests": "我的流程",
  "Waiting on me": "待办任务",
  "Approved": "已办任务",
  "CC'd to me": "抄送我的",
  "Hello, Zhang Jianguo": "你好，张建国",
  "December 2026 at a glance, covering your department and the teams under it": "2026 年 12 月经营概览，统计范围为本人所在部门及下级部门",
  "New customers this month": "本月新增客户",
  "New deal value this month": "本月新增商机金额",
  "Contract value this month": "本月合同金额",
  "Collected this month": "本月回款金额",
  "vs last month": "较上月",
  "Flat vs last month": "与上月持平",
  "Monthly performance (contract value)": "业绩月趋势（合同金额）",
  "This year": "今年",
  "Same month last year": "去年同期",
  "Leaderboard": "业绩排行榜",
  "Sales funnel": "销售漏斗",
  "Collections by month": "回款月趋势",
  "Due": "应收",
  "Collected": "实收",
  "Collection rate": "回款率",
  "Amount (¥)": "金额（元）",
  "Rate (%)": "回款率（%）",
  "Customer sources": "客户来源分布",
  "First contact": "初步接洽",
  "Needs confirmed": "需求确认",
  "Proposal sent": "方案报价",
  "Negotiation": "商务谈判",
  "Jan": "1月",
  "Feb": "2月",
  "Mar": "3月",
  "Apr": "4月",
  "May": "5月",
  "Jun": "6月",
  "Jul": "7月",
  "Aug": "8月",
  "Sep": "9月",
  "Oct": "10月",
  "Nov": "11月",
  "Dec": "12月",
  "Sales Team 1": "销售一部",
  "Sales Team 2": "销售二部",
  "Zhang Jianguo": "张建国",
  "Wang Fang": "王芳",
  "Wu Xue": "吴雪",
  "Li Ming": "李明",
  "Zhao Lei": "赵磊",
  "Sun Li": "孙丽",
  "Zhou Hang": "周航",
  "Customer name": "客户名称",
  "Enter customer name": "请输入客户名称",
  "Mobile": "手机",
  "Enter mobile number": "请输入手机",
  "Industry": "所属行业",
  "Select industry": "请选择所属行业",
  "Level": "客户级别",
  "Select level": "请选择客户级别",
  "Source": "客户来源",
  "Select source": "请选择客户来源",
  "Label": "客户标签",
  "Select label": "请选择客户标签",
  "Reset": "重置",
  "Collapse": "收起",
  "Expand": "展开",
  "Mine": "我负责的",
  "I'm on": "我参与的",
  "My team's": "下属负责的",
  "New customer": "新增客户",
  "Import": "导入",
  "Export": "导出",
  "Phone": "电话",
  "Email": "邮箱",
  "Owner": "负责人",
  "Next contact": "下次联系时间",
  "Actions": "操作",
  "Edit": "修改",
  "Delete": "删除",
  "No data": "暂无数据",
  "Total": "共",
  "records": "条记录",
  "20 / page": "20条/页",
  "50 / page": "50条/页",
  "Referral": "转介绍",
  "Ads": "广告",
  "Phone inquiry": "电话咨询",
  "Online signup": "线上注册",
  "Online inquiry": "线上咨询",
  "Booked visit": "预约上门",
  "Trade show": "展会",
  "Price-sensitive": "价格敏感",
  "Long-term nurture": "长期培育",
  "Decision maker": "关键决策人",
  "High intent": "高意向",
  "A (key account)": "A（重点客户）",
  "B (standard)": "B（普通客户）",
  "C (low priority)": "C（非优先客户）",
  "Harbor Sporting Goods Co.": "港湾体育用品有限公司",
  "Evergreen Property Services": "长青物业服务有限公司",
  "Web inquiry · Mr. Zhou": "官网咨询-周先生",
  "Online signup · Manager Xu": "线上注册-徐主管",
  "Cold visit · Manager He": "陌拜-何经理",
  "Referral · Mr. Xie": "转介绍-谢总",
  "Cold visit · Mr. Deng": "陌拜-邓总",
  "Lumen Medical Devices": "明光医疗器械有限公司",
  "Manufacturing": "制造业",
  "Real estate": "房地产",
  "Healthcare": "医疗健康",
  "Retail": "零售",
  "Education": "教育",
  "Back": "返回",
  "Deal status": "成交状态",
  "Open": "未成交",
  "Won": "已成交",
  "Created": "创建时间",
  "Follow-ups": "跟进记录",
  "Details": "基本信息",
  "Team": "团队成员",
  "Activity log": "操作日志",
  "Log follow-up": "写跟进",
  "Time": "创建时间",
  "By": "跟进人",
  "Type": "跟进类型",
  "Notes": "跟进内容",
  "Phone call": "电话",
  "Site visit": "上门拜访",
  "WeChat": "微信沟通",
  "Sent the spring catalogue and the volume price sheet; buyer is comparing two suppliers.": "发送了春季产品目录和阶梯报价，采购在对比两家供应商。",
  "Walked the warehouse with their ops lead; they want delivery split across two sites.": "和运营负责人一起看了仓库，对方希望分两个地点交货。",
  "Confirmed the budget owner is the GM; set up a call for next week.": "确认预算由总经理拍板，约了下周电话。",
  "Address": "详细地址",
  "Website": "网址",
  "Remarks": "备注",
  "Key account since the 2025 renewal; prefers quarterly invoicing.": "2025 年续约后列为重点客户，偏好按季度开票。",
  "Status": "状态",
  "Ownership": "归属",
  "Contact today": "今日需联系客户",
  "Leads assigned to me": "分配给我的线索",
  "Customers assigned to me": "分配给我的客户",
  "About to enter the pool": "待进入公海的客户",
  "Contracts to review": "待审核合同",
  "Receivables to review": "待审核回款",
  "Payment reminders": "待回款提醒",
  "Contracts expiring soon": "即将到期的合同",
  "Due today": "今日需联系",
  "Overdue": "已逾期",
  "Contacted": "已联系",
  "Contract no.": "合同编号",
  "Customer": "客户名称",
  "Amount": "合同金额",
  "Due date": "到期日期",
  "Name": "名称",
  "Updated": "更新时间",
  "New": "新增",
  "Created successfully (demo)": "已新增（演示）",
  "Refreshed": "已刷新",
  "3 unread notifications": "3 条未读通知",
  "Screen locked (demo)": "已锁屏（演示）",
  "Search is a demo": "搜索为演示功能",
  "Exported (demo)": "已导出（演示）",
  "Import is a demo": "导入为演示功能",
  "Deleted (demo)": "已删除（演示）",
  "Edit is a demo": "修改为演示功能",
  "Sidebar pinned": "侧栏已固定",
  "Loading": "加载中",
  "Couldn't load reports": "数据统计加载失败",
  "The reports service didn't respond in time. Your data is safe; try again in a moment.": "统计服务没有及时响应。数据不会丢失，请稍后重试。",
  "Try again": "重试",
  "No customers match your filters": "没有符合筛选条件的客户",
  "Try a different name or level, or clear the filters.": "换个名称或级别试试，或清除筛选条件。",
  "Clear filters": "清除筛选",
  "Exporting…": "导出中…"
}
```

## 10. Interaction details

- Hamburger: on desktop it toggles the collapsed sidebar. Under 860px the sidebar is an off-canvas drawer (fixed, `translateX(-100%)`, .25s) that slides in over a `--scrim` overlay (rgba(9,9,11,.45), dark rgba(0,0,0,.6)) with a `0 0 40px rgba(0,0,0,.18)` shadow only while open. Tapping the scrim or any page closes it.
- The theme button toggles `data-theme` between light and dark, swaps moon and sun, and saves `localStorage.theme`.
- Full screen (top bar and table tool) calls `requestFullscreen` / `exitFullscreen` and ignores errors.
- The refresh icon re-renders the current screen and toasts "Refreshed".
- Toasts: New → "Created successfully (demo)", Import → "Import is a demo", Export → "Exported (demo)", round search and the search pill and ⌘K / Ctrl+K → "Search is a demo", Edit → "Edit is a demo", Delete → "Deleted (demo)", bell → "3 unread notifications", lock → "Screen locked (demo)", pin → "Sidebar pinned", column settings → "Settings".
- Crossing the 600px breakpoint while on the Workspace re-renders it so the performance chart switches viewBox.

## 11. States and data

All data is hard-coded in the file. Nothing is saved: a reload resets every filter, tab and state (only `lang` and `theme` persist in `localStorage`).

- **Data shapes** (exact rows are in sections 5 to 8):
  - Customer `{ name: string, source: string, label: [text, "amber" | "green" | "blue" | ""] | null, mobile, phone, email: string, level: "A" | "B" | "C", industry, owner, next: "YYYY-MM-DD HH:mm", status: "Open" | "Won", created: "YYYY-MM-DD HH:mm", tabs: ("mine" | "on" | "team")[] }`
  - Follow-up `[time, by, type, notes, next contact]`; contract `[number, customer, amount, due date, owner]`; to-do category `[label, count, "cust" | "contract"]`
  - Charts: `TREND_NOW`, `TREND_LAST`, `DUE`, `GOT` (12 numbers each), `RANK` `[name, amount, team]`, `FUNNEL` and `SOURCES` `[label, value, colour token]`.
- **Page state** is one object: `{ view, open: {group: bool}, tab, q, lvl, more, cust, dtab, cat, loading: false | true | "rows", reportsFail: true }`.
- **Loading (screen)**: on first load, on every menu navigation, on opening a customer, after sign-in and on the top-bar refresh, `loading = true` for **650 ms**. `#view` gets `aria-busy="true"` and shows a skeleton of that screen's layout instead of content:
  - Workspace: a 26px greeting bar (260px wide) and a 14px subtitle bar (420px), four KPI cards each with 14px / 30px / 10px bars at 55% / 48% / 40% width, then the 2-column and 3-column card rows each holding a 20px title bar (46%) and a 300px (280px in the third row) block with radius 12.
  - Customer detail: header with a 240×20 bar and a 76×32 button bar, a summary card with four 14px bars, and a table card with four skeleton rows.
  - Every list screen: a filter card with three 32px pill bars and a table card with a 20px bar (40%) above eight skeleton rows. Each skeleton cell holds a 12px bar at 70% width.
  - Bars are `--soft` with radius 8. A shimmer sweeps across each one: a pseudo-element with `linear-gradient(90deg, transparent, var(--shine), transparent)` moving from `translateX(-100%)` to `100%` over 1.2s, ease-in-out, infinite. `--shine` is rgba(255,255,255,.6) in light and rgba(255,255,255,.06) in dark.
- **Loading (rows only)**: switching a Customers tab, Search, Reset, "Clear filters" and the table refresh tool on Customers (elsewhere it runs the 650 ms screen loading) set `loading = "rows"` for **400 ms**. The filter card and toolbar stay. Only the table body is replaced by eight 10-cell skeleton rows.
- **Empty (no data)**: the inbox drawing with "No data". It shows on the generic pages, empty detail tabs and the "Contracts expiring soon" to-do.
- **Empty (filtered)**: when a name or level filter leaves no customers, the table body shows the inbox drawing, "No customers match your filters" (14px / 600, `--fg`), "Try a different name or level, or clear the filters." (13px muted) and an outline "Clear filters" button that resets both filters. The pager reads "Total 0 records".
- **Error**: the first visit to Reports shows a single card instead of the list, with `role="alert"`: a 44px circle tinted 12% `--danger` holding a 22px alert-circle icon in `--danger`, "Couldn't load reports" at 16px bold, "The reports service didn't respond in time. Your data is safe; try again in a moment." at 13px muted (max-width 360px), and a primary "Try again" button with the refresh icon. Pressing it sets `reportsFail = false` and runs the 650 ms screen loading, after which the normal generic list appears. Later visits load normally until the page is reloaded.
- **Saving (export)**: Export disables itself (opacity .7, `cursor: progress`) and shows a 14px spinner (2px ring in `currentColor` with a transparent right edge, rotating every .7s) and "Exporting…" for **1.2 s**, then restores its label and toasts "Exported (demo)".
- **Lots of data**: `.content` is the only vertical scroller and resets to the top on navigation. Tables scroll sideways inside their own box with the sticky Actions column. There is a single page of results, so the pager is static.
- **Main flow**: open → Workspace skeleton → dashboard. Customers → skeleton → "Mine" (3 rows). "My team's" → row skeleton → 8 rows. Type "harbor", Search → row skeleton → 1 row. Type "zzz" → filtered empty → "Clear filters" → 3 rows. Click a name → detail skeleton → follow-ups. Back → Customers. Reports → skeleton → error → Try again → skeleton → empty list. Sign out → sign-in page → Sign in → Workspace skeleton → dashboard.

## 12. Responsive

- ≤1180px: KPIs in 2 columns; the second and third rows stack to one column; the filter grid uses 2 columns; the detail summary uses 2 columns.
- ≤860px: drawer sidebar (section 10); the top bar hides preferences, full screen, refresh and lock; the search pill shrinks to a 36px icon; the To-dos page stacks and its category card becomes a horizontal scroller of 36px chips; the sign-in art panel hides.
- ≤600px: content padding 12px; KPIs in 1 column with 12px gaps; card padding 18px; filter grid, summary and details in 1 column; tabs scroll horizontally with a 20px gap; language buttons padding 0 7px.
- Tables keep `min-width: 980px` inside their own horizontal scroller, so the page never scrolls sideways. `html, body { overflow-x: clip }`.

## 13. Reduced motion

Under `prefers-reduced-motion: reduce`, disable every animation and transition (bars, progress bars, fades, shimmer, spinner, drawer, toast) and smooth scrolling. Charts render in their final state. The skeleton and busy timings stay, shown as still grey bars.

## 14. Design constraints

- No shadows on cards, inputs or buttons. The only shadows are the sticky Actions column, the open drawer, the tooltip and the pressed language button.
- One data blue. Don't add gradients or extra accent colours to the shell; colour comes only from charts, tags and the delta lines.
- Primary buttons are near-black (white in dark mode), never blue.
- Inputs and selects are pills (radius 16), buttons are radius 8, cards are radius 16, tags radius 4. Don't mix these.
- No chart library. Every chart is hand-built SVG with numbers from section 5.
- Keep the data fake and fictional. No real company, person or product names.

## 15. Acceptance check (1440×900 and 390×844)

- [ ] Opens on a Workspace skeleton for 650 ms, then the Workspace in English with Overview and CRM expanded and "Workspace" highlighted.
- [ ] Four KPI cards, the monthly bar chart with last-year line, leaderboard, funnel, collections chart and donut all render, and the tooltips show values on hover.
- [ ] Customers shows 3 rows on "Mine", 2 on "I'm on", 8 on "My team's". Searching "harbor" leaves one row. Reset restores the list.
- [ ] Clicking a customer name opens its detail page with three follow-ups. "Back" returns to Customers.
- [ ] To-dos switches between customer and contract tables, and "Contracts expiring soon" shows the empty state.
- [ ] Searching "zzz" shows the filtered empty state; "Clear filters" restores the rows.
- [ ] Reports fails once with "Couldn't load reports"; "Try again" shows the skeleton, then the empty list.
- [ ] Export shows the spinner and "Exporting…" for 1.2 s, then a toast.
- [ ] Sign-out shows the sign-in page. "Sign in" returns to the Workspace.
- [ ] EN / 中文 switches every visible string and survives a reload. Dark mode recolours every surface and chart.
- [ ] At 390px: drawer menu, stacked cards, readable performance chart, no horizontal page scroll.
- [ ] No console errors.
