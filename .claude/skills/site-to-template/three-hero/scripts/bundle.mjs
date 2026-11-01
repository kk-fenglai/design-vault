#!/usr/bin/env node
// 把 hero.js 内嵌成一个可以 file:// 直接打开的单文件 viewer.html(审核用,也是 preview.html 3D 部分的来源)。
// 用法: node bundle.mjs <hero.js> <out.html> [--three 0.170.0]
// 打开时可带参数:?az=30&el=15&time=2&bg=0 —— 原样传给 createHero(opts)。
import { readFileSync, writeFileSync } from 'node:fs';

const [src, out] = process.argv.slice(2);
if (!src || !out) { console.error('usage: node bundle.mjs <hero.js> <out.html> [--three 0.170.0]'); process.exit(1); }
const i = process.argv.indexOf('--three');
const ver = i > 0 ? process.argv[i + 1] : '0.170.0';

const hero = readFileSync(src, 'utf8').replace(/^export function createHero/m, 'function createHero');
if (/^export\s/m.test(hero)) { console.error('hero.js 里只能有 export function createHero 一个导出'); process.exit(1); }

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>hero viewer</title>
<style>html,body{margin:0;height:100%;background:#000}canvas{display:block;width:100vw;height:100vh}</style>
<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@${ver}/build/three.module.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@${ver}/examples/jsm/"}}</script>
</head><body><canvas id="hero"></canvas>
<script type="module">
${hero}
const q = new URLSearchParams(location.search), num = k => q.has(k) ? +q.get(k) : undefined;
createHero(document.getElementById('hero'), { az: num('az'), el: num('el'), time: num('time'), bg: q.get('bg') === '0' ? false : undefined });
</script></body></html>
`;
writeFileSync(out, html);
console.log(`wrote ${out} (three@${ver})`);
