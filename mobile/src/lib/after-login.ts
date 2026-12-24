/** The template a visitor came from to log in. Only an id travels between screens, never an address, so there is no way to be sent outside the app. */
export function itemParam(raw: unknown): string | null {
  return typeof raw === 'string' && /^[a-z0-9]{1,64}$/i.test(raw) ? raw : null;
}

export type AfterLogin = `/t/${string}` | '/onboarding' | '/';

/** Where a finished login goes: back to that template, else onboarding for someone who just signed up, else Home. */
export function afterLogin(item: string | null, signedUp: boolean): AfterLogin {
  if (item) return `/t/${item}`;
  return signedUp ? '/onboarding' : '/';
}
