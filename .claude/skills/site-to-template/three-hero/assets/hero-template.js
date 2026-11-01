// hero.js —— 3D Hero 的唯一源文件。preview.html 和 App.tsx 都内嵌这一份,不要分叉。
// 约定:export function createHero(canvas, opts) → { dispose }
//   opts.az / opts.el:审核用。az 是相对正式机位的方位角偏移(0 = 正式机位的方向,90 = 转到侧面),el 是仰角(度)
//   opts.time:审核用,冻结在第 t 秒,截图稳定
//   opts.bg === false:不画背景,方便和原站截图叠看
// 只依赖 three(importmap 里的 "three" 和 "three/addons/")。
import * as THREE from 'three';

// ── 风格卡:从 style-card.json 抄过来,改风格只改这里 ─────────────────
const STYLE = {
  background: '#1c1430',
  backgroundGradient: null, // 例 ['#3d2c6a', '#150b28']:中心 → 边缘的径向渐变;null 用纯色
  palette: { primary: '#e8735e', secondary: '#b9a3d6', accent: '#3ec6c0', dark: '#3f2043' },
  extra: {}, // 小面积颜色(墙面高光、项圈、地毯……),风格卡 extra 里有什么就抄什么
  floor: 'shadow', // 'shadow' 漂浮主体下的阴影圆盘;'none' 场景自带地面(diorama)
  material: { kind: 'standard', roughness: 0.8, metalness: 0, flatShading: false },
  light: {
    hemi: { sky: '#d9c8ff', ground: '#3a1f55', intensity: 1.2 },
    key: { color: '#fff1e0', intensity: 2.2, pos: [4, 6, 5] },
    rim: { color: '#ff7eb6', intensity: 1.0, pos: [-5, 3, -4] },
    shadows: true,
  },
  // shiftX:正式机位下把画面整体左右平移(-0.5 ~ 0.5,正数 = 主体往右),给 DOM 标题留位置;审核转角度时不生效
  camera: { fov: 25, pos: [5.75, 1.75, 5.75], target: [0, 0.6, 0], shiftX: 0 },
  motion: { idleSpin: 0.15, floatAmp: 0.05, parallax: 0.25 }, // 弧度/秒、单位、弧度
};

// ── 主体:换主体只改这里 ──────────────────────────────────────────
function buildSubject() {
  const g = new THREE.Group();
  const mat = c => new THREE.MeshStandardMaterial({ color: c, roughness: STYLE.material.roughness,
    metalness: STYLE.material.metalness, flatShading: STYLE.material.flatShading });
  const body = new THREE.Mesh(new THREE.IcosahedronGeometry(0.6, 1), mat(STYLE.palette.primary));
  body.position.y = 0.6; body.castShadow = true;
  g.add(body);
  return g;
}

// 径向渐变背景(原站背景是着色器渐变时用,如 uColorInner/uColorOuter)
function radial(inner, outer) {
  const c = document.createElement('canvas'); c.width = c.height = 512;
  const g = c.getContext('2d'), grd = g.createRadialGradient(256, 256, 0, 256, 256, 362);
  grd.addColorStop(0, inner); grd.addColorStop(1, outer);
  g.fillStyle = grd; g.fillRect(0, 0, 512, 512);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function createHero(canvas, opts = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: opts.bg === false });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = STYLE.light.shadows;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  if (opts.bg !== false) scene.background = STYLE.backgroundGradient ? radial(...STYLE.backgroundGradient) : new THREE.Color(STYLE.background);

  const cam = new THREE.PerspectiveCamera(STYLE.camera.fov, 1, 0.1, 100);
  const target = new THREE.Vector3(...STYLE.camera.target);
  const base = new THREE.Vector3(...STYLE.camera.pos).sub(target);
  const sph = new THREE.Spherical().setFromVector3(base);
  const reviewing = opts.az != null || opts.el != null;
  if (opts.az != null) sph.theta += THREE.MathUtils.degToRad(opts.az);
  if (opts.el != null) sph.phi = THREE.MathUtils.degToRad(90 - opts.el);

  const L = STYLE.light;
  scene.add(new THREE.HemisphereLight(L.hemi.sky, L.hemi.ground, L.hemi.intensity));
  const key = new THREE.DirectionalLight(L.key.color, L.key.intensity);
  key.position.set(...L.key.pos); key.castShadow = L.shadows;
  key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 6;
  scene.add(key);
  const rim = new THREE.DirectionalLight(L.rim.color, L.rim.intensity);
  rim.position.set(...L.rim.pos); scene.add(rim);

  if (STYLE.floor === 'shadow') {
    const floor = new THREE.Mesh(new THREE.CircleGeometry(3, 48), new THREE.ShadowMaterial({ opacity: 0.25 }));
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  }

  const subject = buildSubject();
  scene.add(subject);

  // 视差:指针位置 → 相机方位角小幅偏移
  const pointer = { x: 0, y: 0 }, eased = { x: 0, y: 0 };
  const onMove = e => { pointer.x = e.clientX / innerWidth * 2 - 1; pointer.y = e.clientY / innerHeight * 2 - 1; };
  addEventListener('pointermove', onMove);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false); cam.aspect = w / h;
    if (STYLE.camera.shiftX && !reviewing) cam.setViewOffset(w, h, -STYLE.camera.shiftX * w, 0, w, h);
    cam.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize); ro.observe(canvas); resize();

  const clock = new THREE.Clock();
  let raf = 0;
  const frame = () => {
    const t = opts.time ?? clock.getElapsedTime();
    const m = reduced || opts.time != null ? 0 : 1;
    eased.x += (pointer.x - eased.x) * 0.05; eased.y += (pointer.y - eased.y) * 0.05;
    subject.rotation.y = t * STYLE.motion.idleSpin * m;
    subject.position.y = Math.sin(t * 1.2) * STYLE.motion.floatAmp * m;
    const s = sph.clone();
    s.theta += eased.x * STYLE.motion.parallax * m; s.phi += eased.y * STYLE.motion.parallax * 0.4 * m;
    cam.position.setFromSpherical(s).add(target); cam.lookAt(target);
    renderer.render(scene, cam);
    window.__heroReady = true;
    if (opts.time == null) raf = requestAnimationFrame(frame);
  };
  frame();

  return {
    dispose() {
      cancelAnimationFrame(raf); ro.disconnect(); removeEventListener('pointermove', onMove);
      scene.traverse(o => { o.geometry?.dispose(); [].concat(o.material || []).forEach(m => m.dispose()); });
      renderer.dispose();
    },
  };
}
