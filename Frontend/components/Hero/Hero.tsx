'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SITE_STATS } from '@/constants/site-stats';
import { useI18n } from '@/lib/i18n';

interface Props {
  data?: unknown;
}

const HERO_CREATOR_AVATARS = [
  { url: '/images/site/avatar-1.webp', alt: 'Verified Livengage live streaming creator' },
  { url: '/images/site/avatar-2.webp', alt: 'Livengage partner agency leader' },
  { url: '/images/site/avatar-3.webp', alt: 'Verified Livengage creator mentor' },
];

export function Hero({ data: _data }: Props) {
  const { dict, t, locale } = useI18n();
  const creatorCount = SITE_STATS.creators;
  const isHi = locale === 'hi';

  return (
    <section className="relative min-h-screen flex items-center pt-[130px] lg:pt-[120px] pb-[72px] overflow-hidden mesh-gradient transform-gpu">
      {/* Abstract Ambient Orbs */}
      <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-secondary-container/30 rounded-full blur-[120px] kinetic-shape pointer-events-none" />
      <div
        className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-primary-container/30 rounded-full blur-[100px] kinetic-shape pointer-events-none"
        style={{ animationDelay: '-5s' }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Editorial Typography */}
        <div className="lg:col-span-7 z-10 order-2 lg:order-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high border border-outline-variant dark:glass-card dark:border-none mb-7">
            <span className="flex h-2 w-2 rounded-full bg-primary dark:bg-secondary-container animate-pulse dark:shadow-[0_0_8px_rgba(218,38,118,0.8)]" />
            <span className="text-[12px] font-bold uppercase tracking-widest text-primary dark:text-on-surface-variant">
              {dict.home.heroBadge}
            </span>
          </div>

          <h1 className="font-display-lg text-display-md md:text-display-lg leading-tight mb-6 text-on-surface dark:text-white">
            {dict.home.heroHeadingPart1}{' '}
            <span className="text-gradient italic">{dict.home.heroHeadingHighlight}</span>{' '}
            {dict.home.heroHeadingPart3}
          </h1>

          <p className="font-body-lg text-on-surface-variant max-w-xl mb-10 leading-relaxed">
            {dict.home.heroDescription}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-5">
            <Link
              href="/become-an-agent#apply"
              className="cursor-pointer btn-gradient px-8 md:px-10 py-4 md:py-5 rounded-full text-white font-bold text-base md:text-lg flex items-center justify-center gap-3 group shadow-xl dark:shadow-[0_0_20px_rgba(218,38,118,0.3)] min-h-[48px]"
            >
              {t('commonButtons.joinAsAgent')}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>
            <Link
              href="/become-a-host#apply"
              className="cursor-pointer bg-surface-container border-2 border-outline-variant dark:glass-card dark:border-white/20 px-8 md:px-10 py-4 md:py-5 rounded-full text-on-surface dark:text-white font-bold text-base md:text-lg flex items-center justify-center hover:bg-surface-container-high dark:hover:bg-white/10 transition-colors min-h-[48px]"
            >
              {t('commonButtons.applyAsHost')}
            </Link>
          </div>

          <div className="mt-12 md:mt-14 flex items-center gap-6 sm:gap-8">
            <div className="flex -space-x-3.5 shrink-0">
              {HERO_CREATOR_AVATARS.map((avatar, i) => (
                <Image
                  key={i}
                  alt={avatar.alt}
                  width={48}
                  height={48}
                  className="w-12 h-12 rounded-full border-4 border-surface object-cover"
                  src={avatar.url}
                />
              ))}
              <div className="w-12 h-12 rounded-full border-4 border-surface bg-primary-container flex items-center justify-center text-xs font-bold text-on-primary-container dark:text-white dark:shadow-[0_0_10px_rgba(124,58,237,0.5)]">
                {creatorCount}
              </div>
            </div>
            <p className="text-sm font-medium text-on-surface-variant">
              <span className="font-bold text-primary dark:text-white">{creatorCount}</span>{' '}
              {dict.home.trustedNote}
            </p>
          </div>
        </div>

        {/* Right: Realistic High-Res Creator Photography with LCP Optimization */}
        <div className="lg:col-span-5 relative w-full h-[320px] sm:h-[420px] lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl border border-outline-variant/25 dark:border-white/10 order-1 lg:order-2">
          <Image
            fill
            priority
            fetchPriority="high"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 48vw, 540px"
            alt={
              isHi
                ? 'रिंग लाइट और स्मार्टफोन के साथ लाइव स्ट्रीमिंग क्रिएटर सेटअप – Livengage एजेंसी'
                : 'Live streaming content creator broadcasting with smartphone and studio ring light – Livengage agency'
            }
            className="object-cover object-center"
            src="/images/hero-banner.webp"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-black/55 backdrop-blur-md border border-white/20">
              <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-bold tracking-wider text-xs sm:text-sm">
                {dict.home.agentProgramOpen}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
