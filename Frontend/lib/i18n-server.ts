import { cookies, headers } from 'next/headers';
import enMessages from '@/messages/en.json';
import hiMessages from '@/messages/hi.json';
import {
  getNestedValue,
  interpolate,
  LOCALE_COOKIE_NAME,
  Locale,
  normalizeLocale,
} from './i18n-types';

export type { Locale };

export async function getServerLocale(): Promise<Locale> {
  try {
    const hdrs = await headers();
    const headerLocale = hdrs.get('x-locale');
    if (headerLocale) {
      return normalizeLocale(headerLocale);
    }
    const pathname = hdrs.get('x-pathname') || '';
    if (pathname === '/hi' || pathname.startsWith('/hi/')) {
      return 'hi';
    }
  } catch {
    // Fallback outside request context (e.g., static param generation)
  }

  try {
    const cookieStore = await cookies();
    const cookieVal = cookieStore.get(LOCALE_COOKIE_NAME)?.value;
    if (cookieVal) {
      return normalizeLocale(cookieVal);
    }
  } catch {
    // Ignore outside request context
  }

  return 'en';
}

export async function getServerPathname(): Promise<string> {
  try {
    const hdrs = await headers();
    return hdrs.get('x-pathname') || '/';
  } catch {
    return '/';
  }
}

export function getMessages(locale: Locale) {
  return locale === 'hi' ? hiMessages : enMessages;
}

export function tServer(
  locale: Locale,
  key: string,
  vars?: Record<string, string | number>
): string {
  const dict = getMessages(locale);
  const val = getNestedValue(dict as unknown as Record<string, unknown>, key);
  if (typeof val === 'string') return interpolate(val, vars);
  const fallback = getNestedValue(enMessages as unknown as Record<string, unknown>, key);
  return typeof fallback === 'string' ? interpolate(fallback, vars) : key;
}
