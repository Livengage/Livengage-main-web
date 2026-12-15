'use client';

import Link from 'next/link';
import { Star, ArrowRight } from 'lucide-react';
import { getMediaUrl } from '@/lib/strapi/client';

interface Props {
  data?: any;
}

function resolveAppUrl(slug: string): string {
  if (!slug) return '/services';
  if (slug.startsWith('/')) return slug;
  if (slug === 'chill-chat-agency' || slug === 'partner-app-1' || slug === 'chamet') return '/chill-chat-agency';
  if (slug === 'niki-live-agency' || slug === 'partner-app-2' || slug === 'niki') return '/niki-live-agency';
  if (slug === 'vone-app-agency' || slug === 'partner-app' || slug === 'vone') return '/vone-app-agency';
  if (slug === 'poppo-live-agency' || slug === 'poppo') return '/poppo-live-agency';
  if (slug.endsWith('-agency')) return `/${slug}`;
  return `/${slug}-agency`;
}

function resolveCaptionUrl(directUrl: string): string {
  const clean = directUrl.replace(/^\//, '');
  if (clean === 'chill-chat-agency' || clean === 'niki-live-agency' || clean === 'vone-app-agency' || clean === 'chamet-agency' || clean === 'bigo-live-agency') {
    return `/captions/${clean}.vtt`;
  }
  return '/captions/vone-app-agency.vtt';
}

function normalizeCtaLabel(label?: string): string {
  if (!label || label.toLowerCase().includes('download')) {
    return 'Join as an Agent';
  }
  return label;
}

export function PartnerApps({ data }: Props) {
  const appsData = data as any;
  if (!appsData || !appsData.apps || appsData.apps.length === 0) return null;

  return (
    <section className="py-[100px] overflow-hidden bg-[#F4F6FF] dark:bg-[#060913] relative border-y border-outline-variant/20 dark:border-white/5 transform-gpu">
      {/* Premium Fancy Background */}
      <div className="absolute inset-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-[0.05] dark:opacity-[0.15]"></div>

      {/* Glowing Ambient Orbs */}
      <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] bg-primary/30 dark:bg-primary/30 rounded-full blur-[120px] opacity-70 animate-pulse"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] bg-[#E11D48]/30 dark:bg-[#E11D48]/20 rounded-full blur-[120px] opacity-70 animate-pulse" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-[20%] left-[40%] w-[300px] h-[300px] bg-secondary/40 dark:bg-secondary-container/20 rounded-full blur-[100px] opacity-50"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {appsData.heading && (
          <h2 className="font-display-md text-display-md mb-16 text-center text-on-surface dark:text-white">{appsData.heading}</h2>
        )}
        <div className={`flex flex-col lg:flex-row lg:h-[600px] gap-4 ${appsData.apps.length > 4 ? 'lg:overflow-x-auto lg:snap-x lg:snap-mandatory lg:pb-4 [&::-webkit-scrollbar]:hidden' : ''}`}>
          {appsData.apps.map((app: any, idx: number) => {
            const hero = app.hero || {};
            const videoPreview = app.videoPreview || {};
            const bgUrl = hero.heroImage?.url;
            const resolvedBgUrl = bgUrl ? (getMediaUrl(bgUrl) as string) : undefined;
            const videoUrl = videoPreview.video?.url;
            const directUrl = resolveAppUrl(app.slug);
            const captionUrl = resolveCaptionUrl(directUrl);
            const ctaLabel = normalizeCtaLabel(hero.primaryCtaLabel);

            return (
              <Link
                key={idx}
                href={directUrl}
                aria-label={`${app.title} — ${ctaLabel}`}
                onMouseEnter={(e) => {
                  const vid = e.currentTarget.querySelector('video');
                  if (vid) vid.play().catch(() => {});
                }}
                onMouseLeave={(e) => {
                  const vid = e.currentTarget.querySelector('video');
                  if (vid) vid.pause();
                }}
                className={`app-wheel-card relative flex-1 min-w-[200px] min-h-[280px] sm:min-h-[320px] lg:h-full rounded-2xl overflow-hidden p-6 lg:p-8 group cursor-pointer block shadow-lg transition-all duration-500 ease-in-out
                  ${appsData.apps.length > 4 ? 'lg:flex-none lg:w-[280px] lg:snap-center' : ''}
                `}
              >
                {/* Background Image (Default) */}
                {resolvedBgUrl && (
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 lg:group-hover:scale-105"
                    style={{ backgroundImage: `url('${resolvedBgUrl}')` }}
                  ></div>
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
                    aria-label={`${app.title} live streaming app preview video`}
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
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/15 pointer-events-none"></div>

                <div className="relative z-10 h-full min-h-[232px] sm:min-h-[272px] lg:min-h-0 flex flex-col justify-between gap-4">
                  {/* Top / Header section */}
                  <div className="flex w-full lg:flex-col lg:items-start items-center gap-4 lg:gap-0 transition-transform duration-500">
                    <div className="w-12 h-12 lg:w-16 lg:h-16 shrink-0 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center lg:mb-8 border border-white/30 lg:group-hover:bg-white lg:group-hover:text-primary transition-colors">
                      <Star className="w-6 h-6 lg:w-8 lg:h-8 text-white lg:group-hover:text-primary transition-colors fill-white/20" aria-hidden="true" />
                    </div>
                    <h3 className="font-headline-lg text-xl lg:text-2xl font-black uppercase tracking-tighter text-white drop-shadow-md lg:mb-4 pr-10 lg:pr-0">
                      {app.title}
                    </h3>
                  </div>

                  {/* Description & Clickable CTA Indicator */}
                  <div className="flex flex-col gap-4 transition-all duration-500 max-lg:translate-y-0 max-lg:opacity-100 lg:translate-y-4 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                    <p className="text-white/85 max-w-xs drop-shadow text-sm lg:text-base line-clamp-3">
                      {hero.description}
                    </p>
                    <span className="w-full py-3 lg:py-4 px-5 rounded-full bg-white text-primary font-bold group-hover:bg-primary-container group-hover:text-on-primary-container shadow-lg text-center inline-flex items-center justify-center gap-2 transition-colors">
                      <span>{ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>

                {/* Index Number */}
                <div className="absolute top-6 right-6 lg:top-8 lg:right-8 text-2xl lg:text-4xl font-display-md text-white/50 lg:group-hover:text-white/80 transition-colors drop-shadow-md pointer-events-none">
                  {String(idx + 1).padStart(2, '0')}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
