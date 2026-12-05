# Prompt: Lanternloop "What should we check?" AI chat page

Build a one-screen **logged-in AI chat page for a fictional AI-security product, Lanternloop**: an assistant that answers questions about security findings in the user's code. The first view is a full-height app: a 272px near-black sidebar with a blue chamfered "New check" button and the conversation history on the left, and an ink-dark chat thread with a bordered composer on the right, all under a 2px CRT scanline overlay. Typing a message and pressing Enter shows a thinking indicator, then a pre-written reply streams in character by character with a blue block caret; "New check" opens an empty state with four suggestion chips, one of which triggers a simulated failure with a Retry button; the sidebar collapses to a 64px rail. Use React with Tailwind CSS v4, motion/react for animation and lucide-react for icons. No images: everything is drawn in code. Fonts: Plus Jakarta Sans 700 (headings), Instrument Sans 400–600 (text), Chivo Mono 400 and 700 (labels), Noto Sans SC 400–700 (Chinese), all from Google Fonts. No backend: every reply, finding and failure is pre-written data in the file. With an EN / 中文 switch (English by default).

## Scene and scale
- Background #151e1d (ink) on the whole viewport; the sidebar paints #0a0a0a on itself. A fixed scanline overlay (`body::after`, CSS below) covers everything at `z-index: 60` and never receives pointer events.
- Reference viewport 1440×900. The app fills exactly one viewport: root `flex h-dvh overflow-hidden`. Only the thread and the history list scroll; the page itself never scrolls.
- Columns at 1440: sidebar 272px (64px collapsed), main column the rest (1168px). Inside the main column the thread and the composer share one centered column `mx-auto w-full max-w-[760px] px-6`.
- Sizes below are in px at 1440 and stay fixed down to 768px; below 768px the rules in Responsive apply.
- Corner radius is 0 everywhere except status dots (`rounded-full`).

## Global styles
Load this exact Google Fonts stylesheet: `https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700&family=Instrument+Sans:wght@400;500;600&family=Chivo+Mono:wght@400;700&family=Noto+Sans+SC:wght@400;500;700&display=swap`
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
  --color-side: #0a0a0a;
  --color-amber: #d6a24a;
  --color-signal: #e5553a;
  --color-mint: #7fe0a0;
  --color-line: rgba(224, 220, 209, 0.18);
  --color-linedim: rgba(224, 220, 209, 0.10);
}
html, body { height: 100%; overflow: hidden; }
html { background: #151e1d; color: #e0dcd1; -webkit-font-smoothing: antialiased; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .display { line-height: 1.3; }

/* CRT scanlines over the whole app */
body::after { content: ""; position: fixed; inset: 0; z-index: 60; pointer-events: none;
  background: repeating-linear-gradient(0deg, transparent 0 2px, rgba(0, 0, 0, 0.08) 2px 4px); }

/* cut corners: top-left and bottom-right */
.chamfer { clip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px); }
.chamfer-sm { clip-path: polygon(7px 0, 100% 0, 100% calc(100% - 7px), calc(100% - 7px) 100%, 0 100%, 0 7px); }

/* blue button: offset paper shadow on hover. The shadow is drawn by a wrapper because clip-path cuts box-shadow */
.btn-blue { transition: transform 0.2s cubic-bezier(0.25, 1, 0.5, 1), filter 0.2s cubic-bezier(0.25, 1, 0.5, 1); }
.btn-blue:hover { transform: translate(-2px, -2px); filter: drop-shadow(4px 4px 0 #e0dcd1); }
.btn-blue:disabled { transform: none; filter: none; }

/* thinking dots */
@keyframes thinking-dot { 0%, 80%, 100% { opacity: 0.25; } 40% { opacity: 1; } }
.dot1 { animation: thinking-dot 1.1s ease-in-out infinite; }
.dot2 { animation: thinking-dot 1.1s ease-in-out 0.2s infinite; }
.dot3 { animation: thinking-dot 1.1s ease-in-out 0.4s infinite; }

/* streaming caret */
@keyframes caret-blink { 50% { opacity: 0; } }
.caret { display: inline-block; width: 8px; height: 1.05em; margin-left: 2px; vertical-align: -2px; background: #2981e0; animation: caret-blink 1s steps(1) infinite; }

/* thin scrollbars on the two scroll containers */
.scroll-thin { scrollbar-width: thin; scrollbar-color: rgba(224, 220, 209, 0.18) transparent; }

@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
```
- Headings use `font-display` with the class `display`; body text uses `font-sans`; every label, chip, time stamp and button uses `font-mono`.
- Logo mark, used in four places (sidebar, assistant avatar, empty state, collapsed rail), is this exact SVG with the size given at each place: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="3"><path d="M4 28V4h24"/><path d="M11 28V11h17"/><path d="M18 28V18h10"/></svg>`.

## Sidebar
- **Layout:** `<aside>` `relative z-20 hidden md:flex h-full shrink-0 flex-col border-r border-linedim bg-side`, width 272px expanded and 64px collapsed, animated with motion `animate={{ width: collapsed ? 64 : 272 }} transition={{ duration: 0.24, ease: [0.25, 1, 0.5, 1] }}`, `overflow-hidden`.
- **Style:** flat #0a0a0a, 1px right rule rgba(224,220,209,.10). No shadow.
- **Content (expanded):**
  - Top row `flex h-14 shrink-0 items-center justify-between border-b border-linedim px-4`: logo mark `size-6 text-paper` + wordmark "Lanternloop" (`font-display text-[18px] font-bold tracking-[-0.04em]`, 8px gap); collapse button `flex size-8 items-center justify-center border border-line text-paper/60 transition-colors duration-150 hover:border-paper/40 hover:text-paper` with `lucide PanelLeftClose 16`, `aria-label="Collapse sidebar"`.
  - New check button (`px-4 pt-4`): `<button class="chamfer btn-blue flex h-10 w-full items-center justify-between bg-blue px-4 font-mono text-xs font-bold uppercase tracking-[0.08em] text-ink">New check<Plus size={16} /></button>`.
  - History (`scroll-thin mt-2 min-h-0 flex-1 overflow-y-auto px-2 pb-4`), three groups in this order with these labels (`px-3 pb-2 pt-5 font-mono text-[10px] uppercase tracking-[0.15em] text-paper/35`): "Today", "Yesterday", "Previous 7 days". Each conversation is a `<button>` `flex w-full items-center gap-3 border-l-2 px-3 py-2 text-left transition-colors duration-150`: inactive `border-transparent text-paper/65 hover:bg-paper/[0.04] hover:text-paper`; active `border-blue bg-paper/[0.06] text-paper`. Inside: a `size-1.5 shrink-0 rounded-full` dot in the conversation's tone color (signal #e5553a, amber #d6a24a, mint #7fe0a0, blue #2981e0 for new chats), the title (`min-w-0 flex-1 truncate text-[13.5px]`), and the time (`shrink-0 font-mono text-[10px] text-paper/35`). Titles, tones and times come from the data in States and data.
  - Footer `flex h-16 shrink-0 items-center gap-3 border-t border-linedim px-4`: initials box `flex size-8 items-center justify-center border border-line bg-panelalt font-mono text-[11px] text-paper/80` "MR"; then a column with "Mara Reyes" (`text-[13px] font-medium`) and "AppSec · search-api" (`font-mono text-[10px] text-paper/40`).
- **Content (collapsed, 64px):** a column `flex h-full flex-col items-center`: a 56px top row holding only the expand button (same box, `lucide PanelLeftOpen 16`, `aria-label="Expand sidebar"`); below it (`mt-4`) a `chamfer-sm btn-blue flex size-10 items-center justify-center bg-blue text-ink` button with `Plus 16` and `aria-label="New check"`; at the bottom (`mt-auto mb-4`) the "MR" initials box. History, wordmark and footer text are not rendered.
- **Motion:** width as above; the expanded content fades in with `initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.18, delay: 0.08 }}` after expanding.

## Top bar
- **Layout:** `<header>` `flex h-14 shrink-0 items-center justify-between gap-4 border-b border-linedim px-6 max-md:px-4`.
- **Style:** background #151e1d, no blur.
- **Content:**
  - Left group `flex min-w-0 items-center gap-3`: (below 768px only) a menu button `flex size-9 items-center justify-center border border-line text-paper/70 md:hidden` with `lucide Menu 18`, `aria-label="Open history"`; the conversation title (`truncate text-[14px] font-medium text-paper max-md:text-[13px]`), "New check" when the conversation has no messages; a project chip `shrink-0 border border-line px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-paper/50` "search-api" (hidden below 768px).
  - Right group `flex shrink-0 items-center gap-5`: status `flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-paper/40 max-md:hidden` with a `size-1.5 rounded-full bg-mint` dot and "Runtime connected"; then the language switch (see Language).
- **Motion:** fades in, opacity 0 → 1, 300ms easeOut, 60ms delay.

## Thread
- **Layout:** the scroll container `scroll-thin min-h-0 flex-1 overflow-y-auto [overflow-anchor:none]` (this is the only element that scrolls the conversation); inside it `mx-auto flex w-full max-w-[760px] flex-col gap-8 px-6 pb-10 pt-10 max-md:gap-6 max-md:px-4 max-md:pt-6`. When the conversation is empty the inner column gets `min-h-full justify-center` and holds the empty state instead of messages.
- **Style:** transparent over #151e1d.
- **Content, user message:** `ml-auto max-w-[78%] border border-line bg-panelalt px-4 py-3 max-md:max-w-[88%]`; header line `font-mono text-[10px] uppercase tracking-[0.15em] text-paper/40` "You · {time}"; text `mt-1.5 whitespace-pre-wrap text-[15px] leading-[1.6] text-paper/90`.
- **Content, assistant message:** row `flex gap-4 max-md:gap-3`; avatar `flex size-8 shrink-0 items-center justify-center border border-line bg-panel` holding the logo mark `size-4 text-blue`; body `min-w-0 flex-1`: header line `font-mono text-[10px] uppercase tracking-[0.15em] text-paper/40` "Lanternloop · {time}"; then the reply text rendered by these rules, `text-[15px] leading-[1.7] text-paper/85`:
  - Blocks are separated by a blank line (`\n\n`); each block gets `mt-3` (the first `mt-1.5`).
  - A block whose lines all start with "- " is a list `flex flex-col gap-1.5`; each item `flex gap-3` with a `mt-[10px] size-1 shrink-0 bg-blue` square marker.
  - Text between backticks is inline code `font-mono text-[13px] text-blue bg-blue/10 px-1 py-px`.
  - While streaming, the text is cut at the current character count and a `<span class="caret" />` follows the last character.
- **Content, finding card** (rendered under a reply that carries a `card`, only after its text has finished streaming): `mt-4 border border-line bg-panel`; header `flex h-9 items-center justify-between border-b border-linedim px-4 font-mono text-[10px] uppercase tracking-[0.15em]` with `flex items-center gap-2` severity (a `size-1.5 rounded-full bg-signal` dot + "Critical" in `text-signal`) on the left and the id ("LL-2041") in `text-paper/40` on the right; body `grid grid-cols-[96px_1fr] gap-x-4 gap-y-2 px-4 py-3 text-[13px] max-md:grid-cols-[80px_1fr]`, four rows with labels in `font-mono text-[10px] uppercase tracking-[0.15em] text-paper/40 pt-0.5` and values in `text-paper/85`: "Finding" / title; "Location" / path in `font-mono text-[12px]`; "Evidence" / evidence; "Status" / status in `font-mono text-[11px] uppercase tracking-[0.1em]`, `text-signal` for "Open" and `text-mint` for "Fixed · verified".
- **Content, stopped reply:** under the cut text a line `mt-2 font-mono text-[10px] uppercase tracking-[0.15em] text-paper/35` "Stopped".
- **Motion:** each message mounts with `initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.24, ease: "easeOut" }}`; messages that are already in a conversation when it opens render without the animation.

## Empty state
- **Layout:** `flex flex-col items-center text-center` centered in the thread column (the column is `min-h-full justify-center`).
- **Style:** none beyond the content.
- **Content:**
  - Logo mark `size-12 text-blue`.
  - Headline `<h1 class="display mt-6 font-display text-[44px] font-bold leading-none tracking-[-0.03em] text-paper max-md:text-[32px]">What should we check?</h1>`.
  - Paragraph `mt-4 max-w-[440px] text-[15px] leading-[1.6] text-paper/60`: "Ask about findings, fixes and retests in search-api. Answers cite the run that produced them."
  - Suggestions `mt-10 grid w-full max-w-[640px] grid-cols-2 gap-3 max-md:mt-8 max-md:grid-cols-1`: four `<button>`s `border border-line bg-panel px-4 py-3 text-left transition-colors duration-150 hover:border-blue hover:bg-blue/[0.06]`, each a label `font-mono text-[10px] uppercase tracking-[0.15em] text-blue` and a question `mt-1 text-[14px] text-paper/85`: "Summary" / "What did today's runs find?"; "Explain" / "Why is LL-2041 exploitable?"; "Verify" / "Which fixes are still unverified?"; "Retest" / "Retest the search endpoint now". Clicking a chip sends its question as a user message.
- **Motion:** the block fades in, `initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, ease: "easeOut" }}`.

## Composer
- **Layout:** wrapper `shrink-0 px-6 pb-5 pt-2 max-md:px-3 max-md:pb-3`, inner `mx-auto w-full max-w-[760px]`; the box `border border-line bg-panel transition-colors duration-150 focus-within:border-blue/60`.
- **Style:** flat #101214, 1px border rgba(224,220,209,.18), blue at 60 % while the textarea has focus.
- **Content:**
  - `<textarea rows={1}>` `block max-h-[160px] w-full resize-none bg-transparent px-4 pt-3.5 text-[15px] leading-[1.6] text-paper outline-none placeholder:text-paper/35`, placeholder "Ask about a finding, a route or a fix…". It grows with its content (set `height = auto`, then `height = min(scrollHeight, 160) px` on every input) and scrolls inside after 160px. Enter sends, Shift+Enter inserts a line break.
  - Bottom row `flex items-center justify-between gap-3 px-3 pb-3 pt-2`: left `flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-paper/40` with two chips `border border-linedim px-2 py-1`: "Scope: search-api" and "Runtime evidence on" (the second hidden below 768px); right the send button `chamfer-sm btn-blue flex size-9 items-center justify-center bg-blue text-ink`, `lucide ArrowUp 16`, `aria-label="Send"`. Disabled (empty input, or a reply is thinking): `bg-paper/10 text-paper/30 cursor-not-allowed`. While a reply streams the same slot shows a Stop button `chamfer-sm flex size-9 items-center justify-center bg-paper text-ink` with `lucide Square 12` (`fill="currentColor"`), `aria-label="Stop"`.
  - Caption under the box `mt-2 text-center font-mono text-[10px] tracking-[0.08em] text-paper/30 max-md:hidden`: "Answers come from test runs on your local workspace. Check them before you merge."
- **Motion:** border color 150ms; nothing else.

## Interaction
- Send: trim the textarea; ignore if empty or if a reply is in progress. Append the user message, clear the textarea (reset its height), then run the reply script in States and data.
- Thread auto-scroll: after every append and every streaming tick, if the thread was within 120px of its bottom before the update, set `scrollTop = scrollHeight`. Opening a conversation jumps to its bottom with no animation. A `ResizeObserver` on the inner column re-applies the same rule whenever the column changes height (web fonts loading, the window resizing, a card mounting). Track the stick flag in the thread's `scroll` handler: within 120px of the bottom sets it on; a scroll that moves `scrollTop` up while more than 120px from the bottom sets it off; any other scroll (content growing, the browser clamping) leaves it unchanged. So a reader who scrolls up during a reply stays where they are until they return near the bottom.
- Collapse: the sidebar collapse / expand buttons toggle `collapsed`; the main column takes the freed width (it is `flex-1`).
- New check: if the open conversation already has no messages, only focus the textarea. Otherwise create a conversation `{ id: "new-{n}", title: "New check", tone: "blue", group: "Today", time: current HH:MM, messages: [] }` at the top of the Today group, open it and focus the textarea. On its first send its title becomes the first 40 characters of the message (append "…" when cut). New check is disabled while a reply is in progress.
- Picking a history item opens that conversation (disabled while a reply is in progress; the item buttons get `disabled:opacity-50`).
- Retry (on the error message): removes the error message and runs the retest reply again; this second attempt always succeeds.
- Stop: ends streaming at the current character, marks the message `stopped`, and returns the composer to idle. A stopped reply shows no finding card.

## States and data
- **Data shapes:**
  - `type Tone = "signal" | "amber" | "mint" | "blue"`
  - `type Card = { id: string; severity: "Critical"; title: string; path: string; evidence: string; status: "Open" | "Fixed · verified" }`
  - `type Message = { id: string; role: "user" | "assistant"; text: string; time: string; card?: Card; state?: "streaming" | "done" | "stopped" | "error"; shown?: number }` (`shown` = characters revealed while streaming; `state: "error"` messages render the error block below).
  - `type Conversation = { id: string; title: string; tone: Tone; group: "Today" | "Yesterday" | "Previous 7 days"; time: string; messages: Message[] }`
  - `type Phase = "idle" | "thinking" | "streaming"` (one phase for the whole app; the composer, New check and the history items read it).
- **Cards:**
  - `CARD_OPEN = { id: "LL-2041", severity: "Critical", title: "SQL injection in GET /search", path: "routes/search.ts:14", evidence: "2,318 rows returned in run #0904", status: "Open" }`
  - `CARD_FIXED = { id: "LL-2041", severity: "Critical", title: "SQL injection in GET /search", path: "routes/search.ts:14", evidence: "0 rows across 46 payloads in run #0929", status: "Fixed · verified" }`
- **History, exact data in this order** (u = user, a = assistant; `\n` is a line break):
  1. `c1` "Injection in /search", tone signal, Today, time "09:31". Messages:
     - u 09:12 "Lanternloop flagged routes/search.ts. Is it real or another scanner false alarm?"
     - a 09:12 "It's real. During the 09:04 run a tagged test input reached the database:\n\n- Entry: `GET /search?name=`\n- Sink: `db.query` in routes/search.ts, line 14\n- The payload `' OR '1'='1` returned 2,318 rows instead of 0\n\nThe query is built with a template literal, so the input becomes part of the SQL." card CARD_OPEN
     - u 09:14 "Who else calls that query builder?"
     - a 09:14 "Two other routes use the same pattern, but only one is exposed:\n\n- `GET /admin/users` builds the same string. It sits behind the admin session check, and the run could not reach it without a token.\n- `POST /export` already uses a parameterized query. No finding.\n\nFix /search first and put /admin/users in the same patch."
     - u 09:20 "Draft the fix for the agent."
     - a 09:20 "Send this to the coding agent:\n\n- Replace the template literal with `db.query('SELECT * FROM users WHERE name = $1', [name])`\n- Make the same change in routes/admin/users.ts, line 31\n- Keep the response shape so the existing tests still pass\n\nWhen the agent finishes, I'll retest both routes with the same payload."
     - u 09:31 "The agent pushed patch 4f1c. Did it hold?"
     - a 09:31 "Patch 4f1c holds. The 09:29 retest replayed 46 payloads against both routes:\n\n- `/search` returned 0 rows for every injection payload\n- `/admin/users` returned 0 rows and the session check still applies\n- All 212 existing tests pass\n\nLL-2041 is now marked fixed and verified." card CARD_FIXED
  2. `c2` "Token leak in build logs", amber, Today, "08:40": u 08:38 "Is the token in the CI log still valid?" / a 08:40 "Yes. The deploy token printed in build #7731 was still accepted at 08:36.\n\n- Rotate it in the CI secret store\n- Add `set +x` before the deploy step so the shell stops echoing commands\n\nI'll recheck the log after the next build."
  3. `c3` "Retest after patch 4f1c", mint, Yesterday, "17:05": u 17:02 "Retest everything the agent touched yesterday." / a 17:05 "Done. 3 routes, 118 payloads, 0 findings. The run took 2 min 41 s on the same seed data as Monday."
  4. `c4` "Rate limit on /login", amber, Yesterday, "11:22": u 11:20 "Can someone brute-force /login?" / a 11:22 "Partly. The limiter counts per IP address, so 40 rotating addresses got through 4,000 attempts in 10 minutes.\n\n- Count failures per account as well\n- Lock the account for 15 minutes after 10 failures"
  5. `c5` "Dependency audit, week 48", mint, Previous 7 days, "Dec 1": u 10:05 "Anything urgent in the dependency audit?" / a 10:06 "No. 2 advisories match installed versions, and neither vulnerable path is reachable from a route. Both are queued for the next upgrade."
  6. `c6` "SSRF probe on /preview", signal, Previous 7 days, "Nov 30": u 15:40 "Can /preview fetch internal addresses?" / a 15:41 "Yes. A test request to `http://169.254.169.254/` returned instance metadata in run #1130. Resolve the hostname first and refuse private and link-local ranges before fetching."
  - On load `c1` is open and the thread is scrolled to its bottom.
- **Reply bank for new messages.** Match on the lowercased message text, first match wins, in this order:
  1. Retest — keywords `retest`, `rerun`, `run again`, `复测`, `重测`, `重新测试`. Thinking label "Starting the retest runner…". The first attempt always fails (error state); Retry succeeds with: "Retest finished in 1 min 52 s:\n\n- `LL-2044` holds. Logged-out tokens now get a 401.\n- `LL-2046` fails. /reset still accepts 30 requests a minute.\n\nI've sent LL-2046 back to the agent with the failing request attached."
  2. Explain — keywords `2041`, `exploit`, `why`, `sql`, `injection`, `为什么`, `注入`, `利用`. Thinking label "Tracing request paths…". Reply: "LL-2041 is exploitable because the input reaches the database unchanged:\n\n- `name` comes straight from the query string\n- It is pasted into the SQL with a template literal\n- The 09:04 run sent `' OR '1'='1` and got 2,318 rows back\n\nA parameterized query closes it. Patch 4f1c already does this." card CARD_FIXED.
  3. Verify — keywords `unverified`, `verify`, `fix`, `patch`, `验证`, `修复`, `补丁`. Thinking label "Checking patch status…". Reply: "Two fixes are waiting for a retest:\n\n- `LL-2044` patch 9b2e, merged at 10:12, not replayed yet\n- `LL-2046` patch 1d07, still on the agent branch\n\nAsk me to retest and I'll replay both with the original payloads."
  4. Summary — keywords `today`, `summary`, `find`, `found`, `今天`, `总结`, `发现`. Thinking label "Reading today's runs…". Reply: "Today's runs covered 3 services and 41 routes. Two findings are open:\n\n- `LL-2044` High: a session token still works after logout on /session\n- `LL-2046` Medium: no rate limit on /reset\n\nLL-2041 was fixed and verified at 09:29. Nothing else reached a sink."
  5. No match — rotate through these two in order (a counter that wraps), thinking label "Searching runtime evidence…": "I couldn't match that to a finding, so here's where search-api stands:\n\n- 1 critical finding, fixed and verified\n- 2 open findings waiting on the agent\n\nAsk about a finding ID, a route or a retest." then "Today's runs don't cover that. Lanternloop answers from runtime evidence only, so ask about a route, a finding such as `LL-2041`, or a fix you want retested."
- **State list:**
  - Empty: a conversation with no messages shows the Empty state block; the top bar title reads "New check". Entered by New check.
  - Thinking (loading): phase `thinking` for 900ms (1400ms for a retest). Rendered as an assistant row: the avatar, then `flex items-center gap-3 pt-1.5` with three dots (`flex gap-1`, each `size-1.5 rounded-full bg-paper`, classes `dot1` `dot2` `dot3`) and the thinking label (`text-[13px] text-paper/60`), then `font-mono text-[10px] uppercase tracking-[0.15em] text-paper/35` "search-api". Send is disabled.
  - Streaming (output): phase `streaming`; the assistant message is appended with `shown = 0` and `shown` grows by 1 character every 14ms (`setInterval`) until it reaches the text length; the blue caret follows the text; the send button becomes Stop. At the end: `state = "done"`, the card (if any) mounts, phase `idle`.
  - Error: after the retest thinking time, append an assistant message with `state: "error"`: the avatar box switches to `border-signal/60 text-signal` with `lucide TriangleAlert 14` instead of the mark; the body is `border border-signal/50 bg-signal/[0.06] px-4 py-3` with the title "Retest runner didn't respond" (`text-[14px] font-medium text-paper`), the text "Lanternloop couldn't reach the local runner after 3 attempts. Nothing in search-api was changed." (`mt-1 text-[13.5px] leading-[1.6] text-paper/70`) and a Retry button `chamfer-sm mt-3 inline-flex h-8 items-center gap-2 bg-paper px-3 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-ink transition-colors duration-150 hover:bg-blue` with `lucide RotateCcw 12` and "Retry". Phase returns to `idle`, so the composer stays usable.
  - Long thread: `c1` holds 8 messages and overflows the 900px viewport; only the thread container scrolls; the composer and top bar stay fixed. New replies auto-scroll as in Interaction. No pagination.
- **Main flow script:**
  1. Page opens on `c1`, scrolled to the bottom.
  2. Visitor clicks New check → empty state with four chips, title "New check", a blue-dot "New check" item at the top of Today.
  3. Visitor clicks "Why is LL-2041 exploitable?" → user bubble → 900ms thinking with "Tracing request paths…" → the explain reply streams with the caret → the CARD_FIXED card appears; the history title becomes "Why is LL-2041 exploitable?".
  4. Visitor types "retest it" and presses Enter → 1400ms "Starting the retest runner…" → error block with Retry.
  5. Visitor clicks Retry → error disappears → thinking → the retest reply streams.
  6. Visitor collapses the sidebar → 64px rail, the thread column stays centered in the wider main column.
- **Local state:** sending, Retry, Stop, New check, opening a conversation and collapsing the sidebar change in-memory state only. Nothing persists across a reload except the language (`localStorage.lang`).

## Language (EN / 中文)
- Switch: `<div role="group" aria-label="Language" class="flex items-center border border-line">` with `<button data-lang="en">EN</button>` and `<button data-lang="zh">中文</button>`, each `h-7 px-2.5 font-mono text-[11px] font-bold tracking-[0.05em] text-paper/60 transition-colors duration-150 aria-pressed:bg-paper aria-pressed:text-ink`. Placed at the right end of the top bar, also visible at 390px.
- Default `en`; the choice is saved to `localStorage.lang` (reads and writes wrapped in try/catch) and sets `<html lang>` to `en` or `zh-CN`.
- `t(s)` returns `ZH[s]` when the language is zh and the key exists, otherwise `s`. Every UI string and every pre-written message, thinking label, card field and history title goes through `t()`. Messages store the English text; a chip clicked in Chinese stores the English question and displays its Chinese form. Text the visitor types is stored and shown as typed. Keyword matching runs on the stored text. The current time string is not translated. Switching language mid-stream keeps the character count and continues over the new language's text.
- The dictionary, must be exactly this:
```json
{
  "Lanternloop": "Lanternloop",
  "New check": "新建检查",
  "Today": "今天",
  "Yesterday": "昨天",
  "Previous 7 days": "过去 7 天",
  "Mara Reyes": "Mara Reyes",
  "AppSec · search-api": "应用安全 · search-api",
  "Collapse sidebar": "收起侧栏",
  "Expand sidebar": "展开侧栏",
  "Open history": "打开历史记录",
  "Close history": "关闭历史记录",
  "Runtime connected": "运行时已连接",
  "You": "你",
  "Finding": "问题",
  "Location": "位置",
  "Evidence": "证据",
  "Status": "状态",
  "Critical": "严重",
  "Open": "未修复",
  "Fixed · verified": "已修复 · 已验证",
  "Stopped": "已停止",
  "What should we check?": "今天查点什么？",
  "Ask about findings, fixes and retests in search-api. Answers cite the run that produced them.": "可以问 search-api 里的漏洞、修复和复测。每个回答都会注明出自哪一次运行。",
  "Summary": "总结",
  "Explain": "解释",
  "Verify": "验证",
  "Retest": "复测",
  "What did today's runs find?": "今天的运行发现了什么？",
  "Why is LL-2041 exploitable?": "LL-2041 为什么能被利用？",
  "Which fixes are still unverified?": "哪些修复还没验证？",
  "Retest the search endpoint now": "现在复测搜索接口",
  "Ask about a finding, a route or a fix…": "问一个漏洞、接口或修复……",
  "Scope: search-api": "范围：search-api",
  "Runtime evidence on": "运行时证据已开启",
  "Send": "发送",
  "Stop": "停止",
  "Retry": "重试",
  "Answers come from test runs on your local workspace. Check them before you merge.": "回答来自本地工作区的测试运行，合并前请再核对一遍。",
  "Retest runner didn't respond": "复测执行器没有响应",
  "Lanternloop couldn't reach the local runner after 3 attempts. Nothing in search-api was changed.": "Lanternloop 连试 3 次都没连上本地执行器，search-api 没有任何改动。",
  "Starting the retest runner…": "正在启动复测执行器……",
  "Tracing request paths…": "正在追踪请求路径……",
  "Checking patch status…": "正在核对补丁状态……",
  "Reading today's runs…": "正在读取今天的运行记录……",
  "Searching runtime evidence…": "正在检索运行时证据……",
  "Injection in /search": "/search 注入漏洞",
  "Token leak in build logs": "构建日志泄露令牌",
  "Retest after patch 4f1c": "补丁 4f1c 复测",
  "Rate limit on /login": "/login 限流问题",
  "Dependency audit, week 48": "第 48 周依赖审计",
  "SSRF probe on /preview": "/preview SSRF 探测",
  "Dec 1": "12月1日",
  "Nov 30": "11月30日",
  "SQL injection in GET /search": "GET /search 存在 SQL 注入",
  "2,318 rows returned in run #0904": "运行 #0904 返回了 2,318 行",
  "0 rows across 46 payloads in run #0929": "运行 #0929 中 46 个载荷均返回 0 行",
  "Lanternloop flagged routes/search.ts. Is it real or another scanner false alarm?": "Lanternloop 标出了 routes/search.ts。这是真问题，还是扫描器又误报了？",
  "It's real. During the 09:04 run a tagged test input reached the database:\n\n- Entry: `GET /search?name=`\n- Sink: `db.query` in routes/search.ts, line 14\n- The payload `' OR '1'='1` returned 2,318 rows instead of 0\n\nThe query is built with a template literal, so the input becomes part of the SQL.": "是真问题。09:04 那次运行里，一个带标记的测试输入一路到达了数据库：\n\n- 入口：`GET /search?name=`\n- 落点：routes/search.ts 第 14 行的 `db.query`\n- 载荷 `' OR '1'='1` 返回了 2,318 行，本应是 0 行\n\n查询语句用模板字符串拼出来，输入就直接成了 SQL 的一部分。",
  "Who else calls that query builder?": "还有谁调用了这个查询拼接？",
  "Two other routes use the same pattern, but only one is exposed:\n\n- `GET /admin/users` builds the same string. It sits behind the admin session check, and the run could not reach it without a token.\n- `POST /export` already uses a parameterized query. No finding.\n\nFix /search first and put /admin/users in the same patch.": "另有两个接口用了同样的写法，但只有一个暴露在外：\n\n- `GET /admin/users` 拼的是同一段字符串。它在管理员会话校验后面，这次运行没有令牌，进不去。\n- `POST /export` 已经用了参数化查询，没有问题。\n\n先修 /search，/admin/users 放进同一个补丁一起改。",
  "Draft the fix for the agent.": "帮我给 Agent 写一份修复说明。",
  "Send this to the coding agent:\n\n- Replace the template literal with `db.query('SELECT * FROM users WHERE name = $1', [name])`\n- Make the same change in routes/admin/users.ts, line 31\n- Keep the response shape so the existing tests still pass\n\nWhen the agent finishes, I'll retest both routes with the same payload.": "把这段发给编程 Agent：\n\n- 把模板字符串换成 `db.query('SELECT * FROM users WHERE name = $1', [name])`\n- routes/admin/users.ts 第 31 行做同样的修改\n- 返回结构保持不变，现有测试才能继续通过\n\nAgent 改完后，我会用同一个载荷复测这两个接口。",
  "The agent pushed patch 4f1c. Did it hold?": "Agent 推了补丁 4f1c，修好了吗？",
  "Patch 4f1c holds. The 09:29 retest replayed 46 payloads against both routes:\n\n- `/search` returned 0 rows for every injection payload\n- `/admin/users` returned 0 rows and the session check still applies\n- All 212 existing tests pass\n\nLL-2041 is now marked fixed and verified.": "补丁 4f1c 有效。09:29 的复测对两个接口重放了 46 个载荷：\n\n- `/search` 对每个注入载荷都返回 0 行\n- `/admin/users` 返回 0 行，会话校验依然生效\n- 现有 212 个测试全部通过\n\nLL-2041 已标记为已修复、已验证。",
  "Is the token in the CI log still valid?": "CI 日志里那个令牌还有效吗？",
  "Yes. The deploy token printed in build #7731 was still accepted at 08:36.\n\n- Rotate it in the CI secret store\n- Add `set +x` before the deploy step so the shell stops echoing commands\n\nI'll recheck the log after the next build.": "有效。构建 #7731 打印出来的部署令牌，08:36 时仍能通过验证。\n\n- 在 CI 密钥库里轮换这个令牌\n- 在部署步骤前加上 `set +x`，让 shell 不再回显命令\n\n下次构建后我会再查一遍日志。",
  "Retest everything the agent touched yesterday.": "把 Agent 昨天改过的地方都复测一遍。",
  "Done. 3 routes, 118 payloads, 0 findings. The run took 2 min 41 s on the same seed data as Monday.": "测完了。3 个接口、118 个载荷，没有发现问题。这次运行用了 2 分 41 秒，种子数据和周一相同。",
  "Can someone brute-force /login?": "/login 能被暴力破解吗？",
  "Partly. The limiter counts per IP address, so 40 rotating addresses got through 4,000 attempts in 10 minutes.\n\n- Count failures per account as well\n- Lock the account for 15 minutes after 10 failures": "部分可以。限流只按 IP 计数，40 个轮换地址在 10 分钟内试了 4,000 次。\n\n- 同时按账号统计失败次数\n- 失败 10 次后锁定账号 15 分钟",
  "Anything urgent in the dependency audit?": "依赖审计里有紧急的吗？",
  "No. 2 advisories match installed versions, and neither vulnerable path is reachable from a route. Both are queued for the next upgrade.": "没有。有 2 条安全公告对应已安装的版本，但两条漏洞路径都无法从接口触达，已排进下次升级。",
  "Can /preview fetch internal addresses?": "/preview 能请求内网地址吗？",
  "Yes. A test request to `http://169.254.169.254/` returned instance metadata in run #1130. Resolve the hostname first and refuse private and link-local ranges before fetching.": "能。运行 #1130 里，一个发往 `http://169.254.169.254/` 的测试请求拿到了实例元数据。请求前先解析主机名，拒绝私有地址和链路本地地址段。",
  "Retest finished in 1 min 52 s:\n\n- `LL-2044` holds. Logged-out tokens now get a 401.\n- `LL-2046` fails. /reset still accepts 30 requests a minute.\n\nI've sent LL-2046 back to the agent with the failing request attached.": "复测完成，用时 1 分 52 秒：\n\n- `LL-2044` 有效，退出登录后的令牌现在返回 401。\n- `LL-2046` 无效，/reset 仍然每分钟接受 30 次请求。\n\n我已把 LL-2046 连同失败的请求退回给 Agent。",
  "LL-2041 is exploitable because the input reaches the database unchanged:\n\n- `name` comes straight from the query string\n- It is pasted into the SQL with a template literal\n- The 09:04 run sent `' OR '1'='1` and got 2,318 rows back\n\nA parameterized query closes it. Patch 4f1c already does this.": "LL-2041 能被利用，是因为输入原封不动地到达了数据库：\n\n- `name` 直接取自查询字符串\n- 它被模板字符串拼进了 SQL\n- 09:04 的运行发送了 `' OR '1'='1`，拿回 2,318 行\n\n改成参数化查询就能堵住，补丁 4f1c 已经这样改了。",
  "Two fixes are waiting for a retest:\n\n- `LL-2044` patch 9b2e, merged at 10:12, not replayed yet\n- `LL-2046` patch 1d07, still on the agent branch\n\nAsk me to retest and I'll replay both with the original payloads.": "有两个修复还在等复测：\n\n- `LL-2044` 的补丁 9b2e，10:12 已合并，还没重放\n- `LL-2046` 的补丁 1d07，还在 Agent 的分支上\n\n让我复测，我就用原来的载荷把两个都重放一遍。",
  "Today's runs covered 3 services and 41 routes. Two findings are open:\n\n- `LL-2044` High: a session token still works after logout on /session\n- `LL-2046` Medium: no rate limit on /reset\n\nLL-2041 was fixed and verified at 09:29. Nothing else reached a sink.": "今天的运行覆盖了 3 个服务、41 个接口，还有两个问题没修：\n\n- `LL-2044` 高危：/session 退出登录后会话令牌仍然可用\n- `LL-2046` 中危：/reset 没有限流\n\nLL-2041 已于 09:29 修复并验证。没有其他输入到达落点。",
  "I couldn't match that to a finding, so here's where search-api stands:\n\n- 1 critical finding, fixed and verified\n- 2 open findings waiting on the agent\n\nAsk about a finding ID, a route or a retest.": "这个问题对不上具体的漏洞，先说说 search-api 的现状：\n\n- 1 个严重问题，已修复并验证\n- 2 个未修复的问题，在等 Agent 处理\n\n可以问某个漏洞编号、某个接口，或者让我复测。",
  "Today's runs don't cover that. Lanternloop answers from runtime evidence only, so ask about a route, a finding such as `LL-2041`, or a fix you want retested.": "今天的运行没有覆盖这个。Lanternloop 只根据运行时证据回答，可以问某个接口、某个漏洞（比如 `LL-2041`），或者想复测的修复。"
}
```

## Load
- 0ms sidebar: `initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3, ease: "easeOut" }}`.
- 60ms top bar: opacity 0 → 1, 300ms easeOut.
- 120ms thread and composer: `initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.12, ease: "easeOut" }}`. The existing `c1` messages appear with the thread, not one by one.

## Responsive
- At 390×844 (below 768px): the sidebar is not in the layout. The top bar menu button opens it as a drawer: a scrim `fixed inset-0 z-40 bg-black/60` (click closes) and the expanded sidebar content in `fixed inset-y-0 left-0 z-50 flex w-[288px] flex-col bg-side border-r border-linedim`, sliding in with `initial={{ x: -288 }} animate={{ x: 0 }} exit={{ x: -288 }} transition={{ duration: 0.24, ease: [0.25, 1, 0.5, 1] }}` (wrap in `AnimatePresence`). In the drawer the collapse button becomes a close button with `lucide X 16` and `aria-label="Close history"`. Picking a conversation or New check closes the drawer.
- Top bar: padding 16px, title 13px, project chip and status hidden; the language switch stays.
- Thread: side padding 16px, top padding 24px, gap 24px; user bubbles max 88 % wide; assistant row gap 12px; card label column 80px.
- Empty state: headline 32px, chips one column, top margin 32px.
- Composer: wrapper padding 12px; the "Runtime evidence on" chip and the caption are hidden.

## Reduced motion / fallback
- With `prefers-reduced-motion`: no entrance or mount animations, no sidebar width animation (it snaps between 272px and 64px), the thinking dots stay at full opacity, the caret does not blink, and a reply appears complete when thinking ends instead of streaming.

## Design constraints
- Use only these colors: #151e1d, #0a0a0a, #101214, #15181b, #e0dcd1 (and its alpha steps 85 / 70 / 60 / 40 / 35 / 30 / 10 / 6 / 4 %), #2981e0 (and 60 / 10 / 6 %), #e5553a, #d6a24a, #7fe0a0, rgba(224,220,209,.18), rgba(224,220,209,.10), black at 60 % for the scrim.
- Blue appears only on: the New check button, the send button, the active history rule, the assistant avatar mark, the empty-state mark, suggestion labels and hover borders, list markers, inline code, the caret and the focused composer border.
- Radius 0 on every box, button and input; only the 6px status dots are round.
- No box-shadows. The only offset shadow is the paper `drop-shadow(4px 4px 0 #e0dcd1)` on blue buttons at hover.
- No gradients other than the scanline overlay; no blur, no glass.
- Font weights: 700 for headings and mono button labels, 500 for titles and names, 400 for everything else.
- Do not add avatars with photos, emoji, markdown tables, attachments, voice input, model pickers, sections, badges, icons or copy that are not listed above.

## Acceptance check (1440×900 and 390×844)
- 1440×900 first view: a 272px #0a0a0a sidebar with the blue chamfered "New check" button and three history groups, "Injection in /search" active with a blue left rule; the right column shows the end of an 8-message thread with the "Fixed · verified" card and the composer pinned at the bottom; scanlines visible over everything.
- Sending "why is this exploitable" shows three pulsing dots with "Tracing request paths…" for 900ms, then the reply streams at 14ms per character behind a blue block caret, and the LL-2041 card appears only after the last character.
- New check shows "What should we check?" with four chips in a 2×2 grid; the chip "Retest the search endpoint now" ends in the red-bordered error block, and Retry streams the retest reply.
- The thread scrolls inside its own container while the top bar and composer stay put; while a reply streams the send button is a paper Stop button.
- The collapse button shrinks the sidebar to a 64px rail with only the expand button, a blue + button and the "MR" box, over 240ms.
- 390×844: no sidebar; a menu button opens a 288px drawer over a 60 % black scrim; the chips stack in one column; the EN / 中文 switch stays in the top bar, and 中文 translates the UI and every pre-written message.
- Content: no real brands, logos or domains.
