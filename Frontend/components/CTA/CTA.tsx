'use client';

import Link from 'next/link';
import { useI18n } from '@/lib/i18n';

interface Props {
  data?: any;
  useHomeCta?: boolean;
}

export function CTA({ data, useHomeCta = false }: Props) {
  const { isHindi, dict, t } = useI18n();
  const ctaData = data as any;

  const headingPart1 = useHomeCta
    ? dict.home.ctaHeading1
    : isHindi
    ? dict.growthStrategy.ctaTitle
    : ctaData?.headingPart1 || dict.home.ctaHeading1;

  const headingHighlight = useHomeCta
    ? dict.home.ctaHighlight
    : isHindi
    ? dict.growthStrategy.ctaHighlight
    : ctaData?.headingHighlight || dict.home.ctaHighlight;

  const description = useHomeCta
    ? dict.home.ctaDesc
    : isHindi
    ? dict.growthStrategy.description
    : ctaData?.description || dict.home.ctaDesc;

  const primaryCtaLabel = useHomeCta
    ? `${t('commonButtons.applyNow')} – ${t('commonButtons.joinAsAgent')}`
    : ctaData?.primaryCtaLabel
    ? isHindi
      ? t('commonButtons.joinAsAgent')
      : ctaData.primaryCtaLabel
    : t('commonButtons.joinAsAgent');

  const secondaryCtaLabel = useHomeCta
    ? t('commonButtons.contactUs')
    : ctaData?.secondaryCtaLabel
    ? isHindi
      ? t('commonButtons.contactUs')
      : ctaData.secondaryCtaLabel
    : undefined;

  return (
    <section className="py-[80px] bg-background dark:bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="relative bg-surface border border-outline-variant dark:bg-surface-container-lowest dark:glass-card dark:border-none rounded-[40px] overflow-hidden px-8 py-16 md:px-16 md:py-24 text-center shadow-xl dark:shadow-2xl glowing-border group transform-gpu">
          {/* Background mesh */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 mix-blend-overlay"></div>
          <div className="absolute -top-[10%] -left-[10%] md:-top-1/4 md:-left-1/4 w-[300px] h-[300px] md:w-[800px] md:h-[800px] bg-primary-container/30 rounded-full blur-[80px] md:blur-[120px]"></div>
          <div className="absolute -bottom-[10%] -right-[10%] md:-bottom-1/4 md:-right-1/4 w-[300px] h-[300px] md:w-[800px] md:h-[800px] bg-secondary-container/30 rounded-full blur-[80px] md:blur-[120px]"></div>

          <div className="relative z-10 max-w-5xl mx-auto">
            <h2 className="font-display-lg text-4xl md:text-7xl text-on-surface dark:text-white mb-10 leading-tight">
              {headingPart1} <br />{' '}
              <span className="text-gradient dark:text-transparent dark:text-secondary-container dark:drop-shadow-[0_0_15px_rgba(218,38,118,0.5)] italic">
                {headingHighlight}
              </span>
            </h2>
            {description && (
              <p className="text-on-surface-variant text-xl mb-16 leading-relaxed">
                {description}
              </p>
            )}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
              <Link
                href={ctaData?.primaryCtaHref || '/become-an-agent#apply'}
                className="cursor-pointer btn-gradient text-white px-12 py-6 rounded-full font-black text-lg hover:shadow-lg hover:scale-105 transition-all"
              >
                {primaryCtaLabel}
              </Link>
              {secondaryCtaLabel && (
                <Link
                  href={ctaData?.secondaryCtaHref || '/contact-us'}
                  className="cursor-pointer bg-surface-container-high border border-outline-variant text-primary dark:bg-surface-container/20 backdrop-blur-xl dark:border-white/20 dark:text-white px-12 py-6 rounded-full font-black text-lg hover:bg-surface-container-highest dark:hover:bg-white/10 transition-all"
                >
                  {secondaryCtaLabel}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
