'use client';

import Link from 'next/link';
import { Star } from 'lucide-react';
import { getMediaUrl } from '@/lib/strapi/client';
import { resolveAppQuerySlug } from '@/lib/apps';
import { trackAppClick, trackCtaClick } from '@/lib/analytics';
import { useI18n } from '@/lib/i18n';

interface Props {
  data?: any;
}

function resolveAppUrl(slug: string): string {
  if (!slug) return '/services';
  if (slug.startsWith('/')) return slug;
  if (slug === 'chill-chat-agency' || slug === 'partner-app-1' || slug === 'chamet') return '/chill-chat-agency';
  if (slug === 'niki-live-agency' || slug === 'partner-app-2' || slug === 'niki') return '/niki-live-agency';
  if (slug === 'vone-app-agency' || slug === 'partner-app' || slug === 'vone') return '/vone-app-agency';
  if (slug === 'livestream-agency' || slug === 'livestream') return '/livestream-agency';
  if (slug === 'poppo-live-agency' || slug === 'poppo') return '/poppo-live-agency';
  if (slug.endsWith('-agency')) return `/${slug}`;
  return `/${slug}-agency`;
}

function resolveCanonicalKey(slug?: string, title?: string): string {
  const s = (slug || '').toLowerCase();
  const t = (title || '').toLowerCase();
  if (s === 'partner-app-1' || s.includes('chill') || s.includes('chamet') || t.includes('chamet') || t.includes('chill')) {
    return 'chill-chat-agency';
  }
  if (s === 'partner-app-2' || s.includes('niki') || t.includes('niki')) {
    return 'niki-live-agency';
  }
  if (s === 'partner-app' || s.includes('vone') || s.includes('poppo') || t.includes('vone') || t.includes('poppo')) {
    return 'vone-app-agency';
  }
  return s;
}

function resolveCaptionUrl(directUrl: string): string {
  const clean = directUrl.replace(/^\//, '');
  if (clean === 'chill-chat-agency' || clean === 'niki-live-agency' || clean === 'vone-app-agency' || clean === 'chamet-agency' || clean === 'bigo-live-agency') {
    return `/captions/${clean}.vtt`;
  }
  return '/captions/vone-app-agency.vtt';
}

export function PartnerApps({ data }: Props) {
  const { locale, t, dict } = useI18n();
  const appsData = data as any;
  if (!appsData || !appsData.apps || appsData.apps.length === 0) return null;

  const heading =
    locale === 'hi'
      ? dict.partnerApps.featuredHeading
      : appsData.heading || dict.partnerApps.featuredHeading;

  return (
    <section className="py-[100px] overflow-hidden bg-[#F4F6FF] dark:bg-[#060913] relative border-y border-outline-variant/20 dark:border-white/5 transform-gpu">
      {/* Premium Fancy Background */}
      <div className="absolute inset-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-[0.05] dark:opacity-[0.15]"></div>

      {/* Glowing Ambient Orbs */}
      <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] bg-primary/30 dark:bg-primary/30 rounded-full blur-[120px] opacity-70 animate-pulse"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] bg-[#E11D48]/30 dark:bg-[#E11D48]/20 rounded-full blur-[120px] opacity-70 animate-pulse" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-[20%] left-[40%] w-[300px] h-[300px] bg-secondary/40 dark:bg-secondary-container/20 rounded-full blur-[100px] opacity-50"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {heading && (
          <h2 className="font-display-md text-display-md mb-16 text-center text-on-surface dark:text-white">{heading}</h2>
        )}
        <div className={`flex flex-col lg:flex-row lg:h-[600px] gap-4 ${appsData.apps.length > 4 ? 'lg:overflow-x-auto lg:snap-x lg:snap-mandatory lg:pb-4 [&::-webkit-scrollbar]:hidden' : ''}`}>
          {appsData.apps.map((app: any, idx: number) => {
            const hero = app.hero || {};
            const videoPreview = app.videoPreview || {};
            const bgUrl = hero.heroImage?.url;
            const resolvedBgUrl = bgUrl ? (getMediaUrl(bgUrl) as string) : undefined;
            const videoUrl = videoPreview.video?.url;
            const directUrl = resolveAppUrl(app.slug);
            const canonicalKey = resolveCanonicalKey(app.slug, app.title);
            const displayTitle =
              locale === 'hi'
                ? (dict.partnerApps.featuredTitles as Record<string, string>)[canonicalKey] || app.title
                : app.title;
            const displayDescription =
              locale === 'hi'
                ? (dict.partnerApps.featuredDescriptions as Record<string, string>)[canonicalKey] || hero.description
                : hero.description;
            const captionUrl = resolveCaptionUrl(directUrl);
            const appQuery = resolveAppQuerySlug(app.slug || app.title);
            const hostHref = appQuery ? `/become-a-host?app=${appQuery}#apply` : '/become-a-host#apply';
            const agentHref = appQuery ? `/become-an-agent?app=${appQuery}#apply` : '/become-an-agent#apply';

            return (
              <div
                key={idx}
                onMouseEnter={(e) => {
                  const vid = e.currentTarget.querySelector('video');
                  if (vid) vid.play().catch(() => {});
                }}
                onMouseLeave={(e) => {
                  const vid = e.currentTarget.querySelector('video');
                  if (vid) vid.pause();
                }}
                className={`app-wheel-card relative flex-1 min-w-[200px] min-h-[300px] sm:min-h-[340px] lg:h-full rounded-2xl overflow-hidden p-6 lg:p-8 group shadow-lg transition-all duration-500 ease-in-out
                  ${appsData.apps.length > 4 ? 'lg:flex-none lg:w-[280px] lg:snap-center' : ''}
                `}
              >
                {/* Full card & video click area linking to dedicated partner app landing page */}
                <Link
                  href={directUrl}
                  aria-label={locale === 'hi' ? `${displayTitle} विवरण` : `${displayTitle} details`}
                  onClick={() =>
                    trackAppClick({
                      app: app.title,
                      action: 'card',
                      source: 'featured_partner_apps',
                      destination: directUrl,
                    })
                  }
                  className="absolute inset-0 z-10 rounded-2xl"
                />

                {/* Background Image (Default) */}
                {resolvedBgUrl && (
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 lg:group-hover:scale-105 pointer-events-none"
                    style={{ backgroundImage: `url('${resolvedBgUrl}')` }}
                  />
                )}

                {/* Hover Video (desktop) / Preview Video with poster & caption track */}
                {videoUrl && (
                  <video
                    src={getMediaUrl(videoUrl) as string}
                    poster={resolvedBgUrl}
                    preload="none"
                    loop
                    muted
                    playsInline
                    aria-label={
                      locale === 'hi'
                        ? `${displayTitle} लाइव स्ट्रीमिंग ऐप प्रीव्यू वीडियो`
                        : `${displayTitle} live streaming app preview video`
                    }
                    className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 opacity-0 lg:group-hover:opacity-100 pointer-events-none"
                  >
                    <track
                      kind="captions"
                      src={captionUrl}
                      srcLang="en"
                      label="English captions"
                      default
                    />
                  </video>
                )}

                {/* Gradient Overlay for Text Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20 pointer-events-none" />

                <div className="relative z-20 h-full min-h-[252px] sm:min-h-[292px] lg:min-h-0 flex flex-col justify-between gap-4 pointer-events-none">
                  {/* Top / Header section */}
                  <div className="flex w-full lg:flex-col lg:items-start items-center gap-4 lg:gap-0 transition-transform duration-500">
                    <div className="w-12 h-12 lg:w-16 lg:h-16 shrink-0 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center lg:mb-8 border border-white/30 lg:group-hover:bg-white lg:group-hover:text-primary transition-colors">
                      <Star className="w-6 h-6 lg:w-8 lg:h-8 text-white lg:group-hover:text-primary transition-colors fill-white/20" aria-hidden="true" />
                    </div>
                    <h3 className="font-headline-lg text-xl lg:text-2xl font-black uppercase tracking-tighter text-white drop-shadow-md lg:mb-4 pr-10 lg:pr-0">
                      {displayTitle}
                    </h3>
                  </div>

                  {/* Description & Dual CTAs (Become a Host / Become an Agent) */}
                  <div className="flex flex-col gap-3 transition-all duration-500 max-lg:translate-y-0 max-lg:opacity-100 lg:translate-y-2 lg:opacity-95 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 pointer-events-auto">
                    <p className="text-white/90 max-w-xs drop-shadow text-sm leading-relaxed line-clamp-3">
                      {displayDescription}
                    </p>
                    <div className="grid grid-cols-2 gap-2.5 pt-1">
                      <Link
                        href={hostHref}
                        onClick={() => {
                          trackAppClick({
                            app: app.title,
                            action: 'host_bano',
                            source: 'featured_partner_apps',
                            destination: hostHref,
                          });
                          trackCtaClick({
                            label: t('commonButtons.becomeHost'),
                            destination: hostHref,
                            source: 'featured_partner_apps',
                            app: app.title,
                          });
                        }}
                        className="min-h-[44px] px-2.5 py-2.5 rounded-full bg-white text-[#0F172A] border border-gray-200 font-bold text-xs sm:text-sm text-center inline-flex items-center justify-center shadow-lg hover:bg-gray-100 transition-colors leading-tight"
                      >
                        {t('commonButtons.becomeHost')}
                      </Link>
                      <Link
                        href={agentHref}
                        onClick={() => {
                          trackAppClick({
                            app: app.title,
                            action: 'agent_bano',
                            source: 'featured_partner_apps',
                            destination: agentHref,
                          });
                          trackCtaClick({
                            label: t('commonButtons.becomeAgent'),
                            destination: agentHref,
                            source: 'featured_partner_apps',
                            app: app.title,
                          });
                        }}
                        className="min-h-[44px] px-2.5 py-2.5 rounded-full btn-gradient text-white font-bold text-xs sm:text-sm text-center inline-flex items-center justify-center shadow-lg hover:opacity-95 transition-opacity leading-tight"
                      >
                        {t('commonButtons.becomeAgent')}
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Index Number */}
                <div className="absolute top-6 right-6 lg:top-8 lg:right-8 text-2xl lg:text-4xl font-display-md text-white/50 lg:group-hover:text-white/80 transition-colors drop-shadow-md pointer-events-none z-20">
                  {String(idx + 1).padStart(2, '0')}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
