import { refreshAccount } from '@/components/auth';
import { Button, ErrorText } from '@/components/form';
import { useT } from '@/components/locale';

/** Shown where the account is needed but could not be read; the login itself is fine. */
export function AccountFailed() {
  const { t } = useT();
  return (
    <>
      <ErrorText message={t('accountFailed')} />
      <Button label={t('retry')} tone="soft" onPress={() => void refreshAccount()} testID="account-retry" />
    </>
  );
}
