Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a full-width newsletter strip on bold red-and-white diagonal stripes, with an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Manrope:wght@400&family=Noto+Sans+SC:wght@400&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Manrope", "Noto Sans SC", "Helvetica Neue", Helvetica, Arial, sans-serif;
  --color-signal: #e32118;
  --color-ink: #000000;
  --color-paper: #ffffff;
  --color-mist: #ececec;
}
html { background: #ffffff; color: #000000; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
```

2. The "stripe-field" CSS:
Add this exact custom CSS. The stripes are drawn on a `::before` layer behind the content (45° bands running bottom-left to top-right, red band 100px wide, white gap 75px, so one repeat is 175px measured across the bands):
```css
.stripe-field { position: relative; isolation: isolate; overflow: hidden; }
.stripe-field::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: repeating-linear-gradient(135deg, #e32118 0 100px, #ffffff 100px 175px);
}
.field-input { box-shadow: inset 1px 2px 30px rgba(0, 0, 0, 0.13); }
.field-input::placeholder { color: #767676; opacity: 1; }
.pill-shadow { box-shadow: 8px 10px 37px rgba(0, 0, 0, 0.2); }
.pill-shadow:not(:disabled):hover { box-shadow: 8px 10px 37px rgba(227, 33, 24, 0.43); }
```

3. Main App Structure (`App.tsx`):
- Wrap the page in `<main className="flex min-h-screen flex-col justify-center bg-paper py-[10vh] font-sans text-ink">` (the strip is centered vertically on a white page, with at least 10vh of white above and below).
- No images or videos anywhere; the stripes are pure CSS.

4. The Newsletter Strip (`<aside>`):
- Container: `<aside aria-labelledby="letter-title" className="stripe-field w-full py-[100px] md:py-[175px]">`. It spans the full viewport width (no max-width, no rounding).
- Animation: enter none; scroll reveal none; hover only on the submit button (shadow turns red, 0.2s ease-out) and the language buttons (opacity).
- First child: `<h2 id="letter-title" className="sr-only text-[34.5px] font-normal md:text-[37.5px]">The Hemline Hall letter</h2>` (screen-reader heading only).
- Second child: inner wrapper `<div className="px-[15px] md:px-[55px]">` holding the form.
- Form: `<form noValidate className="mx-auto w-full max-w-[660px]">`:
  - Message line `<p className="text-center text-[23px] font-normal leading-[32px] text-ink md:text-left md:text-[25px] md:leading-[33px]" aria-live="polite">`. Idle text: "Get new exhibitions first: join the Hemline Hall letter." Error text (replaces it): "Please enter a valid email address." Success text (replaces it): "Thanks, you're on the list. See you at the next opening."
  - Fields row `<div className="mt-[25px] flex flex-col md:flex-row">`:
    - `<input type="email" name="email" placeholder="Add your email here" aria-label="Email address">` with classes `field-input block h-[60px] w-full rounded-none border-2 border-mist bg-paper p-[15px] text-[23px] leading-[1.15] text-ink focus:outline-none md:h-[63px] md:flex-1 md:text-[25px]`. When invalid replace `border-mist` with `border-ink` and set `aria-invalid="true"`. When subscribed it is `readOnly`.
    - `<button type="submit">` with classes `pill-shadow mt-[15px] h-[62px] w-full flex-shrink-0 rounded-[100px] bg-paper px-[15px] pb-[7px] pt-[5px] text-[23px] font-normal text-ink transition-all duration-200 ease-out md:ml-[20px] md:mt-0 md:h-[63px] md:w-auto md:text-[25px]`. Label "Sign up". Subscribed state: `disabled`, label becomes a lucide `Check` icon (`size={22}`, `className="-mt-1 mr-2 inline-block"`, `strokeWidth={1.75}`) followed by "Subscribed"; keep the white pill and the black shadow.
  - Behaviour: on submit trim the value and test `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`. Invalid → error text in the message line, black input border, focus stays in the input. Valid → success text, subscribed button, read-only input. No network request. Typing after an error returns to the idle text and the mist border.
- Last child: the language switch (see 5).

5. Language switch (EN / 中文):
- `<div role="group" aria-label="Language" className="pill-shadow absolute right-[15px] top-[15px] z-10 flex rounded-[100px] bg-paper px-[6px] md:right-[55px] md:top-[40px]">` with `<button type="button" data-lang="en">EN</button>` and `<button type="button" data-lang="zh">中文</button>`, each `h-[40px] px-[12px] text-[18px] font-normal text-ink transition-opacity duration-200`; the active one adds `underline underline-offset-4` and `aria-pressed="true"`, the inactive one adds `opacity-40 hover:opacity-100`. Visible at every width, including 390px mobile, in the strip's top-right corner.
- Default `en`. Store the choice in `localStorage.lang` (wrap get/set in try/catch). On change set `<html lang>` to `en` or `zh-CN`.
- Keep a `LangContext` with `{ lang, setLang }` and a `useT()` hook returning `t(s) => lang === "zh" ? ZH[s] ?? s : s`; pass every visible string, placeholder and aria-label through `t()`. The brand "Hemline Hall" stays in English.
- The dictionary must be exactly this:
```json
{
  "The Hemline Hall letter": "Hemline Hall 通讯",
  "Get new exhibitions first: join the Hemline Hall letter.": "新展开幕抢先知道：订阅 Hemline\u00a0Hall 通讯。",
  "Please enter a valid email address.": "请输入有效的邮箱地址。",
  "Thanks, you're on the list. See you at the next opening.": "订阅成功，下次开幕见。",
  "Add your email here": "在这里填写邮箱",
  "Email address": "邮箱地址",
  "Sign up": "订阅",
  "Subscribed": "已订阅",
  "Language": "语言",
  "Hemline Hall · Striped Newsletter Strip": "Hemline Hall · 红白斜纹订阅条"
}
```

6. Responsive Notes:
- Below `md` (768px): message line centered at 23px / 32px; input (60px) and button (62px, full width, 15px gap) stack; strip padding 100px top and bottom; side padding 15px.
- From `md` up: message line left-aligned at 25px / 33px; input fills the row and the 63px pill button sits 20px to its right; the form is 660px wide and centered; strip padding 175px top and bottom.
- Respect `prefers-reduced-motion`: there are no motion animations; keep the 0.2s shadow and opacity transitions.

7. Design Constraints (do not deviate):
- Use exactly these colors and no others: #e32118, #ffffff, #000000, #ececec, #767676 (placeholder only), plus the two shadow tints above.
- The stripes stay a `::before` layer with `repeating-linear-gradient`; do not add other gradients, overlays or tinted panels behind the text.
- The input is square (`rounded-none`) with the 2px #ececec border and the inset shadow; only the button and the language switch are pills.
- Use only font weight 400; no bold, no uppercase, no letter-spacing.
- Do not add enter, scroll or looping animations.
- Do not add images, logos, extra icons (other than `Check` in the subscribed state), checkboxes, fine print or copy that is not listed above.
