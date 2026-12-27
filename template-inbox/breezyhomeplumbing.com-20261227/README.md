# Tillerby · Local Plumber & Home Repair Website

来源：https://www.breezyhomeplumbing.com/（仅记录出处；本模板为按其视觉语言重建的原创实现，不含对方的代码、文案或素材）
生成：2026-12-27，site-to-template

**给谁用：** 本地的水管维修公司，也适合电工、屋顶、装修这类上门服务的小公司。

## 上传

`gh workflow run upload-template.yml -f dir=breezyhomeplumbing.com-20261227 -f track=live`（建草稿，不发布）

## 怎么改成自己的

店名、电话、颜色、照片、服务、价格、城镇和营业时间都在文件开头的 `CONTENT` 里，中英文挨着。评价、姓名、价格、地址都是示例，上线前要换。报价表单只检查填写，没有真正发送，要接到自己的收件箱（代码里搜 `Send new FormData`）。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字体 Poppins | 标题 Gabarito，正文 Hanken Grotesk，中文 Noto Sans SC（标题 800） |
| 吉祥物 logo、带车身广告的照片 | 自画水滴标志、图库照片 |
| 评价人头像和 Google 标志 | 去掉，页面写明评价是示例 |
| 橙底白字按钮（对比度不够） | 橙底深蓝字 |
| 蓝色 #2d7cc7 上的字（对比度不够） | #1f69ae |
| 输入框只有占位提示 | 加上看得见的标签、出错和完成状态 |

原站没有、按同一套视觉加上的三段：上门流程 + 价格、完工案例、服务范围 + 营业时间。

## 素材来源

| 位置 | 内容 | 作者 | 许可 |
|---|---|---|---|
| hero / heroPhone | 戴手套的手在接管件 | [Sergei Starostin](https://www.pexels.com/photo/professional-plumber-installing-a-radiator-pipe-29226620/) | Pexels License |
| about | 师傅蹲在浴室检查马桶底部 | [Kathleen Austin Kuhn](https://www.pexels.com/photo/senior-man-conducting-bathroom-inspection-with-device-32497162/) | Pexels License |
| work1 | 白色厨房 | [Smart Renovations](https://www.pexels.com/photo/modern-white-kitchen-with-large-island-and-sink-31913354/) | Pexels License |
| work2 | 步入式淋浴间 | [Curtis Adams](https://www.pexels.com/photo/elegant-modern-bathroom-interior-with-shower-36777589/) | Pexels License |
| work3 | 独立浴缸 | [Curtis Adams](https://www.pexels.com/photo/white-ceramic-bathtub-near-wooden-windows-with-shutters-5502226/) | Pexels License |
| work4 | 双盆浴室柜 | [Barion McQueen](https://www.pexels.com/photo/white-ceramic-sink-with-stainless-steel-faucet-3946665/) | Pexels License |
| work5 | 厨房抽拉龙头 | [Erik Mclean](https://www.pexels.com/photo/stainless-steel-faucet-near-white-window-blinds-7616654/) | Pexels License |
| work6 | 小浴室 | [Peter Vang](https://www.pexels.com/photo/modern-white-tiled-bathroom-interior-design-38483624/) | Pexels License |

图标是 lucide（ISC）。照片里的人是图库模特，没有当成评价人。

## 检查清单

- [x] 开场写明用途、第一眼、依赖库、素材和字体
- [x] 每个区块都有 Layout、Style、Content、Motion，数值写全
- [x] 六个宽度都写了排法，左右边距不归零
- [x] 写了减少动效、禁令和验收项
- [x] 没有形容词式描述，没有对方域名

## 验收记录

自动测试 22 项全部通过（第 1、2、3 轮都是）。

| 轮 | compare（对齐后） | 整页评审 | 菜单和表单画面评审 | 六条实用标准 | 结论 |
|---|---|---|---|---|---|
| 1 | 98 | 14 / 25，最低 1 | 20 / 25，最低 3 | 第 3、5 条不过 | 不通过：滚动淡入没触发时，整块内容是空白 |
| 2 | 88 | 20 / 25，最低 4 | 22 / 25，最低 4 | 6 条全过 | 不通过：去掉淡入后，动效和文字色对不上原站 |
| 3 | 98 | 21 / 25，最低 4 | 22 / 25，最低 4 | 6 条全过 | 通过 |

- **为什么用 `--map`：** 按实用标准多加了三段（流程和价格、完工案例、范围和时间），后面的区块序号全部错位。最终文件不对齐的分数是 82
82。桌面对齐 `0:0,1:1,2:2,3:5,4:6,5:8,6:9`，手机 `0:0,1:1,2:2,4:3,5:4,6:5,7:6,8:7`。
- **手机上没比到的：** 提取脚本最多列 14 段，手机版的评价以下各段没有对应项，靠截图看。
- **剩下的 WARN：** 常见问题原站高 922，这里 532。原站上下各留 96px，没有为了分数加空白。
- **动效：** 原站各段都有带位移或透明度的过渡。这里换成按钮、箭头、服务卡片悬停上浮 2px，内容从不隐藏。
- **品味检查：** 字体有招牌感，照片都是真实照片、色调统一，没有空色块顶替。
- **手工看过的宽度：** 390、768、1024、1280、1366、1440、1920、2560。最后一轮改动后重看了 390、768、1024、1440 和 1920（1920 只量了各段高度）。
- **交互：** 渲染 `App.tsx` 实测：空表单报 3 个错并回到第一栏，填好后显示完成面板，切换中文，评价横滑，菜单能开、按 Esc 能关。
- **手机首次加载（390 宽）：** 英文 408 KB，中文 1203 KB；滚完整页英文 668 KB，中文 1464 KB。中文多出来的是字体。

没改的小问题：手机首屏照片偏暗、认不太出内容；评价和问题的文字按原站用近黑色，其他地方是深蓝；1440 宽时四张评价刚好排满，看不出后面还有五张；手机菜单里只有电话按钮，没有报价按钮；导航不跟随滚动。

原站截图在评审通过后已删除，没有进仓库。
