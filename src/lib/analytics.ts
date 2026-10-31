"use client";

import { track } from "@vercel/analytics";

type EventProps = Record<string, string | number | boolean | null>;

/**
 * Vercel Web Analytics 自定义事件。只传模板 id、界面语言、工具名,
 * 不要传邮箱、提示词、源码或邀请码。统计失败不能影响点击本身。
 */
export function trackEvent(name: string, properties?: EventProps) {
  try {
    track(name, properties);
  } catch {
    // 开发环境下在服务端调用会抛错;这些事件都从点击处理里发出,这里只是兜底
  }
}
