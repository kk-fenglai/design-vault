# 用 Docker 运行

镜像只包含应用本身。数据库(Neon)和文件(R2)仍然在云上,通过环境变量连接,所以容器可以随时删掉重建,不丢数据。正式站点仍在 Vercel(见 `docs/deploy-vercel.md`),这份文档用于在自己的服务器上跑一份。

## 文件

| 文件 | 作用 |
| --- | --- |
| `Dockerfile` | 三段构建:装依赖 → `pnpm build` → 只带运行文件的镜像(约 340 MB,以 `node` 用户运行) |
| `.dockerignore` | 不进镜像的文件:`node_modules`、`.next`、`.env*`、`storage`、`template-inbox` 等 |
| `compose.yaml` | 一个 `web` 服务,读同目录的 `.env.local`,端口只绑 `127.0.0.1:3000` |
| `next.config.ts` | `NEXT_OUTPUT=standalone` 时输出自带依赖的精简服务器。只有 Dockerfile 设这个变量,Vercel 和本地 `pnpm dev` / `pnpm start` 不受影响 |

## 运行

1. 在项目目录放一份 `.env.local`,变量和 `docs/deploy-vercel.md` 的「环境变量」一节相同。这个文件不进 Git,也不进镜像。
2. 再加一行 `SITE_URL=<对外访问的地址>`(Vercel 上由平台自动提供,自己的服务器要手动填),否则 canonical、sitemap、分享图里的地址会是 `localhost`。
3. 启动:

   ```bash
   docker compose up -d --build
   docker compose ps        # STATUS 里出现 healthy 才算起来
   docker compose logs -f web
   ```

4. 更新代码后重新执行 `docker compose up -d --build`。

第一次连一个空数据库时先建表:`node --env-file=.env.local scripts/db-init.mjs`(在容器外执行,需要本机有 Node 和 `pnpm install` 过)。

## 注意

- 构建时不需要任何密钥,所有密钥只在运行时由 `.env.local` 传入。不要用 `--build-arg` 传密钥,它会留在镜像历史里。
- 端口只绑本机。要对外提供访问,在前面加反向代理(Caddy / Nginx)做 HTTPS,不要把 `3000` 直接开到公网。
- 前面的服务器必须覆盖访客自己带来的 `X-Forwarded-For`,否则按网络地址的锁可以被伪造。写法见 [deploy.md](deploy.md) 第 4 节。
- 用 `dev` 库和开发桶的 `.env.local` 时,这份容器和 `vercel deploy` 的预览环境共用同一份数据,不影响线上。
- 在 2 vCPU / 4 GB 的机器上编译约 90 秒,运行时占内存约 80 MB。
