import { ApiError } from '@/lib/api';
import type { MessageKey } from '@/lib/i18n';

/** The server's own message when it sent one (already translated), otherwise a network hint. */
export function errorMessage(e: unknown, t: (key: MessageKey) => string): string {
  if (e instanceof ApiError) return e.serverMessage ?? t('loadFailed');
  return t('networkError');
}
