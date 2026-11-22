/** What the sign-in endpoints return with client: "app"; the token is the same signed value as the website's dv_session cookie. */
export type Session = { token: string; expiresAt: string };

/** Reads a stored session; anything unreadable or past its expiry counts as signed out. */
export function parseSession(raw: string | null, now: number): Session | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as Partial<Session>;
    if (typeof value.token !== 'string' || !value.token || typeof value.expiresAt !== 'string') return null;
    const expires = Date.parse(value.expiresAt);
    return Number.isFinite(expires) && expires > now ? { token: value.token, expiresAt: value.expiresAt } : null;
  } catch {
    return null;
  }
}

export function serializeSession(session: Session): string {
  return JSON.stringify({ token: session.token, expiresAt: session.expiresAt });
}
