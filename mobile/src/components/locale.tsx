import { getLocales } from 'expo-localization';
import { createContext, use, useState, type ReactNode } from 'react';

import { setApiLang } from '@/lib/api';
import { messages, type Locale, type MessageKey } from '@/lib/i18n';
import { KEYS, storage } from '@/lib/storage';

function initialLocale(): Locale {
  const saved = storage.get(KEYS.lang);
  if (saved === 'en' || saved === 'zh') return saved;
  return getLocales()[0]?.languageCode === 'zh' ? 'zh' : 'en';
}

type LocaleValue = { locale: Locale; t: (key: MessageKey) => string; setLocale: (l: Locale) => void };

const LocaleContext = createContext<LocaleValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setState] = useState(initialLocale);
  // Server error texts come back in this language.
  setApiLang(locale);
  const value: LocaleValue = {
    locale,
    t: (key) => messages[locale][key],
    setLocale: (l) => {
      storage.set(KEYS.lang, l);
      setState(l);
    },
  };
  return <LocaleContext value={value}>{children}</LocaleContext>;
}

export function useT(): LocaleValue {
  const value = use(LocaleContext);
  if (!value) throw new Error('useT outside LocaleProvider');
  return value;
}
