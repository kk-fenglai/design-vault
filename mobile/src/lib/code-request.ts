import type { ErrorKey } from '@site/i18n';

import type { Failure, Result } from './api';

const refusedWith = (failure: Failure, ...codes: ErrorKey[]) => failure.kind === 'refused' && codes.some((code) => code === failure.code);
const plain = (email: string) => email.trim().toLowerCase();

/** enterCode: a code is on its way, or was sent less than a minute ago, so the next step is typing it in. */
export type CodeRequest = { enterCode: true; failure: Failure | null } | { enterCode: false; failure: Failure };

/** Asking for an email code, shared by sign-up, code login and Resend, because the server counts one cooldown per address for all of them. */
export function createCodeRequest(send: (email: string) => Promise<Result<object>>) {
  /** The address whose last code can no longer be used: during the cooldown there is nothing to type in for it. */
  let dead: string | null = null;
  return {
    async request(email: string): Promise<CodeRequest> {
      const sent = await send(email);
      if (sent.ok) {
        if (dead === plain(email)) dead = null;
        return { enterCode: true, failure: null };
      }
      const { failure } = sent;
      return { enterCode: refusedWith(failure, 'codeCooldown') && dead !== plain(email), failure };
    },
    /** What the server said to a code typed in for this address. */
    answered(email: string, failure: Failure) {
      // After five misses the network is locked first, so the sixth answer is tooManyAttempts, never codeExpired.
      if (refusedWith(failure, 'codeExpired', 'tooManyAttempts')) dead = plain(email);
    },
  };
}
