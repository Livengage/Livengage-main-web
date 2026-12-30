'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Download, Play } from 'lucide-react';
import { HOMEPAGE_PARTNER_APPS, type PartnerAppConfig } from '@/lib/partner-apps-config';
import {
  trackAppClick,
  trackAppDownloadClick,
  trackCtaClick,
  trackRegistrationClick,
} from '@/lib/analytics';
import { useI18n } from '@/lib/i18n';
import { AppDownloadModal } from '@/components/PartnerApps/AppDownloadModal';

interface Props {
  data?: {
    heading?: string;
    apps?: unknown[];
  };
}

export function PartnerApps({ data }: Props) {
  const { locale, t, dict } = useI18n();
  const isHi = locale === 'hi';
  const [downloadApp, setDownloadApp] = useState<PartnerAppConfig | null>(null);

  const heading = isHi
    ? dict.partnerApps.featuredHeading
    : data?.heading || 'Key Partner Apps';

  const subtitle = isHi
    ? 'अपना पसंदीदा लाइव स्ट्रीमिंग प्लेटफॉर्म चुनें — सीधे एजेंट/होस्ट रजिस्ट्रेशन, आधिकारिक ऐप डाउनलोड और संपूर्ण नीति विवरण एक ही स्थान पर।'
    : 'Explore our five core live-streaming partner platforms with official logos, verified downloads, policy guides, and direct registration.';

  return (
    <section
      id="partner-apps"
      className="py-20 md:py-[96px] overflow-x-clip bg-[#F4F6FF] dark:bg-[#060913] relative border-y border-outline-variant/20 dark:border-white/5"
    >
      {/* Subtle Ambient Orbs (no external texture requests) */}
      <div className="absolute top-[-15%] left-[-8%] w-[44vw] h-[44vw] max-w-[520px] max-h-[520px] bg-primary/20 dark:bg-primary/25 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-15%] right-[-8%] w-[44vw] h-[44vw] max-w-[520px] max-h-[520px] bg-[#E11D48]/15 dark:bg-[#E11D48]/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-14">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary dark:text-[#D2BBFF] text-xs font-bold uppercase tracking-widest mb-4">
            {isHi ? '5 प्रमुख पार्टनर ऐप्स' : '5 Core Partner Applications'}
          </span>
          <h2 className="font-display-md text-3xl sm:text-4xl md:text-5xl font-black text-on-surface dark:text-white tracking-tight mb-4">
            {heading}
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-on-surface-variant dark:text-[#CBD5E1] leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Balanced 5-app Desktop / 2-3 col Tablet / Stacked Mobile Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {HOMEPAGE_PARTNER_APPS.map((app, idx) => {
            const displayTitle = isHi ? app.displayName.hi : app.displayName.en;
            const displayDescription = isHi
              ? app.content.shortDescription.hi
              : app.content.shortDescription.en;
            const alias = app.regionalAlias
              ? isHi
                ? app.regionalAlias.hi
                : app.regionalAlias.en
              : null;

            const agentHref = app.registration.agentUrl || `/become-an-agent?app=${app.querySlug}#apply`;
            const hostHref = app.registration.hostUrl;

            return (
              <article
                key={app.id}
                onMouseEnter={(e) => {
                  const vid = e.currentTarget.querySelector('video');
                  if (vid) vid.play().catch(() => {});
                }}
                onMouseLeave={(e) => {
                  const vid = e.currentTarget.querySelector('video');
                  if (vid) vid.pause();
                }}
                className="group relative flex flex-col rounded-3xl overflow-hidden bg-surface-container-lowest dark:bg-[#130824] border border-outline-variant/30 dark:border-white/10 shadow-lg hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 h-full"
              >
                {/* Visual Media Header (Clickable to Internal Page + Preserved Hover Video) */}
                <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-[#0E071B]">
                  <Link
                    href={app.routePath}
                    aria-label={isHi ? `${displayTitle} विवरण देखें` : `Explore ${displayTitle} agency details`}
                    onClick={() =>
                      trackAppClick({
                        app: app.name,
                        action: 'card',
                        source: 'featured_partner_apps',
                        destination: app.routePath,
                      })
                    }
                    className="block relative w-full h-full"
                  >
                    <Image
                      src={app.cardImage}
                      alt={`${app.name} official partner application preview`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 240px"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />

                    {app.videoUrl && (
                      <video
                        src={app.videoUrl}
                        poster={app.cardImage}
                        preload="none"
                        loop
                        muted
                        playsInline
                        aria-label={
                          isHi
                            ? `${displayTitle} लाइव स्ट्रीमिंग ऐप प्रीव्यू वीडियो`
                            : `${displayTitle} live streaming app preview video`
                        }
                        className="absolute inset-0 w-full h-full object-cover opacity-0 lg:group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                      >
                        {app.captionUrl && (
                          <track
                            kind="captions"
                            src={app.captionUrl}
                            srcLang="en"
                            label="English captions"
                            default
                          />
                        )}
                      </video>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/10 pointer-events-none" />

                    {/* Top Row: Official App Logo + Index Badge */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none">
                      <div className="w-12 h-12 rounded-2xl bg-white p-1.5 shadow-lg border border-white/40 flex items-center justify-center shrink-0">
                        <Image
                          src={app.logo}
                          alt={`${app.name} official logo`}
                          width={40}
                          height={40}
                          className="w-full h-full object-contain rounded-lg"
                          loading="lazy"
                        />
                      </div>

                      <div className="flex items-center gap-1.5">
                        {app.videoUrl && (
                          <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-black/55 backdrop-blur-sm text-white border border-white/25">
                            <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                          </span>
                        )}
                        <span className="px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-sm text-white text-xs font-extrabold tracking-wider border border-white/20">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>
                    </div>

                    {/* App Name overlaid cleanly at bottom of media */}
                    <div className="absolute bottom-3 left-3.5 right-3.5 pointer-events-none">
                      <h3 className="font-headline-lg text-xl font-black text-white tracking-tight leading-tight drop-shadow">
                        {displayTitle}
                      </h3>
                      {alias && (
                        <p className="text-[11px] font-semibold text-white/85 mt-0.5 line-clamp-1">
                          {alias}
                        </p>
                      )}
                    </div>
                  </Link>
                </div>

                {/* Card Body: Description & Actions */}
                <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between gap-4">
                  <div className="space-y-2.5">
                    <p className="text-xs sm:text-sm text-on-surface-variant dark:text-[#CBD5E1] leading-relaxed line-clamp-3">
                      {displayDescription}
                    </p>

                    <Link
                      href={app.routePath}
                      onClick={() =>
                        trackAppClick({
                          app: app.name,
                          action: 'card',
                          source: 'featured_partner_apps',
                          destination: app.routePath,
                        })
                      }
                      className="inline-flex items-center gap-1 text-xs font-bold text-primary dark:text-[#D2BBFF] hover:underline"
                    >
                      <span>{t('commonButtons.viewDetails')}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>

                  {/* Registration + Separate Download Buttons */}
                  <div className="flex flex-col gap-2 pt-2 border-t border-outline-variant/20 dark:border-white/10">
                    {/* Agent Registration Button */}
                    {app.registration.agentAvailable &&
                      (app.registration.agentIsExternal ? (
                        <a
                          href={agentHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => {
                            trackRegistrationClick({
                              app: app.name,
                              role: 'agent',
                              destination: agentHref,
                              source: 'featured_partner_apps',
                            });
                            trackAppClick({
                              app: app.name,
                              action: 'agent_bano',
                              source: 'featured_partner_apps',
                              destination: agentHref,
                            });
                          }}
                          className="w-full min-h-[42px] px-3 py-2 rounded-full btn-gradient text-white font-bold text-xs sm:text-sm text-center inline-flex items-center justify-center gap-1.5 shadow-md hover:opacity-95 transition-opacity"
                        >
                          <span>{t('commonButtons.becomeAgent')}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      ) : (
                        <Link
                          href={agentHref}
                          onClick={() => {
                            trackRegistrationClick({
                              app: app.name,
                              role: 'agent',
                              destination: agentHref,
                              source: 'featured_partner_apps',
                            });
                            trackCtaClick({
                              label: t('commonButtons.becomeAgent'),
                              destination: agentHref,
                              source: 'featured_partner_apps',
                              app: app.name,
                            });
                          }}
                          className="w-full min-h-[42px] px-3 py-2 rounded-full btn-gradient text-white font-bold text-xs sm:text-sm text-center inline-flex items-center justify-center shadow-md hover:opacity-95 transition-opacity"
                        >
                          {t('commonButtons.becomeAgent')}
                        </Link>
                      ))}

                    {/* Host Registration Button (ONLY rendered when approved & available!) */}
                    {app.registration.hostAvailable && hostHref ? (
                      app.registration.hostIsExternal ? (
                        <a
                          href={hostHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => {
                            trackRegistrationClick({
                              app: app.name,
                              role: 'host',
                              destination: hostHref,
                              source: 'featured_partner_apps',
                            });
                            trackAppClick({
                              app: app.name,
                              action: 'host_bano',
                              source: 'featured_partner_apps',
                              destination: hostHref,
                            });
                          }}
                          className="w-full min-h-[42px] px-3 py-2 rounded-full bg-surface-container dark:bg-white/10 border border-outline-variant/50 dark:border-white/20 text-on-surface dark:text-white font-bold text-xs sm:text-sm text-center inline-flex items-center justify-center gap-1.5 hover:bg-surface-container-high dark:hover:bg-white/15 transition-colors"
                        >
                          <span>{t('commonButtons.becomeHost')}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      ) : (
                        <Link
                          href={hostHref}
                          onClick={() => {
                            trackRegistrationClick({
                              app: app.name,
                              role: 'host',
                              destination: hostHref,
                              source: 'featured_partner_apps',
                            });
                            trackCtaClick({
                              label: t('commonButtons.becomeHost'),
                              destination: hostHref,
                              source: 'featured_partner_apps',
                              app: app.name,
                            });
                          }}
                          className="w-full min-h-[42px] px-3 py-2 rounded-full bg-surface-container dark:bg-white/10 border border-outline-variant/50 dark:border-white/20 text-on-surface dark:text-white font-bold text-xs sm:text-sm text-center inline-flex items-center justify-center hover:bg-surface-container-high dark:hover:bg-white/15 transition-colors"
                        >
                          {t('commonButtons.becomeHost')}
                        </Link>
                      )
                    ) : (
                      <Link
                        href={app.routePath}
                        onClick={() =>
                          trackAppClick({
                            app: app.name,
                            action: 'card',
                            source: 'featured_partner_apps_agent_info',
                            destination: app.routePath,
                          })
                        }
                        className="w-full min-h-[42px] px-3 py-2 rounded-full bg-surface-container dark:bg-white/10 border border-outline-variant/40 dark:border-white/15 text-on-surface dark:text-white font-bold text-xs sm:text-sm text-center inline-flex items-center justify-center hover:bg-surface-container-high dark:hover:bg-white/15 transition-colors"
                      >
                        {isHi ? 'एजेंसी विवरण देखें' : 'Agency Program Guide'}
                      </Link>
                    )}

                    {/* Dedicated Download App Button (separate from registration links) */}
                    <button
                      type="button"
                      onClick={() => {
                        trackAppDownloadClick({
                          app: app.name,
                          platform: 'modal_open',
                          source: 'featured_partner_apps',
                        });
                        setDownloadApp(app);
                      }}
                      className="w-full min-h-[40px] px-3 py-2 rounded-full border border-primary/35 dark:border-[#D2BBFF]/30 text-primary dark:text-[#D2BBFF] hover:bg-primary/10 font-bold text-xs inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{isHi ? 'ऐप डाउनलोड करें' : 'Download App'}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Accessible Native Dialog for Official App Downloads */}
      <AppDownloadModal
        app={downloadApp}
        open={Boolean(downloadApp)}
        source="homepage_partner_apps"
        onClose={() => setDownloadApp(null)}
      />
    </section>
  );
}
