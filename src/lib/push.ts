// 只用带扩展名的相对导入:scripts/upload-template.mjs 在 Node 里直接导入本文件
import type postgres from "postgres";
import { sql as defaultSql } from "./db.ts";
import { itemText, type Locale } from "./i18n.ts";
import type { ItemSummary } from "./types.ts";

type Published = Pick<ItemSummary, "id" | "title" | "titleZh" | "description" | "descriptionZh">;
export type PushToken = { token: string; locale: Locale };
export type PushMessage = { to: string; title: string; body?: string; data: { id: string }; sound: "default" };

/** Expo 一次请求最多 100 条 */
export const BATCH = 100;
const TOKEN_RE = /^Expo(nent)?PushToken\[[A-Za-z0-9_-]{1,200}\]$/;

export function isExpoPushToken(value: unknown): value is string {
  return typeof value === "string" && TOKEN_RE.test(value);
}

/** 每个模板 × 每个令牌一条;标题、正文按令牌的语言,中文没填时退回英文 */
export function pushMessages(items: Published[], tokens: PushToken[]): PushMessage[] {
  return items.flatMap((item) =>
    tokens.map(({ token, locale }) => {
      const text = itemText(item, locale);
      const prefix = locale === "zh" ? "新模板" : "New template";
      return {
        to: token,
        title: `${prefix} · ${text.title}`.slice(0, 120),
        body: text.description.slice(0, 178) || undefined,
        data: { id: item.id },
        sound: "default",
      };
    }),
  );
}

type Ticket = { status: "ok" | "error"; details?: { error?: string } };

/** 分批发给 Expo(EXPO_PUSH_URL 可指向测试用的假服务器),返回回执是 DeviceNotRegistered(App 已删除或关了推送)的令牌;任何失败只记日志,不抛错 */
export async function sendPush(messages: PushMessage[], { url = process.env.EXPO_PUSH_URL || "https://exp.host/--/api/v2/push/send", timeoutMs = 10_000 } = {}) {
  const dead: string[] = [];
  for (let i = 0; i < messages.length; i += BATCH) {
    const batch = messages.slice(i, i + BATCH);
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { accept: "application/json", "content-type": "application/json" },
        body: JSON.stringify(batch),
        signal: AbortSignal.timeout(timeoutMs),
      });
      if (!res.ok) {
        console.error(`Expo 推送失败: ${res.status}`);
        continue;
      }
      const { data } = (await res.json()) as { data?: Ticket[] };
      data?.forEach((ticket, j) => {
        if (ticket.status === "error" && ticket.details?.error === "DeviceNotRegistered") dead.push(batch[j].to);
      });
    } catch (err) {
      console.error("Expo 推送失败", err);
    }
  }
  return [...new Set(dead)];
}

let warnedMissing = false;

/**
 * 模板从草稿变成已发布时给装了 App 的人推送(和 Discord 通知同一时机,调用方放在 after() 里)。
 * 生产库还没跑 db-init 时没有 push_tokens 表:跳过,同一进程只记一次日志。
 * 内页模板先不推:令牌没记 App 版本,旧版 App 点开会看到不认识的类型,新版普及后再放开
 */
export async function notifyPublished(all: (Published & Pick<ItemSummary, "scope">)[], sql: postgres.Sql = defaultSql) {
  const items = all.filter((i) => i.scope !== "inner");
  if (!items.length) return;
  try {
    const tokens = await sql<PushToken[]>`select token, locale from push_tokens`;
    if (!tokens.length) return;
    const dead = await sendPush(pushMessages(items, tokens));
    if (dead.length) await sql`delete from push_tokens where token in ${sql(dead)}`;
  } catch (err) {
    if ((err as { code?: string }).code === "42P01") {
      if (!warnedMissing) console.error("push_tokens 表不存在,跳过推送(运行 db-init 建表)");
      warnedMissing = true;
      return;
    }
    console.error("推送失败", err);
  }
}
