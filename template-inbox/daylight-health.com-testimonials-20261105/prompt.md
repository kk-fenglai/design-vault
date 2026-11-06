Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a peach-to-yellow testimonials section with a light serif headline, four staggered pearl quote cards, a pill button and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Newsreader:wght@300;400&family=DM+Sans:wght@400&family=Noto+Serif+SC:wght@300;400&family=Noto+Sans+SC:wght@400&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "DM Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Newsreader", "Noto Serif SC", ui-serif, Georgia, serif;
  --color-sun: #fffab4;
  --color-peach: #f6c389;
  --color-glow: #f7c02b;
  --color-pearl: #fffbf0;
  --color-ink: #1b1b1b;
}
html {
  min-height: 100%;
  background-color: #fffab4;
  background-image: linear-gradient(#f6c389 0 50%, #fffab4 50% 100%);
  color: #1b1b1b;
  -webkit-font-smoothing: antialiased;
}
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .serif-head { line-height: 1.3; }
```
The `html` background is only the page around the section (peach above it, yellow below it) so the section edges blend in.

2. Custom CSS Effects:
Add this exact CSS for the section gradient and the card surface:
```css
.sun-fade {
  background-color: #f6c389;
  background-image: linear-gradient(#f6c389 22%, #fffab4 83%);
}
.pearl-card {
  background-color: rgba(255, 251, 240, 0.8);
  box-shadow: 0 0 8px 4px rgba(0, 0, 0, 0.05);
}
```

3. Main App Structure (`App.tsx`):
- Wrap everything in `<main className="py-[10vh] font-sans text-ink">`. The 10vh above and below only frames the block; it holds exactly one child, the Testimonials section.
- Provide `LangContext` (see section 6) around `<main>`.
- No background images or videos. The only images are the four avatars listed below.

4. The Testimonials (`<section>`):
- Container: `<section className="sun-fade relative pb-[61px] pt-[30px] md:pb-24 md:pt-16">`.
- Inner wrapper: `<div className="mx-auto w-[calc(100%-30px)] max-w-[1600px] md:w-[96%]">` holding, in order, the header, the card row and the button row.
- Header: `<div className="pb-[30px] pt-[19px] text-center md:pb-8 md:pt-6">` with `<h2 className="serif-head mx-auto max-w-[800px] font-serif text-[34px] font-light leading-[1.1] md:text-[56px]">Notes from people we walk with</h2>`.
- Card row: `<div className="mx-auto flex max-w-[640px] flex-col gap-6 lg:max-w-none lg:flex-row lg:items-start lg:justify-center lg:gap-0 lg:py-8">`. Four cards, each `<figure className="pearl-card flex flex-col rounded-[16px] p-6 lg:w-[25.05%] lg:shrink-0">`. Desktop offsets (only from `lg`): card 2 `lg:-ml-[1.52%] lg:mt-[164px]`, card 3 `lg:ml-[1.74%]`, card 4 `lg:-ml-[1.52%] lg:mt-[164px]`. Cards 2 and 4 sit 164px lower and overlap their left neighbour by about 21px, so the row reads as two staggered pairs; later cards paint over earlier ones.
- Each card contains:
  - Quote: `<p className="font-serif text-[19px] font-light leading-[1.44] md:text-[20px]">` with the text below (curly quotes included).
  - Footer: `<figcaption className="mt-6 flex items-center gap-2">` with an avatar wrapper `<span className="block size-12 shrink-0 overflow-hidden rounded-[100px]">` holding `<img className="size-12 rounded-[100px] border border-black/10 object-cover" width="48" height="48" alt="" />` and `<div>` holding the name `<span className="block font-serif text-base font-light leading-[1.4]">` and the city `<span className="block text-[14.4px] leading-[1.4] opacity-70">`.
- Card content, in order:
  1. "“I came in doubting that a weekly call could change much. Within a month I had a coach who remembered every detail, and I started sleeping through the night again.”" — "Maya, 31", "Portland"; avatar must be exactly `https://picsum.photos/id/64/120/120`
  2. "“I had tried counseling twice before and never felt heard. My Sunmere coach asked better questions than anyone had, and nudged me to take the small, hard steps I kept avoiding. I finally feel like myself at work and at home.”" — "Sam, 33", "Denver"; avatar must be exactly `https://picsum.photos/id/1005/120/120`
  3. "“Six weeks in, the dread I used to wake up with is mostly gone. Having someone steady confirm that what I felt was real, and that it could change, made all the difference.”" — "Clara, 27", "Austin"; avatar must be exactly `https://picsum.photos/id/1027/120/120`
  4. "“Sunmere gave me room to slow down and look at my life from a new angle. My coach helped me sort through the noise, kept me honest about my habits, and walked me through my options with my doctor.”" — "Mei, 45", "Seattle"; avatar must be exactly `https://picsum.photos/id/832/120/120`
- Button row: `<div className="mt-[61px] flex justify-center md:mt-[65px]">` with `<a href="#" className="cta-button inline-flex h-[50px] w-[295px] items-center justify-center rounded-full border border-transparent bg-pearl px-6 text-[12px] uppercase tracking-[2px] text-ink shadow-[0_0_8px_4px_rgba(0,0,0,0.05)] transition-[background-color,color,border-color] duration-300 ease-[cubic-bezier(0.215,0.61,0.355,1)] hover:border-glow hover:bg-white md:h-[51px] md:w-[270px]">Read more client stories</a>`.
- Language switch: last child of the section, `absolute right-[15px] top-3 md:right-[2vw] md:top-5` (see section 6).
- Animation: scroll reveal, all with `viewport={{ once: true, margin: "-80px" }}` and `transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}`: the header and the button row `initial={{ opacity: 0, y: 48 }} whileInView={{ opacity: 1, y: 0 }}`; cards 1 and 3 `initial={{ opacity: 0, y: 48 }}`, cards 2 and 4 `initial={{ opacity: 0, y: 148 }}`, each card delayed by `index * 0.1`s. Hover: only the button (pearl → white with a #f7c02b border, 0.3s). No entrance animation, no card hover, no pointer effects.

5. Responsive Notes:
- `lg` and up: four cards in one row as two staggered pairs (above).
- Below `lg`: cards stack in one column (`gap-6`, max 640px wide, full width on phones), no offsets; headline drops to 34px; section padding 30px top / 61px bottom; button is 295 × 50px.
- Respect `prefers-reduced-motion`: show everything without the reveal.

6. Language (EN / 中文):
- Switch: `<div role="group" aria-label="Language" className="flex items-center gap-0.5 rounded-full bg-pearl/60 p-1 text-[11px] uppercase tracking-[2px]">` with `<button data-lang="en">EN</button>` and `<button data-lang="zh">中文</button>`, each `h-7 rounded-full px-3 transition-colors duration-300`; active `bg-pearl text-ink`, inactive `text-ink/70 hover:text-ink`; the active one has `aria-pressed="true"`. Visible at every width.
- Default `en`; store the choice in `localStorage.lang` (wrap reads and writes in try/catch); set `<html lang>` to `en` / `zh-CN` on change.
- `LangContext` holds `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string and aria-label goes through `t()`; the card data is a function `cards(t)`.
- The Chinese dictionary must be exactly this:
```json
{
  "Notes from people we walk with": "与我们同行的人这样说",
  "“I came in doubting that a weekly call could change much. Within a month I had a coach who remembered every detail, and I started sleeping through the night again.”": "“起初我不信每周一次通话能改变什么。不到一个月，教练已经记得我说过的每个细节，我也重新能一觉睡到天亮。”",
  "“I had tried counseling twice before and never felt heard. My Sunmere coach asked better questions than anyone had, and nudged me to take the small, hard steps I kept avoiding. I finally feel like myself at work and at home.”": "“之前我试过两次心理咨询，总觉得没人真正听懂我。Sunmere 的教练比谁都会提问，推着我迈出那些一直在躲的小而难的步子。现在无论在公司还是在家，我终于又像自己了。”",
  "“Six weeks in, the dread I used to wake up with is mostly gone. Having someone steady confirm that what I felt was real, and that it could change, made all the difference.”": "“六周过去，每天醒来时的那种恐慌几乎没了。有个稳当的人告诉我：我的感受是真实的，而且会好起来——这句话改变了一切。”",
  "“Sunmere gave me room to slow down and look at my life from a new angle. My coach helped me sort through the noise, kept me honest about my habits, and walked me through my options with my doctor.”": "“Sunmere 让我有空间慢下来，换个角度看自己的生活。教练帮我理清杂音，督促我对自己的习惯诚实，还陪我和医生一起把治疗选择过了一遍。”",
  "Maya, 31": "Maya，31 岁",
  "Sam, 33": "Sam，33 岁",
  "Clara, 27": "Clara，27 岁",
  "Mei, 45": "Mei，45 岁",
  "Portland": "波特兰",
  "Denver": "丹佛",
  "Austin": "奥斯汀",
  "Seattle": "西雅图",
  "Read more client stories": "阅读更多客户故事",
  "Language": "语言",
  "Sunmere · Staggered Testimonials": "Sunmere · 错落气泡用户评价"
}
```

7. Design Constraints (do not deviate):
- Use exactly these colors: #fffab4, #f6c389, #f7c02b (button hover border only), #fffbf0 (cards at 80%, button, switch), #1b1b1b (all text, at 100% or 70%), #ffffff (button hover only), black at 10% (avatar ring) and 5% (shadows). Do not add other colors.
- The section background is the vertical peach → yellow gradient only; do not add patterns, glows, blur or photos behind the cards.
- Cards have no border and only the soft `0 0 8px 4px rgba(0,0,0,.05)` halo; do not add drop shadows with an offset, and do not add quote-mark icons, star ratings or logos.
- Headline, quotes and names use Newsreader 300 only; the city, button and switch use DM Sans 400. Do not use bold anywhere.
- Radii: 16px cards, 100px avatars, full pill button and switch; no other radii.
- Keep the staggered pairs on desktop; do not turn the cards into an even grid or a carousel.
