'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, CreditCard, Headphones, Lock, ArrowRight } from 'lucide-react';
import { SITE_STATS } from '@/constants/site-stats';
import { APP_CATALOG } from '@/lib/apps';
import { trackAppClick, trackCtaClick } from '@/lib/analytics';

export function TrustComplianceSection() {
  const complianceFeatures = [
    {
      icon: ShieldCheck,
      title: 'Direct Sub-Agency Representation',
      description:
        'Vone App (Poppo Live), Chill Chat (Chamet India), Livestream, Niki Live, aur Bigo Live par direct official agency ID onboarding.',
      tag: 'Direct Onboarding',
    },
    {
      icon: CreditCard,
      title: 'Har Hafte UPI / Bank Payouts',
      description:
        'Apni team ke hosts ki kamai par commission kamao – har hafte UPI/Bank mein, bina kisi hidden fees ke.',
      tag: 'Weekly Payouts',
    },
    {
      icon: Headphones,
      title: '24/7 Hindi & Hinglish Support',
      description:
        'Hosts jodo, unhe guide karo, aur har mahine kamao. Hamari team recruitment guide aur WhatsApp support deti hai.',
      tag: '24/7 Support',
    },
    {
      icon: Lock,
      title: '100% Free Shuru Karein',
      description:
        'Free mein agency shuru karo, hum training aur support denge. Koi joining fee ya advance payment nahi lagta.',
      tag: '0% Startup Fees',
    },
  ];

  return (
    <section className="py-[90px] relative overflow-hidden bg-surface-container-lowest/60 dark:bg-[#070110]/80 border-t border-outline-variant/30 dark:border-white/5">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-secondary-container/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary dark:text-[#FF5E89] text-xs font-bold uppercase tracking-widest mb-4">
            Verified Agency Network &amp; Trust
          </span>
          <h2 className="font-display-md text-3xl md:text-5xl font-black text-on-surface dark:text-white tracking-tight mb-6">
            Free mein agency shuru karo, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              hum training aur support denge.
            </span>
          </h2>
          <p className="text-on-surface-variant dark:text-[#E2E8F0] text-lg leading-relaxed">
            Livengage connects {SITE_STATS.creators} creators &amp; partner sub-agencies with official live-streaming platforms and 24/7 dedicated onboarding support.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {complianceFeatures.map((item, index) => {
            const IconComponent = item.icon;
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

        {/* Explore Our Partner Streaming Apps (Cards with Host Bano & Agent Bano) */}
        <div className="glass-card p-6 md:p-8 rounded-3xl border border-outline-variant/30 dark:border-white/10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-xl md:text-2xl text-on-surface dark:text-white mb-1">
                Explore Our Partner Streaming Apps
              </h3>
              <p className="text-sm text-on-surface-variant dark:text-[#E2E8F0]">
                Apna pasandida app chunein — seedhe Host Bano ya Agent Bano apply karein (selected app ke saath).
              </p>
            </div>
            <Link
              href="/earning-apps"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-primary dark:text-[#FF5E89] hover:underline shrink-0"
            >
              <span>Compare All Apps</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {APP_CATALOG.map((appItem) => {
              const hostHref = `/become-a-host?app=${appItem.querySlug}#apply`;
              const agentHref = `/become-an-agent?app=${appItem.querySlug}#apply`;

              return (
                <div
                  key={appItem.querySlug}
                  className="rounded-2xl border border-outline-variant/30 dark:border-white/10 bg-surface dark:bg-white/5 p-5 flex flex-col justify-between gap-4 hover:border-primary/50 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-bold text-base text-on-surface dark:text-white">
                        {appItem.label}
                      </h4>
                      <p className="text-xs text-on-surface-variant dark:text-[#CBD5E1] mt-1">
                        Free onboarding &bull; Weekly UPI/Bank payout
                      </p>
                    </div>
                    <Link
                      href={appItem.agencyPath}
                      onClick={() =>
                        trackAppClick({
                          app: appItem.option,
                          action: 'card',
                          source: 'explore_partner_apps',
                          destination: appItem.agencyPath,
                        })
                      }
                      className="text-xs font-bold text-primary dark:text-[#FF5E89] hover:underline shrink-0 inline-flex items-center gap-1"
                    >
                      <span>Details</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <Link
                      href={hostHref}
                      onClick={() => {
                        trackAppClick({
                          app: appItem.option,
                          action: 'host_bano',
                          source: 'explore_partner_apps',
                          destination: hostHref,
                        });
                        trackCtaClick({
                          label: 'Host Bano',
                          destination: hostHref,
                          source: 'explore_partner_apps',
                          app: appItem.option,
                        });
                      }}
                      className="min-h-[44px] px-3 py-2 rounded-full border border-outline-variant/50 dark:border-white/20 text-on-surface dark:text-white font-bold text-xs sm:text-sm inline-flex items-center justify-center hover:bg-primary/5 transition-colors"
                    >
                      Host Bano
                    </Link>
                    <Link
                      href={agentHref}
                      onClick={() => {
                        trackAppClick({
                          app: appItem.option,
                          action: 'agent_bano',
                          source: 'explore_partner_apps',
                          destination: agentHref,
                        });
                        trackCtaClick({
                          label: 'Agent Bano',
                          destination: agentHref,
                          source: 'explore_partner_apps',
                          app: appItem.option,
                        });
                      }}
                      className="min-h-[44px] px-3 py-2 rounded-full btn-gradient text-white font-bold text-xs sm:text-sm inline-flex items-center justify-center shadow"
                    >
                      Agent Bano
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
