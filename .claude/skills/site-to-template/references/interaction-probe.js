// site-to-template · 交互探针(第 1 步,在 scroll-probe / extract 之后跑)
// 抓「写在 JS 里、样式表读不到」的特效:鼠标视差 / 跟随 / 磁吸 / 自定义光标、平滑滚动库、动效库的运行时参数、
// 进场时的 clip-path 揭示、正在运行的 CSS/WAAPI 动画、绑了鼠标/滚轮事件的元素。
// 只读参数和数值,不取脚本源码。
//
// 用法:这是完整的 async (page) => {} 函数(要移动真实鼠标,所以不能用 browser_evaluate)。
//   替换 __URL__ 后存到 front_end/.playwright-mcp/interaction-probe.js,用 browser_run_code_unsafe 的 filename 参数运行。
//   返回值用 browser_evaluate 的 filename 存不了(它不在页面里),直接把返回的 JSON 用 Write 存成 interactions.json。
//
// 返回:
// {
//   libs: { gsap, scrollTrigger, lenis, locomotive, swiper, splitting, barba, three, ... },
//   smoothScroll: { lib, options } | null,                       // Lenis/Locomotive 的 duration、lerp、wheelMultiplier 等
//   scrollTriggers: [{ trigger, start, end, pin, scrub, toggleActions }],   // GSAP ScrollTrigger 的配置(最多 20 个)
//   pointer: { screens: [{ at, effects: [{ el, kind, factorX, factorY, lag, maxShift, depthGroup }] }] },
//           // kind: parallax-opposite(反向视差)/ follow(同向跟随)/ tilt(旋转随鼠标)
//           // factor = 元素位移 ÷ 鼠标位移;同一屏里 factor 接近的归成一个 depthGroup
//   cursor: { el, size, lagMs } | null,                          // 跟着鼠标走的 fixed 小元素 = 自定义光标
//   magnetic: [{ el, pull }],                                     // 鼠标靠近按钮时按钮被「吸」过去的距离
//   clipReveals: [{ el, from, to, transition }],                 // 进入视口时 clip-path 从 from 变成 to
//   animations: [{ target, name, duration, iterations, easing }],// document.getAnimations() 里循环的动画
//   listeners: { window: [...], document: [...] }                // mousemove / pointermove / wheel / touchmove 等
// }
async (page) => {
  const URL = '__URL__';
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(URL, { waitUntil: 'load', timeout: 60000 });
  await page.waitForTimeout(4000);
  for (const name of [/^(deny|reject|decline)( all)?$/i, /^(close|×|x)$/i]) {
    const b = page.getByRole('button', { name }).first();
    if (await b.isVisible().catch(() => false)) { await b.click().catch(() => {}); await page.waitForTimeout(500); }
  }

  // ---------- 1. 动效库 + 运行时参数 ----------
  const libInfo = await page.evaluate(() => {
    const src = [...document.scripts].map((s) => s.src).join(' ');
    const has = (k, re) => !!window[k] || re.test(src);
    const libs = {
      gsap: has('gsap', /gsap/i), scrollTrigger: !!(window.ScrollTrigger || window.gsap?.core?.globals?.()?.ScrollTrigger),
      lenis: has('Lenis', /lenis/i) || !!window.lenis, locomotive: has('LocomotiveScroll', /locomotive/i),
      swiper: has('Swiper', /swiper/i), splitting: has('Splitting', /splitting/i), splitType: has('SplitType', /split-?type/i),
      barba: has('barba', /barba/i), three: !!window.__THREE__ || /three/i.test(src), lottie: has('lottie', /lottie/i),
      framerMotion: /framer-motion|motion\.dev/i.test(src),
    };
    // Lenis 实例常见挂法:window.lenis / window.__lenis / document.documentElement.lenis
    const inst = window.lenis || window.__lenis || window.Lenis?.instance || null;
    const pick = (o, keys) => o ? Object.fromEntries(keys.filter((k) => o[k] !== undefined && typeof o[k] !== 'function').map((k) => [k, o[k]])) : null;
    const lenisOpts = inst ? pick(inst.options || inst, ['duration', 'lerp', 'easing', 'smoothWheel', 'wheelMultiplier', 'touchMultiplier', 'orientation', 'infinite']) : null;
    if (lenisOpts && typeof lenisOpts.easing !== 'undefined') lenisOpts.easing = 'custom fn';
    const html = document.documentElement;
    const smoothScroll = libs.lenis ? { lib: 'lenis', options: lenisOpts, htmlClass: [...html.classList].filter((c) => /lenis/.test(c)) }
      : libs.locomotive ? { lib: 'locomotive', options: null } : null;
    const ST = window.ScrollTrigger || window.gsap?.core?.globals?.()?.ScrollTrigger;
    const scrollTriggers = ST?.getAll ? ST.getAll().slice(0, 20).map((t) => {
      const el = t.trigger; const v = t.vars || {};
      return { trigger: el ? el.tagName.toLowerCase() + '.' + String(el.className).split(' ')[0] : null,
        start: String(v.start ?? ''), end: String(v.end ?? ''), pin: !!v.pin, scrub: v.scrub ?? false, toggleActions: v.toggleActions || null };
    }) : [];
    return { libs, smoothScroll, scrollTriggers };
  });

  // ---------- 2. 进场前记下带 clip-path 过渡的元素 ----------
  const clipBefore = await page.evaluate(() => {
    const out = [];
    document.querySelectorAll('body *').forEach((e, i) => {
      const s = getComputedStyle(e);
      if (/clip-path|all/.test(s.transitionProperty) && s.clipPath !== 'none' && e.getBoundingClientRect().top > innerHeight) {
        e.setAttribute('data-ip-clip', String(i)); out.push({ id: String(i), from: s.clipPath, transition: `${s.transitionProperty} ${s.transitionDuration} ${s.transitionDelay}`.slice(0, 120) });
      }
    });
    return out.slice(0, 40);
  });

  // ---------- 3. 事件监听(CDP) ----------
  let listeners = { window: [], document: [] };
  try {
    const cdp = await page.context().newCDPSession(page);
    for (const [k, expr] of [['window', 'window'], ['document', 'document']]) {
      const { result } = await cdp.send('Runtime.evaluate', { expression: expr });
      const { listeners: ls } = await cdp.send('DOMDebugger.getEventListeners', { objectId: result.objectId });
      listeners[k] = [...new Set(ls.map((l) => l.type).filter((t) => /mouse|pointer|wheel|touch|scroll|resize/.test(t)))];
    }
  } catch (e) { listeners.error = String(e.message).slice(0, 80); }

  // ---------- 4. 鼠标探针:每一屏把鼠标移到 5 个点,看哪些元素跟着动 ----------
  const snap = () => page.evaluate(() => {
    const out = {};
    document.querySelectorAll('body *').forEach((e, i) => {
      const r = e.getBoundingClientRect();
      if (r.width < 8 || r.height < 8 || r.bottom < 0 || r.top > innerHeight) return;
      const s = getComputedStyle(e);
      if (s.visibility === 'hidden' || s.display === 'none') return;
      if (!e.dataset.ipId) e.dataset.ipId = String(i);
      const m = new DOMMatrixReadOnly(s.transform === 'none' ? undefined : s.transform);
      out[e.dataset.ipId] = { x: r.left + r.width / 2, y: r.top + r.height / 2, w: Math.round(r.width), h: Math.round(r.height),
        rot: +(Math.atan2(m.b, m.a) * 180 / Math.PI).toFixed(2), pos: s.position,
        name: e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\s+/)[0] : '') };
    });
    return out;
  });
  const settle = (ms) => page.waitForTimeout(ms);
  const H = await page.evaluate(() => document.documentElement.scrollHeight);
  const screens = [];
  let cursor = null;
  for (const at of [0, 0.25, 0.5, 0.75].map((f) => Math.round((H - 900) * f))) {
    await page.evaluate((y) => window.scrollTo(0, y), at); await settle(1400);
    await page.mouse.move(720, 450, { steps: 8 }); await settle(900);
    const base = await snap();
    const moves = [[220, 450], [1220, 450], [720, 150], [720, 750]];
    const deltas = {};
    for (const [mx, my] of moves) {
      await page.mouse.move(mx, my, { steps: 10 }); await settle(900);
      const s = await snap();
      for (const id in s) {
        const a = base[id], b = s[id]; if (!a) continue;
        const dx = b.x - a.x, dy = b.y - a.y, dr = b.rot - a.rot;
        if (Math.abs(dx) < 0.8 && Math.abs(dy) < 0.8 && Math.abs(dr) < 0.3) continue;
        (deltas[id] ||= { name: a.name, pos: a.pos, w: a.w, h: a.h, samples: [] }).samples.push({ mdx: mx - 720, mdy: my - 450, dx, dy, dr });
      }
      await page.mouse.move(720, 450, { steps: 8 }); await settle(700);
    }
    // 每个元素算 factor(元素位移 / 鼠标位移)
    const effects = [];
    for (const id in deltas) {
      const d = deltas[id];
      const fx = d.samples.filter((s) => s.mdx).map((s) => s.dx / s.mdx), fy = d.samples.filter((s) => s.mdy).map((s) => s.dy / s.mdy);
      const avg = (a) => a.length ? +(a.reduce((p, c) => p + c, 0) / a.length).toFixed(4) : 0;
      const factorX = avg(fx), factorY = avg(fy), rotMax = Math.max(0, ...d.samples.map((s) => Math.abs(s.dr)));
      const follow = factorX > 0.5 && d.pos === 'fixed' && d.w < 120;
      if (follow && !cursor) cursor = { el: d.name, size: [d.w, d.h], factor: factorX };
      effects.push({ el: d.name, w: d.w, h: d.h, kind: follow ? 'cursor-follow' : rotMax > 1 ? 'tilt' : (factorX <= 0 && factorY <= 0 ? 'parallax-opposite' : 'parallax-same'),
        factorX, factorY, rotMax: +rotMax.toFixed(2), maxShift: +Math.max(...d.samples.map((s) => Math.hypot(s.dx, s.dy))).toFixed(1) });
    }
    // 只保留每组里最大的几个元素;factor 接近(±15%)的归成一个深度组
    effects.sort((a, b) => b.w * b.h - a.w * a.h);
    const groups = [];
    for (const e of effects) {
      const g = groups.find((g) => Math.abs(g.factorX - e.factorX) <= Math.abs(g.factorX) * 0.15 + 0.001);
      if (g) { g.count++; e.depthGroup = g.id; } else { e.depthGroup = groups.length; groups.push({ id: groups.length, factorX: e.factorX, factorY: e.factorY, count: 1 }); }
    }
    if (effects.length) screens.push({ at, groups, effects: effects.slice(0, 12) });
  }

  // ---------- 5. 磁吸按钮:鼠标停在按钮边缘,按钮中心有没有被拉过去 ----------
  await page.evaluate(() => window.scrollTo(0, 0)); await settle(800);
  const magnetic = [];
  const btns = await page.locator('a, button').evaluateAll((els) => els.map((e, i) => { const r = e.getBoundingClientRect(); return { i, x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height, name: e.tagName.toLowerCase() + '.' + String(e.className).split(' ')[0] }; })
    .filter((b) => b.w > 30 && b.h > 20 && b.y > 0 && b.y < innerHeight).slice(0, 6));
  for (const b of btns) {
    await page.mouse.move(b.x + b.w / 2 + 25, b.y, { steps: 6 }); await settle(500);
    const before = await page.locator('a, button').nth(b.i).boundingBox().catch(() => null);
    await page.mouse.move(b.x + b.w / 2 - 4, b.y, { steps: 6 }); await settle(600);
    const after = await page.locator('a, button').nth(b.i).boundingBox().catch(() => null);
    // 比较中心点:悬停放大(scale)时中心不动,只有真的被「吸」过去中心才会移动
    if (before && after) { const pull = Math.hypot(after.x + after.width / 2 - before.x - before.width / 2, after.y + after.height / 2 - before.y - before.height / 2); if (pull > 2) magnetic.push({ el: b.name, pull: +pull.toFixed(1) }); }
  }

  // ---------- 6. clip-path 揭示:滚过一遍后再读 ----------
  for (let y = 0; y <= H; y += 600) { await page.evaluate((y) => window.scrollTo(0, y), y); await settle(250); }
  await settle(1500);
  const clipReveals = await page.evaluate((before) => before.map((b) => {
    const e = document.querySelector(`[data-ip-clip="${b.id}"]`); if (!e) return null;
    const to = getComputedStyle(e).clipPath;
    return to !== b.from ? { el: e.tagName.toLowerCase() + '.' + String(e.className).split(' ')[0], from: b.from, to, transition: b.transition } : null;
  }).filter(Boolean).slice(0, 12), clipBefore);

  // ---------- 7. 正在循环的动画 ----------
  const animations = await page.evaluate(() => document.getAnimations().filter((a) => {
    const t = a.effect?.getTiming?.(); return t && (t.iterations === Infinity || t.iterations > 1);
  }).slice(0, 15).map((a) => { const t = a.effect.getTiming(); const el = a.effect.target;
    return { target: el ? el.tagName.toLowerCase() + '.' + String(el.className).split(' ')[0] : null, name: a.animationName || a.id || 'waapi', duration: t.duration, iterations: t.iterations === Infinity ? 'infinite' : t.iterations, easing: t.easing }; }));

  return { url: URL, ...libInfo, pointer: { screens }, cursor, magnetic, clipReveals, animations, listeners };
}
