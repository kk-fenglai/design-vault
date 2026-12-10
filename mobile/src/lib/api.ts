import type { ItemForViewer } from '@site/item-access';
import { fileUrl, type ItemSummary } from '@site/types';

import type { Locale } from './i18n';
import type { Session } from './session';

export const API_BASE = (process.env.EXPO_PUBLIC_API_BASE || 'https://design-vault-chi.vercel.app').replace(/\/+$/, '');

/** Public website address, used for share links even when the API points at a local proxy. */
export const SITE_URL = 'https://design-vault-chi.vercel.app';

/** A phone on a network that cannot reach the API would otherwise wait on iOS's 60 s default before showing anything. */
const TIMEOUT_MS = 15_000;

export class ApiError extends Error {
  constructor(
    readonly status: number,
    /** The server's error text, already in the app's language (sent as x-lang). */
    readonly serverMessage: string | null = null,
  ) {
    super(serverMessage ?? `HTTP ${status}`);
  }
}

/** GET /api/account */
export type Account = {
  email: string;
  inviteCode: string;
  invited: number;
  unlockedAll: boolean;
  freeItemId: string | null;
  marketing: boolean;
  hasPassword: boolean;
  isAdmin: boolean;
  createdAt: string | null;
};

/** Set by the session and locale providers; every request carries both. */
const context: { token: string | null; lang: Locale } = { token: null, lang: 'en' };

export function setApiToken(token: string | null) {
  context.token = token;
}

export function setApiLang(lang: Locale) {
  context.lang = lang;
}

async function request<T>(path: string, init: { method?: string; body?: unknown } = {}): Promise<T> {
  const headers: Record<string, string> = { accept: 'application/json', 'x-lang': context.lang };
  if (context.token) headers.authorization = `Bearer ${context.token}`;
  if (init.body !== undefined) headers['content-type'] = 'application/json';
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      method: init.method ?? 'GET',
      headers,
      body: init.body === undefined ? undefined : JSON.stringify(init.body),
      signal: abort.signal,
      // Sign-in responses also set the website's session cookie; the app authenticates by token only, so logging out really logs out.
      credentials: 'omit',
    });
    const data = (await res.json().catch(() => null)) as (T & { error?: unknown }) | null;
    if (!res.ok) throw new ApiError(res.status, typeof data?.error === 'string' ? data.error : null);
    return data as T;
  } finally {
    clearTimeout(timer);
  }
}

export function fetchItems(): Promise<ItemSummary[]> {
  // The server leaves inner pages out unless asked, so builds that predate them never see one.
  return request<ItemSummary[]>('/api/items?scopes=inner');
}

export function fetchItem(id: string): Promise<ItemForViewer> {
  return request<ItemForViewer>(`/api/items/${encodeURIComponent(id)}`);
}

export function countView(id: string): Promise<unknown> {
  return request(`/api/items/${encodeURIComponent(id)}/view`, { method: 'POST' });
}

export function sendCode(email: string): Promise<unknown> {
  return request('/api/auth/code', { method: 'POST', body: { email } });
}

export function verifyCode(body: { email: string; code: string; invite?: string; marketing?: boolean; password?: string }): Promise<Session & { isNew: boolean }> {
  return request('/api/auth/verify', { method: 'POST', body: { ...body, client: 'app' } });
}

export function passwordLogin(email: string, password: string): Promise<Session & { isAdmin: boolean }> {
  return request('/api/auth/login', { method: 'POST', body: { email, password, client: 'app' } });
}

export function fetchAccount(): Promise<Account> {
  return request<Account>('/api/account');
}

export function updateAccount(change: { marketing: boolean } | { password: string }): Promise<unknown> {
  return request('/api/account', { method: 'PATCH', body: change });
}

export function deleteAccount(): Promise<unknown> {
  return request('/api/account', { method: 'DELETE' });
}

export function unlockItem(itemId: string): Promise<unknown> {
  return request('/api/unlock', { method: 'POST', body: { itemId } });
}

export function registerPush(token: string, locale: Locale): Promise<unknown> {
  return request('/api/push', { method: 'POST', body: { token, locale } });
}

export function unregisterPush(token: string): Promise<unknown> {
  return request('/api/push', { method: 'DELETE', body: { token } });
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

export function inviteUrl(code: string): string {
  return `${SITE_URL}/?ref=${code}`;
}
