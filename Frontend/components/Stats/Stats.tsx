'use client';

import React from 'react';
import { useI18n } from '@/lib/i18n';

interface StatItem {
  value: string;
  label: string;
}

interface Props {
  data?: {
    stats?: StatItem[];
  };
}

export function Stats({ data: _data }: Props) {
  const { dict } = useI18n();
  const stats = dict.home.stats;

  return (
    <section className="py-12 bg-surface-container border-y border-outline-variant/50 dark:bg-surface-container/30 dark:border-outline-variant/30 dark:backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-wrap justify-between gap-12">
        {stats.map((stat, idx) => (
          <React.Fragment key={idx}>
            <div className="flex-1 min-w-[200px] text-center">
              <p className="text-5xl font-bold font-display-md text-primary dark:text-white mb-1 dark:drop-shadow-[0_0_10px_rgba(124,58,237,0.5)]">
                {stat.value}
              </p>
              <p className="text-xs font-label-md uppercase tracking-widest text-on-surface-variant">
                {stat.label}
              </p>
            </div>
            {idx < stats.length - 1 && (
              <div className="w-px bg-outline-variant hidden md:block opacity-50"></div>
            )}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}
