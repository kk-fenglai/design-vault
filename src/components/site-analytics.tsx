"use client";

import { Analytics, type BeforeSend } from "@vercel/analytics/next";
import { withoutInvite } from "@/lib/analytics-url";

const stripInvite: BeforeSend = (event) => ({ ...event, url: withoutInvite(event.url) });

/** beforeSend 是函数,服务端布局不能直接传,所以包一层客户端组件。隐私说明写了统计不收集邀请码 */
export function SiteAnalytics() {
  return <Analytics beforeSend={stripInvite} />;
}
