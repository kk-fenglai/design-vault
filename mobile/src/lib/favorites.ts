import type { ItemSummary } from '@site/types';

/** A saved template keeps its own copy of the card data so the Saved tab works with no network. */
export type SavedEntry = { item: ItemSummary; savedAt: string };

/** Newest first, one entry per template id; drops anything that is not a saved entry. */
export function parseSaved(raw: string | null): SavedEntry[] {
  if (!raw) return [];
  try {
    const list = JSON.parse(raw) as unknown;
    if (!Array.isArray(list)) return [];
    const seen = new Set<string>();
    return list.filter((e): e is SavedEntry => {
      const id = (e as SavedEntry | null)?.item?.id;
      if (typeof id !== 'string' || seen.has(id)) return false;
      seen.add(id);
      return true;
    });
  } catch {
    return [];
  }
}

export function isSaved(list: SavedEntry[], id: string): boolean {
  return list.some((e) => e.item.id === id);
}

export function toggleSaved(list: SavedEntry[], item: ItemSummary, now: string): SavedEntry[] {
  return isSaved(list, item.id) ? list.filter((e) => e.item.id !== item.id) : [{ item, savedAt: now }, ...list];
}

/** Card data for the Saved tab: the fresh list's copy when there is one, else the copy kept at save time. */
export function savedItems(list: SavedEntry[], fresh: ItemSummary[]): ItemSummary[] {
  const byId = new Map(fresh.map((i) => [i.id, i]));
  return list.map((e) => byId.get(e.item.id) ?? e.item);
}

/**
 * Saved templates the server no longer lists. Only a list just loaded from the server can say so:
 * offline (or before the list arrives) nothing counts as taken down.
 */
export function takenDownIds(list: SavedEntry[], fresh: ItemSummary[] | null): Set<string> {
  if (!fresh) return new Set();
  const listed = new Set(fresh.map((i) => i.id));
  return new Set(list.map((e) => e.item.id).filter((id) => !listed.has(id)));
}

export function parseStringList(raw: string | null): string[] {
  try {
    const list = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(list) ? [...new Set(list.filter((x): x is string => typeof x === 'string'))] : [];
  } catch {
    return [];
  }
}
