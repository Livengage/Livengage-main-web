'use client';

import Link from 'next/link';
import { PrivacyCTAContent } from '@/types/privacy-policy';
import { useI18n } from '@/lib/i18n';

export function PrivacyCTA(_props: PrivacyCTAContent) {
  const { dict, t } = useI18n();
  const pp = dict.privacyPolicy;

  return (
    <section className="py-[80px] bg-background dark:bg-transparent relative overflow-hidden reveal-on-scroll">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="relative bg-surface border border-outline-variant dark:bg-surface-container-lowest dark:glass-card dark:border-none rounded-[40px] overflow-hidden px-8 py-16 md:px-16 md:py-24 text-center shadow-xl">
          <div className="relative z-10 max-w-5xl mx-auto">
            <h2 className="font-display-lg text-4xl md:text-7xl text-on-surface dark:text-white mb-10 leading-tight">
              {pp.ctaHeading}
            </h2>
            <p className="font-body-lg text-on-surface-variant dark:text-[#CBD5E1] text-xl mb-16 max-w-2xl mx-auto leading-relaxed">
              {pp.ctaDesc}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
              <Link
                href="/contact-us"
                className="cursor-pointer btn-gradient text-white px-12 py-6 rounded-full font-black text-lg hover:shadow-lg hover:scale-105 transition-all"
              >
                {t('commonButtons.contactUs')}
              </Link>
              <Link
                href="/become-an-agent#apply"
                className="cursor-pointer bg-surface-container-high border border-outline-variant text-primary dark:bg-surface-container/20 dark:border-white/20 dark:text-white px-12 py-6 rounded-full font-black text-lg transition-all"
              >
                {t('commonButtons.joinAsAgent')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
