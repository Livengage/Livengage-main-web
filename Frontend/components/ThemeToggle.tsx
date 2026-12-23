'use client';

import { useTheme } from 'next-themes';
import { useSyncExternalStore } from 'react';
import { Sun, Moon } from 'lucide-react';
import { useI18n } from '@/lib/i18n';

const emptySubscribe = () => () => {};

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const { t } = useI18n();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!mounted) {
    return <div className="w-9 h-9 sm:w-10 sm:h-10 shrink-0" aria-hidden="true" />;
  }

  return (
    <button
      type="button"
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-surface-container/90 dark:bg-white/10 border border-outline-variant/50 dark:border-white/20 hover:bg-surface-variant dark:hover:bg-white/20 text-[#0F172A] dark:text-white transition-colors shrink-0 cursor-pointer"
      aria-label={t('accessibility.toggleTheme')}
    >
      {theme === 'dark' ? (
        <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400" aria-hidden="true" />
      ) : (
        <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-[#0F172A]" aria-hidden="true" />
      )}
    </button>
  );
}
