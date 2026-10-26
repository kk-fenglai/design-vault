import { itemText } from "./i18n";
import { absoluteUrl, coverImage } from "./seo";
import type { ItemSummary } from "./types";

type Announced = Pick<ItemSummary, "id" | "title" | "titleZh" | "description" | "descriptionZh" | "tags" | "tagsZh" | "cover" | "coverType">;

/**
 * 模板从草稿变成已发布时,往 Discord 的 #new-templates 频道发通知(DISCORD_WEBHOOK_URL,没配就不发)。
 * 每个模板一条;失败只记日志,不影响发布。调用方用 next/server 的 after() 在响应之后执行
 */
export async function announcePublished(items: Announced[]) {
  const webhook = process.env.DISCORD_WEBHOOK_URL;
  if (!webhook) return;
  for (const [i, item] of items.entries()) {
    // Discord Webhook 每 2 秒最多 5 条,批量发布时隔开一点
    if (i > 0) await new Promise((r) => setTimeout(r, 500));
    const en = itemText(item, "en");
    // 正文:英文简介 + 中文标题,没有的项不留空行
    const text = [en.description, item.titleZh !== item.title && item.titleZh].filter(Boolean).join("\n");
    const image = coverImage(item);
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          allowed_mentions: { parse: [] },
          embeds: [
            {
              title: `New template · ${en.title}`.slice(0, 256),
              url: absoluteUrl(`/t/${item.id}`),
              description: text.slice(0, 2000) || undefined,
              color: 0xb18cff,
              image: image ? { url: image } : undefined,
              footer: { text: "Design Vault" },
            },
          ],
        }),
      });
      if (!res.ok) console.error(`Discord 通知失败 ${item.id}: ${res.status}`);
    } catch (err) {
      console.error(`Discord 通知失败 ${item.id}`, err);
    }
  }
}
