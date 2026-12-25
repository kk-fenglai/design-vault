import type { ItemForViewer } from '@site/item-access';
import type { ItemSummary } from '@site/types';

import { fileUrl } from '../../../src/lib/types.ts';

import type { SignupCheck } from './code-request';
import type { Locale } from './i18n';
import { isItem, isItemList } from './items-data.ts';
import type { Session } from './session';

const LIVE_SITE = 'https://design-vault-chi.vercel.app';

export const API_BASE = (process.env.EXPO_PUBLIC_API_BASE || LIVE_SITE).replace(/\/+$/, '');

/** Public website address, used for links even when the API points at a local proxy. Not exported: screens open its pages through sitePage(). */
const SITE_URL = (process.env.EXPO_PUBLIC_SITE_URL || LIVE_SITE).replace(/\/+$/, '');

/** A phone on a network that cannot reach the API would otherwise wait on iOS's 60 s default before showing anything. */
const TIMEOUT_MS = 15_000;

export type Failure =
  /** The server answered and said no. message is its own text, already in the app's language (sent as x-lang). */
  | {
      kind: 'refused';
      status: number;
      message: string | null;
      /** The name of the error (ErrorKey in src/lib/i18n.ts), or null when the website is older than this field. */
      code: string | null;
    }
  /** No usable answer: offline, timed out, cut off half way, or something that is not our JSON (a Wi-Fi login page). */
  | { kind: 'unreachable' }
  /** The server no longer accepts the token this request carried; onSessionEnded has already been told. */
  | { kind: 'signedOut' };

/** Requests never throw: data can only be read after checking ok, and eslint.config.js rejects a call whose result is dropped. */
export type Result<T> = { ok: true; data: T } | { ok: false; failure: Failure };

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

let sessionEnded: (token: string) => void = () => {};

/** Called with the token the server refused, so a late answer to an old login cannot end a newer one. */
export function onSessionEnded(handler: (token: string) => void) {
  sessionEnded = handler;
}

type RequestInit = {
  method?: string;
  body?: unknown;
  /** Signing in is never done as the current user, so its 401 (wrong password) says nothing about the session. */
  anonymous?: boolean;
};

async function request<T>(path: string, valid: (data: unknown) => data is T, init: RequestInit = {}): Promise<Result<T>> {
  const token = init.anonymous ? null : context.token;
  const headers: Record<string, string> = { accept: 'application/json', 'x-lang': context.lang };
  if (token) headers.authorization = `Bearer ${token}`;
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
    if (res.ok) {
      // expo/fetch resolves once the headers are in, so a dropped connection first shows up here.
      const data: unknown = await res.json();
      return valid(data) ? { ok: true, data } : { ok: false, failure: { kind: 'unreachable' } };
    }
    if (res.status === 401 && token) {
      sessionEnded(token);
      return { ok: false, failure: { kind: 'signedOut' } };
    }
    const body: unknown = await res.json().catch(() => null);
    const text = (key: string) => (isObject(body) && typeof body[key] === 'string' ? body[key] : null);
    return { ok: false, failure: { kind: 'refused', status: res.status, message: text('error'), code: text('code') } };
  } catch {
    return { ok: false, failure: { kind: 'unreachable' } };
  } finally {
    clearTimeout(timer);
  }
}

const isObject = (data: unknown): data is Record<string, unknown> => typeof data === 'object' && data !== null && !Array.isArray(data);

export function isAccount(data: unknown): data is Account {
  return isObject(data) && typeof data.email === 'string' && typeof data.inviteCode === 'string';
}

function isSession(data: unknown): data is Session {
  return isObject(data) && typeof data.token === 'string' && typeof data.expiresAt === 'string';
}

export function fetchItems(): Promise<Result<ItemSummary[]>> {
  // The server leaves inner pages out unless asked, so builds that predate them never see one.
  return request('/api/items?scopes=inner', isItemList);
}

export function fetchItem(id: string): Promise<Result<ItemForViewer>> {
  return request(`/api/items/${encodeURIComponent(id)}`, (data): data is ItemForViewer => isItem(data) && 'locked' in data);
}

export function countView(id: string): Promise<Result<object>> {
  return request(`/api/items/${encodeURIComponent(id)}/view`, isObject, { method: 'POST' });
}

/** signup makes the server check the sign-up limit and the invite code before anything is sent. */
export function sendCode(email: string, signup?: SignupCheck): Promise<Result<object>> {
  return request('/api/auth/code', isObject, { method: 'POST', body: signup ? { email, mode: 'signup', ...signup } : { email }, anonymous: true });
}

export function verifyCode(body: { email: string; code: string; invite?: string; marketing?: boolean; password?: string }): Promise<Result<Session & { isNew: boolean }>> {
  const valid = (data: unknown): data is Session & { isNew: boolean } => isSession(data) && 'isNew' in data;
  return request('/api/auth/verify', valid, { method: 'POST', body: { ...body, client: 'app' }, anonymous: true });
}

export function passwordLogin(email: string, password: string): Promise<Result<Session>> {
  return request('/api/auth/login', isSession, { method: 'POST', body: { email, password, client: 'app' }, anonymous: true });
}

export function fetchAccount(): Promise<Result<Account>> {
  return request('/api/account', isAccount);
}

export function updateAccount(change: { marketing: boolean } | { password: string }): Promise<Result<object>> {
  return request('/api/account', isObject, { method: 'PATCH', body: change });
}

export function deleteAccount(): Promise<Result<object>> {
  return request('/api/account', isObject, { method: 'DELETE' });
}

export function unlockItem(itemId: string): Promise<Result<object>> {
  return request('/api/unlock', isObject, { method: 'POST', body: { itemId } });
}

export function registerPush(token: string, locale: Locale): Promise<Result<object>> {
  return request('/api/push', isObject, { method: 'POST', body: { token, locale } });
}

export function unregisterPush(token: string): Promise<Result<object>> {
  return request('/api/push', isObject, { method: 'DELETE', body: { token } });
}

/** Video covers are not shown yet; every live template has an image cover today. */
export function coverUrl(item: Pick<ItemSummary, 'id' | 'cover' | 'coverType'>): string | null {
  return item.cover && item.coverType !== 'video' ? API_BASE + fileUrl(item.id, item.cover) : null;
}

export function previewUrl(item: Pick<ItemSummary, 'id' | 'entry'>): string | null {
  return item.entry ? API_BASE + fileUrl(item.id, item.entry) : null;
}

/** A website page opened from the app. Without lang the website would guess from the phone, which can differ from the app's own setting. */
export function sitePage(path: '/explore' | '/privacy' | '/terms', locale: Locale, section?: 'license-exceptions'): string {
  return `${SITE_URL}${path}?lang=${locale}${section ? `#${section}` : ''}`;
}

export function shareUrl(id: string): string {
  return `${SITE_URL}/t/${id}`;
}

export function inviteUrl(code: string): string {
  return `${SITE_URL}/?ref=${code}`;
}
