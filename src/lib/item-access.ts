import { isFreeItem } from "./site-config.ts";
import type { VaultItem } from "./types";

/** 判断能不能用一个模板,只需要访客的这两项;null 是没登录 */
export type Viewer = {
  unlockedAll: boolean;
  /** 用免费次数解锁的模板 */
  freeItemId: string | null;
};

/**
 * 能不能拿走这个模板的提示词、源码和下载。服务端放行和卡片上的锁都用它,两边不会说得不一样。
 * 免费样板对未登录访客也开放,并且不要求、不消耗免费解锁次数。
 */
export function canAccess(viewer: Viewer | null, itemId: string): boolean {
  return isFreeItem(itemId) || Boolean(viewer && (viewer.unlockedAll || viewer.freeItemId === itemId));
}

export type ItemForViewer =
  | (VaultItem & { locked: false })
  | (Omit<VaultItem, "prompt" | "source"> & { locked: true; hasPrompt: boolean; hasSource: boolean; sourceLang: string | null });

/** 详情接口给 App 的模板:能看就原样给;不能看就去掉提示词和源码,只说明有哪些内容(和 /t/[id] 页面同一规则) */
export function itemForViewer(item: VaultItem, canSee: boolean): ItemForViewer {
  if (canSee) return { ...item, locked: false };
  const { prompt, source, ...rest } = item;
  return { ...rest, locked: true, hasPrompt: Boolean(prompt), hasSource: Boolean(source), sourceLang: source?.lang ?? null };
}

/** 草稿只有站长能看,其余人一律当作不存在 */
export function isVisible(item: Pick<VaultItem, "status"> | null | undefined, admin: boolean): boolean {
  return Boolean(item && (item.status === "published" || admin));
}
