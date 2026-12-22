/* index.css
@import url("https://fonts.googleapis.com/css2?family=Manrope:wght@400;500&family=Noto+Sans+SC:wght@400;500&display=swap");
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
*/
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { MotionConfig, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Landmark, Menu, Waves, X } from "lucide-react";

const ZH: Record<string, string> = {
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
};

type Lang = "en" | "zh";
const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
const useT = () => {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
};

const VIEWS = [
  { nav: "Reserves", badge: "Reserves first", text: "We keep three years of your spending in cash and short bonds, so a bad market never forces a sale.", link: "Read the reserve policy" },
  { nav: "Holdings", badge: "Spread thin on purpose", text: "Your money sits in 40 markets at once. No single position is ever larger than 4% of the whole.", link: "See a sample portfolio" },
  { nav: "Rhythm", badge: "Four beats a year", text: "We rebalance in March, June, September and December, then leave everything alone in between.", link: "View the 2027 calendar" },
  { nav: "Partners", badge: "Two people, by name", text: "Every family gets two partners who know the whole picture, and both of their direct phone numbers.", link: "Meet the partners" },
];
const HEADLINE = ["Wealth that", "moves like", "water."];
const COLUMNS = [12.6, 37.5, 61.9, 86.2];
const ROWS = [32.7, 71.4];
const CALLOUTS = [
  { title: "[ The bell ]", text: "Cash you can reach within a day.", at: "left-[26%] top-[11%]", from: -20, delay: 1.1 },
  { title: "[ The tentacles ]", text: "Small positions, trailing across 40 markets.", at: "left-[6%] top-[calc(74%+12px)]", from: -20, delay: 1.4 },
  { title: "[ The pulse ]", text: "Four rebalances a year, on dates you know.", at: "left-[78.6%] top-[calc(53%-8px)]", from: 20, delay: 1.7 },
];
const RETICLES = [{ left: 60, top: 27, delay: 1.5 }, { left: 32, top: 58, delay: 1.8 }, { left: 50, top: 63, delay: 2.1 }];
const LEADERS: [number, number, number, number, number][] = [
  [40, 14, 52, 14, 1.2], [52, 14, 60, 27, 1.4], [32, 58, 20, 74, 1.5], [20, 74, 6, 74, 1.7], [78, 53, 63, 53, 1.8], [63, 53, 50, 63, 2],
];
const EASE = [0.16, 1, 0.3, 1] as const;
const enter = (from: { x?: number; y?: number; scale?: number }, delay: number, duration = 0.8) => ({
  initial: { opacity: 0, ...from }, animate: { opacity: 1, x: 0, y: 0, scale: 1 }, transition: { duration, delay, ease: EASE },
});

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

function Jellyfish() {
  const ref = useRef<HTMLCanvasElement>(null);
  const still = useReducedMotion() ?? false;
  const t = useT();
  useEffect(() => (ref.current ? startJellies(ref.current, still) : undefined), [still]);
  return (
    <motion.div {...enter({}, 0)} className="absolute inset-0">
      <canvas ref={ref} role="img" aria-label={t("Three glowing jellyfish drifting through black water")} className="block h-full w-full" />
    </motion.div>
  );
}

function Grid() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {COLUMNS.map((x, i) => (
        <motion.div key={x} initial={{ opacity: 0, scaleY: 0 }} animate={{ opacity: 1, scaleY: 1 }} transition={{ duration: 1.2, delay: 0.6 + i * 0.1, ease: EASE }}
          className="absolute top-0 h-full w-px origin-top bg-white/[0.04]" style={{ left: `${x}%` }} />
      ))}
      {ROWS.map((y, i) => (
        <motion.div key={y} initial={{ opacity: 0, scaleX: 0 }} animate={{ opacity: 1, scaleX: 1 }} transition={{ duration: 1.2, delay: 0.8 + i * 0.15, ease: EASE }}
          className="absolute left-0 h-px w-full origin-left bg-white/[0.04]" style={{ top: `${y}%` }} />
      ))}
      {ROWS.flatMap((y, r) => COLUMNS.map((x, c) => (r === 0 && c === 0 ? null : (
        <motion.div key={`${x}-${y}`} {...enter({ scale: 0.85 }, 1 + (r * 4 + c) * 0.08, 0.7)} className={`absolute ${r === 1 ? "hidden md:block" : ""}`} style={{ left: `${x}%`, top: `${y}%` }}>
          <i className="absolute -left-[5px] top-0 h-px w-[11px] bg-white/70" />
          <i className="absolute -top-[5px] left-0 h-[11px] w-px bg-white/70" />
        </motion.div>
      ))))}
    </div>
  );
}

function LangSwitch() {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  const cls = "h-10 px-1.5 text-[13px] leading-[15.6px] text-white/[0.62] transition-colors duration-200 hover:text-accent aria-pressed:text-white";
  return (
    <div role="group" aria-label={t("Language")} className="flex items-center">
      <button type="button" data-lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")} className={cls}>EN</button>
      <span aria-hidden="true" className="text-[13px] text-white/[0.62]">/</span>
      <button type="button" data-lang="zh" aria-pressed={lang === "zh"} onClick={() => setLang("zh")} className={cls}>中文</button>
    </div>
  );
}

function Status() {
  const t = useT();
  return (
    <>
      <Landmark size={15} strokeWidth={1.5} aria-hidden="true" />
      <span className="tag">{t("Ledger 7719")}</span>
      <span className="tag text-accent">{t("[ Synced ]")}</span>
      <span className="tag ml-5">{t("Tier:")}</span>
      <span className="tag rounded-[3px] bg-accent px-[5px] py-0.5 text-black">{t("Harbour")}</span>
    </>
  );
}

function Nav({ view, setView }: { view: number; setView: (i: number) => void }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);
  return (
    <>
      <nav aria-label={t("Sections")} className="absolute left-0 top-0 z-20 flex h-20 w-full items-center px-5 md:h-[75px] md:px-[35px]">
        <motion.div {...enter({ y: 18 }, 0.2, 0.9)} className="whitespace-nowrap text-[20px] leading-[21px] md:text-[21px]">
          <span>NETTLE</span><span className="text-accent"> // </span><span className="uppercase">{t("Treasury")}</span>
        </motion.div>
        <div className="ml-10 hidden items-center gap-10 lg:flex">
          {VIEWS.map((v, i) => (
            <motion.button key={v.nav} type="button" {...enter({ y: 18 }, 0.35 + i * 0.1, 0.9)} data-view={i} aria-pressed={view === i} onClick={() => setView(i)}
              className="tag flex h-10 items-center gap-[3px] text-white transition-colors duration-200 hover:text-accent aria-pressed:text-accent">
              <span className="text-accent/80">{`0${i + 1}.`}</span><span>{t(v.nav)}</span>
            </motion.button>
          ))}
        </div>
        <motion.div {...enter({ x: 20 }, 0.6)} className="ml-auto flex items-center lg:gap-3">
          <div className="hidden items-center gap-3 min-[1340px]:flex"><Status /></div>
          <LangSwitch />
          <button type="button" aria-label={t("Open menu")} aria-expanded={open} onClick={() => setOpen(true)} className="-mr-2.5 flex size-10 items-center justify-center lg:hidden">
            <Menu size={22} strokeWidth={1.5} />
          </button>
        </motion.div>
      </nav>
      <div role="dialog" aria-modal="true" aria-label={t("Menu")} id="menu" inert={!open}
        className="fixed inset-0 z-50 flex flex-col bg-black/90 px-5 pb-10 pt-24 backdrop-blur-md transition-[opacity,visibility] duration-500 lg:hidden">
        <button type="button" aria-label={t("Close menu")} onClick={() => setOpen(false)} className="absolute right-2.5 top-5 flex size-10 items-center justify-center">
          <X size={22} strokeWidth={1.5} />
        </button>
        <div className="flex flex-col items-start gap-8">
          {VIEWS.map((v, i) => (
            <button key={v.nav} type="button" data-view={i} aria-pressed={view === i} onClick={() => { setView(i); setOpen(false); }}
              className="flex items-center gap-3 text-[28px] uppercase leading-[1.2] tracking-[-0.025em] text-white aria-pressed:text-accent">
              <span className="text-[14px] tracking-normal text-accent/80">{`0${i + 1}.`}</span><span>{t(v.nav)}</span>
            </button>
          ))}
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-10"><Status /></div>
      </div>
    </>
  );
}

function Callouts() {
  const t = useT();
  return (
    <div className="callouts pointer-events-none absolute inset-0 hidden md:block">
      <svg aria-hidden="true" className="absolute inset-0 h-full w-full">
        {LEADERS.map(([x1, y1, x2, y2, delay]) => (
          <motion.line key={delay} {...enter({}, delay)} x1={`${x1}%`} y1={`${y1}%`} x2={`${x2}%`} y2={`${y2}%`} stroke="rgba(255,255,255,0.25)" strokeWidth={1} />
        ))}
      </svg>
      {RETICLES.map((r) => (
        <motion.div key={r.left} aria-hidden="true" {...enter({ scale: 0.85 }, r.delay, 0.7)} className="absolute size-20 border border-white/80 lg:size-[100px]" style={{ left: `${r.left}%`, top: `${r.top}%` }} />
      ))}
      {CALLOUTS.map((c) => (
        <motion.div key={c.title} {...enter({ x: c.from }, c.delay)} className={`absolute max-w-[176px] ${c.at}`}>
          <span className="tag block whitespace-nowrap">{t(c.title)}</span>
          <p className="mt-1 text-balance text-[12px] leading-[15px] text-white/[0.62]">{t(c.text)}</p>
        </motion.div>
      ))}
    </div>
  );
}

function Notes({ view }: { view: number }) {
  const t = useT();
  return (
    <motion.div {...enter({ x: 20 }, 1.1)} id="note" className="grid w-full items-end md:w-[280px]">
      {VIEWS.map((v, i) => (
        <div key={v.nav} data-note={i} inert={view !== i} className="transition-[opacity,visibility] duration-300 [grid-area:1/1]">
          <span className="tag mb-2.5 inline-block bg-accent px-1.5 py-0.5 text-black">{t(v.badge)}</span>
          <div className="notch">
            <div className="p-5">
              <p className="mb-[18px] text-pretty text-[13px] leading-[18px]">{t(v.text)}</p>
              <a href="#note" className="inline-flex items-center gap-1.5 text-[13px] leading-[15.6px] text-accent underline-offset-4 hover:underline">
                <span>{t(v.link)}</span><ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      ))}
    </motion.div>
  );
}

function Hero({ view }: { view: number }) {
  const t = useT();
  return (
    <div className="relative z-10 h-full w-full">
      <Grid />
      <motion.h1 {...enter({ y: 18 }, 0.4, 0.9)} className="headline absolute left-5 top-[112px] md:left-[35px] md:top-[178px]">
        {HEADLINE.map((line) => <span key={line} className="block whitespace-nowrap">{t(line)}</span>)}
      </motion.h1>
      <Callouts />
      <div className="absolute inset-x-5 bottom-5 flex flex-col-reverse items-start justify-between gap-5 md:inset-x-[35px] md:bottom-[35px] md:flex-row md:items-end">
        <motion.button type="button" {...enter({ y: 18 }, 0.9, 0.9)} className="flex h-11 w-full items-center justify-center gap-2.5 bg-accent px-5 text-black transition-colors duration-200 hover:bg-accent-hover md:h-10 md:w-auto">
          <Waves size={16} strokeWidth={1.5} aria-hidden="true" /><span className="tag tracking-[0.025em]">{t("Open a private account")}</span>
        </motion.button>
        <Notes view={view} />
      </div>
    </div>
  );
}

export default function App() {
  const [lang, setLangState] = useState<Lang>(() => {
    try { return localStorage.getItem("lang") === "zh" ? "zh" : "en"; } catch { return "en"; }
  });
  const [view, setView] = useState(0);
  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("lang", l); } catch { /* storage is blocked in sandboxed frames */ }
  };
  useEffect(() => { document.documentElement.lang = lang === "zh" ? "zh-CN" : "en"; }, [lang]);
  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <MotionConfig reducedMotion="user">
        <main className="bg-black font-sans text-white">
          <section className="stage relative w-full overflow-hidden">
            <Jellyfish />
            <Nav view={view} setView={setView} />
            <Hero view={view} />
          </section>
        </main>
      </MotionConfig>
    </LangContext.Provider>
  );
}
