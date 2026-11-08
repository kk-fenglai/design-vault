Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a dotted-outline privacy panel with a two-line serif headline split by an endless marquee of settings toggles, with an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400&family=Inter:wght@400&family=Geist+Mono:wght@400&family=Noto+Serif+SC:wght@400&family=Noto+Sans+SC:wght@400&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Newsreader", "Noto Serif SC", Georgia, serif;
  --font-mono: "Geist Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-paper: #fbfaf6;
  --color-tile: #f8f8f8;
  --color-ink: rgba(0, 0, 0, 0.85);
  --color-muted: rgba(0, 0, 0, 0.6);
  --color-chip: rgba(235, 235, 235, 0.7);
  --color-chip-hover: #ebebeb;
  --color-cta: #efefef;
  --color-cta-hover: #e6e4dd;
  --color-on: #f2fcb3;
  --color-off: #ffdc5c;
}
html, body { overflow-x: clip; }
html { background: var(--color-paper); color: var(--color-ink); -webkit-font-smoothing: antialiased; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .t-title { line-height: 1.3; }
```

2. Custom CSS Effects:

2a. The "toggle marquee" CSS. The track holds 10 identical groups, so moving it by -10% moves it by exactly one group and the loop is seamless:
```css
@keyframes toggle-marquee { from { transform: translateX(0); } to { transform: translateX(-10%); } }
.toggle-track { display: flex; width: max-content; animation: toggle-marquee 90s linear infinite; }
.toggle-group { display: flex; flex-shrink: 0; gap: 20px; padding-right: 20px; }
.toggle-chip .state-off { display: none; }
.toggle-chip[aria-pressed="false"] .state-on { display: none; }
.toggle-chip[aria-pressed="false"] .state-off { display: inline-block; }
.toggle-chip .dot { background-color: var(--color-off); }
.toggle-chip[aria-pressed="true"] .dot { background-color: var(--color-on); }
@media (prefers-reduced-motion: reduce) { .toggle-track { animation: none; } }
```

2b. The "dotted panel outline": an absolutely positioned SVG that covers the section (`pointer-events-none absolute inset-0 h-full w-full`, `preserveAspectRatio="none"`, `aria-hidden="true"`) and contains exactly this rect:
`<rect x="0.5" y="0.5" width="calc(100% - 1px)" height="calc(100% - 1px)" rx="12" ry="12" fill="none" stroke="rgba(0,0,0,0.6)" stroke-width="1" stroke-dasharray="1 6" stroke-linecap="round" vector-effect="non-scaling-stroke" />`
The round caps on 1px dashes with a 6px gap render as a row of dots on all four sides.

3. Main App Structure (`App.tsx`):
- Page background layer: a `div` with `aria-hidden="true"` and `data-s2t-ignore` and classes `fixed inset-0 -z-10 bg-paper`. No images, no videos, no gradients.
- Wrap the block in a `<main>` with exactly these classes: `relative min-h-screen px-[10px] py-[10vh] font-sans text-ink lg:px-[130px]`. It contains only the Privacy section below.

4. The Privacy Section (`<section>`):
- Container: `relative mx-auto flex w-full max-w-[1180px] flex-col items-center py-[70px] text-center`, with the dotted outline SVG from 2b as its first child.
- Handles (both `aria-hidden="true"`), sitting on the outline at the horizontal center:
  - Top handle: `absolute left-1/2 top-0 z-[2] flex h-11 w-[78px] -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-tile`, holding lucide `Shield` (`size={30} strokeWidth={1.25}`, `className="text-ink"`).
  - Bottom handle: `absolute bottom-0 left-1/2 z-[2] flex h-7 w-[76px] -translate-x-1/2 translate-y-1/2 items-start justify-center bg-tile`, holding this exact SVG (a dome): `<svg width="34" height="18" viewBox="0 0 34 18" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" class="text-ink"><path d="M1.5 17.5 A15.5 15.5 0 0 1 32.5 17.5" /></svg>`.
- Language switch (top-right corner of the section): a `div` with `role="group"`, `aria-label="Language"`, `data-s2t-ignore` and classes `absolute right-3 top-3 z-10 flex items-center gap-0.5 rounded-full border border-muted p-0.5 lg:right-4 lg:top-4`, holding two buttons `EN` (`data-lang="en"`) and `中文` (`data-lang="zh"`), each `h-6 rounded-full px-2.5 text-[12px] leading-6 transition-colors duration-200`; the active one is `bg-ink text-paper`, the other `bg-transparent text-muted hover:text-ink`; each has `aria-pressed` set to whether it is active.
- Heading for screen readers: `<h2 className="sr-only font-display text-[48px] font-normal">` with "Yours by default, with you at the wheel".
- Layout: a single centered column (`flex flex-col items-center`), in this order: title line 1, toggle marquee, title line 2, copy, link.
- Animation:
  - Enter: none.
  - Scroll reveal: title line 1, the marquee wrapper, title line 2, the copy block and the link each use `initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.4, ease: "easeOut", delay }}` with delays 0, 0.08, 0.16, 0.24 and 0.32 in that order. No movement, opacity only.
  - Loop: the marquee track scrolls right-to-left forever (2a, 90s per group, linear) and is clipped at the panel edges.
  - Hover: chips `hover:bg-chip-hover` (`transition-colors duration-200`); the link `hover:bg-cta-hover` (`transition-colors duration-300`) and its arrow `group-hover:translate-x-1` (`transition-transform duration-300`).
  - Click: a chip flips its setting between On and Off; every copy of that setting in the marquee flips with it.
- Content:
  - Title line 1 (`<p aria-hidden="true">`, `t-title font-display text-[34px] leading-[40px] font-normal tracking-[-0.04em] text-ink lg:text-[52px] lg:leading-[58px]`): "Yours by default"
  - Marquee wrapper (`my-5 w-full overflow-hidden`) → track (`toggle-track`) → 10 groups (`toggle-group`). Group 1 is the real one; groups 2–10 are copies with `aria-hidden="true"` whose chips have `tabIndex={-1}`. Each group holds these five settings in order, with their starting state:
    - "Remember tabs" — On
    - "Strip trackers" — On
    - "Send crash reports" — Off
    - "Hide my IP" — On
    - "Learn from my notes" — Off
  - Each chip: `<button type="button" aria-pressed={on}>` with `toggle-chip flex h-[35px] shrink-0 items-center gap-[14px] rounded-[20px] bg-chip px-4 font-mono text-[15px] leading-[35px] text-ink transition-colors duration-200 hover:bg-chip-hover`, containing: a dot `<span className="dot size-3 rounded-[50%] transition-colors duration-200" />`, the setting name, and a state tag `<span className="rounded-[5px] bg-white px-2 text-[15px] leading-5">` holding two spans `<span className="state-on">On</span><span className="state-off">Off</span>` (CSS 2a shows the matching one).
  - Title line 2 (`<p aria-hidden="true">`, same classes as line 1): "with you at the wheel"
  - Copy block (`mt-10 flex max-w-[675px] flex-col gap-2 px-4 text-[16px] leading-6 text-muted lg:px-0 lg:text-[22px] lg:leading-[30px]`), two `<p>`:
    - "You decide what Hushwell remembers between sessions and which apps it can talk to. Your browsing is never sold or turned into ad profiles, and synced tabs stay end-to-end encrypted."
    - "Hushwell for Teams layers on the controls admins ask for, like SSO and audit logs, so every seat stays locked down."
  - Link (`<a href="#">`, `group mt-10 flex h-[35px] items-center justify-center gap-3 rounded-[20px] bg-cta px-6 text-[16px] leading-[35px] text-ink transition-colors duration-300 hover:bg-cta-hover`): "Read how Hushwell handles data" followed by lucide `ArrowRight` (`size={16} strokeWidth={1.75}`, `className="transition-transform duration-300 group-hover:translate-x-1"`).

5. Language (EN / 中文):
- Default language is English. The choice is stored in `localStorage.lang` (`"en"` or `"zh"`; wrap every read and write in try/catch) and mirrored to `<html lang>` as `en` or `zh-CN`.
- Keep the state in a `LangContext` holding `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`, and every visible string, `aria-label` included, goes through `t()`. The settings list is a function of `t`.
- Chinese headings use Noto Serif SC 400 and Chinese body text uses Noto Sans SC 400 (already in the font stacks); in Chinese the title line height becomes 1.3 and `tracking-*` resets to 0 (index.css).
- The Chinese dictionary must be exactly this:
```json
{
  "Language": "语言",
  "Yours by default, with you at the wheel": "数据默认归你，方向盘握在你手里",
  "Yours by default": "数据默认归你",
  "with you at the wheel": "方向盘握在你手里",
  "Remember tabs": "记住标签页",
  "Strip trackers": "拦截追踪器",
  "Send crash reports": "发送崩溃报告",
  "Hide my IP": "隐藏 IP",
  "Learn from my notes": "从笔记中学习",
  "On": "开",
  "Off": "关",
  "You decide what Hushwell remembers between sessions and which apps it can talk to. Your browsing is never sold or turned into ad profiles, and synced tabs stay end-to-end encrypted.": "Hushwell 在会话间记住什么、能连哪些应用，都由你决定。浏览记录从不出售，也不会变成广告画像；同步的标签页全程端到端加密。",
  "Hushwell for Teams layers on the controls admins ask for, like SSO and audit logs, so every seat stays locked down.": "Hushwell 团队版补上管理员需要的控制项，比如 SSO 和审计日志，让每个席位都守得住。",
  "Read how Hushwell handles data": "了解 Hushwell 如何处理数据"
}
```

6. Responsive Notes:
- Below `lg` (1024px): the page gutter is 10px (`px-[10px]`), the title lines are `text-[34px] leading-[40px]`, the copy is `text-[16px] leading-6` with `px-4`; the panel keeps `py-[70px]`, the handles, the chip size (35px, 15px mono) and the marquee speed.
- At every width the marquee runs edge to edge inside the panel and is clipped by it; no horizontal page scroll.
- Respect `prefers-reduced-motion`: the marquee stops (2a) and the reveals render at full opacity.

7. Design Constraints (do not deviate):
- Use exactly these colors and no others: #fbfaf6, #f8f8f8, #ffffff, rgba(0,0,0,0.85), rgba(0,0,0,0.6), rgba(235,235,235,0.7), #ebebeb, #efefef, #e6e4dd, #f2fcb3, #ffdc5c. Yellow appears only in the 12px chip dots.
- Do not add box-shadows, gradients, blurs or filled panel backgrounds; the panel is defined only by the dotted 1px outline.
- Headlines are serif 400 only; body copy and the link are sans 400; setting names and tags are mono 400. No bold anywhere.
- All buttons and chips are flat 35px pills with a 20px radius; do not add borders or outlines to them.
- The only motion is the marquee loop, the opacity reveals and the color / arrow hovers listed above; no scale, tilt or parallax.
- Do not add icons, badges, eyebrows or copy that are not listed above.
