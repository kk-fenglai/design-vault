# Tansy Row · Local Hair & Beauty Salon Website

来源：https://spokeandweal.com/（仅记录出处；本模板为按其视觉语言重建的原创实现，不含对方的代码、文案或素材）
生成：2026-12-28，site-to-template

**给谁用：** 本地的美发店、美容店，也适合理发店、美甲店、美睫工作室。

## 上传

`gh workflow run upload-template.yml -f dir=spokeandweal.com-20261228 -f track=live`（建草稿，不发布）

## 怎么改成自己的

店名、电话、颜色、照片、服务、价格、发型师和营业时间都在文件开头的 `CONTENT` 里，中英文挨着。休息日写在 `book.closedDays`（0 是周日），改了营业日要一起改。评价、姓名、价格、地址都是示例，发型师照片是图库模特，上线前要换。预约表单只检查填写，没有真正发送，要接到自己的收件箱（代码里搜 `Send new FormData`）。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字体 Instrument Serif + Inter | 标题 Belleza，正文 Figtree，中文 Noto Serif SC 500 + Noto Sans SC |
| 青铜色 #83643a | 铜红 #8f452b，黑底上用 #dfa184 |
| 全宽视频 | 店内照片，不自动播放 |
| 媒体报道 | 示例评价，写明姓名虚构 |
| 菜单、价格、预约分在多个页面 | 都放进同一页 |

原站没有、按同一套视觉加上的两段：近期作品、常见问题。预约表单也是新做的，放在原站预约区的位置。

## 素材来源

| 位置 | 内容 | 作者 | 许可 |
|---|---|---|---|
| hero / heroPhone | 发型师在窗边吹短卷发 | [RDNE Stock project](https://www.pexels.com/photo/7755534/) | Pexels License |
| service1 | 梳子和剪刀夹起头发 | [RDNE Stock project](https://www.pexels.com/photo/7755222/) | Pexels License |
| service2 | 戴手套刷染发膏 | [作者名未确认](https://www.pexels.com/photo/2799605/) | Pexels License |
| service3 | 圆梳吹整头发 | [RDNE Stock project](https://www.pexels.com/photo/7755542/) | Pexels License |
| service4 | 睫毛护理 | [RDNE Stock project](https://www.pexels.com/photo/7755520/) | Pexels License |
| team1 | 发型师在剪发 | [cottonbro studio（文件署名 Anna Avilova）](https://www.pexels.com/photo/3993464/) | Pexels License |
| team2 | 穿围裙的发型师 | [Ben Khatry](https://www.pexels.com/photo/20302331/) | Pexels License |
| team3 | 深色长卷发的人像 | [RDNE Stock project](https://www.pexels.com/photo/7755526/) | Pexels License |
| team4 | 卷发、黑围裙的人像 | [作者名未确认](https://www.pexels.com/photo/8468140/) | Pexels License |
| salon | 店内全景 | [Max Vakhtbovych](https://www.pexels.com/photo/7750098/) | Pexels License |
| work1 | 铜色波波头 | [作者名未确认](https://www.pexels.com/photo/5301009/) | Pexels License |
| work2 | 长发背影 | [Mathilde Langevin](https://www.pexels.com/photo/13543276/) | Pexels License |
| work3 | 金色长直发 | [文件署名 Nadezhda Diskant](https://www.pexels.com/photo/7440129/) | Pexels License |
| work4 | 及肩微卷发 | [cottonbro studio（文件署名 Anna Avilova）](https://www.pexels.com/photo/3993465/) | Pexels License |
| work5 | 半扎卷发背影 | [Engin Akyurt](https://www.pexels.com/photo/3356151/) | Pexels License |
| work6 | 修好的眉毛和睫毛特写 | [Mehrab Zahedbeigi](https://www.pexels.com/photo/20765765/) | Pexels License |
| consult | 发型师和顾客聊天 | [cottonbro studio（文件署名 Anna Avilova）](https://www.pexels.com/photo/3992863/) | Pexels License |

图标是 lucide（ISC）。Pexels 的照片页打不开自动访问，作者名来自搜索结果和图片文件里的署名；写「未确认」的几张许可一样，只是没查到名字。照片里的人是图库模特，没有当成评价人。

## 检查清单

- [x] 开场写明用途、第一眼、依赖库、素材和字体
- [x] 每个区块都有 Layout、Content、Motion，数值写全
- [x] 四档宽度都写了排法，左右边距不归零
- [x] 写了减少动效、禁令和验收项
- [x] 没有形容词式描述，没有对方域名

## 验收记录

自动测试 22 项全部通过（两轮都是）。

| 轮 | compare（对齐后） | 整页评审 | 菜单和表单画面评审 | 六条实用标准 | 结论 |
|---|---|---|---|---|---|
| 1 | 100 | 21 / 25，最低 4 | 21 / 25，最低 3 | 第 3 条不过 | 关卡通过，但实用标准没过：近期作品里没有做好的美容效果 |
| 2 | 100 | 21 / 25，最低 4 | 22 / 25，最低 4 | 1440 和 390 都是 6 条全过 | 通过 |

第 1 轮之后改的：近期作品加上眉毛和睫毛的成品照，电脑版菜单改成占满一屏，「剪发 $58 起」和价目表对不上改成 $28，去掉「四张椅子」，预约区两栏顶部对齐，裁掉照片里的零碎字样。

- **为什么用 `--map`：** 加了近期作品和常见问题两段，后面的区块全部错位。桌面对齐 `0:0,1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:9,9:10,10:12,11:13`。手机版原站把一段拆成十个小格，提取脚本最多列 14 段，对齐 `0:0,1:1,2:3,3:3,4:4`。
- **不对齐的分数：** 都不用是 85。只对齐桌面、手机按序号是 93。
- **手机上没比到的：** 发型师以下各段没有对应项，靠截图看。
- **看过原站后改的两处：** 首屏的五个服务词移到按钮上面，服务区的说明移到标题下面，和原站一致。
- **动效：** 只有按钮上浮 2px、照片放大到 1.03、箭头右移 4px、菜单 200ms 淡入。内容从不隐藏。
- **品味检查：** 字体有杂志标题的感觉，照片都是真实照片，没有空色块顶替。
- **手工看过的宽度：** 390、768、1024、1280、1366、1440、1920、2560，另看了 360 和 375 的首屏。
- **交互：** 渲染 `App.tsx` 实测：空表单报 5 个错并回到第一栏，选休息日会被拒绝，填好后显示完成面板，返回修改时内容还在，切换中文，点「预约此项」会带上服务。菜单七个链接都停在导航下沿，按 Esc 能关。
- **手机首次加载（390 宽）：** 英文 391 KB，中文 1818 KB；滚完整页英文 1082 KB，中文 2470 KB。中文多出来的是字体。

没改的小问题：日期框的 `mm/dd/yyyy` 跟着访客浏览器的语言走，网页改不了；眉睫特写偏粉，比其他照片艳；四位发型师的照片不像同一家店拍的，首屏的发型师也不在四人里；店内照片比四人小店显得大；鲁本写着擅长胡须，价目表里没有修胡须；评价标题下的按钮去常见问题，关联不强；2560 宽时咨询照片里发型师的头顶被裁掉。

原站截图在评审通过后已删除，没有进仓库。
