import type { Failure } from '@/lib/api';
import type { MessageKey } from '@/lib/i18n';

/** The server's own message when it sent one (already translated), otherwise what went wrong on the way. */
export function errorMessage(failure: Failure, t: (key: MessageKey) => string): string {
  switch (failure.kind) {
    case 'refused':
      return failure.message ?? t('loadFailed');
    case 'unreachable':
      return t('networkError');
    case 'signedOut':
      return t('sessionEnded');
  }
}
