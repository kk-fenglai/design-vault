# Prompt: Olivewood "Cooked slow, shared warm" restaurant homepage

Build a full-page **homepage for a fictional wood-fired neighborhood restaurant, Olivewood Kitchen**. The first screen is an olive top bar, a white sticky header with an italic serif wordmark, and a 765px photo hero of plated food on a pale blue table with a large centered serif headline and two pill buttons. Below come a four-card menu category row, an about block with an olive contact card overlapping a photo, a four-photo events row, a delivery block with a three-photo collage, an auto-playing testimonial carousel, a journal grid and a dark olive footer with an Instagram tile grid. Use plain HTML, CSS and JS in one file. No libraries, no build step. Images are listed with exact URLs below. Fonts come from Google Fonts: Playfair Display (400, 500, italic 600) for headings, DM Sans (400 to 700) for text, plus Noto Serif SC and Noto Sans SC for Chinese. The page has an EN / 中文 switch (English by default).

## Scene and scale

- Page background #ffffff. Alternate sections sit on a tint `rgba(77, 89, 43, .05)` (olive at 5 % over white).
- Reference viewport 1440×900. Content container `max-width: 1340px; margin: 0 auto; padding: 0 18px`, so content spans 1304px from x = 68.
- Every section below the hero has `padding: 117px 0`. The about section uses 90px top and 108px bottom.
- Sizes below are px at 1440 wide. Breakpoints at 1200, 1024 and 640px are listed under Responsive.

## Global styles

```html
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=Playfair+Display:ital,wght@0,400;0,500;1,600&family=Noto+Sans+SC:wght@400;500;700&family=Noto+Serif+SC:wght@500;600&display=swap" rel="stylesheet">
```

```css
:root {
  --olive: #4d592b;   /* top bar, contact card, icons, active dot */
  --orange: #ec5600;  /* primary buttons, links, testimonial titles */
  --ink: #2c2f24;     /* headings */
  --text: #444444;    /* body copy */
  --muted: #737865;   /* dates, inactive switch */
  --line: #eaeaea;    /* card borders, dividers, idle dots */
  --tint: rgba(77, 89, 43, .05);
  --night: #232813;   /* footer */
  --white: #ffffff;
  --serif: "Playfair Display", "Noto Serif SC", serif;
  --sans: "DM Sans", "Noto Sans SC", sans-serif;
  --ease: cubic-bezier(.4, 0, .2, 1);
}
html, body { overflow-x: clip; }
body { font-family: var(--sans); font-size: 18px; line-height: 1.6; color: var(--text); background: #fff; -webkit-font-smoothing: antialiased; }
h2 { font-family: var(--serif); font-weight: 500; font-size: 55px; line-height: 1.25; color: var(--ink); text-wrap: balance; }
```

Buttons (all pills, `border-radius: 9999px`, 1px border, `transition: color .5s, background-color .5s, border-color .5s` with `var(--ease)`):

```css
.btn { display: inline-flex; align-items: center; justify-content: center; height: 65px; padding: 0 36px; border-radius: 9999px; font-size: 16px; font-weight: 600; border: 1px solid transparent; white-space: nowrap; transition: color .5s var(--ease), background-color .5s var(--ease), border-color .5s var(--ease); }
.btn-primary { background: #ec5600; color: #fff; border-color: #ec5600; }
.btn-primary:hover { background: #4d592b; border-color: #4d592b; }
.btn-outline { color: #2c2f24; border-color: #4d592b; font-weight: 700; }
.btn-outline:hover { background: #ec5600; border-color: #ec5600; color: #fff; }
.btn-sm { height: 52px; padding: 0 27px; }
```

Scroll reveal, used on every element marked "reveal" below:

```css
.reveal { opacity: 0; transform: translateY(30px); transition: opacity .6s ease .1s, transform .6s ease .1s; }
.reveal.zoom { transform: scale(.9); transition-delay: 0s; }
.reveal.in { opacity: 1; transform: none; }
```

An `IntersectionObserver` with `rootMargin: "0px 0px -80px 0px"` adds `.in` once and then unobserves.

Logo (used in the header in #4d592b and in the footer in #f3efe2): a 42×42 cloche followed by the wordmark "Olivewood" in Playfair Display italic 600, 40px, line-height 1, letter-spacing −.01em, gap 8px.

```html
<svg width="42" height="42" viewBox="0 0 42 42" fill="none"><path d="M6 29a15 15 0 0 1 30 0z" fill="currentColor"/><rect x="3" y="31" width="36" height="4" rx="2" fill="currentColor"/><circle cx="21" cy="12" r="2.5" fill="currentColor"/><path d="M27 6c3.5-1.5 7 0 8 2.5-3.5 1.5-7 .5-8-2.5z" fill="#ec5600"/></svg>
```

Icons are lucide outlines drawn inline (`stroke="currentColor" stroke-width="2" fill="none"`, round caps and joins). The phone, mail and map-pin glyphs in the top bar and contact card, and the four social glyphs (Facebook, X, Instagram, LinkedIn), are small solid inline SVGs.

## Top bar

- **Layout:** full-width band, background #4d592b, inner container 48px tall, `flex; align-items: center; justify-content: space-between`.
- **Content:**
  - Left, gap 36px, 16px DM Sans, `rgba(255,255,255,.85)`: a link "(415) 555-0142" (`tel:+14155550142`) with a 15px solid phone glyph, and a link "hello@olivewood.example" (`mailto:`) with a 16px solid envelope glyph. Glyph to text gap 10px.
  - Right: four 27px circles, gap 9px, background `rgba(255,255,255,.2)`, white 11–12px glyphs Facebook, X, Instagram, LinkedIn; hover background #ec5600 over .3s.
- **Motion:** none.

## Header

- **Layout:** `position: sticky; top: 0; z-index: 40`, white. Inner container 106px tall, `flex; align-items: center; justify-content: space-between; gap: 24px`.
- **Style:** after `scrollY > 48` add `box-shadow: 0 8px 30px rgba(0,0,0,.05)` (transition .3s).
- **Content:**
  - Logo at left.
  - Nav, gap 45px, 16px #444: "Home · About · Menu · Journal · Contact · Reservations". "Home" is active in #ec5600; hover turns any link #ec5600 over .3s.
  - Right group, gap 18px: the language switch, then the outline button "Order Online" (`.btn .btn-outline .btn-sm`, 52px tall).
  - Language switch: `role="group"` pill with 1px #eaeaea border and 3px padding, two buttons `data-lang="en"` "EN" and `data-lang="zh"` "中文", each 32px tall, 12px side padding, 15.75px DM Sans 600, #737865; the pressed one (`aria-pressed="true"`) is #4d592b with white text.
  - Burger button (lucide-style three 18px lines, 26px icon, stroke 1.6, `aria-label="Open menu"`), hidden above 1024px.
  - Drawer under the header (hidden until the burger is pressed): the six nav links stacked, each 14px 18px padding, 16px, 1px #eaeaea bottom border. Tapping a link closes it. The burger toggles `aria-expanded`.
- **Motion:** on load the logo, nav and right group each drop in: `opacity 0, translateY(-16px)` → `opacity 1, none`, .6s `var(--ease)`, delays 0 / .08s / .16s.

## Hero

- **Layout:** `position: relative; height: 765px; display: grid; place-items: center; text-align: center; overflow: hidden; background: #dfe9ec`. Inner block `max-width: 640px; padding: 0 18px`, above the image.
- **Image:** full-bleed `object-fit: cover; object-position: 46% 62%`, must be exactly this URL: `https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg?auto=compress&cs=tinysrgb&w=1920` (alt "Plates of bean salad on a pale blue table").
- **Wash:** an `::after` layer `radial-gradient(ellipse 44% 56% at 50% 50%, rgba(255,255,255,.94) 0%, rgba(255,255,255,.7) 50%, rgba(255,255,255,0) 100%)` so the type reads over the food.
- **Content:**
  - h1 "Cooked slow, shared warm": Playfair Display 400, 100px, line-height .96, #2c2f24, `text-wrap: balance` (breaks after "slow,").
  - Paragraph "Wood-fired plates, garden produce and long tables built for lingering over one more course.": 20px, line-height 1.8, #444, max-width 470px, 36px below the h1.
  - Buttons, 52px below, centered, gap 18px: "Reserve a Table" (`.btn .btn-primary`) and "View Menu" (`.btn .btn-outline`).
- **Motion:** h1, paragraph and buttons rise in on load: `opacity 0, translateY(30px)` → none, .7s `var(--ease)`, delays 0 / .12s / .24s.

## Menu categories

- **Layout:** centered h2 "Explore the Menu" (reveal), then a grid 72px below: `grid-template-columns: repeat(4, 1fr); gap: 27px`.
- **Card:** white, 1px #eaeaea border, radius 20px, padding 45px 36px, centered text. Hover: border #4d592b and `translateY(-6px)`, .5s `var(--ease)`. Each card is a reveal.
- **Content per card:** an 88px circle filled `var(--tint)` holding a 34px #4d592b icon; title 36px below (DM Sans 500, 22.5px, #2c2f24); text 18px below (16px, line-height 1.45, #444); link 45px below (16px, 700, #ec5600, hover #4d592b).
  1. lucide Coffee · "Brunch" · "Buttermilk pancakes, soft eggs and house-cured salmon, served until two each day."
  2. lucide Soup · "Mains" · "Fire-roasted chicken, slow lamb and hand-rolled pasta made fresh every morning."
  3. lucide Wine · "Drinks" · "Small-batch wines, garden spritzes and cold brew poured over hand-cut ice."
  4. lucide CakeSlice · "Sweets" · "Olive oil cake, burnt honey custard and a tart that changes with the season."
  Link text on all four: "See Dishes".

## About

- **Layout:** tint section, padding 90px 0 108px. Container is `display: flex; gap: 72px; align-items: center`. Left media column `flex: 0 0 55%`, right copy `flex: 1`.
- **Media:** `position: relative; padding-bottom: 54px`. Photo 82 % of the column wide, `aspect-ratio: 1.06 / 1`, radius 9px, reveal zoom, must be exactly this URL: `https://images.pexels.com/photos/6287525/pexels-photo-6287525.jpeg?auto=compress&cs=tinysrgb&w=1200` (alt "Spaghetti in tomato sauce with fresh herbs").
- **Contact card** (`id="visit"`, reveal): absolute, `left: 36%; bottom: 0; width: 66%`, background #4d592b, white, radius 13.5px, padding 63px 45px.
  - Title "Find us here": DM Sans 400, 22.5px.
  - List 36px below, gap 22px, 16px, line-height 1.4, `rgba(255,255,255,.85)`, each row a 16px solid glyph plus text with gap 12px: phone "(415) 555-0142", envelope "hello@olivewood.example", map pin "214 Orchard Row, Portland, OR 97209".
- **Copy** (each line a reveal):
  - h2 "Honest food from our own garden."
  - Paragraph 36px below, 18px, line-height 1.65: "Olivewood started with a single wood oven and a backyard plot. Today our cooks still pick herbs and greens each morning, then build the menu around whatever the garden gives them that day."
  - Paragraph 27px below: "We think dinner should feel like a visit to a friend's kitchen. Our team knows the regulars by name, pours generously and keeps the bread coming until the last guest heads home."
  - Button 72px below: "Reserve a Table" (`.btn .btn-primary`).

## Events

- **Layout:** white section. Left-aligned h2 "Let us host your next special occasion" (max-width 640px, two lines, reveal), then a 4-column grid 72px below, gap 27px.
- **Card** (reveal): photo `aspect-ratio: .96 / 1`, square corners, inside an `overflow: hidden` frame; hover scales the photo to 1.05 over .6s. Title 27px below (DM Sans 600, 22.5px, #2c2f24), text 18px below (16px, line-height 1.45). Title and text have 14px side padding.
  1. "Private Dining" · "A room of your own for up to twenty, with a menu planned around your guests." · `https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=700`
  2. "Birthdays" · "Candles, a cake from our pastry bench and a long table set just for you." · `https://images.pexels.com/photos/3992131/pexels-photo-3992131.jpeg?auto=compress&cs=tinysrgb&w=700`
  3. "Weddings" · "Plated dinners or family-style feasts, timed to every toast and first dance." · `https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=700`
  4. "Team Dinners" · "Set menus for offsites and year-end parties, with one bill and no fuss." · `https://images.pexels.com/photos/3184183/pexels-photo-3184183.jpeg?auto=compress&cs=tinysrgb&w=700`
  The URLs must be exactly these.

## Delivery

- **Layout:** tint section. Container `display: flex; gap: 22px; align-items: center` with three children: a tall photo `flex: 0 0 417px; min-width: 0`, a photo stack `flex: 0 0 300px` (`display: grid; gap: 22px; padding-top: 45px`), and the copy `flex: 1; padding-left: 63px`.
- **Photos** (radius 9px, `object-fit: cover`, each a reveal zoom), URLs must be exactly these:
  - Tall, `aspect-ratio: .70 / 1`: `https://images.pexels.com/photos/4253312/pexels-photo-4253312.jpeg?auto=compress&cs=tinysrgb&w=900` (alt "Chef finishing a plate with a spoon of sauce").
  - Stack top, `.91 / 1`: `https://images.pexels.com/photos/3763847/pexels-photo-3763847.jpeg?auto=compress&cs=tinysrgb&w=700` (alt "Grilled salmon with roasted peppers").
  - Stack bottom, `1.26 / 1`: `https://images.pexels.com/photos/7613568/pexels-photo-7613568.jpeg?auto=compress&cs=tinysrgb&w=700` (alt "Steak tacos on a wooden board").
- **Copy** (reveals):
  - h2 "Hot Plates, Delivered Fast"
  - Paragraph 36px below, 16px, line-height 1.45, max-width 400px: "Order from the full menu and we pack it in compostable boxes that keep the crust crisp all the way home."
  - List 45px below, gap 18px, 20px #444. Each row starts with a 27px #ec5600 circle holding a 14–15px white icon (stroke 2.4), gap 18px: lucide Clock "At your door in 30 minutes", lucide Tag "Fair prices, weekly specials", lucide ShoppingBag "Order online, any day".

## Testimonials

- **Layout:** white section, centered h2 "What Our Guests Say" (reveal). Below at 76px, a viewport `overflow: hidden` (reveal) holding a flex track with gap 25px and `transition: transform .6s var(--ease)`. Each card is `flex: 0 0 calc((100% - 50px) / 3)`, so three show at 1440.
- **Card:** background `var(--tint)`, radius 13.5px, padding 45px 36px, left-aligned.
  - Title: DM Sans 600, 22.5px, #ec5600, with curly quotes.
  - Quote (`blockquote`) 36px below: 18px, line-height 1.65, min-height 148px.
  - Footer row 30px below, with 27px top padding and a 1px #eaeaea top border, gap 18px: a 70px circle with a two-stop 135° gradient and white 20px 600 initials; name 16px 600 #2c2f24; city 16px #444.
- **Cards, in order** (title · quote · initials, gradient · name · city):
  1. "“Our new Friday ritual”" · "We booked once for a birthday and now we are back every week. The roast chicken is worth the trip alone, and the staff remember our order." · PR, #4d592b→#a3ad7a · Priya Raman · Portland, OR
  2. "“Worth every minute”" · "The wait for a table on Saturday was long, but the bread, the pasta and the honey custard made us forget it. Book ahead and come hungry." · TO, #ec5600→#f3a46f · Tomás Ortega · Beaverton, OR
  3. "“The best brunch in town”" · "Pancakes that are crisp at the edges, eggs done just right and coffee that keeps coming. Sitting on the patio in the sun felt like a small holiday." · HL, #2c2f24→#737865 · Hannah Lee · Portland, OR
  4. "“Warm from start to finish”" · "They hosted our team dinner for eighteen without a single slip. Every course arrived hot, and the private room made it easy to talk." · MB, #a3ad7a→#4d592b · Marcus Bell · Vancouver, WA
  5. "“A table we keep returning to”" · "Our wedding rehearsal dinner here was the part guests still talk about. Family-style platters, good wine and a team that cared about every detail." · EN, #f3a46f→#ec5600 · Elena Novak · Lake Oswego, OR
- **Dots:** 40px below, centered, gap 9px. One 10px circle per stop (stops = cards − cards per view + 1, so 3 at desktop). Idle #eaeaea; the current one (`aria-current="true"`) is #4d592b, scaled 1.8 with 4px side margin. Each dot's `aria-label` is "Review n" (Chinese "第 n 条评价").

## Journal

- **Layout:** tint section. Header row `flex; align-items: flex-end; justify-content: space-between`: h2 "From Our Journal" and the button "Read All Stories" (`.btn .btn-primary .btn-sm`), both reveals. Below at 72px, `display: flex; gap: 27px`: the big post `flex: 1` on the left, and a `flex: 1` 2×2 grid (gap 27px) of small posts on the right.
- **Post card** (reveal): white, radius 9px, `overflow: hidden`, `box-shadow: 0 8px 30px rgba(0,0,0,.05)`; hover `translateY(-6px)` over .5s. Photo `aspect-ratio: 1.53 / 1`. Body padding 27px 27px 32px: date 14px #737865, title 10px below in DM Sans 500, 20px, line-height 1.35, #2c2f24.
- **Big post:** body padding 36px 36px 40px, title 25px, plus an excerpt 14px below (16px, line-height 1.55).
  - "12 Nov 2026" · "How we build a burger from the bun up" · "Our head cook walks through the whole process, from the potato bun we bake at dawn to the two-day pickles, the smashed patty and the sauce we refuse to write down." · `https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg?auto=compress&cs=tinysrgb&w=1200`
- **Small posts** (URLs end in `?auto=compress&cs=tinysrgb&w=700`):
  1. "04 Nov 2026" · "Three steps to a crisper smash patty" · `https://images.pexels.com/photos/1199957/pexels-photo-1199957.jpeg`
  2. "28 Oct 2026" · "Why we bake our cake the night before" · `https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg`
  3. "19 Oct 2026" · "Inside a Saturday dinner rush" · `https://images.pexels.com/photos/3298637/pexels-photo-3298637.jpeg`
  4. "07 Oct 2026" · "Fresh pasta, rolled every morning" · `https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg`

## Footer

- **Layout:** background #232813, text `rgba(255,255,255,.75)`. Container padding-top 54px. Main row `display: flex; gap: 36px`, column flex ratios 1.6 / .9 / .9 / 1.6, padding-bottom 72px, 1px `rgba(255,255,255,.1)` bottom border.
- **Content:**
  - Brand column: logo in #f3efe2. Blurb 30px below, max-width 290px, 16px, line-height 1.45: "A neighborhood kitchen cooking over oak, open for brunch and dinner six days a week." Then, 30px below, four 32px #ec5600 circles (gap 13px) with white Facebook, X, Instagram and LinkedIn glyphs; hover #4d592b.
  - "Explore" (16px, 700, white), list 45px below with gap 18px, 16px: Home, About, Menu, Journal, Contact. Hover #ec5600.
  - "Information": Privacy Policy, Terms of Service, Allergen Guide.
  - "On Instagram": a 2×2 grid 45px below, gap 9px. Tiles `aspect-ratio: 1.18 / 1`, radius 13.5px, hover opacity .8. URLs end in `?auto=compress&cs=tinysrgb&w=500`: `https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg`, `https://images.pexels.com/photos/704569/pexels-photo-704569.jpeg`, `https://images.pexels.com/photos/2097090/pexels-photo-2097090.jpeg`, `https://images.pexels.com/photos/1099680/pexels-photo-1099680.jpeg`.
  - Copyright line, centered, padding 27px 0 36px, 16px, `rgba(255,255,255,.6)`: "© 2026 Olivewood Kitchen. All rights reserved."

## Language (EN / 中文)

- The switch sits in the header between the nav and "Order Online", and stays visible on phones.
- English is the default. The choice is saved in `localStorage.lang` (wrap reads and writes in try/catch) and mirrored on `<html lang>` as `en` or `zh-CN`. The pressed button gets `aria-pressed="true"`.
- `t(s)` returns the Chinese entry for an English string, or the string itself. Apply it to text nodes, `alt`, `aria-label`, `placeholder`, `title` and the document title. Switching back restores the English.
- Not translated: the brand "Olivewood", "Olivewood Kitchen" inside sentences, people's names, initials, the phone number, the email and "Instagram".
- Chinese type: headings fall back to Noto Serif SC and text to Noto Sans SC through the font stacks. In Chinese the hero h1 is 88px (44px on phones), weight 500, line-height 1.2; h2 line-height 1.35. `h2` and the hero paragraph use `word-break: keep-all` so lines break at punctuation.
- The dictionary must be exactly this:

```json
{
  "Olivewood Kitchen · Wood-fired Restaurant": "Olivewood Kitchen · 柴火餐厅",
  "Social links": "社交账号",
  "Olivewood home": "Olivewood 首页",
  "Main": "主导航",
  "Language": "语言",
  "Home": "首页",
  "About": "关于我们",
  "Menu": "菜单",
  "Journal": "手记",
  "Contact": "联系",
  "Reservations": "订座",
  "Order Online": "在线点餐",
  "Open menu": "打开菜单",
  "Plates of bean salad on a pale blue table": "浅蓝桌面上的几盘豆子沙拉",
  "Cooked slow, shared warm": "慢火细做，围桌共享",
  "Wood-fired plates, garden produce and long tables built for lingering over one more course.": "柴火烤出的菜、自家菜园的时蔬，还有一张让人想再多坐一道菜的长桌。",
  "Reserve a Table": "预订座位",
  "View Menu": "查看菜单",
  "Explore the Menu": "看看我们的菜单",
  "Brunch": "早午餐",
  "Buttermilk pancakes, soft eggs and house-cured salmon, served until two each day.": "酪乳松饼、溏心蛋和自家腌的三文鱼，每天供应到下午两点。",
  "See Dishes": "查看菜品",
  "Mains": "主菜",
  "Fire-roasted chicken, slow lamb and hand-rolled pasta made fresh every morning.": "炭火烤鸡、慢炖羊肉，还有每天早上现擀的意面。",
  "Drinks": "饮品",
  "Small-batch wines, garden spritzes and cold brew poured over hand-cut ice.": "小批量葡萄酒、菜园气泡饮，以及倒在手凿冰上的冷萃咖啡。",
  "Sweets": "甜点",
  "Olive oil cake, burnt honey custard and a tart that changes with the season.": "橄榄油蛋糕、焦蜜卡仕达，还有随季节更换的水果挞。",
  "Spaghetti in tomato sauce with fresh herbs": "番茄酱意面配新鲜香草",
  "Find us here": "来这里找我们",
  "214 Orchard Row, Portland, OR 97209": "俄勒冈州波特兰市 Orchard Row 214 号，97209",
  "Honest food from our own garden.": "实实在在的菜，来自自家菜园。",
  "Olivewood started with a single wood oven and a backyard plot. Today our cooks still pick herbs and greens each morning, then build the menu around whatever the garden gives them that day.": "Olivewood 起步时只有一座柴火炉和后院一小块地。如今厨师们仍然每天早上去摘香草和青菜，再按菜园当天的收成来定菜单。",
  "We think dinner should feel like a visit to a friend's kitchen. Our team knows the regulars by name, pours generously and keeps the bread coming until the last guest heads home.": "我们觉得吃晚饭应该像去朋友家厨房做客。店里的人叫得出熟客的名字，酒倒得大方，面包一直续到最后一位客人离开。",
  "Let us host your next special occasion": "下一个重要日子，交给我们来办",
  "Table spread with curries and fried snacks": "摆满咖喱和炸物的餐桌",
  "Private Dining": "包间宴请",
  "A room of your own for up to twenty, with a menu planned around your guests.": "独立包间最多容纳二十人，菜单按你的客人来定。",
  "Iced cake topped with dried flowers": "点缀干花的糖霜蛋糕",
  "Birthdays": "生日聚会",
  "Candles, a cake from our pastry bench and a long table set just for you.": "蜡烛、甜点台现做的蛋糕，还有专门为你摆好的长桌。",
  "Server carrying two plates in a dining room": "服务员在餐厅里端着两盘菜",
  "Weddings": "婚宴",
  "Plated dinners or family-style feasts, timed to every toast and first dance.": "分餐或合菜都可以，上菜时间配合每一次祝酒和第一支舞。",
  "Friends raising glasses over a shared table": "朋友们围着长桌举杯",
  "Team Dinners": "团队聚餐",
  "Set menus for offsites and year-end parties, with one bill and no fuss.": "团建和年会用的套餐，一张账单结清，省心省事。",
  "Chef finishing a plate with a spoon of sauce": "厨师用勺子给菜品淋酱收尾",
  "Grilled salmon with roasted peppers": "烤三文鱼配烤甜椒",
  "Steak tacos on a wooden board": "木板上的牛排塔可",
  "Hot Plates, Delivered Fast": "热菜热饭，快速送达",
  "Order from the full menu and we pack it in compostable boxes that keep the crust crisp all the way home.": "全菜单都能外送，我们用可降解餐盒打包，送到家时外皮依然酥脆。",
  "At your door in 30 minutes": "30 分钟送到门口",
  "Fair prices, weekly specials": "价格实在，每周特价",
  "Order online, any day": "每天都能在线下单",
  "What Our Guests Say": "听听客人怎么说",
  "“Our new Friday ritual”": "“每周五的新习惯”",
  "We booked once for a birthday and now we are back every week. The roast chicken is worth the trip alone, and the staff remember our order.": "第一次是来过生日，现在每周都来。光是烤鸡就值得跑一趟，店员还记得我们常点什么。",
  "“Worth every minute”": "“等多久都值得”",
  "The wait for a table on Saturday was long, but the bread, the pasta and the honey custard made us forget it. Book ahead and come hungry.": "周六等位等了挺久，但面包、意面和蜂蜜卡仕达一上来就忘了。记得提前订位，空着肚子来。",
  "“The best brunch in town”": "“城里最好吃的早午餐”",
  "Pancakes that are crisp at the edges, eggs done just right and coffee that keeps coming. Sitting on the patio in the sun felt like a small holiday.": "松饼边缘焦脆，鸡蛋火候刚好，咖啡一直有人续。坐在露台晒太阳，像放了个小假。",
  "“Warm from start to finish”": "“从头到尾都很贴心”",
  "They hosted our team dinner for eighteen without a single slip. Every course arrived hot, and the private room made it easy to talk.": "十八个人的团队聚餐没出一点差错。每道菜上桌都是热的，包间里聊天也方便。",
  "“A table we keep returning to”": "“一张总想再回来的桌子”",
  "Our wedding rehearsal dinner here was the part guests still talk about. Family-style platters, good wine and a team that cared about every detail.": "我们在这里办的婚礼彩排晚宴，宾客到现在还在聊。合菜大盘、好酒，团队把每个细节都放在心上。",
  "Portland, OR": "俄勒冈州波特兰",
  "Beaverton, OR": "俄勒冈州比弗顿",
  "Vancouver, WA": "华盛顿州温哥华",
  "Lake Oswego, OR": "俄勒冈州奥斯威戈湖",
  "Choose review": "选择评价",
  "From Our Journal": "厨房手记",
  "Read All Stories": "阅读全部文章",
  "Burger and fries on a plate": "盘中的汉堡和薯条",
  "12 Nov 2026": "2026 年 11 月 12 日",
  "How we build a burger from the bun up": "从面包开始，我们怎样做一个汉堡",
  "Our head cook walks through the whole process, from the potato bun we bake at dawn to the two-day pickles, the smashed patty and the sauce we refuse to write down.": "主厨带你走一遍全过程：天亮前烤好的土豆面包、腌了两天的酸黄瓜、压扁煎的肉饼，还有那款我们不肯写下配方的酱。",
  "Tall burger with fries on a dark table": "深色桌面上的高汉堡和薯条",
  "04 Nov 2026": "2026 年 11 月 4 日",
  "Three steps to a crisper smash patty": "三步煎出更脆的肉饼",
  "Slice of layered chocolate cake": "一块多层巧克力蛋糕",
  "28 Oct 2026": "2026 年 10 月 28 日",
  "Why we bake our cake the night before": "蛋糕为什么要提前一晚烤",
  "Steam rising from a pan in a dark kitchen": "昏暗厨房里锅中冒出的热气",
  "19 Oct 2026": "2026 年 10 月 19 日",
  "Inside a Saturday dinner rush": "周六晚高峰的后厨",
  "Spaghetti twirled on a fork": "卷在叉子上的意面",
  "07 Oct 2026": "2026 年 10 月 7 日",
  "Fresh pasta, rolled every morning": "每天早上现擀的意面",
  "A neighborhood kitchen cooking over oak, open for brunch and dinner six days a week.": "用橡木柴火做饭的街坊厨房，每周营业六天，供应早午餐和晚餐。",
  "Explore": "浏览",
  "Information": "信息",
  "Privacy Policy": "隐私政策",
  "Terms of Service": "服务条款",
  "Allergen Guide": "过敏原说明",
  "On Instagram": "Instagram 动态",
  "Penne in tomato sauce": "番茄酱笔管面",
  "Avocado toast with a poached egg": "牛油果吐司配水波蛋",
  "Caesar salad with flatbread": "凯撒沙拉配烤饼",
  "Fruit bowl surrounded by berries": "被莓果环绕的水果碗",
  "© 2026 Olivewood Kitchen. All rights reserved.": "© 2026 Olivewood Kitchen，保留所有权利。"
}
```

## Interaction

- **Sticky header shadow:** scroll past 48px → shadow on, back above → off.
- **Carousel:** autoplay every 4000ms advances one stop and wraps to the first after the last. Clicking a dot jumps there and restarts the timer. Hovering the viewport pauses autoplay and leaving resumes it. Step = card width + 25px gap, applied as `translateX(−index × step)`. On resize (and on a language switch) rebuild the dots for the new cards per view (3 above 1024px, 2 above 640px, 1 below) and clamp the index.
- **Hovers:** listed per element above. Everything uses `var(--ease)`.
- **Burger:** toggles the drawer and `aria-expanded`.

## Load

- 0ms: header logo drops in (.6s), nav at 80ms, right group at 160ms.
- 0ms: hero h1 rises (.7s), paragraph at 120ms, buttons at 240ms.
- Everything below the hero waits for its scroll reveal.

## Responsive

- **≤1200px:** nav gap 28px. The delivery block wraps: the two photo columns share the first row and the copy takes the full second row with no left padding.
- **≤1024px:** the nav and "Order Online" hide, and the burger shows; the logo takes `flex: 1`. Menu and events grids become 2 columns. About stacks (media then copy). The journal stacks (big post, then the 2×2 grid). Testimonial cards are `calc((100% - 25px) / 2)`. Footer columns wrap two per row.
- **≤640px (390×844 reference):**
  - Body 16px. Top bar 32px tall, 13px, social circles hidden, phone and email pushed to the two ends.
  - Header 81px. Logo icon 34px, wordmark 32px. Switch buttons 28px tall, 12px.
  - Hero 487px. h1 51px, line-height .96. Paragraph 16px, 24px gap. Buttons stack, centered, gap 16px. Every `.btn` is 49px tall, 28px padding, 13px. The wash becomes `radial-gradient(ellipse 75% 50% at 50% 50%, rgba(255,255,255,.94) 0%, rgba(255,255,255,.7) 60%, rgba(255,255,255,.15) 100%)`.
  - Sections 77px vertical padding. h2 38px. Grids are 1 column with 44px top margin, and the menu card padding is 35px 28px.
  - About media becomes a flex row: the photo `flex: 0 0 100%`, 330px tall, and the contact card `flex: 0 0 calc(100% - 60px)` with `margin-left: calc(-100% + 30px)` and padding 36px 32px, so the card floats centered over the photo. The about copy is centered and its button sits 40px below.
  - Delivery stacks: tall photo, then the two stack photos side by side as squares, then the copy. Perks are 17px.
  - Testimonials show one card (padding 36px 28px), 44px below the h2. Five dots.
  - The journal header stacks (h2 above the button) and the small posts go 1 column. Footer columns stack.
- The page never scrolls sideways (`overflow-x: clip` on html and body).

## Reduced motion / fallback

`@media (prefers-reduced-motion: reduce)`: all animations and transitions are off, `.reveal` elements show at full opacity with no transform, and the carousel does not autoplay (dots still work).

## Design constraints

- Use only these colors: #4d592b, #ec5600, #2c2f24, #444444, #737865, #eaeaea, #232813, #ffffff, #f3efe2, the 5 % olive tint, the white hero wash and the avatar gradients listed above. No other accent.
- Orange is only for primary buttons, links, active nav, the perk circles, footer socials and testimonial titles. Olive carries every other colored surface.
- Headings are Playfair Display 400 or 500 only; the italic is only for the wordmark. Body text is DM Sans; no third family.
- The only shadows are the header shadow after scrolling and the journal cards' `0 8px 30px rgba(0,0,0,.05)`. Menu cards use the 1px border, and testimonial cards use the tint fill.
- Events photos have square corners; every other photo has a 9px or 13.5px radius as listed.
- No gradients other than the hero wash and the avatar circles. No glows, blurs or patterns.
- Do not add sections, badges, icons or copy that are not listed above.

## Acceptance check (1440×900 and 390×844)

- 1440: the olive top bar (48px) and white header (106px) sit above a 765px food photo. "Cooked slow, shared warm" sits centered on two lines at 100px, on a soft white wash, with the orange and outline pills below.
- Scrolling, each heading and card rises 30px into place and the photos grow from 90 %. The header gains a faint shadow and stays pinned.
- The about block shows the olive "Find us here" card overlapping the bottom-right of the spaghetti photo, with the copy on the right.
- The testimonial track shows three tinted cards and slides by one every 4 seconds. The active dot is the larger olive one.
- The journal shows one tall card on the left and a 2×2 grid on the right; the footer is #232813 with a 2×2 Instagram grid.
- 中文: every visible string, alt and aria-label switches (names and the brand stay English). Chinese headings use Noto Serif SC and do not break mid-word.
- 390: burger menu, stacked hero buttons, the contact card floating over the about photo, one testimonial per view, no horizontal scroll.
- Content: no real brands, logos or domains.
