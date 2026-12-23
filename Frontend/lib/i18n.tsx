'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import enMessages from '@/messages/en.json';
import hiMessages from '@/messages/hi.json';
import {
  DEFAULT_LOCALE,
  getNestedValue,
  interpolate,
  LOCALE_COOKIE_NAME,
  LOCALE_STORAGE_KEY,
  Locale,
  normalizeLocale,
} from './i18n-types';

export type MessagesDict = typeof enMessages;

const MESSAGES: Record<Locale, MessagesDict> = {
  en: enMessages,
  hi: hiMessages as MessagesDict,
};

interface I18nContextValue {
  locale: Locale;
  isHindi: boolean;
  dict: MessagesDict;
  setLocale: (next: Locale) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
  pick: <T>(enValue: T, hiValue: T) => T;
}

const I18nContext = createContext<I18nContextValue>({
  locale: DEFAULT_LOCALE,
  isHindi: false,
  dict: enMessages,
  setLocale: () => {},
  t: (key, vars) => {
    const val = getNestedValue(enMessages as unknown as Record<string, unknown>, key);
    return typeof val === 'string' ? interpolate(val, vars) : key;
  },
  pick: (enValue) => enValue,
});

function persistLocaleClient(next: Locale) {
  if (typeof document !== 'undefined') {
    document.cookie = `${LOCALE_COOKIE_NAME}=${next}; path=/; max-age=31536000; SameSite=Lax`;
    document.documentElement.lang = next;
  }
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // Ignore storage quota errors
    }
  }
}

export function I18nProvider({
  initialLocale = DEFAULT_LOCALE,
  children,
}: {
  initialLocale?: Locale;
  children: React.ReactNode;
}) {
  const [locale, setLocaleState] = useState<Locale>(normalizeLocale(initialLocale));

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    const normalized = normalizeLocale(next);
    setLocaleState(normalized);
    persistLocaleClient(normalized);
  }, []);

  const dict = MESSAGES[locale] || enMessages;

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>) => {
      const primary = getNestedValue(dict as unknown as Record<string, unknown>, key);
      if (typeof primary === 'string') {
        return interpolate(primary, vars);
      }
      const fallback = getNestedValue(enMessages as unknown as Record<string, unknown>, key);
      if (typeof fallback === 'string') {
        return interpolate(fallback, vars);
      }
      return key;
    },
    [dict]
  );

  const pick = useCallback(
    <T,>(enValue: T, hiValue: T): T => (locale === 'hi' ? hiValue : enValue),
    [locale]
  );

  return (
    <I18nContext.Provider
      value={{
        locale,
        isHindi: locale === 'hi',
        dict,
        setLocale,
        t,
        pick,
      }}
    >
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
