'use client';

import Link from 'next/link';
import { getMediaUrl } from '@/lib/api';
import { Icon } from '@/components/ui/Icon';
import { TrackedInviteLink } from '@/components/TrackedInviteLink';
import { APP_RICH_CONTENT_HI } from '@/data/app-pages-hi';
import { useI18n } from '@/lib/i18n';

interface Props {
  data?: any;
  isVonePage?: boolean;
  appSlug?: string;
}

export function PartnerAppHero({ data, isVonePage = false, appSlug }: Props) {
  const { isHindi, dict, t } = useI18n();
  const heroData = data as any;
  if (!heroData) return null;

  const {
    badgeText,
    titlePart1,
    titleHighlight,
    description,
    primaryCtaLabel,
    primaryCtaUrl = '#apply',
    secondaryCtaLabel,
    secondaryCtaUrl,
    heroImage,
    avatars,
    statsValue,
    statsLabel,
  } = heroData;

  const isVone = isVonePage || (titlePart1 || '').toLowerCase().includes('vone');
  const hiRich = appSlug ? APP_RICH_CONTENT_HI[appSlug] : undefined;

  const resolvedBadge = isVone
    ? dict.vone.exclusiveBadge
    : isHindi
    ? hiRich?.indiaNameNote || `${heroData.titleHighlight || ''} आधिकारिक एजेंसी प्रोग्राम`.trim()
    : badgeText;

  const resolvedTitle1 = isVone
    ? dict.vone.heroTitle
    : isHindi && hiRich
    ? hiRich.introHeading
    : titlePart1;
  const resolvedDesc = isVone
    ? dict.vone.heroDesc
    : isHindi && hiRich
    ? hiRich.metaDescription
    : description;

  const resolvedPrimaryLabel = isVone
    ? t('commonButtons.becomeVoneAgent')
    : t('commonButtons.joinAsAgent');

  const resolvedSecondaryLabel =
    secondaryCtaUrl && secondaryCtaUrl.startsWith('http')
      ? isVone
        ? t('commonButtons.downloadVoneApp')
        : t('commonButtons.downloadApp')
      : isHindi
      ? t('commonButtons.viewDetails')
      : secondaryCtaLabel;

  return (
    <section className="relative pt-[160px] pb-28 lg:pb-section px-6 md:px-12 overflow-hidden min-h-[820px] flex items-center mesh-gradient">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="z-10 space-y-6 order-2 lg:order-1">
          {resolvedBadge && (
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary-container/20 border border-secondary-container/30 text-secondary text-xs font-bold uppercase tracking-wider">
              {resolvedBadge}
            </div>
          )}

          <h1 className="font-display-lg text-4xl sm:text-5xl md:text-6xl font-black text-on-background dark:text-white mb-6 leading-[1.08] tracking-tight">
            {resolvedTitle1}
            {!isVone && !(isHindi && hiRich) && titleHighlight ? (
              <>
                {' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                  {titleHighlight}
                </span>
              </>
            ) : null}
          </h1>

          {resolvedDesc && (
            <p className="font-body-lg text-lg md:text-xl text-on-surface-variant dark:text-[#E2E8F0] max-w-xl leading-relaxed">
              {resolvedDesc}
            </p>
          )}

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link
              href={primaryCtaUrl || '#apply'}
              className="btn-gradient px-8 py-4 rounded-full text-white font-bold text-lg flex items-center justify-center gap-2 hover:scale-105 transition-all shadow-lg"
            >
              <span>{resolvedPrimaryLabel || primaryCtaLabel}</span>
              <Icon name="arrow_forward" className="" aria-hidden="true" />
            </Link>

            {secondaryCtaUrl &&
              (secondaryCtaUrl.startsWith('http') ? (
                <TrackedInviteLink
                  app="vone"
                  href={secondaryCtaUrl}
                  className="px-8 py-4 rounded-full border-2 border-primary/20 dark:border-white/20 text-primary dark:text-white font-bold text-lg flex items-center justify-center gap-2 hover:bg-primary/5 dark:hover:bg-white/10 transition-colors"
                >
                  <Icon name="download" className="" aria-hidden="true" />
                  <span>{resolvedSecondaryLabel}</span>
                </TrackedInviteLink>
              ) : (
                <Link
                  href={secondaryCtaUrl}
                  className="px-8 py-4 rounded-full border-2 border-primary/20 dark:border-white/20 text-primary dark:text-white font-bold text-lg flex items-center justify-center gap-2 hover:bg-primary/5 dark:hover:bg-white/10 transition-colors"
                >
                  <Icon name="play_circle" className="" aria-hidden="true" />
                  <span>{resolvedSecondaryLabel}</span>
                </Link>
              ))}
          </div>

          {(avatars?.data?.length > 0 || (statsValue && statsLabel)) && (
            <div className="pt-6 flex items-center gap-6 text-on-surface-variant dark:text-[#CBD5E1]">
              <div className="font-bold text-sm flex flex-col">
                {statsValue && (
                  <span className="text-2xl text-on-background dark:text-white">
                    {isHindi && statsValue === 'Weekly' ? 'साप्ताहिक' : statsValue}
                  </span>
                )}
                <span className="uppercase tracking-widest text-xs opacity-80 mt-1">
                  {isHindi ? 'एजेंट कमीशन पेआउट' : statsLabel}
                </span>
              </div>
            </div>
          )}
        </div>

        {heroImage?.url && (
          <div className="relative h-[460px] md:h-[620px] w-full hidden lg:block order-1 lg:order-2">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-[40px] transform rotate-2 border border-white/10 backdrop-blur-3xl shadow-2xl" />
            <div className="absolute inset-4 rounded-[32px] overflow-hidden border border-white/20 bg-black/20 shadow-xl">
              <img
                className="w-full h-full object-cover"
                src={getMediaUrl(heroImage.url) || ''}
                alt={heroImage.alternativeText || `${resolvedTitle1} showcase`}
                fetchPriority="high"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
