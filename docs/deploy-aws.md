# 部署到 AWS Lightsail

> **后续方案,当前未使用。** 2026-10-25 起线上用 Vercel + Neon + Cloudflare R2(见 [deploy-vercel.md](deploy-vercel.md))。存储已改为 Postgres + S3 接口,下面「模板数据写在服务器硬盘」的说法和 `STORAGE_DIR` 已过时;切换步骤见 deploy-vercel.md 最后一节。

访客主要在欧洲和北美。这里只写 AWS 特有的步骤;装 Node、pm2、Nginx、HTTPS、备份的通用步骤看 [deploy.md](deploy.md)。

为什么用 Lightsail 而不是 Amplify / Lambda:模板数据写在服务器硬盘的 `STORAGE_DIR` 里,无服务器托管重启会丢文件。要用那些服务得先把存储改成 S3。

## 1. 创建服务器(AWS 控制台,自己操作)

1. 打开 https://lightsail.aws.amazon.com → **Create instance**
2. 地区:**Virginia (us-east-1)**。北美延迟低,欧洲约 80–90ms;以后欧洲访客多了再加 CloudFront
3. 平台 Linux/Unix → 只选系统 **Ubuntu 24.04 LTS**
4. SSH 密钥:新建一个,下载 `.pem` 存好(丢了就登录不了)
5. 套餐:**2 GB 内存**(约 12 美元/月)。1 GB 编译 Next.js 会内存不足
6. 名字 `design-vault` → Create

## 2. 固定 IP 和防火墙

- **Networking → Create static IP**,绑到 `design-vault`(绑定时免费)
- 实例 **Networking → IPv4 Firewall**:只保留 SSH 22、HTTP 80,再加 HTTPS 443。不要开 3000
- 建议把 SSH 22 限制为自己的 IP(Restrict to IP address)

## 3. 登录并加交换空间

```bash
ssh -i design-vault.pem ubuntu@<固定 IP>

# 2 GB 内存编译时偶尔会吃紧,加 2 GB swap 兜底
sudo fallocate -l 2G /swapfile && sudo chmod 600 /swapfile
sudo mkswap /swapfile && sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
```

## 4. 拉代码(私有仓库)

```bash
# 在服务器上生成部署密钥,把公钥加到 GitHub 仓库 Settings → Deploy keys(只读)
ssh-keygen -t ed25519 -C design-vault-server -f ~/.ssh/id_ed25519 -N ""
cat ~/.ssh/id_ed25519.pub

sudo mkdir -p /opt/design-vault && sudo chown ubuntu /opt/design-vault
git clone git@github.com:kk-fenglai/design-vault.git /opt/design-vault
```

然后按 deploy.md 第 1–3 节:装 Node 22 / pnpm / pm2 / nginx,写 `.env.production`(`STORAGE_DIR=/var/lib/design-vault`)。之后每次更新:

```bash
cd /opt/design-vault && ./deploy.sh
```

## 5. 搬运已有模板

在自己电脑上(Git Bash):

```bash
cd ~/OneDrive/Desktop/front_end/design-vault
tar czf storage.tgz storage
scp -i design-vault.pem storage.tgz ubuntu@<固定 IP>:/tmp/
rm storage.tgz
```

服务器上:

```bash
sudo mkdir -p /var/lib/design-vault && sudo chown ubuntu /var/lib/design-vault
tar xzf /tmp/storage.tgz -C /tmp && cp -r /tmp/storage/. /var/lib/design-vault/
rm -rf /tmp/storage /tmp/storage.tgz
pm2 restart design-vault
```

## 6. Nginx、域名、HTTPS

- Nginx 配置照 deploy.md 第 4 节,**包括「让 nginx 直接托管模板文件」**,封面和预览不经过 Node,切换更快
- 前面的服务器必须覆盖访客自己带来的 `X-Forwarded-For`,否则按网络地址的锁可以被伪造。说明和前提见 deploy.md 第 4 节
- 买好域名后加一条 A 记录指向固定 IP,再按 deploy.md 第 5 节跑 certbot
- 没有域名之前可以用 `http://<固定 IP>` 浏览前台,但**后台登不进去**:登录 cookie 带 Secure,只在 HTTPS 下生效

## 7. 备份

- 实例 **Snapshots → Enable automatic snapshots**(每天一次,保留 7 天,按 GB 计费,很便宜)
- 再加一份异地备份到 S3:建一个私有桶 `design-vault-backup-<随机后缀>`,建一个只能写这个桶的 IAM 用户,服务器上 `sudo apt install -y awscli && aws configure`,crontab 加:

```bash
0 3 * * * tar czf /tmp/dv.tgz -C /var/lib design-vault && aws s3 cp /tmp/dv.tgz s3://<桶名>/design-vault-$(date +\%F).tgz && rm /tmp/dv.tgz
```

  桶上设生命周期规则,30 天后删除旧备份。

## 8. 以后再加

- **CloudFront**:欧洲访客多了以后,给 `/files/*` 加 CDN 缓存
- **S3 存储**:想随时换服务器、或者要多台服务器时,把 `STORAGE_DIR` 的读写改成 S3

## 费用(每月约)

| 项目 | 费用 |
|---|---|
| Lightsail 2 GB(含 3 TB 流量、固定 IP) | 12 美元 |
| 自动快照 | 1–2 美元 |
| S3 备份 | 不到 0.1 美元 |
| 域名 | 每年 10–15 美元 |
