# 更改记录

## 2026-12-27 · 合并只进 main,上线改由 production 分支

- 主人说「合并」,代码只进 `main`;说「正式上线」,在 `main` 上检查一次,绿了才更新 `production` 分支,由 Vercel 自动部署。`vercel.json` 只让 `production` 自动部署,有测试看着
- `production` 分支还没有建,Vercel 设置也还没改,在那之前仍由主人手动部署 `main`。怎么看出已经就绪、一次性设置的步骤,都在 `docs/deploy-vercel.md`「日常发布」。设置之前手动部署过新的 `main` 也能照着做完
- 「Unit tests」合并进 `main` 后不再自动跑,只在 PR 上跑,上线前手动跑一次。所以两个各自绿的 PR 合在一起出的问题,要到上线前才看得到
- 改了 `db/schema.sql` 的,「DB init」从部署后跑改成上线前跑,跑之前再问主人一次。合并和部署本来就不碰数据库
- 运行「DB init」要填检查过、主人同意过的完整提交号。`main` 又有了新的合并就会失败,数据库不变,要重新检查、重新问
- 分工写进 `CLAUDE.md`:体验线归产品体验官,需求线归 design-valut-cloud,都派给 Design Vault 主会话;合并前由全新的 worker 按 6 步复审

## 2026-12-26 · 每个分类有自己的网址

- 每个行业、功能区、内页类型都有单独的页面,例如 `/sites/real-estate`、`/sections/pricing`、`/inner/dashboard`,中文版加 `?lang=zh`。页面上有这一类的全部模板、适合谁、怎么选、现在有几个、有哪些共同特点,以及每个模板的一句简介
- 不到 3 个模板的分类照样能打开,但不让搜索引擎收录,也不进 sitemap 和 llms.txt。够 3 个后自动放开
- 模板页顶部的分类名可以点,去到分类页。列表页的分类筛选用法不变,点一下仍在本页筛选;在新标签页打开时是分类页

## 2026-12-26 · 质量关卡:三轮没过,站长同意后可以多评一轮

- 三轮都没过的模板会停住。现在站长明确同意后,可以用 `gate.mjs approve` 加一轮,要写清谁批准、为什么,都记在模板的 `verdict.json` 里
- 一次同意只加一轮,没过就再停住。前三轮的分数保留,及格线一条都没变,上传时会核对批准记录
- 没有同意时,第四轮照旧开不了

## 2026-12-26 · 模板页写出自己的设计特点,并推荐相关模板

- 每个模板页多一块「设计特点」:配色、字体、版式、动效、包含的区块,中英文都有。内容从公开的标题、简介和标签自动认出来,新上传的模板也自动有,站长不用多填
- 页面底部列出最多 4 个相关模板:先看同分类,再看相同的特点
- 设计特点也写进结构化数据和 llms-full.txt,方便 AI 搜索引用
- 公开列表和列表接口不再带提示词或源码的开头。原来既没封面也没预览的模板会带上前 600 字,线上目前没有这样的模板
- 新测试检查所有公开页面和接口都不会露出要解锁的提示词和源码

## 2026-12-25 · 网站可以换成自己的域名

- 正式域名只看环境变量 `SITE_URL`。填好并重新部署后,sitemap、robots、llms、canonical、hreflang、分享图、结构化数据和 Discord 通知里的网址一起换成新域名。漏写 `https://` 也认
- 从旧的 vercel.app 网址打开页面,会永久跳转到新域名的同一页,语言和邀请码都保留。接口、模板文件和预览部署不跳,手机 App 和上传照常能用
- robots.txt 改成每次现算。原来在构建时就写死,用 Docker 部署会写成 localhost
- 换域名后所有人要重新登录一次
- 手机 App 构建时可以用 `EXPO_PUBLIC_SITE_URL` 换分享链接的域名
- 域名还没有换:Vercel、Cloudflare 上的设置要站长来做,步骤在 `docs/deploy-vercel.md`「换正式域名」

## 2026-12-26 · 模板有变化时通知搜索引擎

- 模板发布、更新、下架、删除后,自动把它的中英文网址发给 IndexNow,Bing 等搜索引擎会更快来抓。草稿不通知,通知失败不影响发布
- 只在正式网站上、用正式域名发。要站长先在 Vercel 填 `INDEXNOW_KEY`,不填就什么都不发,步骤在 `docs/deploy-vercel.md`「通知搜索引擎:IndexNow」
- 想一次提交全部现有网址,可以手动运行 Actions 的「IndexNow submit all」。默认只列出网址,勾选 `send` 才提交。还没有运行过

## 2026-12-25 · 9 个模板在平板和手机上看得全,菜单能打开

- 这 9 个模板的字不再被切、出屏或叠在一起:Popkern、Bloomtack、Fieldnote、Perigee、Halbfett、Panetto's、Veilcast、Fernglass、Noon Ritual。看得见的文案没有改,只换了占位邮箱、电话和输入框提示
- 多数的源头是同一个:768 宽就进电脑排法,放不下。现在从 1024 开始,Halbfett 的页脚从 1280 开始
- 另有自己原因的:Popkern 的「Recent / Work」比 1280、1366 的窗口还宽,现在字号跟窗口走;Bloomtack 的评价卡片用固定位置摆又滚不过去,现在可以横向滚动,电脑上这一区高了约 100px,橙色块改成随文字变高;Veilcast 的节点图和工具条在平板上放不下,缩小了图、收起了预设面板,页脚从 1024 开始才左右并排;Perigee 的绿色圆盘位置和标题各定各的,手机中文标题被盖住半个字母,现在圆盘从标题右边开始
- Fieldnote、Perigee、Noon Ritual 的手机菜单能打开,Escape、点链接、再点按钮都能关
- 占位邮箱换成 `.example` 或 `example.com`,Panetto's 的电话换成 555-01xx。`scripts/repo-emails.test.mjs` 里给模板开的放行全部删掉
- 6 个模板给用户复制的样式能直接编译,放行名单 `gate/copied-css-known.mjs` 从 9 个减到 3 个
- Halbfett 的「Halt」大字主人同意保留,`gate/finish-allow.json` 加一条
- 12-30 补改,都是格子写死尺寸、放不下字:Perigee 的绿色文字格随文字变高,中文按钮不再被挤出去,「News」大字在 1024 到 1151 宽给「See all」让位;Panetto's 的黄条字号按窗口宽度算,平板和手机上看得清;Veilcast 手机工具条收起「Fit / 100% / Loop」,360 宽的按月 / 按年和订阅卡片不再出格;Fernglass 360 宽的语言按钮和购物车不折行;Popkern 360 宽的「Branding」不出卡片,首屏六颗胶囊重新摆过,字都露在外面
- 同一次还把给用户复制的源码和预览对齐:Popkern、Noon Ritual 手机上不再多出藏起来的内容,Perigee 平板和手机不再多出两个按钮、电脑不再多出一排云,Bloomtack 的提示条居中,Panetto's 的悬停变色生效,Fernglass 平板和电脑的顶栏高和行高、Veilcast 手机的页脚字标大小一致。原因是预览用 Tailwind v3、源码用 v4,模板自己写的样式没放进 `@layer components` 就会压过工具类
- 复审后再对齐几处源码:Fernglass 的口味小测和 Veilcast 的订阅卡片在 360 宽和预览一样(原来 `max-md:` 和 `max-[389px]:` 抢同一个属性,v4 里前者赢);Perigee 语言按钮选中时不再白底白字;Fernglass 页脚邮箱在 1024 宽不再低 18px;Halbfett 邮箱框的提示字颜色一致。Fernglass 手机首屏的字上下至少留 20px,360 宽英文不再贴边
- 线上的模板没有换,还是旧的

## 2026-12-25 · 质量关卡:两段字叠在一起会提醒

- 第 18 项原来只看按钮和链接有没有压住字,两边都是普通文字就漏了,比如 Fine Signals 的页脚。现在任何两段字叠在一起、并且都看得见就提醒,不拦上传
- 看不看得见由截图判断:把两段字轮流变透明,画面没变的那段就是看不见。被渐变或卡片盖住的字不报
- 有意的叠法不报:行距收紧的标题、大字衬底、同一句叠两份的效果、滚动时擦身而过。查不到的几种写在 `references/gate.md`
- 上传关卡、PR 的模板检查和线上扫描都会报。要改成拦,只改 `gate/limits.mjs` 一处
- 只改检查,没有改模板

## 2026-12-25 · 没认出菜单按钮的模板不再算「过」

- 质量关卡第 14 项原来一个菜单按钮都没认出也显示「过」,Burlwood 和 Grillfolk 就这样漏掉过。现在写「没跑」和原因,关卡的结论、运行页面和上传日志里都看得到。没跑不拦上传
- 整站模板在手机上藏起了导航、又没认出菜单按钮的,另外给醒目的提醒。功能区和内页模板只写原因
- 关卡和 PR 的模板检查用同一份认菜单的规则,删掉了抄来的那一份

## 2026-12-25 · 10 个模板在平板上看得全

- 平板竖屏(768 宽起)原来直接用电脑的排法,放不下。现在这 10 个模板在平板上有自己的排法,字不再冲出屏幕、互相压住或压在照片上:Keel、Lumenroot、Sunmere、Orsa、Office of Fine Signals、Ovelle、Braidline、Grillfolk、Vistareel、Burlwood。文案和链接没有动
- 其中 7 个在 1024 到 1279 宽的小电脑上也跟着变了,因为同一套排法在那里也放不下:Keel、Lumenroot、Office of Fine Signals、Ovelle、Braidline、Grillfolk、Burlwood
- Keel、Vistareel、Burlwood 的菜单,点里面的链接就收起,手机上也一样。原来要再点一次按钮才收起
- Ovelle 在平板上点菜单按钮,菜单现在会出来。按钮已经改成 1024 以下都显示,预览文件里有一条样式还停在 768,把打开的菜单又藏了起来。菜单从顶栏底边往下排,平板上不再压住顶栏;手机上的位置不变
- Vistareel 的联系邮箱换成 `hello@vistareel.example`,邮箱检查的放行名单删掉对应一行。新邮箱更长,电脑上这一块往左挪了一些
- Keel、Vistareel、Grillfolk 给用户复制的样式改成能直接编译的 `@import`,旧模板放行名单从 12 个减到 9 个
- PR 的模板检查多截 4 个宽度的图(768 中文、1023 中英文、1152 英文),并逐个元素比较手机和电脑宽度改前改后的位置,写进报告。只写不拦
- PR 的模板检查另加三项:减少动态效果、菜单按钮、在 768 宽用鼠标真的点一遍菜单。结果写在运行页面的摘要里,分「过」「没过」「没跑」,暂时不拦。页面太慢、没点成的写「没跑」并带原因,点到了没用才写「没过」
- Burlwood 和 Grillfolk 的菜单按钮换了给读屏软件用的名字,现在叫「Menu / 菜单」,外观不变
- 字压字还没有自动检查,之后单独加
- 线上的模板没有替换

## 2026-12-25 · 整理部署文档,加一个邮箱检查

- 部署文档和旧记录有几处说法改清楚,步骤没有变
- 新增 `scripts/repo-emails.test.mjs`,跟单元测试一起跑:提交的文件里只能有占位邮箱和网站公开的联系邮箱,报错只写文件和行号
- 7 个模板的占位邮箱还没换成 `.example`,先按目录放行。换完一个就要删掉对应的一行,不删测试会失败

## 2026-12-25 · 10 个模板的占位邮箱和电话不再像真的,3 个模板的菜单能打开

- 10 个模板的联系邮箱改成 `名字@品牌名.example`(Kestrel 的客户用公司名,Halftone 的输入框提示用 `you@example.com`)。Ostra & Lind 的 3 个电话改成 `555-01xx`,Kestrel 的 11 个号码中间打星号
- Galeward、Halden Peaks、Leon Vasari 的菜单按钮原来没有接任何动作。现在手机上点开就是页面原有的导航,可用 Escape 关、可用键盘操作,点链接后收起。Halden 和 Leon 在电脑上导航本来就看得见,多余的菜单按钮删掉了,两个模板的封面都重截
- `site-to-template` 的 SKILL.md 写明占位邮箱和电话怎么写。「联系方式」检查等其余模板换完再加
- 线上的模板没有替换

## 2026-12-24 · Rooms of Rouge 开着「减少动态效果」也能看到内容

- 原来动画关掉后,酒红色的开场画面不会移走,一直盖着整屏。隐藏它的那句样式被元素上的 `flex` 盖过去,没起作用。现在直接隐藏;没开这个设置的人看到的不变
- 联系邮箱换成占位地址 `studio@roomsofrouge.example`
- 质量关卡第 7 项加一个判断:减少动态效果时,有整屏的固定元素盖在文字上面,正常打开时没有,就不通过。原来只看字自己的透明度和大小,所以漏了
- 线上的模板没有替换

## 2026-12-24 · Halden 的链接都有去处,Helm North 的标题不再压住色块

- Halden:删掉没有去处的 Sign In(顶栏和菜单各一个)、Privacy、Terms、Status;夜空带的「Contact Sales」改为打开占位邮箱 `sales@halden.example`。功能区的英文标题和第一句改通顺,中文不变。封面重截
- Helm North:新闻卡在 768 到 819 宽跟着变窄,和黄色色块隔开 12px;820 宽起和手机上不变
- 线上的模板没有替换

## 2026-12-24 · 发布内页模板也推送到手机 App

- App 里写着「发布新模板时推送一条通知」,原来内页模板被跳过,这句话不准。现在三种类型第一次发布时都推送,下架再发布仍不重复推
- 原来跳过是怕旧版 App 不认识内页。仓库里查不到有正式版本发给外人,按没有旧版处理
- `GET /api/items` 默认仍不含内页,没有变

## 2026-12-24 · 手机 App 首页的长分类名在最大字号下能看全

- 字号调到最大时,英文的「Product / work grid」「Settings & account」在 375 宽的 iPhone(SE、mini)上比屏幕还宽,怎么横滑都看不全。现在太长就折成两行,平常字号不变。中文没有这个问题
- 走查原来跳过了首页的筛选标签和分类标签,等于没测。现在只跳过底部标签栏,并加 6 步,中英文看完三种类型的全部分类

## 2026-12-24 · 又有 5 个模板的样式原样复制就能用

- milamend、seedlipdrinks、speakeasy、supaste 的 `Google Fonts: 网址` 换成 `@import url("网址");`,放在所有样式最前面,网址照抄
- `dirtyvine.com-cta-20261108` 夹的是一句动画说明,字体早已导入,直接删掉那行
- 改后用 Tailwind v4 的 PostCSS、Vite 两种用法编译都不报错,规则一条不少。预览没动,线上的模板没有替换
- 放行名单 `gate/copied-css-known.mjs` 从 17 个减到 12 个,剩下的和平板布局一起修

## 2026-12-24 · 17 个模板的样式原样复制就能用

- 免费样板 Kumo 和另外 16 个模板,`App.tsx` 里给用户复制的样式夹着一行 `Google Fonts: 网址`。它不是 CSS,原样贴进 Tailwind v4 会报错,或者 Tailwind、字体没有真的导入
- 换成 `@import url("网址");`,放在所有样式最前面。网址、字体、字重没变,别的样式和预览没动
- 改后 17 个用 Tailwind v4 的两种用法(PostCSS、Vite)编译都不报错,规则一条不少
- 放行名单 `gate/copied-css-known.mjs` 从 34 个减到 17 个,测试里的上限一起改
- 线上的模板没有替换

## 2026-12-24 · 质量关卡:冲出屏幕的字会报,压窄的标题不再误报

- 窗口左右边也算会切字的边,任何字号的字冲出去都不通过。起因是 Vistareel 在 768 宽有标题冲出屏幕,检查没报:切它的框正好贴着窗口,被当成横滑的行跳过了。轮播、横滑卡片、拖动画布、跑马灯不报
- 能横滑的框里,一行字比框还宽、怎么滑都看不全的也报。逐字动画的标题(外层带 `aria-label`、字母带 `aria-hidden`)不再当成装饰跳过
- 还没解决的漏报写在 `references/gate.md`:整段字都在屏幕外的;横向挪过、停下来还切着的;被自己的格子切掉而格子内容又宽很多的
- 字宽改用页面实际画出来的。原来用 canvas 量,它不认 `scaleX`、`font-stretch`,压窄的标题被误报。`finish-allow.json` 里两条 Zestwell 删掉,放行名单从 11 条变成 9 条
- `quality-scan.mjs` 的规则版本改成沿导入关系算,改到任何一个决定结果的文件都会变。结果文件里有别的规则版本时直接报错,不再新旧混在一起
- 只改检查,没有改模板

## 2026-12-24 · 手机 App:大字号、读屏、键盘、搜索

- 搜索用网站同一套规则:词不用挨着,简介也算,认得近义词和常见拼错。没有完全匹配时说明列的是什么,一个都没有时推荐分类。同样接近的按 App 里选的排序排
- iPhone 读屏能听到操作结果、错误和离线提示;收藏按钮会说「收藏」还是「已收藏」;转圈的按钮有名字
- 字号调大时按钮、输入框、标签、徽章跟着长高,图标大小不变。底部标签栏的字最多放大 1.5 倍。动态、注册引导和同类模板的标题不再截成两行
- 键盘开着时点一次就生效;「我的」页改密码时输入框不被挡;提示显示在键盘上面
- 看过「动态」换到别的标签后圆点消失,从里面点开模板再返回时保留
- 新模板通知的开关显示真实状态:用户想开并且系统允许才显示「开」,从系统设置回来会重新读。系统里关掉了再点「开」,可以按「打开设置」直接过去;系统里重新允许后会再登记一次,通知才收得到
- 安装包不再带用不到的面容 ID 权限说明
- 走查加 17 步,GitHub 上装了中文字体,中文截图能看到字

## 2026-12-24 · 质量关卡加放行名单,有意的贴边和被切不再拦

- 主人同意放行 9 个模板的窄边、横滑卡片、画布、装饰带和两处误报,写在 `gate/finish-allow.json`,共 11 条。以后每加一条都要主人先同意
- 每条写明模板、元素或边距、宽度和语言、原因、谁在哪天同意。放行的仍打印成提醒;范围以外的照样不通过
- 元素找不到或找到多个、文字变了、条目用不上,都不通过。只差不到 2px 的只提醒,免得换浏览器版本就忽红忽绿
- Nodewell 和 Burlwood 在 768 宽的贴边是真问题,没有放行
- 两条 Zestwell 是临时放行:检查误报,没算 `scaleX`,第 2 批修规则后删掉
- 查清本机和 GitHub 结果不同的原因:headless shell 把字宽取整,折行会不同。本机改用完整版 Chrome
- 模板没有改动。说明见 `references/gate.md`「放行名单」

## 2026-12-24 · 做模板换字体只查一张表

- 字体映射表原来抄了两份,后来只改了一份,Graphik、Circular、Gilroy、Avenir 会查到两个答案。现在只留 `references/taste.md` 第 1 节那张,这几款换成 Manrope
- 只在旧表里有的并过来:Proxima Nova 换成 Manrope,SF Pro、Segoe UI 等系统字体换成 Inter,Menlo 换成 Geist Mono。中文字体照 `SKILL.md`「双语」的表选,不再一律用 Noto Sans SC
- `abstract-rules.md` 的旧表删掉,`SKILL.md`、skill 的 `README.md` 一起改成指向 `taste.md`。`scripts/skill-docs.test.mjs` 改读这张表,样例要和表里的首选一致
- 只改说明和测试,没有改模板

## 2026-12-24 · 做模板的说明去掉过时步骤:上传、清理时间、提示词分节、字体样例

- 上传只写一条路:「Upload template」工作流。README 模板、交接、批量功能区、`site-scout`、`CLAUDE.md`、`docs/deploy-vercel.md` 里的旧说法一起改,补上必填的 `track`。后台 `/admin/upload` 没变,站长自己照样能用
- 原站采集文件等质量关卡通过后才删,规则只写在 `SKILL.md`「质量关卡」第 5 条,别处都指过去。以前有几处写第 5 步或打分后就删,关卡没过要重来时就没有数据可比了。`site-scout` 给子代理的 brief 也改了:没过就留着,并写明路径和卡在哪几项
- `preview-recipe.md`、`verify.md` 按名字指提示词的分节(Global styles、Motion),不再按旧格式的段落编号
- `abstract-rules.md` 的样例改成 Söhne 换 Geist,和映射表一致。新测试 `scripts/skill-docs.test.mjs` 检查样例和映射表
- 只改说明,没有改规则、关卡和模板

## 2026-12-24 · 手机 App 的条款和隐私说明改用网站的名字

- App 的「服务条款」「隐私政策」改成「使用条款」「隐私说明」,英文是 Terms of use、Privacy notice。以前同一个页面在 App 和网站有两个名字。条款内容和链接没变
- App 自己那份名字删掉,注册页和「我的」页直接用网站 `i18n.ts` 的
- 单元测试 `mobile/src/lib/i18n.test.ts` 拦住 App 再另写名字;走查加 4 步,中英文各查注册页和「我的」页

## 2026-12-24 · 登录页说清会建账号,邀请链接能直接粘贴,外人认不出站长邮箱

- 验证码登录写明:邮箱还没注册过的,验证通过后会直接创建账号。和 App 用同一句
- 注册的邀请码框可以粘贴整条邀请链接,自动取出 8 位邀请码。以前会被截成「HTTPS://」
- 站长邮箱要验证码、填验证码时,回答和别的邮箱完全一样。以前连要两次、填错一次或带短密码提交,都能认出来。站长仍然只能用密码登录,验证码填对也登不进
- 有人用站长邮箱要验证码时,站长会收到一封中英文提醒信,信里没有验证码
- 改到登录页的 PR 自动截 12 张图并检查(`.github/workflows/login-shots.yml`),用真的页面和假的登录接口,不连数据库
- 自己部署的说明:前面的服务器必须覆盖访客带来的 `X-Forwarded-For`。`docs/deploy.md` 的 nginx 示例原来是追加,可以被伪造,已改成覆盖
- 测试在 `signup-flow.test.ts`,拿站长、已注册、没注册三种邮箱逐项比

## 2026-12-24 · 模板源码复制后样式不丢,做模板前先确认说明是最新的

- Pogo(`plombtype.com-20261107`):`App.tsx` 开头给用户复制的样式里有 6 行注释关不上,复制后会丢规则,删掉了。预览没变,线上没替换
- 质量关卡加第 22 项 `copied-css`:注释没关上、找不到样式、夹着普通文字都不通过。「Template checks」一起查。说明见 `references/gate.md`
- 34 个旧模板的样式里夹着 `Google Fonts: …` 这类说明文字,这次没改,写进名单 `gate/copied-css-known.mjs` 放行。名单只能变短,修完后整份删掉
- 新模板不编证明产品好的数字(客户数、评分、可用率、增长率),那个位置改写产品能做的具体事情;用户评价不写数字和成绩。界面演示里的数据可以编,已有模板不动。见 `references/abstract-rules.md`
- 新脚本 `check-latest.mjs`:做模板前比对 skill 目录和 `docs/design-prompt-spec.md` 是否和 origin/main 一样,不一样或取不到就停下。起因:主目录落后 149 个提交,读到的是旧规则

## 2026-12-24 · 手机 App:解锁先确认,登录后回到原来的模板,规则和网站同一份文字

- 用免费次数前先确认,写明用在哪个模板、不能更换。取消不发请求。次数用完后按钮换成「复制邀请链接」
- 从模板去登录或注册的,完成后回到那个模板,新用户也不走引导页。欢迎页可以返回
- 「我的」页:切回前台、再次进入时更新(最多 30 秒一次),可以下拉刷新。账号读不到时显示说明和重试
- 注册:邀请码框认整条邀请链接,发码前就检查邀请码和名额,返回修改不用重新收验证码,邮箱已有账号时说明密码没有变
- 注册时「有新模板时发邮件通知我」默认不勾,和网站一样
- 验证码登录页说明会直接创建账号,附隐私说明和使用条款
- 下载说明写到网站;许可例外显示限制和署名,复制的内容也带上
- App 自己那份解锁规则文字删掉,直接用网站 `i18n.ts` 的;`inviteFrom()` 放在 `src/lib/invite.ts`,网站之后也能用
- 解锁接口:同一个模板的两次请求撞在一起时,第二次不再回「免费次数已经用过了」。免费次数的规则没变
- 走查增加到 44 步

## 2026-12-24 · 手机 App:验证码刚发过时直接去填码,不再卡一分钟

- 接口出错时多返回 `code`(错误名,如 `codeCooldown`),原来的 `error` 文字和状态码不变
- App 注册或用验证码登录时遇到 60 秒冷却,带着填好的内容直接去填码页。验证码已经失效或输错太多次的除外,照旧提示稍后再试
- 冷却、每小时上限和输错次数的规则没变
- 测试在 `signup-flow.test.ts`、`mobile/src/lib/code-request.test.ts` 和走查第 18–20 步

## 2026-12-24 · 手机 App:登录后不用等账号,解锁连点只算一次,条款按 App 语言打开

- 登录和验证码通过后立刻离开登录页,账号在后台读。以前要等账号读完才跳转
- 解锁按钮连点只发一次请求;解锁后重新读账号,不会显示解锁前的旧次数
- 关于、隐私、条款带上 `?lang=`,跟 App 的语言设置一致
- 测试在 `mobile/src/lib/account-store.test.ts`、`api.test.ts` 和走查第 15–17 步

## 2026-12-24 · 改做模板的说明:换字体要重新量,六个宽度都要安排

- 起因:修第 1 批模板时发现,几处说明本身会教出标题被切、正文贴边的模板
- 换了字体,字号和行高要用新字体重新量,不再照原值。见 `references/abstract-rules.md`「换完字体重新量」
- 裁切框和渐变字的留空写法补全,只写在 `references/prompt-template.md`「会切字的框」。以前的写法会让第二行往下掉,动画开始前也可能露出字头
- 提示词要写 390、768、1024、1280、1366、1440 六个宽度,规则只写在 `docs/design-prompt-spec.md` 的 Responsive。人工检查加看 768、1024、1280、1366
- 「占位文案」全部改叫「原创文案」。最小边距的数值以 `gate/finish-checks.mjs` 的 `MIN_MARGIN` 为准
- 通读了 site-to-template 的全部说明和提示词规范,旧说法一起改掉:不再允许占位按钮;用户评价写具体的事;语言一律照 `SKILL.md`「双语」;头像放真人照片
- 3D 分支的源文件和审核截图改放 `template-inbox/_3d/`,不放进模板包,质量关卡不允许包里有这个目录
- 只改说明,没有改检查规则、脚本和模板

## 2026-12-24 · 修第 1 批 11 个模板:标题不缺笔画,正文不贴边,没有占位句

- 起因:完成度检查扫出 20 个模板有真问题,先修 Halden、Halbfett、Pogo、Melli、Treadwell、Vistareel、Perigee、Quell、Helm North、Lanternloop、Plover
- 标题被切:裁切框按实际笔画留空,或者把字收进框里。Halbfett 四张卡片的字最宽只到卡片的 96%,Vistareel 在 1024 到 1439 宽按窗口缩放整屏
- 正文贴边:Helm North 从 768 宽起两侧至少留 35px,其余只改手机。Lanternloop 另修了一行冲出屏幕的代码
- Halden 的占位句换成 16 句中英文说明
- 每个模板的 `App`、`preview.html`、`prompt.md` 一起改。Halbfett 重做了封面
- 线上没有替换,要站长另外同意。Treadwell 改过后 `verdict.json` 对不上,再上传要重新走评审

## 2026-12-24 · 改模板、改 App 的 PR 自动检查成品

- 起因:PR 改模板或改 App 时 GitHub 上没有检查,本机内存又常常不够跑
- 新增「Template checks」:只查 PR 改到的模板,标题被切、正文贴边、占位句没换就红,没查完也红;改前改后的整页截图存成附件,保留 7 天。规则没变,用的是质量关卡第 16–21 项。说明见 `references/gate.md`「在哪里跑」
- 新增「Mobile checks」:App 的单元测试、类型、lint,再用假接口走一遍 web 版(`mobile/scripts/walk.mjs`,14 步)
- 修了检查的一个漏洞:有加载遮罩的模板,标题还没升上来就看完了,被切也不报(`melli-honeybee-scroll-flight` 1440 宽)。现在先等文件都下载完再看
- 长页面改成按实际长度一屏一屏看完,最多 40 屏。以前固定看 24 处,`huehaus.design`、`monument.tv`、`wearewoodid.com` 总是「没查完」,上传关卡遇到这种情况却当作通过

## 2026-12-24 · App:请求失败不再当成功,断网能重试

- 模板列表收到一半断网时,App 不再闪退,也不再冲掉手机上存的列表。以前存坏的缓存读到时当作没有
- 打开 App 先显示上次的列表,后台更新;更新失败显示「离线」
- 详情页和预览页分清加载中和失败,失败有「重试」
- 任何请求发现登录失效,都会退出登录并提示;登录时密码错误不受影响
- 页面出错时显示可以重试的提示页。做法和规则见 `docs/mobile.md`「请求失败」

## 2026-12-24 · 手动工作流:检查线上已发布的模板

- 起因:线上 156 个模板里有 48 个在仓库里没有源文件,完成度检查跑不到
- 新增「Scan live templates」工作流:只从正式桶读取已发布模板的预览,在没有密钥的 job 里打开,结果只有编号、宽度、语言、问题类型。可以只查指定的编号
- 用法、分钟数和安全边界写在 `docs/scan-live-templates.md`

## 2026-12-23 · 质量关卡第 16、17 项不再误拦随滚动移动的文字

- 误报:`peppasauce.love` 的「SHOP NOW」横幅、`monument.tv` 往上移出画面的标题和横移的客户名,停下时被当成贴边或被切
- 报之前先小幅往前往后滚再量:贴边看水平位置变没变,被切还要在滚动中能完整露出来。始终露不全的、停下来仍被切的照样拦
- 级别、12px 的线和其他几项没变,模板没改

## 2026-12-23 · 没有预览的模板不再让人看预览,小屏英文标签不贴边

- 没有预览的模板:「怎么用」去掉「在上方预览里看……」那一步,剩下两步重新编号。预览面板和步骤共用 `hasPreview()`。「内容太长」的回答和 3D 模型提醒改成不提预览的说法,所有模板共用
- 手机顶栏第二行:英文界面 320 宽时文字离边框从 4px 变成 8px 以上(宽度小于 360 时英文字号 14px → 12px),360 宽时从 7.4px 变成 8.9px(宽度小于 375 时间距收到 2px)。标签文字和点击高度不变,中文字号不变
- 新增 `src/lib/nav-fit.test.ts`:渲染真的顶栏,用 Tailwind 编译样式、从 Inter 字体文件读字宽来算

## 2026-12-23 · 上架前的完成度检查(质量关卡第 16–21 项)

- 起因:设计师看了 15 个模板,发现标题被切、正文贴边、占位文字没换,原来的关卡拦不住
- 新增六项,代码在 `gate/finish-checks.mjs`、`gate/finish-probe.js`:标题笔画被切、正文离屏幕边小于 12px、没换的占位句不通过;按钮压字、短标签断行、页面总大小超过 10 MB 只提醒。规则和理由见 `references/gate.md`
- 新增 `scripts/quality-scan.mjs` 批量跑全部模板,可断点续跑。只加检查,没有改模板
- `cli.test.mjs` 的完整自检从 19 遍减到 9 遍,断言没减少
- 下架脚本 `scripts/unpublish-template.mjs` 改走 `setStatus()`:旧模板补上 `publishedAt`,重新发布不会再通知一次

## 2026-12-23 · 免费样板 Kumo 改成自己的店就能用,关卡加第 13–15 项(#39)

- Kumo(`eb0afc7c2317`)的文字集中到文件开头的 `CONTENT`,中英文挨着,店名只写一处;链接都有去处,手机菜单能开合;新增门店信息和价格位;修好 1280 和 1366 宽的贴边、中文店名被切;号召区换了照片。正式站上的要在后台另行替换
- 新模板统一用 `content-runtime.js`,不再拿英文原文当中文的查找键
- 中文界面打开模板预览时,地址带 `?lang=zh`(`previewPageUrl()`)
- 关卡加三项:整站空链接不通过(功能区和内页提醒)、菜单按钮没反应不通过、双语脆弱写法提醒

## 2026-12-23 · 发布教程先教近路:下载 HTML 只改内容

- 有单页 HTML 的模板:教程先教下载、改名为 `index.html`、只改内容、检查、发布,再教让 AI 重做整页。整站 zip、媒体和纯代码模板的顺序不变。没解锁时第一步仍是先解锁
- 「怎么用」三步:有单页 HTML 的模板也先说下载 HTML 只改内容,再说复制给 AI 重做,详细步骤指向下面的教程(`howHtml` / `howFreeHtml`)。其他模板不提下载 HTML
- 补充说明:按钮、菜单、链接和订阅要自己接;图片和字体的许可要自己核对,建议存到自己这边;只改英文会让中文失效;新增内容写普通 CSS。常见问题里对应一条同步改了
- 教程后面的问答改成浏览器自带的折叠(`<details>`),默认收起,回答仍在页面源码里;步骤和 Netlify 额度说明不折叠
- 预览栏「下载」和「HTML」标签里的「下载」存成同一个文件名(模板标题.html),以前预览栏存成 `index-<时间>.html`
- 2026-12-23 重新查的官方文档:
  - 拖文件夹发布、新网站默认是否公开、更新网站:https://docs.netlify.com/start/quickstarts/netlify-drop-quickstart/
  - Claude 可以上传 HTML:https://support.claude.com/en/articles/8241126-upload-files-to-claude
  - Claude 免费方案也能生成和修改文件供下载:https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude

## 2026-12-23 · 首页如实说明要付出什么

- 去掉「一键复刻」和「每个模板都能一键复制」的说法;写明注册免费解锁 1 个、邀请 1 位朋友注册后全部解锁、发布要用电脑和两个账号。默认分享图和中文网站简介也去掉「一键」
- 「看发布步骤」链到 Explore 常见问题里的发布一条(新锚点 `#go-live`),首页不查数据库

## 2026-12-23 · 点进模板之前先说清楚要付出什么

- 卡片:没解锁的模板带锁和「需解锁」,已解锁的人看不到;有许可例外的模板显示限制。访客状态由布局查一次后传给所有卡片
- Explore 顶部写明解锁规则,并链接到免费样板;样板下架时,这里、解锁卡片和教程里的入口一起消失
- 发布教程:没解锁时第一步是先解锁;补上收不到表单、AI 没做对或没做完、内容太长、只有手机四种情况。2026-12-23 查的官方文档:
  - 表单:https://docs.netlify.com/manage/forms/setup/ 、https://docs.netlify.com/manage/forms/notifications/
  - 拖文件夹发布(没有提到手机):https://docs.netlify.com/start/quickstarts/netlify-drop-quickstart/
  - 对话太长时新开对话:https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work
  - 可以上传 HTML 和截图:https://support.claude.com/en/articles/8241126-upload-files-to-claude
  - 手机上也能生成文件:https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude
  - 换设备后对话还在:https://claude.com/download
- 手机访客的预览默认是手机尺寸,由服务端按请求头判断
- 页脚「交给 X」改成「打开 X」:它只是打开官网
- 手机顶栏:收小间距,360 宽时英文「Sign in」和站长的后台按钮不再被切掉;宽度小于 360 时只留图标、不显示网站名,第二行菜单的间距也收小,320 宽放得下。按钮大小和字号不变

## 2026-12-23 · 搜索先认类型,结果和输入绑定

- `search-words.ts` / `search.ts`:查询先认出行业、功能区、内页或免费样板,类型对的排在碰巧写到同一个词的前面;连写的中文能拆开(产品官网、企业官网),常见拼错能认出来(sass、portfoilo),AI 不再命中含 ai 的英文单词;没结果时的推荐加上 SaaS 和 AI
- 搜「行业 + 区块」没有两样都符合的模板时(如「咖啡店价格表」),先列这种区块、再列这个行业的整站,上面说明不是完全匹配,按回车不打开(`SearchResult.nearMiss`);有符合的区块时排最前,「餐厅页脚」能找到面包店页脚;词表补上餐饮、教育、医疗健康、房地产、金融科技这些分类名
- 新增 `search-state.ts`:换词后旧结果变暗并显示「搜索中」,没搜完、输入法选字时回车不打开任何东西,慢的旧请求不会盖掉新结果,断网和服务器出错分开提示并可重试
- 搜索框能显示其余结果(`/api/search?all=1`);名字占满整行,分类放第二行,标出免费样板和仅限个人学习的模板
- 列表页排序写进地址 `?sort=`(默认「精选」不写),新增 `gallery-sort.ts`

## 2026-12-23 · 新模板邮件的说法改成「同意以后接收」

- 网站还没有自动发新模板邮件,也没有退订链接。注册页和账号页的勾选项改成「同意以后接收」,隐私说明删掉退订链接那半句,更新日期一起改
- 测试 `src/lib/consent-copy.test.ts`。以后做了自动发送和退订,再改文案和测试

## 2026-12-23 · 几处说法改成和实际一致

- 免费次数用在的模板被删或下架后,账号页说明次数已用、模板已下架,不再说「还没用」;解锁卡片不再承诺「永久有效」。规则没改,次数不退
- 构建包和「交给 AI」确认层说明 3D 模型要由用户自己下载;免费样板的模型不用登录,除外
- 页脚不再说「开放复制」,改成免费样板可以直接复制、其他模板注册并解锁后可以复制;没有预览的模板对没解锁的人说明解锁后才能看;「交给 AI 构建」英文补上操作步骤
- 新增 `src/lib/honest-copy.test.ts`,渲染真的页面检查这些说法

## 2026-12-23 · 访问统计不再带上邀请码

- 邀请链接 `/?ref=<邀请码>` 的完整网址以前会发给 Vercel Analytics,和隐私说明不符。现在由 `components/site-analytics.tsx` 在发送前去掉 `ref`,其他参数保留

## 2026-12-23 · 模板检查不再在 main 上重复跑

- `.github/workflows/template-gate-test.yml` 去掉推到 `main` 的触发,PR 的触发和路径列表不变。PR 上已测过同样内容,每次约 11 分钟
- 前提:合并前先并入最新 main。单元测试和完整构建在 `main` 上照跑

## 2026-12-22 · GitHub 自动跑完整构建

- `.github/workflows/unit-tests.yml` 加了和 `test` 并行的 `build` 任务:目标为 `main` 的 PR 和推到 `main` 时跑 `pnpm build`,不用密钥和环境变量。构建前删掉 `template-inbox`、`mobile`,和 `.vercelignore` 一致
- `CLAUDE.md`、`docs/deploy-vercel.md`:上线前以 GitHub 的构建结果为准,本机不用再构建

## 2026-12-22 · 关掉 Vercel 自动部署

- 新增 `vercel.json`,`git.deploymentEnabled` 为 `false`:推送和合并只进 GitHub,不再自动部署,包括 `main`
- `docs/deploy-vercel.md`「日常发布」改写成手动上线、核对版本、退回上一版的步骤;`CLAUDE.md` 和 Vercel 设计文档里的旧说法一起改对

## 2026-11-14 · 核对线上,修正过时的台账和 meta

- 对照线上 `GET /api/items`(119 个,全部已发布;后台草稿筛选为 0)逐条核对 `template-inbox/` 和台账,确认没有待审 / 待发布的模板
- 台账 19 条「达标 / 未达标」其实早已上线(Keel、Lanternloop、Fernglass、Noon Ritual、Galeward、Grillfolk、Perigee、Helm North、Orsa、Office of Fine Signals、Ember Reach、Hotta Lotta、Halbfett、Afternow、Rooms of Rouge、Popkern、Veilcast、Bloomtack、Quillstack),按标题唯一匹配补成「已上传」并写入线上 id
- Saga Ivenholm(angelamilosevic.com)2026-11-04 已删除目录,台账补成「已删除」
- Tagfall(e23c01d0e53b)、Fieldnote(21cf9e3c4344)的 meta.json 由 draft 改为 published,与线上一致

## 2026-11-14 · 上传发布 Cook Forward · 几何色块教育指南落地页(menudurable.ca 整站)

- 用户审核预览后要求发布,几何色块和自绘 SVG 保留。同前几条的流程,id `af21392982cd`;上传前按品牌名查重,没有重复
- 验证(不登录):中英详情页、预览、封面都是 200,预览 52522 字节、封面 27256 字节,与本地一致;`GET /api/items` 里 status=published,中文标题和标签都在;线上共 119 个条目
- `template-inbox/menudurable.ca-20261103/` 的 meta(status published)、README(上传记录)、台账(已上传 + id)已更新。至此待审草稿全部处理完。改动尚未提交

## 2026-11-14 · 上传发布 Crankside Cycle Club · 满版绿色海报风会员俱乐部官网(kyivcc.de 整站)

- 用户审核预览后要求发布,自绘剪纸 SVG 保留、没换照片。同前几条的流程,id `c08382160241`;上传前按品牌名查重,没有重复
- 验证(不登录):中英详情页、预览、封面都是 200,预览 46020 字节、封面 39988 字节,与本地一致;`GET /api/items` 里 status=published,中文标题和标签都在;线上共 118 个条目
- `template-inbox/kyivcc.de-20261107/` 的 meta(status published)、README(上传记录)、台账(已上传 + id)已更新。改动尚未提交

## 2026-11-14 · 删除 Ventmere 彩色齿轮拼块可再生能源咨询官网(itprenewables.com 整站)

- 用户看过预览后要求删除。main 上 `git rm` 掉 `template-inbox/itprenewables.com-20261107/` 整个目录(7 个文件,已暂存未提交);它一直是草稿,没上过线
- 台账该条改为「已删除」并记了日期,保留记录是为了以后找站时不再选它

## 2026-11-14 · 上传发布 Bramblecup · 米色面板拱形照片 CTA(dirtyvine.com 功能区 CTA)

- 用户审核预览后要求发布。同前两条的流程,id `6847bc2828c0`;线上的 Bramblecup FAQ(dcdae74633ae)是同站另一块,不算重复
- 验证(不登录):中英详情页、预览、封面都是 200,预览 17184 字节、封面 27442 字节,与本地一致;`GET /api/items` 里 status=published,中文标题和标签都在;线上共 117 个条目
- `template-inbox/dirtyvine.com-cta-20261108/` 的 meta(status published)、README(上传记录)、台账(已上传 + id)已更新。改动尚未提交

## 2026-11-14 · 上传发布 Ardent Archive · 可拖拽展览画廊(designedbywomen.org 功能区 作品网格)

- 用户审核预览后要求发布。同上一条的流程,id `7b2abfb062ca`;上传前查重,没有重复
- 验证(不登录):中英详情页、预览、封面都是 200,预览 24490 字节、封面 27110 字节,与本地一致;`GET /api/items` 里 status=published,中文标题和标签都在;线上共 116 个条目
- `template-inbox/designedbywomen.org-grid-20261108/` 的 meta(status published)、README(上传记录)、台账(已上传 + id)已更新。改动尚未提交

## 2026-11-14 · 上传发布 Ardent Archive · 本月创作者分屏横幅(designedbywomen.org 功能区 CTA)

- 用户审核预览后要求发布。Chrome 已登录后台,`POST /api/uploads` → 浏览器 PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `aba51fd08528`;上传前按品牌名查重,没有重复
- 验证(不登录):中英详情页、预览、封面都是 200,预览 18415 字节、封面 55552 字节,与本地一致;`GET /api/items` 里 status=published,中文标题和标签都在;线上共 115 个条目
- `template-inbox/designedbywomen.org-cta-20261108/` 的 meta(status published)、README(上传记录)、台账(已上传 + id)已更新
- 另外核对线上发现 Tagfall(e23c01d0e53b)和 Fieldnote(21cf9e3c4344)早已发布,只是本地 meta.json 还写着 draft,未改。改动尚未提交

## 2026-11-14 · 上传发布 Pogo(plombtype.com 整站)

- 换完真实照片后用户要求发布。Chrome 已登录后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `7d8cd0b3aa41`;上传前按品牌名查重,没有重复
- 验证(不登录):中英详情页、预览、封面都是 200,预览 80913 字节、封面 34596 字节,与本地一致;`GET /api/items` 里 status=published,中文标题和标签都在;线上共 114 个条目
- `template-inbox/plombtype.com-20261107/` 的 meta(status published)、README(上传记录)、台账(已上传 + id)已更新。compare.js 没在换素材后重跑(原站探针数据已删)。改动尚未提交

## 2026-11-14 · Pogo(plombtype.com 整站)素材、logo、图片换成真实照片

- 用户要求把素材、logo、图片换成网上找的真实素材。`template-inbox/plombtype.com-20261107/`:8 处自绘几何插画(首屏发条小人、挂饰、BOING 弹簧、吸顶弹簧盒、两张广告图、CTA 小人)、4 张 in use 海报和顶栏 logo 图标全部换成 12 张 Unsplash 照片:黑底红色铁皮机器人(首屏,黄色 POGO 大字对比清楚)、毛毡小羊挂饰、彩虹弹簧圈、木头小丑、跳起来的男孩、彩色木陀螺、蓝色铁皮机器人(CTA 圆图)、木头小丑头像(logo 圆形裁切),in use 为印刷色卡、叠叠圈、摄影小册子、风筝
- 照片放进圆角相框(新增 `.toy-photo` / `.band-photo` / `.jack-photo` / `.ad-photo` / `.cta-photo` / `.use-photo` / `.logo-photo`,预编译 Tailwind 里没有 object-cover,所以写成自定义 CSS);吸顶的小丑照片缩到 70% 宽靠右,不挡字样行;删掉随 SVG 失效的 `squish` 弹簧动画。Somersault 行内的两个小图标保留 SVG
- 弃用了印着真实餐馆名 KONOBA ANDREJA 的菜单牌和带手写字的卡片;12 张都确认免费授权(下载跳转 302)。App.tsx、preview.html、prompt.md、README 素材来源表、design-map assets、meta(标签「Geometric toy illustrations / 几何玩具插画」改为「Vintage toy photos / 复古玩具照片」,中英简介同步)都改了,封面重新生成
- 验证:`tsc --strict` 通过;1440 / 390 截图看过,16 张图全部加载,无脚本报错、无横向溢出;i18n-check 列出的 11 条是已翻译句子里夹的人名 / 厂牌名。compare.js 没重跑(原站探针数据已删)。模板还是草稿,没上传;改动尚未提交

## 2026-11-14 · 上传发布 Epochline(temporal.xyz 整站)

- 用户看过预览后要求发布。台账 100 分「达标」(桌面按序号 6/6,手机端用了 --mobile-map,不用是 94)。发布前品味检查:无外链图片、无空色块,字体 Inter / JetBrains Mono 不在禁用名单;1440 截图无脚本报错、无横向溢出
- Chrome 已登录后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `4b8d25784a13`;上传前按品牌名查重,没有重复。验证(不登录):中英详情页、预览、封面都是 200,预览 43232 字节、封面 68344 字节,与本地一致;线上共 113 个条目
- `template-inbox/temporal.xyz-20261107/` 的 meta(status published)、README(上传记录)、台账(已上传 + id)已更新。改动尚未提交

## 2026-11-14 · 上传发布 Offkey(nogood.studio 整站)

- 换完真实照片后用户同意发布。Chrome 已登录后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `78292d05eeb6`;上传前按品牌名查重,没有重复
- 验证(不登录):中英详情页、预览、封面都是 200,预览 69342 字节、封面 77764 字节,与本地一致;`GET /api/items` 里 status=published,中文标题和标签都在;线上共 112 个条目
- `template-inbox/nogood.studio-20261107/` 的 meta(status published)、README(上传记录)、台账(已上传 + id)已更新。compare.js 没在换素材后重跑(原站探针数据已删)。改动尚未提交

## 2026-11-14 · Offkey(nogood.studio 整站)首屏和全部素材换成真实照片

- 用户嫌首屏和其他素材难看。`template-inbox/nogood.studio-20261107/`:6 张已经打不开的 Picsum 照片和 14 处自绘几何插画(4 张作品海报、首屏书堆、画集书堆、Patreon 线稿、2 个缩略图、4 张商品图、页脚贴纸拼贴)全部换成 20 张 Unsplash 真实照片,内容和插画工作室的业务对得上:画速写的手、复古耳机、老电视、录音棚话筒、焊电路板、广播塔、电烙铁、丝网印刷、铅笔肖像、收音机墙、木活字等
- 沿用模板原有的照片处理:`grayscale contrast-125 mix-blend-multiply` 叠在荧光绿 / 橙 / 沙色底上成为品牌色双色调;原来黑底的几处(Shop › Latest、画集第一帧、Patreon 大图、金线版画商品)改成橙、绿、沙色底。字标和旋转贴纸徽章保留
- 每张按约 600px 看过:弃用了印着品牌字样的 Pigma 针管笔、Komet 收音机、robotron 电脑、National Panasonic 卡带机、Zenith 收音机和正文能读出来的翻开的书;收音机墙裁切焦点下移避开品牌。20 张都确认是免费授权(下载跳转 302)
- App.tsx 删掉 14 个不再用的插画组件和 `ComponentType` 导入,preview.html、prompt.md(第 19 段只保留字标和贴纸)、README 素材来源表(按作者重写)、design-map assets、meta 中英文简介和标签(加「Duotone photos / 双色调照片」)同步改,封面重新生成
- 验证:`tsc --strict` 通过;1440 / 390 截图看过,全部图片加载成功,无脚本报错、无横向溢出;i18n-check 没翻的只有人名、客户名、用户名和邮箱。compare.js 没重跑(原站探针数据已删)。模板还是草稿,没上传;改动尚未提交

## 2026-11-13 · 上传发布 Nodewell Labs(labs.chaingpt.org 整站)

- 换完真实照片 / 视频和 Fraunces 艺术字体后,用户要求上传发布。同前几套的流程:Chrome 已登录后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `aab7acce8509`;上传前按品牌名查重,没有重复
- 验证(不登录):中英详情页、预览、封面都是 200,预览 107696 字节、封面 32874 字节,与本地一致;`GET /api/items` 里 status=published,中文标题和标签都在;线上共 111 个条目
- `template-inbox/labs.chaingpt.org-20261107/` 的 meta(status published)、README(上传记录)、台账(已上传 + id,标题改成新的衬线版)已更新。compare.js 没在换素材和字体后重跑(原站探针数据已删),台账 99 分是换前的。改动尚未提交

## 2026-11-13 · Nodewell Labs(labs.chaingpt.org 整站)换成英文艺术字体

- 用户要求把字体换成英文艺术字体。并排比过 Syne、Fraunces、Instrument Serif、Bricolage Grotesque、Unbounded、Bodoni Moda,展示字从 Silkscreen 像素字换成 Fraunces 600(笔画够重,撑得住 198px 大标题,又有书法感);中文标题从 ZCOOL QingKe HuangYou 换成 Noto Serif SC 600;正文 Roboto Mono 不变。`font-pixel` 类名沿用,只改字体栈和 Google Fonts 地址
- 衬线字有下伸部分:区块标题加 `padding-bottom / margin-bottom ±0.16em`,擦入动画不再裁掉 g、p;英文首屏大标题上提 0.15em,滚过左下角 FUNDING / FRONTIER 小标签时不再相压;字距 -0.06em 的标题放宽到 -0.03em
- App.tsx、preview.html、prompt.md 同步改;meta 标题改为「Nodewell Labs · Serif Hairline-Grid Web3 Accelerator Site / 衬线细线网格 Web3 加速器官网」,标签「Pixel display type / 像素展示字」改为「Serif display type / 衬线展示字」;README、design-map 记录了换字原因,封面重新生成
- 验证:1440 / 390、中英文截图看过,Fraunces 加载成功,无横向溢出、无脚本报错;i18n-check 没翻的仍只有人名、项目名和媒体名;`tsc --strict` 只剩本机没装 `lenis` 的老报错。模板还是草稿,没上传;改动尚未提交

## 2026-11-13 · Nodewell Labs(labs.chaingpt.org 整站)换成真实照片和视频

- 用户嫌素材太假,要求换成真实图片和视频。`template-inbox/labs.chaingpt.org-20261107/`:首屏自绘金属装置换成 Mixkit 电路板特写视频(47051),Founder Fuel 吸顶玻璃管换成 Mixkit 机房通道视频(23282);The Program 玻璃管换成白板前的创始人照片,投资组合网络图换成机柜网线照片;4 处玻璃气泡和 2 处黑底风车图标换成带角标小格里的真实小照片(处理器、晶圆、键盘、配线架、电路板、屏幕代码);3 张文章插画换成照片;13 个头像从已经挂掉的 Lorem Picsum 换成 Unsplash 真人照片。全部用新的 `.ph` 类黑白显示,配合原来的灰橙配色
- 首屏视频是深色的,压在大标题上会挡字,所以从 `md` 起用 `.hero-media` 把它收进自己那一格;删掉了随之不用的 `.bubble` / `move` / `floaty` / `spin-slow` / `pulse-core` 样式、Bubbles 组件和 5 段装置 SVG
- 24 张照片都确认是免费授权(下载跳转 302),按约 600px 逐张看过;原定一张会议演示照片里笔记本上有苹果标志,换成了白板讨论照片。README 素材来源表按作者重写,design-map 的 assets、meta 的中英文简介和标签(加「Black-and-white photos / 黑白照片」)同步改,封面重新生成
- 验证:App.tsx `tsc --strict` 只剩本机没装 `lenis` 的老报错;1440 / 390 截图看过,两段视频都能播放,无脚本报错、无横向溢出;i18n-check 没翻的只有人名、项目名和媒体名,新加的替代文字都有中文。compare.js 没重跑(原站探针数据早已删除)。模板还是草稿,没上传;改动尚未提交

## 2026-11-13 · 第二批模板验收结果提交并合并进 main

- 用户测完第二批全部模板后要求提交到 GitHub main。分支 `claude/upbeat-rubin-95dh1x` 上把各会话留下的未提交改动(已发布模板的 meta / README / 台账,被删模板的目录,换图换字体的改动)一次提交为 c0446c8,然后把整个分支合并进 main 并推送
- 第二批里还有 9 套仍是草稿、目录还在:Ardent Archive CTA 与作品网格、Bramblecup CTA、Ventmere、Crankside Cycle Club、Nodewell Labs、Offkey、Pogo、Epochline

## 2026-11-13 · 上传发布 Morrowfield 数据卡片(trionn.com 功能区,按例外)

- 用户看过预览后同意发布。台账里这块是「未达标」(compare 分 92),所以记为例外发布。上传的是当时工作区里的文件(7 个文件都有别的会话留下的未提交改动,最后修改在 22:55–22:58;上传前核对过暂存副本与目录里的文件一致)。同前几套的流程:Chrome 已登录后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `f1ed5d51901c`;上传前按品牌名查重,没有重复
- 验证(不登录):中英详情页、预览、封面都是 200,预览 32814 字节、封面 25600 字节,与本地一致;`GET /api/items` 里 status=published,中文标题和标签都在;线上共 110 个条目
- 分支 `claude/upbeat-rubin-95dh1x` 上 meta(status published)、README(上传记录)、台账(已上传 + id + 例外说明)已更新,尚未提交

## 2026-11-13 · Morrowfield 数据卡片(trionn.com 功能区)换英语字体、加图片元素

- 用户要求换英语字体并增加一些图片元素。分支 `claude/upbeat-rubin-95dh1x` 上 `template-inbox/trionn.com-stats-20261108/`:标题和三个数字从 Familjen Grotesk 换成衬线展示字 Instrument Serif(标题末词斜体,桌面 104px),正文、标签、按钮从 Inter 换成 DM Sans,中文标题配 Noto Serif SC;合作方字标里 quorra 改衬线斜体,HALDEN、OAKVALE 改用 DM Sans
- 图片:两张加载不出来的 Picsum 照片换成 Unsplash;新增标题里的胶囊小图、卡 2 白色圆盘外的一圈建筑照片、卡 3 左上角三个黑白头像,全页共 7 张图
- 新样式都是 `.kf-*` 自定义 CSS,没有新增 Tailwind 类,preview.html 没重新编译;App.tsx、prompt.md、README、meta.json(简介和标签中英文)、design-map.json、台账同步改;封面用「卡片翻完」的状态重新生成(标题变高后首屏会停在翻转中途)
- 验证:1440 / 390、中英文都截图看过,7 张图和字体都加载成功,无脚本报错、无横向溢出;App.tsx `tsc --noEmit --strict` 通过。compare.js 没重跑(原站探针数据已删),这个模板本来就是「未达标」(92 分)
- 模板还是草稿、没上传;改动尚未提交

## 2026-11-13 · 删除三个页脚功能区模板(Brygga、Lilt、Mettle)

- 用户看过预览后一次要求删除三套:Brygga 巨型字标展厅页脚(`template-inbox/gulled.se-footer-20261108/`,gulled.se);Lilt 巨型粗衬线字标页脚(`template-inbox/kitskinkind.com.au-footer-20261108/`,kitskinkind.com.au);Mettle 巨型字标联系页脚(`template-inbox/madebyarticle.com-footer-20261108/`,madebyarticle.com)。分支 `claude/upbeat-rubin-95dh1x` 上三个目录整个删掉(各 7 个文件,共 21 个);台账三条都改为「已删除」并记了日期,保留记录是为了以后找站时不再选它们
- 三套都只做到「达标」,没有上传过;用公开接口按品牌名和域名查过,线上 109 个条目里没有它们,没有要清理的条目。删除尚未提交

## 2026-11-13 · 上传发布 Sablegate 数据台账(speakeasy.com 功能区)

- 换字体后用户验收通过,同意发布。同前几套的流程:Chrome 已登录后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `7bda8dc0d9bf`;上传前按品牌名查重,没有重复
- 验证(不登录):中英详情页、预览、封面都是 200,预览 21657 字节、封面 28262 字节,与本地一致;线上预览用的是 Cormorant Garamond;`GET /api/items` 里 status=published,中文标题和标签都在
- 分支 `claude/upbeat-rubin-95dh1x` 上 meta(status published)、README(上传记录)、台账(已上传 + id)已更新,尚未提交

## 2026-11-13 · 删除 Tove 钴蓝字标页脚(folkkombucha.dk 功能区)

- 用户看过预览后要求删除。分支 `claude/upbeat-rubin-95dh1x` 上删掉 `template-inbox/folkkombucha.dk-footer-20261108/` 整个目录(7 个文件);台账该条改为「已删除」并记了日期,保留记录是为了以后找站时不再选它
- 这套只做到「达标」,没有上传过;用公开接口按品牌名和域名查过,线上 108 个条目里没有它,没有要清理的条目。删除尚未提交

## 2026-11-13 · 删除 Purlhaus 针织纹理标语页脚（byborre.com 页脚区）

- 用户看过预览后要求删除。分支 `claude/upbeat-rubin-95dh1x` 上删掉 `template-inbox/byborre.com-footer-20261108/` 整个目录（7 个文件）；台账该条改为「已删除」并记了日期
- 这块只做到「达标」，没有上传过，线上没有要清理的条目

## 2026-11-13 · Sablegate 数据台账(speakeasy.com 功能区)英文字体换成 Cormorant Garamond

- 用户要求换一个有艺术感的英文字体。分支 `claude/upbeat-rubin-95dh1x` 上把展示字(标题、三个大数字、HALCYNE 字标)从 Newsreader 200 换成带书法感的细衬线 Cormorant Garamond 300,标题第二行 "usage compounds" 用它的 Light Italic(中文不倾斜);正文 Inter、等宽小字 IBM Plex Mono、中文字体都没动。这一项从此有意偏离原站
- 这款字的 x 高度小,所以放大:1440 下标题 66px → 约 78px、数字 57.6px → 66px;手机标题 36px → 40px、数字 48px → 52px;字距 -0.035em → -0.02em
- 改了 `preview.html`、`App.tsx`、`prompt.md`、`design-map.json`、`meta.json`(简介中英文)、README、台账,重新生成 `cover.webp`
- 验证:中英 × 1440 / 390 四种情况截图看过,正体和斜体都已加载、没有横向溢出。没有重跑 compare.js(README 里的分数是换字体之前的);仍是草稿,未上传,尚未提交

## 2026-11-13 · 删除 Thistlepaw 兽医评价轮播(petfinn.com 功能区)

- 用户看过预览后要求删除。分支 `claude/upbeat-rubin-95dh1x` 上删掉 `template-inbox/petfinn.com-testimonials-20261108/` 整个目录(7 个文件);台账该条由「未达标(严格分 95,待用户定例外)」改为「已删除」并记了日期,不再需要定例外;保留记录是为了以后找站时不再选它
- 没有上传过;用公开接口按品牌名和域名查过,线上 108 个条目里没有它,没有要清理的条目。删除尚未提交

## 2026-11-13 · 删除 Ostinato 等宽字引语轮播（com.manychat.com 用户评价区）

- 用户看过预览后要求删除。分支 `claude/upbeat-rubin-95dh1x` 上删掉 `template-inbox/com.manychat.com-testimonials-20261108/` 整个目录（7 个文件）；台账该条改为「已删除」并记了日期
- 这块只做到「达标」，没有上传过，线上没有要清理的条目

## 2026-11-13 · 上传发布 Clipnest 悬挂标签导航栏(supaste.com 功能区)

- 用户看过预览后要求发布,内容未改(无外链图片,中英文齐全)。同前几套的流程:Chrome 已登录后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `d31015c3f045`;上传前按品牌名查重,没有重复
- 验证(不登录):中英详情页、预览、封面都是 200,预览 19936 字节、封面 10278 字节,与本地一致;`GET /api/items` 里 status=published,中文标题、标签、简介都在;线上共 108 个条目
- 分支 `claude/upbeat-rubin-95dh1x` 上 meta(status published)、README(上传记录)、台账(已上传 + id)已更新,尚未提交

## 2026-11-13 · 上传发布 Brimwater（capetowndamlevels.co.za 数据展示区）

- 用户看过预览后同意发布，模板文件没有改动（不依赖外部图片，只用 Google Fonts）。同前几套的流程：Chrome 已登录后台，`POST /api/uploads` → PUT R2 → `POST /api/items`（status published，会发 Discord 通知），id `2ca8b52408c5`；上传前按品牌名查重，没有重复
- 验证（不登录）：中英详情页、封面、预览都是 200，线上预览和封面的 SHA-256 与本地一致；线上共 108 个条目。分支上 meta / README / 台账（已上传 + id）已更新

## 2026-11-13 · 删除 Stillair 颗粒尺寸手风琴面板草稿(molekule.com 功能区)

- 用户看过预览后要求删除。分支 `claude/upbeat-rubin-95dh1x` 上删掉 `template-inbox/molekule.com-stats-20261108/` 整个文件夹(7 个文件,`git rm`,已暂存未提交);台账里这一条的状态从「达标」改成「已删除」并记下原因
- 这个模板是本地草稿,没上传过线上,线上不用处理;文件在 git 历史里,需要时可以找回。删掉后「数据展示」分类在这一批里又少了一个候选

## 2026-11-13 · 删除 Talbrook Search 数据墙(aspensearch.com 功能区)

- 用户看过预览后要求删除。分支 `claude/upbeat-rubin-95dh1x` 上删掉 `template-inbox/aspensearch.com-stats-20261108/` 整个目录(7 个文件);台账该条改为「已删除」并记了日期,保留记录是为了以后找站时不再选它
- 这块只做到「达标」,没有上传过(线上 `GET /api/items` 里查不到 Talbrook),线上没有要清理的条目。尚未提交

## 2026-11-13 · 删除 Gridmoor 分段胶囊导航草稿(consensys.io 功能区)

- 用户看过预览后要求删除。分支 `claude/upbeat-rubin-95dh1x` 上删掉 `template-inbox/consensys.io-nav-20261108/` 整个文件夹(7 个文件,`git rm`,已暂存未提交);台账里这一条的状态从「达标」改成「已删除」并记下原因
- 这个模板是本地草稿,没上传过线上,线上不用处理;文件在 git 历史里,需要时可以找回

## 2026-11-13 · 上传发布 Peony & Plume 工作室宣言（houseofhoney.com 功能介绍区）

- 用户看过预览后同意发布，模板文件没有改动（不依赖外部图片，只用 Google Fonts）。同前几套的流程：Chrome 已登录后台，`POST /api/uploads` → PUT R2 → `POST /api/items`（status published，会发 Discord 通知），id `24aa9c1b8cb9`；上传前按品牌名查重，线上没有 Peony & Plume 的条目
- 验证（不登录）：中英详情页、封面、预览都是 200，线上预览和封面的 SHA-256 与本地一致；线上共 106 个条目。分支上 meta / README / 台账（已上传 + id）已更新

## 2026-11-13 · 删除 Vettrail 功能介绍(rig.ai 功能区)

- 用户看过预览后要求删除。分支 `claude/upbeat-rubin-95dh1x` 上删掉 `template-inbox/rig.ai-features-20261108/` 整个目录(7 个文件);台账该条改为「已删除」并记了日期。同一个站的整站模板 `rig.ai-20261103`(Lanternloop)没有动
- 这块只做到「达标」,没有上传过(线上 `GET /api/items` 里查不到 Vettrail),线上没有要清理的条目。尚未提交

## 2026-11-13 · 删除 Ferrite 功能介绍(modal.com 功能区)

- 用户看过预览后要求删除。分支 `claude/upbeat-rubin-95dh1x` 上删掉 `template-inbox/modal.com-features-20261108/` 整个目录(7 个文件);台账该条改为「已删除」并记了日期,保留记录是为了以后找站时不再选它
- 这套只做到「达标」,没有上传过;用公开接口按品牌名和域名查过,线上 105 个条目里没有它,没有要清理的条目。删除尚未提交

## 2026-11-13 · 删除 Kilnhouse 服务手风琴草稿(interise.co 功能区)

- 用户看过预览后要求删除。分支 `claude/upbeat-rubin-95dh1x` 上删掉 `template-inbox/interise.co-features-20261108/` 整个文件夹(7 个文件,`git rm`,已暂存未提交);台账里这一条的状态从「未达标」改成「已删除」并记下原因
- 这个模板是本地草稿,没上传过线上,线上不用处理;文件在 git 历史里,需要时可以找回

## 2026-11-13 · 上传发布 Plover 胶囊功能介绍(13g.fr 功能区)

- 换成衬线标题后用户验收通过,要求发布。同前几套的流程:Chrome 已登录后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `b628a99e6151`;上传前按品牌名查重,没有重复
- 验证(不登录):中英详情页、预览、封面都是 200,预览 30437 字节、封面 31354 字节,与本地一致;`GET /api/items` 里 status=published,中文标题、标签、简介都在;线上共 104 个条目
- 分支 `claude/upbeat-rubin-95dh1x` 上 meta(status published)、README(上传记录)、台账(已上传 + id,字体说明更新)已更新,尚未提交

## 2026-11-13 · 上传发布 Hushwell（diabrowser.com 功能介绍区）

- 用户看过预览后同意发布，模板文件没有改动（不依赖外部图片，只用 Google Fonts）。同前几套的流程：Chrome 已登录后台，`POST /api/uploads` → PUT R2 → `POST /api/items`（status published，会发 Discord 通知），id `587d72865887`；上传前按品牌名查重，没有重复
- 验证（不登录）：中英详情页、封面、预览都是 200，线上预览和封面的 SHA-256 与本地一致；线上共 104 个条目。分支上 meta / README / 台账（已上传 + id）已更新

## 2026-11-13 · 删除 Tidewise 功能介绍(futuresnoops.com 功能区)

- 用户看过预览后要求删除。分支 `claude/upbeat-rubin-95dh1x` 上删掉 `template-inbox/futuresnoops.com-features-20261108/` 整个目录(7 个文件);台账该条改为「已删除」并记了日期(删除前状态是「未达标」)
- 没有上传过(线上 `GET /api/items` 里查不到 Tidewise),线上没有要清理的条目。尚未提交

## 2026-11-13 · Thistledown 拱门价卡(seedlipdrinks.com 功能区)换成真实瓶子照片

- 用户要求把 `template-inbox/seedlipdrinks.com-pricing-20261108/` 预览里的图换成真实的图片。原来每个拱门是「渐变 + 30% 的 Picsum 草本照片 + CSS 画的瓶子」,picsum.photos 在用户这边加载不出来,只剩假瓶子。现在四个拱门各铺一张 Unsplash 真实瓶子照片,按口味配色:桃粉墙前手举小瓶、绿叶丛里的软木塞瓶、手握橙色饮料、蓝色草本玻璃瓶
- 分支 `claude/upbeat-rubin-95dh1x` 上删掉 `.bottle*` 的 CSS 和标记,`.arch-photo` 不再做 luminosity 混合,入场改为照片上移 8% 到位、悬停上移 5% 保留;preview.html、App.tsx、prompt.md、README、meta.json(标签「柔和渐变」→「实拍瓶子」,简介中英文)、design-map.json、台账同步改,封面重新生成
- 验证:四张图加载正常,App.tsx `tsc --noEmit --strict` 通过;compare.js 没重跑(原站探针数据已删),卡片结构和尺寸没变
- 用户看过换图后的预览要求发布:Chrome 已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `effa95df67bf`;上传前查重无同名条目。不登录验证:中英详情页、预览、封面都是 200,预览 24182 字节、封面 71904 字节,与本地一致;线上共 105 个条目。meta(status published)、README(上传记录)、台账(已上传 + id)已更新,尚未提交

## 2026-11-13 · Plover 胶囊功能介绍(13g.fr 功能区)标题换成衬线展示字

- 用户觉得字体不够有艺术感。分支 `claude/upbeat-rubin-95dh1x` 上把标题和四个胶囊标签换成 Instrument Serif:标题前半句常规体、后半句斜体,胶囊标签 20px → 24px;中文用 Noto Serif SC(标题 600 / 400,不用斜体)。正文、行业标签、小号大写字仍是 Spline Sans。这一项从此有意偏离原站(原站全是无衬线)
- 样式写在共用 CSS(`.t-head` / `.t-label` / `.t-em`),preview.html、App.tsx、prompt.md 同步;meta.json 的标签「描边标签」换成「衬线标题」、简介同步(中英文都改);README、design-map 更新,封面重新生成
- 验证:1440 / 390 下字体加载、标题仍是两行、无横向溢出,中文切换正常。尚未提交

## 2026-11-13 · 删除 Larkspur Holdings 功能介绍(cultholdings.co 功能区)

- 用户看过预览后要求删除。分支 `claude/upbeat-rubin-95dh1x` 上删掉 `template-inbox/cultholdings.co-features-20261108/` 整个目录(7 个文件);台账该条改为「已删除」并记了日期,保留记录是为了以后找站时不再选它
- 这块只做到「达标」,没有上传过(线上 `GET /api/items` 里查不到 Larkspur),线上没有要清理的条目。尚未提交

## 2026-11-13 · 删除 Cogwright Labs 作品卡片轮播（labs.chaingpt.org 功能区）

- 用户看过预览后要求删除。分支 `claude/upbeat-rubin-95dh1x` 上删掉 `template-inbox/labs.chaingpt.org-grid-20261108/` 整个目录（7 个文件）；台账该条改为「已删除」并记了日期。这个站的两个功能区（FAQ、卡片轮播）现在都删了，只剩整站模板 `labs.chaingpt.org-20261107`
- 这块只做到「达标」，没有上传过，线上没有要清理的条目

## 2026-11-13 · 上传发布 Pawlore 视频卡片排(furrend.xyz 功能区)

- 换成视频后用户验收通过,同意发布。同前几套的流程:Chrome 已登录后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `22da57678b4c`;上传前按品牌名查重,线上只有同品牌的 Hero 模板(`fa526a4921ca`),不是重复
- 验证(不登录):中英详情页、预览、封面都是 200,预览 29685 字节、封面 55652 字节,与本地一致;线上预览里 10 个 Mixkit 视频地址都在,预览文件的 CSP 只有 sandbox(允许脚本),不拦外部视频;`GET /api/items` 里 status=published,中文标题和标签都在;线上共 102 个条目。没有在线上详情页里实际点播放测试
- 分支 `claude/upbeat-rubin-95dh1x` 上 meta(status published)、README(上传记录)、台账(已上传 + id)已更新,尚未提交

## 2026-11-13 · Pawlore 视频卡片排(furrend.xyz 功能区)换成真实视频

- 用户要求给预览加视频。原来 10 张「视频卡」只是 Lorem Picsum 静态图加播放圆钮(picsum.photos 在用户网络下还打不开,卡片是黑的)。分支 `claude/upbeat-rubin-95dh1x` 上换成 10 段 Mixkit 宠物短片(柯基、戴墨镜的猫、边牧、巴哥、草帽里的暹罗猫等,720p,静音循环,`object-cover` 居中裁成 9:16),和之前模板一样直接引用 assets.mixkit.co
- 播放方式:不自动播放(10 段共约 45 MB,`preload="metadata"` 只取开头,用 `#t=1` 显示第 1 秒的画面);鼠标悬停播放、移开暂停,点击 / 点按切换;播放时圆钮淡出;「减少动态效果」时悬停不播放
- 改了 `preview.html`、`App.tsx`(新增 `ClipCard` 组件)、`prompt.md`、`design-map.json`、`meta.json`(简介中英文补上可播放)、README、台账,重新生成 `cover.webp`
- 验证(Chrome,1440 和 390):10 段都显示首帧;悬停播放、点击暂停 / 继续、移开暂停、拖拽横滑不误触发、中文说明、手机点按都正常,无横向溢出,控制台无报错。没有重跑 compare.js(README 里的 100 分是换视频之前的),App.tsx 没有单独跑 tsc;仍是草稿,未上传,尚未提交

## 2026-11-13 · 删除 Peony & Plume 作品网格（houseofhoney.com 功能区）

- 用户看过预览后要求直接删除。分支 `claude/upbeat-rubin-95dh1x` 上删掉 `template-inbox/houseofhoney.com-grid-20261108/` 整个目录（7 个文件）；台账该条改为「已删除」并记了日期。同一个站的整站模板 `houseofhoney.com-20261104` 和功能介绍 `houseofhoney.com-features-20261108` 没有动
- 这块只做到「达标」，没有上传过，线上没有要清理的条目

## 2026-11-13 · Ardent Archive 展览画廊(designedbywomen.org 功能区)补上 8 张图

- 用户看预览后要求加图:作品墙的 8 张照片用的是 Lorem Picsum 地址,在用户网络下打不开,两屏都是空的。分支 `claude/upbeat-rubin-95dh1x` 上全部换成 Unsplash 直链:第 1 屏红色曲木椅、手捏陶瓶、混凝土方块、小台灯;第 2 屏螺旋楼梯、环形花瓶、竖纹玻璃杯、橙色圆罩灯。高低错落的比例和版式不动
- 每张按页面上的实际裁切放到 600px 宽看过,无品牌标志、无可读文字;8 条 alt 和中文翻译跟着画面改,App.tsx、preview.html、prompt.md 三处同步;README 素材表、design-map 换成新地址和出处,封面重新生成
- 验证:1440 / 390 下 8 张图全部加载、无横向溢出、无控制台错误;点箭头切到第 2 屏正常;中文下 alt 无残留英文。尚未提交、未上传

## 2026-11-13 · 上传发布 Ripplefare（menudurable.ca Hero 功能区）

- 用户看过预览后同意发布，模板文件没有改动（全部 CSS 绘制，不依赖外部图片，只用 Google Fonts）。同前几套的流程：Chrome 已登录后台，`POST /api/uploads` → PUT R2 → `POST /api/items`（status published，会发 Discord 通知），id `b36cfd38066b`；上传前按品牌名查重，没有重复
- 这次文件是通过后台页面里临时加的文件选择框送进浏览器的（页面直接读本机 127.0.0.1 会被 Chrome 的本地网络权限拦住，一直等到超时）；用完已移除
- 验证（不登录）：中英详情页、封面、预览都是 200，线上预览和封面的 SHA-256 与本地一致；线上共 100 个条目。分支上 meta / README / 台账（已上传 + id）已更新

## 2026-11-13 · Pawlore 故事卡 Hero(furrend.xyz 功能区)配上照片

- 用户看 `template-inbox/furrend.xyz-hero-20261108/` 预览时左半边没有图,要求配一张。原因是原图走 picsum.photos,在用户的网络下加载超时。换成 images.unsplash.com 上的照片:两只开心的小狗坐在黄花前,对应文案里的 Biscuit 和 Juno
- 分支 `claude/upbeat-rubin-95dh1x` 上 preview.html、App.tsx、prompt.md(图片地址、alt、中文字典)、design-map.json、README、台账同步改,封面重新生成;版式和动效没动
- 用户看过换图后的预览要求发布:Chrome 已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `fa526a4921ca`;上传前查重无同名条目。不登录验证:中英详情页、预览、封面都是 200,预览 17798 字节、封面 67598 字节,与本地一致;线上共 101 个条目。meta(status published)、README(上传记录)、台账(已上传 + id)已更新,尚未提交
- 备注:template-inbox 里还有不少模板的照片走 Picsum(台账里能查到),在这台机器上同样加载不出来,之后看预览或上传前需要逐个换成 Unsplash 直连

## 2026-11-13 · 删除 Port Velmora 首屏(neuemontreal.com 功能区)

- 用户看过预览后要求删除。分支 `claude/upbeat-rubin-95dh1x` 上删掉 `template-inbox/neuemontreal.com-hero-20261108/` 整个目录(7 个文件);台账该条改为「已删除」并记了日期,保留记录是为了以后找站时不再选它
- 这套只做到「达标」,没有上传过;用公开接口按品牌名和域名查过,线上 99 个条目里没有它,没有要清理的条目。删除尚未提交

## 2026-11-13 · 上传发布 Wrenmoor 首屏(brinkerhoffpoetry.org 功能区)

- 补上照片后用户验收通过,要求发布。同前几套的流程:Chrome 已登录后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `436f4e2e2ba1`;上传前按品牌名查重,没有重复
- 验证(不登录):中英详情页、预览、封面都是 200,预览 15656 字节、封面 39720 字节,与本地一致;`GET /api/items` 里 status=published,中文标题、标签、简介都在;线上共 99 个条目
- 分支 `claude/upbeat-rubin-95dh1x` 上 meta(status published)、README(上传记录)、台账(已上传 + id,照片说明更新)已更新,尚未提交

## 2026-11-13 · Wrenmoor 首屏(brinkerhoffpoetry.org 功能区)补上照片

- 用户看预览后要求加图:这个首屏唯一的照片用的是 Lorem Picsum 地址,在用户网络下打不开,右侧照片位是空的。分支 `claude/upbeat-rubin-95dh1x` 上换成 Unsplash 直链(Jean Vella 拍的暮色礁石海岸,长曝光海面),版式不动
- alt 和中文翻译跟着画面改,App.tsx、preview.html、prompt.md、design-map 四处同步;README 素材来源和替代说明更新,封面重新生成
- 验证:1440 / 390 下照片加载、无横向溢出、无控制台错误,切到中文 alt 正常。尚未提交

## 2026-11-13 · 上传发布 Midrange Hero(cassettemusic.com 功能区)

- 用户看过预览后同意发布,模板文件没有改动(预览不依赖外部图片,只用 Google Fonts)。同前几套的流程:Chrome 已登录后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `6c4143a1797f`;上传前按品牌名查重,没有重复
- 验证(不登录):中英详情页、预览、封面都是 200,预览 27787 字节、封面 82194 字节,与本地一致;`GET /api/items` 里 status=published,中文标题和标签都在
- 分支 `claude/upbeat-rubin-95dh1x` 上 meta(status published)、README(上传记录)、台账(已上传 + id)已更新,尚未提交

## 2026-11-13 · 上传发布 Solvane 年度回顾 Hero(2025.driftime.com 功能区)

- 用户看过预览后要求发布 `template-inbox/2025.driftime.com-hero-20261108/`,文件没有改动(页面没有外部图片,只请求 Google Fonts)
- Chrome 已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `362705f2aea0`;上传前查重无同名条目
- 验证(不登录):中英详情页、预览、封面都是 200,预览 20569 字节、封面 23370 字节,与本地一致;线上共 98 个条目。分支 `claude/upbeat-rubin-95dh1x` 上 meta(status published)、README(上传记录)、台账(已上传 + id)已更新,尚未提交

## 2026-11-13 · 删除 Cogwright Labs FAQ（labs.chaingpt.org 功能区）

- 用户看过预览后要求删除。分支 `claude/upbeat-rubin-95dh1x` 上删掉 `template-inbox/labs.chaingpt.org-faq-20261108/` 整个目录（7 个文件）；台账该条改为「已删除」并记了日期。同一个站的整站模板 `labs.chaingpt.org-20261107` 和网格功能区 `labs.chaingpt.org-grid-20261108` 没有动
- 这块只做到「达标」，没有上传过，线上没有要清理的条目

## 2026-11-13 · 上传发布 Bramblecup FAQ(dirtyvine.com 功能区)

- 用户看过预览后要求上传 `template-inbox/dirtyvine.com-faq-20261108/`。上传前发现右栏葡萄照片走 picsum.photos,在本机和用户的 Chrome 里都加载超时,换成 images.unsplash.com 上的同一张照片(Maja Petric),preview.html、App.tsx、prompt.md、design-map.json、README 同步改,封面重新生成
- Chrome 已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `dcdae74633ae`;上传前查重无同名条目
- 验证(不登录):中英详情页、预览、封面都是 200,预览 22048 字节、封面 43834 字节,与本地一致;线上共 96 个条目。分支 `claude/upbeat-rubin-95dh1x` 上 meta(status published)、README(上传记录)、台账(已上传 + id)已更新,尚未提交

## 2026-11-13 · 删除 Furrow Commons FAQ（kyivcc.de 功能区）

- 用户看过预览后说可以删除。分支 `claude/upbeat-rubin-95dh1x` 上删掉 `template-inbox/kyivcc.de-faq-20261108/` 整个目录（7 个文件）；台账该条改为「已删除」并记了日期。同一个站的整站模板 `kyivcc.de-20261107` 没有动
- 这块只做到「达标」，没有上传过，线上没有要清理的条目。它是仓库里第一个 FAQ 模板，删掉后 FAQ 这类的本地候选又少了一个

## 2026-11-13 · 删除 Umbra House CTA(layer.com 功能区)

- 用户看过预览后要求删除。分支 `claude/upbeat-rubin-95dh1x` 上删掉 `template-inbox/layer.com-cta-20261108/` 整个目录(7 个文件);台账该条改为「已删除」并记了日期,保留记录是为了以后找站时不再选它
- 这套只做到「达标」,没有上传过;用公开接口按品牌名和域名查过,线上 95 个条目里没有它,没有要清理的条目。删除尚未提交

## 2026-11-13 · 删除 Peony & Plume 联系横幅(houseofhoney.com CTA 功能区)

- 用户看过预览后要求删除。分支 `claude/upbeat-rubin-95dh1x` 上删掉 `template-inbox/houseofhoney.com-cta-20261108/` 整个目录(7 个文件);台账该条改为「已删除」并记了日期。同一个站的另外三套(整站 `houseofhoney.com-20261104`、功能介绍、作品网格)没有动
- 这块只做到「达标」,没有上传过(线上 `GET /api/items` 里查不到这个标题),线上没有要清理的条目。尚未提交

## 2026-11-13 · Bramblecup CTA(dirtyvine.com 功能区)插画换成三张实拍照片

- 用户要求把预览里的图片换掉。分支 `claude/upbeat-rubin-95dh1x` 上 `template-inbox/dirtyvine.com-cta-20261108/` 标题下那排三枚自绘绿色剪影(一个内联 SVG:植物、酒瓶、飞鸟)换成三张拱形 Unsplash 照片:藤上的葡萄、绿色酒瓶、一杯白葡萄酒;占位仍是 384×179(手机 224 宽),淡入参数不变
- 同步改了 App.tsx(删掉 `Silhouettes` 和不再使用的 `--color-leaf`)、prompt.md、README(素材来源和换图记录)、design-map.json、台账、封面;标题和标签里的「剪纸插画」改成「拱形照片」(`Sand Panel CTA with Arched Photo Trio` / `米色面板拱形照片 CTA`),meta.json 中英文都改
- 验证:1440 下面板 812 高、手机 571 高,和换图前一致;三张图加载正常、无脚本报错、无横向溢出;中文切换后 aria-label 变中文;App.tsx `tsc --noEmit --strict` 通过。compare.js 没重跑(原站探针数据已删)
- 模板还是草稿、没上传;改动尚未提交

## 2026-11-13 · Ardent Archive CTA 横幅（designedbywomen.org 功能区）补上图片

- 用户反馈预览里没有图片。原因同 Ovelle：picsum.photos 打不开，三处图片全是空白。分支 `claude/upbeat-rubin-95dh1x` 上 `template-inbox/designedbywomen.org-cta-20261108/`：换成 2 张 Unsplash 免费照片的直链——右侧人像用「工作室里的卷发创作者」（背后是装框画，贴合「本月创作者」；手机端横向裁切加 `crop=faces` 保住脸），方形作品用「编织壁挂特写」
- 作品图 alt 改成 "Woven wall hanging by Isolde Varenne" / 「Isolde Varenne 的编织壁挂」，App.tsx、preview.html、prompt.md 三处字典同步；README 素材表和 design-map 换成新地址和出处，封面重新生成
- 验证：1440 / 390 下 3 张图全部加载，截图看过；i18n-check 全部通过。App.tsx 只改了字符串常量，没有重跑 tsc

## 2026-11-13 · 删除 Slackwater CTA(gonefishing.studio 功能区)

- 用户看过预览后要求直接删除。分支 `claude/upbeat-rubin-95dh1x` 上删掉 `template-inbox/gonefishing.studio-cta-20261108/` 整个目录(7 个文件);台账该条改为「已删除」并记了日期,保留记录是为了以后找站时不再选它
- 这块只做到「达标」,没有上传过(线上 `GET /api/items` 里查不到 Slackwater),线上没有要清理的条目。尚未提交

## 2026-11-13 · 上传发布 Burlwood(wearewoodid.com 整站)

- 换完素材后用户验收通过,要求发布。同前几套的流程:Chrome 已登录后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `195bc9f927cf`;上传前按品牌名查重,没有重复
- 验证(不登录):中英详情页、预览、封面都是 200,预览 144056 字节、封面 45634 字节,与本地一致,线上预览里没有 picsum 地址;`GET /api/items` 里 status=published,中文标题、标签、简介都在;线上共 95 个条目
- 分支 `claude/upbeat-rubin-95dh1x` 上 meta(status published)、README(上传记录)、台账(已上传 + id,替代说明改成新照片)已更新,尚未提交

## 2026-11-13 · Burlwood(wearewoodid.com 整站)素材全部重换

- 用户看 `template-inbox/wearewoodid.com-20261107/preview.html` 后认为素材不过关:19 张 Lorem Picsum 照片在用户网络下全部打不开(首屏、照片卡、照片轮播、品牌故事都是灰块),10 款商品是同一个自绘木块换底色,四步流程也是自绘插画
- 32 个图片位置全部换成 Unsplash 直链:首屏 1(橙色晨光里的山脊徒步者)、商品 10(每款赛事配对应场景:海滨步道、山脊、河岸、林荫大道马拉松、峡谷、水边、火山坡、老城夜巷……)、步骤 4(茶园弯路、看运动手表、铅笔在木板上画线、三抹颜料)、为什么定制 3、照片轮播 13、品牌故事 1。商品没有用奖杯照片:免费图库里找不到成套、不带文字和品牌的木质奖杯商品照
- 每张按 600px 宽逐张看过;弃用了带赞助商横幅 / 号码布 / 奖牌文字的终点线照片、衣服上有可读品牌字的两张、人物被裁到边缘的两张、罐身有残字的油漆罐
- 代码:商品图框加 `overflow-hidden`、照片铺满;步骤图加圆角;删掉 `svgUri()`、`trophy()`、`BASES`、`STEP_SVGS`,新增 `U(id, w, h)`;28 条 alt 和中文翻译在 App.tsx、preview.html、prompt.md 三处同步;README 素材表、design-map、meta.json 简介(「手绘木质奖杯」→「赛事照片」)更新,封面重新生成
- 验证:1440 / 390 下 32 张图全部加载,外部请求只有 Google Fonts 和 images.unsplash.com,无控制台错误、无横向溢出;中文下 alt 无残留英文;App.tsx `tsc --strict --noUnusedLocals` 0 错误。compare.js 没重跑(原站采集数据已清理,这次没动颜色、字号、间距和区块结构)
- 改动在工作树 `claude/upbeat-rubin-95dh1x` 里,还没提交

## 2026-11-13 · Now & Often(sometimesalways.com.au)酒瓶全部换成实拍照片

- 用户要求把预览里的酒瓶全部换成真实的酒瓶,并且要好看。分支 `claude/upbeat-rubin-95dh1x` 上 `template-inbox/sometimesalways.com.au-20261107/` 的 49 个自绘 SVG 酒瓶 / 易拉罐全部换成 Unsplash 实拍:36 款商品每款一张不重复的 3:4 圆角黑框照片卡,4 张分类卡整幅铺照片(去掉木板照片和黄色桌面色块),4 张沙发大卡改成沙发上的拱形黑框相框(8px 硬投影),购物车 5 个推荐改成缩略图;订阅区的 Picsum 咖啡杯也换成酒瓶静物,页面不再请求 picsum
- 选图:约 670 张候选里初选 93 张放大看,最后用 49 张,偏亮色、暖色、彩色背景;实拍酒瓶带真实酒庄的酒标,避开了大牌,README 里写了提醒
- 同步改了 App.tsx(删掉 `Bottle` / `Label` / `SHAPES`,数据改存照片 id)、prompt.md(第 3、4、9、10、13、14、17、20 节)、README、meta.json(标签「手绘酒瓶」→「实拍酒瓶」,简介)、design-map.json、台账替代说明,封面重新生成
- 顺带修:preview.html 的 `.fade.in` 带 `transform: none`,把大卡酒瓶的水平居中冲掉了,现在只改透明度
- 验证:1440 宽 50 张图全部加载、无酒瓶 SVG 残留、无脚本报错、无横向溢出;390 宽 2 列正常;购物车抽屉、中文切换正常;App.tsx `tsc --noEmit --strict` 通过。compare.js 没重跑(原站探针数据已删),结构没变
- 用户看过预览后要求发布:Chrome 已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `e5b1a62e4852`;上传前查重无同名条目
- 上传后验证(不登录):中英详情页、预览、封面都是 200,预览 161508 字节、封面 61140 字节,与本地一致;线上共 94 个条目。分支上 meta(status published)、README(上传记录)、台账(已上传 + id)已更新,尚未提交

## 2026-11-13 · 上传发布 Ostra & Lind CTA(bielkeyang.com 功能区)

- 补照片、换字体后用户验收通过,要求发布。上传前把 `meta.json` 的简介和标签补上衬线标题的说法(中英文都改)。同前几套的流程:Chrome 已登录后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `4a146dc08c2b`;上传前按品牌名查重,没有重复
- 验证(不登录):中英详情页、预览、封面都是 200,预览 24105 字节、封面 54158 字节,与本地一致;`GET /api/items` 里 status=published,中文标题、标签、简介都在;线上共 93 个条目
- 分支 `claude/upbeat-rubin-95dh1x` 上 meta(status published)、README(上传记录)、台账(已上传 + id,替代说明改成新字体和新照片)已更新,尚未提交

## 2026-11-13 · Ostra & Lind CTA 英文字体换成 Instrument Serif

- 用户觉得原来的英文字体(Figtree,无衬线)不好看,要求换成有艺术感的字体。分支 `claude/upbeat-rubin-95dh1x` 上把邀请语、人名、地址换成衬线展示字 Instrument Serif,邀请语第二行用斜体;小号大写字仍是 IBM Plex Mono。这一项从此有意偏离原站(原站是无衬线)
- 这款字的 x 高度小,标题放大:1440 下 32px → 40px,手机 24px → 28px,行高 1.3 → 1.15。中文标题、人名、地址配 Noto Serif SC,第二行不倾斜,小字仍是 Noto Sans SC
- 改了 `preview.html`、`App.tsx`、`prompt.md`、`design-map.json`、README,重新生成 `cover.webp`
- 验证:中英 × 1440 / 390 四种情况截图看过,两款衬线字都已加载、没有横向溢出;1440 标题实测 40px。没有重跑 compare.js,README 里的 100 分是换字体之前的;仍是草稿,未上传

## 2026-11-13 · Ostra & Lind CTA(bielkeyang.com 功能区)补上三张肖像

- 现象:用户打开 `template-inbox/bielkeyang.com-cta-20261108/preview.html`,三张团队肖像是空的。原因:图片用的是 picsum.photos,在用户网络下超时(curl 20 秒 0 字节),images.unsplash.com 正常
- 分支 `claude/upbeat-rubin-95dh1x` 上把三张换成 Unsplash 直链(600×750,`crop=faces`):男性正面灰蓝布景、女性正面浅粉布景、女性正面蓝紫布景,比原来的背影 / 户外照更接近原站的正面彩色布景照。改了 `preview.html`、`App.tsx`、`prompt.md`、`design-map.json`、README 的素材来源,并重新生成 `cover.webp`
- 验证:三个地址都返回 200、尺寸 600×750;重新截的封面里三张肖像都显示;目录里已没有 picsum 地址(README 只在说明换图原因处提到)。未重跑 compare.js(只换了图片地址,版式没动);仍是草稿,未上传

## 2026-11-13 · 删除 Sill & Sprout（howmanyplants.com 整站）

- 用户看过预览后要求删除。分支 `claude/upbeat-rubin-95dh1x` 上删掉 `template-inbox/howmanyplants.com-20261107/` 整个目录（7 个文件）；台账该条改为「已删除」并记了日期，保留记录是为了以后找站时不再选它
- 这套只做到「达标」，没有上传过，线上没有要清理的条目

## 2026-11-13 · 上传发布 Ovelle（milamend.com 整站）

- 用户验收通过（compare.js 100 分，达标）。同前几套的流程：Chrome 已登录后台，`POST /api/uploads` → PUT R2 → `POST /api/items`（status published，会发 Discord 通知），id `33b44616b798`
- 验证（不登录）：中英详情页、封面、预览都是 200，预览和封面字节数与本地一致；线上共 92 个条目。分支上 meta / README / 台账已更新

## 2026-11-13 · Ovelle（milamend.com 整站）去掉包装袋，换成早餐和花草茶

- 用户不要空白包装袋，要健康早餐 / 健康茶的照片。三处包装袋照片换成 Unsplash：首屏「铺满莓果的粉色奶昔碗」（贴合洛神花莓果冲饮），产品卡「点缀鲜花的草莓奶昔碗」，成分区装饰「玻璃壶里正在泡的花草茶」；首屏照片仍随滚动漂移
- 组件 `Pouch` 改名 `RitualPhoto`，每张图有自己的 alt 和中文；标签「实拍包装袋」→「早餐与花草茶照片」，简介同步；prompt.md、README、design-map 同步，封面重新生成
- 验证：1440 / 390 下 22 张图全部加载；tsc --strict 通过；i18n-check 全部通过。另：用户截图里图片显示为描述文字，核对后图片地址正常、在用户 Chrome 里也能加载，应是当时网络没连上 Unsplash

## 2026-11-13 · Ovelle（milamend.com 整站）补齐全部照片

- 用户要求其他位置也补上素材，而且要多样化。原来 19 处 Lorem Picsum 图（picsum.photos 打不开，全部空白）换成 17 张 Unsplash 直链：首屏人像气泡、走马灯（覆盆子、木槿花）、三张翻转照片卡（玻璃壶倒花草茶、窗边端杯的女人、冰镇洛神花饮）、会员轮播（端红色饮品、捧杯、海边粉色冰饮、夕阳戴墨镜、看海）、信任卡（阅读、洛神花茶）、CTA 田野背景、页脚三张小图
- 跟着画面改了 10 条 alt 和对应中文翻译（App.tsx、preview.html、prompt.md 三处字典同步）；README 素材表和 design-map 换成新地址和出处，封面重新生成
- 验证：1440 / 390 下 22 张图全部加载；tsc --strict 通过；i18n-check 全部通过

## 2026-11-13 · Ovelle（milamend.com 整站）包装袋换成实拍照片

- 用户觉得模板里的包装袋太假。分支 `claude/upbeat-rubin-95dh1x` 上 `template-inbox/milamend.com-20261107/`：三处自绘 SVG 包装袋换成 Unsplash 实拍的空白袋——首屏和产品卡用「粉白花丛上的白色铝箔袋」（呼应洛神花口味，`crop=focalpoint` 让袋子居中），成分区装饰用「手拿青绿色自封袋」；`.pouch-photo` 保持 300:520 比例、28px 圆角，首屏仍随滚动漂移
- `Pouch` 组件改成 `<img>`；去掉袋面文字用的两条翻译；prompt.md、README、design-map、meta（标签「自绘包装袋」→「实拍包装袋」）同步，封面重新生成
- 验证：tsc --strict 通过；i18n-check 全部通过；1440 / 390 截图看过。**本模板另外 19 张图还是 Lorem Picsum，picsum.photos 目前打不开，这些位置（含封面右下的人像气泡）是空白**，还没处理

## 2026-11-13 · 上传发布 Lumenroot(clicktherapeutics.com 整站)

- 换完素材后用户验收通过，同意按例外发布（严格分 97.6，差在两条语义标记 WARN）。同前几套的流程：Chrome 已登录后台，`POST /api/uploads` → PUT R2 → `POST /api/items`（status published，会发 Discord 通知），id `da1270952479`
- 验证（不登录）：中英详情页、封面、预览都是 200，预览和封面字节数与本地一致；线上共 91 个条目。分支上 meta / README / 台账（已上传 + exception 说明）已更新

## 2026-11-13 · Lumenroot(clicktherapeutics.com 整站)换掉全部素材

- 用户要求把素材全部换掉，包括 Hero。分支 `claude/upbeat-rubin-95dh1x` 上 `template-inbox/clicktherapeutics.com-20261107/`：首屏莫尔 SVG、Companion 色块的莫尔、平台色块的斜线条纹、4 张新闻卡的 CSS 线条封面、手机界面的 2 张小图、3 张 Picsum 作者头像，全部换成 12 张 Unsplash 免费照片（直链 images.unsplash.com，README 和 design-map 记了出处）
- Companion 照片 30s 缓慢放大，左下暂停键改为控制它；首屏 h1 的横线缩到 233px，停在照片左边缘，不再戳到人物身上；顺手修了 Calder & Wynn 字标一直裂图的问题（data URI 里 `&amp;` 没转义）
- 标题改成 Lumenroot · Sunlit Editorial Digital Therapeutics Site / 阳光摄影风数字疗法官网，标签「线条莫尔图形」→「真实摄影」；prompt.md、App.tsx、README、design-map、meta 同步，封面重新生成
- 验证：1440 / 390 下 16 张外链图全部加载；i18n-check 全部通过；tsc --strict 通过。compare.js 没重跑（原站采集数据已不在），仍是换素材前的 97.6，状态仍为「未达标」

## 2026-11-13 · 流水线加「品味关」:英文字体 + 照片素材

- 用户看了这批改造的模板,觉得英文字体和照片素材太丑,要求写进流水线 skill。新增 `.claude/skills/site-to-template/references/taste.md`:
  - 英文字体:Work Sans、Open Sans、Roboto、Lato、Montserrat、Poppins 等默认模板感的字不当主字体;按气质换 Geist / Manrope / Instrument Serif / Bricolage Grotesque / Geist Mono 等,拿不准时并排截图比
  - 照片:图片位置默认放真实照片,头像 / 团队也放真人(风格不一时用双色调统一),不用自画几何色块、字母图标、空色块顶替;用 Unsplash 直链(`/photos/<id>/download` 跳转,403 是付费图),新模板不再用 picsum.photos
  - 交接前的品味检查 4 条,没过不算达标
- 接线:`SKILL.md` 第 2 步(字体、素材)和第 5 步(验收)引用 taste.md;`abstract-rules.md` 字体映射表里 Neue Montreal / Söhne / GT America 等改成 Geist,不再给 Work Sans;`assets.md` 头像改为放真人照片、渐变占位标「不推荐」、补无 key 取 Unsplash 直链的方法;`verify.md` 第 7 节加第 8 条品味检查;site-scout `references/brief.md` 的素材说明改成 Unsplash 优先 + 读 taste.md
- 只改了仓库里的 skill;`~/.claude/skills/site-to-template` 是上游 kk-fenglai/site-to-template 的旧版本(和仓库版已分叉),没动

## 2026-11-13 · 删除 5 个整站草稿

- 用户看过预览后要求把这批 10 个整站里没发布的全部删掉:分支 `claude/upbeat-rubin-95dh1x` 上移除 Brightwire(campaignmonitor.com)、Spindle(cassettemusic.com 整站)、Clearfold(deepjudge.ai)、Passalong(dropdeadgenerous.org)、QUAD(hex.inc)五个文件夹(都没上传过,线上没有),`_scout/ledger.json` 五条 status 改为「已删除」并记 `deleted`。cassettemusic.com 的 Hero 功能区模板(Midrange)是另一套,保留
- 这批 10 个整站的结果:发布 Plumbline、Halyard、Tondo、Farlight;删除 Cairnfield 和上面 5 个

## 2026-11-13 · 上传发布 Farlight(findyourbeacon.app 整站)

- 首屏加元素后用户验收通过。同前几套的流程:Chrome 已登录后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `a71c6e6b437c`;上传前按品牌名查重,没有重复
- 验证(不登录):中英详情页、封面、预览都是 200,预览和封面字节数与本地一致,线上预览里有新首屏;线上共 90 个条目。分支上 meta / README / 台账已更新

## 2026-11-13 · Farlight(findyourbeacon.app 整站)首屏加元素

- 用户觉得首屏太空,要元素多一些。原来只有左侧一列文字,现在 ≥1100px 改成两栏:左侧文字下加三栏数据行(2 min / 2 paths / 0 figures),右侧是仿制产品界面——慢转的虚线星环 + 同心圆 + 四角星,上面叠三张玻璃卡:自由日期主卡(进度正常标签、SEP 2042、1.8s 画出的增长曲线到「目标 192 万美元」虚线、末端脉冲点、16% 进度条)、右上浮动的两条路线对比卡、左下浮动的提取率柱状卡。数字沿用页面里已有的虚构数据
- 新样式都写成 `.hv-*` 自定义 CSS(预览的 Tailwind 是预编译的,不用重编);手机端主卡下移、提取率卡挂到下方,不互相遮挡。preview.html、App.tsx、prompt.md(第 2 节 CSS + 首屏说明 + 完整标记)、README、design-map.json、meta.json 简介同步,封面重做
- 验证:`tsc --strict --noUnusedLocals` 通过;1440 / 1280 / 390 英文和 1440 中文下无横向溢出、无 JS 报错,标题和右侧视觉不重叠。还没上传(分支提交 `c39e337`)

## 2026-11-13 · 上传发布 Tondo(drasa.uk 整站)

- 换图后用户验收通过。上传前把 meta.json 的简介和标签改成实拍 / 双色调头像的说法(原来写的是几何图标、色块卡片)。同前两套的流程:Chrome 已登录后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `0f4e4e2dfbf8`;上传前按品牌名查重,没有重复
- 验证(不登录):中英详情页、封面、预览都是 200,预览和封面字节数与本地一致;线上共 89 个条目。分支上 meta / README / 台账已更新(提交 `d1879c6`)

## 2026-11-13 · Tondo 成员字母图标换成真人头像

- 用户要求成员区的素材也全换。15 个自绘几何字母图标换成 15 张 Unsplash 圆形头像(8 女 7 男,大致对应名字),默认黑白照正片叠底到成员色(双色调),悬停淡入彩色原图,卡片底色照旧换成成员色;没用到的 `memberIcon` / `svgUri` 一并删掉
- preview.html、App.tsx、prompt.md(成员表改成照片地址)、README(新增「成员头像」表)、design-map.json 同步。验证:`tsc --strict --noUnusedLocals` 通过;1440 / 390 下 15 张头像都加载、无横向溢出、无 JS 报错,悬停变彩色正常。封面只截首屏,不用重做。还没上传(分支提交 `f9dec3a`)

## 2026-11-13 · Tondo(drasa.uk 整站)换首屏和下方图片

- 用户要求换掉首屏素材和下面的图片。首屏字标下原来是空的品红区,现在加一张满宽圆角工作室实拍(`.hero-photo`,在标语后 0.24s 淡入上移);创始人人像从 Picsum 1027 换成明亮工作室人像;5 张作品图从几何色块 SVG 换成实拍(画廊、渡轮、电台话筒、书堆、美术课),悬停改为照片放大 1.04 + 卡片色正片叠底 55%。15 个成员字母图标不动
- 全部直接用 `images.unsplash.com` 地址(Unsplash License,作者和页面写在 README),没有再用 picsum.photos:当时 picsum.photos 和 fastly.picsum.photos 都打不开(522 / 503 / 超时),库里大多数模板都用它,线上模板的图可能也暂时显示不出来
- preview.html、App.tsx、prompt.md、README、design-map.json 同步更新,封面重新生成。验证:App.tsx `tsc --strict` 通过;1440 / 390 下 7 张图都加载成功、无横向溢出、无 JS 报错。还没上传(分支提交 `0d9e517`)

## 2026-11-13 · 上传发布 Halyard(cantor8.io 整站)

- 英文字体换成 Geist 后用户验收通过。同 Plumbline 的流程:Chrome 已登录后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `e99fb857f715`;上传前按品牌名查重,没有重复
- 验证(不登录):中英详情页、封面、预览都是 200,预览和封面字节数与本地一致,线上预览加载 Geist;线上共 88 个条目。分支上 meta / README / 台账已更新(提交 `82eee9e`)

## 2026-11-13 · Halyard(cantor8.io 整站)英文字体换成 Geist

- 用户觉得英文字体不够高级。原站是商业字体 PP Neue Montreal,之前用 Work Sans 代替;现在 preview.html、App.tsx、prompt.md 的无衬线字体全部改成 Geist 400 / 500(Google Fonts),等宽 Fragment Mono 是原站字体,不改;README、design-map.json 的替代说明同步更新,封面重新生成
- 验证:1440 / 390 下 Geist 已加载、无横向溢出、无 JS 报错。还没上传(分支提交 `491e76a`)

## 2026-11-13 · 删除 Cairnfield(angellist.com 整站)

- 用户看过预览后要求删除:分支 `claude/upbeat-rubin-95dh1x` 上移除 `template-inbox/angellist.com-20261107/`(从没上传过,线上没有这个条目);`_scout/ledger.json` 该条 status 改为「已删除」并记 `deleted`(提交 `97af484`)

## 2026-11-13 · 上传发布 Plumbline(greenlock.io 整站)

- 分支 `claude/upbeat-rubin-95dh1x` 有 64 个未上传模板(21 整站 + 43 功能区,其中 5 个未达标)。先在本地浏览器打开 10 个整站预览给用户验收,用户只批准了 Plumbline · Lilac Fan Serif Wealth Oversight Site / Plumbline · 淡紫扇叶衬线风财富监督官网(金融科技)
- 走 Chrome 里已登录的线上后台:页面加临时文件框塞入 preview.html / cover.webp / prompt.md / App.tsx / meta.json,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `b828d4b69de8`;提示词和源码 CRLF→LF 并去首尾空白。上传前按品牌名查重,没有重复
- 验证(不登录):中英详情页、封面、预览都是 200,预览和封面字节数与本地一致;线上共 87 个条目
- 分支上的 meta.json 改为 published、README 加上传记录、`_scout/ledger.json` 该条改为「已上传」并记 id(提交 `90e7fd5`,还没合并进 main)
## 2026-11-13 · 加 Docker 支持(分支 `docker`)

- 新增 `Dockerfile`(三段构建,Next.js standalone 输出,`node:24-alpine`,以 `node` 用户运行)、`.dockerignore`、`compose.yaml`(读 `.env.local`,端口只绑 `127.0.0.1:3000`,带健康检查)和 `docs/deploy-docker.md`
- `next.config.ts`:`NEXT_OUTPUT=standalone` 时才输出 standalone,只有 Dockerfile 设这个变量;Vercel 和本地开发不变
- 在 AWS 巴黎服务器(2 vCPU / 4 GB,`dev` 用户的免 root Docker)上验证:构建 88 秒,镜像 343 MB;不带数据库配置启动,`/`、`/login`、`/robots.txt`、`/og.png`、CSS 都是 200,`/admin` 是 404,容器内是 `node` 用户,运行内存约 76 MB。放好 `.env.local`(Neon `dev` 分支 + 开发桶)后用 `docker compose up -d --build` 启动,容器 healthy;`/explore`、`/sections`、`/sites`、`/privacy`、`/terms`、`/sitemap.xml`(24 个地址)、`/llms.txt`、`/api/search?q=hero`、一个模板详情页和一张从 R2 取的封面图都是 200,日志里没有报错。站长登录和上传没有测
- 没有改动正式站点,没有推送

## 2026-11-06 · 上传发布 2 个黑白像素鲨鱼模板

- 用户要求直接发布。走 Chrome 里已登录的线上后台:页面加临时文件框塞入 preview.html / cover.webp / prompt.md / App.tsx / meta.json,逐个 `POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知);提示词和源码 CRLF→LF 并去首尾空白。上传前按品牌名查重,没有重复
- Hero 首屏:Undertow · 黑白像素鲨鱼首屏 `2e37f662155e`、Shoal · 黑白像素鲨鱼背景 `3b902b9125cb`
- 验证(不登录):两个详情页、封面、预览文件都是 200,线上预览文件和本地字节数一致;`GET /api/items` 里 status=published、中文标题和标签都在,线上共 86 个条目。新增 R2 占用约 140 KB
- 两个模板 README 末尾加了「上传记录」;MIT 署名目前只在源码、提示词和简介里,详情页没有单独提示(待用户决定要不要做)

## 2026-11-06 · Stillshore(f7a8db211316)换 Hero 模特

- 用户不喜欢原来的 Hero 人物,从 16 张 Unsplash 候选里选了 1 号:Hannah Popowski 的金发女子回头照(`photo-1695830042175-af833fd6d982`,Unsplash License)。本地模板在 `front_end/template-inbox/clearpath-template.framer.website-20261030/`,preview.html、App.tsx、prompt.md、design-map.json、README 同步改了地址、中英 alt 和署名
- 新照片人物偏右,手机竖屏加了 `img.stage-photo { object-position: 60% 30% }`(1024px 以下),桌面不变;截图核对 1440、390、2560;封面按首屏整屏重新生成,用户确认后替换
- 线上:Chrome 已登录后台,`/api/uploads` → PUT R2 → `PUT /api/items/f7a8db211316/files` 换预览和封面(旧文件已删),`PATCH` 更新提示词和源码;不登录验证详情页、封面、预览都是 200。没有重跑 compare.js

## 2026-11-06 · 两个鲨鱼海洋模板改成白底、无字符、黑白灰版本

- 用户看过黑底版后要求:白底、鲨鱼浅色、画面上不要字符,后来又要求去掉所有彩色点和小点
- 引擎模拟部分(math / species / world / engine)不动,只改 renderer:白底 + 极淡格子;鲨鱼只画中性浅灰方块、眼睛 #4a4a4a,不画字符,去掉彩色点缀和各品种色调;鱼群画成灰色短横;去掉尾迹小点和吃鱼闪点。MIT 注释里注明 renderer 已修改
- UI 改成白底深色字:黑色主按钮、浅灰描边次按钮和切换器;标题改为 Undertow · 黑白像素鲨鱼首屏 / Shoal · 黑白像素鲨鱼背景,标签换成 Pixel mosaic / Monochrome;prompt.md 第 3 节逐条写明 renderer 改动
- 验收:tsc 严格模式通过;i18n-check 全部通过;1440/1920/2560/390 中英 16 张截图彩色像素 0、无溢出、无 JS 报错;8 种鲨鱼各 4 帧彩色像素 0。封面已重做。仍未上传
- 中途用户看到的「彩色点」实测是纯灰尾迹点(截图里彩色像素为 0),按用户意思一并删除

## 2026-11-06 · 新增 2 个 ASCII 鲨鱼海洋模板(基于 MIT 开源 ascii-sharks)

- 用户要求把 GitHub 项目 stackedlol/ascii-sharks(MIT,Copyright (c) 2026 drewdi,1.4k 星)做成模板,并确认可以直接用它的代码;选「两个都做、保持原版配色」
- `template-inbox/ascii-sharks-hero-20261106/`:Undertow · ASCII 鲨鱼海洋首屏(左下角大标题 + 两颗按钮 + 压暗渐变)
- `template-inbox/ascii-sharks-background-20261106/`:Shoal · ASCII 鲨鱼海洋背景(底部胶囊切换 8 种鲨鱼,换种类时重建引擎)
- 两个都放「Hero 首屏」分类(分类表里没有「背景」)。引擎五个文件原样合并进 App.tsx,MIT 全文保留在源码和预览里;不是视觉重建,所以没跑 compare.js,验收为 tsc 严格模式、i18n-check、1440/1920/2560/390 中英截图。尚未上传
- 待定:站点通用许可写的是「模板为原创重建、不得再分发」,这两个模板的引擎部分是 MIT 第三方代码;`licenseExceptions` 只适合有限制的情况,要不要给 MIT 署名单独做一种提示,等用户决定

## 2026-11-06 · 后台上传发布 13 个功能区模板

- 用户看过预览后要求「除了删掉的,其他全都上传发布」。走 Chrome 里已登录的线上后台:页面加临时文件框塞入各模板的 meta.json / preview.html / cover.webp / prompt.md / App.tsx,逐个 `POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知);提示词和源码 CRLF→LF 并去首尾空白。上传前按品牌名查重,没有重复
- 页脚:Weekfold 截断字标页脚 `6914f3a6032d`、Sunmere 巨型衬线字标页脚 `dd1485032756`、Mondo 涂鸦字标页脚 `a6ed183fa554`、Jigwell 扇贝边订阅页脚 `c277145539ea`、Panetto's 立体电话页脚 `4f82323b17ee`
- 用户评价:Sunmere 错落气泡用户评价 `1ecdea439bea`、Crewbase 像素抖动边用户评价轮播 `f2b585e41cdf`、Rookery 倾斜引文卡片带 `ec65dcb34448`
- 表单/登录:Mapleyard 巨型字订阅表单 `30e6bccf120a`、Hemline Hall 红白斜纹订阅条 `c46f9b01c1e8`;数据展示:Corvane 衬线巨型数字成果 `22b3085f10e4`;Hero 首屏:Nico Forsby 像素字标滚动首屏 `1dc09e47da82`;价格表:Quietmark Studio 账本式分档价目表 `b28f35f46c05`
- 例外:Quietmark(严格分 95)和 Crewbase(严格分 96)低于 98 门槛,用户同意例外发布,README 和台账已注明
- 验证(不登录):13 个详情页、封面、预览都是 200,`GET /api/items` 里 status=published,线上共 84 个条目。新增 R2 占用约 1 MB
- 13 个模板的 meta.json status 改为 published,README 末尾加了「上传记录」;`_scout/ledger.json` 13 条 status 改为「已上传」并加 id

## 2026-11-06 · 删除 Kitewell 实时办公室时钟(buck.co 数据展示)和 Kestrel 侧栏导航(acca.melbourne 导航栏)

- 用户看过预览后要求删除:移除 `template-inbox/buck.co-stats-20261106/`、`template-inbox/acca.melbourne-nav-20261106/`(都是草稿,未上传过);`_scout/ledger.json` 两条 status 改为「已删除」并记 `deleted`

## 2026-11-06 · 删除 Tumblewick 大写引文海报(vemvem.com 用户评价)

- 用户看过预览后要求删除:移除 `template-inbox/vemvem.com-testimonials-20261106/`(未上传过,线上无此条目);`_scout/ledger.json` 该条 status 改为「已删除」并记 `deleted`

## 2026-11-06 · 合并 claude/upbeat-rubin-95dh1x:16 个功能区模板草稿进 main

- 分支新增 28 个提交:`template-inbox/` 下 16 个功能区模板(都是 draft,未上传),site-scout skill 文档小改,`extract.js` 页脚判定改为「最后一块且链接多」只在页面 ≥ 3 块时成立
- 达标(100 分)13 个:Weekfold 截断字标页脚(kal-store.com)、Sunmere 巨型衬线字标页脚 + 错落气泡用户评价(daylight-health.com)、Mondo 涂鸦字标页脚(giganticcandy.com)、Mapleyard 巨型字订阅表单(thevillageschool.co.uk)、Kestrel 侧栏导航(acca.melbourne)、Jigwell 扇贝边订阅页脚(lepuzz.com)、Panetto’s 立体电话页脚(lamannabakery.com)、Corvane 衬线巨型数字成果(how.studio)、Tumblewick 大写引文海报(vemvem.com)、Nico Forsby 像素字标滚动首屏(lorenzodaldosso.it)、Hemline Hall 红白斜纹订阅条(momu.be)、Rookery 倾斜引文卡片带(griflan.com)
- 未达标 3 个(台账标「未达标」,待用户定):Kitewell 实时办公室时钟(buck.co,95)、Quietmark Studio 账本式分档价目表(of.domains,95)、Crewbase 像素抖动边用户评价轮播(ruxsoftware.com,96)
- 冲突只在 `_scout/ledger.json`、`_scout/queue.json`(两边都往数组追加):按条目三方合并(ledger 按 `dir`,queue 按 `url + source`),两边新增和修改都保留,没有真冲突;合并后 ledger 45 条、queue 1197 条
- 本地未提交的第 9 批进度(CLAUDE.md「进行中的工作」、queue 里 sketch.com / glyphsapp.com 两条选块)合并前先 stash,合并后放回,仍保持未提交

## 2026-11-05 · 后台上传发布 3 个 Tumbolo 功能区模板(chaosmos.studio:Hero 首屏、产品/作品网格、页脚)

- 用户要求走 Chrome 上传:在已登录的线上后台页面加临时文件框,file_upload 塞入 preview.html / cover.webp / prompt.md / App.tsx / meta.json,页面里依次 `POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知)。上传前查重无 Tumbolo / chaosmos 条目
- Tumbolo · Dot Wordmark Hero(功能区 · Hero 首屏):`9d09570c5ac0`,https://design-vault-chi.vercel.app/t/9d09570c5ac0
- Tumbolo · Dot-Title Game Showcase(功能区 · 产品/作品网格):`521bf62be59c`,https://design-vault-chi.vercel.app/t/521bf62be59c
- Tumbolo · Marble Toybox Footer(功能区 · 页脚):`e43156cf05a2`,https://design-vault-chi.vercel.app/t/e43156cf05a2
- 验证:3 个都不登录访问详情页、封面、预览返回 200,`GET /api/items` 里 status=published(线上共 71 个条目)
- 3 个模板的 meta.json status 改为 published,README 末尾加了「上传记录」;`_scout/ledger.json` 这 3 条 status 改为「已上传」并加 id

## 2026-11-05 · 直接写库发布 3 个 Ohmfield 功能区模板(tactileui.dev:价格表、页脚、CTA 横幅)

- Chrome 扩展未连接,用户同意沿用当天的「直接写库」:scratchpad 脚本用 `.env.production.local` 把 preview.html、cover.webp 写进 R2 `items/<id>/`(写后核对大小),再往 Neon items 表插入 meta / prompt / source(tsx),最后更新 bytes。meta 字段和 `POST /api/items` 生成的一致(kind html、entry=file、cover、coverType image、scope section、status published、featured false),prompt 和源码 CRLF→LF 并去首尾空白。写入前按标题和 tactileui / Ohmfield 查重(含草稿),都没有重复
- Ohmfield · Rate Dial Pricing(功能区 · 价格表):`37ae08bfd811`,https://design-vault-chi.vercel.app/t/37ae08bfd811
- Ohmfield · Hardware Deck Footer(功能区 · 页脚):`00f6606fc359`,https://design-vault-chi.vercel.app/t/00f6606fc359
- Ohmfield · Split Finish CTA(功能区 · CTA 横幅):`7d0020a9821e`,https://design-vault-chi.vercel.app/t/7d0020a9821e
- 验证:3 个都不登录访问详情页、封面、预览返回 200,`GET /api/items` 能查到标题且 status=published。没有发 Discord 通知。新增 R2 占用约 0.19 MB,总量约 22.0 MB(68 个条目),约为 10 GB 免费额度的 0.2%
- 3 个模板的 meta.json status 改为 published,README 末尾加了「上传记录」;`_scout/ledger.json` 这 3 条 status 改为「已上传」并加 id

## 2026-11-05 · 上传并发布 Popkern 像素方块钉屏设计工作室官网(huehaus.design)

- 用户要求「到网站上帮我上传」:在用户 Chrome 里走后台 /admin/upload(站长已登录),HTML 文件 preview.html、封面 cover.webp、类型行业整站、分类作品集,中英文标题 / 标签 / 简介按 meta.json 填,提示词和源码从 prompt.md / App.tsx 读入,直接 Publish(会发 Discord 通知)
- 线上 id `c66a5b62ceba`,https://design-vault-chi.vercel.app/t/c66a5b62ceba
- 上传前:重新采集原站和预览打分,compare.js --pinned 100 / 100(量化达标,没用 --map;原站钉屏探针第一次没等完整加载,漏了 8476px 那一幕只得 83,改前版本同样 83,等完整加载后两版都是 100);i18n-check 全部通过;自定义光标按用户要求保留
- meta.json 简介里「往下滚会切换成…」改成「…依次从下方滑上来盖住它」(中英两版),status 改 published;README 加了上传记录
- 验证(不登录):详情页、封面、预览都是 200,线上预览已包含上滑和动画修复的代码,`GET /api/items` 查到 status=published

## 2026-11-05 · 上传并发布 Hotta Lotta 徽章格子辣酱品牌单页(peppasauce.love)

- 线上条目 id `b10d09e5ad02`,状态已发布,分类餐饮;https://design-vault-chi.vercel.app/t/b10d09e5ad02
- Chrome 扩展连不上,用户选「直接写库」:脚本用 `node --env-file=.env.production.local` 加载变量(没有读文件内容),把 index.html、assets/bottle.webp(`site-<时间>/`)、source zip、封面写进 R2,再往 Neon items 插一行(kind site、entry、file、cover、coverType image、status published、featured false),最后更新 bytes。字段和 `POST /api/items` 的 zip 上传一致;没有发 Discord 通知
- 核对:不登录访问详情页(英 / 中)、预览、瓶子图、封面都是 200;`GET /api/items` 里标题中英、6 + 6 个标签齐全。新增 R2 占用 0.36 MB,总量约 21.7 MB,远低于免费额度。meta.json status 改为 published,README 加了上传记录

## 2026-11-05 · Popkern(huehaus.design)开场三屏改成跟随滚轮上滑

- 用户觉得第一屏 → 第二屏、第二屏 → 第三屏的下滑效果和后面不一样:原来钉屏里三个画面在比例 0.555 / 0.848 处用 `visibility` 瞬间切换,页面不动、画面突然换;后面的区块是内容跟着滚轮连续移动
- 改成连续上滑:第二屏在钉屏比例 0.35–0.6 之间从底部滑上来盖住第一屏,第三屏在 0.68–0.93 之间盖住第二屏,位移和滚轮一一对应(Lenis 缓动照旧);钉屏结束后三屏一起正常滚走。黄色框缩放入场、KERN 滑入仍在画面滑到六成时触发。轨道高度不变。App.tsx 直接写 DOM 位移,只在跨阶段时更新 state,避免每帧重渲染
- prompt.md(stage CSS + 第 6 节动画说明)、README、design-map.json 同步改
- 验证:桌面 1440×900 和手机 390×844 逐点滚动,第二、三屏的 top 从 900 / 844 连续变到 0,钉屏结束后一起上移;过渡中截图正常;无脚本错误;App.tsx 类型检查只有临时目录缺依赖的 3 条(改前同样有)。严格分是按旧的瞬间切换测的,上传前需要重跑 compare.js --pinned。还没上传

## 2026-11-05 · 直接写库发布 3 个模板(Bloomtack、Veilcast、Quillstack 导航)

- Chrome 扩展未连接,用户同意沿用当天的「直接写库」:scratchpad 脚本用 `.env.production.local` 把 preview.html、cover.webp 写进 R2 `items/<id>/`,再往 Neon items 表插入 meta / prompt / source(tsx),最后更新 bytes。meta 字段和 `POST /api/items` 生成的一致(kind html、entry=file、cover、coverType image、status published、featured false)。写入前按标题和品牌名查重(含草稿),都没有重复
- Bloomtack(waxyweb.agency,作品集):`25b9b7f9a6a3`,https://design-vault-chi.vercel.app/t/25b9b7f9a6a3
- Veilcast(pryzm.design,SaaS):`bed1b7974302`,https://design-vault-chi.vercel.app/t/bed1b7974302
- Quillstack · Ticker Nav(contentarchitecture.dev,功能区 · 导航栏):`28de3ccf4cef`,https://design-vault-chi.vercel.app/t/28de3ccf4cef
- 验证:3 个都不登录访问详情页、封面、预览返回 200,`GET /api/items` 能查到标题且 status=published。没有发 Discord 通知。新增 R2 占用约 0.4 MB,总量约 20.3 MB(152 个对象),约为 10 GB 免费额度的 0.2%
- 3 个模板的 meta.json status 改为 published,README 末尾加了「上传记录」

## 2026-11-05 · 上传并发布 Vistareel 钉屏叙事式影视制作公司官网(monument.tv)

- 线上条目 id `3fc01148d465`,状态已发布,分类作品集;公开详情页 https://design-vault-chi.vercel.app/t/3fc01148d465 中英文版、封面、预览不登录都返回 200,`GET /api/items` 里 status=published
- 上传前补做第 7 节人工检查,发现并修复两处问题(preview.html、App.tsx、prompt.md 同步):① 宽屏 1920 / 2560 下左侧竖栏只有 870px 高、整页不随屏幕放大。现在宽于 1440 时整页 `zoom = max(1, min(宽/1440, 高/900))`,scene 和竖栏高度用 `100vh / --z` 抵消缩放,滚动进度改用 `getBoundingClientRect`;② 中文首屏黑色箭头压在标题「目」字上,中文下箭头下移到 470px
- 复核:原站当天在自动化浏览器里打不开,没能重跑 compare.js;改前改后的 preview 在 1440 / 390 英文版下逐像素一致(各 21 个滚动位置),严格分 99 仍然有效。i18n-check 四种组合全部通过,2560 菜单浮层盖满整屏
- Chrome 扩展未连上,沿用当天用户同意的直接写库方式(R2 + Neon),没有发 Discord 通知。新增 R2 占用约 0.1 MB。meta.json 的 status 改为 published

## 2026-11-05 · Popkern(huehaus.design)修复下滑卡顿

- 用户反馈预览下滑不流畅。用 Chrome 动画追踪查到两个原因:① 首屏 6 个彩色胶囊同时挂 pill-drop 和 pill-bob,两者都改 `translate`,浏览器判定冲突(compositeFailed=64),12 个动画都在主线程每帧重算;② 52 个闪烁像素的 twinkle 关键帧用 `calc(var(--o) …)`,每次样式重算更贵。页面滚动走 Lenis(也在主线程),两边抢时间就掉帧
- 修改(preview.html、App.tsx、prompt.md 同步):pill-bob 改用 `transform: translateY`;twinkle 关键帧改成固定的 1 → .35,各像素的基础透明度改写进背景色 alpha(黄 `rgba(251,184,51,o)`、马赛克蓝 `rgba(4,67,181,o)`),去掉 `--o`
- 验证:追踪里 compositeFailed=64 全部消失;4 倍 CPU 降速滚动测试中卡顿帧大多明显减少(本机同时有别的任务在跑,数据有波动);冻结动画逐屏对比截图,除胶囊浮动方向 1–2px 的差别和照片视差的亚像素差外完全一致。合并滚动事件到 rAF、pill-drop 改 backwards 两个方案测不出效果,没采用。还没上传

## 2026-11-05 · Hotta Lotta(peppasauce.love)加平滑滚轮

- 用户觉得「滑动鼠标下滑的时候太快了」:原来是原生滚动,一格跳约 100px,瓶子和大字跟着跳。preview.html 和 App.tsx(`useSmoothWheel`)加了滚轮缓动:每格距离 ×0.55,lerp 0.09 缓到位;键盘、滚动条、触屏不变,减少动态效果时不启用。prompt.md 第 15 节、design-map、README 同步写了参数,preview.zip 重新打包
- 实测:5 格滚轮从原生 500px 变成 275px、约 1 秒缓停;PageDown 仍原生;页底不越界;无脚本错误。还没上传

## 2026-11-05 · Hotta Lotta(peppasauce.love)酱瓶换成写实 3D 渲染图

- 用户觉得平面 SVG 酱瓶「不够立体，看不出感觉」:用 three.js 按原瓶型自建模型(透明玻璃、深红酱汁、瓶颈空气段、柔光箱长条高光、螺纹瓶盖、绕瓶身纸标签)渲染成透明背景的 `assets/bottle.webp`(640×2400,43 KB),替换 App.tsx 和 preview.html 里的三处瓶子(钉住跟随的一只 + 手机端两只),加 CSS 投影;位置、尺寸、摆动路径不变
- 删掉只给旧瓶子用的两条字典(`PEPPER SAUCE`、`5 FL OZ`);prompt.md、meta.json(标签和简介改成 3D 渲染酱瓶)、design-map.json、README 同步改;预览改为打包 `preview.zip`(index.html + assets/),上传时选它;封面重截
- 检查:新版对旧版 compare.js 100 / 100(换图没改变测量值;原站当天重采集页面已变,新旧两版对它同为 73,沿用原严格分 100);i18n-check 四种组合全部通过;桌面首屏、中段、末尾落位和手机首屏截图看过。还没上传

## 2026-11-05 · 直接写库批量发布 6 个模板

- 用户同意改用「直接写库」(Chrome 扩展连不上,本地 .env 的 ADMIN_PASSWORD 和线上不一致,没再试 /api/auth/login):scratchpad 脚本用 `.env.production.local` 把 preview.html、cover.webp 写进 R2 `items/<id>/`,再往 Neon items 表插入 meta / prompt / source(tsx),最后更新 bytes。meta 字段和 `POST /api/items` 生成的一致(kind html、entry=file、cover、coverType image、status published、featured false)
- Grillfolk(philsfinest.com,餐饮):`f6936d9e4ab2`,https://design-vault-chi.vercel.app/t/f6936d9e4ab2;英文标签 "Sky blue, peach & lime blocks" 作为一个完整标签保存
- Orsa(racastudio.pl,房地产):`065aa4c5e759`,https://design-vault-chi.vercel.app/t/065aa4c5e759;严格分 97,用户同意例外
- Galeward(rains.com,电商):`3868a75e3360`,https://design-vault-chi.vercel.app/t/3868a75e3360;雨窗视频仍是 Mixkit 外链,没有上传视频
- Lanternloop(rig.ai,AI):`1f75aac4648f`,https://design-vault-chi.vercel.app/t/1f75aac4648f
- Helm North(wam.studio,房地产):`3df60c2a3367`,https://design-vault-chi.vercel.app/t/3df60c2a3367
- Ember Reach(westcoasttas.com.au,旅行):`6606ff58e948`,https://design-vault-chi.vercel.app/t/6606ff58e948
- 验证:6 个都不登录访问详情页、封面、预览返回 200,`GET /api/items` 能查到标题且 status=published。没有发 Discord 通知。新增 R2 占用约 0.7 MB,总量约 20.8 MB,远低于免费额度
- 6 个模板的 meta.json status 改为 published,README 末尾加了「上传记录」

## 2026-11-04 · 上传并发布 Rooms of Rouge 粉与酒红室内设计工作室官网(houseofhoney.com)

- 线上条目 id `3928a87d0697`,状态已发布,分类房地产;公开详情页 https://design-vault-chi.vercel.app/t/3928a87d0697 不登录返回 200;中英文标题、简介、标签(各 6 个)和封面都已核对
- 严格分 100,量化达标;README 里记了第 7 节人工检查、i18n-check 和 1920 / 2560 宽屏对照。meta.json 的 status 改为 published

## 2026-11-04 · 删除模板 Sotto Records(gass.zone)

- 用户看过后要求删除 `template-inbox/gass.zone-20261103/`;它还是草稿,线上没有发布过
- `template-inbox/_scout/ledger.json` 里这条保留,状态改成「已删除」,以后找站不再复刻它

## 2026-11-04 · 上传并发布 Afternow 深紫底点云字标节展站(futures.paris)

- 线上条目 id `73ac1e1ebc5c`,状态已发布,分类其他;公开详情页 https://design-vault-chi.vercel.app/t/73ac1e1ebc5c 不登录返回 200;中英文标题、简介、标签(各 7 个)和封面都已核对
- 严格分 100,量化达标;README 里记了 i18n-check 和 1920 / 2560 宽屏对照。meta.json 的 status 改为 published

## 2026-11-04 · Halbfett 发布到线上

- 已发布:https://design-vault-chi.vercel.app/t/e5aad6b164a2(其他分类,字体厂牌不在行业表里;标题、简介、标签中英两版齐全,提示词和源码已存)
- 严格分 100 / 100(按序号,没用 --map),最终打分后模板文件没改过;README 原来缺宽屏对照,发布前补测 1920 / 2560(页高、首张字样卡、头部都和原站基本一致,截图并排看过);页面全是字体,没有照片和视频;没有自定义光标
- meta.json 的 status 改为 published;不登录访问详情页、封面、线上预览都是 200

## 2026-11-04 · 上传并发布 Fernglass 米白深绿自然酒俱乐部官网(dirtyvine.com)

- 线上条目 id `de11e9846322`，状态已发布，分类餐饮；公开详情页 https://design-vault-chi.vercel.app/t/de11e9846322 不登录返回 200；中英文标题、简介、标签（各 8 个）和封面都已核对
- 严格分 85，低于 98 门槛，用户同意例外（看过换成真实酒瓶照片后的预览说「可以上传了」）
- 上传前把 meta.json 简介里过时的「blob illustrations / 有机色块插画」改成「bottle photos / 真实酒瓶照片」，status 改为 published

## 2026-11-04 · Perigee 发布到线上

- 已发布:https://design-vault-chi.vercel.app/t/d4bf47453bc2(Web3 分类,标题、简介、标签中英两版齐全,提示词和源码已存)
- 严格分 100 / 100(按序号,没用 --map),最终打分后没改过文件;发布前补看了 Mixkit 视频开头 / 中间 / 结尾三帧,无品牌和可读文字
- meta.json 的 status 改为 published;不登录访问详情页、封面、线上预览都是 200

## 2026-11-04 · Fernglass(dirtyvine.com)产品卡换成真实酒瓶照片

- 用户指出「What we are pouring」产品卡 2–8 没有图片（原来是 SVG 色块 + 酒瓶剪影），换成 7 张 Unsplash 酒瓶照片（Unsplash License），逐张在 540px 宽下看过，没有可读品牌名
- 同步改了 App.tsx（删掉 BottleArt 组件）、preview.html、prompt.md（图片地址、alt、中文字典，颜色说明里去掉 blob）和 README（替代说明、素材来源、验收记录）
- 检查：1440 / 390 / 1920 中文下 8 张图全部加载、滑动后淡入，无控制台错误；没有重新跑 compare.js，严格分仍是 85，未达标，没上传

## 2026-11-04 · Office of Fine Signals 发布到线上

- 已发布:https://design-vault-chi.vercel.app/t/cbd2f0089c35(作品集分类,标题、简介、标签中英两版齐全,提示词和源码已存)
- 换图后按规则重新打分:compare.js 按序号 100 / 100,量化达标;i18n-check 只剩客户名,和上次放行的一样
- meta.json 简介去掉「上釉雕塑 / glazed sculpture」(格 3 已换成卵石照片),status 改为 published
- 上传方式:Chrome 已登录的线上后台,`/api/uploads` → 直传 R2 → `/api/items`;不登录访问详情页、封面都是 200,线上预览里是新图(796、182),没有旧图 191

## 2026-11-04 · 上传并发布 Noon Ritual 红米白香氛蜡烛商店(deonlibra.com)

- 线上条目 id `40ed7dfbd462`,状态已发布,分类电商;公开详情页 https://design-vault-chi.vercel.app/t/40ed7dfbd462 不登录返回 200;中英文标题、简介、标签和封面都已核对
- 严格分 100,量化达标;README 里记了 i18n-check、人工对照(含 1920 / 2560)和图片检查
- 英文标签 `Red, black & cream` 里有逗号,被接口拆成两个标签;上传后用 PATCH 改成 `Red / black / cream`,meta.json 和 README 同步改了,meta.json 的 status 改为 published

## 2026-11-04 · 上传并发布 Keel 暗色企业银行落地页(capital.xyz)

- 线上条目 id `9dbd850dfafe`,状态已发布,分类金融科技;公开详情页 https://design-vault-chi.vercel.app/t/9dbd850dfafe 不登录返回 200;中英文标题和标签、封面都已核对
- 严格分 94,低于 98 门槛,用户同意例外:剩下的 WARN 是评分脚本误判(CSS 仿制界面被算成卡片,原站汉堡菜单是 div)。README 和 meta.json(status 改为 published)已同步
- 做法:用 Chrome 里已登录的后台,/api/uploads → PUT R2 → POST /api/items

## 2026-11-04 · Office of Fine Signals(bureau-va.com)换掉两张难看的图

- 格 3(Harbour Museum of Making):CSS/SVG 画的上釉叠石换成真实照片 Picsum 796(沙滩上的深色卵石,Colton Brown / Unsplash)
- 格 9(Okto Cycling Club):原来同一张山路照片横向平铺三次,换成单张铺满的 Picsum 182(风车旁带红色自行车道的弯路,Andrea Boldizsar / Unsplash)。备选的 839(女孩骑车)车架上有可读品牌名 PEDEGO,没用
- 同步改了 preview.html、App.tsx、prompt.md(地址、alt、中文字典)和 README(替代说明、素材来源);preview.html 的预编译 CSS 没有 `bg-cover`,背景铺满写成行内样式
- 检查:1920 截图两格显示正常;i18n-check 结果和改之前完全一样(原本就有的品牌名等 30 处未翻译提示);封面只截首屏,不含这两格,不用重做;版面结构没变

## 2026-11-04 · 删除模板 Saga Ivenholm(angelamilosevic.com)

- 用户看过觉得不好看,删除 `template-inbox/angelamilosevic.com-20261104/`;仓库里没有其他地方引用它

## 2026-11-04 · 把 GitHub 上的 `claude/upbeat-rubin-95dh1x` 合进 main

- 远程其余分支(serene-rubin-yanlai、cursor/prelaunch…、fix/preview-zoom、geo-optimization、invite-unlock、preview-webkit-scale)都已在 main 里,没有新提交
- `claude/upbeat-rubin-95dh1x` 新增 22 个提交,没有冲突:`template-inbox/` 里 12 个新模板:Popkern(100,pinned)、Rooms of Rouge(100)、Afternow(100)、Saga Ivenholm(98)、Halbfett(100)、Hotta Lotta(98)、Ember Reach(100)、Office of Fine Signals(100)、Orsa(97)、Helm North(100)、Perigee(100)、Grillfolk(100)。Orsa 低于 98 分上传门槛,上传前要先补
- 另外 site-scout skill 增加 minimal.gallery 来源和各来源命中率(`sources.md`、`scout.mjs`),site-to-template 的 `extract.js` 小改
- `src/` 没有改动

## 2026-11-03 · 把 GitHub 上还没合并的 4 个分支全部合进 main

- `preview-webkit-scale`:只有 changelog 更新
- `claude/serene-rubin-yanlai`:site-to-template skill 同步 pinned-scene 对比模式(新增 `references/pinned-probe.js`,compare.js / verify.md / capture.md 跟着改)
- `claude/upbeat-rubin-95dh1x`:新增 site-scout skill,以及 `template-inbox/` 里 6 个新模板:Cook Forward(100)、Lanternloop(100)、Sotto Records(100)、Noon Ritual(100)、Keel(94,用了 --map)、Fernglass(85),以及合并过程中新推上来的 Galeward(rains.com,100,pinned)。Keel 和 Fernglass 低于 98 分上传门槛,上传前要先补
- `cursor/prelaunch-free-terms-analytics-bf28`:开放一个免费样例、加使用条款(生效日期和联系邮箱)、3D Character Résumé 标为仅限个人使用并注明作者 Sen Zheng、接入 Vercel Analytics(`@vercel/analytics`,Hobby 免费额度内)
- 4 个分支都没有冲突;合并后 `tsc --noEmit` 中 `src/` 无错误(只有 template-inbox 里两个旧模板缺 matter-js / lenis 类型,与本次无关);pnpm-lock.yaml 已包含新依赖

## 2026-10-31 · 新模板:Nordic Atelier 森林绿全屋定制网站(已发布)

- 已发布到线上 https://design-vault-chi.vercel.app/t/600c3222f269,分类:房地产(网站没有「家居」分类,用户选的)
- 来源是用户自己的项目 `桌面\家居定制\cabinet-site` 的首页,用户确认可以公开,所以沿用原有设计和英文文案;全栈项目带不过来,只做成单页模板,后台、表单提交和详情页都不包含
- 新增中文版和 EN / 中文 切换;表单改成前端确认文字;Cookie 弹窗移除
- 换了 2 张图:一张书脊有 CLOTHING,一张烤箱有品牌铭牌;新图冰箱上的 Whirlpool 用地址里的焦点裁切去掉
- 修了原站两个问题:表单选项白字配浅底看不见,手机上提交按钮文字折行。这两处只改在模板里,`cabinet-site` 本身没改
- 严格分 99 / 100(编译后的 preview.html,按序号,没用 --map);唯一 WARN 是手机导航多了语言切换。Tailwind v4 实际编译 App.tsx 同样 99;逐元素样式比对 273 个元素;1920 / 2560 与原站数值相同;i18n-check 全部通过;图片、中文、手机、交互都人工检查过
- 产物在 `template-inbox/nordic-atelier-20261031/`

## 2026-10-27 · Halvard Studio 首页和联系页合并成一个两页模板

- 已上传并发布到线上 https://design-vault-chi.vercel.app,条目 7e15941ada73(kind: site,入口 site-…/index.html,含 contact.html);上传 preview.zip + 解压后的两个页面 + 封面,标题、简介、标签中英两版齐全,提示词和源码(tsx)已存;方式同前:Chrome 里已登录的站长会话直传 R2 + JSON 建条目。核对:不登录访问 /t/7e15941ada73 返回 200,两个页面和封面 200,首页 → 联系页、联系页 → 首页的链接都在

- 用户要求把首页模板和联系页模板合并,跳转参考原站:左上角字标回首页,右上角档期按钮和首页底部大胶囊进入联系页
- 合并到 `template-inbox/primary.studio-20261027/`:`preview.zip`(index.html 首页 + contact.html 联系页,上传用这个)、两页预览源文件、一个 `App.tsx`(两页共用导航和中英切换,用 `#contact` 切换页面)、合并后的 `prompt.md`(18 段,共用样式 / 导航 / 57 条中文字典只写一次)、合并后的 design-map、meta、README;封面用首页首屏
- 验证:合并后 App.tsx 严格模式类型检查通过;zip 解压后本地点击三处跳转都正确,联系页预算「否」提示正常,两页 i18n-check 都全部通过;只改了链接,两页仍是 100 / 100
- 删除了已合并的 `template-inbox/primary.studio-home-20261027/`(下面两条记录里提到的那个文件夹)
- 修复:用户反馈在联系页点左上角字标回不到首页。原因是文件夹里首页叫 `preview.html`,而联系页链接写的是 `index.html`(只在 zip 里存在)。已把 `preview.html` 改名为 `index.html`;用浏览器直接打开本地文件测试,联系页 ↔ 首页来回跳转都正常

## 2026-10-27 · 新模板:Halvard Studio 品牌工作室首页(已合并进两页模板并发布)

- 用 site-to-template 按同一设计工作室首页的视觉语言重建,和上一条联系页模板是同一套风格:吸顶胶囊导航、110px 超大标题、整屏宽静物照片走马灯(叠错落小标签)、宣言 + 时间线、两列四张 CSS 绘制的虚构品牌作品卡、柠檬绿「别人 vs 你」对比条 + 好处列表、黑底整屏评价、客户字标走马灯、柠檬绿滚动条、黑底描边大胶囊 CTA。默认英文,可切换中文
- 品牌、文案、客户、评价全部原创;6 张 Unsplash 静物照;客户作品和 logo 墙用 CSS 绘制 / 虚构文字字标代替;三条走马灯和原站一样用 Web Animations API 驱动
- 对照得分 100 / 100(编译后的 preview.html,按角色对齐);1920 / 2560 宽下大标题位置与原站一致;`i18n-check` 全部通过;App.tsx 严格模式类型检查通过
- 产物在 `template-inbox/primary.studio-home-20261027/`,分类:作品集;meta.json 的 status 为 published
- 采集改用 Playwright MCP 搜 Unsplash(独立无头 Chrome 搜不到结果,不绕过其机器人检测)

## 2026-10-27 · 新模板:Halvard Studio 项目咨询页(已合并进两页模板并发布)

- 用 site-to-template 按一个设计工作室联系页的视觉语言重建:吸顶胶囊导航(居中两个描边胶囊链接 + 带图标圆和两行小字的档期按钮)、110px 超大标题、800px 宽的需求表单(下划线输入框、描边多行输入框、预算「是 / 否」选择、黑色胶囊提交按钮,选「否」时按钮上显示红色提示条),手机上提交按钮变方角。默认英文,可切换中文
- 品牌和文案全部原创(虚构 Halvard Studio,文字 logo);原站商业字体 Suisse Int'l 换成 Inter;页面没有图片
- 对照得分 100 / 100(编译后的 preview.html,按角色对齐);1440 / 1920 / 2560 / 390 四个宽度下表单位置与原站一致;`i18n-check` 全部通过;App.tsx 严格模式类型检查通过
- 产物在 `template-inbox/primary.studio-20261027/`,分类:作品集;meta.json 的 status 为 published(按用户定的「上传直接发布」)

## 2026-10-27 · 新模板:Tallgrass Produce 农产品供应商官网(已发布)

- 用 site-to-template 按一个农产品供应商网站的视觉语言重建:深林绿照片首屏 + 阳光黄衬线副标题、图文对半区块、吸顶的四步供应飞轮(滚动时嫩芽长大、步骤从左侧淡入)、带点阵地图的数据卡、吸顶冷链区(货车照片随滚动驶入)、八张散落的产品卡(随鼠标轻微漂移)、田野照片上的服务对象卡、木箱照片行动区。默认英文,可切换中文
- 品牌、logo、文案全部原创(虚构品牌 Tallgrass Produce,自绘嫩芽 SVG);原站页脚吉祥物和认证 logo 不复刻,换成圆形徽章和虚构文字标;图片用 19 张 Unsplash 免费照片
- 对照得分 99 / 100(编译后的 preview.html,按角色对齐);唯一 WARN 是页脚底栏被判为 2 列;`i18n-check` 全部通过;App.tsx 严格模式类型检查通过
- 产物在 `template-inbox/pleinproduce.com-20261027/`,分类:餐饮
- 已上传到线上 https://design-vault-chi.vercel.app,条目 2462cca2b823,先存草稿,用户确认后已发布(公开详情页 /t/2462cca2b823 不登录返回 200);用户定:以后上传直接发布;标题、简介、标签中英两版齐全,封面 cover.webp,提示词和源码(tsx)已存;上传方式同上一个模板:用 Chrome 里已登录的站长会话直传 R2 + JSON 建条目,没有输入后台密码。上传后核对了预览 HTML、封面、编辑页都返回 200
- 用户反馈「原站全屏,新网站只有一半」:第一版为了让 compare.js 的容器宽度对上,给每个区块加了 `max-w-[1440px]`,宽于 1440 的屏幕上页面缩在中间。改成和原站一致:区块全宽、内容区 `md:w-[75%] max-w-[1440px]`、首屏高 `max(750px,52vw)`、大标题 `clamp(80px,5.2vw,100px)`;1920 / 2560 宽实测与原站一致,重新打分仍 99 / 100。教训:为分数加的结构改动要在 1440 以外的宽度也截图检查
- 用户反馈飞轮里的小树苗「很假」:原来是几块纯色形状整体放大。重画为渐变茎 + 两片子叶 + 交错真叶(叶柄、叶脉、背光暗面)+ 模糊投影,生长改成分阶段:茎随滚动从土里画出(pathLength),叶子在茎长到对应位置时逐片展开,顶芽最后打开,整株轻微摇摆;三个文件同步,App.tsx 类型检查通过。仍是矢量插画,要更真实需换真实幼苗照片
- 过程中 Playwright MCP 的浏览器截图卡死,改用技能自带的 playwright-core 单独起 Chrome 采集;采集时要保留滚动条(`ignoreDefaultArgs: ["--hide-scrollbars"]`),否则容器宽度和原站量法不一致

## 2026-10-26 · 修复 iPhone 上模板预览比例不对

- 现象(用户 iPhone 截图):详情页预览选「大屏」时,模板只画在预览框左上角一小块,右边全是白的;中屏、小屏同样
- 根因:c758292 为修 Chrome 毛玻璃模糊方块,把 iframe 缩放从 `transform: scale` 改成 CSS `zoom`。WebKit(iPhone 上所有浏览器都是这个内核)对 iframe 的 `zoom` 会把内容再缩一次:框是 334px,页面只画了 334 × 0.4 ≈ 134px。Chromium 只缩一次,所以安卓和电脑正常
- 修复:`ScaledFrame`(`components/item-preview.tsx`)只在 Chromium 内核(`navigator.userAgentData.brands` 含 Chromium)用 `zoom`,保留毛玻璃修复;其他内核换回 `transform: scale` + `transform-origin: 0 0`。对详情页预览、卡片缩略图、后台上传预览都生效
- 验证:写了像素测试(对预览框截图,看最右侧 10% 是否空白),修复前线上 Chromium 3/3 通过、WebKit 3/3 失败(右侧 100% 空白),修复后本地 6/6 通过;确认 Chromium 仍用 zoom、WebKit 用 transform;WebKit 截图大屏、中屏都铺满预览框。为复现下载了 Playwright WebKit(用户同意,约 59MB,在 `%LOCALAPPDATA%\ms-playwright\webkit-2248`)

## 2026-10-26 · Discord:欢迎语、社区规则,定位改为讨论前端设计

- 用户明确社区主要用来**讨论前端设计**,大家可以发自己的作品,其他人多提意见
- `#welcome` 发了欢迎语:社区定位、在 `#showcase` 发作品并说明想要什么意见、各频道用途(频道名可点击)、网站链接、一句中文说明
- `#rules` 发了 5 条中英对照规则:友善且有建设性(就设计提意见不针对人)、意见要具体(哪里好哪里不好、为什么;发作品时说明想要哪方面意见)、围绕前端设计、只分享有权分享的内容、禁止刷屏
- `#showcase` 守则改为:任何前端设计都可以发(不限 Design Vault 模板),说明想要的意见方向,其他人给具体、友善的批评;服务器简介改成以前端设计讨论为主(Discord 简介有字数上限,长版本存不进去,用了短版)
- 消息用剪贴板粘贴发送(保留换行、频道链接),发完清空了剪贴板;服务器简介用 Discord 公开接口核对已生效

## 2026-10-26 · Discord 社区建好并接入网站

- 在用户已登录的 Discord 网页版里建好英文社区服务器 `Design Vault`(启用社区、频道结构、论坛标签和守则、只读频道权限、AutoMod 四条规则),详情记在 `docs/discord-setup.md` 末尾
- 永久邀请 https://discord.gg/TUeQGNYGhZ 填进 `site-config.ts` 的 `discordInvite`,网站上的四个入口(页脚、电脑版顶栏、Explore 卡片、我的账号卡片)随之出现
- `#new-templates` 建了 Webhook,地址从本机剪贴板读取后直接配到 Vercel 的 `DISCORD_WEBHOOK_URL`(正式和预览),全程没有显示完整地址,之后清空了剪贴板;开启社区时的「同意社区政策」经用户确认后勾选
- 验证:用 Discord 公开接口核对邀请码属于 Design Vault、指向 `#welcome`、`expires_at` 为空(永不过期);Webhook 地址格式校验通过

## 2026-10-26 · 修复详情页预览里玻璃按钮旁的模糊方块

- 现象:Orbitly Hero 模板(`/t/b7671c4bbecc`)的预览里,鼠标停过「Start planning」按钮后,右下方多出一块模糊的矩形,移开也不消失
- 根因:`ScaledFrame` 用 `transform: scale()` 缩小 1440 宽的 iframe;iframe 里带 `backdrop-filter` 的元素一旦单独成合成层(悬停放大、入场动画、`will-change`),Chrome 按未缩放的尺寸画模糊区域(方块正好是按钮的 1/0.567 ≈ 1.76 倍)。原尺寸打开预览不会出现;强制 `will-change: transform` 能稳定复现
- 修复:`src/components/item-preview.tsx` 改用 CSS `zoom` 缩放 iframe(提交 c758292,已推送 main 并部署)。对照测过:去掉 `isolation`、`overflow: visible`、`contain: paint` 都没用;模板里加 `clip-path` 能修但会裁掉按钮投影,所以没改模板
- 验证:线上强制成层 / 悬停 / 两者叠加都不再出现方块;桌面、平板、手机三种预览宽度正常(内部视口 1440 / 834 / 389,手机少 1px 是 zoom 取整)。这个修复对所有模板的预览、卡片缩略 iframe 和后台上传预览都生效

## 2026-10-26 · Discord 社区入口 + 新模板自动通知(等邀请链接)

- 按 /grill-me 定下的方案:社区用来收反馈、许愿模板、晒作品、发新模板通知;以英文为主另开 `#中文`;不和解锁挂钩;先不加机器人
- 入口:页脚社交图标、电脑版顶栏图标(手机顶栏不放)、`/explore` 底部「加入 Discord 社区」卡片、「我的账号」卡片(`components/community-card.tsx`,中英文案在 `i18n.ts` 的 `community`)。邀请链接写在 `site-config.ts` 的 `discordInvite`,**目前留空,入口全部隐藏**,等用户建好服务器发来链接再填
- 新模板通知:`lib/discord.ts` 的 `announcePublished()`,模板从草稿变成已发布时(新建直接发布、编辑页发布、批量发布)用 `after()` 在响应之后往 `DISCORD_WEBHOOK_URL` 发一条(英文标题、简介、中文标题、封面、链接,不 @ 任何人);每个模板只发一次,失败只记日志;没配地址就不发
- 新增 `docs/discord-setup.md`:建服务器、频道结构、新成员引导和自动审核设置、规则示例、Webhook 和永久邀请链接的建法
- 验证:链接为空时页面上没有任何 Discord 入口;临时填假链接时顶栏(电脑)、Explore 卡片、页脚、我的账号卡片都显示,手机顶栏不显示(测完已改回空);用本地假 Webhook 服务测了 8 项:新建直接发布发 1 条、内容正确、不 @ 人、新建草稿不发、编辑页发布发 1 条、再编辑不重复、批量发布只发真正新发布的 2 条、再批量发布不发;测试模板已删;`tsc --noEmit` 通过

## 2026-10-26 · 导航栏模板改版:居中展示 + 光晕展台

- 按用户要求,`/t/095740ec9118`(Orbitly 导航栏)的导航从顶部移到画面正中(`top-1/2 -translate-y-1/2`,提示词写明真实页面换回 `top-4`);背景从全屏视频换成深色径向渐变 + 蓝 `#7dd3fc`、紫 `#a78bfa` 两团模糊光晕(18s 缓慢漂移),玻璃的模糊和描边更容易看出来
- 线上已在编辑页替换:预览(改为单个 HTML,不再需要 zip 和视频)、封面、英中标签(Video background → Gradient glow / 视频背景 → 渐变光晕)、英中简介、提示词、源码;重新打开编辑页核对都已保存。旧预览和 2.6MB 视频已被后台自动删除(访问返回 404)
- 验收:导航本身 compare 100 / 100(extract.js 只认页面顶部 200px 内的导航,所以量的时候临时挪回顶部);i18n-check 全部通过;App.tsx 过 tsc;新开 Chrome 测线上预览和详情页都是 60 帧
- 本地 `template-inbox/design-vault-chi.vercel.app-nav-20261026/` 同步更新,删掉了用不到的 `assets/` 和 `preview.zip`

## 2026-10-26 · 手机上也播放首页背景视频

- 之前 `backdrop.tsx` 在屏幕窄于 768px 时不加载背景视频(为了省流量),手机上首页只有深色渐变;按用户选择改为手机也播放。仍然是页面空闲后才加载、能播放了再淡入,不影响打开速度;视频约 2.6MB,之后走浏览器缓存
- 省流量模式(Save-Data)和系统「减少动态效果」时照旧不加载
- 验证:模拟 iPhone 13 打开首页,视频已加载并在播放(readyState 4、未暂停、currentTime 在走、透明度 1),截图能看到视频画面;开「减少动态效果」时不加载视频;`tsc --noEmit` 通过

## 2026-10-26 · Explore 下方只放最新行业模板

- 用户要求:从首页「开始进入」到 `/explore` 后,先在两张卡片里选功能区还是行业;下方原来的「精选与最新」(功能区和行业混在一起、精选排前)改成「最新行业模板」:只取行业整站模板,按上传时间从新到旧,最多 8 个
- `Gallery` 加 `sortable` 参数,这里传 `false`:不显示「精选 / 热门 / 最新」按钮,固定按时间排序;`/sections`、`/sites` 不受影响
- 文案键 `explore.featured` 改为 `explore.latestSites`(中英两版)
- 验证:浏览器实测显示的 8 张卡片与数据库里最新 8 个已发布行业模板的 id 和顺序完全一致;这一块没有排序按钮,`/sites` 仍有 3 个;`tsc --noEmit` 通过

## 2026-10-26 · 前台隐藏后台入口

- 用户要求访客完全发现不了后台:`proxy.ts` 在请求进路由之前判断,不是站长访问 `/admin…` 一律改写到不存在的地址,返回的 404 和随便乱输的地址一模一样(之前会跳登录页;只在后台布局里 `notFound()` 的话,404 带着路由结构,能和普通 404 区分开)
- 第二道防线:每个后台页面和它的 `generateMetadata` 第一行 `requireAdmin()`(Next 会同时渲染 layout 和 page,只在 layout 判断时 page 的内容和标题会混进返回结果)
- 删掉 `/admin/login` 跳转页;robots.txt 不再列出 `/admin`
- 站长邮箱申请验证码时表面上和成功一样但不发、不存(校验时提示「验证码失效」);密码登录不论是不是站长都查一次库、算一遍哈希,不让人从提示或响应快慢认出站长邮箱
- 站长登录后前台的 Admin 按钮等照旧;站长在 `/login` 登录后自动进入 `/admin`
- 验证:开发模式 20 项检查通过(访客和普通用户访问 5 个后台地址都是 404、robots 不提 admin、站长邮箱发码看起来成功但没发、校验提示和普通邮箱一致、站长能进后台、访客页面没有 /admin 链接、错误密码响应时间相近);生产构建下后台 404 与普通 404 标题、结构、大小一致,站长登录后 4 个后台页面都是 200;`tsc --noEmit` 通过
- 注意:生产模式本地测试(`next start`)会读 `.env.production.local`,连的是正式库;这次测试的站长登录因此在正式库写入或更新了站长(`ADMIN_EMAIL`)这一行用户记录(和站长第一次真实登录时自动建的一样)。以后本地测生产构建前先确认连的是哪个库

## 2026-10-26 · 首页拆成两个功能区模板(批量模式第一次实战)

- 用 site-to-template 批量功能区模式抽取本站首页,用户勾选导航和 Hero 两块,背景用本站自己的视频
- 产出 `template-inbox/design-vault-chi.vercel.app-nav-20261026`(导航栏)和 `…-hero-20261026`(Hero 首屏):共用虚构品牌 Orbitly(AI 行程规划),文案和 logo 重写;默认英文,可切换中文;各带 `preview.zip`(index.html + 2.6MB 背景视频)
- 验收:编译后 compare.js 两块都是 100 / 100,i18n-check 全部通过,外部请求只有 Google Fonts,App.tsx 过 tsc
- skill 补了一条裁剪规则(`references/batch-sections.md`):对比前除了区块,还要去掉别的块的导航、按钮和颜色,按钮按重要性重新排位
- 本次 Playwright MCP 没连上,改用 playwright-core + 本机 Chrome 跑同一套采集脚本,结果正常
- 已发布到线上(后台上传向导,preview.zip + 封面 + 中英标题/简介/标签 + 提示词 + 源码):导航栏 `/t/095740ec9118`,Hero 首屏 `/t/b7671c4bbecc`;两页的预览、视频背景都正常

## 2026-10-26 · site-to-template 加批量功能区模式

- 按用户决定放在 site-to-template 里,不单独做 skill:第 0 步范围多一个「拆成多个功能区」,细节在 `references/batch-sections.md`
- 做法:整页采集和抽象只做一次;采集后按区块角色列出候选(对应 `SECTION_TYPES` 自动定分类)让用户勾选;所有块共用一个虚构品牌和一次素材选择;每块各出一个 `{domain}-{section-slug}-{yyyymmdd}` 文件夹,第 3–6 步各跑一遍,每块都要 ≥ 98 分;临时文件在全部块做完后才清理一次;交接第一行是每块的分数表
- 双语规则补一条:功能区模板没有导航时,EN / 中文 开关放在这一块的右上角(`i18n-check.mjs` 按 `data-lang` 找开关,不受位置影响)
- 还没在真实网址上跑过

## 2026-10-26 · 密码框加「显示 / 隐藏」按钮

- 新组件 `components/password-input.tsx`:密码框右侧眼睛按钮,点一下显示明文、再点隐藏(带中英 `aria-label`,`aria-pressed`);登录页(登录、注册)和「我的账号」的密码框都换成它
- 验证:浏览器实测点眼睛后输入框在 password / text 之间切换、已输入内容不丢;按钮不会抢走回车提交;手机截图正常;`tsc --noEmit` 通过

## 2026-10-26 · 支持密码登录

- 用户决定:注册用邮箱 + 密码,再验证一次邮箱验证码才算完成(邀请计数仍然靠得住);登录默认邮箱 + 密码;验证码登录保留,作为「忘记密码」的办法
- 登录页改成三种模式:登录 / 注册两个标签,加「忘记密码?用验证码登录」;站长也在同一个登录框登录(之前单独的「站长登录」入口去掉,`/api/auth/password` 改名为通用的 `/api/auth/login`)
- 「我的账号」新增「登录密码」:设置或修改密码(站长的密码在 Vercel 环境变量里,不在这里改);以前只用验证码注册的用户可以在这里补设密码
- 密码用 Node 自带的 scrypt 加盐哈希(`src/lib/password.ts`),8–128 位;不存在的邮箱也算一遍哈希,错误提示统一为「邮箱或密码不对」,防止探测哪些邮箱注册过;密码错误和验证码错误共用同 IP 5 次锁 15 分钟
- 数据库:`users` 加列 `password_hash`(`db/schema.sql`;开发库已执行,正式库要在推送前执行,否则线上查用户会报错)
- 验证:本地 25 项检查全部通过(注册时密码太短被拒且不浪费验证码、哈希保存不含明文、密码登录、邮箱大小写、错误密码和不存在邮箱提示一致、只用验证码注册的用户补设密码、改密码后旧密码失效、忘记密码用验证码登录且不清掉密码、站长同一登录框登录且不能在账号页改密码、连错 5 次锁定);登录三种模式和账号页手机截图正常;`tsc --noEmit` 通过
- 另外发现:网站没有 `favicon.ico`,浏览器每次请求都是 404(之前就有,和这次改动无关)

## 2026-10-26 · 站长改为唯一账号,用密码登录

- 按用户要求:只有一个站长,邮箱写在 `ADMIN_EMAIL`(取代可填多个的 `ADMIN_EMAILS`);站长用邮箱 + `ADMIN_PASSWORD` 登录(登录页底部「站长登录」,`POST /api/auth/password`),密码由用户自己在 Vercel 设置;站长邮箱(包括 +别名)发验证码会被拒,提示改用站长登录
- 第一次密码登录时自动建站长账号;密码错误和验证码错误共用同 IP 5 次锁 15 分钟
- 原来的站长邮箱不再是站长,用验证码登录就是普通用户
- 验证:本地 12 项检查全部通过(站长邮箱和别名不能发码、错误密码/错误邮箱被拒、站长登录进后台、用户页标出站长、重复登录不重复建号、旧站长邮箱进后台 404、连错 5 次锁定);登录页两种模式手机截图正常;`tsc --noEmit` 通过

## 2026-10-26 · 上线:用户系统 + 邀请解锁 + GEO

- 推送 main(3ee14cd),Vercel 自动部署成功;Vercel 配了 `SMTP_USER`、`SMTP_PASS`(Gmail 应用专用密码,本地验证过 SMTP 认证)和站长邮箱;正式库执行了 `scripts/db-init.mjs`,新表 `users`、`login_codes`、`code_sends` 已建,原有 21 个模板不变
- 线上检查:首页、登录、隐私、robots、sitemap、llms-full 正常;访客详情页是解锁卡片;llms-full 不含提示词全文;未登录访问 `/admin` 跳登录页;真实验证码邮件发送成功

## 2026-10-26 · 合并 invite-unlock 和 geo-optimization 到 main

- 两个分支都改了前台布局和模板详情页:布局同时输出全站 JSON-LD 并读取当前用户;详情页的 JSON-LD 只含标题、简介、源码语言等公开信息,解锁判断照旧
- 按用户决定,`/llms-full.txt` 不再放提示词全文,改为写明「提示词和源码在模板页免费注册后获取」;`/llms.txt` 的站点介绍同步改掉
- FAQ「需要付费或注册吗」和详情页「怎么用」第 2 步原来写着不用注册,改成注册解锁的说法(FAQ 也会进入 FAQPage 结构化数据)
- 详情页「关于这个模板」在锁定时也会列出提示词、源码和技术栈(锁定时这两项内容不下发,改用锁定信息里的标记)

## 2026-10-26 · 用户系统 + 邀请解锁(分支 invite-unlock)

- 规则(/grill-me 两轮定下,设计文档 `docs/specs/2026-10-26-invite-unlock-design.md`):浏览和实时预览对所有人开放;提示词、源码、HTML、交给 AI、下载要解锁。注册送 1 次免费解锁(在详情页主动点按钮,永久);邀请 1 位新用户注册成功 → 永久解锁全部模板;被邀请人和普通新用户一样只有 1 次免费
- 登录:邮箱 + 6 位验证码,新邮箱验证即注册;发信用 Gmail SMTP(`src/lib/mail.ts`)。站长并入用户系统:`ADMIN_EMAILS` 里的邮箱登录就是站长;**删除了 `ADMIN_PASSWORD` 密码登录**,`/admin/login` 改为跳到 `/login`
- 防刷:邮箱规范化后唯一(Gmail 去点和 +后缀);屏蔽常见临时邮箱;同 IP 24 小时最多注册 3 个;验证码同邮箱 60 秒冷却、同 IP 每小时 10 封、每个码最多试 5 次;验证码错误同 IP 5 次锁 15 分钟
- 锁定在服务端做:详情页没权限时不把提示词和源码发给浏览器;`/files` 的整站 zip 和 3D 模型要权限(403),缓存改为 `private`,避免 CDN 发给没解锁的人。已知限制:单页 HTML 模板的预览文件本身公开
- 新页面:`/login`、`/account`(邀请链接、进度、免费次数、邮件开关、退出)、`/privacy`(中英隐私说明)、后台 `/admin/users`(用户数、邀请注册数、全部解锁数、邀请转化率、愿意接收邮件人数、用户表、导出 CSV);顶栏加登录按钮/账号图标;页脚「站长登录」换成「我的账号」「隐私说明」;后台侧边栏加「用户与邀请」(手机上四等分)
- 注册时「接收新模板邮件」默认不勾选,记录同意时间,账号页可随时关闭
- 数据库:新表 `users`、`login_codes`、`code_sends`(`db/schema.sql`,已在开发库执行)
- 新依赖:`nodemailer`、`@types/nodemailer`
- 验证:端到端测试 36 项全部通过(开发库 + 本地服务器):访客看不到提示词、zip 403、临时/无效邮箱被拒、发码冷却、错误验证码、免费解锁只能一次、邀请链接注册后邀请人全部解锁、手填邀请码、无效邀请码、+别名邮箱算同一账号、同 IP 第 4 个账号被拒、非站长访问后台 404、站长后台和 CSV;浏览器实测点「用免费次数解锁」后不刷新就出现提示词;新页面中英文、手机和桌面截图都看过,无横向溢出;`tsc --noEmit` 通过。测试数据已从开发库删除
- 上线前要做:Vercel 配 `ADMIN_EMAILS`、`SMTP_USER`、`SMTP_PASS`;正式库执行 `scripts/db-init.mjs`;上线后删 `ADMIN_PASSWORD`

## 2026-10-26 · 界面适配手机

- 前台顶栏:手机上收紧间距,站长登录后的 Admin 按钮只显示图标(之前在 390px 宽的手机上被挤出去一半)
- 后台侧边栏:手机上三个导航改成等分三列(图标在上、文字在下),不用再横向滑动;「返回前台」「退出」收成顶行的两个图标按钮;删掉因此不再用的 `backShort` / `logoutShort` 文案
- 后台概览:统计卡片手机上两列(之前 6 张各占一整行);「浏览最多」列表修复标题溢出、没有省略号的问题
- 上传向导:手机上步骤条字号、间距缩小,三步能排在一行
- 顺带修复桌面端:后台侧边栏顶行的「ADMIN」小标签超出侧边栏右边界,现在只在中等宽度显示
- 模板表格保持在面板内横向滑动(列多,手机上压缩反而难用)
- 验证:390×844 手机尺寸下中英文各 10 个页面(落地页、Explore、功能区、行业、详情、登录、后台概览/上传/表格/编辑)都没有横向溢出,逐页看过截图;1440 宽桌面端落地页和后台概览正常;`tsc --noEmit` 通过

## 2026-10-26 · 新模板:Brightroot 温暖幼儿园官网(线上草稿)

- 用 site-to-template 按一个 Framer 幼儿园模板的视觉语言重建:相框式照片首屏 + 内凹奶油色导航条、压住首屏下沿的沙色边框三栏卡、逐词浮现的理念宣言、吸顶堆叠课程卡、深色教师轮播(6 张)、家长故事、活动轮播(5 张)、被页脚卡片压住的照片行动区;按钮悬停文字滚动;默认英文,可切换中文。文案全部原创(虚构品牌 Brightroot),20 张 Unsplash 免费图
- 对照得分 86 / 100(按区块对齐;剩余差异是测量方式造成的),用户确认按 86 分收尾
- 已上传到线上 https://design-vault-chi.vercel.app,条目 5ea90f5fb8da,状态:草稿,分类:教育;标题、简介、标签中英两版齐全,封面 cover.webp,提示词和源码(tsx)已存
- 上传方式:直接调用线上接口(浏览器直传 R2 + JSON 建条目),没有在网页上输入后台密码;来源文件夹 `template-inbox/edefy.framer.website-20261026/`

## 2026-10-26 · GEO / SEO 优化(让 AI 搜索和问答引擎能抓取、理解、引用)

- 新增 `/robots.txt`(显式放行 GPTBot、ClaudeBot、PerplexityBot、Google-Extended 等 AI 爬虫,屏蔽 `/admin`、`/api/`)、动态 `/sitemap.xml`(含中英 hreflang 和封面图)
- 新增 `/llms.txt`(站点说明 + 按分类列出全部已发布模板)和 `/llms-full.txt`(附每个模板的设计提示词全文)
- `?lang=zh` / `?lang=en` 用地址指定语言(`src/proxy.ts` → `x-lang` 请求头,优先于 cookie):爬虫不带 cookie,以前只能看到英文;每页输出 canonical + hreflang(en / zh-CN / x-default)
- 每页补齐 description、OG、Twitter 卡片;默认分享图 `/og.png`(`src/app/og.png/route.tsx` 生成);`metadataBase` 没有 `SITE_URL` 时用 Vercel 生产域名
- JSON-LD:全站 WebSite;`/explore`、`/sites`、`/sections` 为 CollectionPage + ItemList;详情页 SoftwareSourceCode + BreadcrumbList;`/explore` 的 FAQPage
- 页面内容:`/explore` 底部新增 FAQ(5 问);详情页新增「关于这个模板」(一段概要 + 类型/分类/技术栈/包含/收录时间 + 使用步骤),都是服务端渲染、中英双语
- `/files/…` 的 HTML 预览加 `X-Robots-Tag: noindex`,避免模板预览页作为重复薄页面被收录

## 2026-10-26 · 防止意外扣费:检查套餐并设置 Cloudflare 提醒

- 检查结果:Vercel 为 Hobby 免费版、Neon 为 Free 免费版(都不会扣费);R2 正式桶 57 个文件 11MB,远低于免费额度
- Cloudflare 账单预算提醒从 $10 改为 $1;新建 3 个 R2 用量提醒(存储 7GB、A 类操作 70 万、B 类操作 700 万,均为免费额度的 70%),邮件发到 Cloudflare 账号的邮箱
- `docs/deploy-vercel.md` 新增「费用」一节

## 2026-10-25 · Vercel 连接 GitHub 检查

- Vercel 项目 `design-vault` 已连接 GitHub 仓库 `kk-fenglai/design-vault`,生产分支 `main`:推送 cb7634c 后 Vercel 自动构建并上线,GitHub 上该提交的 Vercel 状态为 success
- `docs/deploy-vercel.md` 的「日常发布」改成推 `main` 自动上线

## 2026-10-25 · 迁移到 Vercel + Neon + Cloudflare R2(分支 vercel-neon-r2)

- 存储:模板元数据、提示词、源码、浏览数从本地 `storage/` 搬到 Neon Postgres(`items` 表);上传文件搬到 Cloudflare R2(`items/<id>/…`,私有桶,S3 接口);登录失败计数改存数据库。`store.ts` 对外函数签名不变
- 上传改为浏览器直传 R2(绕开 Vercel 函数 4.5MB 上限,仍支持 100MB):新增 `/api/uploads`、`/api/uploads/abort`、`lib/upload-plan.ts`、`lib/zip-entry.ts`、`components/admin/direct-upload.ts`;zip 在浏览器里解压;`POST /api/items`、`PUT /api/items/[id]/files` 改收 JSON
- `/files/<id>/…` 地址不变:≤4MB 由函数从 R2 返回(HTML 仍带沙箱 CSP),更大的文件 302 到签名下载地址
- 修复:替换预览时不再删掉刚上传的同名文件(测试中发现)
- 代码审阅后的修复:预览文件名带时间戳(`index-<t>.html`、`site-<t>/`、`source-<t>.zip`、`media-<t>.<ext>`),替换中途失败不会弄坏线上预览;旧文件改为写库成功后才删,粘贴超大 HTML 不再先删旧预览;新建失败只在没建成时清理文件;大文件 302 加 CORS 头(沙箱预览里加载大 3D 模型/脚本);所有 `/files` 响应都带沙箱 CSP(防 SVG 脚本);`checkPlan` 更严;上传向导/批量导入在创建失败时清理已传文件;数据库连接空闲 20 秒断开
- 云资源:Vercel 项目 `design-vault`(正式地址 https://design-vault-chi.vercel.app,已上线);Neon 项目 `design-vault`(us-east-1,分支 main / dev);R2 桶 `design-vault` / `design-vault-dev`(CORS 已配);19 个模板已迁入正式库和开发库,条目数、浏览数(119)、字节数(11,025,300)与本地一致
- 验证:上传规则 19 个单元测试通过;冒烟测试 17 项在本地(dev 库)和线上正式环境都通过(测试数据已删、浏览数已还原);浏览器实测 6MB 视频直传、上传向导 zip 存草稿
- 账号:全部换成个人账号——git 提交身份 kk-fenglai(未推送的提交已改写作者);Neon 改到个人账号 kk-fenglai(main/dev 分支,数据重新迁入并核对)
- Neon 开发工具:装了 Neon CLI(全局 `neon`);项目级 Neon MCP(`.mcp.json`,OAuth,https://mcp.neon.tech/mcp);项目级 `neon` skill(`.claude/skills/neon/` + `skills-lock.json`)
- 文档:新增 `docs/deploy-vercel.md`(含以后切 AWS 的步骤);`deploy-aws.md` 标为后续方案;项目 CLAUDE.md 更新存储、鉴权、部署说明

## 2026-10-25 · Alderwood 模板:首屏加快 + 后备方案改用 thrine 的 ready 事件

- 实测首屏(有缓存):0.5 秒只有绿底,1.0 秒标题淡入完 + thrine 转圈,约 1.5 秒出 3D;慢在 thrine 一环扣一环的约 40 个请求
- 改动:标题去掉 0.2 秒延迟、淡入 1s → 0.5s;加 thrine.app / media.thrine.app 的 preconnect;后备照片的触发改成 thrine 的 `model-embed:ready` / `model-embed:error` / `model-embed:deleted` 事件 + 5 秒超时(原来用「画布是否存在」判断,但配置接口出错时画布照样存在、只会一直转圈,后备照片出不来);照片模式下隐藏 thrine 的转圈
- 验证:正常 / 脚本被拦 / 配置接口 500 三种情况都对;`tsc --strict --noUnusedLocals` 通过
- 已发布条目 4425cc4503ac:提示词和源码用 `PATCH` 更新成功;替换预览的 `PUT /api/items/[id]/files` 返回 500(开发服务器编译进程崩溃:「Jest worker encountered 2 child process exceptions」,用不存在的 id 请求也一样),所以直接把新 `preview.html` 覆盖到 `storage/items/4425cc4503ac/index.html`(和接口写的是同一个文件)。之后 `/t/[id]` 和 `/files/...` 也开始返回 500,需要用户重启开发服务器
- 重启开发服务器(停掉旧的 `next dev --webpack` 进程树,用同样命令在后台重启,环境变量由 `.env.local` 自动读取,站长登录状态保留)后,`/`、`/t/4425cc4503ac`、`/files/...`、`/sites` 都恢复 200;再用 `PUT /api/items/4425cc4503ac/files` 正式上传一次新预览,返回 200(封面、已发布状态保留),详情页预览 3D 正常

## 2026-10-25 · 新模板:Alderwood 3D 森林首屏住宅开发商(已发布)

- 新增行业整站模板 Alderwood(房地产,id 4425cc4503ac,状态:已发布):整屏 thrine.app 3D 森林首屏 + 10 张楼盘卡片、数字滚动统计、服务手风琴、照片轮播、天空渐变页脚;默认英文、可切换中文;来源文件夹 `template-inbox/pinarlar.com.tr-20261025/`
- 标题、简介、标签中英两套都已填写(取自 meta.json);封面 `cover.webp`;提示词和源码(tsx)已存
- 上传方式:在已登录的后台页面里调用 `POST /api/items`(没有经手后台密码),文件由临时本地文件服务提供,用完已关闭
- 验证:库里只有这一条;详情页 /t/4425cc4503ac 显示中文标题,预览里 3D 场景正常加载,提示词 / 源码 / HTML 三个标签页都在;/sites 列表里有这张卡片和封面

## 2026-10-25 · Alderwood 模板:后备照片改成按需加载

- thrine 正常时不再下载后备照片;只有 thrine 脚本加载失败(立即)或 4 秒内没有 3D 画布时才加载。修了 `onerror` 里 `dispatchEvent` 发到 `<script>` 元素上、监听收不到的问题(改成 `window.dispatchEvent`)
- preview.html、App.tsx(脚本注入挪进 Hero,监听 `error` + 4 秒计时)、prompt.md、README.md 同步修改
- 验证:正常 0 次照片请求;宕机约 0.5 秒出照片;慢网 4 秒出照片、3D 后来盖住;`tsc --strict` 通过;仍未上传

## 2026-10-25 · Alderwood 模板:thrine 挂掉时的后备照片

- 模拟 thrine.app 宕机后首屏只剩一块深绿色;在 3D 嵌入下面垫一张 Unsplash 森林照片(均匀压暗 62%),3D 正常时被画布盖住,挂掉时显示照片;标题右移改成只在 3D 画布出现后生效
- preview.html、App.tsx(`HERO_FALLBACK`、`data-hero` 检测)、prompt.md、design-map.json、README.md 同步修改
- 验证:拦截 thrine 请求时 1440 / 390 截图正常,放行时 3D 盖住照片;`tsc --strict` 通过;仍未上传

## 2026-10-25 · Alderwood 模板:首屏标题右移,避开场景标注

- 首屏大标题和 3D 场景背景图里的 "Small creatures" 标注重叠;新增 `.hero-shift`(`md` 以上按场景高度右移,1440×900 约 106px),preview.html、App.tsx、prompt.md(新增 2g)同步修改,重新生成 cover.webp
- 验证:6 个屏幕尺寸截图确认不再重叠;`tsc --strict` 通过;仍未上传

## 2026-10-25 · Alderwood 模板:顶部导航改成透明 + 深色胶囊

- 顶部导航去掉白底和背景模糊,整条透明;链接和 EN / 中文 开关放进 45% 黑的纯色胶囊,手机端汉堡按钮用同色圆底(都没有模糊和渐变);preview.html、App.tsx、prompt.md(新增 2e 胶囊 CSS)、design-map.json、README.md 同步修改,重新生成 cover.webp
- 验证:i18n-check 全部通过;`tsc --strict` 通过;compare.js 96 / 100,扣分来自用户要求去掉的导航模糊和手机导航检测波动;仍未上传

## 2026-10-25 · Alderwood 模板:首屏去掉渐变

- 按用户要求删掉 `template-inbox/pinarlar.com.tr-20261025/` 首屏的顶部黑色渐变和底部渐隐,preview.html、App.tsx、prompt.md(加了「首屏不加渐变」的约束)、design-map.json、README.md 同步修改;重新生成 cover.webp
- 验证:compare.js 对编译后预览重新打分 100 / 100;仍未上传

## 2026-10-25 · 新模板文件夹:Alderwood 3D 森林首屏住宅开发商(未上传)

- 新增行业整站模板文件夹 `template-inbox/pinarlar.com.tr-20261025/`(分类:房地产):整屏 3D 森林首屏(用户提供的 thrine.app 嵌入,`code.txt`)+ 10 张楼盘卡片、数字滚动统计、服务手风琴、照片轮播、天空渐变页脚;默认英文、可切换中文
- 产物:prompt.md、App.tsx、preview.html(已预编译 Tailwind)、cover.webp、design-map.json、meta.json(标题 / 简介 / 标签中英两版)、README.md
- 验证:compare.js 对编译后预览打分 98 / 100(达标);i18n-check 全部通过;App.tsx `tsc --strict` 通过;预览不请求原站域名
- 还没上传,等用户手动到 /admin/upload 上传

## 2026-10-24 · 新模板:Ivo Marsh 3D 作品轮播作品集(草稿)

- 新增行业整站模板 Ivo Marsh(作品集,id f1efefbfa0d8,状态:草稿):单屏 three.js 作品轮播,点击网点冲击波,点作品图放大;默认英文、可切换中文;来源文件夹 `template-inbox/carterogunsola.com-20261024/`
- 标题、简介、标签中英两套都已填写;封面 `cover.webp`;提示词和源码已存
- 验证:接口返回 201,详情页 /t/f1efefbfa0d8 预览里 3D 场景和作品照片都正常加载;简介随后用 PATCH 更新(去掉已删除的来访提示),返回 200

## 2026-10-24 · 新模板:Sorrel 四季香水商店(已发布)

- 新增行业整站模板 Sorrel(电商,id 7d68e4eae577,状态:已发布):左侧固定状态栏 + 分节吸顶标签条的香水商店首页,默认英文、可切换中文;来源文件夹 `template-inbox/ffern.co-20261024/`
- 标题、简介、标签中英两套都已填写;封面 `cover.webp`;提示词和源码已存
- 验证:后台接口返回 201,详情页 /t/7d68e4eae577 显示中文标题,预览正常加载

## 2026-10-24 · 必填规则调整:标题必填,简介和标签成对选填

- 标题的英文和中文都必填;简介、标签可以不填,但填了一种语言就必须把另一种也填上(`hasBilingualText()` 改成这条规则,上传向导、编辑页、`POST` / `PATCH` / 批量发布接口共用)
- 表单提示:标题(英文)标「必填」,简介标「可选;填了一种语言,另一种也要填」,标签标「可选,用逗号分隔;中英文成对填写」;报错文案同步更新
- 验证:`tsc --noEmit` 通过;缺中文标题、只填英文简介、只填中文标签都被拒绝(400);只填两个标题、六项全填都能新建(201),两条测试草稿已删除

## 2026-10-24 · 标题、简介、标签的中英两版改成必填

- 上传向导和编辑页:英文 / 中文的标题、标签、简介六项都必填,少一项「下一步」按钮不可点(鼠标悬停有提示),编辑页保存时报错;简介不再是「可选」
- 接口同样校验(`types.ts` 新增 `hasBilingualText()`,错误键 `bilingualRequired`):`POST /api/items` 新建要求六项齐全;`PATCH /api/items/[id]` 改文字时六项都要有,把草稿发布时条目必须齐全;批量「发布」里有不齐全的草稿就拒绝
- 例外:「批量导入」只建草稿(表单带 `batch=1`,强制草稿),中英文到编辑页补齐后才能发布;只改「精选」之类不涉及文字的操作不受影响
- Lumen(标题 chatgpt)没有中文版,已发布不受影响,但下次在编辑页保存时需要补上中文
- 验证:`tsc --noEmit` 通过;缺中文的新建和修改都被拒绝,Lumen 切换精选正常;上传页第 2 步六项为空时「下一步」不可点

## 2026-10-24 · 模板标题、简介、标签存中英两套

- 数据:`VaultItem` 新增可选的 `titleZh` / `descriptionZh` / `tagsZh`;原来的 `title` / `description` / `tags` 存英文
- 显示:`i18n.ts` 新增 `itemText(item, locale)`,中文界面优先显示中文版,没填就退回英文;卡片、详情页(含页面 meta)、搜索框、后台概览、模板表格、编辑页标题和浏览器标签页标题、交给 AI 的构建包都改用它;前台搜索和后台表格搜索两种语言都能搜到
- 上传向导和编辑页:标题 / 标签 / 简介各有英文、中文两个输入框,至少填一种;接口 `POST /api/items` 收 `titleZh` / `descriptionZh` / `tagsZh`(只填中文时英文 `title` 用中文兜底),`PATCH /api/items/[id]` 同样能改
- 数据回填:12 个模板补回原来的中文标题、简介、标签作为中文版;Lumen 的标题是站长自己起的 chatgpt,没有中文版
- 新上传:Miette(法式面包店整站模板,id 4056c819a6d5,草稿),中英两套标题、简介、标签都已填
- 规则:`CLAUDE.md` 新增「上传规则」:每次上传都要有中英两个版本
- 验证:`tsc --noEmit` 通过;后台中文模式下编辑页标题显示中文;`/sites` 中文模式显示中文标题和标签、切到 EN 显示英文

## 2026-10-24 · 接口错误提示跟随语言,模板标题/简介/标签改成英文

- 接口错误提示按访客语言返回(默认英文,cookie `lang=zh` 时中文):`src/lib/i18n.ts` 两种语言各加一个 `errors` 块(18 条,原中文文案作为 `zh`),`src/lib/locale.ts` 新增 `errorText()` / `apiError()` / `uploadError()`;6 个接口(`auth/login`、`items`、`items/[id]`、`items/[id]/files`、`items/[id]/view`、`items/bulk`)改用 `apiError`
- `src/lib/store.ts` 抛出的错误改成 `StoreError(key, param)`,由上传 / 替换接口按语言翻译;`auth.ts` 缺环境变量的报错是给运维看的,没改
- 前台顶栏的 Explore / Sections / Industries 本来就是两种语言都显示英文,没改
- 13 个模板的标题、简介、标签改成英文(`storage/db.json`,同步到各自 `template-inbox/<目录>/meta.json`),标签「中英双语」改成 `Bilingual EN/ZH`;Lumen 的标题 chatgpt 和标签 agent 是站长自己起的,本来就是英文,没动;分类仍是中文存储、按语言显示;提示词、源码、预览不变
- 验证:`tsc --noEmit` 通过;`/api/items/bulk`、`/api/items/<不存在>/view` 默认返回英文、带 `lang=zh` 返回中文

## 2026-10-24 · 全站默认英文,后台加上中英双语

- 默认语言改为英文:`resolveLocale()` 只认 cookie `lang`,没有 cookie(或值不是 `zh`)就是 `en`,不再看 Accept-Language;`locale.ts` 不再读 headers;`LocaleContext` 的默认值改为 `en`
- 后台双语:所有后台界面文案(侧边栏、概览、上传向导含来源选择和拖拽框、模板表格、编辑页、状态徽章、错误提示、删除确认、空状态、进度文字、页面标题)移到 `src/lib/i18n.ts` 的 `admin` 键下,中英各 206 条;原中文文案原样作为 `zh`
- 后台 `layout.tsx` 包 `LocaleProvider`,侧边栏顶部加了 `LanguageSwitch`(和前台顶栏同一个组件)
- 分类仍按中文存储,后台下拉框和列表用 `categoryLabel()` 显示,`<option>` 显式带中文 `value`
- `ui.tsx`:删掉 `KIND_LABEL`(移进字典);`postForm/requestJson` 的兜底错误按 cookie 取语言。服务端 API 返回的错误信息仍是中文
- `format.ts`:`formatCount(n, locale)` 英文下不用「万」
- `types.ts`:删掉不再使用的 `SCOPE_LABEL`(改用字典里的 `scope`)
- 登录页原本就走字典,未改动
- 上传内容(标题、简介、标签、提示词、源码)不翻译

## 2026-10-24 · 全部 13 个模板改成中英双语

- 每个模板的预览、源码(App.tsx)和提示词都加了 EN / 中文 切换,默认英文;中文按中文习惯重写,标点全角,品牌名、人名、地址保持英文。做法见 site-to-template skill 的「双语」一节(`scripts/i18n-runtime.js`、`i18n-extract.mjs`、`i18n-check.mjs`)
- 内容来源是 `template-inbox/<目录>/`,按 id 写进 `storage/items/<id>/`(html 的 `index.html`;整站包的 `site/` 重新解压、`source.zip` 换成新的 preview.zip)和 `storage/content/<id>.json`(提示词、源码);`db.json` 只给每条加了标签「中英双语」,用户自己起的标题和标签没动
- Northline 之前已经是双语(仿原站的 English / 中文 下拉),这次只修了手机端横向滚动并把 template-inbox 里的旧文件同步成后台版本
- 顺带修了几个模板在手机端能横向滚动的问题(`html, body { overflow-x: clip }`)
- 验证:每个模板 `i18n-check.mjs` 通过(剩下的英文都是名字和网址);从 `/files/<id>/…` 实际加载 13 个预览,默认都是英文、开关可见、切到中文正常、手机端无横向溢出、无脚本报错
