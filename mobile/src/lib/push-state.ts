/** null until the user answers the New tab card or flips the Profile switch. */
export type PushPref = 'on' | 'off' | null;

/** What the phone says. "unasked": the system can still show its own prompt; after a refusal only the phone's settings help. */
export type Permission = 'allowed' | 'denied' | 'unasked';

/** The switch says On only when alerts can arrive: the user wants them and the phone allows them. A permission not read yet is not a yes. */
export function alertsOn(pref: PushPref, permission: Permission | null): boolean {
  return pref === 'on' && permission === 'allowed';
}
