'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Star } from 'lucide-react';
import { resolveAppQuerySlug } from '@/lib/apps';
import { trackAppClick, trackCtaClick } from '@/lib/analytics';
import { useI18n } from '@/lib/i18n';
import type { PartnerAppProps } from './PartnerApps.types';

function resolveAppUrl(slug?: string): string {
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

export function AppCard({
  title,
  description,
  bgImage,
  videoUrl,
  slug,
}: PartnerAppProps) {
  const { t } = useI18n();
  const targetUrl = resolveAppUrl(slug);
  const appQuery = resolveAppQuerySlug(slug || title);
  const hostHref = appQuery ? `/become-a-host?app=${appQuery}#apply` : '/become-a-host#apply';
  const agentHref = appQuery ? `/become-an-agent?app=${appQuery}#apply` : '/become-an-agent#apply';
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);

  return (
    <div
      className="app-wheel-card relative flex-1 min-w-[200px] min-h-[300px] lg:h-full rounded-[2.5rem] bg-surface-container overflow-hidden p-8 group cursor-pointer"
      onMouseEnter={() => {
        if (videoUrl) setShouldLoadVideo(true);
      }}
      onFocus={() => {
        if (videoUrl) setShouldLoadVideo(true);
      }}
    >
      <Link
        href={targetUrl}
        aria-label={`${title} app page`}
        onClick={() =>
          trackAppClick({
            app: title,
            action: 'card',
            source: 'app_card',
            destination: targetUrl,
          })
        }
        className="absolute inset-0 z-10 rounded-[2.5rem]"
      />

      {/* Optimized Lazy Background Image */}
      <div className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-0 pointer-events-none" aria-hidden="true">
        {bgImage && (
          <Image
            src={bgImage}
            alt={`${title} partner live streaming app preview`}
            fill
            loading="lazy"
            sizes="(max-width: 1024px) 100vw, 33vw"
            className="object-cover"
          />
        )}
        <div className="absolute inset-0 bg-black/45" />
      </div>

      {/* Hover Video */}
      {videoUrl && shouldLoadVideo && (
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0 pointer-events-none">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="none"
            poster={bgImage}
            aria-label={`${title} app preview video`}
            className="w-full h-full object-cover opacity-90"
            src={videoUrl}
          >
            <track
              kind="captions"
              src={`/captions/${targetUrl.replace(/^\//, '')}.vtt`}
              srcLang="en"
              label="English captions"
              default
            />
          </video>
          <div className="absolute inset-0 bg-black/45" />
        </div>
      )}

      {/* Card content */}
      <div className="relative z-20 h-full flex flex-col justify-between text-white pointer-events-none">
        <div>
          <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-8 shadow-sm border border-white/30">
            <Star className="w-8 h-8 text-white fill-white/20" aria-hidden="true" />
          </div>

          <h3 className="text-2xl font-black uppercase tracking-tighter mb-4 text-white drop-shadow-lg">
            {title}
          </h3>

          <p className="opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 max-w-xs text-sm leading-relaxed text-white/90 drop-shadow-md">
            {description}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 pointer-events-auto">
          <Link
            href={hostHref}
            onClick={() => {
              trackAppClick({
                app: title,
                action: 'host_bano',
                source: 'app_card',
                destination: hostHref,
              });
              trackCtaClick({
                label: t('commonButtons.becomeHost'),
                destination: hostHref,
                source: 'app_card',
                app: title,
              });
            }}
            className="min-h-[44px] py-3 px-2.5 rounded-full bg-white text-[#0F172A] border border-gray-200 font-bold text-xs sm:text-sm text-center inline-flex items-center justify-center shadow-lg hover:bg-gray-100 transition-colors leading-tight"
          >
            {t('commonButtons.becomeHost')}
          </Link>
          <Link
            href={agentHref}
            onClick={() => {
              trackAppClick({
                app: title,
                action: 'agent_bano',
                source: 'app_card',
                destination: agentHref,
              });
              trackCtaClick({
                label: t('commonButtons.becomeAgent'),
                destination: agentHref,
                source: 'app_card',
                app: title,
              });
            }}
            className="min-h-[44px] py-3 px-2.5 rounded-full btn-gradient text-white font-bold text-xs sm:text-sm text-center inline-flex items-center justify-center shadow-lg leading-tight"
          >
            {t('commonButtons.becomeAgent')}
          </Link>
        </div>
      </div>
    </div>
  );
}
