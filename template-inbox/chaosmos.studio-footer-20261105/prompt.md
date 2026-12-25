Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build one full-screen footer on bright yellow: a huge black wordmark whose two "o"s are coral and teal marbles, a decoding tagline, a big email link with round icon links, a fine-print row with a live player count, and a box of marbles that fall in, pile up and can be dragged and thrown, plus an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet (Geist variable for text, Bricolage Grotesque 800 for the wordmark and email, Noto Sans SC for Chinese):
`https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Bricolage+Grotesque:wght@800&family=Noto+Sans+SC:wght@500;700;900&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Geist", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Bricolage Grotesque", "Noto Sans SC", "Geist", sans-serif;
  --color-page: #fbfbfd;
  --color-sun: #ffd23f;
  --color-coal: #141414;
}
html { background: #fbfbfd; color: #141414; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
```

2. Custom CSS (`index.css`, continued):
Add this exact custom CSS for the language switch, the decode noise, the marble fill, the email underline and the counter tooltip.
```css
.lang-switch { display: inline-flex; gap: 2px; padding: 3px; border: 1px solid rgba(20, 20, 20, 0.25); border-radius: 999px; background: #ffd23f; }
.lang-switch button { height: 26px; min-width: 44px; padding: 0 10px; border-radius: 999px; font: 600 12.5px/26px "Geist", "Noto Sans SC", sans-serif; color: rgba(20, 20, 20, 0.7); transition: background-color 0.2s cubic-bezier(0.4, 0, 0.2, 1), color 0.2s cubic-bezier(0.4, 0, 0.2, 1); }
.lang-switch button:hover { color: #141414; }
.lang-switch button[aria-pressed="true"] { background: #141414; color: #ffd23f; }
.decode-noise { color: #7b6cf6; }
.marble { background-image: radial-gradient(circle at 34% 30%, #ffffff 0, #ffffff 9%, var(--c) 10%, var(--c) 62%, var(--d) 100%); }
.mail { background: linear-gradient(#141414, #141414) no-repeat 0 100% / 0% 3px; transition: background-size 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
.mail:hover, .mail:focus-visible { background-size: 100% 3px; }
.tip { opacity: 0; transform: translateY(4px); transition: opacity 0.2s cubic-bezier(0.4, 0, 0.2, 1), transform 0.2s cubic-bezier(0.4, 0, 0.2, 1); pointer-events: none; }
.say:hover .tip, .say:focus-within .tip { opacity: 1; transform: none; }
@media (prefers-reduced-motion: reduce) { .mail, .tip, .lang-switch button { transition: none; } }
```

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `relative min-h-screen bg-page py-[10vh] font-sans`. The footer sits in the middle with 10vh of `#fbfbfd` above and below it.
- No external images or videos. The marbles are drawn on one `<canvas>`; the two wordmark marbles and the small counter marble are `<span>`s with the `.marble` fill.

4. Content Wrapper:
The `<main>` holds exactly one `<footer>`: `relative h-screen min-h-[760px] overflow-hidden bg-sun text-coal`. Inside it, in this order: the marble canvas, the content column, the language switch.

5. The Footer:
- Canvas: `<canvas aria-hidden="true" className="absolute inset-0 size-full [touch-action:pan-y]">`, scaled by `devicePixelRatio`, behind the content.
- Content column: `pointer-events-none relative z-10 mx-auto max-w-[1152px] px-5 pb-[192px] pt-[101px] md:px-10 md:pt-[108px]` (the column ignores the pointer so marbles under it can be grabbed; every link inside has `pointer-events-auto`). Children:
  - Wordmark: `<p aria-label="tumbolo" className="font-display text-[17vw] font-extrabold leading-[0.9] tracking-[-0.04em] md:text-[min(13.9vw,200px)]">` = "tumb" + coral marble + "l" + teal marble, each text part and marble `aria-hidden`. Marbles: `<span className="marble mx-[0.02em] inline-block size-[0.56em] rounded-full">` with `--c: #ff6b6b; --d: #b34b4b` (first) and `--c: #22b5a6; --d: #187f74` (second); they sit on the baseline in place of the two "o"s.
  - Tagline: `<p className="decode mt-4 text-[16px] font-semibold leading-[1.55] md:text-[18.4px]">` "Small, thoughtful games, made slowly, one at a time." followed by `<span className="decode-noise" aria-hidden="true">` (see Animation).
  - Reach row: `mt-[63px] flex flex-wrap items-center gap-x-6 gap-y-4` with
    - Email: `<a href="mailto:hello@tumbolo.example" className="mail pointer-events-auto font-display text-[24px] font-extrabold leading-[1.55] tracking-[-0.03em] md:text-[38.4px]">hello@tumbolo.example</a>`
    - Icon links: `<ul className="flex gap-2">` with five `<a aria-label>` links, each `pointer-events-auto grid size-11 place-items-center rounded-full transition-colors duration-200 hover:bg-coal hover:text-sun`, icons size 20: lucide `Camera` ("Photos"), `Clapperboard` ("Videos"), `AtSign` ("Mentions"), `Rss` ("Feed"), `MessageCircle` ("Chat").
  - Fine print: `mt-[27px] text-[14.72px] font-medium leading-[1.55]` containing
    - Row `flex flex-wrap items-center gap-x-8 gap-y-3`: `<nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 font-[650]">` with links Games, Type, Journal, Studio, Press, Help, Privacy, Patrons (`pointer-events-auto underline-offset-4 hover:underline`), then `<p>` "© 2026 Tumbolo. Made by " + `<a className="pointer-events-auto underline underline-offset-2">Mira Okafor</a>` + ".".
    - Counter `<p className="mt-3 leading-[2]">` holding `<span tabIndex={0} className="say pointer-events-auto relative inline-flex items-center gap-2">`: a 13px coral marble (`marble inline-block size-[13px] shrink-0 rounded-full`, `--c: #ff6b6b; --d: #b34b4b`), the text "You're one of " + pill "212" + " players here, and " + pill "1 486" + " across Tumbolo.", and a tooltip `<span role="tooltip" className="tip absolute bottom-[calc(100%+8px)] left-0 w-[352px] max-w-[80vw] rounded-[14px] bg-coal px-[14.4px] py-[11.2px] text-[13.12px] font-medium leading-[1.45] text-sun">` "Counted without cookies or trackers. The numbers refresh every minute and reset at midnight." Pills: `<b className="rounded-full bg-coal px-[8.8px] py-[3.2px] font-[750] tabular-nums text-sun">`.
- Language switch: `<div role="group" aria-label="Language" className="lang-switch absolute right-5 top-5 z-20">` (section 8).
- Layout: at 1440×900 the content column is 740px tall; the wordmark line box is 180px (200px font), the email row starts 63px under the tagline, and the marbles pile along the bottom 220px of the footer.
- Animation:
  - Marbles (enter + drag): an `IntersectionObserver` (`threshold: 0.35`) starts the box once. Count `clamp(round(width / 18), 18, 80)`; radius `14 + random × 36` px (×0.75 below 768px). 25% are rings drawn as `arc(r × 0.78)` strokes `lineWidth r × 0.44` in one of `#22b5a6`, `#7b6cf6`, `#ff6b6b`, `#ffb020`, `#141414`; the rest are solid discs (`arc(r − 1.25)`) in one of `#ff6b6b`, `#22b5a6`, `#ffb020`, `#7b6cf6`, `#ffffff`, `#141414` with a 2.5px `#141414` outline and, except white, a highlight dot `arc(x − 0.38r, y − 0.38r, 0.2r)` in `rgba(255,255,255,.55)` (`.45` on black). Each starts at a random x above the footer (`y = −r − random × 0.9 × height`).
  - Physics per frame: `vy += 0.35`, `vx, vy *= 0.995`, then 3 passes of circle-circle separation (push each half the overlap along the normal; a grabbed marble does not move, the other takes the full push) with an impulse `1.3 × relativeNormalSpeed / 2` when they approach; walls: left / right / floor clamp with `0.3` bounce, `vx *= 0.92` on the floor. No ceiling.
  - Drag: `pointerdown` on a marble grabs the top-most one under the pointer (pointer capture); while dragging the marble follows the pointer and its velocity is the last pointer delta; on release it keeps that velocity, clamped to ±40px per frame. This works with mouse, pen and touch; vertical touch panning still scrolls the page (`touch-action: pan-y`). No custom cursor.
  - Tagline decode: when the footer first enters view, the tagline resolves from left to right over 900ms; character `i` locks in at `i / length × 900ms`; the next 3 unresolved characters show random glyphs from `abcdefghijklmnopqrstuvwxyz#%&*+=?` (Chinese: `安静聪明游戏慢点圆球方格滚动轻巧`) in the `.decode-noise` span (`#7b6cf6`), refreshed every 40ms. It replays when the language changes.
  - Live counter: every 4s the "212" pill changes by −1, 0 or +1 (never below 180).
  - Hover: email underline grows from 0% to 100% width (3px, 0.3s); icon links fill `#141414` with `#ffd23f` icons (0.2s); footer links underline; the counter shows its tooltip (opacity 0 → 1 and `translateY(4px)` → 0, 0.2s) on hover or focus.
  - Reduced motion: marbles are settled at the bottom immediately (400 silent physics steps, then one draw), dragging still works frame by frame, no decode, no counter drift.

6. Responsive Notes:
- Below `md` (390×844): the footer is 100vh; the wordmark is `17vw` (66px); the tagline is 16px; the email is 24px with the five icon links wrapping to the next row; footer links wrap onto two lines; the content column uses `px-5 pt-[101px]`; marbles are 0.75× size.
- At `md` and up the wordmark is `min(13.9vw, 200px)` and the email 38.4px.

7. Design Constraints (do not deviate):
- Use only `#ffd23f` (footer), `#141414` (ink, pills, tooltip, outlines) and `#fbfbfd` (page) for surfaces and text; the coral / teal / amber / violet / white marble colours appear only in marbles and rings, and `#7b6cf6` only in the decode noise.
- Do not add box-shadows, blurs or glows anywhere; marbles get depth only from the outline and the highlight dot.
- The two wordmark marbles replace the letters; do not draw an "o" behind them.
- Do not add columns of link headings, a newsletter form, logos of other companies or any copy beyond the strings above.

8. Language (EN / 中文):
- Default English. The switch has `<button data-lang="en">EN</button>` and `<button data-lang="zh">中文</button>` inside the `role="group"` at the top-right of the footer; the active one has `aria-pressed="true"`.
- Store the choice in `localStorage.lang` (try/catch) and mirror it to `<html lang>` (`en` / `zh-CN`). Use a `LangContext` holding `{ lang, setLang }` and `useT()` returning `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string and aria-label goes through `t()`. "tumbolo", "Tumbolo", "Mira Okafor", the email and the numbers stay as they are.
- The Chinese dictionary must be exactly this:
```json
{
  "Small, thoughtful games, made slowly, one at a time.": "安静又聪明的小游戏，慢慢做，一次只做一款。",
  "Photos": "照片",
  "Videos": "视频",
  "Mentions": "提及",
  "Feed": "订阅",
  "Chat": "聊天",
  "Footer": "页脚",
  "Games": "游戏",
  "Type": "字体",
  "Journal": "日志",
  "Studio": "工作室",
  "Press": "媒体",
  "Help": "帮助",
  "Privacy": "隐私",
  "Patrons": "赞助",
  "© 2026 Tumbolo. Made by": "© 2026 Tumbolo。制作：",
  "You're one of": "你是此刻在线的",
  "players here, and": "位玩家之一，全站一共有",
  "across Tumbolo.": "位正在 Tumbolo 玩。",
  "Counted without cookies or trackers. The numbers refresh every minute and reset at midnight.": "统计不在浏览器里存任何东西，也不追踪你。数字每分钟刷新一次，午夜清零。",
  "Language": "语言"
}
```
