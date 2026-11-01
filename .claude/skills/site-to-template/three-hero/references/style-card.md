# 第 2 步 · 写风格卡

风格卡 `style-card.json` 是后面所有步骤的唯一依据:重建时只看它和造型参考图,**不再回看原站截图**(和 site-to-template 的「只凭提示词还原」同一个道理——风格卡写不出来的东西,说明还没看懂)。

## 数据来源和优先级

1. `scene.json`(探针):相机 fov 和位置、灯光、材质类型/颜色/粗糙度、着色器 uniform 里的颜色、三角面数、是否 flatShading、动效采样
2. `palette.py` 跑 `t0.png`:画面上真正看到的颜色和面积占比
3. 看截图(`t0`、`mouse-left/right`、`t3`):轮廓、切面大小、软硬、光感

**截图是真相**:探针读到 `MeshBasicMaterial + map` 且没有灯光,说明光影是**烘焙进贴图**的(threejs-journey 就是这样),这时颜色以 palette 为准,灯光要自己配出截图里的明暗方向;读到 ShaderMaterial,颜色看 uniform(`u_color`、`u_bgColor`、`u_color0/1`……)。

## 判断风格类型(决定第 4 步用哪个配方)

| type | 截图特征 | 探针特征 |
|---|---|---|
| `lowpoly` | 大块平整切面、硬棱 | `flatShading: true`,或面数少且法线不平滑 |
| `clay` | 圆角、哑光、柔和阴影、玩具感 | Standard/Basic+烘焙贴图,roughness ≥ 0.7,metalness 0 |
| `glossy` | 高光、反射、玻璃/金属 | Physical/Standard,roughness ≤ 0.3,有 envMap/environment |
| `shader-blob` | 一团流动的球/液体/渐变体 | ShaderMaterial、uniform 有 time/noise,几何是球或平面 |
| `particles` | 点、星空、粒子云 | Points/InstancedMesh,大量实例 |
| `gradient-bg` | 全屏流动渐变,没有明显物体 | 全屏 PlaneGeometry + ShaderMaterial,三角面 ≈ 2 |
| `diorama` | 一个小房间/场景,多件道具 | 多个网格,烘焙贴图,正交或小 fov 相机 |

混合的(如 lusion:粒子 + 光泽球)写主类型,`secondary` 里写次类型。

## 格式

```json
{
  "source": "https://example.com(只在这里出现一次)",
  "type": "clay",
  "secondary": [],
  "scope": "whole-scene | single-subject",
  "background": "#1c1430",
  "backgroundGradient": ["#3d2c6a", "#150b28"],
  "palette": { "primary": "#e8735e", "secondary": "#b9a3d6", "accent": "#3ec6c0", "dark": "#3f2043" },
  "extra": { "wallLight": "#e6c8e8", "collar": "#e0543a", "rug": "#4cc4c8" },
  "paletteShares": "primary 31%, secondary 22% ...(palette.py 的结果,写给人看)",
  "material": { "kind": "standard", "roughness": 0.8, "metalness": 0, "flatShading": false, "bakedLook": true },
  "form": {
    "edges": "圆角半径约为部件短边的 12%",
    "facets": "无切面 / 大切面(每个部件 10–20 个顶点的凸包)",
    "detail": "只有色块,没有贴图细节;小部件用纯色凸起表示"
  },
  "light": {
    "hemi": { "sky": "#d9c8ff", "ground": "#3a1f55", "intensity": 1.2 },
    "key": { "color": "#fff1e0", "intensity": 2.2, "pos": [4, 6, 5] },
    "rim": { "color": "#ff7eb6", "intensity": 1.0, "pos": [-5, 3, -4] },
    "shadows": true
  },
  "camera": { "fov": 25, "pos": [5.75, 1.75, 5.75], "target": [0, 0.6, 0], "shiftX": 0.2, "orthographic": false },
  "floor": "none",
  "motion": {
    "intro": "开场相机从 z=7 推到 z=17.5,约 2 秒(探针 idle 采样)",
    "idleSpin": 0.15, "floatAmp": 0.05, "parallax": 0.25,
    "scroll": "滚动不驱动相机 / 滚动时相机沿 … 移动"
  },
  "composition": "主体在画布右侧 2/3,占画布高度约 60%;左侧留给 DOM 标题",
  "restraint": ["不加辉光/bloom", "不加贴图细节", "背景纯色不加渐变"],
  "subject": {
    "original": "一只低多边形法斗坐在宠物窝里",
    "new": "一只低多边形猫坐在同样的窝里",
    "parts": [
      { "name": "body", "shape": "坐姿梨形,下宽上窄", "size": "高 0.55,宽 0.35", "color": "dark" },
      { "name": "head", "shape": "略扁的多面体", "size": "直径约身体宽的 0.7", "color": "dark" },
      { "name": "ears", "shape": "三棱锥 ×2,内侧粉色", "size": "高约头的 0.5", "color": "dark + extra.innerEar" }
    ],
    "props": ["(范围是整个场景时)列出原站每件道具和你要换成的同类道具,数量相当"]
  }
}
```

字段说明:

- `backgroundGradient`:原站背景是着色器渐变(uniform 里有 inner/outer 两个颜色)或截图里看得出中心亮、边缘暗时填,`[中心色, 边缘色]`;纯色背景写 null
- `extra`:四色调色板放不下的小面积颜色,按用途命名。重建时 extra 里没有的颜色不许出现
- `camera.shiftX`:原站主体偏在画布一侧(另一侧给 DOM 标题)时填,-0.5 ~ 0.5,正数 = 主体往右
- `floor`:漂浮的单个物体用 `"shadow"`(模板自带阴影圆盘);diorama 或自带地面的场景用 `"none"`
- `subject.parts`:新主体按部件列形状、尺寸、颜色,第 4 步照着搭;Pexels 参考图有的话,比例从参考图量

- `motion` 只写采到的:`idle` 四次采样相机不动 → 没有自动相机动画;`mouse.left/right` 和 idle 一样 → 没有指针视差。**没采到的不要编**,和 site-to-template 一样
- `restraint`(克制项)至少写一条:这个风格刻意**不做**什么。重建时最容易手痒加 bloom、加环境贴图、加噪点,克制项就是拦这个的
- `subject.new` 在第 3 步定下来后再填
