# Discord 社区搭建指南

网站上的入口(页脚图标、电脑版顶栏图标、`/explore` 卡片、「我的账号」卡片)都读 `src/lib/site-config.ts` 的 `discordInvite`,留空时全部隐藏。新模板通知读 Vercel 环境变量 `DISCORD_WEBHOOK_URL`,不配就不发。

## 1. 建服务器

1. Discord 左侧「+」→「亲自创建」→「我和我的社区」,名字填 `Design Vault`,头像用网站的 logo
2. 服务器设置 →「启用社区」(Enable Community):按向导走完。论坛频道、新成员引导都要先启用社区才能用
3. 服务器设置 →「安全设置」:验证等级选「中」(注册 Discord 超过 5 分钟才能发言);露骨内容过滤选「过滤所有成员的消息」

## 2. 频道结构

以英文为主,另开一个 `#中文`。带 🔒 的频道设成只读(频道设置 → 权限 → @everyone 关掉「发送消息」)。

**START HERE**
- `#welcome` 🔒:欢迎语 + 网站链接 + 频道导航
- `#rules` 🔒:社区规则(见下方)
- `#announcements` 🔒:网站新功能、重要通知

**TEMPLATES**
- `#new-templates` 🔒:新模板自动通知(Webhook 发,见第 4 步)
- `#template-requests`(论坛频道):许愿想要的模板,一个帖子一个需求;标签建 `Section`、`Industry site`,以及几个行业(E-commerce、SaaS、Portfolio……)。大家用 👍 投票,你按票数决定下一批做什么
- `#showcase`(论坛频道):晒用模板做出来的网站,发帖时附上线链接和截图

**COMMUNITY**
- `#general`:闲聊
- `#help`(论坛频道):怎么把提示词交给 Claude / Grok Build（原 Cursor） / ChatGPT / DeepSeek、生成结果不理想怎么办
- `#feedback`:网站的问题和建议
- `#中文`:中文交流

## 3. 自带的管理功能(先不加机器人)

- **新成员引导**(服务器设置 → 引导 / Onboarding):默认频道勾选 `#welcome`、`#rules`、`#new-templates`、`#template-requests`、`#general`;可以加一个问题「What brings you here?」,选项「Find templates / Request templates / Show my work / 中文用户」,选「中文用户」的人自动看到 `#中文`
- **自动审核**(服务器设置 → 自动管理 / AutoMod):打开「拦截垃圾内容」「拦截提及刷屏」(一条消息超过 5 个 @);自定义关键词规则拦截常见诈骗词(free nitro、steam gift 等);触发后把消息拦下并发到一个只有你能看的 `#mod-log`
- **规则频道**内容示例:

  > 1. Be kind. No harassment, hate speech or spam.
  > 2. Keep it on topic: templates, building sites with AI, feedback.
  > 3. Share your own work. Don't post other people's paid templates or code.
  > 4. No self-promotion outside `#showcase`.
  >
  > 1. 友善交流,不骚扰、不刷屏。
  > 2. 话题围绕模板、用 AI 建站和网站反馈。
  > 3. 只分享自己的作品,不发别人的付费模板或代码。
  > 4. 推广自己的东西请发到 `#showcase`。

## 4. 新模板通知(Webhook)

1. `#new-templates` → 编辑频道 → 整合 → Webhooks → 新 Webhook,名字 `Design Vault`,头像用 logo
2. 「复制 Webhook URL」,发给 Claude 配到 Vercel 的 `DISCORD_WEBHOOK_URL`(正式和预览环境),改完要重新部署
3. **这个地址等于密码**:拿到的人都能往频道发消息,不要贴到公开地方;泄露了就在同一处删掉重建

之后在后台把模板从草稿改成「已发布」(新建时直接发布、编辑页发布、批量发布都算),频道里会自动出现一条:标题、简介(英文 + 中文标题)、封面图和链接。每个模板只发一次。

## 5. 邀请链接

服务器名旁的下拉 →「邀请其他人」→「编辑邀请链接」:过期时间选「永不」,最多使用次数选「无限」,邀请到 `#welcome`。把链接(形如 `https://discord.gg/xxxxxxx`)发给 Claude 填进 `site-config.ts` 的 `discordInvite`,推送后网站上的入口就会出现。

## 已建好的服务器(2026-10-26)

- 服务器 `Design Vault`(ID 1564348912666550444),定位是**讨论前端设计、互相给作品提意见**;已启用社区,主要语言 English,简介「Front-end design community: share your work, get honest feedback, talk layout, type, color and motion.」(Discord 简介有字数上限,长了存不进去);要求成员验证邮箱,扫描所有成员发的媒体
- 永久邀请:https://discord.gg/TUeQGNYGhZ(指向 `#welcome`,不过期、不限次数),已填进 `site-config.ts`
- 频道:`#welcome` 🔒、`#rules` 🔒、`#announcements` 🔒(公告频道)、`#moderator-only`(仅管理员);**Templates**:`#new-templates` 🔒(Webhook「Design Vault」,地址已配到 Vercel 的 `DISCORD_WEBHOOK_URL`)、`#template-requests` 论坛(标签 Section / Industry site / Done,Done 只有管理员能打;默认 👍;发帖守则已写)、`#showcase` 论坛(默认 🔥;发帖守则已写);**Community**:`#general`、`#help` 论坛、`#feedback`、`#中文`;**Voice**:`Lounge`
- AutoMod:提及刷屏、可疑垃圾内容、常用敏感词(侮辱和诽谤、色情内容)、自定义「Block scam phrases」(free nitro、steam gift、discord.gift、airdrop 等),都是拦截消息
- `#welcome` 已发欢迎语(社区定位、各频道用途、网站链接、中文一句);`#rules` 已发 5 条中英对照规则(友善、意见要具体、围绕前端设计、只分享有权分享的内容、禁止刷屏)
- 还没做:新成员引导(Onboarding)、服务器头像;另有一个建服务器时自动生成的 30 天邀请 `EAGK6B326`,到期自动失效
