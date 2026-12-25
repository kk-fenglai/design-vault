# 第 4 步 · 生成 App.tsx 和 preview.html

两个文件都**只看 prompt.md** 写。写 App.tsx 时不要打开 design-map.json 或截图——如果发现提示词不够写,说明提示词不合格,回第 3 步补提示词,而不是偷看。

## App.tsx

- 单文件,`export default function App()`,顶部 `import { motion } from "motion/react"` 和 `import { … } from "lucide-react"`
- 提示词 `Global styles` 一节的 CSS 放在文件顶部的注释块里,第一行 `/* index.css`,下一行起全是 CSS,最后一行 `*/`,这样访客复制源码时一并拿到。这段里不写注释(大注释里的注释关不上,后面的规则会丢),也不写 `Google Fonts: …` 这类说明文字,字体用 `@import url("…");`。关卡第 22 项检查
- 区块顺序、文案、类名和提示词一一对应;每个区块一个函数组件(`Nav`、`Hero`、`Features`……),都在同一个文件里
- 文案和数据(导航项、功能卡、价格档)放进文件顶部的 `CONTENT`,中英文挨着(SKILL.md「双语」),方便访客改
- 不引入提示词没提到的库;不请求任何网络资源(字体由 index.css 的 `@import`/`<link>` 负责)
- 写完用 `npx tsc --noEmit --jsx react-jsx --esModuleInterop --skipLibCheck --target es2022 --moduleResolution bundler --module esnext App.tsx` 粗检一下语法(在 design-vault 目录下跑,它有 react 类型;motion/lucide 的类型也在那里)。报 `Cannot find module` 以外的错才需要修

## preview.html

这是访客在 Design Vault 里直接看到的预览,会被放进 sandbox iframe,所以:

- **单文件**,所有 CSS 内联在 `<style>`,所有 JS 内联在 `<script>`
- Tailwind 先用 Play CDN 写和调试(第 6 步会用 `scripts/compile-preview.mjs` 换成预编译 CSS,所以 config 只写普通对象字面量,不要写函数或引用变量):`<script src="https://cdn.tailwindcss.com"></script>`,主题变量用 `<script>tailwind.config = { theme: { extend: { colors: {…}, fontFamily: { sans: […] } } } }</script>` 声明,类名和 App.tsx 保持一致(`bg-background`、`text-muted` 等要能解析)
- 字体用提示词里的 Google Fonts `<link>`
- 图标:把用到的 lucide 图标 SVG 内联(从 https://lucide.dev 的 SVG 复制,`stroke="currentColor" stroke-width="2" fill="none"`),加 `width/height` 属性对应 size
- 图片 / 视频只用提示词里给的地址:图库外链(`images.pexels.com`、`images.unsplash.com`、`videos.pexels.com`)或 `./assets/<slot>.webp` 相对路径;提示词写占位的位置用渐变实现;其他外部图片一律不用
- 只允许的外部请求:`cdn.tailwindcss.com`、`fonts.googleapis.com`、`fonts.gstatic.com`,加上素材用到的图库域名;有 3D Hero(three-hero 分支交回的片段)或平滑滚动(Lenis)时再加 `cdn.jsdelivr.net`(只用于 three / lenis)

### motion → CSS 对照

| motion/react | CSS |
|---|---|
| `initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.6,ease:"easeOut"}}` | `@keyframes rise{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}` + `.rise{animation:rise .6s cubic-bezier(0,0,.2,1) both}` |
| `staggerChildren: 0.08` | 子元素依次 `style="animation-delay:.08s"`、`.16s`、`.24s`… |
| `whileInView` + `viewport={{once:true}}` | `<script>` 里一个 `IntersectionObserver`,进入视口时加 `.in` 类;`.reveal{opacity:0;transform:translateY(24px);transition:opacity .6s,transform .6s}` `.reveal.in{opacity:1;transform:none}` |
| `whileHover={{y:-4}}` | `.card{transition:transform .3s}.card:hover{transform:translateY(-4px)}` |
| Tailwind 的 `hover:` 类 | Play CDN 直接支持,原样写;但要加 `transition-colors` / `transition-transform` 和 `duration-*`,否则验收时读不到过渡参数 |
| 吸顶导航 | `sticky top-0 z-40` + 和原站一样的 backdrop-blur |
| 循环动画(渐变漂移、浮动) | 直接 `@keyframes` + `animation: … infinite` |
| 鼠标视差(motion `useMotionValue` + `useSpring` 或 rAF lerp) | `<script>` 里 `pointermove` 记下指针,`requestAnimationFrame` 里每层 `x += ((px - cx) * factor - x) * 0.1`,写 `style.translate` |
| Lenis 平滑滚动(`import Lenis from "lenis"`) | `<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js">` + `const lenis = new Lenis(options); function raf(t){ lenis.raf(t); requestAnimationFrame(raf) } requestAnimationFrame(raf)`;CSS 加 `html.lenis{height:auto} .lenis.lenis-smooth{scroll-behavior:auto}` |
| clip-path 揭示 | 初始 `clip-path: <from>`,`.in` 时 `clip-path: <to>`,`transition: clip-path <dur> <ease> <delay>`;由同一个 IntersectionObserver 加 `.in` |
| `prefers-reduced-motion` | `@media (prefers-reduced-motion: reduce){ *{animation:none!important;transition:none!important} .reveal{opacity:1;transform:none} }`;整屏的开场或加载画面不能只关动画,要直接隐藏:元素上加 `motion-reduce:hidden`(在 `<style>` 里写 `display:none` 会被元素上的 `flex` 盖过去) |

### 骨架

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family={Family}:wght@400;500;600;700&display=swap" rel="stylesheet">
<script src="https://cdn.tailwindcss.com"></script>
<script>
tailwind.config = { theme: { extend: {
  colors: { background: "{hex}", surface: "{hex}", foreground: "{hex}", muted: "{hex}", accent: "{hex}", line: "{rgba}" },
  fontFamily: { sans: ["{Family}", "ui-sans-serif", "system-ui", "sans-serif"] },
} } };
</script>
<style>
  html { background: {hex}; color: {hex}; -webkit-font-smoothing: antialiased; }
  /* 提示词 Global styles 里的特效 CSS 原样放这里 */
  /* 动画对照表里的 keyframes */
</style>
</head>
<body class="min-h-screen bg-background text-foreground font-sans">
<main class="relative min-h-screen">
  <!-- 背景层 -->
  <!-- header / sections / footer,顺序与 prompt.md 一致 -->
</main>
<script>
  // IntersectionObserver 让 .reveal 进入视口时加 .in
  const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { rootMargin: "-80px" });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
</script>
</body>
</html>
```

### 注意

- Tailwind Play CDN 不支持 v4 的 `@theme`,所以预览里的主题用 `tailwind.config` 声明;App.tsx 里才用 `@theme inline`。两边的颜色名要一样
- 任意值类名(`py-[88px]`、`grid-cols-[1.2fr_1fr]`)Play CDN 支持,放心用
- sandbox iframe 里没有 `allow-same-origin`,不要 `fetch`;`localStorage` 只用来记语言,读写都包 try/catch
- 文件开头不要有 BOM,保存为 UTF-8
