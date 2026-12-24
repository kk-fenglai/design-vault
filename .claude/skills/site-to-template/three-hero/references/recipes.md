# 第 4 步 · 重建配方

从 `assets/hero-template.js` 复制一份到工作目录当 `hero.js`,先把风格卡数值填进 `STYLE`,再按 `type` 改 `buildSubject()`。**一个文件、只依赖 three**:preview.html 和 App.tsx 都内嵌它,所以不要拆文件、不要引 R3F。附加模块只从 `three/addons/` 引(importmap 已映射)。

通用规则:

- 所有颜色从 `STYLE.palette` 和 `STYLE.extra` 取,不要在部件里写死新颜色
- 风格卡里的 `backgroundGradient`、`floor`、`camera.shiftX` 原样抄进 `STYLE`,模板已经支持
- 部件都 `castShadow = true`;地面用模板里的 ShadowMaterial 圆盘
- 随机数用固定种子(下面的 `rng`),每次渲染一样,审核截图才可比
- 三角面目标:主体 ≤ 20k,整场景 ≤ 60k;手机上要能 50fps 以上
- 尺度:主体高度约 1.2 个单位,底部在 y=0,模板的相机和灯光就是按这个尺度调的

```js
// 固定种子随机数,放在 buildSubject 上面
let seed = 7; const rng = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
```

## lowpoly · 凸包切面(动物、人物、石头、植物)

每个身体部件 = 10–20 个点的凸包,天然就是大切面。点在椭球表面随机取,轻微抖动。

```js
import { ConvexGeometry } from 'three/addons/geometries/ConvexGeometry.js';

function hull(rx, ry, rz, n = 14, jitter = 0.12) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const u = rng() * 2 - 1, a = rng() * Math.PI * 2, r = Math.sqrt(1 - u * u);
    const j = 1 + (rng() * 2 - 1) * jitter;
    pts.push(new THREE.Vector3(r * Math.cos(a) * rx * j, u * ry * j, r * Math.sin(a) * rz * j));
  }
  return new ConvexGeometry(pts);
}
const facet = c => new THREE.MeshStandardMaterial({ color: c, roughness: STYLE.material.roughness, flatShading: true });
// 例:猫的头 = hull(0.22, 0.2, 0.2) 放在 (0, 1.05, 0.05);耳朵 = 4 个点的凸包(三棱锥)
```

- 切面太碎(细长三角多)→ 减少点数、减小 jitter;想要原图那种「大块平面」用 8–12 点
- 四肢、尾巴:`TubeGeometry(curve, 6, r, 5)`,段数和径向分段都压低,再 `flatShading`
- 左右对称部件用 `mesh.clone()` 再 `position.x *= -1`,**不要** `scale.x = -1`(会翻转绕序,平面着色出错)
- 想要「烘焙感」的柔和:给材质加 `emissive: STYLE.palette.dark, emissiveIntensity: 0.15`,压低相邻面明暗差

## clay · 圆角玩具(道具、家具、设备、房间)

```js
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const clay = c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.85, metalness: 0 });
const box = (w, h, d, c, r = Math.min(w, h, d) * 0.12) => {
  const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), clay(c)); m.castShadow = m.receiveShadow = true; return m;
};
// 曲线轮廓的侧板:Shape 画外形 → ExtrudeGeometry({ depth, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 4 })
// 圆柱、按钮:CylinderGeometry 加 segments 32;球形按钮 SphereGeometry 半球
```

- 黏土感三要素:圆角(半径约短边 10–15%)、roughness 0.8+、半球光把暗部染成背景色(`hemi.ground` 用背景的深色)
- 原站是烘焙贴图(探针没有灯光)时,加 `scene.environment` 会让颜色发灰,不要加;用 hemi + key + rim 三盏灯就够。烘焙图的颜色就是最终屏幕色,而实时光照会把颜色压暗,所以灯要比模板默认亮:**起步 hemi 2.0、key 3.0**,再对着对比图调到主色亮度一致
- 烘焙图墙角、物体底部那圈柔和的暗(AO),用顶点色假装一下:

```js
// 越靠近 y=0(地面)越暗;墙面、大件物体用
function fakeAO(geo, strength = 0.35, height = 0.4) {
  const p = geo.attributes.position, c = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) { const k = 1 - strength * Math.max(0, 1 - p.getY(i) / height); c.set([k, k, k], i * 3); }
  geo.setAttribute('color', new THREE.BufferAttribute(c, 3)); return geo;
}
// 材质加 vertexColors: true;几何体的 y 要是世界高度(先摆好再烘,或用 geo.translate 对齐)
```
- 发光屏幕:`MeshBasicMaterial` 配 CanvasTexture 画一个径向渐变,不要上 bloom

## glossy · 光泽/玻璃/金属

```js
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
const glossy = c => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.1, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.1 });
// 玻璃:transmission: 1, thickness: 0.5, roughness: 0.05, ior: 1.5
```

注意:`scene.environment` 要在 `createHero` 里拿到 `renderer` 之后设置,所以 glossy 配方的这几行写在 `createHero` 里,不在 `buildSubject` 里。

## shader-blob · 流动的球

自己写的噪声位移,不要抄原站着色器。

```js
const blob = new THREE.Mesh(new THREE.IcosahedronGeometry(0.8, 64), new THREE.MeshStandardMaterial({ color: STYLE.palette.primary, roughness: 0.3 }));
blob.material.onBeforeCompile = sh => {
  sh.uniforms.uTime = { value: 0 }; blob.userData.shader = sh;
  sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>', `
    float w = sin(position.x * 3.0 + uTime) * sin(position.y * 2.5 + uTime * 0.8) * sin(position.z * 2.0 + uTime * 1.2);
    vec3 transformed = position + normal * w * 0.12;`);
};
// 帧循环里:if (blob.userData.shader) blob.userData.shader.uniforms.uTime.value = t;
```

## particles · 粒子云

```js
const N = 4000, pos = new Float32Array(N * 3);
for (let i = 0; i < N; i++) { const r = 1.5 + rng() * 1.5, a = rng() * 6.283, u = rng() * 2 - 1;
  pos.set([Math.sqrt(1 - u * u) * Math.cos(a) * r, u * r, Math.sqrt(1 - u * u) * Math.sin(a) * r], i * 3); }
const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: STYLE.palette.accent, size: 0.02, sizeAttenuation: true, transparent: true, opacity: 0.8, depthWrite: false }));
```

## gradient-bg · 全屏渐变

正交相机 + 全屏平面 + 自己写的片元着色器(两三个颜色按 uv 和时间混合)。这种类型的 Hero 主体其实是 DOM,3D 部分只是背景,保持简单。

## diorama · 小场景

拆成「房间壳(地板 + 两面墙,clay 配方)」+ 道具。道具各用一个小函数,换主体时换道具,壳和灯光不动。正交感的构图用 fov 20–25 的透视相机拉远即可。`STYLE.floor = 'none'`(房间自带地板)。

- 范围是整个场景时,**道具数量和原站相当**(看 `subject.props`),每件换成自己设计的同类物件(原站是街机 → 可以做自动售货机;原站是书架 → 做层板加几个几何摆件)。空房间只放一个主体,第一眼就输了
- 道具也是 clay 配方:圆角盒拼装,每件 3–8 个部件就够,不追细节
- 原站墙上有大字(如「01 Basics」)属于文案,不要搬;可以留一块同色的空墙面,或者放一个抽象图形

## 用现成网格(实验)

只在主体是写实/有机形态、凸包和圆角盒都做不像时才考虑:用图片转 3D 服务生成 GLB,然后在 `buildSubject` 里用 `GLTFLoader` 加载并**整体换成风格卡的材质**(`mesh.material = facet(...)` 或 `clay(...)`),再 `SimplifyModifier` 减面。GLB 文件要放进模板包的 `assets/`,预览打成 `preview.zip`,preview.html 就不再是纯单文件,所以这是例外路径,交接时要告诉用户。可用的免费服务和调用方式见 `mesh-route.md`(如果还没有这个文件,说明这条路还没验证通过,不要走)。
