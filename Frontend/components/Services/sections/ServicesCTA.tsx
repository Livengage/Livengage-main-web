'use client';

import Link from 'next/link';
import { useI18n } from '@/lib/i18n';

export function ServicesCTA({ data }: { data?: any }) {
  const { dict, t } = useI18n();

  return (
    <section className="py-[120px] bg-surface-bright dark:bg-transparent relative overflow-hidden transform-gpu">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="relative bg-gradient-to-br from-[#7C3AED] via-[#DA2676] to-[#FF5E89] dark:from-background dark:via-surface-container-low dark:to-surface-container rounded-[40px] overflow-hidden p-16 md:p-24 text-center shadow-[0_30px_60px_-15px_rgba(218,38,118,0.3)] dark:shadow-2xl dark:border dark:border-white/10">
          <div className="relative z-10 max-w-4xl mx-auto text-white">
            <h2 className="font-display-md text-4xl md:text-6xl font-black mb-8 leading-tight tracking-tight drop-shadow-md">
              {dict.services.ctaHeading}
            </h2>
            <p className="font-body-lg text-xl md:text-2xl mb-12 opacity-90 leading-relaxed max-w-3xl mx-auto font-medium text-white/90">
              {dict.services.ctaDesc}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link
                href={data?.primaryCtaHref || '/become-an-agent#apply'}
                className="bg-white text-[#DA2676] px-12 py-5 rounded-full font-bold text-lg shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                {t('commonButtons.joinAsAgent')}
              </Link>
              <Link
                href={data?.secondaryCtaHref || '/agent-ecosystem'}
                className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-12 py-5 rounded-full font-bold text-lg hover:bg-white/20 hover:-translate-y-1 transition-all duration-300"
              >
                {t('commonButtons.exploreEcosystem')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
