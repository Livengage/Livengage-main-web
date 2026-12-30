'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShieldCheck, CreditCard, Headphones, Lock, ArrowRight, Download, ArrowUpRight } from 'lucide-react';
import { HOMEPAGE_PARTNER_APPS, type PartnerAppConfig } from '@/lib/partner-apps-config';
import {
  trackAppClick,
  trackAppDownloadClick,
  trackCtaClick,
  trackRegistrationClick,
} from '@/lib/analytics';
import { useI18n } from '@/lib/i18n';
import { AppDownloadModal } from '@/components/PartnerApps/AppDownloadModal';
import { PolicyDownloadDropdown } from '@/components/PartnerApps/PolicyDownloadDropdown';

const ICONS = [ShieldCheck, CreditCard, Headphones, Lock];

export function TrustComplianceSection() {
  const { dict, t, locale } = useI18n();
  const isHi = locale === 'hi';
  const features = dict.home.trustFeatures;
  const [downloadApp, setDownloadApp] = useState<PartnerAppConfig | null>(null);
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);

  return (
    <section className="py-[90px] relative overflow-hidden bg-surface-container-lowest/60 dark:bg-[#070110]/80 border-t border-outline-variant/30 dark:border-white/5">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-secondary-container/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary dark:text-[#FF5E89] text-xs font-bold uppercase tracking-widest mb-4">
            {dict.home.trustBadge}
          </span>
          <h2 className="font-display-md text-3xl md:text-5xl font-black text-on-surface dark:text-white tracking-tight mb-6">
            {dict.home.trustHeadingTop} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              {dict.home.trustHeadingHighlight}
            </span>
          </h2>
          <p className="text-on-surface-variant dark:text-[#E2E8F0] text-lg leading-relaxed">
            {dict.home.trustSub}
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {features.map((item, index) => {
            const IconComponent = ICONS[index % ICONS.length];
            return (
              <div
                key={index}
                className="glass-card p-8 rounded-3xl border border-outline-variant/30 dark:border-white/10 hover:border-primary/50 dark:hover:border-primary/50 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group shadow-sm hover:shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 dark:bg-primary/20 flex items-center justify-center text-primary dark:text-[#FF5E89] group-hover:scale-110 transition-transform">
                      <IconComponent className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-surface-container dark:bg-white/5 text-on-surface-variant dark:text-[#E2E8F0]">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="font-bold text-xl text-on-surface dark:text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant dark:text-[#E2E8F0] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Explore Our Partner Streaming Apps */}
        <div className="glass-card p-6 md:p-8 rounded-3xl border border-outline-variant/30 dark:border-white/10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-xl md:text-2xl text-on-surface dark:text-white mb-1">
                {dict.home.exploreAppsHeading}
              </h3>
              <p className="text-sm text-on-surface-variant dark:text-[#E2E8F0]">
                {dict.home.exploreAppsSub}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                href="/application-policies"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-on-surface dark:text-white hover:text-primary transition-colors"
              >
                <span>{isHi ? 'सभी ऐप नीतियाँ' : 'All App Policies'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/earning-apps"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-primary dark:text-[#FF5E89] hover:underline"
              >
                <span>{t('commonButtons.compareAllApps')}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {HOMEPAGE_PARTNER_APPS.map((appItem, idx) => {
              const displayLabel = isHi ? appItem.displayName.hi : appItem.displayName.en;
              const agentHref = appItem.registration.agentUrl || `/become-an-agent?app=${appItem.querySlug}#apply`;
              const hostHref = appItem.registration.hostUrl;
              const isDropdownOpen = openDropdownId === appItem.id;
              const gridPlacementClass =
                idx === 3
                  ? 'lg:col-span-2 lg:col-start-2'
                  : idx === 4
                    ? 'sm:max-lg:col-span-2 sm:max-lg:w-full sm:max-lg:max-w-[calc(50%-0.5rem)] sm:max-lg:mx-auto lg:col-span-2 lg:col-start-4'
                    : 'lg:col-span-2';

              return (
                <div
                  key={appItem.id}
                  className={`${gridPlacementClass} ${
                    isDropdownOpen ? 'z-40' : 'z-10'
                  } relative rounded-2xl border border-outline-variant/30 dark:border-white/10 bg-surface dark:bg-white/5 p-5 flex flex-col justify-between gap-4 hover:border-primary/50 transition-colors`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-11 h-11 rounded-xl bg-white p-1 border border-black/10 shrink-0 flex items-center justify-center shadow-xs">
                        <Image
                          src={appItem.logo}
                          alt={`${appItem.name} logo`}
                          width={36}
                          height={36}
                          className="w-full h-full object-contain rounded-lg"
                          loading="lazy"
                        />
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-bold text-base text-on-surface dark:text-white truncate">
                          {displayLabel}
                        </h4>
                        <p className="text-xs text-on-surface-variant dark:text-[#CBD5E1] mt-0.5 line-clamp-1">
                          {appItem.regionalAlias
                            ? isHi
                              ? appItem.regionalAlias.hi
                              : appItem.regionalAlias.en
                            : dict.home.freeWeeklyTag}
                        </p>
                      </div>
                    </div>
                    <PolicyDownloadDropdown
                      app={appItem}
                      source="explore_partner_apps"
                      variant="surface"
                      onOpenAppDownload={(targetApp) => setDownloadApp(targetApp)}
                      onOpenChange={(isOpen) => setOpenDropdownId(isOpen ? appItem.id : null)}
                    />
                  </div>

                  <div className="space-y-2">
                    <div className={appItem.registration.hostAvailable && hostHref ? 'grid grid-cols-2 gap-2' : 'grid grid-cols-1 gap-2'}>
                      {appItem.registration.agentIsExternal ? (
                        <a
                          href={agentHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackRegistrationClick({
                              app: appItem.name,
                              role: 'agent',
                              destination: agentHref,
                              source: 'explore_partner_apps',
                            })
                          }
                          className="min-h-[42px] px-2.5 py-2 rounded-full btn-gradient text-white font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-1 shadow text-center leading-tight"
                        >
                          <span>{t('commonButtons.becomeAgent')}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      ) : (
                        <Link
                          href={agentHref}
                          onClick={() => {
                            trackRegistrationClick({
                              app: appItem.name,
                              role: 'agent',
                              destination: agentHref,
                              source: 'explore_partner_apps',
                            });
                            trackCtaClick({
                              label: t('commonButtons.becomeAgent'),
                              destination: agentHref,
                              source: 'explore_partner_apps',
                              app: appItem.name,
                            });
                          }}
                          className="min-h-[42px] px-2.5 py-2 rounded-full btn-gradient text-white font-bold text-xs sm:text-sm inline-flex items-center justify-center shadow text-center leading-tight"
                        >
                          {t('commonButtons.becomeAgent')}
                        </Link>
                      )}

                      {appItem.registration.hostAvailable && hostHref && (
                        appItem.registration.hostIsExternal ? (
                          <a
                            href={hostHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() =>
                              trackRegistrationClick({
                                app: appItem.name,
                                role: 'host',
                                destination: hostHref,
                                source: 'explore_partner_apps',
                              })
                            }
                            className="min-h-[42px] px-2.5 py-2 rounded-full border border-outline-variant/50 dark:border-white/20 text-on-surface dark:text-white font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-1 hover:bg-primary/5 transition-colors text-center leading-tight"
                          >
                            <span>{t('commonButtons.becomeHost')}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          </a>
                        ) : (
                          <Link
                            href={hostHref}
                            onClick={() => {
                              trackRegistrationClick({
                                app: appItem.name,
                                role: 'host',
                                destination: hostHref,
                                source: 'explore_partner_apps',
                              });
                              trackCtaClick({
                                label: t('commonButtons.becomeHost'),
                                destination: hostHref,
                                source: 'explore_partner_apps',
                                app: appItem.name,
                              });
                            }}
                            className="min-h-[42px] px-2.5 py-2 rounded-full border border-outline-variant/50 dark:border-white/20 text-on-surface dark:text-white font-bold text-xs sm:text-sm inline-flex items-center justify-center hover:bg-primary/5 transition-colors text-center leading-tight"
                          >
                            {t('commonButtons.becomeHost')}
                          </Link>
                        )
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1 text-xs">
                      <button
                        type="button"
                        onClick={() => {
                          trackAppDownloadClick({
                            app: appItem.name,
                            platform: 'modal_open',
                            source: 'explore_partner_apps',
                          });
                          setDownloadApp(appItem);
                        }}
                        className="inline-flex items-center gap-1.5 font-bold text-primary dark:text-[#D2BBFF] hover:underline cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{isHi ? 'ऐप डाउनलोड करें' : 'Download App'}</span>
                      </button>

                      <Link
                        href={appItem.policy.pageUrl}
                        className="font-semibold text-on-surface-variant dark:text-[#CBD5E1] hover:text-primary transition-colors"
                      >
                        {isHi ? 'नीति देखें →' : 'View Policy →'}
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <AppDownloadModal
        app={downloadApp}
        open={Boolean(downloadApp)}
        source="explore_partner_apps"
        onClose={() => setDownloadApp(null)}
      />
    </section>
  );
}
