# 第 6 步 · 交付

## `_3d/` 目录里放什么

放在 `template-inbox/_3d/{domain}-{yyyymmdd}/`,和模板包并排。不放进模板包:质量关卡第 11 项只允许包里有 `assets/` 一个目录。

```
_3d/{domain}-{yyyymmdd}/
  hero.js            唯一源文件(createHero)
  viewer.html        bundle.mjs 打出来的单文件,file:// 直接能看
  style-card.json    风格卡
  review/            hero.png、四个角度、turn.png(都是重建的截图;含原站截图的 cmp 图不放这里)
  refs/sources.json  Pexels 参考图来源(只在用了 Pexels 时有;参考图本身不放进来)
  README.md          来源、风格类型、新主体、帧率、审核打分和扣分理由、做了哪些简化、克制项
```

原站截图(`t0.png` 等)和 `scene.json` 只留在 scratchpad,**不进模板包和 `_3d/`**,交付后删掉。site-to-template 最后交接给用户时,顺带说一句 3D 的分数、`template-inbox/_3d/{domain}-{yyyymmdd}/viewer.html` 可以直接双击看(写完整路径)、换主体只要改 `buildSubject()`。

## 交回 site-to-template 的三样东西

由 site-to-template 放进它自己的产物。`prompt.md`、`App.tsx`、`preview.html` 不能引用包外的文件(包括 `_3d/`):代码整段贴进去,用到的素材放进包里的 `assets/`,预览再打成 `preview.zip`(见 `references/upload-guide.md`)。

**1. prompt.md 里的 3D 一节**(英文,如 `## Hero 3D scene`,和其他区块同格式)。开场技术栈加上 `three` 和版本号。这一节要写:

- 画布位置和尺寸(`absolute inset-0` 还是右侧 60%)、DOM 内容叠在上面的层级
- 风格卡的数值:背景、四个调色板颜色、材质 roughness/metalness/flatShading、三盏灯的颜色强度位置、相机 fov 和位置
- 主体的构成:按部件列(「head: convex hull of 14 points, radius 0.22 × 0.2 × 0.2, at (0, 1.05, 0.05)」),这样只凭提示词也能重建
- 动效:自转速度、浮动幅度、指针视差幅度、开场动画;没有的写 none
- 克制项:写进 Design constraints

**2. App.tsx 的 Hero 组件** —— 把 hero.js 原样贴进来(import 合并到文件顶部),外面包一层:

```tsx
import { useEffect, useRef } from "react";

function Hero3D() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const hero = createHero(ref.current!);
    return () => hero.dispose();
  }, []);
  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}
```

npm 里 `three/addons/...` 路径可以直接用(three r151 起有这个导出),不用改。

**3. preview.html 的 3D 部分** —— 在 `<head>` 加 importmap(和 viewer.html 里那段一样),在 Hero 区块里放 `<canvas id="hero3d">`,文件末尾:

```html
<script type="module">
/* hero.js 全文,去掉 export */
createHero(document.getElementById('hero3d'));
</script>
```

这样 preview.html 会多请求 `cdn.jsdelivr.net`(three)。site-to-template 第 5 步检查网络请求时,`cdn.jsdelivr.net` 也算允许的域名。
