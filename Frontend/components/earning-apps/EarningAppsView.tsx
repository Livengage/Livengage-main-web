'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Download, FileText } from 'lucide-react';
import { HOMEPAGE_PARTNER_APPS, type PartnerAppConfig } from '@/lib/partner-apps-config';
import {
  trackAppDownloadClick,
  trackRegistrationClick,
} from '@/lib/analytics';
import { useI18n } from '@/lib/i18n';
import { AppDownloadModal } from '@/components/PartnerApps/AppDownloadModal';
import { PolicyDownloadDropdown } from '@/components/PartnerApps/PolicyDownloadDropdown';

const FAQS_DATA = {
  en: [
    {
      question: 'Which live streaming app is best for starting an agency?',
      answer:
        'Chamet (Chill Chat in India), NIKI Live, Vone App, Crush Live, and Takka each serve different creator strengths. Chamet leads in 1-on-1 video calls (5%–24% rolling tiers), NIKI Live offers weekly Monday agency commissions (4%–20%), and Crush Live features A1–A5 tiers with 24-hour payouts.',
    },
    {
      question: 'Can I manage creator teams on multiple apps at once?',
      answer:
        'Yes. Many Livengage agency partners recruit across Chamet, NIKI Live, Vone App, Crush Live, and Takka simultaneously as long as they follow each platform’s anti-poaching rules.',
    },
    {
      question: 'Do I need to pay any registration fee?',
      answer:
        'No. Livengage registration is 100% free for both agents and hosts. Never pay any upfront joining fee.',
    },
  ],
  hi: [
    {
      question: 'एजेंसी शुरू करने के लिए कौन सा लाइव स्ट्रीमिंग ऐप सबसे अच्छा है?',
      answer:
        'Chamet (भारत में Chill Chat), NIKI Live, Vone App, Crush Live और Takka सभी अलग-अलग क्रिएटर श्रेणियों के लिए उपयुक्त हैं। Chamet 1-ऑन-1 वीडियो कॉल (5%–24%), NIKI Live साप्ताहिक सोमवार कमीशन (4%–20%) और Crush Live A1–A5 स्लैब व 24 घंटे विथड्रॉल के लिए लोकप्रिय हैं।',
    },
    {
      question: 'क्या मैं एक साथ कई ऐप्स पर एजेंसी संचालित कर सकता हूँ?',
      answer:
        'हाँ, बशर्ते प्रत्येक प्लेटफॉर्म के नियमों और एंटी-पोचिंग नीतियों का पालन किया जाए।',
    },
    {
      question: 'क्या जुड़ने के लिए कोई रजिस्ट्रेशन शुल्क लगता है?',
      answer:
        'नहीं। Livengage पर एजेंट्स और होस्ट्स दोनों के लिए पंजीकरण 100% मुफ्त है।',
    },
  ],
};

export function EarningAppsView() {
  const { isHindi, dict, t } = useI18n();
  const ea = dict.earningApps;
  const faqs = isHindi ? FAQS_DATA.hi : FAQS_DATA.en;
  const [downloadApp, setDownloadApp] = useState<PartnerAppConfig | null>(null);
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);

  return (
    <section className="px-6 md:px-12 max-w-7xl mx-auto py-16">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-4">
          {ea.badge}
        </span>
        <h1 className="font-display-lg text-4xl md:text-5xl font-black text-on-surface dark:text-white mb-6">
          {ea.title}
        </h1>
        <p className="text-on-surface-variant text-lg leading-relaxed">{ea.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-7 mb-20">
        {HOMEPAGE_PARTNER_APPS.map((app, idx) => {
          const displayName = isHindi ? app.displayName.hi : app.displayName.en;
          const agentHref = app.registration.agentUrl || `/become-an-agent?app=${app.querySlug}#apply`;
          const hostHref = app.registration.hostUrl;
          const isDropdownOpen = openDropdownId === app.id;
          const gridPlacementClass =
            idx === 3
              ? 'lg:col-span-2 lg:col-start-2'
              : idx === 4
                ? 'md:max-lg:col-span-2 md:max-lg:w-full md:max-lg:max-w-[calc(50%-0.875rem)] md:max-lg:mx-auto lg:col-span-2 lg:col-start-4'
                : 'lg:col-span-2';

          return (
            <div
              key={app.id}
              className={`${gridPlacementClass} ${
                isDropdownOpen ? 'z-40' : 'z-10'
              } relative glass-card p-7 rounded-3xl border border-outline-variant/30 flex flex-col justify-between gap-6 hover:border-primary/50 transition-all`}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-12 h-12 rounded-2xl bg-white p-1.5 border border-black/10 shrink-0 shadow-xs">
                      <Image
                        src={app.logo}
                        alt={`${app.name} official logo`}
                        width={40}
                        height={40}
                        className="w-full h-full object-contain rounded-lg"
                      />
                    </div>
                    <div className="min-w-0">
                      <h2 className="font-bold text-xl text-on-surface dark:text-white truncate">
                        {displayName}
                      </h2>
                      {app.regionalAlias && (
                        <p className="text-xs text-on-surface-variant truncate">
                          {isHindi ? app.regionalAlias.hi : app.regionalAlias.en}
                        </p>
                      )}
                    </div>
                  </div>
                  <PolicyDownloadDropdown
                    app={app}
                    source="earning_apps"
                    variant="surface"
                    onOpenAppDownload={(targetApp) => setDownloadApp(targetApp)}
                    onOpenChange={(isOpen) => setOpenDropdownId(isOpen ? app.id : null)}
                  />
                </div>

                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {isHindi ? app.content.shortDescription.hi : app.content.shortDescription.en}
                </p>

                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  {app.content.facts.slice(0, 2).map((fact, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl bg-surface-container dark:bg-white/5 p-3 border border-outline-variant/20"
                    >
                      <div className="font-extrabold text-sm text-on-surface dark:text-white">
                        {isHindi ? fact.value.hi : fact.value.en}
                      </div>
                      <div className="text-[11px] text-on-surface-variant mt-0.5 leading-snug">
                        {isHindi ? fact.label.hi : fact.label.en}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-outline-variant/30 space-y-3">
                <div className={app.registration.hostAvailable && hostHref ? 'grid grid-cols-2 gap-2' : 'grid grid-cols-1'}>
                  {app.registration.agentIsExternal ? (
                    <a
                      href={agentHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackRegistrationClick({
                          app: app.name,
                          role: 'agent',
                          destination: agentHref,
                          source: 'earning_apps',
                        })
                      }
                      className="min-h-[42px] px-3 py-2 rounded-full btn-gradient text-white text-xs font-bold inline-flex items-center justify-center gap-1"
                    >
                      <span>{t('commonButtons.becomeAgent')}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href={agentHref}
                      className="min-h-[42px] px-3 py-2 rounded-full btn-gradient text-white text-xs font-bold inline-flex items-center justify-center"
                    >
                      {t('commonButtons.becomeAgent')}
                    </Link>
                  )}

                  {app.registration.hostAvailable && hostHref && (
                    app.registration.hostIsExternal ? (
                      <a
                        href={hostHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackRegistrationClick({
                            app: app.name,
                            role: 'host',
                            destination: hostHref,
                            source: 'earning_apps',
                          })
                        }
                        className="min-h-[42px] px-3 py-2 rounded-full border border-outline-variant/50 dark:border-white/20 text-on-surface dark:text-white text-xs font-bold inline-flex items-center justify-center gap-1"
                      >
                        <span>{t('commonButtons.becomeHost')}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        href={hostHref}
                        className="min-h-[42px] px-3 py-2 rounded-full border border-outline-variant/50 dark:border-white/20 text-on-surface dark:text-white text-xs font-bold inline-flex items-center justify-center"
                      >
                        {t('commonButtons.becomeHost')}
                      </Link>
                    )
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                  <Link
                    href={app.routePath}
                    className="text-primary dark:text-[#D2BBFF] inline-flex items-center gap-1 hover:underline"
                  >
                    <span>{ea.viewGuide}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        trackAppDownloadClick({
                          app: app.name,
                          platform: 'modal_open',
                          source: 'earning_apps',
                        });
                        setDownloadApp(app);
                      }}
                      className="inline-flex items-center gap-1 text-on-surface dark:text-white hover:text-primary cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{isHindi ? 'डाउनलोड' : 'Download'}</span>
                    </button>
                    <Link
                      href={app.policy.pageUrl}
                      className="inline-flex items-center gap-1 text-on-surface-variant hover:text-primary"
                    >
                      <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{isHindi ? 'नीति' : 'Policy'}</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="max-w-4xl mx-auto">
        <h2 className="font-display-md text-3xl font-bold text-center text-on-surface dark:text-white mb-10">
          {ea.faqHeading}
        </h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="glass-card p-6 rounded-2xl border border-outline-variant/30">
              <h3 className="font-bold text-lg text-on-surface dark:text-white mb-2">
                {faq.question}
              </h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-xs text-on-surface-variant text-center leading-relaxed">
          {dict.appPages.incomeDisclaimer}
        </p>
      </div>

      <AppDownloadModal
        app={downloadApp}
        open={Boolean(downloadApp)}
        source="earning_apps_page"
        onClose={() => setDownloadApp(null)}
      />
    </section>
  );
}
