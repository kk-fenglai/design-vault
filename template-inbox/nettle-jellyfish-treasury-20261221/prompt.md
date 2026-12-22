# Prompt: Nettle "Wealth that moves like water." private treasury page

Build a one-screen **landing page for a fictional private treasury, Nettle**. Three translucent jellyfish pulse and drift in black water at the centre of the screen, rendered live in WebGL; hairline callouts read the portfolio as jellyfish anatomy, a 68px three-line headline sits on the left and a notched note card on the right. The four numbered nav items swap the note card. Use React 19 with Tailwind CSS v4, motion/react 12 or later for entrances and lucide-react for icons; the jellyfish use raw WebGL 1 with no 3D library. No images and no video: everything is drawn in code. Font: Manrope from Google Fonts, weights 400–500, with Noto Sans SC for Chinese. With an EN / 中文 switch (English by default).

## Scene and scale
- Background #000000 on every layer. The page is exactly one screen: `height: 100svh`, never shorter than 600px, no scrolling content below.
- Reference viewport 1440×900. No max-width container: content runs edge to edge with 35px side padding (20px below 768px).
- Everything outside the nav and the bottom row is placed in percent of the screen, so leader lines always meet their squares.
- Jellyfish scale S = min(width / 1440, height / 860); below 768px S = min(width / 390, height / 760).
- Colors: #000000, #FFFFFF, #AFDDFF (accent), #C8E8FF (button hover), white at 62 %, 80 %, 70 %, 25 % and 4 %.

## Global styles
Load this exact Google Fonts stylesheet: `https://fonts.googleapis.com/css2?family=Manrope:wght@400;500&family=Noto+Sans+SC:wght@400;500&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Manrope", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-accent: #AFDDFF;
  --color-accent-hover: #C8E8FF;
}
html, body { background: #000000; overflow-x: clip; }
html { color: #ffffff; -webkit-font-smoothing: antialiased; }
.stage { height: 100vh; height: 100svh; min-height: 600px; }
.notch { background: #AFDDFF; padding: 1px; clip-path: polygon(0 0, 100% 0, 100% 100%, 30px 100%, 0 calc(100% - 30px)); }
.notch > div { background: #000000; clip-path: polygon(0 0, 100% 0, 100% 100%, 29.6px 100%, 0 calc(100% - 29.6px)); }
.tag { font-size: 13px; line-height: 15.6px; text-transform: uppercase; }
.headline { font-size: 36px; line-height: 1; letter-spacing: -0.03em; font-weight: 400; }
@media (min-width: 768px) { .headline { font-size: 68px; } }
@media (min-width: 1800px) { .headline { font-size: 88px; } }
html[lang="zh-CN"] .headline { line-height: 1.16; letter-spacing: 0; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
button:focus-visible, a:focus-visible { outline: 2px solid #AFDDFF; outline-offset: 4px; }
@media (min-width: 768px) and (max-height: 659px) { .callouts { display: none; } }
#menu[inert], [data-note][inert] { opacity: 0; visibility: hidden; }
```
`tag` is the label style used across the page: 13px / 15.6px, uppercase, weight 400.

## Navigation
- **Layout:** `absolute left-0 top-0 z-20 flex h-20 w-full items-center px-5 md:h-[75px] md:px-[35px]`, no background, no border, no blur.
- **Content:**
  - Wordmark "NETTLE // TREASURY": 21px / 21px (20px below 768px), weight 400, white, the two slashes #AFDDFF.
  - Four `<button>` items 40px to the right of the wordmark, 40px apart, `tag` style: "01. Reserves", "02. Holdings", "03. Rhythm", "04. Partners". The number is #AFDDFF at 80 %, the word white; hover and the selected item (`aria-pressed="true"`) turn the word #AFDDFF in 200ms.
  - Right side, 12px gaps, shown from 1340px: lucide `Landmark 15` stroke 1.5, "Ledger 7719", "[ Synced ]" in #AFDDFF, then 20px extra space, "Tier:", and a chip "Harbour" (black on #AFDDFF, radius 3px, padding 2px 5px).
  - Far right on every width: the EN / 中文 switch, 13px, two 40px-tall buttons split by "/". Active language white, the other white at 62 %.
  - Below 1024px the four items collapse into a lucide `Menu 22` button that opens a full-screen dialog: black at 90 %, `backdrop-blur-md`, 500ms opacity, the four items at 28px uppercase with 32px gaps, the ledger row pinned to the bottom above a 1px white 10 % rule, lucide `X 22` to close. Escape also closes it, and choosing an item closes it.
- **Motion:** wordmark rises 18px over 900ms at 200ms; items follow at 350, 450, 550, 650ms; the right side slides in 20px from the right over 800ms at 600ms.

## Jellyfish
- **Layout:** one `<canvas>` filling the screen behind everything, `role="img"` with the label "Three glowing jellyfish drifting through black water". Pixel ratio capped at 1.5.
- **Composition (1440×900):** three animals in a loose triangle: radius 122px at 59 % / 23.5 %, radius 92px at 42.5 % / 47.5 %, radius 70px at 63 % / 66.5 %, tilted −0.3, 0.36 and −0.5 rad. Their tentacles trail down and to the left. Below 768px: radii 82, 54 and 42px at 67 % / 37.5 %, 24 % / 50 % and 80 % / 62.5 %.
- **Construction:** each animal is one blurred blue halo, 30 hair-thin tentacles, 9 ruffled oral arms, then the bell drawn twice (full size, and an inner bell at 86 % with a bright core). All layers use additive blending (`ONE, ONE`) on black with no depth test, which gives the glass look. The bell is a surface of revolution with a 16-lobe scalloped lip; its rim lights up by `pow(1 - |normal.z|, 2.1)`, and fine radial fibres come from 1D noise around the axis.
- **Motion:** the bell contracts with `pow(.5 + .5 sin(1.5 t + phase - 1.3 u), 2)`, so each beat runs from the crown to the lip in a 4.2s cycle; tentacles sway along their length; each animal bobs 8px vertically and 5px sideways. If frames take longer than 45ms the renderer drops the pixel ratio to 1, then caps itself at 15 fps, then holds the current frame.
- Use this module exactly:
```ts
type Jelly = { x: number; y: number; r: number; roll: number; pitch: number; phase: number; drift: [number, number]; gain: number };

const WIDE: Jelly[] = [
  { x: 0.59, y: 0.235, r: 122, roll: -0.3, pitch: 0.42, phase: 0, drift: [-0.62, -0.78], gain: 1 },
  { x: 0.425, y: 0.475, r: 92, roll: 0.36, pitch: 0.5, phase: 2.1, drift: [-0.95, -0.5], gain: 0.92 },
  { x: 0.63, y: 0.665, r: 70, roll: -0.5, pitch: 0.36, phase: 4, drift: [-0.78, -0.62], gain: 0.86 },
];
const NARROW: Jelly[] = [
  { x: 0.67, y: 0.375, r: 82, roll: -0.3, pitch: 0.42, phase: 0, drift: [-0.62, -0.78], gain: 1 },
  { x: 0.24, y: 0.5, r: 54, roll: 0.36, pitch: 0.5, phase: 2.1, drift: [-0.2, -0.98], gain: 0.92 },
  { x: 0.8, y: 0.625, r: 42, roll: -0.5, pitch: 0.36, phase: 4, drift: [-0.78, -0.62], gain: 0.86 },
];

const COMMON = `precision highp float;
uniform vec2 uRes; uniform vec2 uPos; uniform float uR, uT, uPhase, uGain, uRoll, uPitch; uniform vec2 uDrift;
vec3 rot(vec3 p) {
  float c = cos(uPitch), s = sin(uPitch); p = vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z);
  c = cos(uRoll); s = sin(uRoll); return vec3(c * p.x - s * p.y, s * p.x + c * p.y, p.z);
}
vec3 bell(float u, float v) {
  float beat = pow(.5 + .5 * sin(uT * 1.5 + uPhase - u * 1.3), 2.);
  float lip = pow(u, 9.);
  float r = pow(sin(u * 1.5708), .82) * (1. - .13 * smoothstep(.78, 1., u)) * (1. - .17 * beat * u * u);
  float y = .74 * cos(u * 1.5708) * (1. + .12 * beat) - .1 * u * u;
  r *= 1. + .035 * lip * cos(v * 16.);
  y -= .06 * lip * (.5 + .5 * cos(v * 16.));
  return vec3(r * cos(v), y, r * sin(v));
}
vec4 clip(vec2 p) { return vec4((uPos + p) / uRes * vec2(2., -2.) + vec2(-1., 1.), 0., 1.); }
`;

const BELL_VS = COMMON + `attribute vec2 a; uniform float uScale; varying vec2 vUV; varying float vNz;
void main() {
  float e = .004; vec3 p = bell(a.x, a.y);
  vec3 du = bell(min(a.x + e, 1.), a.y) - bell(max(a.x - e, .001), a.y), dv = bell(a.x, a.y + e) - bell(a.x, a.y - e);
  vNz = rot(normalize(cross(du, dv) + 1e-7)).z; vUV = a;
  vec3 w = rot(p * uScale); gl_Position = clip(vec2(w.x, -w.y) * uR);
}`;

const BELL_FS = `precision highp float;
uniform float uGain, uInner; varying vec2 vUV; varying float vNz;
float h(float n) { return fract(sin(n * 127.1) * 43758.5453); }
float n1(float x) { float i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(h(i), h(i + 1.), f); }
void main() {
  float u = vUV.x, v = vUV.y, turn = v / 6.28318;
  float rim = pow(1. - abs(vNz), 2.1);
  float fibre = pow(n1(turn * 220.), 3.) * .6 + pow(n1(turn * 90. + 31. + u * 2.), 2.) * .4;
  float rib = smoothstep(.965, 1., abs(cos(v * 8.))) * smoothstep(.3, .6, u);
  float lip = smoothstep(.965, .995, u);
  float lobe = .42 + .13 * cos(v * 4.);
  float core = exp(-pow(u / lobe, 2.) * 2.2) * (.55 + .75 * n1(turn * 64. + u * 9.) * n1(u * 14. + turn * 12.));
  vec3 deep = vec3(.07, .18, .33), mid = vec3(.47, .69, .90), ice = vec3(.90, .96, 1.);
  vec3 col = deep * (.20 + .55 * fibre * u) + mid * (rim * .62 + fibre * u * .16 + rib * .22) + ice * (rim * rim * .30 + lip * .34);
  col = mix(col, deep * (.12 + .3 * fibre * u) + mid * (core * .46 + rim * .22) + ice * core * core * .5, uInner);
  gl_FragColor = vec4(col * uGain, 1.);
}`;

const STRAND_VS = COMMON + `attribute vec4 a; attribute vec4 b; uniform float uPx; varying vec3 vS; varying float vK;
vec2 path(float s) {
  vec3 root = a.w > .5 ? vec3(cos(b.x) * .13, .06, sin(b.x) * .13) : bell(1., b.x);
  root = rot(root); vec2 axis = rot(vec3(0., -1., 0.)).xy;
  vec2 way = axis * (s - .5 * s * s) + uDrift * .5 * s * s;
  vec2 side = vec2(-way.y, way.x) / max(length(way), .001);
  float ph = a.z * 6.283 + uPhase, amp = a.w > .5 ? .16 : .34;
  float sway = sin(s * (3.2 + 2. * b.w) - uT * .8 + ph) + .45 * sin(s * 8. - uT * 1.2 + ph * 2.3);
  return root.xy + b.y * way + side * sway * amp * s * (.5 + s);
}
void main() {
  float s = a.x; vec2 p = path(s), t = normalize(path(s + .01) - path(s - .01) + 1e-6), nrm = vec2(-t.y, t.x);
  float ruffle = .72 + .28 * sin(s * 30. + a.z * 40. - uT * 1.6 + a.y * 1.4);
  float w = a.w > .5 ? b.z * uR * pow(1. - s, .8) * smoothstep(0., .12, s + .03) * ruffle : b.z * uPx * (1. - .55 * s);
  vec2 px = p * uR; px = vec2(px.x, -px.y) + vec2(nrm.x, -nrm.y) * a.y * w;
  vS = vec3(s, a.y, a.z); vK = a.w; gl_Position = clip(px);
}`;

const STRAND_FS = `precision highp float;
uniform float uGain; varying vec3 vS; varying float vK;
void main() {
  float s = vS.x, c = vS.y;
  float hair = (1. - c * c) * pow(1. - s, 1.1) * (.16 + .5 * vS.z);
  float frill = (pow(abs(c), 4.) * .30 + .055 + .10 * pow(.5 + .5 * sin(s * 150. + c * 5. + vS.z * 30.), 3.)) * pow(1. - s, 1.3);
  vec3 col = mix(vec3(.40, .58, .84) * hair + vec3(.8, .93, 1.) * hair * hair * .8, vec3(.50, .72, .93) * frill + vec3(.9, .97, 1.) * frill * frill * .6, vK);
  gl_FragColor = vec4(col * uGain, 1.);
}`;

const GLOW_VS = COMMON + `attribute vec2 a; varying vec2 vP;
void main() { vP = a; gl_Position = clip(a * uR * 2.6); }`;
const GLOW_FS = `precision highp float; uniform float uGain; varying vec2 vP;
void main() {
  float d = length(vP); float g = pow(max(0., 1. - d), 2.4) * .42;
  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) / 255.;
  gl_FragColor = vec4(vec3(.12, .32, .58) * g * uGain + grain * step(.001, g), 1.);
}`;

function startJellies(canvas: HTMLCanvasElement, still: boolean): () => void {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: true });
  if (!gl) return () => {};
  const program = (vs: string, fs: string) => {
    const p = gl.createProgram()!;
    [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(([type, src]) => {
      const s = gl.createShader(type as number)!;
      gl.shaderSource(s, src as string); gl.compileShader(s); gl.attachShader(p, s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s));
    });
    gl.linkProgram(p);
    const cache: Record<string, WebGLUniformLocation | null> = {};
    return { p, u: (n: string) => (n in cache ? cache[n] : (cache[n] = gl.getUniformLocation(p, n))) };
  };
  const buffer = (target: number, data: Float32Array | Uint16Array) => {
    const b = gl.createBuffer(); gl.bindBuffer(target, b); gl.bufferData(target, data, gl.STATIC_DRAW); return b;
  };
  const rand = (n: number) => { const v = Math.sin(n * 91.7 + 13.1) * 24634.6345; return v - Math.floor(v); };

  const NU = 26, NV = 96, bv: number[] = [], bi: number[] = [];
  for (let i = 0; i <= NU; i++) for (let j = 0; j <= NV; j++) bv.push(0.002 + (i / NU) * 0.998, (j / NV) * Math.PI * 2);
  for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) { const k = i * (NV + 1) + j; bi.push(k, k + 1, k + NV + 1, k + 1, k + NV + 2, k + NV + 1); }

  const sv: number[] = [], si: number[] = [], HAIRS = 30, ARMS = 9, SEG = 52;
  for (let n = 0; n < HAIRS + ARMS; n++) {
    const arm = n >= HAIRS, base = sv.length / 8, h1 = rand(n), h2 = rand(n + 50);
    const angle = arm ? ((n - HAIRS) / ARMS) * 6.283 : (n / HAIRS) * 6.283 + h1 * 0.2;
    const length = arm ? 1.9 + h2 * 1.5 : 2.4 + h2 * h2 * 3.8, width = arm ? 0.13 + h1 * 0.12 : 0.8 + h1 * 1.1;
    for (let k = 0; k <= SEG; k++) for (const side of [-1, 1]) sv.push(k / SEG, side, h1, arm ? 1 : 0, angle, length, width, h2);
    for (let k = 0; k < SEG; k++) { const o = base + k * 2; si.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); }
  }
  const bells = { v: buffer(gl.ARRAY_BUFFER, new Float32Array(bv)), i: buffer(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(bi)) };
  const strands = { v: buffer(gl.ARRAY_BUFFER, new Float32Array(sv)), i: buffer(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(si)) };
  const quad = buffer(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]));
  const bellP = program(BELL_VS, BELL_FS), strandP = program(STRAND_VS, STRAND_FS), glowP = program(GLOW_VS, GLOW_FS);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.clearColor(0, 0, 0, 1);

  let raf = 0, w = 0, h = 0, dpr = 1, cap = 1.5, gap = 0, last = 0, slow = 0, hold = still;
  const draw = (now: number) => {
    if (!hold) raf = requestAnimationFrame(draw);
    if (!hold && gap && now - last < gap) return;
    slow = now - last > 45 + gap ? slow + 1 : Math.max(0, slow - 1);
    last = now;
    if (slow > 10) { slow = 0; if (cap > 1 && dpr > 1) { cap = 1; resize(); } else if (!gap) gap = 66; else { hold = true; cancelAnimationFrame(raf); } }
    const t = still ? 2.4 : now / 1000 + 2.4, narrow = w < 768;
    const scale = narrow ? Math.min(w / 390, h / 760) : Math.min(w / 1440, h / 860);
    gl.viewport(0, 0, canvas.width, canvas.height); gl.clear(gl.COLOR_BUFFER_BIT);
    for (const j of narrow ? NARROW : WIDE) {
      const use = (q: { p: WebGLProgram; u: (n: string) => WebGLUniformLocation | null }) => {
        gl.useProgram(q.p);
        gl.uniform2f(q.u("uRes"), w, h);
        gl.uniform2f(q.u("uPos"), j.x * w + Math.sin(t * 0.23 + j.phase) * 5, j.y * h + Math.sin(t * 0.37 + j.phase) * 8);
        gl.uniform2f(q.u("uDrift"), j.drift[0], j.drift[1]);
        gl.uniform1f(q.u("uR"), j.r * scale); gl.uniform1f(q.u("uT"), t); gl.uniform1f(q.u("uPhase"), j.phase);
        gl.uniform1f(q.u("uGain"), j.gain); gl.uniform1f(q.u("uRoll"), j.roll + Math.sin(t * 0.31 + j.phase) * 0.05); gl.uniform1f(q.u("uPitch"), j.pitch);
      };
      const attr = (p: WebGLProgram, name: string, size: number, stride: number, offset: number) => {
        const l = gl.getAttribLocation(p, name); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, stride, offset);
      };
      use(glowP); gl.bindBuffer(gl.ARRAY_BUFFER, quad); attr(glowP.p, "a", 2, 0, 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      use(strandP); gl.uniform1f(strandP.u("uPx"), Math.max(1 / dpr, scale));
      gl.bindBuffer(gl.ARRAY_BUFFER, strands.v); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, strands.i);
      attr(strandP.p, "a", 4, 32, 0); attr(strandP.p, "b", 4, 32, 16); gl.drawElements(gl.TRIANGLES, si.length, gl.UNSIGNED_SHORT, 0);
      use(bellP); gl.bindBuffer(gl.ARRAY_BUFFER, bells.v); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, bells.i); attr(bellP.p, "a", 2, 0, 0);
      for (const [size, inner] of [[1, 0], [0.86, 1]]) {
        gl.uniform1f(bellP.u("uScale"), size); gl.uniform1f(bellP.u("uInner"), inner); gl.drawElements(gl.TRIANGLES, bi.length, gl.UNSIGNED_SHORT, 0);
      }
    }
  };
  const resize = () => {
    const box = canvas.getBoundingClientRect();
    w = box.width; h = box.height; dpr = Math.min(devicePixelRatio || 1, cap);
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    if (hold) draw(last);
  };
  resize(); addEventListener("resize", resize);
  if (!hold) raf = requestAnimationFrame(draw);
  return () => { cancelAnimationFrame(raf); removeEventListener("resize", resize); };
}
```

## Grid
- **Layout:** four 1px vertical lines at 12.6 %, 37.5 %, 61.9 % and 86.2 % of the width, two 1px horizontal lines at 32.7 % and 71.4 % of the height, all white at 4 %.
- **Style:** an 11px plus sign (two 1px strokes, white at 70 %) on every crossing except the top-left one, which would sit behind the headline. Below 768px only the upper row shows.
- **Motion:** vertical lines grow from the top over 1200ms at 600, 700, 800, 900ms; horizontal lines grow from the left over 1200ms at 800 and 950ms; plus signs scale from 0.85 over 700ms, starting at 1000ms, 80ms apart.

## Headline
- **Layout:** `absolute left-[35px] top-[178px]`; below 768px left 20px, top 112px.
- **Content:** h1 in three fixed lines "Wealth that / moves like / water.", Manrope 400, 68px, line-height 1, tracking −0.03em, white. 36px below 768px, 88px from 1800px.
- **Motion:** rises 18px over 900ms at 400ms.

## Callouts
- **Layout:** shown from 768px wide and 660px tall. Three outlined squares, 100×100px (80px below 1024px), 1px white at 80 %, top-left corners at 60 % / 27 %, 32 % / 58 % and 50 % / 63 %. Leader lines are 1px white at 25 %, drawn in one SVG with percent coordinates: (40,14)→(52,14)→(60,27); (32,58)→(20,74)→(6,74); (78,53)→(63,53)→(50,63).
- **Content:** each has a `tag` title and, 4px below, a 12px / 15px balanced line in white at 62 %, at most 176px wide:
  - "[ The bell ]" / "Cash you can reach within a day." at left 26 %, top 11 %.
  - "[ The tentacles ]" / "Small positions, trailing across 40 markets." at left 6 %, top 74 % + 12px.
  - "[ The pulse ]" / "Four rebalances a year, on dates you know." at left 78.6 %, top 53 % − 8px.
- **Motion:** leader segments fade in at 1200, 1400, 1500, 1700, 1800, 2000ms; squares scale from 0.85 at 1500, 1800, 2100ms; texts slide 20px at 1100, 1400, 1700ms.

## Bottom row
- **Layout:** `absolute inset-x-[35px] bottom-[35px] flex items-end justify-between`. Below 768px it is a column with 20px insets: note card first, then the full-width button.
- **Content:**
  - Button "Open a private account": 40px tall (44px below 768px), 20px side padding, radius 0, black `tag` text with 0.025em tracking on #AFDDFF, lucide `Waves 16` before it; hover → #C8E8FF in 200ms.
  - Note card, 280px wide (full width below 768px): a badge (black `tag` text on #AFDDFF, padding 2px 6px), 10px below it a black card with a 1px #AFDDFF outline and a 30px cut at the bottom-left corner (`.notch`), 20px padding, 13px / 18px white text, 18px gap, then a 13px #AFDDFF link with lucide `ArrowUpRight 14` and an underline on hover.
  - Four notes stacked in one grid cell, one visible at a time:
    1. Reserves: "Reserves first" / "We keep three years of your spending in cash and short bonds, so a bad market never forces a sale." / "Read the reserve policy"
    2. Holdings: "Spread thin on purpose" / "Your money sits in 40 markets at once. No single position is ever larger than 4% of the whole." / "See a sample portfolio"
    3. Rhythm: "Four beats a year" / "We rebalance in March, June, September and December, then leave everything alone in between." / "View the 2027 calendar"
    4. Partners: "Two people, by name" / "Every family gets two partners who know the whole picture, and both of their direct phone numbers." / "Meet the partners"
- **Motion:** the button rises 18px over 900ms at 900ms; the card slides 20px from the right over 800ms at 1100ms.

## Interaction
- Nav item click: the matching note fades to opacity 1 and the current one to 0 over 300ms. Hidden notes carry the `inert` attribute.
- No pointer parallax, no custom cursor, no scroll effects.

## Language (EN / 中文)
- Default English. The choice is stored in `localStorage.lang` inside try / catch, and `<html lang>` switches between `en` and `zh-CN`. Switching never replays entrances.
- Every string goes through `t(s) => lang === "zh" ? ZH[s] ?? s : s`. "NETTLE" stays in English. Chinese headline: line-height 1.16, tracking 0, Noto Sans SC 400.
- The dictionary must be exactly this:
```json
{
  "Nettle · Private Treasury": "Nettle · 私人财库",
  "Treasury": "私人财库",
  "Reserves": "储备",
  "Holdings": "持仓",
  "Rhythm": "节奏",
  "Partners": "合伙人",
  "Ledger 7719": "账簿 7719",
  "[ Synced ]": "[ 已同步 ]",
  "Tier:": "级别：",
  "Harbour": "港湾",
  "Language": "语言",
  "Sections": "栏目",
  "Open menu": "打开菜单",
  "Close menu": "关闭菜单",
  "Menu": "菜单",
  "Wealth that": "让财富",
  "moves like": "像水一样",
  "water.": "流动。",
  "[ The bell ]": "[ 伞盖 ]",
  "Cash you can reach within a day.": "一天之内就能动用的现金。",
  "[ The tentacles ]": "[ 触手 ]",
  "Small positions, trailing across 40 markets.": "分散在四十个市场的小额持仓。",
  "[ The pulse ]": "[ 搏动 ]",
  "Four rebalances a year, on dates you know.": "每年调仓四次，日期早知道。",
  "Open a private account": "开设私人账户",
  "Reserves first": "储备先行",
  "We keep three years of your spending in cash and short bonds, so a bad market never forces a sale.": "我们把你三年的开销放在现金和短期债券里，行情再差，也不必被迫卖出。",
  "Read the reserve policy": "查看储备规则",
  "Spread thin on purpose": "有意分散",
  "Your money sits in 40 markets at once. No single position is ever larger than 4% of the whole.": "你的资金同时分布在四十个市场，任何一笔持仓都不超过总额的 4%。",
  "See a sample portfolio": "查看示例组合",
  "Four beats a year": "一年四拍",
  "We rebalance in March, June, September and December, then leave everything alone in between.": "我们只在三月、六月、九月和十二月调仓，其余时间一概不动。",
  "View the 2027 calendar": "查看 2027 年日历",
  "Two people, by name": "两位专人",
  "Every family gets two partners who know the whole picture, and both of their direct phone numbers.": "每个家庭都有两位了解全局的合伙人，两人的直线电话都会交给你。",
  "Meet the partners": "认识合伙人",
  "Three glowing jellyfish drifting through black water": "三只发光的水母在黑色的水中漂游"
}
```

## Load
- All entrances use `cubic-bezier(.16, 1, .3, 1)`, run once, and are finished 2.8s after load: canvas fade 0ms, wordmark 200ms, headline 400ms, grid 600ms, button 900ms, callouts and card 1100ms, last square 2100ms.

## Responsive
- At 390×844: wordmark, language switch and menu button in an 80px bar; headline 36px at the top left; jellyfish between headline and card; note card and full-width button at the bottom; callouts hidden.
- At 1920×1080 the jellyfish grow by S = 1.26 and the headline is 88px; type in labels stays 13px.

## Reduced motion / fallback
- With `prefers-reduced-motion`: one still frame of the jellyfish at t = 2.4s, no entrances, all text visible at once.
- Without WebGL the canvas stays black and every text remains readable.

## Design constraints
- Use only #000000, #FFFFFF, #AFDDFF and #C8E8FF on the page itself. No second accent.
- No box-shadows and no CSS gradients. Glow exists only inside the canvas.
- Corners are square everywhere; the only radius is 3px on the "Harbour" chip.
- Only font weight 400 for text; no bold headline.
- Do not add sections, logos, badges or statistics that are not listed above.

## Acceptance check (1440×900 and 390×844)
- One screen with no scrollbar; three jellyfish form a diagonal cluster in the middle, the largest near the top.
- Each leader line ends exactly at the top-left corner of its square.
- The bells contract and release about every 4 seconds while tentacles trail to the lower left.
- Clicking "02. Holdings" swaps the card to "Spread thin on purpose" without moving the layout.
- On the phone the headline does not overlap a jellyfish and the button spans the full width.
- 中文 changes every string except NETTLE.
- Content: no real brands, logos or domains.
