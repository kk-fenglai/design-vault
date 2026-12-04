import type { ItemSummary } from '@site/types';
import { Image } from 'expo-image';

import { toast } from '@/components/toast';
import { coverUrl } from '@/lib/api';
import { isSaved, parseSaved, parseStringList, toggleSaved } from '@/lib/favorites';
import { KEYS } from '@/lib/storage';
import { stored } from '@/lib/stored';

/** Saved templates live on the phone only (Appendix E): no account, works offline. */
export const savedStore = stored(KEYS.saved, parseSaved);

/** Categories picked during onboarding; Home's Featured sort puts them first. */
export const interestsStore = stored(KEYS.interests, parseStringList);

export function useIsSaved(id: string): boolean {
  return isSaved(savedStore.useValue(), id);
}

export function toggleSave(item: ItemSummary, messages: { saved: string; removed: string }) {
  const before = savedStore.get();
  const wasSaved = isSaved(before, item.id);
  savedStore.set(toggleSaved(before, item, new Date().toISOString()));
  if (!wasSaved) {
    // Keep the cover on disk so the Saved tab shows it offline.
    const uri = coverUrl(item);
    if (uri) Image.prefetch(uri, 'disk').catch(() => {});
  }
  toast(wasSaved ? messages.removed : messages.saved);
}
