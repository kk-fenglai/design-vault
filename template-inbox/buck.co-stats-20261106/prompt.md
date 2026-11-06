Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build an ochre office-clocks section with five live city times, addresses and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet (only the 400 and 700 faces; the body is declared `font-weight: 100` and must render with the 400 face):
`https://fonts.googleapis.com/css2?family=Albert+Sans:wght@400;700&family=Noto+Sans+SC:wght@400;700&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Albert Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-ochre: #fbb017;
  --color-ink: #000000;
}
html {
  min-height: 100%;
  background-color: #fbb017;
  color: #000000;
  -webkit-font-smoothing: antialiased;
}
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .clock-head { line-height: 1.3; }
```
The `html` background is the page around the section; it is the same ochre, so the block reads as one full-bleed colour field.

2. Custom CSS Effects:
None. No gradients, shadows, borders, radii, blur or textures anywhere.

3. Main App Structure (`App.tsx`):
- Wrap everything in `<main className="flex min-h-screen flex-col justify-center py-[10vh] font-sans text-ink">`. The 10vh above and below only frames the block; it holds exactly one child, the Offices section.
- Provide `LangContext` (see section 6) around `<main>`.
- No images, videos or icons.

4. The Offices (`<section>`):
- Container: `<section aria-label="Studios" className="relative grid grid-cols-8 gap-x-[20px] gap-y-[50px] bg-ochre p-[20px] pt-[72px] text-[20px] font-thin leading-[1.4] min-[640px]:p-[25px] min-[640px]:pt-[80px] min-[832px]:p-[30px] min-[832px]:pt-[86px] min-[1088px]:gap-x-[1.4889vw] min-[1088px]:gap-y-[3.7222vw] min-[1088px]:p-[2.9778vw] min-[1088px]:text-[1.4889vw]">`. From 1088px every size is in vw, so the block scales with the window (21.44px body at 1440px wide).
- Five city cells, each `<div className="col-span-8 flex gap-[10px] min-[640px]:col-span-4 min-[640px]:flex-col min-[640px]:gap-[0.5em] min-[1088px]:col-span-2">`; the third cell uses `min-[1088px]:col-span-3` instead of `min-[1088px]:col-span-2`. On desktop this gives two rows: 2 + 2 + 3 columns, then 2 + 2 columns with the right side left empty.
- Each cell contains:
  - Clock heading: `<h3 className="clock-head flex-1 min-[640px]:flex-none text-[20px] font-bold leading-none min-[640px]:text-[25px] min-[640px]:font-normal min-[832px]:text-[39px] min-[1088px]:text-[3.6344vw]">` with two lines: `<span className="block"><span>{code}</span>→</span>` and `<time className="block" dateTime={iso}>{time}</time>`. The time is the live local time of the city (rules below).
  - Details: `<div className="flex-1 overflow-hidden min-[640px]:flex-none">` holding `<p>` with three address lines separated by `<br />`; the third line is `<span>{country}</span> (<a href="#" aria-label="Open map" className="transition-opacity duration-200 ease-in-out hover:opacity-50">↗</a>)`. Then `<p className="mt-[1em]">` with the email link `<a href="mailto:…">`, `<br />`, and the phone link `<a href="tel:…">`, both with the same link classes. The fifth city has only the email.
- City content, in order (code, IANA time zone, three address lines, email, phone):
  1. "LIS", `Europe/Lisbon`: "Rua do Vento 27, 2nd Floor" / "1200-417 Lisbon" / "Portugal"; lis@kitewell.co; +351 21 000 4127
  2. "TOR", `America/Toronto`: "418 Wellbrook Ave, Unit 5" / "Toronto, ON M5V 0K2" / "Canada"; tor@kitewell.co; +1 416 555 0148
  3. "SEL", `Asia/Seoul`: "7F, 22 Haneul-ro, Mapo-gu" / "Seoul 04012" / "South Korea"; sel@kitewell.co; +82 2 555 0193
  4. "MEX", `America/Mexico_City`: "Calle Nube 61, Roma Norte" / "06700 Mexico City" / "Mexico"; mex@kitewell.co; +52 55 5550 0172
  5. "BER", `Europe/Berlin`: "Lindenhof 9, 3rd Floor" / "10997 Berlin" / "Germany"; ber@kitewell.co; no phone
- Live clock: one shared `now` state. On mount, wait until the next whole minute (`60000 - Date.now() % 60000` ms), then tick every 60000 ms. Format each time with `new Intl.DateTimeFormat(lang === "zh" ? "zh-CN" : "en-US", { timeZone, hour: "numeric", minute: "2-digit" })` (English shows "9:41 PM"; Chinese uses the 24-hour "21:41" that `zh-CN` returns). The `dateTime` attribute is the ISO string of `now`. The time re-formats immediately when the language changes.
- Language switch: last child of the section, `absolute right-[20px] top-[20px] min-[640px]:right-[25px] min-[640px]:top-[25px] min-[832px]:right-[30px] min-[832px]:top-[30px] min-[1088px]:right-[2.9778vw] min-[1088px]:top-[2.9778vw]` (see section 6).
- Animation: no entrance animation, no scroll reveal, no pointer effects. Hover: links only, opacity 1 → 0.5 in 0.2s ease-in-out. The only motion is the minute ticking over.

5. Responsive Notes:
- 1088px and up: 8-column grid as above; clock 3.6344vw (52.34px at 1440px), body 1.4889vw, padding 2.9778vw, row gap 3.7222vw, column gap 1.4889vw.
- 640px–1088px: two cities per row (`col-span-4`), clock above details; clock 25px (39px from 832px), body 20px, padding 25px (30px from 832px).
- Below 640px: one city per row; each city is a two-column row — clock on the left (20px bold, line-height 1), details on the right, 10px gap; address lines wrap inside the right column. The extra top padding (72 / 80 / 86px) keeps the switch clear of the first city below 1088px.

6. Language (EN / 中文):
- Switch: `<div role="group" aria-label="Language" className="flex items-center text-[16px] font-normal leading-none min-[1088px]:text-[1.1111vw]">` with `<button data-lang="en">EN</button>`, `<span aria-hidden="true" className="px-[0.35em]">/</span>` and `<button data-lang="zh">中文</button>`; each button `px-[0.5em] py-[0.35em] transition-colors duration-200 ease-in-out`; active `bg-ink text-ochre`, inactive `hover:opacity-50`; the active one has `aria-pressed="true"`. Square corners, visible at every width.
- Default `en`; store the choice in `localStorage.lang` (wrap reads and writes in try/catch); set `<html lang>` to `en` / `zh-CN` on change.
- `LangContext` holds `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string and aria-label goes through `t()` except emails and phone numbers; the city data is a constant array whose strings are passed through `t()` when rendered.
- The Chinese dictionary must be exactly this:
```json
{
  "LIS": "里斯本",
  "TOR": "多伦多",
  "SEL": "首尔",
  "MEX": "墨西哥城",
  "BER": "柏林",
  "Rua do Vento 27, 2nd Floor": "风巷 27\u00a0号 2\u00a0层",
  "1200-417 Lisbon": "1200-417 里斯本",
  "Portugal": "葡萄牙",
  "418 Wellbrook Ave, Unit 5": "韦尔布鲁克大道 418\u00a0号 5\u00a0单元",
  "Toronto, ON M5V 0K2": "多伦多，安大略省 M5V 0K2",
  "Canada": "加拿大",
  "7F, 22 Haneul-ro, Mapo-gu": "麻浦区天空路 22\u00a0号 7\u00a0层",
  "Seoul 04012": "首尔 04012",
  "South Korea": "韩国",
  "Calle Nube 61, Roma Norte": "罗马北区云朵街 61\u00a0号",
  "06700 Mexico City": "06700 墨西哥城",
  "Mexico": "墨西哥",
  "Lindenhof 9, 3rd Floor": "椴树庭院 9\u00a0号 3\u00a0层",
  "10997 Berlin": "10997 柏林",
  "Germany": "德国",
  "Open map": "打开地图",
  "Studios": "工作室",
  "Language": "语言",
  "Kitewell · Live Office Clocks": "Kitewell · 实时办公室时钟"
}
```

7. Design Constraints (do not deviate):
- Use exactly two colors: #fbb017 for the section, the page and the active switch text, and #000000 for all text and the active switch background. Do not add greys, tints or a second accent.
- Do not add borders, dividers, cards, shadows, gradients, rounded corners, icons, flags, maps or photos; the block is one flat colour field with text.
- One typeface (Albert Sans, Noto Sans SC for Chinese). The clock differs from the address only by size (bold only below 640px); do not add seconds, a blinking colon, AM/PM in a different size or any analogue dial.
- Keep the uneven 2 / 2 / 3 + 2 / 2 desktop grid with the empty space at the bottom right; do not centre the second row or make five equal columns.
- Links look exactly like body text (no underline, no colour); their only feedback is the 50% opacity hover.
