# Aurora Weather — Storm with Heavy Rain dashboard: recreation prompt

Build a single-screen weather dashboard for **Central Jakarta** as one self-contained HTML file (inline CSS, inline SVG icon sprite, no framework, no build step), with small scripts for the animated sky and an **EN / 中文** switch. Liquid-glass panels float over a full-bleed storm photograph that a WebGL shader brings to life (churning clouds, slanted rain, lightning strikes every 5–11 s): a glass sidebar, a welcome header, a giant two-line headline, a self-drawing temperature wave chart and a rail of four glass city cards. Everything is placed absolutely on a 1357 × 871 unit grid, so the composition scales edge to edge with no blank bands.

## 1. Document

- `lang="en"`, title `Weather Forecast — Central Jakarta`, viewport `width=device-width, initial-scale=1, viewport-fit=cover`.
- html and body are 100% tall, overflow hidden on desktop, background #04121b. Text #fff, antialiased, `font-feature-settings: "kern" 1`.
- Border-box sizing, margins zeroed. Links have no underline; buttons have no chrome and inherit font and colour.
- `:focus-visible` gets a 2u solid white outline at 2u offset.

## 2. Fonts

One Google Fonts stylesheet with preconnect to fonts.googleapis.com and fonts.gstatic.com (crossorigin):

`https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Inter+Tight:wght@500&family=Noto+Sans+SC:wght@400;500;600;700&display=swap`

- Body: `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans SC', sans-serif`.
- Headline (h1): `'Inter Tight', 'Inter', 'Noto Sans SC', sans-serif`, weight 500.
- Noto Sans SC covers all Chinese text (section 13).

## 3. Assets

| Asset | Exact URL | Use |
|---|---|---|
| Storm photo (Pexels 12442145, 1920 × 1080 JPEG): dark teal storm clouds with rain shafts over a wide green field, deep blue-black upper sky | Must be exactly this URL: https://images.pexels.com/photos/12442145/pexels-photo-12442145.jpeg?auto=compress&cs=tinysrgb&w=1920 | Full-bleed background. Store it as `--bg: url("…")` on :root; the sky script reads the URL from there and loads it as a WebGL texture (the CDN sends Access-Control-Allow-Origin: *). |
| Avatar | Must be exactly this URL: https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=160&h=160&fit=crop&crop=faces&q=80&auto=format | 52 × 52 circular avatar, `alt="Calfin Danang"`, `loading="eager"`, `decoding="async"`, `onerror="this.remove()"`. An inline SVG portrait (#i-avatar) sits underneath as the fallback. |

No other remote images. Every icon is an inline SVG `<symbol>`.

## 4. Tokens and scaling

```css
:root {
  --u: min(100vw / 1357, 100dvh / 871);
  --ink: #ffffff;
  --glass: rgba(255,255,255,.155);
  --glass-line: rgba(255,255,255,.20);
  --e-out: cubic-bezier(.16,1,.3,1);
  --e-soft: cubic-bezier(.22,.61,.36,1);
  --e-pen: cubic-bezier(.37,.01,.2,1);
}
@supports not (height: 100dvh) { :root { --u: min(100vw / 1357, 100vh / 871); } }
```

"N u" below means `calc(N * var(--u))`. These small labels get a floor of 11 px with `max(11px, …)`: blurb (line height floor 17 px), chip, card country and condition, language buttons.

## 5. Stage and glass recipes

- `main.stage`: position fixed, inset 0, overflow hidden, background #04121b plus `var(--bg)`, size cover, position `center 25%`, no repeat. Children get z-index 1.
- Vignette `.stage::after` (absolute, inset 0, pointer-events none):
  `linear-gradient(105deg, rgba(4,16,24,.34) 0%, rgba(4,16,24,.20) 40%, rgba(4,16,24,.06) 78%, transparent 100%), linear-gradient(180deg, rgba(4,16,24,.12) 0%, transparent 22%), linear-gradient(0deg, rgba(4,16,24,.07), rgba(4,16,24,.07))`.
- Sidebar glass: `linear-gradient(180deg, rgba(255,255,255,.125) 0%, rgba(255,255,255,.135) 13%, rgba(255,255,255,.098) 34%, rgba(255,255,255,.092) 100%)`, `backdrop-filter: blur(18u) saturate(115%)` (with the -webkit- prefix), radius 26u.
- Tool buttons: rgba(255,255,255,.15), `blur(16u) saturate(115%)`, 52u circles; hover background rgba(255,255,255,.24) over .25s --e-soft.
- Chip: rgba(255,255,255,.175), same blur, pill 36u tall, radius 18u, padding-x 15u.
- Rail cards: `linear-gradient(180deg, rgba(255,255,255,.20) 0%, rgba(255,255,255,.258) 24%, rgba(255,255,255,.252) 78%, rgba(255,255,255,.232) 100%)`, `blur(26u) saturate(118%)`, radius 24u (the big card 26u), overflow hidden.
- Sheen on cards and chip (`::after`): top 0, bottom 0, left 0, width 38%, `linear-gradient(100deg, transparent 0%, rgba(255,255,255,.17) 50%, transparent 100%)`, starts at `translate3d(-150%,0,0) skewX(-18deg)`, plays `sheen 1.15s var(--e-soft) 2.55s 1 both` to `translate3d(260%,0,0) skewX(-18deg)`.
- No box shadows on panels, no opaque white fills.

## 6. Sidebar `.sidebar`

- Absolute: left 16u, top 14u, bottom 7u, width 72u. Flex column, centred, padding 22u top, 52u bottom.
- Active pip: absolute left −2u, top 131u, 5u × 29u, radius 3u, white, `box-shadow: 0 0 10u rgba(255,255,255,.55)`.
- Logo 40 × 40 (`aria-label="Aurora Weather"`): rounded square (x .75, y .75, 38.5 × 38.5, rx 12) filled rgba(255,255,255,.14) with a 1.2 px rgba(255,255,255,.35) stroke; inside a circle clip (r 12.5 at the centre) seven white 1.5 px zigzag polylines run across, from y 8–9.5 down to y 29–30.5 in 3.5 px steps, peaks every 4 px from x 6 to 34.
- Nav `ul.nav`: margin-top 57.5u, gap 43u, 23u icons at opacity .82 (the current one at 1). Items with aria-labels: Dashboard (#i-grid, `aria-current="page"`), Reports (#i-chart), Explore regions (#i-globe), Calendar (#i-cal), Settings (#i-gear). Hover: opacity 1 and translateY(−1u) over .25s.
- Sign out (#i-out) at the bottom with margin-top auto.

## 7. Header `.header`

- Absolute: top 22u, left 126u, right 37u, height 52u, flex, space-between, centred.
- Left: "Welcome" 16u / 400 / rgba(255,255,255,.93) / line height 1. "Calfin Danang" 19.5u / 700 / letter-spacing −.35u / margin-top 13u / line height 1.
- Right `.tools`, gap 16u, in this order: the language switch (section 13), Add location (#i-plus), Search (#i-search), Notifications (#i-bell), avatar. Tool icons are 21u.

## 8. Hero `.hero`

- Absolute: left 126u, top 136u, max-width 560u.
- Chip text exactly `Weather Forecast`, 14u / 500 / letter-spacing −.15u.
- h1 margin-top 22u, 63u, line height 78u, letter-spacing .25u. Keep the typo. Two lines, each `<span class="ln"><span>…</span></span>`: `.ln` is block with overflow hidden, the inner span inline-block. Line 1 `Strom`, line 2 `with Heavy Rain`.
- Blurb margin-top 20u, width 480u, 15.2u / line height 24u / 500 / letter-spacing −.3u, rgba(255,255,255,.95). Exact copy, with a space before each `<br>` so the text still reads when the breaks are hidden on phones:
  `Partly cloudy with occasional snow showers. High around 50°F. <br>Wind from the east 11 to 21 mph. Snow chance is 40%, with <br>rainfall expected to be less than an inch.`

## 9. Forecast `.forecast`

- Absolute: left 126u, right 396u, bottom 99u. Content sits in a `.inner` div.
- Temps row `ul.temps`, flex space-between. Each item is the number then a 30u icon (stroke 1.5), gap 9u, 37u / 400 / letter-spacing −.7u / line height 1: `11°` cloud, `13°` cloud2, `14°` cloud2, `10°` hail, `19°` sun, `12°` cloud.
- Chart: `<svg class="wave" viewBox="0 0 835 230" preserveAspectRatio="none">`, block, width 100%, height 230u, margin-top 43u, overflow visible. The line path is exactly:
  `M0,79 C12,83 35,102.2 72,103 C109,103.8 172,89.2 222,84 C272,78.8 322,66.7 372,72 C422,77.3 472,121.7 522,116 C572,110.3 619.8,43 672,38 C724.2,33 807.8,78 835,86`
  - Defs. `#wg` horizontal stroke gradient in userSpaceOnUse from x 0 to 835: white at opacity .35 (0), 1 (.3), 1 (.78), .45 (1). `#wf` vertical fill gradient: white .34 (0), .12 (.55), 0 (1). `#wfade` mask (userSpaceOnUse, 835 × 230) holding a rect filled with a vertical gradient from white to white .5 (.7) to transparent. `#wclip` clipPath holding `<rect id="wclipr" width="835" height="230">`.
  - Fill: the same path continued with ` L835,230 L0,230 Z`, fill url(#wf), mask url(#wfade), clip-path url(#wclip).
  - Three stroked copies with class `wline`, `pathLength="1"`, fill none, stroke url(#wg), round caps and joins: stroke-width 6.2 at opacity .17, 4.6 at .26, 3.4 at 1. CSS: `stroke-dasharray: 1; stroke-dashoffset: 0`.
  - `#wclipr` gets `transform-box: view-box; transform-origin: 0 0`.
- Days `ul.days`, flex space-between, margin-top −31u, position relative: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday. 18u / 500 / rgba(255,255,255,.88). Wednesday has class `on`: #fff, 600.

## 10. Right rail `.rail`

- Absolute: right 38u, top 134u, bottom 95u, width 310u, flex column, gap 20u.
- Card A `.card.big`: flex 1, padding 26u 26u 24u, flex column.
  - `.place`: "Central Jakarta" then an 18u #i-pin, gap 8u, 17u / 600 / letter-spacing −.3u.
  - `.big-temp` margin-top auto: `10°<i>C</i>`, 92u / 500 / letter-spacing −4.4u / line height 1. The `<i>` is upright, .5em, letter-spacing −.5u, margin-left 6u, vertical-align 30u.
  - `ul.metrics` margin-top 18u, space-between, 14.5u / 500, 18u icons, gap 7u: #i-wind `19 mph`, #i-drop `40%`, #i-gust `15km/h`.
- Cards B to D `.card.row`: height 120u, padding 0 24u, flex, space-between, centred. Left `.meta`: country 13u / 500 / rgba(255,255,255,.8); city margin-top 6u, 19u / 600 / letter-spacing −.35u; condition margin-top 6u, 13.5u / 500 / rgba(255,255,255,.88). Right `.now`: number then a 32u icon (stroke 1.5), gap 8u, 36u / 500 / letter-spacing −1.2u.
  - B: Indonesia / North Jakarta / Mostly Sunny, `12°` cloud.
  - C: Indonesia / Bandung / Cloudy, `10°` cloud.
  - D: Indonesia / South Jakarta / Sunny, `14°` cloud2.

## 11. Animated sky (WebGL)

The photo stays as the CSS background of `.stage`. A `<canvas class="sky" aria-hidden="true">` is the stage's first child and redraws the same photo with motion on top. Because both show the same picture, the hand-off is invisible, and the static photo remains the fallback.

- CSS: `.sky` absolute, inset 0, 100% × 100%, block, pointer-events none, opacity 0, `transition: opacity .9s var(--e-soft)`; `.stage > .sky` z-index 0 (under the vignette, which comes later); `.sky.on` opacity 1. On phones `.sky` is position fixed.
- Script (plain WebGL 1, no library). Bail out and leave the photo when `prefers-reduced-motion: reduce` matches, when `getContext("webgl", { alpha: false, antialias: false })` fails, or when the program does not link. Draw one triangle covering the screen (`[-1,-1, 3,-1, -1,3]`) with vertex shader `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`.
- Texture: `new Image()` with crossOrigin "anonymous" and the `--bg` URL; clamp to edge, linear filtering, no mipmaps. Set uniform `I` to its natural size, then start requestAnimationFrame.
- Each frame: pixel ratio min(devicePixelRatio, 1.25); resize the canvas to clientWidth/Height × that ratio and set the viewport when it changes. Uniforms: `R` canvas size, `t` seconds from the rAF timestamp, `F` flash level, `BX` strike x (0–1 of the image width), `BS` strike seed. Add class `on` after the first draw. On `webglcontextlost`, remove `on`.
- Lightning schedule: the first strike is at t = 3.2 s, x .58, seed 1. When 1.2 s have passed since a strike, schedule the next at now + 5–11 s (random), x .12–.88, seed 0–100. Flash level for dt = now − strike time (0 before it), capped at 1.2: the sum over pulses (offset, amplitude) (0, 1), (.11, .55), (.24, .85) of `amplitude × exp(−(dt − offset) / .07)` for dt ≥ offset.
- What the shader does. It maps the photo with the same cover / center 25% fit as the CSS. A sky mask (1 above image v .66, 0 below .81, so the field stays still) limits a domain-warped fbm displacement (.014) and drifting cloud shadows (×.8–1.12). The flash lifts the clouds in pale blue around the strike column and draws an angular zigzag bolt from v .1–.2 down to the horizon, with one branch. Two layers of rain streaks slant across the whole screen at about 980–1400 px/s and add about 16% white. The fragment shader must be exactly this:

```glsl
precision highp float;
uniform sampler2D T;uniform vec2 R,I;uniform float t,F,BX,BS;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int k=0;k<4;k++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
float zig(float y,float s,float st,float a){float g=y/st,i=floor(g),f=fract(g);return mix(h(vec2(i,s))-.5,h(vec2(i+1.,s))-.5,f)*a;}
float bolt(float y){return BX+(fbm(vec2(y*3.,BS))-.5)*.12+zig(y,BS,.035,.05)+zig(y,BS+9.,.009,.012);}
void main(){
  vec2 px=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);
  float s=max(R.x/I.x,R.y/I.y);vec2 sz=I*s;vec2 off=(R-sz)*vec2(.5,.25);
  vec2 uv=(px-off)/sz;
  float sky=smoothstep(.81,.66,uv.y);
  vec2 q=uv*vec2(3.2,2.2);
  vec2 w=vec2(fbm(q+vec2(t*.035,t*.018)),fbm(q+vec2(5.2,1.3)-vec2(t*.028,-t*.012)))-.5;
  vec3 c=texture2D(T,uv+w*.014*sky).rgb;
  float sh=fbm(uv*vec2(2.2,1.5)+vec2(t*.022,t*.004));
  c*=mix(1.,.8+.32*sh,sky);
  if(F>.001){
    float g=exp(-pow((uv.x-BX)*2.4,2.));
    c+=vec3(.62,.76,.86)*F*(.14+.5*g)*sky*(.55+.6*sh);
    float y=uv.y;
    float d=abs(uv.x-bolt(y))*sz.x;
    float on=smoothstep(.1,.2,y)*smoothstep(.79,.76,y);
    float y0=.34+fract(BS*.37)*.14,dir=fract(BS*.71)>.5?1.:-1.;
    float bb=bolt(y0)+dir*(y-y0)*.45+zig(y,BS+3.,.012,.018);
    float d2=abs(uv.x-bb)*sz.x;
    float on2=step(y0,y)*smoothstep(y0+.2,y0,y);
    float core=smoothstep(2.2,.2,d)*on+smoothstep(1.4,.1,d2)*on2*.8;
    c+=vec3(.92,.97,1.)*(core+(exp(-d*.07)*on+exp(-d2*.1)*on2*.5)*.32)*F;
  }
  vec2 r=px;r.x+=r.y*.2;
  float rain=0.;
  for(int k=0;k<2;k++){
    float fk=float(k),wd=7.+fk*5.;
    float cx=floor(r.x/wd);float hh=h(vec2(cx,fk*17.));
    float P=240.+hh*260.,L=26.+fk*22.;
    float ph=fract((r.y-t*(980.+hh*420.)*(1.+fk*.35))/P+hh*7.);
    float tail=step(ph,L/P)*(ph/(L/P));
    float lx=abs(fract(r.x/wd)-.5)*wd;
    rain+=step(.5,hh)*tail*smoothstep(1.1,.1,lx)*(.55+fk*.45);
  }
  c+=vec3(.78,.88,.95)*rain*.16;
  gl_FragColor=vec4(c,1.);
}
```

## 12. Icon sprite

A hidden `<svg width="0" height="0" style="position:absolute" aria-hidden="true">` holds 24 × 24 symbols drawn as strokes. Icons are used as `<svg class="i"><use href="#…"/></svg>`, where `svg.i` is block, 100% size, fill none, stroke currentColor, stroke width 1.7, round caps and joins.

- i-grid: four 7 × 7 rounded squares (rx 2) at 3.5 / 13.5.
- i-chart: bars at x 4 (y 10–20), 10 (4–20) and 16 (13–20), plus a baseline from 3 to 21 at y 20.
- i-globe: a circle with r 8.5, an equator, and a lens-shaped meridian.
- i-cal: a 17 × 15.5 rounded rect (rx 3) from y 5, a line at y 10, and two rings at x 8 and 16.
- i-gear: the standard eight-tooth gear outline around a circle with r 3.
- i-out: a door bracket on the right and an arrow pointing left.
- i-plus, i-search (circle r 6.5 with a handle), i-bell (body and clapper), i-pin (map pin with a circle r 2.4).
- i-wind: three wind lines, two ending in curls.
- i-drop: a teardrop.
- i-gust: three lines, each ending in a curl.
- i-cloud: a single cloud.
- i-cloud2: a half sun with three rays behind a lower cloud.
- i-hail: a cloud with three dots (r .6) under it.
- i-sun: a circle with r 4.2 and eight rays.
- i-avatar: a 52 × 52 filled portrait with a #3c5560 ground, a #c9a58b head and #22343c shoulders.

## 13. Language (EN / 中文)

- Switch `.lang` (`role="group"`, `aria-label="Language"`) is the first item in `.tools`.
  - Container: 52u tall pill, padding 5u, radius 26u, tool-button glass.
  - Two buttons, `data-lang="en"` showing "EN" and `data-lang="zh"` showing "中文". Each is 100% tall, min-width 48u, padding 0 12u, radius 21u, 14u / 600, rgba(255,255,255,.82).
  - The active button has `aria-pressed="true"`, background rgba(255,255,255,.26) and #fff text.
- English is the default. The choice is saved in `localStorage.lang`, and every read and write is wrapped in try/catch. Switching sets `<html lang>` to `en` or `zh-CN` and swaps the document title.
- Translatable text carries `data-t="<English key>"`. The script remembers each element's English innerHTML and writes `ZH[key]` in its place. The blurb uses the key `blurb`, and its value carries its own `<br>`s. Elements with an aria-label also carry `data-ta="<English label>"`, which is translated the same way. The name Calfin Danang, numbers and units stay as they are.
- Under `html[lang="zh-CN"]`, letter-spacing is 0 on h1, the blurb, the name and the chip.
- The dictionary must be exactly this:

```json
{
  "Weather Forecast — Central Jakarta": "天气预报 — 雅加达中区",
  "Welcome": "欢迎回来",
  "Weather Forecast": "天气预报",
  "Strom": "雷暴",
  "with Heavy Rain": "伴有强降雨",
  "blurb": "局部多云，间有阵雪，最高气温约 50°F。<br>东风每小时 11 至 21 英里，降雪概率 40%，<br>预计降雨量不足一英寸。",
  "Sunday": "周日",
  "Monday": "周一",
  "Tuesday": "周二",
  "Wednesday": "周三",
  "Thursday": "周四",
  "Friday": "周五",
  "Central Jakarta": "雅加达中区",
  "Indonesia": "印度尼西亚",
  "North Jakarta": "北雅加达",
  "Bandung": "万隆",
  "South Jakarta": "南雅加达",
  "Mostly Sunny": "大致晴朗",
  "Cloudy": "多云",
  "Sunny": "晴",
  "Aurora Weather": "极光天气",
  "Dashboard": "仪表盘",
  "Reports": "报告",
  "Explore regions": "探索地区",
  "Calendar": "日历",
  "Settings": "设置",
  "Sign out": "退出登录",
  "Language": "语言",
  "Add location": "添加地点",
  "Search": "搜索",
  "Notifications": "通知",
  "Forecast": "天气预报图表"
}
```

## 14. Entry choreography

Every animation uses fill-mode both.

Keyframes:

- riseIn: from opacity 0 and translateY(var(--ry, 14px)).
- slideL: from opacity 0 and translateX(−26px).
- slideR: from opacity 0 and translateX(30px) scale(.985).
- popIn: from opacity 0 and scale(.7).
- growY: scaleY 0 → 1.
- lineUp: translateY(115%) → none.
- wipeDown: clip-path inset(0 0 100% 0) → inset(0).
- wipeRight: inset(0 100% 0 0 round 18u) → inset(0 0 0 0 round 18u).
- drawLine: stroke-dashoffset 1 → 0.
- wipeX: scaleX 0 → 1.
- sheen: as in section 5.

Timing:

1. Sidebar slideL .92s --e-out at .05s. Logo popIn .70s at .26s. Nav items riseIn .60s at .36, .41, .46, .51 and .56s. Sign out at .70s. Pip growY .50s at .68s.
2. "Welcome" riseIn .70s at .14s. The name riseIn .80s at .22s. The language switch popIn .58s at .24s. The tools popIn .58s at .30, .365, .43 and .495s.
3. Chip wipeRight .80s at .44s. h1 line 1 lineUp 1.05s at .56s, line 2 at .67s. Blurb wipeDown .90s --e-soft at .90s.
4. Cards slideR .95s at .80, .92, 1.03 and 1.14s.
   - Place at 1.04s, big temp at 1.12s (.7s), metrics at 1.20s.
   - Row card meta and temps at 1.14 / 1.20, 1.24 / 1.28 and 1.32 / 1.36s.
5. Temps riseIn .6s at 1.26, 1.33, 1.40, 1.47, 1.54 and 1.61s.
6. `.wline` drawLine 1.60s --e-pen at 1.50s. `#wclipr` wipeX 1.42s --e-pen at 1.72s, so the fill follows about 220 ms behind the pen.
7. Days riseIn .6s at 2.10s, stepping .055s.
8. Sheen at 2.55s.

`prefers-reduced-motion: reduce`: every animation and transition is turned off, the sheen pseudo-elements are hidden, the line has dashoffset 0 and `#wclipr` has no transform, so the chart shows fully drawn. The sky script does not start, so the photo stays still.

## 15. Phones (max-width 860px)

- --u becomes min(100vw / 430, 1.22px); at max-width 420px it becomes 100vw / 430.
- html and body scroll vertically (`overflow-x: clip`, height auto).
- The stage becomes a relative flex column: min-height 100dvh, gap 22u, padding 18u 16u and bottom `64u + 40px + safe-area`. Its own background image is removed and moved to a fixed `::before` layer (same image, cover, center 25%) so the photo does not stretch over the scroll height. The vignette is fixed too.
- Every block becomes position relative.
  - Order: header, hero, big card (min-height 230u), forecast, then the three row cards (108u tall). `.rail` is `display: contents`.
  - The sidebar is a fixed bottom dock: left and right 12u, bottom 10u plus safe-area, height 64u, radius 32u, padding 0 22u, row layout, background `linear-gradient(180deg, rgba(255,255,255,.17), rgba(255,255,255,.12))` with the same blur.
  - Logo and pip are hidden. Nav icons are 24u, spaced evenly, with a 10 px invisible hit area. The current one has a 5u glowing white dot under it.
- Header: "Welcome" 14u, name 18u. Tools 46u, gap 10u. Add location and Search are hidden, so the switch, bell and avatar remain.
- Hero: margin-top 14u, h1 50u / 60u, blurb 15u / 23u and auto width, with `<br>` hidden.
- Forecast scrolls sideways: negative 16u side margins, 16u padding, hidden scrollbar, `.inner` min-width 640u. Temps 32u, chart 180u tall (margin-top 32u), days 15u with margin-top −24u.
- The sidebar and cards use riseIn instead of slideL and slideR.

## 16. Design constraints

- Keep the typo "Strom". Keep every number, city and metric as listed.
- Use absolute, edge-anchored placement on the unit grid, never a generic CSS grid dashboard.
- Glass is translucent white gradients with backdrop-filter and a single sheen. No opaque cards, no drop-shadow stacks, no purple, no emoji.
- The chart draws its line first, then the fill wipes in left to right behind it.
- The sky moves only through the shader: no background video, no CSS animation of the photo, no lightning more often than every 5 s.
