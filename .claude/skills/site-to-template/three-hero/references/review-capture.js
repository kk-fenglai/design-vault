// site-to-template/three-hero · 审核截图
// 三个占位符:VIEWER = viewer.html 的 file:/// 地址;OUT = 截图目录;ANGLES = [[az,el],...](度,az 相对正式机位)。
// 替换后存到 front_end/.playwright-mcp/,用 browser_run_code_unsafe 的 filename 参数运行。
// time=2 冻结动画,每个角度一张;最后一张不带 az/el,就是正式机位,用来和原站截图并排。视口和探针一样 1440×900。
async (page) => {
  const VIEWER = '__VIEWER__', OUT = '__OUT__', ANGLES = __ANGLES__;
  const ctx = await page.context().browser().newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  await p.bringToFront(); // 后台标签页的 requestAnimationFrame 会被节流,帧率会测成个位数
  const errors = [];
  p.on('pageerror', e => errors.push(e.message));
  p.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  const shots = [];
  const go = async (q, name) => {
    await p.goto(`${VIEWER}?time=2${q}`, { waitUntil: 'load' });
    await p.waitForFunction(() => window.__heroReady === true, null, { timeout: 20000 }).catch(() => errors.push(`not ready: ${name}`));
    await p.waitForTimeout(300);
    const f = `${OUT}/${name}.png`; await p.screenshot({ path: f }); shots.push(f);
  };
  for (const [az, el] of ANGLES) await go(`&az=${az}&el=${el}`, `az${az}_el${el}`);
  await go('', 'hero');
  // 性能粗测:不冻结,跑 2 秒数帧
  await p.goto(VIEWER, { waitUntil: 'load' });
  await p.bringToFront();
  await p.waitForTimeout(500);
  const fps = await p.evaluate(() => new Promise(r => { let n = 0; const t0 = performance.now();
    const f = () => { n++; performance.now() - t0 < 2000 ? requestAnimationFrame(f) : r(Math.round(n / 2)); }; requestAnimationFrame(f); }));
  const visibility = await p.evaluate(() => document.visibilityState); // 不是 visible 时 fps 不可信,重跑
  await ctx.close();
  return { shots, fps, visibility, errors };
}
