'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { TalentHeroContent } from '@/types/talent-recruitment';
import { SITE_STATS } from '@/constants/site-stats';
import { useI18n } from '@/lib/i18n';

export function TalentHero({
  imageUrl,
  imageAlt,
}: TalentHeroContent) {
  const { isHindi, dict, t } = useI18n();
  const tr = dict.talentRecruitment;

  return (
    <section className="relative pt-[160px] pb-28 lg:pb-section px-6 md:px-12 overflow-hidden min-h-[921px] flex items-center mesh-gradient">
      <div className="relative max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="z-10 reveal-on-scroll order-2 lg:order-1">
          <span className="inline-block px-4 py-1 rounded-full bg-secondary-container/20 border border-secondary-container/30 text-secondary text-label-md font-medium mb-6 uppercase tracking-wider">
            {tr.badge}
          </span>
          <h1 className="font-display-lg text-5xl md:text-[70px] font-black text-on-surface dark:text-white mb-8 leading-[1.08] tracking-tight">
            {tr.titleLight} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary italic pr-2">
              {tr.titleHighlight}
            </span>
          </h1>
          <p className="font-body-lg text-lg md:text-xl text-on-surface-variant dark:text-[#E2E8F0] mb-10 max-w-xl leading-relaxed">
            {tr.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              className="btn-gradient px-8 py-4 rounded-full text-white font-bold text-lg flex items-center justify-center gap-2 hover:scale-105 transition-all shadow-lg"
              href="/become-an-agent#apply"
            >
              <span>{t('commonButtons.joinAsAgent')}</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
            <Link
              className="px-8 py-4 rounded-full border-2 border-outline-variant text-on-surface dark:text-white font-bold text-lg flex items-center justify-center hover:bg-surface-container transition-colors"
              href="/agent-ecosystem"
            >
              {t('commonButtons.exploreEcosystem')}
            </Link>
          </div>
        </div>

        <div className="relative h-[500px] md:h-[700px] w-full rounded-[40px] overflow-hidden glass-card p-4 reveal-on-scroll order-1 lg:order-2">
          <div className="w-full h-full rounded-[32px] overflow-hidden relative group">
            <Image
              alt={imageAlt}
              fill
              priority
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              src={imageUrl}
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent pointer-events-none" />
          </div>
          <div className="absolute bottom-10 left-10 right-10 glass-card p-6 rounded-2xl flex justify-around items-center border border-white/30 backdrop-blur-xl">
            <div className="text-center">
              <div className="text-primary font-bold text-3xl md:text-4xl">{SITE_STATS.creators}</div>
              <div className="text-on-surface-variant text-xs uppercase tracking-wider font-semibold mt-1">
                {isHindi ? 'सक्रिय क्रिएटर्स' : 'Active Creators'}
              </div>
            </div>
            <div className="h-12 w-[1px] bg-outline-variant/50" />
            <div className="text-center">
              <div className="text-primary font-bold text-3xl md:text-4xl">24/7</div>
              <div className="text-on-surface-variant text-xs uppercase tracking-wider font-semibold mt-1">
                {isHindi ? 'एजेंसी सहायता' : 'Agency Support'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
