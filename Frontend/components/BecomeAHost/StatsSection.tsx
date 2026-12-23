'use client';

import { useI18n } from '@/lib/i18n';

interface StatItem {
  id?: number;
  title?: string;
  subtitle?: string;
}

interface StatsSectionProps {
  data?: {
    stats?: StatItem[];
  };
}

export function StatsSection({ data: _data }: StatsSectionProps) {
  const { dict } = useI18n();
  const stats = dict.becomeHost.stats;

  return (
    <section className="bg-surface-container-low py-12 border-b border-outline-variant/30">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-gutter text-center">
        {stats.map((stat, idx) => (
          <div key={idx} className="reveal-on-scroll">
            <div className="font-display-lg text-3xl md:text-headline-xl text-primary leading-none mb-2">
              {stat.title}
            </div>
            <div className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest">
              {stat.subtitle}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
