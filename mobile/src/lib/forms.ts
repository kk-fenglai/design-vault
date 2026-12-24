// Relative with the extension (not @site/) so node --test can load it too; Metro and tsc resolve it the same way.
import { PASSWORD_MAX, PASSWORD_MIN, validPassword } from '../../../src/lib/password-rules.ts';

export { PASSWORD_MAX, PASSWORD_MIN, validPassword };

export function validEmail(email: string): boolean {
  return /^\S+@\S+\.\S+$/.test(email.trim());
}

export type Strength = 0 | 1 | 2 | 3 | 4;

/** Segments lit on the four-part meter: 1 while too short, then +1 each for 10+ characters, 14+ characters, and letters mixed with other characters. */
export function passwordStrength(password: string): Strength {
  if (!password) return 0;
  if (password.length < PASSWORD_MIN) return 1;
  const mixed = /[^a-zA-Z]/.test(password) && /[a-zA-Z]/.test(password);
  return (1 + Number(password.length >= 10) + Number(password.length >= 14) + Number(mixed)) as Strength;
}

export const CODE_LENGTH = 6;

export function cleanCode(input: string): string {
  return input.replace(/\D/g, '').slice(0, CODE_LENGTH);
}

/** The app hands out whole invite links, so that is what friends paste: take the code out, and leave anything else as typed. */
export function inviteFrom(input: string): string {
  const linked = /[?&]ref=([a-z0-9]{8})(?![a-z0-9])/i.exec(input)?.[1];
  return (linked ?? input.trim()).toUpperCase();
}
