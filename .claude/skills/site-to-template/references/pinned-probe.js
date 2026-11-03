// site-to-template · 钉屏探针(第 1 步,scroll-probe 报出 ≥ 3 个和视口一样高的 sticky 元素时跑;第 5 步对 preview.html 再跑一次)
// 「钉屏 + 擦除」的站(每一幕 position: sticky 钉在视口里,下一幕用 clip-path 多边形随滚动擦进来)用 extract.js 的区块切分比不准:
// 它量到的是叠在底下的隐藏层。这个探针改成按「幕」量:每一幕钉住时视口里真正看得见的东西,以及擦除的形状、方向和进度。
//
// 用法:完整的 async (page) => {} 函数(要真的滚动页面并逐点 elementFromPoint,所以不能用 browser_evaluate)。
//   替换 __URL__ 后存到 front_end/.playwright-mcp/pinned-probe.js,用 mcp__playwright__browser_run_code_unsafe 的 filename 参数运行,
//   返回的 JSON 用 Write 存成 <scratchpad>/site-capture/{domain}/desktop-pinned.json(预览存 preview-pinned.json)。
//   compare.js 加 --pinned <原站 desktop-pinned.json> <预览 preview-pinned.json> 即按幕计分。
//
// 返回:
// {
//   pinned: boolean,                       // 少于 3 幕时 false,其余字段为空,照常用 extract.js 的区块比
//   viewport: { width, height }, pageHeight,
//   scenes: [{
//     index, trackTop, trackHeight,        // 轨道:这一幕从哪个滚动位置开始钉住、钉多久(含和下一幕重叠的部分)
//     wipe: { vertices, direction, doneAt } | null,   // 擦除多边形:起始顶点数、擦入方向(from-right / from-bottom / …)、擦完时占轨道的进度(0–1);没有擦除为 null
//     background, textColors[],            // 钉住并擦完之后,视口里看得见的底色和前两种文字色(按字数加权)
//     heading: { size, weight, family } | null,       // 看得见的最大标题
//     counts: { headings, paragraphs, buttons, images, videos },
//     columns,                             // 看得见的第一个等宽多列容器的列数(没有就 1)
//     scrollDriven,                        // 钉住期间随滚动连续位移的大元素个数(走马灯、滚入的名单……)
//   }]
// }
async (page) => {
  const URL = '__URL__';
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(URL, { waitUntil: 'load', timeout: 90000 });
  await page.waitForTimeout(4000);
  for (const name of [/^(decline|deny|reject|refuse)( all)?$/i, /^(close|×|x)$/i]) {
    const b = page.getByRole('button', { name }).first();
    if (await b.isVisible().catch(() => false)) { await b.click().catch(() => {}); await page.waitForTimeout(800); }
  }
  const settle = (ms) => page.waitForTimeout(ms);

  // ---------- 1. 找幕:和视口一样高的 sticky 元素,以及它所在的轨道 ----------
  const scenes = await page.evaluate(() => {
    const vh = innerHeight, vw = innerWidth;
    const cs = (e) => getComputedStyle(e);
    const out = [];
    const all = [...document.body.querySelectorAll('*')];
    for (let i = 0; i < all.length; i++) {
      const e = all[i];
      const s = cs(e);
      if (s.position !== 'sticky') continue;
      const r = e.getBoundingClientRect();
      if (r.height < vh * 0.85 || r.width < vw * 0.85) continue;
      if (out.some((o) => o.el.contains(e))) continue; // 嵌套的只留最外层
      // 轨道 = 第一个比视口高的祖先(sticky 在它里面滚);找不到就用父元素
      let t = e.parentElement;
      while (t && t !== document.body && t.getBoundingClientRect().height < vh * 1.2) t = t.parentElement;
      if (!t || t === document.body) t = e.parentElement;
      const tr0 = t.getBoundingClientRect();
      if (out.some((o) => o.track === t || (Math.abs(o.trackTop - (tr0.top + scrollY)) < 6 && Math.abs(o.trackHeight - tr0.height) < 6))) continue; // 同一条轨道里的第二个整屏 sticky(内容层 + 背景层)算同一幕
      const tr = t.getBoundingClientRect();
      e.setAttribute('data-pin', String(out.length));
      t.setAttribute('data-pin-track', String(out.length));
      out.push({ el: e, track: t, trackTop: Math.round(tr.top + scrollY), trackHeight: Math.round(tr.height) });
    }
    out.sort((a, b) => a.trackTop - b.trackTop);
    out.forEach((o, i) => { o.el.setAttribute('data-pin', String(i)); o.track.setAttribute('data-pin-track', String(i)); });
    return out.map((o, i) => ({ index: i, trackTop: o.trackTop, trackHeight: o.trackHeight }));
  });
  const vp = await page.evaluate(() => ({ width: innerWidth, height: innerHeight, pageHeight: document.documentElement.scrollHeight }));
  if (scenes.length < 3) return { pinned: false, viewport: { width: vp.width, height: vp.height }, pageHeight: vp.pageHeight, scenes: [] };

  // 多边形覆盖面积(0–1):把 polygon(...) 的顶点换算成 0–1,鞋带公式
  const coverageFn = `(() => {
    const parse = (clip, w, h) => {
      const m = /polygon\\((.*)\\)/.exec(clip || '');
      if (!m) return null;
      return m[1].split(',').map((pt) => {
        const [x, y] = pt.trim().split(/\\s+/);
        const n = (v, size) => (/%$/.test(v) ? parseFloat(v) / 100 : parseFloat(v) / size);
        return [n(x, w), n(y, h)];
      });
    };
    const area = (pts) => { let a = 0; for (let i = 0; i < pts.length; i++) { const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % pts.length]; a += x1 * y2 - x2 * y1; } return Math.abs(a) / 2; };
    const centroid = (pts) => pts.reduce((c, p) => [c[0] + p[0] / pts.length, c[1] + p[1] / pts.length], [0, 0]);
    return { parse, area, centroid };
  })()`;

  const result = [];
  for (const sc of scenes) {
    const range = Math.max(1, sc.trackHeight - vp.height);
    const samples = [];
    // ---------- 2. 擦除:沿轨道采 7 个点,读这一幕(或它里面最大的那块)的 clip-path ----------
    for (const f of [0, 0.15, 0.3, 0.5, 0.7, 0.9, 1]) {
      await page.evaluate((y) => window.scrollTo(0, y), Math.round(sc.trackTop + f * range));
      await settle(350);
      const s = await page.evaluate(({ i, fn }) => {
        const { parse, area, centroid } = eval(fn);
        const scene = document.querySelector(`[data-pin="${i}"]`);
        const cs = (e) => getComputedStyle(e);
        const r = scene.getBoundingClientRect();
        // 幕本身没有 clip 时,看里面面积 ≥ 40% 视口、带 polygon 的最大子元素(首屏的斜切色板)
        let target = scene, clip = cs(scene).clipPath;
        if (!/polygon/.test(clip)) {
          const cands = [...scene.querySelectorAll('*')].filter((e) => /polygon/.test(cs(e).clipPath)).map((e) => ({ e, a: e.getBoundingClientRect().width * e.getBoundingClientRect().height })).filter((o) => o.a >= innerWidth * innerHeight * 0.4).sort((a, b) => b.a - a.a);
          if (cands[0]) { target = cands[0].e; clip = cs(target).clipPath; }
        }
        const pts = parse(clip, target.getBoundingClientRect().width, target.getBoundingClientRect().height);
        return { clip: pts ? { vertices: pts.length, coverage: +area(pts).toFixed(3), centroid: centroid(pts).map((v) => +v.toFixed(3)), own: target === scene, raw: clip } : null, top: Math.round(r.top) };
      }, { i: sc.index, fn: coverageFn });
      samples.push({ f, ...s });
    }
    let wipe = null;
    const withClip = samples.filter((s) => s.clip);
    if (withClip.length) {
      const first = withClip[0];
      // 擦完 = 覆盖面积不再变化的那个采样点(擦完的多边形不一定是整个矩形,斜边可以留着)
      const covs = samples.map((s) => (s.clip ? s.clip.coverage : 1));
      const finalCov = covs[covs.length - 1];
      let doneIdx = covs.length - 1;
      while (doneIdx > 0 && Math.abs(covs[doneIdx - 1] - finalCov) < 0.02) doneIdx--;
      const full = samples[doneIdx];
      const start = first.clip, end = (withClip[withClip.length - 1].clip);
      // 方向:起始多边形的质心在哪一侧;首屏的色板是「擦出」(coverage 变小),方向就反过来记
      const growing = end.coverage >= start.coverage;
      const c = start.centroid;
      let direction = 'from-bottom';
      if (c[0] > 0.66 && Math.abs(c[1] - 0.5) < 0.3) direction = 'from-right';
      else if (c[0] < 0.34 && Math.abs(c[1] - 0.5) < 0.3) direction = 'from-left';
      else if (c[1] < 0.34) direction = 'from-top';
      else if (c[1] < 0.66 && start.coverage < 0.05) direction = 'from-center'; // 从中间一条线向上下同时打开
      wipe = { vertices: start.vertices, direction: growing ? direction : `out-to-${direction.replace('from-', '')}`, doneAt: full.f, startCoverage: start.coverage, endCoverage: finalCov, own: start.own, startClip: first.clip.raw, endClip: withClip[withClip.length - 1].clip.raw, coverageBy: Object.fromEntries(samples.map((s) => [s.f, s.clip ? s.clip.coverage : 1])) };
    }

    // ---------- 3. 钉住且擦完之后,视口里真正看得见的东西 ----------
    // 采样点取在「擦完」和「下一幕开始擦入」之间,避免量到下一幕
    const next = scenes[scenes.indexOf(sc) + 1];
    const nextStartF = next ? Math.min(1, (next.trackTop - sc.trackTop) / range) : 1;
    const doneF = wipe ? wipe.doneAt : 0;
    const settleF = Math.min(0.9, Math.max(doneF + 0.05, (doneF + nextStartF) / 2));
    await page.evaluate((y) => window.scrollTo(0, y), Math.round(sc.trackTop + settleF * range));
    await settle(600);
    const visible = await page.evaluate((i) => {
      const cs = (e) => getComputedStyle(e);
      const scene = document.querySelector(`[data-pin="${i}"]`);
      const track = document.querySelector(`[data-pin-track="${i}"]`) || scene.parentElement;
      const vw = innerWidth, vh = innerHeight;
      const toHex = (c) => { const m = /rgba?\(([^)]+)\)/.exec(c || ''); if (!m) return null; const [r, g, b, a] = m[1].split(',').map((v) => parseFloat(v)); if (a === 0) return null; return '#' + [r, g, b].map((n) => Math.round(n).toString(16).padStart(2, '0')).join(''); };
      const ours = (e) => track.contains(e) || scene.contains(e);
      const paints = (e) => /^(IMG|VIDEO|CANVAS)$/.test(e.tagName) || !!toHex(cs(e).backgroundColor) || cs(e).backgroundImage !== 'none';
      // 某个点上最上面「真的画了东西」的元素(elementsFromPoint 会跳过被 clip-path 裁掉的区域);属于别的幕就是被盖住了
      const topPaint = (x, y) => { for (const h of document.elementsFromPoint(x, y)) { if (h === document.documentElement || h === document.body) break; if (paints(h)) return h; } return null; };
      const seen = (e) => {
        const r = e.getBoundingClientRect();
        if (r.width < 4 || r.height < 4 || r.bottom < 0 || r.top > vh || r.right < 0 || r.left > vw) return false;
        const s = cs(e);
        if (s.visibility === 'hidden' || s.display === 'none' || parseFloat(s.opacity) < 0.2) return false;
        const cx = Math.min(vw - 1, Math.max(0, r.left + r.width / 2)), cy = Math.min(vh - 1, Math.max(0, r.top + r.height / 2));
        for (const h of document.elementsFromPoint(cx, cy)) { if (h === e || e.contains(h) || ours(h) && !paints(h)) return true; if (ours(h)) return true; if (paints(h)) return false; }
        return true;
      };
      const els = [...track.querySelectorAll('*')].filter(seen);
      const bgs = new Map();
      for (const fx of [0.1, 0.5, 0.9]) for (const fy of [0.15, 0.5, 0.85]) {
        const h = topPaint(vw * fx, vh * fy);
        if (h && !ours(h)) continue; // 这个点被别的幕盖住
        let hex = h ? toHex(cs(h).backgroundColor) : null;
        if (h && !hex) hex = /^(IMG|VIDEO|CANVAS)$/.test(h.tagName) || cs(h).backgroundImage !== 'none' ? 'media' : null;
        if (!hex) { let e = scene; while (e && e !== document.documentElement && !hex) { hex = toHex(cs(e).backgroundColor); e = e.parentElement; } }
        if (hex) bgs.set(hex, (bgs.get(hex) || 0) + 1);
      }
      const background = [...bgs.entries()].filter(([k]) => k !== 'media').sort((a, b) => b[1] - a[1])[0]?.[0] || null;
      const textMap = new Map();
      const headings = els.filter((e) => /^H[1-3]$/.test(e.tagName) && e.textContent.trim());
      let heading = null;
      for (const h of headings) { const s = cs(h); const size = parseFloat(s.fontSize); if (!heading || size > heading.px) heading = { px: size, size: s.fontSize, weight: s.fontWeight, family: s.fontFamily.split(',')[0].replace(/"/g, '').trim() }; }
      if (heading) delete heading.px;
      for (const e of els) { if ([...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) { const h = toHex(cs(e).color); if (h) textMap.set(h, (textMap.get(h) || 0) + e.textContent.trim().length); } }
      const textColors = [...textMap.entries()].sort((a, b) => b[1] - a[1]).slice(0, 2).map((x) => x[0]);
      const counts = {
        headings: headings.length,
        paragraphs: els.filter((e) => e.tagName === 'P' && e.textContent.trim().length > 10).length,
        buttons: els.filter((e) => /^(A|BUTTON)$/.test(e.tagName) && toHex(cs(e).backgroundColor) && e.textContent.trim()).length,
        images: els.filter((e) => e.tagName === 'IMG' || (e.tagName !== 'HTML' && cs(e).backgroundImage.startsWith('url('))).length,
        videos: els.filter((e) => e.tagName === 'VIDEO').length,
      };
      let columns = 1;
      for (const x of els) {
        const s = cs(x);
        const kids = [...x.children].filter(seen);
        const xr = x.getBoundingClientRect();
        if (kids.length < 2 || xr.width < vw * 0.4) continue;
        // 走马灯 / 横向滚动条(内容比容器宽)不是分栏
        if (x.scrollWidth > x.clientWidth + 10 || (x.parentElement && xr.width > x.parentElement.getBoundingClientRect().width + 10)) continue;
        if (s.display !== 'grid' && !(s.display === 'flex' && s.flexDirection.startsWith('row'))) continue;
        // 等宽、并排(不重叠)的子元素才算列;叠在同一位置的图层(视差照片的几层)、「序号 + 名字 + 职位」这种宽窄不一的行都不算
        const rs = kids.map((k) => k.getBoundingClientRect()).sort((a, b) => a.left - b.left);
        const ws = rs.map((r) => r.width);
        const sideBySide = rs.every((r, j) => j === 0 || r.left >= rs[j - 1].right - 10);
        if (sideBySide && Math.max(...ws) - Math.min(...ws) < 80) { columns = kids.length; break; }
      }
      // 为第 4 步标记:现在在视口里的大元素
      let k = 0;
      for (const e of track.querySelectorAll('*')) { const r = e.getBoundingClientRect(); if (r.width >= 150 && r.height >= 40 && r.bottom > 0 && r.top < vh && k < 400) e.setAttribute('data-pin-m', String(k++)); }
      return { background, textColors, heading, counts, columns };
    }, sc.index);
    // ---------- 4. 随滚动连续位移的大元素:同一批元素滚前滚后量两次,位移既不是 0 也不等于页面滚动量的就是被滚动驱动的 ----------
    const measure = () => page.evaluate(() => [...document.querySelectorAll('[data-pin-m]')].map((e) => { const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top)]; }));
    const before = await measure();
    const afterF = Math.min(1, settleF + 0.2);
    await page.evaluate((y) => window.scrollTo(0, y), Math.round(sc.trackTop + afterF * range));
    await settle(600);
    const after = await measure();
    await page.evaluate(() => document.querySelectorAll('[data-pin-m]').forEach((e) => e.removeAttribute('data-pin-m')));
    const delta = Math.round(afterF * range) - Math.round(settleF * range); // 普通流式内容正好移动这么多,不算
    let scrollDriven = 0;
    for (let k = 0; k < Math.min(before.length, after.length); k++) { const dx = Math.abs(before[k][0] - after[k][0]), dy = Math.abs(before[k][1] - after[k][1]); if (dx > 40 || (dy > 40 && Math.abs(dy - delta) > 5)) scrollDriven++; }
    result.push({ index: sc.index, trackTop: sc.trackTop, trackHeight: sc.trackHeight, wipe, ...visible, scrollDriven });
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  return { pinned: true, viewport: { width: vp.width, height: vp.height }, pageHeight: vp.pageHeight, scenes: result };
}
