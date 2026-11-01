() => {
  // site-to-template 第 1 步用:判断首屏是不是 3D Hero。裸函数表达式,整段传给 browser_evaluate。
  // 返回 { is3d, reason, canvases:[{ w, h, coverage, ctx }], lib }
  // is3d 为 true → 进入 three-hero/GUIDE.md 的 3D 分支。
  const vw = innerWidth, vh = innerHeight;
  const canvases = [...document.querySelectorAll('canvas')].map(c => {
    const r = c.getBoundingClientRect();
    // 首屏可见部分占视口的比例
    const w = Math.max(0, Math.min(r.right, vw) - Math.max(r.left, 0));
    const h = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0));
    // 一块画布只能有一种上下文:已经是 webgl/webgpu 时 getContext('2d') 返回 null。
    // 所以先问 2d —— 还没建上下文的空画布会被建成 2d,算作「不是 3D」,不会误判;
    // 真正在画 3D 的画布返回 null,再用 webgl/webgpu 拿回它已有的上下文。
    let ctx = 'unknown';
    try {
      if (c.getContext('2d')) ctx = '2d';
      else if (c.getContext('webgl2') || c.getContext('webgl')) ctx = 'webgl';
      else if (navigator.gpu && c.getContext('webgpu')) ctx = 'webgpu';
    } catch (e) { /* 跨域或已占用 */ }
    return { w: Math.round(r.width), h: Math.round(r.height), coverage: +((w * h) / (vw * vh)).toFixed(2), ctx };
  }).filter(c => c.w > 100 && c.h > 100).sort((a, b) => b.coverage - a.coverage);

  const scripts = [...document.scripts].map(s => s.src).join(' ');
  const lib = window.__THREE__ ? 'three r' + window.__THREE__
    : document.querySelector('spline-viewer') || /splinetool|spline\.design/.test(scripts) ? 'spline'
    : window.BABYLON || /babylon/.test(scripts) ? 'babylon'
    : window.PIXI || /pixi/.test(scripts) ? 'pixi' : null;

  const top = canvases.find(c => c.ctx === 'webgl' || c.ctx === 'webgpu');
  // 门槛:3D 画布占首屏 ≥ 25%。小于这个通常是装饰小图标、图表,不值得走 3D 分支
  const is3d = !!top && top.coverage >= 0.25 && lib !== 'pixi';
  const reason = !top ? '没有 WebGL/WebGPU 画布'
    : top.coverage < 0.25 ? `3D 画布只占首屏 ${Math.round(top.coverage * 100)}%`
    : lib === 'pixi' ? 'PixiJS 是 2D 渲染,按普通动效处理'
    : `3D 画布占首屏 ${Math.round(top.coverage * 100)}%(${lib || '未识别的库'})`;
  return { is3d, reason, canvases: canvases.slice(0, 3), lib };
}
