# 质量关卡标定记录(2026-12-20)

方法:`bash .claude/skills/site-to-template/scripts/calibrate.sh template-inbox <输出>`,对 `template-inbox/` 里 100 个模板包逐个跑一遍 `gate.mjs selftest`(不记录、不改包),一次只开一个浏览器,每个包套 `systemd-run MemoryMax=900M`、超时 300 秒。汇总用 `node calibrate-summary.mjs <输出> --worst`。浏览器是 Playwright 的 Chromium 1255,外部图片和视频走真实网络。

99 个包跑完;`phosphor-crt-dive-20261204` 在 900 MB 上限下浏览器页面被关掉(WebGL CRT 效果,疑似渲染进程撞到上限),没有数据,GitHub 运行器内存更大,不受这个限制。

## 第 6 项的上限

| 指标 | 分布(n / 最小 / 中位 / p90 / p95 / 最大) | 上限 | 依据 |
|---|---|---|---|
| preview.html 字节 | 100 / 11.6 KB / 33.7 KB / 88.2 KB / 105.6 KB / 196.4 KB | **512 KB** | 现有最大 2.6 倍;上传接口的硬上限是 4 MB |
| preview.zip 字节 | 4 / 60 KB / 4.7 MB / 8.6 MB / 8.6 MB / 8.6 MB | **20 MB** | 只有 4 个样本,留 2 倍余量;上传硬上限 100 MB |
| cover.webp 字节 | 99 / 10 KB / 41 KB / 76 KB / 84 KB / 160 KB | **300 KB** | 最大的近 2 倍;封面是 1200×750 webp,正常 30–90 KB |
| 1440 load 事件(本机) | 99 / 161 ms / 272 ms / 562 ms / 757 ms / 2871 ms | **5000 ms** | 最大的 1.7 倍;页面从本机服务,时间主要是字体和首屏外链图片 |
| 1440 页面总传输(本机) | 99 / 156 KB / 518 KB / 2.8 MB / 8.3 MB / 28.4 MB | **30 MB** | 刚好放过现有最大(melli-honeybee 的逐帧视频);p95 是 8.3 MB |

体积三项在上传流程里检查;速度两项只在本机量,记进 `verdict.json`。现有包全部在上限内。

## 其他各项在现有包上的结果(不影响已发布模板,只说明新规则有多严)

| 项 | 过 / 不过 | 主要原因 |
|---|---|---|
| 1 控制台 | 96 / 3 | 两个包有 404 资源,一个包引用 motionsites.ai 的 gif 被浏览器 ORB 拦截 |
| 2 原站域名(文件) | 97 / 2 | ascii-sharks 两个包在 App.tsx 注释里写了 github.com 来源链接 |
| 2 原站域名(请求) | 99 / 0 | |
| 3 图片 | 98 / 1 | 同上 motionsites.ai 的 gif |
| 4 横向溢出 | 97 / 2 | bureau-va 的跳转链接(标定中途已修:完全移出屏幕的元素不算);melli-honeybee 一张装饰图(已修:`alt=""` 的装饰图不算) |
| 5 axe | 39 / 60 | color-contrast 48 个包、scrollable-region-focusable 14、label-content-name-mismatch 11,其余零星 |
| 6 体积 / 速度 | 99 / 0 | |
| 7 减少动效 | 96 / 3 | 都是真问题:cantor8 手机端 h1 在减少动效下停在 opacity 0;velto、noa-ellsworth 的数字计数器同理 |
| 8 中英文 | 9 / 90 | 旧包的 meta.json 没有 `i18nAllow`,品牌名被当成漏翻;补名单后多数会过 |
| 9 源码 | 97 / 2 | keel-dashboard 渲染时 SVG 高度为负;meadowbell 的 App.html 引用了 zip 里的相对素材 |
| 10 提示词 | 4 / 95 | 2026-11-29 之前是旧格式,没有 Scene and scale / Design constraints / Acceptance check |
| 11 包完整 | 18 / 81 | 79 个已发布包 status 是 published;另有一个缺封面、一个带 tools/ 和三张 jpg |
| 12 图库地址 | 66 / 33 | picsum.photos(skill 2026-11-13 起禁用)、images.higgs.ai、assets.mixkit.co、cloudfront、figma.site、motionsites.ai(2026-12-21 起 assets.mixkit.co 改为允许,用到它的 7 个包这一项不再因它不过) |

结论:没有一个旧包能原样通过全部 12 项,这符合预期:旧包是在新规则之前做的。旧包要重新上传时走补跑检查或破例。
