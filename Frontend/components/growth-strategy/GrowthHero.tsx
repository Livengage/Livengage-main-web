'use client';

import { Icon } from '@/components/ui/Icon';
import Link from 'next/link';
import { GrowthHeroContent } from '@/types/growth-strategy';
import { useI18n } from '@/lib/i18n';

export function GrowthHero(_props: GrowthHeroContent) {
  const { dict, t } = useI18n();
  const gs = dict.growthStrategy;

  return (
    <section className="relative overflow-hidden pt-section pb-stack-lg min-h-[60vh] flex items-center justify-center reveal-on-scroll mesh-gradient pt-[80px]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <span className="px-4 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-md text-label-md mb-stack-md uppercase tracking-widest">
            {gs.badge}
          </span>
          <h1 className="font-display-lg text-display-lg-mobile md:text-[72px] mb-stack-md text-on-surface dark:text-white leading-tight pb-2 font-bold tracking-tight">
            {gs.title}
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant dark:text-white/80 mb-stack-lg max-w-2xl">
            {gs.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-stack-md">
            <Link
              href="/become-an-agent#apply"
              className="bg-primary text-white px-8 py-4 rounded-xl font-headline-lg text-body-lg shadow-lg hover:shadow-primary/30 transition-all flex items-center justify-center gap-2 hover:-translate-y-1 active:scale-95 group"
            >
              <span>{t('commonButtons.joinAsAgent')}</span>
              <Icon name="trending_up" className="transition-transform group-hover:translate-x-1 w-5 h-5" />
            </Link>
            <Link
              href="/agent-ecosystem"
              className="bg-surface-container-lowest dark:bg-white/5 border border-outline-variant/50 dark:border-white/10 px-8 py-4 rounded-xl font-headline-lg text-body-lg hover:bg-surface-container-low dark:hover:bg-white/10 transition-colors text-on-surface dark:text-white backdrop-blur-sm"
            >
              {t('commonButtons.exploreEcosystem')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
