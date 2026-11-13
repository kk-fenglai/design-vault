import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Docker 构建时(Dockerfile 里设 NEXT_OUTPUT=standalone)输出自带依赖的精简服务器;Vercel 和本地不受影响
  output: process.env.NEXT_OUTPUT === "standalone" ? "standalone" : undefined,
};

export default nextConfig;
