#!/usr/bin/env node
// 从 Pexels 搜新主体的造型参考图(或背景视频),下载到指定目录并记录来源。
// 需要环境变量 PEXELS_API_KEY(用户自己在 https://www.pexels.com/api/ 免费申请,不要写进任何文件)。
// 用法: node pexels.mjs "<英文关键词>" <输出目录> [--n 6] [--video] [--orientation landscape|portrait|square]
// 输出: <输出目录>/pexels-<id>.jpg|mp4 + sources.json(id、作者、作者主页、原页面、描述)
// Pexels 许可:可免费商用、可修改,无需署名(仍建议在 README 注明);不能原样转卖,不能暗示作者为本产品背书。
import { mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const args = process.argv.slice(2);
const flag = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const valued = new Set(['--n', '--orientation']);
const [query, out] = args.filter((a, i) => !a.startsWith('--') && !valued.has(args[i - 1]));
const n = +flag('--n', 6), video = args.includes('--video'), orientation = flag('--orientation');
const key = process.env.PEXELS_API_KEY;
if (!query || !out) { console.error('usage: node pexels.mjs "<query>" <outDir> [--n 6] [--video] [--orientation ...]'); process.exit(1); }
if (!key) { console.error('缺少 PEXELS_API_KEY:请用户到 https://www.pexels.com/api/ 免费申请后设成环境变量'); process.exit(2); }

const base = video ? 'https://api.pexels.com/videos/search' : 'https://api.pexels.com/v1/search';
const url = `${base}?query=${encodeURIComponent(query)}&per_page=${n}${orientation ? `&orientation=${orientation}` : ''}`;
const res = await fetch(url, { headers: { Authorization: key } });
if (!res.ok) { console.error(`Pexels ${res.status}: ${await res.text()}`); process.exit(3); }
const data = await res.json();
const items = video ? data.videos : data.photos;
mkdirSync(out, { recursive: true });

const srcFile = join(out, 'sources.json');
const sources = existsSync(srcFile) ? JSON.parse(readFileSync(srcFile, 'utf8')) : [];
for (const it of items) {
  let file, link;
  if (video) {
    // 选不超过 1920 宽的 mp4,够做 Hero 背景又不会太大
    const f = it.video_files.filter(v => v.file_type === 'video/mp4' && v.width <= 1920).sort((a, b) => b.width - a.width)[0];
    if (!f) continue;
    file = `pexels-${it.id}.mp4`; link = f.link;
  } else {
    file = `pexels-${it.id}.jpg`; link = it.src.large;
  }
  const r = await fetch(link);
  if (!r.ok) continue;
  writeFileSync(join(out, file), Buffer.from(await r.arrayBuffer()));
  sources.push({ file, id: it.id, page: it.url, author: video ? it.user?.name : it.photographer,
    authorUrl: video ? it.user?.url : it.photographer_url, alt: it.alt || '', query });
  console.log(file);
}
writeFileSync(srcFile, JSON.stringify(sources, null, 1));
console.log(`${items.length} results, saved to ${out}`);
