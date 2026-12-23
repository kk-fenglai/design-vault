// 只用带扩展名的相对导入:scripts/upload-template.mjs 在 Node 里直接导入本文件
import type { ItemSummary, Status } from "./types.ts";

type Dated = Pick<ItemSummary, "createdAt" | "publishedAt">;

/** 访客看到的「收录时间」,也是「最新」的排序依据 */
export const addedAt = (item: Dated) => item.publishedAt ?? item.createdAt;

export const byNewest = (a: Dated, b: Dated) => addedAt(b).localeCompare(addedAt(a));

/**
 * 改发布状态的唯一入口。返回 true 表示第一次发布,只有这时才发「新模板」通知。
 * 要在锁住该行的事务里调用(updateItem / updateItems 的 patch),并发发布才只有一次返回 true。
 * 旧数据没有 publishedAt:正在发布的,或有浏览数的草稿(草稿不计浏览),都算以前发布过,时间按 createdAt
 */
export function setStatus(item: Dated & Pick<ItemSummary, "status"> & { views?: number }, status: Status, now = new Date()): boolean {
  if (!item.publishedAt && (item.status === "published" || item.views)) item.publishedAt = item.createdAt;
  item.status = status;
  if (status === "draft" || item.publishedAt) return false;
  item.publishedAt = now.toISOString();
  return true;
}
