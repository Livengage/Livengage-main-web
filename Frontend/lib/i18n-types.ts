export type Locale = 'en' | 'hi';

export const DEFAULT_LOCALE: Locale = 'en';
export const SUPPORTED_LOCALES: readonly Locale[] = ['en', 'hi'] as const;
export const LOCALE_COOKIE_NAME = 'livengage_locale';
export const LOCALE_STORAGE_KEY = 'livengage_locale';

export function normalizeLocale(input?: string | null): Locale {
  if (input && input.toLowerCase().startsWith('hi')) {
    return 'hi';
  }
  return 'en';
}

export function getNestedValue(
  obj: Record<string, unknown>,
  path: string
): unknown {
  const parts = path.split('.');
  let current: unknown = obj;
  for (const part of parts) {
    if (
      current &&
      typeof current === 'object' &&
      part in (current as Record<string, unknown>)
    ) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return undefined;
    }
  }
  return current;
}

export function interpolate(
  text: string,
  vars?: Record<string, string | number>
): string {
  if (!vars) return text;
  return text.replace(/\{\{(\w+)\}\}/g, (_, key) =>
    key in vars ? String(vars[key]) : `{{${key}}}`
  );
}
