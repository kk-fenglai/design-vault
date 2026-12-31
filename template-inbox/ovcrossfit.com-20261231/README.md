# Millrace Gym · Local Gym and Fitness Studio Website

来源：https://www.ovcrossfit.com/（仅记录出处；本模板为按其视觉语言重建的原创实现，不含对方的代码、文案或素材）
生成：2026-12-31，site-to-template

**给谁用：** 本地独立的健身房或健身工作室。

## 上传

`gh workflow run upload-template.yml -f dir=ovcrossfit.com-20261231 -f track=live`（建草稿，不发布）

## 怎么改成自己的

店名、电话、颜色、照片、课程表、价格、教练和营业时间都在文件开头的 `CONTENT` 里，中英文挨着。改了课程表，记得同时改价格卡里的「27 classes a week」。周末晚上不接受预约，规则在 `checkBooking` 的 `weekend`。评价、姓名、价格、课程和地址都是示例，教练照片是图库模特，上线前要换。预约表单只检查填写，没有真正发送，要接到自己的收件箱（代码里搜 `Send new FormData`）。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字体 Montserrat 和 Source Sans Pro | Archivo，中文 Noto Sans SC |
| 首屏文字压在照片中间 | 文字放在照片底部渐黑的地方，人脸不被挡住 |
| 三条好处 | 自由训练、小班课、私教三张卡片 |
| 社交媒体图文 | 场地和器材照片 |
| 表单前的号召横幅 | 去掉 |
| 顶栏不固定，13 个链接 | 固定在顶部，8 个链接 |

原站没有、按同一套视觉加上的：会员价格、教练、常见问题。

## 素材来源

| 位置 | 内容 | 作者 | 许可 |
|---|---|---|---|
| hero | 男士扛杠铃，教练在旁看着 | [Vitaly Gariev](https://www.pexels.com/photo/39219657/) | Pexels License |
| open | 甩战绳 | [Vitaly Gariev](https://www.pexels.com/photo/39219668/) | Pexels License |
| group | 教练带两人做平板支撑 | [Pavel Danilyuk](https://www.pexels.com/photo/6740300/) | Pexels License |
| personal | 垫上举腿，教练在旁 | [Vitaly Gariev](https://www.pexels.com/photo/39219676/) | Pexels License |
| steps | 哑铃架 | [作者名未确认](https://www.pexels.com/photo/4162451/) | Pexels License |
| classes | 两人面对面平板支撑 | [Pavel Danilyuk](https://www.pexels.com/photo/6740305/) | Pexels License |
| start | 跳箱，教练在旁 | [Vitaly Gariev](https://www.pexels.com/photo/39219658/) | Pexels License |
| day | 吊环 | [Vitaly Gariev](https://www.pexels.com/photo/39219692/) | Pexels License |
| gym1 | 训练区和战绳 | [Vitaly Gariev](https://www.pexels.com/photo/39219682/) | Pexels License |
| gym2 | 六角哑铃 | [作者名未确认](https://www.pexels.com/photo/16513601/) | Pexels License |
| gym3 | 踏上木跳箱 | [Vitaly Gariev](https://www.pexels.com/photo/39219654/) | Pexels License |
| coach1 | 示例教练像 | [Vitaly Gariev](https://www.pexels.com/photo/39219661/) | Pexels License |
| coach2 | 示例教练像 | [Vitaly Gariev](https://www.pexels.com/photo/39219662/) | Pexels License |
| coach3 | 示例教练像 | [Vitaly Gariev](https://www.pexels.com/photo/39219677/) | Pexels License |
| reviews | 翻轮胎，压暗作底 | [Vitaly Gariev](https://www.pexels.com/photo/39219698/) | Pexels License |

图标是 lucide（ISC），杠铃标志是自己画的。照片都来自 Pexels，按 Pexels License 使用。Vitaly Gariev 那组里，39219680、39219696、39219656 三张的作者名在搜索结果里核对过，同一组连号的其他照片按同一位作者写；写「作者名未确认」的只是没查到名字，许可一样。照片里的人是图库模特，没有当成评价人。

## 检查清单

- [x] 开场写明用途、第一眼、依赖库、素材和字体
- [x] 每个区块写了排法、内容和动效，数值写全
- [x] 四档宽度都写了排法，左右边距不归零
- [x] 写了减少动效、禁令和验收项
- [x] 没有形容词式描述，没有对方域名

## 验收记录

自动测试 22 项全部通过（三轮都是）。

| 轮 | compare（对齐后） | 整页评审 | 菜单和表单画面评审 | 六条实用标准 | 结论 |
|---|---|---|---|---|---|
| 1 | 99 | 20 / 25，最低 4 | 21 / 25，最低 4 | 1440 和 390 都是 6 条全过 | 压线通过，决定继续改 |
| 2 | 99 | 20 / 25，最低 4 | 22 / 25，最低 4 | 1440 和 390 都是 6 条全过 | 压线通过，决定继续改 |
| 3 | 99 | 21 / 25，最低 4 | 22 / 25，最低 4 | 1440 和 390 都是 6 条全过 | 通过，用这一版 |

第 1 轮之后改的：三张训练卡的标题和别处统一成宽体；教练照片换成看不到遮挡方块的裁法；散客价目对齐；空的日期框显示「请选择」；提交成功的面板和右栏等高。
第 2 轮之后改的：换掉白板上有字、衣服上有遮挡方块的照片；第三位教练换成近一点、带笑的照片；「第一周」改成「第一次来」，免得让人以为免费一周；写出邮箱地址；下拉箭头重画；对勾由红改黑；中文不再每个逗号都换行。
第 3 轮自动测试和 compare 跑完后，看到中文有「小班 / 课」「收件 / 箱」这类断词，在评审之前改掉，并把这一轮从头重跑。

- **为什么用 `--map`：** 本模板加了价格、教练、常见问题三段，去掉了原站表单前的号召横幅，区块错位。桌面对齐 `0:0,1:1,2:2,3:3,4:4,5:5,6:6,7:8,8:10,9:12,11:13`；手机对齐 `0:1,6:5,7:7,8:8,9:9`（第 1、2 轮是 `0:1,6:6,7:8,8:9,9:10`）。手机版原站和本模板都被提取脚本拆成很多小段，只对齐了 5 段，其余没有比。
- **不对齐的分数：** 都不用是 75.0。只对齐桌面、手机按序号是 92.9。
- **剩下的一条 WARN：** 原站顶栏 13 个链接，本模板 8 个。
- **原站采集时的处理：** 原站正文外面套了 9 层只有一个子元素的容器，提取脚本只认出 1 个区块。采集时把其中 6 层设成 `display: contents`，才拆出 12 个区块；颜色和字号取自没处理过的页面。
- **`--map` 顺带不比的项：** 区块角色。
- **动效：** 按钮上浮 2px、照片放大到 1.02、加号转 45 度、菜单 200ms 淡入。没有滚动入场。
- **手工看过的宽度：** 390、768、1024、1280、1366、1440、1920、2560。最后一版只重看了 390 和 1440 整页、768 的小班课区。
- **交互：** 渲染 `App.tsx` 实测：空表单报 4 个错并回到第一栏，周六晚上、今天、3 位电话都会被拒绝，填好后显示完成面板，返回修改时内容还在，切换中文，价格卡和「预约参观」会选好对应的体验项目。菜单八个链接都停在顶栏下沿，按 Esc 能关。
- **手机首次加载（390 宽）：** 英文 574 KB，中文 1549 KB；滚完整页英文 1150 KB，中文 2124 KB。中文多出来的是字体。

没改的小问题：两张小班课照片是另一间场地，色调偏暖，和「一整间大场地」对不上；第三位教练是侧脸，和前两张不成组；同样三位模特既当教练，也出现在训练照片里；评价区的标题压在压暗的人物照片上；英文有两处末行只剩「a time.」「the time.」；几张小图里衣服上还看得到遮挡过的标志；日期框获得焦点时的 `mm/dd/yyyy` 跟着访客浏览器的语言走；手机课程表很长；入门课没写是一对一还是小组；手机菜单打开时看不到语言切换。

原站截图在评审通过后已删除，没有进仓库。
