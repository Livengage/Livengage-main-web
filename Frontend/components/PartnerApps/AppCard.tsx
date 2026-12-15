'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Star } from 'lucide-react';
import type { PartnerAppProps } from './PartnerApps.types';

function resolveAppUrl(slug?: string): string {
  if (!slug) return '/services';
  if (slug.startsWith('/')) return slug;
  if (slug === 'chill-chat-agency' || slug === 'partner-app-1' || slug === 'chamet') return '/chill-chat-agency';
  if (slug === 'niki-live-agency' || slug === 'partner-app-2' || slug === 'niki') return '/niki-live-agency';
  if (slug === 'vone-app-agency' || slug === 'partner-app' || slug === 'vone') return '/vone-app-agency';
  if (slug === 'poppo-live-agency' || slug === 'poppo') return '/poppo-live-agency';
  if (slug.endsWith('-agency')) return `/${slug}`;
  return `/${slug}-agency`;
}

export function AppCard({
  title,
  description,
  applyLabel,
  bgImage,
  videoUrl,
  slug,
}: PartnerAppProps) {
  const targetUrl = resolveAppUrl(slug);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);

  return (
    <Link
      href={targetUrl}
      aria-label={`${title} — ${applyLabel && !applyLabel.toLowerCase().startsWith('download') ? applyLabel : 'Join as an Agent'}`}
      className="app-wheel-card relative flex-1 min-w-[200px] min-h-[280px] lg:h-full rounded-[2.5rem] bg-surface-container overflow-hidden p-8 group block cursor-pointer"
      onMouseEnter={() => {
        if (videoUrl) setShouldLoadVideo(true);
      }}
      onFocus={() => {
        if (videoUrl) setShouldLoadVideo(true);
      }}
    >
      {/* Optimized Lazy Background Image via next/image (WebP/AVIF instead of 1.5MB raw PNG) */}
      <div className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-0" aria-hidden="true">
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
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Hover Video — mounted strictly on hover/focus so 44MB of MP4s never load eagerly */}
      {videoUrl && shouldLoadVideo && (
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0">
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
          <div className="absolute inset-0 bg-black/40" />
        </div>
      )}

      {/* Card content */}
      <div className="relative z-10 h-full flex flex-col justify-between text-white">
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

        <span className="cursor-pointer text-center w-full py-4 rounded-full bg-white text-primary font-bold max-lg:opacity-100 max-lg:translate-y-0 lg:opacity-0 lg:group-hover:opacity-100 transition-all lg:translate-y-4 lg:group-hover:translate-y-0 shadow-lg block">
          {applyLabel && !applyLabel.toLowerCase().startsWith('download')
            ? applyLabel
            : 'Join as an Agent'}
        </span>
      </div>
    </Link>
  );
}
