Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a two-panel newsletter sign-up block: blush form panel, lilac square with a giant condensed "Sign Up", and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wdth,wght@112,400&family=Fraunces:opsz,wght@9..144,400&family=Noto+Sans+SC:wght@400;900&family=Noto+Serif+SC:wght@400&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Archivo", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Fraunces", "Noto Serif SC", Georgia, serif;
  --font-display: "Anton", "Noto Sans SC", Impact, sans-serif;
  --color-page: #efeee8;
  --color-blush: #fde7fe;
  --color-lilac: #d2c9f7;
  --color-cream: #fffaf0;
  --color-plum: #4f384f;
  --color-ink: #281926;
  --color-rose: #fd665c;
}
html { background: #efeee8; color: #4f384f; -webkit-font-smoothing: antialiased; font-stretch: 112%; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .headline-serif { line-height: 1.3; }
.fine-gap { margin-left: 0.25em; }
html[lang="zh-CN"] .fine-gap { margin-left: 0; }
```

2. The "giant-word" CSS:
Add this exact custom CSS for the oversized two-word display in the lilac panel. It is one line of Anton, sized from the viewport width and stretched vertically so it nearly fills the panel (on mobile it is stretched a little less and nudged down so it clears the language switch):
```css
.giant-word {
  font-family: var(--font-display);
  font-weight: 400;
  font-size: calc((100vw - 32px) * 0.30);
  line-height: 1;
  white-space: nowrap;
  color: #4f384f;
  transform: translateY(calc((100vw - 32px) * 0.03)) scaleY(1.85);
  transform-origin: center;
  user-select: none;
}
@media (min-width: 640px) {
  .giant-word { font-size: min(157px, calc((100vw - 32px) * 0.15)); transform: scaleY(2.1); }
}
html[lang="zh-CN"] .giant-word { font-weight: 900; font-size: calc((100vw - 32px) * 0.34); transform: translateY(calc((100vw - 32px) * 0.03)) scaleY(1.6); }
@media (min-width: 640px) {
  html[lang="zh-CN"] .giant-word { font-size: min(190px, calc((100vw - 32px) * 0.181)); transform: scaleY(1.7); }
}
```

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `flex min-h-screen flex-col justify-center bg-page py-[10vh] font-sans text-plum` (the block is centered vertically, with at least 10vh above and below).
- Background layer: flat `#efeee8` only. No external images or videos anywhere; the giant word is live text, not an image.

4. Content Wrapper:
Inside `<main>`, render exactly one frame `<div className="relative mx-auto overflow-hidden rounded-[3px]">` with the inline style `width: min(1050px, calc(100% - 32px))`; do not use a `max-w-*` class. The frame holds the sign-up `<section>` and then the language switch.

5. The Sign-up Block (`<section>`):
- Container: `<section aria-labelledby="signup-title" className="flex flex-row-reverse flex-wrap">`, the first child of the frame; the frame's `rounded-[3px] overflow-hidden` clips both panels.
- Animation: enter none; scroll reveal none; hover only on the submit button and the privacy link (below).
- Layout: the section holds two children in this DOM order — the lilac panel first, then the blush panel. Because of `flex-row-reverse`, lilac sits on the right from `sm` up and on top when stacked below `sm`. Both children are `w-full sm:w-1/2`.
- Lilac panel: `w-full sm:w-1/2 bg-lilac` containing a `relative aspect-[4/3] sm:aspect-square` box, inside it `absolute inset-0 flex items-center justify-center overflow-hidden p-6` with `<span className="giant-word" aria-hidden="true">Sign Up</span>`.
- Blush panel: `flex w-full flex-col bg-blush p-4 sm:w-1/2 sm:p-6 md:p-10`.
  - Top group `flex-grow`:
    - `<h2 id="signup-title" className="text-[24px] font-normal leading-[1.3] tracking-[-0.03em] text-plum md:text-[40px]">` with text "The Mapleyard Post" followed by `<span className="headline-serif block font-serif text-[26px] leading-[1.1] tracking-normal md:text-[43px]">Fresh classroom news, monthly.</span>`
  - Bottom group `mt-12 flex-shrink-0 md:mt-6`:
    - `<form noValidate>` with classes `overflow-hidden rounded-[3px] md:flex md:flex-row`:
      - `<input type="email" name="email" placeholder="Your email address" aria-label="Email address">` with classes `block h-[57px] w-full flex-1 border-0 bg-cream p-4 text-center text-[16px] text-ink placeholder:text-ink/60 focus:outline-none md:h-[78px] md:p-5 md:text-left md:text-[19.5px]`. When invalid add `outline outline-2 -outline-offset-2 outline-plum`. When subscribed it is `readOnly`.
      - `<button type="submit">` with classes `block h-[57px] w-full flex-shrink-0 bg-lilac px-4 text-[16px] font-normal text-ink transition-colors duration-300 hover:bg-plum hover:text-lilac md:h-[78px] md:w-auto md:px-5 md:text-[19.5px]`. Label "Count me in". Subscribed state: classes switch to `bg-plum text-lilac`, it becomes `disabled`, and the label becomes a lucide `Check` icon (`size={18}`, `inline-block -mt-1 mr-2`) followed by "Subscribed".
    - Fine print `<p className="my-1 text-[9.75px] leading-[1.3] tracking-[-0.02em] text-plum md:text-[11.7px]">`: "We never send junk mail. See our" + `<a href="#privacy" className="fine-gap text-ink transition-colors duration-300 hover:text-rose">Privacy Policy</a>` + `<span className="fine-gap">for details.</span>` (no literal spaces between the three parts; the `.fine-gap` margin makes the English word gap and is removed in Chinese)
    - Error line (only when the email is invalid) `<p role="alert" className="my-1 text-[9.75px] leading-[1.3] text-ink md:text-[11.7px]">`: "Please enter a valid email address."
    - Success line (replaces the fine print after submit) `<p role="status" className="my-1 text-[9.75px] leading-[1.3] text-plum md:text-[11.7px]">`: "You're on the list. Look out for our next letter."
  - Form behaviour: on submit, trim the value and test it with `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`. Invalid → show the error line, outline the input, keep focus in the input. Valid → subscribed state described above (no network request). Typing after an error clears the error.
- Language switch: the second child of the frame, after the `<section>`: `<div role="group" aria-label="Language" className="absolute right-3 top-3 z-10 flex overflow-hidden rounded-full bg-blush">` with two buttons `<button type="button" data-lang="en">EN</button>` and `<button type="button" data-lang="zh">中文</button>`, each `h-8 px-3 text-[13px] transition-colors duration-300`; the active one adds `bg-plum text-blush`, the inactive one adds `text-ink hover:text-plum` (no hover colour on the active button). It sits over the top-right corner of the lilac panel at every width.

6. Language (EN / 中文):
- Default `en`. Store the choice in `localStorage.lang` (wrap get/set in try/catch). On change set `<html lang>` to `en` or `zh-CN`. The active button has `aria-pressed="true"`.
- Keep a `LangContext` with `{ lang, setLang }` and a `useT()` hook returning `t(s) => lang === "zh" ? ZH[s] ?? s : s`; pass every visible string, placeholder and aria-label through `t()`. The brand "Mapleyard" stays in English.
- The dictionary must be exactly this:
```json
{
  "The Mapleyard Post": "Mapleyard 校园通讯",
  "Fresh classroom news, monthly.": "每月一封校园新鲜事。",
  "Your email address": "你的邮箱地址",
  "Email address": "邮箱地址",
  "Count me in": "算我一个",
  "Subscribed": "已订阅",
  "We never send junk mail. See our": "我们从不发垃圾邮件，详见",
  "Privacy Policy": "隐私政策",
  "for details.": "。",
  "Please enter a valid email address.": "请输入有效的邮箱地址。",
  "You're on the list. Look out for our next letter.": "订阅成功，下一期通讯会准时送到。",
  "Sign Up": "订阅",
  "Language": "语言",
  "Mapleyard · Giant Sign Up Newsletter Block": "Mapleyard · 巨型字订阅表单"
}
```

7. Responsive Notes:
- Below `sm` (640px): panels stack, lilac first at `aspect-[4/3]`, giant word stays on one line (sized by `100vw`), block width is the viewport minus 32px.
- Below `md` (768px): input and button stack full width at 57px tall; the input text is centered; heading drops to 24px / 26px; fine print 9.75px.
- Respect `prefers-reduced-motion`: there are no motion animations; keep the 0.3s colour transitions.

8. Design Constraints (do not deviate):
- Use exactly these colors and no others: #efeee8, #fde7fe, #d2c9f7, #fffaf0, #4f384f, #281926, #fd665c (privacy-link hover only).
- Do not add box-shadows, borders or dividers anywhere; the two panels are separated only by their fill colours.
- The only rounding is `rounded-[3px]` on the block and on the form, plus `rounded-full` on the language switch; the input and button themselves have no radius.
- Use only font weight 400 for Latin text (900 is allowed only for the Chinese giant word).
- Do not add enter, scroll or looping animations; the only motion is the 0.3s colour hover on the button, the privacy link and the language buttons.
- Do not add images, icons (other than the `Check` in the subscribed state), badges, gradients or copy that are not listed above.
