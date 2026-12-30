# Kettleby Kitchen · Neighborhood Restaurant Website

来源：https://www.lockelandtable.com/（仅记录出处；本模板为按其视觉语言重建的原创实现，不含对方的代码、文案或素材）
生成：2026-12-30，site-to-template

**给谁用：** 本地的街坊餐厅。

## 上传

`gh workflow run upload-template.yml -f dir=lockelandtable.com-20261230 -f track=live`（建草稿，不发布）

## 怎么改成自己的

店名、电话、颜色、照片、菜品、价格、聚餐档位和营业时间都在文件开头的 `CONTENT` 里，中英文挨着。`grid1` 到 `grid12` 对应 `gallery.items` 的说明。休息日写在 `book.closedDays`（1 是周一），可订时间写在 `book.times`，改了营业时间要一起改。评价、姓名、菜品、价格和地址都是示例，主厨照片是图库模特，上线前要换。预订表单只检查填写，没有真正发送，要接到自己的收件箱（代码里搜 `Send new FormData`）。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字体 Futura PT | Jost，中文 Noto Sans SC |
| 首屏文字压在菜品照片上 | 照片向左渐隐，文字放在深色底上 |
| 招牌菜没有价格 | 四组菜单，带价格和忌口说明 |
| 社区时段 | 聚餐与包场 |
| 地图 | 查看路线按钮，旁边是预订表单 |
| 顶栏不固定 | 固定在顶部，方便随时预订 |

原站没有、按同一套视觉加上的：价格和忌口、常见问题、预订表单。

## 素材来源

| 位置 | 内容 | 作者 | 许可 |
|---|---|---|---|
| hero | 炭烤牛排 | [作者名未确认](https://www.pexels.com/photo/16444386/) | Pexels License |
| chef | 主厨像 | [Ana Karotkaya Photography](https://www.pexels.com/photo/5737836/) | Pexels License |
| cook | 厨师翻锅 | [作者名未确认](https://www.pexels.com/photo/21715780/) | Pexels License |
| room | 餐厅大堂 | [Aman Bakshi](https://www.pexels.com/photo/41695288/) | Pexels License |
| events | 点蜡烛的长桌 | [作者名未确认](https://www.pexels.com/photo/4992827/) | Pexels License |
| reviews | 倒红酒 | [作者名未确认](https://www.pexels.com/photo/10075346/) | Pexels License |
| grid1 | 青口与蛤蜊 | [作者名未确认](https://www.pexels.com/photo/39022517/) | Pexels License |
| grid2 | 炭烤鱿鱼 | [作者名未确认](https://www.pexels.com/photo/38431253/) | Pexels License |
| grid3 | 巧克力甜品 | [作者名未确认](https://www.pexels.com/photo/29978697/) | Pexels License |
| grid4 | 明火烤炉 | [Ana Karotkaya Photography](https://www.pexels.com/photo/5779781/) | Pexels License |
| grid5 | 三文鱼配芦笋 | [Jordan Rushton](https://www.pexels.com/photo/12318013/) | Pexels License |
| grid6 | 酸面包 | [作者名未确认](https://www.pexels.com/photo/5012819/) | Pexels License |
| grid7 | 酿鸡胸 | [作者名未确认](https://www.pexels.com/photo/28247014/) | Pexels License |
| grid8 | 摆好的酒杯 | [作者名未确认](https://www.pexels.com/photo/38773978/) | Pexels License |
| grid9 | 山羊奶酪沙拉 | [Valeria Boltneva](https://www.pexels.com/photo/29843069/) | Pexels License |
| grid10 | 调酒 | [作者名未确认](https://www.pexels.com/photo/34575930/) | Pexels License |
| grid11 | 芝士蛋糕 | [作者名未确认](https://www.pexels.com/photo/38431252/) | Pexels License |
| grid12 | 红莓雪葩 | [作者名未确认](https://www.pexels.com/photo/29978686/) | Pexels License |

图标是 lucide（ISC），火焰标志是自己画的线条。照片是通过网页搜索找到的 Pexels 页面，作者名来自图片文件自带的信息或搜索结果；写「未确认」的许可一样，只是没查到名字。照片里的人是图库模特，没有当成评价人。

## 检查清单

- [x] 开场写明用途、第一眼、依赖库、素材和字体
- [x] 每个区块写了排法、内容和动效，数值写全
- [x] 四档宽度都写了排法，左右边距不归零
- [x] 写了减少动效、禁令和验收项
- [x] 没有形容词式描述，没有对方域名

## 验收记录

自动测试 22 项没有不通过的（两轮都是）。只有一条提醒：手机顶栏的店名排成两行，是有意的。

| 轮 | compare（对齐后） | 整页评审 | 菜单和表单画面评审 | 六条实用标准 | 结论 |
|---|---|---|---|---|---|
| 1 | 98 | 19 / 25，最低 3 | 20 / 25，最低 3 | 1440 和 390 都是 6 条全过 | 不通过 |
| 2 | 98 | 21 / 25，最低 4 | 22 / 25，最低 4 | 1440 和 390 都是 6 条全过 | 通过 |

第 1 轮之后改的：标题字距收紧；下拉框换成自己画的箭头；手机顶栏改成标志靠左；手机页脚的营业时间和分隔线对齐；跳到表单时上方留 24px；中文版店名的字距和英文版一致；照片区换掉三张和别处重复的照片，菜单跟着加了鱿鱼、改了雪葩；牛排和三文鱼补上忌口说明；面包出炉时间不再和周日开门时间冲突。

- **为什么用 `--map`：** 原站没有常见问题，本模板加了这一段，后面的区块都往后错一位，桌面对齐 `0:0,1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:9,9:10`。手机版的菜单和表单比原站长，提取脚本把它们拆成更多段，对齐 `0:0,2:1,3:2,4:4,5:6,7:11,8:12,9:13`。
- **不对齐的分数：** 都不用是 87.5。只对齐桌面、手机按序号是 96.8。
- **剩下的一条 WARN：** 原站顶栏不固定，本模板固定，为了随时能预订。
- **`--map` 顺带不比的项：** 区块角色。看截图都是同类区块。
- **动效：** 只有按钮上浮 2px、照片放大到 1.02、加号转 45 度、菜单 200ms 淡入。没有滚动入场。
- **手工看过的宽度：** 390、768、1024、1280、1366、1440、1920、2560，都是最后一版。1280、1366、1920、2560 只看了首屏。
- **交互：** 渲染 `App.tsx` 实测：空表单报 5 个错并回到第一栏，选周一会被拒绝，普通餐桌填 9 位会被拒绝，填好后显示完成面板，返回修改时内容还在，切换中文，「咨询聚餐」会选好独立包间。菜单九个链接都停在顶栏下沿，按 Esc 能关。
- **手机首次加载（390 宽）：** 英文 666 KB，中文 2000 KB；滚完整页英文 1463 KB，中文 2797 KB。中文多出来的是字体。

没改的小问题：「含牛奶」只标在牛排上，鱿鱼、沙拉、烩饭和甜品也有奶却没标，买家换成自己的菜单时要逐道核对；首屏牛排照片里有红色鱼子，菜单说明没写；照片区满宽，左边线和上下区块不同（和原站一致）；餐厅大堂的照片偏黄；第一条评价的行尾靠近酒杯；中文有两段最后一行偏短；提交成功后表单面板比左栏短；邮箱只写成「发邮件给我们」的链接；没有隐私说明；日期框的 `mm/dd/yyyy` 跟着访客浏览器的语言走。

原站截图在评审通过后已删除，没有进仓库。
