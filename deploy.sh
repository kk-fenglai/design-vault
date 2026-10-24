#!/usr/bin/env bash
# 服务器上更新网站:拉最新代码 → 装依赖 → 编译 → 重启
# 用法:cd /opt/design-vault && ./deploy.sh
set -euo pipefail
cd "$(dirname "$0")"

git pull --ff-only
pnpm install --frozen-lockfile
pnpm build

# 第一次运行时创建 pm2 进程,之后只重启
if pm2 describe design-vault >/dev/null 2>&1; then
  pm2 restart design-vault --update-env
else
  pm2 start "pnpm start -p 3000" --name design-vault
fi
pm2 save
