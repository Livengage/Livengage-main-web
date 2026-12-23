'use client';

import { useI18n } from '@/lib/i18n';

interface ServicesHeroProps {
  data?: {
    badge?: string;
    heading?: string;
    description?: string;
  };
}

export function ServicesHero(_props: ServicesHeroProps) {
  const { dict } = useI18n();
  const s = dict.services;

  return (
    <section className="relative pt-32 pb-40 overflow-hidden bg-surface-container-low dark:bg-transparent mesh-gradient dark:bg-none transform-gpu">
      <div className="max-w-5xl mx-auto px-6 md:px-12 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-container-highest dark:bg-white/5 border border-outline-variant/20 dark:border-white/10 shadow-sm mb-8">
          <span className="font-label-sm md:text-[12px] font-bold uppercase tracking-widest text-primary dark:text-on-surface-variant">
            {s.badge}
          </span>
        </div>

        <h1 className="font-display-lg text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-black text-on-surface dark:text-white mb-8 tracking-tight leading-tight drop-shadow-sm">
          {s.heading}
        </h1>

        <p className="font-body-lg text-xl md:text-2xl text-on-surface-variant max-w-3xl mx-auto leading-relaxed">
          {s.description}
        </p>
      </div>
    </section>
  );
}
