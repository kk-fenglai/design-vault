# 3D 分支 · 3D Hero → 风格卡 → 原创重建

这是 site-to-template 的子流程,不单独触发。site-to-template 第 1 步的 `detect-3d.js` 判定页面有 3D Hero 时,从这里开始,做完把结果交回 site-to-template 的第 3、4 步。

目标:看懂原站的 3D 是**什么风格**(切面、材质、灯光、相机、动效),写成风格卡,再按风格卡用代码重建一个**原创**的 3D 场景。主体可以和原站同类,也可以换成用户指定的新主体。

**路径约定**:本文出现的 `references/`、`scripts/`、`assets/` 都在 `C:/Users/davin/.claude/skills/site-to-template/three-hero/` 下面(下文记作 `$TH`),跑脚本时写全路径,例如 `node "$TH/scripts/bundle.mjs" …`。

## 版权红线

- 只借风格参数(颜色、粗糙度、灯光、相机、动效节奏)。**不取**对方的模型文件(.glb/.gltf/.splinecode)、贴图、着色器源码、顶点数据。探针只读参数和 uniform 数值,本来就不碰这些
- 原站主体有辨识度(品牌吉祥物、知名角色、logo 造型)时,**必须换主体**,不能「照原样」,换个性别或颜色不算换
- 原站截图只放 scratchpad 做对照,不进模板包和 `_3d/`;对方域名只在风格卡 `source` 和 README「来源」一行出现
- Pexels 照片只当造型参考,不贴进场景、不放进模板包和 `_3d/`;来源记进 `refs/sources.json`

## 前置条件

- Playwright MCP(`mcp__playwright__*`),没有就停下来,告诉用户安装命令,和 site-to-template 一样
- Node(跑 bundle.mjs、pexels.mjs)、Python + Pillow(跑 palette.py、sheet.py)。Windows 上用 `python`,不是 `python3`,并且带 `PYTHONUTF8=1`
- 换主体并且要搜图时需要 `PEXELS_API_KEY` 环境变量。没有就请用户到 https://www.pexels.com/api/ 免费申请、自己设好;**不要让用户把 key 贴进对话**。不搜图也能做:让用户给一张参考图,或者直接凭常识造型

## 脚本怎么跑(两个 Playwright 脚本通用)

`references/` 里的 `probe-capture.js`、`review-capture.js` 是完整的 `async (page) => {…}` 函数,带 `__占位符__`。用 sed 替换占位符后写到 `C:/Users/davin/OneDrive/Desktop/front_end/.playwright-mcp/<名字>.js`,再用 `mcp__playwright__browser_run_code_unsafe` 的 **`filename`** 参数运行(只有这个目录能被读到;用 `code` 参数整段贴也行但很长)。截图路径写 scratchpad 的绝对路径(正斜杠)。用完删掉 `.playwright-mcp` 里的临时脚本。

## 流程

每一步开始时再读对应的 reference,不要一开始全读。

### 第 0 步 · 问清楚(一次问完)

先看一眼 `detect-3d.js` 的结果和首屏截图,知道 3D 画的是什么,再用 AskUserQuestion 一次问:

1. **主体**:照原样的同类主体(原站是街机就做一台街机),还是换成新主体(让用户写是什么)。原站主体有辨识度时只给「换主体」
2. **范围**:整个 3D 场景(房间连同全部道具),还是只做其中一件(只做角落里的那只狗)。原站 3D 就是单个物体时不用问

工作目录用 scratchpad 下的 `3d-capture/{domain}/`,审核截图放它下面的 `review/`。

范围是「整个场景」时,道具数量要和原站相当(差 2 件以内),换成自己设计的同类道具;只换掉要换的主体、其余留空,会显得空荡,第 5 步「主体」项按「场景完整度」扣分。

### 第 1 步 · 探针采集

读 `references/probe-capture.js` 顶部注释,替换 `__URL__`、`__OUT__` 后运行。它会:页面加载前注入 `__THREE_DEVTOOLS__` 钩子 → 找最大的画布 → 采相机的静置/指针/滚动变化 → 截 `t0`、`mouse-left`、`mouse-right`、`t3` 四张 → 读场景(灯光、材质、uniform 颜色、三角面数、相机、渲染器)。返回值用 Write 存成 `scene.json`。

看结果先判断能走多远:

- `libs.three` 有版本号、`scenes` 非空 → 正常,参数可用(`webgpuContexts: 1`、`renderer.type: WebGPU` 也算正常,材质会是 `NodeMaterial` 系列,颜色照读;重建一律用 WebGLRenderer)
- `libs.three` 为 null 但 `webglContexts > 0` → 不是 Three.js(或者打包时去掉了钩子),参数拿不到,**只靠截图**做风格卡,告诉用户精度会低一些
- `libs.spline` 为 true → Spline 场景,同样只靠截图
- `canvasBox` 为 null → 探针没找到 3D 画布(和 detect-3d 结论矛盾),回 site-to-template 按普通网页做,3D 区域用渐变占位

### 第 2 步 · 写风格卡

读 `references/style-card.md`。先打开 `t0.png` 看 3D 区域在哪(画布铺满页面时左边常是 DOM 标题),框出 `--box x,y,宽,高`(像素,以截图左上角为原点),跑两次 palette.py:一次框整个 3D 区域(场景色),一次框主体(主体色)。再结合 scene.json 和截图写 `style-card.json`:风格类型、背景、四色调色板 + extra、材质、三盏灯、相机、动效、构图、克制项。**动效只写采到的**。

### 第 3 步 · 新主体的造型参考(只在换主体时)

- 有 `PEXELS_API_KEY`:`node scripts/pexels.mjs "<英文关键词>" <工作目录>/refs --n 6`,关键词写「主体 + 姿势 + plain background」(如 `sitting cat side view plain background`)。下载后看图,挑 1–2 张**单个主体、干净背景、侧面或四分之三角度**的,其余删掉
- 用户给了图:直接用
- 都没有:凭常识造型,在 README 里写明

把新主体写进风格卡 `subject.new`,并列出要做的部件(头、身体、四肢、尾巴……)和大致比例。

### 第 4 步 · 重建

读 `references/recipes.md`。复制 `assets/hero-template.js` 为工作目录里的 `hero.js`,先填 `STYLE`,再按风格类型写 `buildSubject()`。写的时候**只看风格卡和造型参考图**,不看原站截图。然后:

```bash
node scripts/bundle.mjs <工作目录>/hero.js <工作目录>/viewer.html
```

### 第 5 步 · 审核(最多三轮)

读 `references/review-capture.js` 顶部注释,三个占位符:`__VIEWER__` 填 `file:///<工作目录>/viewer.html`,`__OUT__` 填 `<工作目录>/review`,`__ANGLES__` 填 `[[0,15],[90,15],[180,15],[270,15]]`(az 相对正式机位:0 正面、90 侧面、180 背面)。它会出四个角度 + 正式机位 `hero.png`,并返回帧率、`visibility` 和控制台错误;`visibility` 不是 `visible` 时帧率不可信,重跑一次。diorama 这类只做了两面墙的场景,背面看到墙背是正常的,只检查有没有破面和穿模。然后拼两张图并打开看:

```bash
# cmp 含原站截图,放 scratchpad 根目录,不进工作目录、模板包和 `_3d/`
PYTHONUTF8=1 python scripts/sheet.py <scratchpad>/3d-cmp-{domain}.png <t0.png>:original <review>/hero.png:rebuild
PYTHONUTF8=1 python scripts/sheet.py <review>/turn.png <review>/az0_el15.png:front <review>/az90_el15.png:side <review>/az180_el15.png:back <review>/az270_el15.png:side2 --height 300
```

按这张表打分,写进 README:

| 项 | 看什么 | 分 |
|---|---|---|
| 色板 | 主色、背景、暗部颜色和原站一致 | 20 |
| 材质 | 软硬、哑光/光泽、切面大小 | 20 |
| 光感 | 明暗方向、阴影软硬、暗部染色 | 20 |
| 构图 | 相机角度、主体大小和位置 | 15 |
| 主体 | 照原样:同类物体的特征都在;换主体:一眼认得出是新主体;范围是整个场景时还看道具是否齐全 | 15 |
| 工程 | 四个角度都没有破面/穿模、帧率 ≥ 50、无控制台错误 | 10 |

每一项都要写**扣分理由**(看着对比图写「原站有 6 件道具,重建只有 2 件,-4」这种),不能只给数字;拿不准时往低打。**≥ 85 分才交付**。不到就按最低的项改 `hero.js` 再审,三轮还不到就停下来,把分数和差距告诉用户,让用户决定。

### 第 6 步 · 交付

读 `references/handoff.md`。把 3D 文件放进 `template-inbox/_3d/{domain}-{yyyymmdd}/`,和模板包并排,不放进包里;把提示词段落、App.tsx 组件、preview.html 片段交回 site-to-template 的第 3、4 步。最后删掉 scratchpad 里的 `3d-capture/{domain}/`(审核截图先复制到 `_3d/{domain}-{yyyymmdd}/review/`)和 `.playwright-mcp` 里的临时脚本。`3d-cmp-{domain}.png` 留在 scratchpad,把完整路径告诉用户看,不放进模板包和 `_3d/`;它会在 site-to-template 第 5 步验收后随其他临时图片一起被 `cleanup-temp.py` 删除,所以要在那之前给用户看。

## 异常处理

- 页面要登录、被拦、6 秒后画布还是空的:告诉用户,请他换页面或给截图;给截图就跳过第 1 步的探针,只做风格卡,颜色和参数写「约」
- 着色器很重的站(lusion、igloo 这类,材质全是 ShaderMaterial):风格类型多半是 shader-blob / particles / gradient-bg,uniform 里的颜色最可靠,效果用自己写的着色器近似,README 写明「效果为近似重建」
- 照片级写实的人物或动物:纯代码做不像。告诉用户两条路:改成风格化(低多边形/黏土),或者用付费的图片转 3D 服务(Meshy、Tripo),本流程默认不走付费
- 用户要「直接把模型扒下来」:不做,解释一句,按风格卡重建
