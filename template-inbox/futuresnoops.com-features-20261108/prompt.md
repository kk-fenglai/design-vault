Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a full-bleed photo section with a centered two-line white headline, five orange-red principle cards and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet and set it as the root Tailwind `--font-sans`:
`https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500&family=Noto+Sans+SC:wght@400;500&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Be Vietnam Pro", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-paper: #ffffff;
  --color-flare: #ff4e00;
}
html { background: #ffffff; color: #000000; -webkit-font-smoothing: antialiased; }
body { font-family: var(--font-sans); }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .t-title { line-height: 1.3; }
.no-scrollbar { scrollbar-width: none; }
.no-scrollbar::-webkit-scrollbar { display: none; }
```
The page around the section is plain #ffffff.

2. Custom CSS Effects:
2a. The "lang-switch" CSS (a frosted glass pill in the section's top-right corner, same treatment as a glass menu button: 10% grey fill, 8px blur, hairline inset highlights; the active language is solid #ff4e00):
```css
.lang-switch { position: absolute; top: 8px; right: 12px; z-index: 20; display: flex; gap: 2px; padding: 3px; border-radius: 8px; background: rgba(128, 128, 128, 0.1); -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px); box-shadow: 1px 1px 2px 0 rgba(0, 0, 0, 0.15), inset 0 0 4px 0 rgba(0, 0, 0, 0.05), inset 1px 1px 4px 0 rgba(255, 255, 255, 0.25); }
.lang-switch button { height: 28px; padding: 0 10px; border: 0; border-radius: 5px; background: transparent; color: rgba(255, 255, 255, 0.7); font: 400 14px/1 "Be Vietnam Pro", "Noto Sans SC", sans-serif; cursor: pointer; transition: background-color 0.15s ease, color 0.2s ease; }
.lang-switch button:hover { color: #ffffff; }
.lang-switch button[aria-pressed="true"] { background: #ff4e00; color: #ffffff; }
@media (min-width: 1024px) { .lang-switch { top: 24px; right: 24px; } .lang-switch button { height: 30px; padding: 0 12px; font-size: 16px; } }
```
No other custom effects: the only gradient is the photo scrim in section 5, the only shadow is the card shadow in section 5, the only blur is the switch above.

3. Main App Structure (`App.tsx`):
- Wrap everything in a `<main>` with exactly these classes: `min-h-screen bg-white py-[10vh] font-sans`. The section is full width (no side padding on `<main>`).
- Background photo (inside the section, not on `<main>`): `<img>` with this exact URL (must be exactly this URL): `https://picsum.photos/id/1011/1600/900`, alt "A paddler in a red vest on a turquoise lake", classes `absolute inset-0 h-full w-full object-cover`. Photo by Roberto Nickson on Unsplash, served by Lorem Picsum.

4. Content Wrapper:
Inside `<main>`, a single `<section>` with `relative overflow-hidden pt-[44px] pb-[48px] lg:pt-[82px] lg:pb-[95px]` holds, in this exact order: the photo, the scrim, the language switch, the inner container (headline, label, card list).

5. The Principles Section (the only section):
- Scrim: a `div` with `aria-hidden` and `absolute inset-0 bg-gradient-to-b from-black/35 via-black/10 to-black/25`.
- Language switch: a `div` with `className="lang-switch"`, `role="group"` and `aria-label="Language"`, holding two `<button type="button">`: `EN` (`data-lang="en"`) and `中文` (`data-lang="zh"`), each with `aria-pressed` set to whether it is the current language.
- Inner container: `relative mx-auto max-w-[1380px] px-4 lg:px-[46px]`.
- Headline `<h2>` (`t-title text-center text-balance text-[20px] font-medium leading-[1.2] tracking-[-0.4px] text-white lg:text-[32.8px] lg:tracking-[-0.46px]`), two lines split by a `<br />` (`text-balance` keeps the wrapped lines even on phones): "As we build what comes next at Tidewise," / "five beliefs keep us on course."
- Label `<p>` (`mt-6 text-center text-[18px] font-medium leading-[20px] tracking-[-0.38px] text-white lg:mt-[67px] lg:text-[25.8px] lg:tracking-[-0.54px]`): "The Beliefs We Work By".
- Card list `<ul>`: `no-scrollbar -mx-4 mt-8 flex scroll-px-4 snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 lg:mx-0 lg:mt-[59px] lg:grid lg:grid-cols-5 lg:gap-[27.4px] lg:overflow-visible lg:scroll-px-0 lg:px-0 lg:pb-0`.
- Each card `<li>`: `flex min-h-[240px] w-[78%] shrink-0 snap-start flex-col justify-between rounded-[19.3px] bg-[#ff4e00] p-[14px] text-white shadow-[0_4px_4px_rgba(0,0,0,0.25)] lg:min-h-[310px] lg:w-auto lg:p-[18px]`, containing:
  - Title `<h3>` (`text-[16px] font-medium leading-[1.15] tracking-[-0.24px] lg:text-[18.4px] lg:tracking-[-0.28px]`)
  - Body `<p>` (`pt-[28.8px] text-[14px] leading-[1.15] tracking-[-0.29px]`), pushed to the card bottom by `justify-between`.
- The five cards, in this order (title — body):
  1. "Original ideas pay back the most" — "When every feed starts to look the same, the work that stands apart is the work people remember. We hand your team the research and nerve to test unfamiliar routes, back braver calls and ship what no rival can copy."
  2. "People are the point of all this" — "No model can stand in for the judgement our researchers have built over years in the field. Software simply carries their thinking further, so it reaches more briefs, more meetings and more of the moments where choices get made."
  3. "Insight belongs in the open" — "A good finding should never sit unread at the back of a slide deck. It should be easy to search, challenge, share and build on, whether you are chasing a sudden spark or need hard proof to push a plan forward."
  4. "Making things should feel good again" — "Tighter deadlines and bigger targets have squeezed the fun out of the craft. We want to give teams room to try things, wander off course, stumble on odd connections and enjoy the act of making once more."
  5. "Tomorrow is still ours to shape" — "Nobody can say for certain where new tools will take creative work. What we can do is steer together, using these beliefs to build a future where technology widens what people can do and ideas run free."
- Animation: enter none, scroll reveal none, card hover none. The block is static; only the language buttons have a 0.15s background / 0.2s color transition.

6. Language (EN / 中文):
- Default language is `en`. On mount read `localStorage.lang` (wrap reads and writes in try/catch); `zh` switches to Chinese. Clicking a button stores the choice in `localStorage.lang` and sets `<html lang>` to `en` or `zh-CN`.
- Keep the language in a `LangContext` (`{ lang, setLang }`); `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string, the photo `alt` and the switch `aria-label` go through `t()`. The brand name Tidewise stays in English.
- Chinese font: Noto Sans SC (400 / 500), appended after Be Vietnam Pro in the font stack. Under `html[lang="zh-CN"]` all `tracking-*` letter-spacing is 0 and the headline line-height is 1.3.
- The Chinese dictionary (`const ZH: Record<string, string>`) must be exactly this:
```json
{
  "Tidewise · Guiding Beliefs": "Tidewise · 五条信念",
  "Language": "语言",
  "A paddler in a red vest on a turquoise lake": "碧绿湖面上穿红色救生衣划船的人",
  "As we build what comes next at Tidewise,": "在 Tidewise 搭建下一步的路上，",
  "five beliefs keep us on course.": "这五条信念始终为我们指明方向。",
  "The Beliefs We Work By": "我们做事的信念",
  "Original ideas pay back the most": "原创的想法，回报最高",
  "When every feed starts to look the same, the work that stands apart is the work people remember. We hand your team the research and nerve to test unfamiliar routes, back braver calls and ship what no rival can copy.": "当每条信息流都越来越像，真正被人记住的，是与众不同的作品。我们给你的团队带去扎实的研究和底气，去试没走过的路，做更大胆的决定，交出别人抄不走的东西。",
  "People are the point of all this": "一切的核心，始终是人",
  "No model can stand in for the judgement our researchers have built over years in the field. Software simply carries their thinking further, so it reaches more briefs, more meetings and more of the moments where choices get made.": "我们的研究员在一线积累多年的判断力，任何模型都替代不了。软件只是把他们的思考带得更远，让它走进更多需求、更多会议，和更多做决定的时刻。",
  "Insight belongs in the open": "洞察应该摆在明处",
  "A good finding should never sit unread at the back of a slide deck. It should be easy to search, challenge, share and build on, whether you are chasing a sudden spark or need hard proof to push a plan forward.": "好的发现不该躺在幻灯片最后一页无人问津。它应该能被随时检索、质疑、分享和延展；无论你是刚冒出一个灵感，还是需要硬证据把方案推下去。",
  "Making things should feel good again": "创作应当重拾快乐",
  "Tighter deadlines and bigger targets have squeezed the fun out of the craft. We want to give teams room to try things, wander off course, stumble on odd connections and enjoy the act of making once more.": "越来越紧的工期和越来越高的指标，把手艺里的乐趣挤没了。我们想给团队留出空间：多试一试，偶尔跑跑题，撞见意想不到的关联，重新享受动手做的过程。",
  "Tomorrow is still ours to shape": "明天，仍由我们来塑造",
  "Nobody can say for certain where new tools will take creative work. What we can do is steer together, using these beliefs to build a future where technology widens what people can do and ideas run free.": "新工具会把创意行业带向哪里，没人能说得准。我们能做的，是一起掌舵，按这些信念去搭建一个未来：技术拓宽人的能力，想法得以自由生长。"
}
```

7. Responsive Notes:
- Below `lg` (1024px): the five cards become one horizontal swipe row (`flex overflow-x-auto snap-x snap-mandatory`, each card 78% wide so the next card peeks in, `scroll-px-4` so cards snap 16px from the edge, scrollbar hidden; cards are at least 240px tall); headline 20px, label 18px, section padding 44px top / 48px bottom, inner padding 16px; the language switch shrinks to 28px buttons at 8px from the top and 12px from the right.
- From `lg`: five equal columns with 27.4px gaps inside a 1380px container with 46px side padding.

8. Design Constraints (do not deviate):
- Use exactly these colors: #ffffff (page and all text), #ff4e00 (cards and the active language button), black only as the 25% card shadow and the photo scrim. No other accent colors.
- Every card is the same: solid #ff4e00, 19.3px radius, the single `0 4px 4px rgba(0,0,0,0.25)` shadow, no border, no icon, no number, no image.
- Card title on top, body text pinned to the bottom of the card; never center the card text.
- Use only font weights 400 and 500; never bold 600 or 700.
- Do not add buttons, links, eyebrow badges or extra copy beyond what is listed above.
- Do not add enter, scroll or hover animations to the headline or cards.
