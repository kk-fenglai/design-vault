/* index.css
@import url("https://fonts.googleapis.com/css2?family=Work+Sans:wght@400;500&family=Fragment+Mono&family=Noto+Sans+SC:wght@400;500&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Work Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Fragment Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-cobalt: #044ab3;
  --color-ink: #151515;
  --color-paper: #ffffff;
  --color-signal: #70e3fe;
  --color-steel: #5b5b5b;
  --breakpoint-lg: 1024px;
}
html { background: #044ab3; color: #fff; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
body { background: #044ab3; }
html.lenis, html.lenis body { height: auto; }
.lenis.lenis-smooth { scroll-behavior: auto !important; }


.t-h1 { font-size: 3.9vw; line-height: 1; font-weight: 400; letter-spacing: -0.02em; }
.t-h2 { font-size: 5vw; line-height: 1; font-weight: 400; letter-spacing: -0.02em; }
.t-h2s { font-size: 4.5vw; line-height: 1; font-weight: 400; letter-spacing: -0.02em; }
.t-h2xl { font-size: 6vw; line-height: 1; font-weight: 400; letter-spacing: -0.02em; }
.t-h2m { font-size: 2.875vw; line-height: 1.05; font-weight: 400; letter-spacing: -0.015em; }
.t-h3 { font-size: 2.3vw; line-height: 1.02; font-weight: 400; letter-spacing: -0.015em; }
.t-h3u { font-size: 2.875vw; line-height: 1; font-weight: 400; letter-spacing: -0.015em; }
.t-card { font-size: 1.25vw; line-height: 1.05; font-weight: 400; }
.t-news { font-size: 1.4vw; line-height: 1.12; font-weight: 400; }
.t-body { font-size: 0.95vw; line-height: 1.25; font-weight: 400; }
.t-xs { font-size: 0.8vw; line-height: 1.3; }
.t-nav { font-size: 0.9vw; line-height: 1; }
.t-mono { font-family: "Fragment Mono", "Noto Sans SC", ui-monospace, monospace; font-size: 0.82vw; line-height: 1; letter-spacing: -0.02em; text-transform: uppercase; font-weight: 400; }
.t-chip { font-family: "Fragment Mono", "Noto Sans SC", ui-monospace, monospace; font-size: 0.6vw; line-height: 1; text-transform: uppercase; letter-spacing: 0.02em; }


.nav-panel { display: flex; align-items: center; gap: 2px; padding: 3px; border-radius: 4px; background: var(--panel, rgba(3,45,110,0.75)); -webkit-backdrop-filter: blur(7px); backdrop-filter: blur(7px); transition: background-color .42s cubic-bezier(.22,1,.36,1); }
header[data-tone="ink"] { --panel: #0e0e0e; }
header[data-tone="paper"] { --panel: #044ab3; }
.nav-link { display: flex; align-items: center; height: 2.3vw; padding: 0 1vw; border-radius: 2.2px; color: #fff; transition: background-color .3s ease, color .3s ease; }
.nav-link:hover { background-color: rgba(255,255,255,0.12); }
.nav-link.is-active { background: #fff; color: #044ab3; }
.logo-link { transition: opacity .3s ease; }
.logo-link:hover { opacity: .8; }
header[data-tone="paper"] .logo-link { color: #044ab3; }


.btn { display: flex; width: fit-content; align-items: center; justify-content: space-between; gap: 2.2vw; height: 3.125vw; padding: 0 0.18vw 0 0.95vw; border-radius: 2.5px; background: #fff; color: #044ab3; font-size: 0.95vw; font-weight: 500; transition: background-color .42s cubic-bezier(.22,1,.36,1); }
.btn:hover { background-color: #e6edf8; }
.btn-blue { background: #044ab3; color: #fff; }
.btn-blue:hover { background-color: #0a3f94; }
.btn-label { padding-right: 0.4vw; white-space: nowrap; }
.btn-arrow { position: relative; display: grid; place-items: center; width: 2.8vw; height: 2.8vw; border-radius: 2px; background: #044ab3; color: #fff; overflow: hidden; flex: none; }
.btn-blue .btn-arrow { background: #fff; color: #044ab3; }
.btn-nav { display: inline-flex; align-items: center; gap: 0.9vw; height: 2.3vw; padding: 0 0.15vw 0 0.6vw; border-radius: 2.2px; background: #fff; color: #044ab3; font-size: 0.82vw; font-weight: 500; transition: background-color .42s cubic-bezier(.22,1,.36,1); }
.btn-nav:hover { background-color: #e6edf8; }
.btn-nav .btn-arrow { width: 1.8vw; height: 1.8vw; }
.arrow-a, .arrow-b { position: absolute; inset: 0; display: grid; place-items: center; transition: transform .45s cubic-bezier(.22,1,.36,1); }
.arrow-b { transform: translate(-110%, 110%); }
.btn:hover .arrow-a, .btn-nav:hover .arrow-a, .card:hover .arrow-a { transform: translate(110%, -110%); }
.btn:hover .arrow-b, .btn-nav:hover .arrow-b, .card:hover .arrow-b { transform: none; }
.arrow-a svg, .arrow-b svg { width: 42%; height: 42%; }


.lang-btn { font-family: "Fragment Mono", "Noto Sans SC", monospace; font-size: 0.78vw; padding: 0 0.45vw; height: 2.3vw; color: rgba(255,255,255,0.55); transition: color .3s ease; }
.lang-btn[aria-pressed="true"] { color: #fff; }
.lang-btn:hover { color: #fff; }


.partner { display: grid; place-items: center; height: 9.24vw; border-radius: 4px; background-color: rgba(241,241,241,0.15); transition: background-color .4s ease; }
.partner:hover { background-color: rgba(241,241,241,0.07); }
.partner img { width: 80%; height: 70%; object-fit: contain; }


.card { position: absolute; display: flex; flex-direction: column; border-radius: 5.4px; background: #044ab3; padding: 1.2vw; color: #fff; }
.card .btn-arrow { width: 2.5vw; height: 2.5vw; background: #fff; color: #044ab3; }
.chip { display: inline-flex; align-items: center; height: 1.4vw; padding: 0 0.45vw; border-radius: 2px; background: rgba(255,255,255,0.25); }


.news-card { display: flex; flex-direction: column; gap: 0.95vw; padding: 1vw; background: rgba(4,74,179,0.08); color: #044ab3; transition: background-color .4s ease; }
.news-card:hover { background-color: rgba(4,74,179,0.14); }
.news-tag { display: inline-flex; align-items: center; height: 1.65vw; padding: 0 0.55vw; background: rgba(4,74,179,0.1); font-size: 0.78vw; }


.sq { display: inline-block; width: 5px; height: 5px; background: currentColor; flex: none; }


.cubes { position: absolute; left: 0; right: 0; top: 0; height: 0; z-index: 5; pointer-events: none; }
.cubes-grid { position: absolute; left: 0; right: 0; top: calc(var(--up) * -4vw); display: grid; grid-template-columns: repeat(25, minmax(0, 1fr)); }
.cubes-grid i { display: block; aspect-ratio: 1 / 1; }


.orb-spin { transform-origin: 0 0; animation: orb-spin 120s linear infinite; }
@keyframes orb-spin { to { transform: rotate(360deg); } }
.flicker { animation: flicker 1.2s ease-in-out infinite; }
@keyframes flicker { 0%, 100% { opacity: .35; } 40% { opacity: .9; } 55% { opacity: .2; } 70% { opacity: .75; } }


.line-mask { display: block; overflow: hidden; padding-bottom: 0.08em; }
.line-in { display: block; transform: translateY(105%); animation: line-up .95s cubic-bezier(.16,1,.3,1) forwards; }
@keyframes line-up { to { transform: none; } }
.fade-in { opacity: 0; animation: fade-up .62s cubic-bezier(.22,1,.36,1) .45s forwards; }
@keyframes fade-up { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }


.reveal { opacity: 0; transform: translateY(40px); transition: opacity .62s cubic-bezier(.22,1,.36,1), transform .62s cubic-bezier(.22,1,.36,1); }
.reveal.in { opacity: 1; transform: none; }
.flow path { stroke-dasharray: 1; stroke-dashoffset: 1; opacity: 0; transition: stroke-dashoffset 1.8s cubic-bezier(.22,1,.36,1), opacity .6s ease; }
.flow.in path { stroke-dashoffset: 0; opacity: 1; }


.m-menu { clip-path: inset(0 0 100% 0); transition: clip-path .5s cubic-bezier(.22,1,.36,1); }
.m-menu.open { clip-path: inset(0 0 0 0); }

@media (max-width: 1023px) {
  .t-h1 { font-size: 8.4vw; }
  .line-mask, .line-in { display: inline; }
  .line-in { transform: none; opacity: 0; animation: fade-up .62s cubic-bezier(.22,1,.36,1) forwards; }
  html[lang="zh-CN"] .line-mask, html[lang="zh-CN"] .line-in { display: block; }
  .t-h2 { font-size: 8.5vw; line-height: 1.08; }
  .t-h2s { font-size: 10vw; line-height: 1.05; }
  .t-h2xl { font-size: 15vw; }
  .t-h2m { font-size: 8vw; }
  .t-h3 { font-size: 6.5vw; line-height: 1.08; }
  .t-h3u { font-size: 7.5vw; line-height: 1.05; }
  .t-card { font-size: 5vw; }
  .t-news { font-size: 5.2vw; }
  .t-body { font-size: 3.6vw; line-height: 1.3; }
  .t-xs { font-size: 3.2vw; }
  .t-mono { font-size: 3.2vw; }
  .t-chip { font-size: 2.4vw; }
  .btn { height: 48px; width: 100%; font-size: 14px; padding: 0 4px 0 16px; }
  .btn-arrow { width: 40px; height: 40px; }
  .card { position: relative; padding: 16px; }
  .card .btn-arrow { width: 36px; height: 36px; }
  .chip { height: 18px; padding: 0 6px; }
  .partner { height: 24vw; }
  .news-card { gap: 12px; padding: 12px; }
  .news-tag { height: 22px; padding: 0 8px; font-size: 11px; }
  .lang-btn { font-size: 12px; height: 28px; padding: 0 6px; }
}

html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .t-h1, html[lang="zh-CN"] .t-h2, html[lang="zh-CN"] .t-h2s, html[lang="zh-CN"] .t-h2xl, html[lang="zh-CN"] .t-h2m, html[lang="zh-CN"] .t-h3, html[lang="zh-CN"] .t-h3u { line-height: 1.3; }
html[lang="zh-CN"] .t-mono { letter-spacing: 0.04em; }
html[lang="zh-CN"] .t-h1, html[lang="zh-CN"] .t-h2, html[lang="zh-CN"] .t-h2s, html[lang="zh-CN"] .t-h2xl, html[lang="zh-CN"] .t-h2m, html[lang="zh-CN"] .t-h3, html[lang="zh-CN"] .t-h3u { letter-spacing: 0; }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
  .reveal, .fade-in { opacity: 1; transform: none; }
  .line-in { transform: none; }
  .flow path { stroke-dashoffset: 0; opacity: 1; }
}
*/

import { createContext, useContext, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Lenis from "lenis";

// ---------- line-art generator: every drawing on the page is produced here (no image files) ----------
function rng(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const svgUri = (s: string) => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(s);

// hero orb: 220 curved spokes from the centre + 120 rim dots (viewBox -300 -300 600 600)
function orbMarkup() {
  const r = rng(7), R = 270, N = 220;
  let paths = "";
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2 + r() * 0.05;
    const x = Math.cos(a) * R, y = Math.sin(a) * R;
    const bend = r() * 1.4 - 0.7;
    const ca = a + bend, cr = R * (0.35 + r() * 0.35);
    paths += `<path d="M0 0 Q${(Math.cos(ca) * cr).toFixed(1)} ${(Math.sin(ca) * cr).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}"/>`;
  }
  let dots = "";
  for (let i = 0; i < 120; i++) {
    const a = (i / 120) * Math.PI * 2;
    dots += `<circle cx="${(Math.cos(a) * (R + 6)).toFixed(1)}" cy="${(Math.sin(a) * (R + 6)).toFixed(1)}" r="${(1.5 + r() * 1.4).toFixed(2)}"/>`;
  }
  return `<g class="orb-spin"><g fill="none" stroke="#fff" stroke-opacity=".42" stroke-width=".6">${paths}</g><g fill="#fff">${dots}</g><circle r="2.4" fill="#fff"/></g>`;
}

// double-line circuit flows with 18px rounded corners
type Pt = [number, number];
function rounded(pts: Pt[], rad: number) {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [px, py] = pts[i - 1], [x, y] = pts[i], [nx, ny] = pts[i + 1];
    const r1 = Math.min(rad, Math.hypot(x - px, y - py) / 2, Math.hypot(nx - x, ny - y) / 2);
    const ax = x - Math.sign(x - px) * r1, ay = y - Math.sign(y - py) * r1;
    const bx = x + Math.sign(nx - x) * r1, by = y + Math.sign(ny - y) * r1;
    d += ` L${ax} ${ay} Q${x} ${y} ${bx} ${by}`;
  }
  const l = pts[pts.length - 1];
  return d + ` L${l[0]} ${l[1]}`;
}
const FLOWS: Record<string, { color: string; lines: Pt[][] }> = {
  foundation: { color: "#fff", lines: [[[1480, 205], [1330, 205], [1330, 465], [720, 465], [720, 650], [480, 650], [480, 930], [60, 930], [-40, 930]]] },
  cases: { color: "#fff", lines: [[[-40, 150], [215, 150], [215, 420], [790, 420], [790, 640], [1010, 640], [1010, 960], [1480, 960]], [[1480, 1060], [990, 1060], [990, 1240], [300, 1240], [300, 1380]]] },
  cta: { color: "#044ab3", lines: [[[-40, 330], [200, 330], [200, 480], [430, 480], [430, 680], [905, 680], [905, 575], [1135, 575], [1135, 840], [1480, 840]], [[-40, 560], [290, 560], [290, 1180]], [[515, 1180], [515, 715], [900, 715], [900, 1180]]] },
};
function flowMarkup(name: string, labels?: [string, number, number][]) {
  const f = FLOWS[name];
  let out = "";
  f.lines.forEach((pts) => {
    out += `<path pathLength="1" d="${rounded(pts, 18)}" stroke="${f.color}" stroke-opacity=".55" stroke-width="1"/>`;
    out += `<path pathLength="1" d="${rounded(pts.map(([x, y]) => [x + 20, y + 16] as Pt), 18)}" stroke="${f.color}" stroke-opacity=".28" stroke-width="1"/>`;
  });
  if (labels) {
    out += `<g font-family="Fragment Mono, Noto Sans SC, monospace" font-size="10.5" letter-spacing=".08em" fill="${f.color}">`;
    labels.forEach(([t, x, y]) => (out += `<text x="${x}" y="${y}">${t.replace(/&/g, "&amp;")}</text>`));
    out += `</g>`;
  }
  return out;
}

// pixel seam between two sections: 25 columns of square cells.
// rows above the seam get cells in the colour of the section below (denser near the seam),
// rows below the seam get cells in the colour of the section above (sparser away from it); ~5% signal cyan
function cubeCells(up: number, down: number, above: string, below: string, seed: number) {
  const r = rng(seed), cells: string[] = [];
  for (let y = 0; y < up + down; y++) for (let x = 0; x < 25; x++) {
    const v = r();
    const p = y < up ? (y + 1) / (up + 1) : (up + down - y) / (down + 2);
    const fill = y < up ? above : below;
    cells.push(v > 0.95 ? "#70e3fe" : v < p * 0.85 ? fill : "transparent");
  }
  return cells;
}

// partner wordmarks, circuit chips, towers and news drawings
function buildArt() {
  const ART: Record<string, string> = {
    "logo-0": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100"><text x="100" y="62" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="34" fill="#fff" letter-spacing="1">TORVA</text></svg>`,
    "logo-1": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100"><g stroke="#fff" fill="none" stroke-width="1"><path d="M70 40 L100 22 L130 40 M85 31 L115 31"/><circle cx="70" cy="40" r="2" fill="#fff"/><circle cx="100" cy="22" r="2" fill="#fff"/><circle cx="130" cy="40" r="2" fill="#fff"/></g><text x="100" y="64" text-anchor="middle" font-family="Georgia, serif" font-size="17" fill="#fff" letter-spacing="1">HALDEN</text><text x="100" y="78" text-anchor="middle" font-family="Georgia, serif" font-size="7" fill="#fff" letter-spacing="2">LEDGER SOCIETY</text></svg>`,
    "logo-2": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100"><g fill="#fff"><rect x="34" y="38" width="22" height="5"/><rect x="34" y="47" width="22" height="5" opacity=".7"/><rect x="34" y="56" width="22" height="5" opacity=".45"/></g><text x="64" y="60" font-family="Arial, sans-serif" font-size="26" fill="#fff">strata</text></svg>`,
    "logo-3": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100"><text x="100" y="58" text-anchor="middle" font-family="Courier New, monospace" font-size="20" fill="#fff" letter-spacing="3">PELLAM/LABS</text></svg>`,
    "logo-4": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100"><g stroke="#fff" stroke-width="3"><path d="M84 18v26M94 18v26M104 18v26M114 18v26"/><path d="M78 16h42M78 46h42" stroke-width="2"/></g><text x="100" y="66" text-anchor="middle" font-family="Georgia, serif" font-size="13" fill="#fff" letter-spacing="2">OSTROM CAPITAL</text></svg>`,
    "logo-5": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100"><text x="100" y="60" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="24" fill="#fff">Ledger Guild</text></svg>`,
    "logo-6": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100"><g stroke="#fff" fill="none" stroke-width="1"><path d="M60 42 L80 30 L100 38 L120 26 L140 42"/></g><text x="100" y="62" text-anchor="middle" font-family="Georgia, serif" font-size="16" fill="#fff" letter-spacing="5">WEXFORD</text><text x="100" y="74" text-anchor="middle" font-family="Arial, sans-serif" font-size="6" fill="#fff" letter-spacing="2">CHAIN SOCIETY</text></svg>`,
    "logo-7": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100"><text x="40" y="60" font-family="Arial, sans-serif" font-weight="700" font-size="28" fill="#fff">silvan</text><g fill="#fff"><circle cx="134" cy="38" r="2.4"/><circle cx="142" cy="34" r="2.4"/><circle cx="142" cy="43" r="2.4"/><circle cx="150" cy="38" r="2.4"/></g><text x="41" y="72" font-family="Arial, sans-serif" font-size="7" fill="#fff" letter-spacing="1.5">PARTNERS</text></svg>`,
  };
  // circuit chips (viewBox 300×220, white 1.2px strokes)
  const chip = (body: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 220"><g stroke="#fff" fill="none" stroke-width="1.2" stroke-opacity=".9">${body}</g></svg>`;
  let a = `<rect x="115" y="75" width="70" height="70"/>`;
  for (let i = 0; i < 6; i++) { const o = 85 + i * 10; a += `<path d="M${o} 0 v40 h${(i - 2.5) * 6} v35"/><path d="M${o} 220 v-40 h${(2.5 - i) * 6} v-35"/><path d="M0 ${o - 5} h40 v${(i - 2.5) * 4} h75"/><path d="M300 ${o - 5} h-40 v${(2.5 - i) * 4} h-75"/>`; }
  ART["chip-0"] = chip(a);
  let b = ""; for (let i = 0; i < 5; i++) { const o = i * 7; b += `<rect x="${60 + o}" y="${40 + o}" width="${170 - o * 2}" height="${130 - o * 2}" rx="${8 - i}"/>`; }
  b += `<path d="M0 95 h60 M0 102 h60 M0 109 h60 M240 80 h60 M240 87 h60"/><rect x="40" y="88" width="14" height="14"/><rect x="226" y="40" width="14" height="14"/><rect x="226" y="150" width="14" height="14"/><rect x="128" y="160" width="14" height="14"/>`;
  ART["chip-1"] = chip(b);
  let c = ""; for (let i = 0; i < 8; i++) { const o = i * 6; c += `<rect x="${100 + o}" y="${40 + o}" width="${140 - o * 2}" height="${140 - o * 2}"/>`; }
  c += `<path d="M0 102 h100 M0 108 h100 M0 114 h100"/>`;
  ART["chip-2"] = chip(c);
  let d = ""; for (let i = 0; i < 4; i++) { const o = i * 7; d += `<path d="M${110 + o} 0 v50 h${70 - o * 2} v60 h${-60 + o} v50 h${70 - o} v60"/>`; }
  d += `<rect x="128" y="95" width="30" height="30"/><rect x="176" y="180" width="26" height="26"/>`;
  ART["chip-3"] = chip(d);
  let e = `<rect x="60" y="30" width="80" height="80"/><rect x="74" y="44" width="40" height="40"/><path d="M60 64 h80 M100 30 v80"/><rect x="110" y="80" width="120" height="110"/><rect x="140" y="105" width="65" height="65"/><path d="M110 120 h120 M165 80 v110 M135 80 v30 M190 80 v25"/>`;
  for (let i = 0; i < 4; i++) e += `<path d="M${140 + i * 8} ${64 + i * 6} H${200 + i * 8} V${80}"/><path d="M${240 + i * 7} 90 V${200 + i * 4} H${130}"/>`;
  ART["chip-4"] = chip(e);
  let f = ""; for (let i = 0; i < 5; i++) { const o = i * 9; f += `<path d="M20 ${150 + o} H${120 - o} V${90 - o} H${190 - o} V${40 - o * 0.3} H300"/><path d="M60 ${130 + o} H${150 - o} V${70 + o * 0.2} H300"/>`; }
  ART["chip-5"] = chip(f);
  let g = ""; for (let i = 0; i < 4; i++) { const o = i * 7; g += `<path d="M0 ${70 + o} H${110 - o} V${30 + o} H${230 + o} V${70 + o} H300"/><path d="M0 ${150 + o} H${100 + o} V${110 + o} H${200 - o} V${80 + o} H300"/>`; }
  ART["chip-6"] = chip(g);
  // towers and news drawings: solid #044ab3 panel + white 1.2px strokes
  const panel = (w: number, h: number, body: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="#044ab3"/><g stroke="#fff" fill="none" stroke-width="1.2" stroke-opacity=".85">${body}</g></svg>`;
  let t = "";
  ([[120, 340, 750, -60], [380, 300, 610, 20], [600, 280, 900, -40]] as number[][]).forEach(([x, w, , lean], k) => {
    const topY = 60 + k * 70, x2 = x + w, tl = x + lean + w * 0.25, tr = x2 + lean - w * 0.25;
    t += `<path d="M${x} 750 L${tl} ${topY} L${tr} ${topY} L${x2} 750"/>`;
    for (let i = 1; i < 14; i++) { const q = i / 14; t += `<path d="M${x + (tl - x) * q} ${750 - (750 - topY) * q} L${x2 + (tr - x2) * q} ${750 - (750 - topY) * q}" stroke-opacity=".35"/>`; }
    for (let i = 1; i < 6; i++) { const q = i / 6; t += `<path d="M${x + w * q} 750 L${tl + (tr - tl) * q} ${topY}" stroke-opacity=".3"/>`; }
  });
  ART.towers = panel(900, 750, t);
  const n: string[] = [];
  let s0 = ""; for (let r = 0; r < 4; r++) for (let c2 = 0; c2 < 6; c2++) { const x = 50 + c2 * 70 + (r % 2) * 20, y = 90 + r * 70; s0 += `<path d="M${x} ${y} l40 0 l10 22 l-60 0 z"/><circle cx="${x + 20}" cy="${y - 16}" r="9"/>`; } n.push(s0);
  let s1 = `<path d="M256 380 V120 L246 120 L256 60 L266 120 L256 120"/><path d="M226 380 L246 150 M286 380 L266 150 M236 250 h40 M231 300 h50"/>`; for (let i = 1; i < 6; i++) s1 += `<path d="M${256 - i * 34} ${90 - i * 6} A${i * 40} ${i * 40} 0 0 1 ${256 + i * 34} ${90 - i * 6}" stroke-opacity="${1 - i * 0.15}"/>`; n.push(s1);
  let s2 = ""; for (let i = 0; i < 6; i++) { const y = 70 + i * 50; s2 += `<path d="M40 ${y} H${300 + i * 20} l20 20 l-20 20 H40"/>`; } n.push(s2);
  let s3 = `<circle cx="256" cy="200" r="150"/>`; for (let i = 1; i < 6; i++) s3 += `<ellipse cx="256" cy="200" rx="${i * 26}" ry="150"/><path d="M106 ${200 - 150 + i * 50} H406" />`; n.push(s3);
  let s4 = `<path d="M60 360 H460"/>`; [80, 120, 150, 200, 240, 290, 330].forEach((h, i) => { s4 += `<rect x="${80 + i * 54}" y="${360 - h}" width="36" height="${h}"/>`; }); n.push(s4);
  let s5 = ""; for (let i = 1; i < 9; i++) s5 += `<circle cx="256" cy="200" r="${i * 20}" stroke-opacity="${1 - i * 0.08}"/>`; n.push(s5);
  let s6 = ""; for (let r = 0; r < 4; r++) for (let c2 = 0; c2 < 4 - r; c2++) s6 += `<rect x="${120 + c2 * 70 + r * 35}" y="${300 - r * 64}" width="70" height="64"/>`; n.push(s6);
  n.forEach((body, i) => (ART["news-" + i] = panel(512, 400, body)));
  const out: Record<string, string> = {};
  for (const k in ART) out[k] = svgUri(ART[k]);
  return out;
}
const ART = buildArt();

const ZH: Record<string, string> = {
  "Halyard — Settlement-Grade Rails for the Strata Network": "Halyard — 为 Strata 网络打造的结算级基础设施",
  "Home": "首页",
  "Products": "产品",
  "Partners": "合作伙伴",
  "News": "新闻",
  "Blog": "博客",
  "Careers": "招聘",
  "Company": "公司",
  "Get in Touch": "联系我们",
  "Menu": "菜单",
  "Settlement-Grade Rails": "为 Strata 网络打造",
  "for the Strata Network": "结算级基础设施",
  "Scroll down": "向下滚动",
  "Indexing...": "索引中...",
  "Routing...": "路由中...",
  "Foundation": "基础",
  "Engineered for Regulated Capital": "为受监管资本而生",
  "From minting to final settlement on one programmable stack": "从铸造到最终结算，一套可编程技术栈全部覆盖",
  "Halyard gives regulated institutions a single operating layer on Strata, joining token issuance, safekeeping and trade execution in one stack they can configure. Every module is permissioned by design, so teams set their own approval paths, roles and settlement rules while plugging into the core banking and treasury systems they already run.": "Halyard 为受监管机构在 Strata 上提供统一的运营层，把代币发行、资产托管与交易执行放进同一套可配置的技术栈。每个模块默认带权限控制，团队可以自定审批流程、角色与结算规则，同时接入现有的核心银行和资金系统。",
  "About Us": "关于我们",
  "Backed by market builders": "市场建设者的选择",
  "Our network reaches past the lab. We sponsor open-source tooling, fund research grants and run workshops, hackathons and meetups that bring engineers face to face with live settlement problems, so everything we ship is tested against both peer review and production load.": "我们的合作不止于实验室：赞助开源工具、资助研究课题，举办工作坊、黑客松与线下聚会，让工程师直接面对真实的结算难题。我们交付的每一项能力，都同时经过同行评审和生产负载的检验。",
  "Platform": "平台",
  "Modules": "模块",
  "A full set of configurable modules that let institutions plug into the Strata Network and its guarantees. Together they cover the whole journey of a digital asset, from compliant issuance through servicing, safekeeping and transfer.": "一整套可配置模块，让机构直接接入 Strata 网络及其保障。从合规发行到日常管理、托管与转移，覆盖数字资产的完整生命周期。",
  "Explore Modules": "查看全部模块",
  "Custody": "托管",
  "HL Vault Wallet": "HL Vault 钱包",
  "Self-custody wallet built for institutional desks, with policy controls and multi-party approval.": "为机构交易台打造的自托管钱包，支持策略控制与多方审批。",
  "Issuance": "发行",
  "Compliant issuance engine for creating, servicing and governing digital assets with rules embedded in contract logic.": "合规发行引擎：创建、管理并治理数字资产，规则直接写入合约逻辑。",
  "Yield": "收益",
  "Staking and yield rails that give institutions access to compliant returns across the Strata Network.": "质押与收益通道，让机构在 Strata 网络上获取合规回报。",
  "Settlement": "结算",
  "Confidential Transfer Rails": "保密转账通道",
  "Move digital assets with configurable privacy, selective disclosure and dependable settlement across multi-party workflows.": "以可配置的隐私、选择性披露和可靠结算，在多方流程中转移数字资产。",
  "Contracts": "合约",
  "Smart Contract Engineering": "智能合约开发",
  "Bespoke contract development so institutions can ship applications with audited logic, fine-grained control and tailored rollout.": "定制合约开发，帮助机构上线经过审计、控制精细、按需部署的应用。",
  "Network": "网络",
  "Validator Operations": "验证节点运维",
  "Strata Network infrastructure for institutional validation with steady uptime, hardened operations and fast onboarding.": "面向机构验证的 Strata 网络基础设施：稳定在线、安全运维、快速接入。",
  "Liquidity": "流动性",
  "Swap & Exchange Kit": "兑换与交易套件",
  "Swap infrastructure that lets institutions trade assets with privacy, full audit trails and final settlement.": "兑换基础设施，让机构在保护隐私、全程留痕的前提下完成交易与最终结算。",
  "Made for the systems markets already run on": "为市场正在运行的系统而设计",
  "Halyard lets institutions run digital assets inside governed, auditable environments. From first issuance to final execution, each component is built to slot into the financial systems and processes teams rely on today.": "Halyard 让机构在受治理、可审计的环境中运营数字资产。从首次发行到最终执行，每个组件都能嵌入团队今天依赖的金融系统与流程。",
  "Leading the shift to on-chain operations": "引领机构业务全面上链",
  "Tokenised Securities": "代币化证券",
  "Issue and service digital securities and real-world assets with compliance, permissions and controls enforced in the contract itself. Built for layered ownership, transfer restrictions and multi-jurisdiction rules.": "发行并管理数字证券与现实资产，合规、权限与控制直接在合约中执行。支持多层持有结构、转让限制和跨司法辖区规则。",
  "Treasury Management": "资金管理",
  "Private, secure movement of cash between entities, counterparties and regions. Gives treasury teams command of liquidity, sweeps and settlement with full visibility and reporting.": "在主体、交易对手与地区之间私密、安全地调拨资金。资金团队可以统筹流动性、归集与结算，并获得完整的可见性与报表。",
  "Payroll & Disbursements": "薪酬与付款",
  "Automated payouts of digital assets to staff, suppliers and partners, with scheduled runs, approval chains and reporting tailored to institutional operations.": "按计划向员工、供应商与合作方自动发放数字资产，审批链与报表按机构运营需求定制。",
  "Trading & Clearing": "交易与清算",
  "High-throughput rails for exchange, execution and final clearing. Built for heavy volume with deterministic outcomes, audit trails and integration into existing trading venues.": "面向兑换、执行与最终清算的高吞吐通道。为大交易量而建，结果确定、全程留痕，并能接入现有交易场所。",
  "Latest News": "最新动态",
  "Event": "活动",
  "Inside the largest in-person Strata builders weekend of 2026": "回顾 2026 年规模最大的 Strata 线下开发者周末",
  "Research": "研究",
  "Harborline settles $1.2B in tokenised repo: lessons from the pilot": "Harborline 完成 12 亿美元代币化回购结算：试点复盘",
  "Partnership": "合作",
  "Halyard backs a $40M mobile-money corridor with Kesho Pay": "Halyard 携手 Kesho Pay，支持 4000 万美元移动支付通道",
  "Product": "产品",
  "HL Vault Wallet adds policy-based approvals for treasury desks": "HL Vault 钱包为资金团队上线基于策略的审批",
  "What a year of on-chain collateral taught us about intraday liquidity": "链上抵押品运行一年，我们对日内流动性的新认识",
  "Halyard engineers host a validator workshop for university labs": "Halyard 工程师为高校实验室举办验证节点工作坊",
  "Opening our Singapore engineering office": "新加坡工程中心正式启用",
  "SAFEKEEPING": "托管",
  "MINTING": "铸造",
  "EXECUTION": "执行",
  "CLEARING & VALIDATION": "清算与验证",
  "Let's talk": "开始合作",
  "Ship on Strata with Halyard": "与 Halyard 一起在 Strata 上线",
  "One operating layer for institutions working at scale. Our engineers sit alongside partner teams to deliver solutions shaped around live financial systems.": "为规模化运营的机构准备的统一运营层。我们的工程师与合作方团队并肩工作，交付贴合真实金融系统的方案。",
  "Speak with": "与 Halyard",
  "the Halyard team": "团队聊聊",
  "Subscribe": "订阅",
  "Docs": "文档",
  "Media": "媒体",
  "Social": "社交媒体",
  "LinkedIn, Halyard": "领英 · Halyard",
  "X, Halyard": "X · Halyard",
  "X, HL Vault": "X · HL Vault",
  "All rights reserved.": "保留所有权利。",
  "©2026 Halyard": "©2026 Halyard",
  "Privacy Policy": "隐私政策",
  "Terms of Use": "使用条款",
  "Cookie Settings": "Cookie 设置",
  "Halyard home": "Halyard 首页",
  "Primary": "主导航",
  "Language": "语言",
  "Circuit drawing of a processor core": "处理器核心的电路线稿",
  "Circuit drawing of nested traces with nodes": "带节点的嵌套走线电路线稿",
  "Circuit drawing of concentric squares": "同心方框电路线稿",
  "Circuit drawing of a routed bus with a gate": "带门节点的总线走线线稿",
  "Circuit drawing of overlapping register blocks": "重叠寄存器块的电路线稿",
  "Circuit drawing of stepped trace bundles": "阶梯状走线束线稿",
  "Circuit drawing of two crossing trace bundles": "两组交错走线束线稿",
  "Line drawing of three office towers seen from below": "仰视三座写字楼的线稿",
  "Line drawing of a room full of laptops": "满屋笔记本电脑的线稿",
  "Line drawing of a tower sending signal rings": "发射信号波纹的高塔线稿",
  "Line drawing of arrows crossing a corridor": "箭头穿过通道的线稿",
  "Line drawing of a globe with meridians": "带经线的地球线稿",
  "Line drawing of a rising bar chart": "上升柱状图线稿",
  "Line drawing of concentric rings": "同心圆环线稿",
  "Line drawing of stacked blocks": "堆叠方块线稿",
  "Work email": "工作邮箱",
};

type Lang = "en" | "zh";
type T = (s: string) => string;
const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
function useT(): T {
  const { lang } = useContext(LangContext);
  return (s: string) => (lang === "zh" ? ZH[s] ?? s : s);
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
// scroll reveal used across the page
const reveal = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -15% 0px" },
  transition: { duration: 0.62, ease: EASE },
} as const;

// ---------- data ----------
const NAV_MAIN = ["Home", "Products", "Partners", "News", "Blog"];
const NAV_HREF: Record<string, string> = { Home: "#", Products: "#products", Partners: "#partners", News: "#news", Blog: "#news", Careers: "#", Company: "#about" };
const PARTNERS: [string, string][] = [
  ["Torva", "lg:col-start-3 lg:row-start-1"],
  ["Halden Ledger Society", "lg:col-start-1 lg:row-start-2"],
  ["Strata", "lg:col-start-2 lg:row-start-2"],
  ["Pellam Labs", "lg:col-start-4 lg:row-start-2"],
  ["Ostrom Capital", "lg:col-start-5 lg:row-start-2"],
  ["Ledger Guild", "lg:col-start-6 lg:row-start-2"],
  ["Wexford Chain Society", "lg:col-start-3 lg:row-start-3"],
  ["Silvan Partners", "lg:col-start-5 lg:row-start-3"],
];
const CARDS = [
  { tag: "Custody", title: "HL Vault Wallet", text: "Self-custody wallet built for institutional desks, with policy controls and multi-party approval.", alt: "Circuit drawing of a processor core", pos: "lg:left-[15.4vw] lg:top-[16vw] lg:h-[30.4vw] lg:w-[26vw]", drift: 6 },
  { tag: "Issuance", title: "HL Mint", text: "Compliant issuance engine for creating, servicing and governing digital assets with rules embedded in contract logic.", alt: "Circuit drawing of nested traces with nodes", pos: "lg:left-[45.8vw] lg:top-[24.3vw] lg:h-[28.9vw] lg:w-[24.8vw]", drift: 10 },
  { tag: "Yield", title: "HL Reserve", text: "Staking and yield rails that give institutions access to compliant returns across the Strata Network.", alt: "Circuit drawing of concentric squares", pos: "lg:left-[76.2vw] lg:top-[18.9vw] lg:h-[25.8vw] lg:w-[22.2vw]", drift: 8 },
  { tag: "Settlement", title: "Confidential Transfer Rails", text: "Move digital assets with configurable privacy, selective disclosure and dependable settlement across multi-party workflows.", alt: "Circuit drawing of a routed bus with a gate", pos: "lg:left-[106.6vw] lg:top-[12vw] lg:h-[28.2vw] lg:w-[23.3vw]", drift: 14 },
  { tag: "Contracts", title: "Smart Contract Engineering", text: "Bespoke contract development so institutions can ship applications with audited logic, fine-grained control and tailored rollout.", alt: "Circuit drawing of overlapping register blocks", pos: "lg:left-[137vw] lg:top-[20vw] lg:h-[28.2vw] lg:w-[24.2vw]", drift: 12 },
  { tag: "Network", title: "Validator Operations", text: "Strata Network infrastructure for institutional validation with steady uptime, hardened operations and fast onboarding.", alt: "Circuit drawing of stepped trace bundles", pos: "lg:left-[167.4vw] lg:top-[27vw] lg:h-[28.2vw] lg:w-[24.2vw]", drift: 16 },
  { tag: "Liquidity", title: "Swap & Exchange Kit", text: "Swap infrastructure that lets institutions trade assets with privacy, full audit trails and final settlement.", alt: "Circuit drawing of two crossing trace bundles", pos: "lg:left-[197.8vw] lg:top-[21vw] lg:h-[24.2vw] lg:w-[21.6vw]", drift: 12 },
];
const CASES = [
  { pos: "lg:left-[56.2vw] lg:top-[21vw]", title: "Tokenised Securities", text: "Issue and service digital securities and real-world assets with compliance, permissions and controls enforced in the contract itself. Built for layered ownership, transfer restrictions and multi-jurisdiction rules." },
  { pos: "lg:left-[22.5vw] lg:top-[52vw]", title: "Treasury Management", text: "Private, secure movement of cash between entities, counterparties and regions. Gives treasury teams command of liquidity, sweeps and settlement with full visibility and reporting." },
  { pos: "lg:left-[41.8vw] lg:top-[75vw]", title: "Payroll & Disbursements", text: "Automated payouts of digital assets to staff, suppliers and partners, with scheduled runs, approval chains and reporting tailored to institutional operations." },
  { pos: "lg:left-[22.5vw] lg:top-[104vw]", title: "Trading & Clearing", text: "High-throughput rails for exchange, execution and final clearing. Built for heavy volume with deterministic outcomes, audit trails and integration into existing trading venues." },
];
const NEWS = [
  { tag: "Event", date: "10.14.26", title: "Inside the largest in-person Strata builders weekend of 2026", alt: "Line drawing of a room full of laptops" },
  { tag: "Research", date: "06.02.26", title: "Harborline settles $1.2B in tokenised repo: lessons from the pilot", alt: "Line drawing of a tower sending signal rings" },
  { tag: "Partnership", date: "05.19.26", title: "Halyard backs a $40M mobile-money corridor with Kesho Pay", alt: "Line drawing of arrows crossing a corridor" },
  { tag: "Product", date: "04.08.26", title: "HL Vault Wallet adds policy-based approvals for treasury desks", alt: "Line drawing of a globe with meridians" },
  { tag: "Research", date: "03.21.26", title: "What a year of on-chain collateral taught us about intraday liquidity", alt: "Line drawing of a rising bar chart" },
  { tag: "Event", date: "02.12.26", title: "Halyard engineers host a validator workshop for university labs", alt: "Line drawing of concentric rings" },
  { tag: "Company", date: "01.06.26", title: "Opening our Singapore engineering office", alt: "Line drawing of stacked blocks" },
];
const FOOTER: [string, string[]][] = [
  ["Company", ["Home", "Products", "Partners", "Company", "Careers", "Docs"]],
  ["Products", CARDS.map((c) => c.title)],
  ["Media", ["News", "Blog"]],
  ["Social", ["LinkedIn, Halyard", "X, Halyard", "X, HL Vault"]],
];

// ---------- small pieces ----------
function LogoMark({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 28 22" fill="currentColor" aria-hidden="true">
      <rect x="0" y="6" width="5" height="5" opacity=".45" /><rect x="5" y="1" width="5" height="5" /><rect x="5" y="11" width="5" height="5" opacity=".7" /><rect x="10" y="6" width="5" height="10" /><rect x="15" y="1" width="5" height="5" opacity=".45" /><rect x="15" y="16" width="5" height="5" /><rect x="20" y="6" width="5" height="5" opacity=".7" /><rect x="20" y="11" width="5" height="10" />
    </svg>
  );
}
function ArrowTile() {
  return (
    <span className="btn-arrow">
      <span className="arrow-a"><ArrowUpRight strokeWidth={2.4} /></span>
      <span className="arrow-b"><ArrowUpRight strokeWidth={2.4} /></span>
    </span>
  );
}
function Btn({ label, href, className = "" }: { label: string; href: string; className?: string }) {
  const t = useT();
  return (
    <a href={href} className={`btn ${className}`}>
      <span className="btn-label">{t(label)}</span>
      <ArrowTile />
    </a>
  );
}
function LangSwitch({ className }: { className: string }) {
  const { lang, setLang } = useContext(LangContext);
  const t = useT();
  return (
    <div role="group" aria-label={t("Language")} className={className}>
      {(["en", "zh"] as Lang[]).map((l) => (
        <button key={l} type="button" data-lang={l} className="lang-btn" aria-pressed={lang === l} onClick={() => setLang(l)}>
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}
function Cubes({ up, down, above, below, seed }: { up: number; down: number; above: string; below: string; seed: number }) {
  const cells = useMemo(() => cubeCells(up, down, above, below, seed), [up, down, above, below, seed]);
  return (
    <div className="cubes" aria-hidden="true">
      <div className="cubes-grid" style={{ "--up": up } as CSSProperties}>
        {cells.map((c, i) => <i key={i} style={{ background: c }} />)}
      </div>
    </div>
  );
}
// circuit flow that draws itself in when it enters the viewport
function Flow({ name, viewBox, slice, labels }: { name: string; viewBox: string; slice?: boolean; labels?: [string, number, number][] }) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const t = useT();
  const html = useMemo(() => flowMarkup(name, labels?.map(([s, x, y]) => [t(s), x, y] as [string, number, number])), [name, labels, t]);
  return <svg ref={ref} className={`flow h-full w-full ${inView ? "in" : ""}`} viewBox={viewBox} preserveAspectRatio={slice ? "xMidYMid slice" : undefined} fill="none" dangerouslySetInnerHTML={{ __html: html }} />;
}

// ---------- sections ----------
function Nav({ tone, open, setOpen }: { tone: string; open: boolean; setOpen: (v: boolean) => void }) {
  const t = useT();
  return (
    <header id="top-nav" data-tone={tone} className="fixed inset-x-0 top-0 z-50 flex h-[51px] items-center justify-between px-4 lg:h-[66px] lg:px-[28px]">
      <a href="#" className="logo-link flex items-center gap-[10px] text-white" aria-label={t("Halyard home")}>
        <LogoMark className="h-[22px] w-auto lg:h-[1.55vw]" />
        <span className="font-mono text-[15px] uppercase tracking-[0.18em] lg:text-[1.05vw]">Halyard</span>
      </a>
      <nav className="nav-panel t-nav absolute left-1/2 hidden -translate-x-1/2 lg:flex" aria-label={t("Primary")}>
        {NAV_MAIN.map((l, i) => (
          <a key={l} href={NAV_HREF[l]} className={`nav-link ${i === 0 ? "is-active" : ""}`}>{t(l)}</a>
        ))}
      </nav>
      <div className="flex items-center gap-2">
        <div className="nav-panel t-nav hidden lg:flex">
          <a href="#" className="nav-link">{t("Careers")}</a>
          <a href="#about" className="nav-link">{t("Company")}</a>
          <a href="#contact" className="btn-nav"><span className="btn-label">{t("Get in Touch")}</span><ArrowTile /></a>
          <LangSwitch className="flex items-center border-l border-white/20 pl-1" />
        </div>
        <LangSwitch className="flex items-center lg:hidden" />
        <button type="button" className="burger flex items-center gap-3 pl-2 text-[15px] lg:hidden" aria-expanded={open} aria-controls="m-menu" onClick={() => setOpen(!open)}>
          <span>{t("Menu")}</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="0" y="0" width="6" height="6" /><rect x="10" y="0" width="6" height="6" /><rect x="0" y="10" width="6" height="6" /><rect x="10" y="10" width="6" height="6" /></svg>
        </button>
      </div>
    </header>
  );
}

function MobileMenu({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  const t = useT();
  const links = [...NAV_MAIN, "Careers", "Company"];
  return (
    <div id="m-menu" className={`m-menu fixed inset-x-0 top-[51px] z-40 bg-cobalt lg:hidden ${open ? "open" : ""}`}>
      <div className="flex h-[calc(100svh-51px)] flex-col justify-between px-4 pb-8 pt-6">
        <div className="flex flex-col gap-4 text-[28px] leading-none">
          {links.map((l, i) => (
            <a key={l} href={NAV_HREF[l]} className="flex items-center gap-3" onClick={() => setOpen(false)}>
              <span className={`sq ${i === 0 ? "" : "opacity-0"}`} />
              <span>{t(l)}</span>
            </a>
          ))}
        </div>
        <Btn label="Get in Touch" href="#contact" />
      </div>
    </div>
  );
}

function Hero() {
  const t = useT();
  const line = (s: string, delay: number) => (
    <span className="line-mask">
      <span className="line-in" style={delay ? { animationDelay: delay + "s" } : undefined}>{t(s)}</span>
    </span>
  );
  return (
    <>
      <main className="hero relative z-10" data-tone="cobalt">
        <div className="relative flex h-[100svh] flex-col justify-end px-4 pb-6 lg:h-screen lg:px-[28px] lg:pb-[36px]">
          <h1 className="t-h1 max-w-[95vw] lg:max-w-[45vw]">{line("Settlement-Grade Rails", 0)} {line("for the Strata Network", 0.08)}</h1>
          <motion.div className="mt-5 lg:mt-[1.3vw]" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.62, ease: EASE, delay: 0.45 }}>
            <Btn label="Get in Touch" href="#contact" className="lg:min-w-[13.2vw]" />
          </motion.div>
          <small className="t-mono absolute bottom-[36px] right-[28px] hidden text-white/60 lg:block">{t("Scroll down")}</small>
        </div>
      </main>
      <div className="hero-bg pointer-events-none absolute inset-x-0 top-[-2px] z-0 h-[calc(100svh+4px)] lg:h-[calc(100vh+4px)]" aria-hidden="true">
        <div className="absolute left-1/2 top-[44%] aspect-square w-[84vw] -translate-x-1/2 -translate-y-1/2 lg:top-1/2 lg:w-[37.5vw]">
          <svg className="h-full w-full overflow-visible" viewBox="-300 -300 600 600" dangerouslySetInnerHTML={{ __html: orbMarkup() }} />
          <span className="t-mono flicker absolute right-[-14%] top-[22%] text-white/50">{t("Indexing...")}</span>
          <span className="t-mono flicker absolute bottom-[-2%] left-[64%] text-white/80" style={{ animationDelay: ".5s" }}>{t("Routing...")}</span>
        </div>
      </div>
    </>
  );
}

function Foundation() {
  const t = useT();
  return (
    <section id="about" className="built relative" data-tone="cobalt">
      <div className="bf-a relative px-4 pb-16 pt-16 lg:px-[28px] lg:pb-[191px] lg:pt-[191px]">
        <div className="bf-head relative z-10">
          <motion.p {...reveal} className="t-mono flex items-center gap-[10px] lg:inline-flex"><span className="sq" /><span>{t("Foundation")}</span></motion.p>
          <motion.h2 {...reveal} className="t-h2 mt-5 max-w-[92vw] lg:mt-[31px] lg:max-w-[50vw]">{t("Engineered for Regulated Capital")}</motion.h2>
        </div>
        <div className="bf-lines pointer-events-none absolute inset-x-0 top-[180px] h-[420px] lg:top-[115px] lg:h-[67.85vw]" aria-hidden="true">
          <Flow name="foundation" viewBox="0 0 1440 977" slice />
        </div>
        <div className="bf-exec relative z-10 mt-[300px] lg:mt-[244px] lg:pl-[54.8vw]">
          <div className="lg:w-[25.8vw]">
            <motion.h3 {...reveal} className="t-h3">{t("From minting to final settlement on one programmable stack")}</motion.h3>
            <motion.p {...reveal} className="t-body mt-4 lg:mt-[1.2vw]">{t("Halyard gives regulated institutions a single operating layer on Strata, joining token issuance, safekeeping and trade execution in one stack they can configure. Every module is permissioned by design, so teams set their own approval paths, roles and settlement rules while plugging into the core banking and treasury systems they already run.")}</motion.p>
            <motion.div {...reveal} className="mt-6 lg:mt-[1.6vw]"><Btn label="About Us" href="#about" className="lg:min-w-[13.9vw]" /></motion.div>
          </div>
        </div>
      </div>
      <div id="partners" className="bf-b relative px-4 pb-24 pt-10 lg:px-[28px] lg:pb-[191px] lg:pt-[191px]">
        <div className="bf-phead text-center">
          <h2 className="t-h2s mx-auto max-w-[90vw] lg:max-w-[33vw]">{t("Backed by market builders")}</h2>
          <p className="t-body mx-auto mt-5 max-w-[86vw] lg:mt-[1.6vw] lg:max-w-[29.9vw]">{t("Our network reaches past the lab. We sponsor open-source tooling, fund research grants and run workshops, hackathons and meetups that bring engineers face to face with live settlement problems, so everything we ship is tested against both peer review and production load.")}</p>
        </div>
        <div className="bf-grid mt-10 grid grid-cols-2 gap-[10px] lg:mt-[124px] lg:grid-cols-6 lg:gap-[1vw]">
          {PARTNERS.map(([name, pos], i) => (
            <a key={name} href="#" className={`partner ${pos}`}><img src={ART["logo-" + i]} alt={t(name)} width={200} height={100} /></a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Products() {
  const t = useT();
  const pin = useRef<HTMLDivElement>(null), stage = useRef<HTMLDivElement>(null), row = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const r = row.current, p0 = pin.current, s = stage.current;
      if (!r || !p0 || !s) return;
      const cards = Array.from(r.querySelectorAll<HTMLElement>(".card"));
      if (innerWidth >= 1024) {
        const head = p0.querySelector<HTMLElement>(".prod-head")!, pr = p0.getBoundingClientRect();
        // natural (unstuck) offset of the sticky stage inside the pin wrapper
        const off = head.offsetTop + head.offsetHeight + parseFloat(getComputedStyle(s).marginTop), travel = pr.height - off - innerHeight;
        const p = Math.min(1, Math.max(0, (-pr.top - off) / travel));
        r.style.transform = `translateX(${(-p * innerWidth * 1.214).toFixed(1)}px)`;
        cards.forEach((c, i) => (c.style.transform = `translateY(${(-p * CARDS[i].drift * innerWidth / 100).toFixed(1)}px)`));
      } else {
        r.style.transform = "";
        cards.forEach((c) => (c.style.transform = ""));
      }
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    onScroll();
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); };
  }, []);
  const onRowScroll = () => {
    const r = row.current;
    if (!r || innerWidth >= 1024) return;
    const first = r.querySelector<HTMLElement>(".card");
    if (first) setActive(Math.round(r.scrollLeft / (first.offsetWidth + 12)));
  };
  return (
    <section id="products" className="products relative bg-ink" data-tone="ink">
      <Cubes up={3} down={2} above="#151515" below="#044ab3" seed={11} />
      <div ref={pin} className="prod-pin relative pb-12 pt-[84px] lg:h-[calc(3780/1440*100vw)] lg:pb-0 lg:pt-[187px]">
        <div className="prod-head relative px-4 lg:px-[28px]">
          <motion.h2 {...reveal} className="t-h2xl lg:w-[50vw]">{t("Platform")}<br />{t("Modules")}</motion.h2>
          <div className="mt-8 lg:absolute lg:right-[28px] lg:top-0 lg:mt-0 lg:w-[26.1vw]">
            <motion.p {...reveal} className="t-body">{t("A full set of configurable modules that let institutions plug into the Strata Network and its guarantees. Together they cover the whole journey of a digital asset, from compliant issuance through servicing, safekeeping and transfer.")}</motion.p>
            <motion.div {...reveal} className="mt-6 lg:mt-[1.4vw]"><Btn label="Explore Modules" href="#products" className="lg:min-w-[15.6vw]" /></motion.div>
          </div>
        </div>
        <div ref={stage} className="prod-stage mt-12 overflow-hidden lg:sticky lg:top-0 lg:mt-[72px] lg:h-screen">
          <div ref={row} onScroll={onRowScroll} className="prod-row flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 lg:block lg:h-full lg:snap-none lg:gap-0 lg:overflow-visible lg:px-0">
            {CARDS.map((c, i) => (
              <a key={c.title} href="#" className={`card h-[116vw] w-[88vw] shrink-0 snap-start ${c.pos}`}>
                <div className="flex items-start justify-between"><span className="chip t-chip">{t(c.tag)}</span><ArrowTile /></div>
                <img src={ART["chip-" + i]} alt={t(c.alt)} className="mx-auto my-auto h-[52%] w-[92%] object-contain" width={300} height={220} />
                <h3 className="t-card">{t(c.title)}</h3>
                <p className="t-xs mt-2 text-white/90 lg:mt-[0.8vw]">{t(c.text)}</p>
              </a>
            ))}
          </div>
          <div className="mt-5 flex justify-center gap-[10px] lg:hidden" aria-hidden="true">
            {CARDS.map((c, i) => <i key={c.tag} className={`block size-2 rounded-full ${i === active ? "bg-white" : "bg-white/30"}`} />)}
          </div>
        </div>
      </div>
      <div className="prod-sides relative px-4 py-14 lg:px-[28px] lg:py-[100.8px]">
        <div className="flex flex-col gap-8 lg:flex-row lg:gap-[1.75vw]">
          <img src={ART.towers} alt={t("Line drawing of three office towers seen from below")} className="aspect-[1.2/1] w-full lg:w-[62.5vw]" width={900} height={750} />
          <div className="flex flex-col justify-between gap-8 lg:w-[27.8vw]">
            <motion.h2 {...reveal} className="t-h2m">{t("Made for the systems markets already run on")}</motion.h2>
            <div>
              <motion.p {...reveal} className="t-body">{t("Halyard lets institutions run digital assets inside governed, auditable environments. From first issuance to final execution, each component is built to slot into the financial systems and processes teams rely on today.")}</motion.p>
              <motion.div {...reveal} className="mt-6 lg:mt-[1.4vw]"><Btn label="Partners" href="#partners" className="lg:min-w-[11.6vw]" /></motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function UseCases() {
  const t = useT();
  return (
    <section className="cutting relative bg-cobalt pb-16 pt-24 lg:pb-[80px] lg:pt-[500px]" data-tone="cobalt">
      <Cubes up={2} down={2} above="#044ab3" below="#151515" seed={23} />
      <div className="cut-inner relative px-4 lg:h-[118.9vw] lg:px-[28px]">
        <motion.h2 {...reveal} className="t-h2 relative z-10 max-w-[92vw] lg:w-[52vw] lg:max-w-none">{t("Leading the shift to on-chain operations")}</motion.h2>
        <div className="cut-lines pointer-events-none absolute inset-x-0 top-[22vw] hidden h-[94vw] lg:block" aria-hidden="true">
          <Flow name="cases" viewBox="0 0 1440 1354" />
        </div>
        <div className="mt-12 flex flex-col gap-12 lg:mt-0 lg:block">
          {CASES.map((c) => (
            <motion.div key={c.title} {...reveal} className={`case relative lg:absolute lg:w-[25vw] ${c.pos}`}>
              <span className="sq absolute -left-[14px] top-[2px] lg:-left-[1.25vw]" />
              <p className="t-h3u" role="heading" aria-level={3}>{t(c.title)}</p>
              <p className="t-body mt-3 text-white/80 lg:mt-[1.1vw]">{t(c.text)}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function News() {
  const t = useT();
  return (
    <section id="news" className="newsroom relative bg-white text-cobalt" data-tone="paper">
      <Cubes up={2} down={1} above="#ffffff" below="#044ab3" seed={37} />
      <div className="px-4 pb-24 pt-16 lg:px-[28px] lg:pb-[190.8px] lg:pt-[100.8px]">
        <h2 className="t-h2s">{t("Latest News")}</h2>
        <div className="overflow-hidden">
          <div className="news-list mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto lg:mt-[1.9vw] lg:grid lg:grid-cols-3 lg:gap-x-[1vw] lg:gap-y-[2vw] lg:overflow-visible">
            {NEWS.map((n, i) => (
              <a key={n.title} href="#" className={`news-card w-[88vw] shrink-0 snap-start lg:w-auto ${i > 2 ? "lg:hidden" : ""}`}>
                <img src={ART["news-" + i]} alt={t(n.alt)} className="aspect-[1.28/1] w-full" width={512} height={400} />
                <div className="flex gap-1"><span className="news-tag">{t(n.tag)}</span><span className="news-tag">{n.date}</span></div>
                <h3 className="t-news">{t(n.title)}</h3>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const CTA_LABELS: [string, number, number][] = [["SAFEKEEPING", 348, 530], ["MINTING", 160, 600], ["EXECUTION", 1040, 620], ["CLEARING & VALIDATION", 930, 1080]];
function Cta() {
  const t = useT();
  return (
    <section id="contact" className="cta relative bg-white text-cobalt" data-tone="paper">
      <div className="cta-inner relative px-4 pb-14 pt-16 lg:h-[78.1vw] lg:px-[28px] lg:pb-0 lg:pt-[94px]">
        <div className="cta-lines pointer-events-none absolute inset-x-0 top-[330px] h-[300px] lg:top-0 lg:h-full" aria-hidden="true">
          <Flow name="cta" viewBox="0 0 1440 1125" slice labels={CTA_LABELS} />
        </div>
        <div className="cta-flex relative z-10">
          <motion.p {...reveal} className="t-mono flex items-center gap-[10px] lg:absolute lg:left-0 lg:top-[0.5vw] lg:inline-flex"><span className="sq" /><span>{t("Let's talk")}</span></motion.p>
          <div className="mt-8 lg:ml-[48.1vw] lg:mt-0">
            <motion.h2 {...reveal} className="t-h2s max-w-[92vw] lg:max-w-[34vw]">{t("Ship on Strata with Halyard")}</motion.h2>
            <motion.div {...reveal} className="mt-6 lg:mt-[1.4vw]"><Btn label="Get in Touch" href="mailto:hello@halyard.example" className="btn-blue lg:min-w-[12.6vw]" /></motion.div>
          </div>
        </div>
        <p className="t-body relative z-10 mt-[340px] max-w-[300px] lg:absolute lg:bottom-[60px] lg:left-[28px] lg:mt-0 lg:max-w-[21vw]">{t("One operating layer for institutions working at scale. Our engineers sit alongside partner teams to deliver solutions shaped around live financial systems.")}</p>
      </div>
    </section>
  );
}

function Footer() {
  const t = useT();
  return (
    <footer className="relative bg-ink text-white" data-tone="ink">
      <div className="foot-main grid gap-12 px-4 pb-10 pt-14 lg:grid-cols-[48.1vw_27vw_1fr] lg:gap-0 lg:px-[28px] lg:pb-0 lg:pt-[64px]">
        <div>
          <p className="text-[28px] leading-none lg:text-[1.95vw]">{t("Speak with")}<br />{t("the Halyard team")}</p>
          <form className="mt-6 flex flex-col gap-3 lg:mt-[1.2vw] lg:flex-row lg:gap-[0.75vw]" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder={t("Work email")} aria-label={t("Work email")} className="h-[44px] w-full rounded-[2px] border border-white/25 bg-transparent px-3 text-[14px] text-white placeholder:text-white/50 lg:h-[2.65vw] lg:w-[24.9vw] lg:px-[0.85vw] lg:text-[0.9vw]" />
            <button type="submit" className="h-[44px] rounded-[2px] bg-cobalt px-6 text-[14px] font-medium transition-colors duration-300 hover:bg-[#0a3f94] lg:h-[2.65vw] lg:w-[8vw] lg:text-[0.9vw]">{t("Subscribe")}</button>
          </form>
        </div>
        <div className="foot-cols col-span-1 grid grid-cols-2 gap-x-4 gap-y-10 text-[14px] leading-[1.45] lg:col-span-2 lg:grid-cols-[27vw_1fr] lg:gap-y-[4.6vw] lg:text-[0.9vw]">
          {FOOTER.map(([head, items]) => (
            <div key={head}>
              <p className="mb-2 text-steel lg:mb-[0.6vw]">{t(head)}</p>
              <ul>{items.map((it) => <li key={it}><a href="#" className="transition-colors hover:text-white/60">{t(it)}</a></li>)}</ul>
            </div>
          ))}
        </div>
      </div>
      <div className="foot-last relative flex flex-col gap-8 px-4 pb-8 pt-16 lg:flex-row-reverse lg:items-end lg:justify-between lg:px-[28px] lg:pb-[24px] lg:pt-[19vw]">
        <div className="flex justify-between gap-4 text-[12px] text-white/50 lg:contents lg:text-[0.9vw]">
          <span className="lg:order-1">{t("All rights reserved.")}</span>
          <span className="lg:absolute lg:bottom-[24px] lg:left-[29.4vw]">©2026 Halyard</span>
        </div>
        <ul className="flex flex-col gap-1 text-[13px] text-white/50 lg:absolute lg:bottom-[24px] lg:left-[50vw] lg:text-[0.9vw] lg:leading-[1.6]">
          {["Privacy Policy", "Terms of Use", "Cookie Settings"].map((l) => <li key={l}><a href="#" className="transition-colors hover:text-white">{t(l)}</a></li>)}
        </ul>
        <a href="#" className="logo-link flex items-center gap-[14px] lg:order-2 lg:mr-auto" aria-label={t("Halyard home")}>
          <LogoMark className="h-[44px] w-auto lg:h-[2.9vw]" />
          <span className="font-mono text-[30px] uppercase leading-none tracking-[0.16em] lg:text-[2.1vw]">Halyard</span>
        </a>
      </div>
    </footer>
  );
}

export default function App() {
  const [lang, setLangState] = useState<Lang>(() => {
    try { return localStorage.getItem("lang") === "zh" ? "zh" : "en"; } catch { return "en"; }
  });
  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("lang", l); } catch { /* storage blocked */ }
  };
  const [tone, setTone] = useState("cobalt");
  const [menuOpen, setMenuOpen] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh" ? ZH["Halyard — Settlement-Grade Rails for the Strata Network"] : "Halyard — Settlement-Grade Rails for the Strata Network";
  }, [lang]);

  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, wheelMultiplier: 1 });
    let id = 0;
    const raf = (time: number) => { lenis.raf(time); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); };
  }, [reduced]);

  useEffect(() => {
    const onScroll = () => {
      let next = "cobalt";
      document.querySelectorAll<HTMLElement>("[data-tone]").forEach((el) => {
        if (el.id === "top-nav") return;
        const r = el.getBoundingClientRect();
        if (r.top <= 33 && r.bottom > 33) next = el.dataset.tone || next;
      });
      setTone(next);
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => removeEventListener("scroll", onScroll);
  }, []);

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <div className="min-h-screen bg-cobalt font-sans text-white">
        <Nav tone={tone} open={menuOpen} setOpen={setMenuOpen} />
        <MobileMenu open={menuOpen} setOpen={setMenuOpen} />
        <div className="page relative">
          <Hero />
          <Foundation />
          <Products />
          <UseCases />
          <News />
          <Cta />
          <Footer />
        </div>
      </div>
    </LangContext.Provider>
  );
}
