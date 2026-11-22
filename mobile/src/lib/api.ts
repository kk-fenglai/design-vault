import type { ItemForViewer } from '@site/item-access';
import { fileUrl, type ItemSummary } from '@site/types';

export const API_BASE = (process.env.EXPO_PUBLIC_API_BASE || 'https://design-vault-chi.vercel.app').replace(/\/+$/, '');

/** Public website address, used for share links even when the API points at a local proxy. */
export const SITE_URL = 'https://design-vault-chi.vercel.app';

export class ApiError extends Error {
  constructor(readonly status: number) {
    super(`HTTP ${status}`);
  }
}

async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, { headers: { accept: 'application/json' } });
  if (!res.ok) throw new ApiError(res.status);
  return (await res.json()) as T;
}

export function fetchItems(): Promise<ItemSummary[]> {
  return getJson<ItemSummary[]>('/api/items');
}

export function fetchItem(id: string): Promise<ItemForViewer> {
  return getJson<ItemForViewer>(`/api/items/${encodeURIComponent(id)}`);
}

/** Video covers are not shown yet; every live template has an image cover today. */
export function coverUrl(item: Pick<ItemSummary, 'id' | 'cover' | 'coverType'>): string | null {
  return item.cover && item.coverType !== 'video' ? API_BASE + fileUrl(item.id, item.cover) : null;
}

export function previewUrl(item: Pick<ItemSummary, 'id' | 'entry'>): string | null {
  return item.entry ? API_BASE + fileUrl(item.id, item.entry) : null;
}

export function shareUrl(id: string): string {
  return `${SITE_URL}/t/${id}`;
}
