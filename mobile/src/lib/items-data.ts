import type { ItemSummary } from '@site/types';

/** The fields lists sort, filter and label by; without them a screen would throw while rendering. */
const TEXT_FIELDS = ['id', 'title', 'scope', 'category', 'createdAt'] as const;

export function isItem(data: unknown): data is ItemSummary {
  return typeof data === 'object' && data !== null && TEXT_FIELDS.every((key) => typeof (data as Record<string, unknown>)[key] === 'string');
}

export function isItemList(data: unknown): data is ItemSummary[] {
  return Array.isArray(data) && data.every(isItem);
}

/** Older builds could store "null" here when a download was cut off; anything that is not a list counts as no cache. */
export function parseItemList(raw: string | null): ItemSummary[] | null {
  try {
    const data: unknown = raw ? JSON.parse(raw) : null;
    return isItemList(data) ? data : null;
  } catch {
    return null;
  }
}
