Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a photo-backed contact banner: a square blush card floating on a full-bleed interior photo, with a serif invitation, a ruled "Say Hello" link and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Inter:wght@400&family=Newsreader:opsz,wght@6..72,400&family=Noto+Serif+SC:wght@400&family=Noto+Sans+SC:wght@400&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Newsreader", "Noto Serif SC", Georgia, serif;
  --color-cocoa: #331917;
  --color-blush: #edccbe;
  --color-linen: #f3ebe6;
}
html { background: #f3ebe6; color: #331917; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .invite { line-height: 1.3; }
```
The `#f3ebe6` page background is only the area above and below the banner (the preview pads it by `10vh` top and bottom).

2. Custom CSS Effects: none (the link fill is built with Tailwind classes in section 7).

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `bg-linen py-[10vh] font-sans text-cocoa`.
- Render one `<section>` with exactly these classes: `relative isolate overflow-hidden text-cocoa`.

4. The Background Photo:
- A layer `absolute inset-0 -z-10 overflow-hidden` holding `<img className="absolute inset-x-0 -top-20 h-[calc(100%+160px)] w-full object-cover">` with this exact URL: `https://picsum.photos/id/954/1920/990` (alt "Pale gallery wall with a framed staircase photograph"). No overlay, no tint.
- Animation: scroll parallax. With `useScroll({ target: sectionRef, offset: ["start end", "end start"] })`, map `scrollYProgress` 0 → 1 to the image `y` 80px → −80px with `useTransform`. No hover.

5. The Language Switch (EN / 中文):
- Container: `<div role="group" aria-label="Language">` with `absolute right-4 top-4 z-20 flex gap-1 lg:right-6 lg:top-6`.
- Two square buttons `<button data-lang="en">EN</button>` and `<button data-lang="zh">中文</button>`, each `h-7 w-11 border border-cocoa text-[13px] leading-none transition-colors duration-300`. Active: `bg-cocoa text-blush`; inactive: `bg-blush text-cocoa hover:bg-cocoa/20`. Set `aria-pressed` on both.

6. Layout Grid:
- Container: `grid grid-cols-1 px-2 py-24 lg:grid-cols-12 lg:gap-4 lg:py-[102px]`.
- The card sits in it with `bg-blush p-4 text-cocoa lg:col-span-10 lg:col-start-2` (at 1440px it is 1184px wide with about 128px of photo on each side and 102px above and below).

7. The Card:
- Top row: `<div className="flex justify-end">` with a thumbnail `<img className="h-[140px] w-[112px] object-cover">`, URL exactly `https://picsum.photos/id/1081/224/280`, alt "White stepped facade against a pale sky".
- Bottom group: `<div className="mt-[50px] flex flex-col gap-6">` containing:
  - Invitation `<h2 className="invite font-serif text-[24.3px] uppercase leading-none tracking-[-0.01em] lg:text-[44.87px]">` with two `<span className="block">` lines: "Tell us about the room" and "you keep picturing".
  - Link `<a href="#" className="group relative flex items-center justify-between gap-[42px] overflow-hidden border-t border-cocoa py-2 text-[18px] leading-[1.3] text-cocoa transition-colors duration-[400ms] ease-[cubic-bezier(0.65,0.05,0.36,1)] hover:text-blush lg:text-[19.75px]">` with, in order:
    - Fill `<span aria-hidden="true" className="absolute inset-0 z-0 hidden translate-y-full bg-cocoa transition-transform duration-[400ms] ease-[cubic-bezier(0.65,0.05,0.36,1)] group-hover:translate-y-0 lg:block">`
    - Label `<span className="relative z-10">Say Hello</span>`
    - Arrow box `<span className="relative z-10 flex size-6 items-center justify-center bg-cocoa/20 transition-colors duration-[400ms] group-hover:bg-blush/20">` with lucide `ArrowRight size={16}`.
- Animation: scroll reveal on the two invitation lines only: `initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8, ease: [0.65, 0.05, 0.36, 1], delay: i * 0.1 }}`. Hover: the link fill slides up from below in 0.4s and the label and arrow turn #edccbe (desktop); below `lg` the fill is hidden and only the text color changes. No entrance animation on the card itself.

8. Language (EN / 中文):
- Default language `en`; read and write the choice in `localStorage.lang` (wrap both in try/catch); on change set `<html lang>` to `en` or `zh-CN`.
- Store `{ lang, setLang }` in a `LangContext`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string, `alt` and `aria-label` goes through `t()`.
- The Chinese dictionary must be exactly this:
```json
{
  "Tell us about the room": "跟我们聊聊",
  "you keep picturing": "你一直在想象的那个房间",
  "Say Hello": "打个招呼",
  "White stepped facade against a pale sky": "淡色天空下层层退台的白色立面",
  "Pale gallery wall with a framed staircase photograph": "挂着楼梯照片的浅色墙面",
  "Language": "语言"
}
```

9. Responsive Notes:
- Below `lg` (1024px): the grid is one column with `px-2 py-24`, so the card is full width minus 8px per side; invitation 24.3px; link 18px; the thumbnail stays 112×140 at the top right.
- At `lg` and up: 12 columns with 16px gaps, the card spans columns 2–11; invitation 44.87px; link 19.75px.
- Respect `prefers-reduced-motion`: no parallax, invitation lines start visible.

10. Design Constraints (do not deviate):
- Use exactly these colors and no others: #edccbe (card, link hover text), #331917 (text, rule, link fill; the arrow box is #331917 at 20%), #f3ebe6 (page around the banner).
- Do not add box-shadows, gradients, blurs, borders around the card or rounded corners anywhere; the card is a flat square-cornered panel.
- Use only font weight 400; the invitation is the only serif and the only uppercase text.
- Do not darken or tint the background photo, and do not add buttons, icons, inputs or copy that are not listed above.
