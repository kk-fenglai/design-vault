import type { ErrorKey } from '@site/i18n';

// With the extension (not @site/) so node --test can load it too.
import { canReuseCode, CODE_TTL_S, RESEND_COOLDOWN_S, type SentCode } from '../../../src/lib/login-code.ts';
import type { Failure, Result } from './api';

const refusedWith = (failure: Failure, ...codes: ErrorKey[]) => failure.kind === 'refused' && codes.some((code) => code === failure.code);
const plain = (email: string) => email.trim().toLowerCase();

/** Fields of POST /api/auth/code that make the server check the sign-up first; haveCode checks without sending. */
export type SignupCheck = { invite?: string; haveCode?: boolean };

/** What the code page needs to know. An earlier code is one that was sent before this request and still works for usableForMs. */
export type CodeReady = { resendInS: number; earlier: { usableForMs: number } | null };

export type CodeRequest =
  /** Type the code in. failure is the cooldown answer, for a screen that is already there. */
  | { enterCode: true; ready: CodeReady; failure: Failure | null }
  | { enterCode: false; failure: Failure };

type Send = (email: string, signup?: SignupCheck) => Promise<Result<object>>;

/** Asking for an email code, shared by sign-up, code login and Resend, because the server keeps one code and one cooldown per address for all of them. */
export function createCodeRequest(send: Send, now: () => number = Date.now) {
  let last: SentCode | null = null;
  /** The address whose last code can no longer be used: during the cooldown there is nothing to type in for it. */
  let dead: string | null = null;

  const sentAt = (email: string, at: number): CodeReady => {
    last = { email, at };
    return { resendInS: RESEND_COOLDOWN_S, earlier: null };
  };

  return {
    /** signup: the invite code typed in, checked before a code is sent. fresh: send a new code even when the last one still works. */
    async request(email: string, { signup, fresh = false }: { signup?: { invite?: string }; fresh?: boolean } = {}): Promise<CodeRequest> {
      const earlier = !fresh && dead !== plain(email) && canReuseCode(last, email, now()) ? last : null;
      if (earlier) {
        const checked = signup ? await send(email, { ...signup, haveCode: true }) : null;
        if (checked && !checked.ok) return { enterCode: false, failure: checked.failure };
        const age = now() - earlier.at;
        return { enterCode: true, failure: null, ready: { resendInS: Math.max(0, Math.ceil(RESEND_COOLDOWN_S - age / 1000)), earlier: { usableForMs: CODE_TTL_S * 1000 - age } } };
      }
      const asked = now();
      const sent = await send(email, signup);
      if (sent.ok) {
        if (dead === plain(email)) dead = null;
        return { enterCode: true, failure: null, ready: sentAt(email, asked) };
      }
      const { failure } = sent;
      if (!refusedWith(failure, 'codeCooldown') || dead === plain(email)) return { enterCode: false, failure };
      // Sent at some point in the last minute; count from the start of it, so it is never called usable for too long.
      const ready = sentAt(email, asked - RESEND_COOLDOWN_S * 1000);
      return { enterCode: true, failure, ready: { ...ready, earlier: { usableForMs: (CODE_TTL_S - RESEND_COOLDOWN_S) * 1000 } } };
    },
    /** What the server said to a code typed in for this address; true when that code is finished. */
    answered(email: string, failure: Failure): boolean {
      // After five misses the network is locked first, so the sixth answer is tooManyAttempts, never codeExpired.
      const finished = refusedWith(failure, 'codeExpired', 'tooManyAttempts');
      if (finished) dead = plain(email);
      return finished;
    },
    /** A code works once. */
    used() {
      last = null;
    },
  };
}
