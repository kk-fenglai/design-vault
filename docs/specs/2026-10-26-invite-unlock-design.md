# 邀请解锁(用户系统 + 推广)设计

日期:2026-10-26 · 分支 `invite-unlock` · 决定过程:/grill-me 两轮问答

## 目标

- 浏览(卡片、详情、实时预览)对所有人开放
- "拿走"的内容需要解锁:提示词、源码、HTML 标签页、交给 AI(复制/下载构建包)、整站 zip 下载、3D 模型下载
- 新用户注册后有 **1 次免费解锁**(在详情页主动点按钮,永久解锁该模板)
- 邀请 **1 位新用户**完成注册 → 邀请人**永久解锁全部模板**(含以后新上传的)
- 被邀请人和普通新用户一样,只有 1 次免费
- 站长并入用户系统,永远全部解锁。2026-10-26 修订:站长只有一个(`ADMIN_EMAIL`),用邮箱 + `ADMIN_PASSWORD` 密码登录,不走验证码
- 后台新增"用户与邀请"页:用户数、邀请数据、愿意接收邮件的名单(可导出 CSV)

## 注册与登录

- 2026-10-26 修订(用户要求支持密码):注册 = 邮箱 + 密码,再输入一次邮箱验证码,验证通过 = 注册完成;登录用邮箱 + 密码;验证码登录保留,给忘记密码或还没设密码的人,登录后在「我的账号」设新密码。密码 scrypt 加盐哈希,8–128 位
- 发信:Gmail SMTP(应用专用密码,`SMTP_USER` / `SMTP_PASS`,可选 `MAIL_FROM`);发信封装在 `lib/mail.ts`,以后换 Resend 只改这一处。开发环境没配 SMTP 时把验证码打印到服务端日志
- 验证码:HMAC 哈希存库,10 分钟有效,每个验证码最多试 5 次;同一邮箱 60 秒内只能发一次,同一 IP 每小时最多发 10 封
- 校验失败沿用 `login_failures`:同 IP 连续失败 5 次锁 15 分钟
- 会话:HMAC 签名 cookie `dv_session = <userId>.<过期时间>.<签名>`,30 天;旧的站长 cookie 格式失效,需要重新登录
- 登录页 `/login`(`?next=` 登录后跳转);`/admin/login` 跳到 `/login?next=/admin`

## 防刷(基础)

- 邮箱规范化后唯一:小写;gmail.com / googlemail.com 去掉 `.` 和 `+后缀`;其他域名去掉 `+后缀`
- 屏蔽常见一次性邮箱域名(内置列表)
- 同一 IP 24 小时内最多注册 3 个新账号

## 邀请

- 每个用户有 8 位邀请码,邀请链接 `/?ref=<码>`;前台任意页面带 `ref` 时写 cookie `dv_ref`(30 天,已登录不写)
- 注册页也能手动填邀请码(优先于 cookie)
- **新账号**创建时如果邀请码有效且不是自己:记录 `invited_by`,邀请人立即 `unlocked_all`

## 数据库

- `users`:id、email(规范化,唯一)、email_display、invite_code(唯一)、invited_by、unlocked_at、free_item_id、marketing_opt_in、marketing_opt_in_at、signup_ip、created_at、last_login_at
- `login_codes`:email、code_hash、ip、attempts、expires_at、created_at
- 免费解锁用 `update users set free_item_id = $1 where id = $2 and free_item_id is null` 保证只能用一次

## 内容锁定(服务端)

- 访问权:站长 / `unlocked_at` 不为空 / `free_item_id` 等于该模板
- 详情页没有权限时,发给浏览器的 `item` 去掉 `prompt` 和 `source`,前端显示锁定卡片(未登录 → 去注册;已登录且免费次数没用 → 用免费次数解锁;已用 → 去邀请)
- `/files/<id>/source*.zip` 和 `model*` 文件需要访问权(否则 403);预览用的 HTML、站点资源、封面、媒体保持公开
- 已知限制:单页 HTML 模板的预览文件本身是公开的(iframe 要加载它),懂行的人可以直接打开预览地址看 HTML;HTML 标签页在界面上锁住
- 卡片上的提示词摘要(只给没封面也没预览的模板,600 字)保持不变

## 用户中心 `/account`

- 邮箱、解锁状态、邀请链接 + 复制、已邀请人数、免费次数用在哪个模板、是否接收新模板邮件(可随时关掉)、退出登录

## 隐私与同意

- 注册时"接收新模板通知邮件"复选框默认不勾选;记录同意时间
- 新增中英双语 `/privacy` 页,页脚和注册页有链接
- 以后发营销邮件必须带退订链接(本次不发营销邮件)

## 后台

- `/admin/users`:统计(用户总数、近 7 天新增、通过邀请注册数、已全部解锁人数、邀请转化率、愿意接收邮件人数)+ 用户表(邮箱、注册时间、邀请人、邀请数、解锁状态、邮件同意)+ 导出同意接收邮件的 CSV
- 侧边栏加"用户"入口

## 上线前需要做(用户操作或确认)

- Vercel 环境变量:`ADMIN_EMAIL`、`ADMIN_PASSWORD`、`SMTP_USER`、`SMTP_PASS`(Gmail 应用专用密码)
- 正式库执行 `scripts/db-init.mjs` 建新表
- **SMTP 没配好前不要上线**:否则站长也收不到验证码,进不了后台
