// site-to-template/three-hero · 场景探针
// 两个占位符:URL = 网址;OUT = 截图目录(正斜杠绝对路径,在 scratchpad 里)。替换后存到 front_end/.playwright-mcp/,
// 用 mcp__playwright__browser_run_code_unsafe 的 filename 参数运行。返回值用 Write 存成 scene.json。
// 截图是整块画布;画布铺满页面时 DOM 文字也在图里,取色要用 palette.py 的 --box 框出 3D 区域。
// 只读参数和 uniform 数值,不取着色器源码、不取模型顶点、不下载贴图。
async (page) => {
  const URL = '__URL__', OUT = '__OUT__';
  const ctx = await page.context().browser().newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  await p.addInitScript(() => {
    const t = new EventTarget();
    const P = window.__probe = { scenes: [], renderers: [], cams: [], gl: 0, gpu: 0, rev: null };
    t.addEventListener('observe', e => {
      const o = e.detail;
      if (o && o.isScene) { if (!P.scenes.includes(o)) P.scenes.push(o); }
      else if (o && typeof o.render === 'function' && o.domElement) {
        P.renderers.push(o);
        const r = o.render.bind(o);
        o.render = (s, c) => {
          if (c && !P.cams.includes(c)) P.cams.push(c);
          if (s && s.isScene && !P.scenes.includes(s)) P.scenes.push(s);
          return r(s, c);
        };
      }
    });
    t.addEventListener('register', e => { P.rev = e.detail && e.detail.revision; });
    window.__THREE_DEVTOOLS__ = t;
    const gc = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (k, ...a) {
      if (/webgl/.test(k)) P.gl++; if (k === 'webgpu') P.gpu++;
      return gc.call(this, k, ...a);
    };
  });

  await p.goto(URL, { waitUntil: 'load', timeout: 60000 });
  await p.waitForTimeout(6000);

  // 最大的画布 = 3D Hero
  const box = await p.evaluate(() => {
    const cs = [...document.querySelectorAll('canvas')].map(c => c.getBoundingClientRect())
      .filter(r => r.width > 100 && r.height > 100).sort((a, b) => b.width * b.height - a.width * a.height);
    const r = cs[0]; return r ? { x: Math.max(0, r.x), y: Math.max(0, r.y), width: Math.min(r.width, 1440), height: Math.min(r.height, 900) } : null;
  });

  const camAt = () => p.evaluate(() => {
    const c = window.__probe.cams.find(c => c.isPerspectiveCamera) || window.__probe.cams[0];
    return c ? { pos: c.position.toArray().map(v => +v.toFixed(3)), rot: c.rotation.toArray().slice(0, 3).map(v => +(+v).toFixed(3)) } : null;
  });

  // 动效采样:静置(自动动画)、鼠标左右(视差)、滚动(相机路径)
  const motion = { idle: [], mouse: {}, scroll: [] };
  for (let i = 0; i < 4; i++) { motion.idle.push(await camAt()); await p.waitForTimeout(500); }
  const shots = [];
  const shot = async name => { if (!box) return; const f = `${OUT}/${name}.png`; await p.screenshot({ path: f, clip: box }); shots.push(f); };
  await shot('t0');
  if (box) {
    await p.mouse.move(box.x + 20, box.y + box.height / 2); await p.waitForTimeout(800); motion.mouse.left = await camAt(); await shot('mouse-left');
    await p.mouse.move(box.x + box.width - 20, box.y + box.height / 2); await p.waitForTimeout(800); motion.mouse.right = await camAt(); await shot('mouse-right');
  }
  await p.waitForTimeout(2000); await shot('t3');
  const H = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  for (const f of [0.25, 0.5]) {
    await p.evaluate(y => scrollTo(0, y), Math.round(H * f)); await p.waitForTimeout(1200);
    motion.scroll.push({ at: f, cam: await camAt() });
  }
  await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(800);

  const data = await p.evaluate(() => {
    const P = window.__probe;
    const hex = c => c && c.isColor ? '#' + c.getHexString() : null;
    const r3 = v => typeof v === 'number' ? +v.toFixed(3) : v;
    const clean = o => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined && v !== null));
    const val = v => {
      if (v == null) return null;
      if (typeof v === 'number' || typeof v === 'boolean') return r3(v);
      if (v.isColor) return hex(v);
      if (v.isVector2 || v.isVector3 || v.isVector4) return v.toArray().map(r3);
      if (v.isTexture) return 'texture';
      if (Array.isArray(v)) return v.length > 8 ? `array(${v.length})` : v.map(val);
      return typeof v;
    };
    const scripts = [...document.scripts].map(s => s.src).join(' ');
    const libs = {
      three: P.rev, spline: !!document.querySelector('spline-viewer') || /splinetool|spline\.design/.test(scripts),
      babylon: !!window.BABYLON || /babylon/.test(scripts), pixi: !!window.PIXI || /pixi/.test(scripts),
      ogl: /\bogl\b/.test(scripts), unicorn: /unicorn/.test(scripts), webglContexts: P.gl, webgpuContexts: P.gpu,
    };
    const scenes = P.scenes.map(s => {
      const counts = {}, geos = {}, mats = new Map(), lights = [];
      let tris = 0;
      s.traverse(o => {
        counts[o.type] = (counts[o.type] || 0) + 1;
        if (o.isLight) lights.push({ type: o.type, color: hex(o.color), ground: hex(o.groundColor), intensity: r3(o.intensity),
          pos: o.position.toArray().map(r3), castShadow: !!o.castShadow });
        if (o.geometry) {
          const g = o.geometry; geos[g.type] = (geos[g.type] || 0) + 1;
          const n = g.index ? g.index.count : (g.attributes.position ? g.attributes.position.count : 0);
          tris += Math.round(n / 3) * (o.isInstancedMesh ? o.count : 1);
        }
        if (o.material) [].concat(o.material).forEach(m => {
          const d = clean({ type: m.type, color: hex(m.color), emissive: hex(m.emissive), roughness: r3(m.roughness), metalness: r3(m.metalness),
            flatShading: m.flatShading || undefined, transparent: m.transparent || undefined, opacity: m.opacity < 1 ? r3(m.opacity) : undefined,
            wireframe: m.wireframe || undefined, maps: ['map', 'normalMap', 'roughnessMap', 'matcap', 'envMap', 'emissiveMap'].filter(k => m[k]) });
          if (!d.maps.length) delete d.maps;
          if (m.uniforms) {
            // 只留颜色和标量:看得出配色、粗糙度、速度;位置/贴图/噪声类参数没有复刻价值
            const u = Object.entries(m.uniforms).map(([k, x]) => [k, val(x && x.value)])
              .filter(([k, v]) => (typeof v === 'number' || (typeof v === 'string' && v[0] === '#')) && !/noise|resolution|viewport|dom|time$/i.test(k));
            if (u.length) d.uniforms = Object.fromEntries(u.slice(0, 12));
          }
          const key = JSON.stringify(d);
          if (mats.has(key)) mats.get(key).uses++; else mats.set(key, { ...d, uses: 1 });
        });
      });
      return clean({ bg: s.background ? (hex(s.background) || 'texture') : null, environment: !!s.environment || undefined,
        fog: s.fog ? clean({ color: hex(s.fog.color), near: r3(s.fog.near), far: r3(s.fog.far), density: r3(s.fog.density) }) : null,
        counts, geos, triangles: tris, lights, materials: [...mats.values()].sort((a, b) => b.uses - a.uses).slice(0, 8) });
    }).filter(s => s.triangles > 2 || s.lights.length).sort((a, b) => b.triangles - a.triangles).slice(0, 3);
    const cams = P.cams.slice(0, 4).map(c => ({ type: c.type, fov: r3(c.fov), zoom: r3(c.zoom), near: r3(c.near), far: r3(c.far), pos: c.position.toArray().map(r3) }));
    const r = P.renderers[0];
    const renderer = r ? { type: r.isWebGPURenderer ? 'WebGPU' : 'WebGL', toneMapping: r.toneMapping, exposure: r3(r.toneMappingExposure),
      outputColorSpace: r.outputColorSpace, shadows: !!(r.shadowMap && r.shadowMap.enabled),
      clearAlpha: r.getClearAlpha ? r3(r.getClearAlpha()) : null } : null;
    return { libs, renderer, cams, scenes, pageBg: getComputedStyle(document.body).backgroundColor };
  });
  await ctx.close();
  return { url: URL, canvasBox: box, shots, motion, ...data };
}
