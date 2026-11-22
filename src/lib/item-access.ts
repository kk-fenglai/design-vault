import type { VaultItem } from "./types";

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
