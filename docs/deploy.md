# 部署到云服务器(VPS)

适用于阿里云 / 腾讯云等 Linux 服务器(Ubuntu 22.04+ 示例)。数据用文件存储,不需要数据库。

## 1. 环境变量

在项目根目录创建 `.env.production`(不要提交到 git):

| 变量 | 必填 | 说明 |
|---|---|---|
| `ADMIN_PASSWORD` | 是 | 站长登录密码,用长随机串 |
| `SESSION_SECRET` | 是 | 会话签名密钥,`openssl rand -hex 32` 生成;修改后所有登录失效 |
| `STORAGE_DIR` | 建议 | 模板存储目录,默认 `./storage`;建议 `/var/lib/design-vault`,和代码分开 |
| `SITE_URL` | 建议 | 站点对外地址,如 `https://vault.example.com`,用于分享卡片(OG) |

```bash
ADMIN_PASSWORD=请换成你的长密码
SESSION_SECRET=粘贴 openssl rand -hex 32 的输出
STORAGE_DIR=/var/lib/design-vault
SITE_URL=https://vault.example.com
```

## 2. 安装与构建

```bash
# Node 22
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs nginx
sudo npm i -g pnpm pm2

# 代码
git clone <你的仓库> /opt/design-vault && cd /opt/design-vault
pnpm install
pnpm build

# 存储目录
sudo mkdir -p /var/lib/design-vault && sudo chown $USER /var/lib/design-vault
```

国内服务器拉 npm 包慢的话:`pnpm config set registry https://registry.npmmirror.com`。

## 3. 用 pm2 守护进程

```bash
pm2 start "pnpm start -p 3000" --name design-vault
pm2 save && pm2 startup   # 按提示执行输出的命令,开机自启
```

`next start` 会自动读取 `.env.production`。更新代码:`git pull && pnpm install && pnpm build && pm2 restart design-vault`。

## 4. nginx 反向代理

`/etc/nginx/sites-available/design-vault`:

```nginx
server {
    listen 80;
    server_name vault.example.com;

    # 上传上限与应用一致(100MB)
    client_max_body_size 100m;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $remote_addr;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/design-vault /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

> **`X-Forwarded-For` 必须由最前面的服务器覆盖,不能追加。** 登录失败锁定、发码上限和注册名额都按这个头里的第一个地址算。nginx 写 `$remote_addr`,不要写 `$proxy_add_x_forwarded_for`:它把真实地址追加在访客自己带来的值后面,按网络地址的锁就可以被伪造。Caddy 的 `reverse_proxy` 默认会覆盖。不要让 3000 端口直接暴露到公网(安全组只开 80/443)。
>
> 前提:这份示例是 nginx 直接面对访客。前面再加 CDN 或负载均衡时,`$remote_addr` 会变成那一层的地址,所有访客会共用一把锁,要另外配置。

### 让 nginx 直接托管模板文件(模板多了以后建议开)

`/files/<id>/…` 默认由 Node 返回。模板一多,预览页、封面、图片全走 Node 会占用应用进程;交给 nginx 直接读磁盘更快,并且自带 ETag、Range 和 gzip。在上面的 `server { … }` 外面加两个 `map`,里面加一个 `location /files/`(放在 `location /` 前面),缓存和安全头和应用里的规则保持一致:

```nginx
# server 块外面
map $uri $dv_files_cache {
    ~*\.html?$          "no-cache";                                 # 预览页:每次用 ETag 确认,替换后立刻生效
    ~*/cover-[^/]+$     "public, max-age=31536000, immutable";      # 封面:每次上传都换文件名,可缓存一年
    default             "public, max-age=3600, stale-while-revalidate=86400";
}
map $uri $dv_files_csp {
    ~*\.html?$  "sandbox allow-scripts allow-forms allow-popups allow-modals allow-pointer-lock";
    default     "";                                                 # 空值时 nginx 不发这个头
}

# server 块里面
location /files/ {
    alias /var/lib/design-vault/items/;      # = STORAGE_DIR/items/,结尾的 / 不能少
    add_header Cache-Control $dv_files_cache always;
    add_header Content-Security-Policy $dv_files_csp always;   # 上传的页面必须带沙箱,拿不到站长 cookie
    add_header Access-Control-Allow-Origin "*" always;
}

gzip on;
gzip_types text/css application/javascript application/json image/svg+xml;
```

注意:只暴露 `items/`。`content/`(提示词和源码,含草稿)、`db.json`、`views.json` 不能放进任何 `location`。

## 5. HTTPS

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d vault.example.com
```

登录 cookie 在生产环境带 `Secure`,**必须走 HTTPS**,否则无法登录。

## 6. 备案

服务器在中国大陆时,域名需要先完成 ICP 备案才能用 80/443 访问。备案期间可先用香港或海外服务器。

## 7. 备份

所有模板都在 `STORAGE_DIR` 里(`db.json` 元数据、`content/` 提示词和源码、`views.json` 浏览数、`items/` 上传文件),每天打包一次即可:

```bash
# crontab -e
0 3 * * * tar czf /var/backups/design-vault-$(date +\%F).tgz -C /var/lib design-vault && find /var/backups -name 'design-vault-*.tgz' -mtime +14 -delete
```

## 8. 背景视频

`src/lib/site-config.ts` 的 `backgroundVideo` 目前是主题提示词自带的第三方外链。换成你自己有版权的视频时,先压缩到 1–2MB 并生成首帧图(本机装好 ffmpeg 后):

```bash
# 1080p、无声、H.264,码率控制在 1–2MB / 10 秒左右
ffmpeg -i 原视频.mp4 -an -vf "scale=-2:1080,fps=24" -c:v libx264 -preset slow -crf 30 -movflags +faststart public/bg.mp4
# 首帧图,视频加载前先显示它
ffmpeg -i public/bg.mp4 -frames:v 1 -vf "scale=-2:1080" -q:v 80 public/bg-poster.webp
```

然后把 `backgroundVideo` 改成 `"/bg.mp4"`、`backgroundPoster` 改成 `"/bg-poster.webp"`。背景组件会先显示首帧图,页面空闲后才加载视频,能播放了再淡入;手机、省流量模式、减少动态效果时不加载视频。

## 9. 上线前检查

- [ ] `src/lib/site-config.ts`:站名、页脚文案、社交链接改成你自己的
- [ ] 背景视频换成你有版权的文件(放进 `public/`,改 `backgroundVideo`),当前是主题提示词自带的第三方外链
- [ ] `ADMIN_PASSWORD`、`SESSION_SECRET` 已设置且足够长
- [ ] HTTPS 生效,能正常登录
- [ ] 备份任务已配置
