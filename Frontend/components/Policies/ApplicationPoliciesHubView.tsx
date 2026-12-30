'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Clock, Download, FileText, ShieldCheck } from 'lucide-react';
import { HOMEPAGE_PARTNER_APPS, type PartnerAppConfig } from '@/lib/partner-apps-config';
import { trackPolicyPdfDownload } from '@/lib/analytics';
import { useI18n } from '@/lib/i18n';
import { AppDownloadModal } from '@/components/PartnerApps/AppDownloadModal';
import { PolicyDownloadDropdown } from '@/components/PartnerApps/PolicyDownloadDropdown';

const ROMAN_SOURCE_LABELS: Record<string, string> = {
  chamet: 'Livengage Official Chamet Host aur Agency Policy Guide',
  'niki-live': 'Livengage Official NIKI Live Host, Agency aur Coin Seller Policy Guide',
  vone: 'Vone App ke liye dedicated policy document upload pending hai',
  'crush-live': 'Livengage Official Crush Live Host aur Agency Policy Guide',
  takka: 'Official Takka policy document upload pending hai',
  'poppo-live':
    'Livengage Poppo Live Host, Agency, Coin Seller aur Star/Rocket Policy Guide (Approval Pending)',
};

export function ApplicationPoliciesHubView() {
  const { locale } = useI18n();
  const isHi = locale === 'hi';
  const [downloadApp, setDownloadApp] = useState<PartnerAppConfig | null>(null);
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background text-on-background pt-28 pb-24 overflow-x-clip">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
        <header className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary dark:text-[#D2BBFF] text-xs font-extrabold uppercase tracking-wider">
            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
            {isHi ? 'Official App Policies' : 'Official Application Policies'}
          </span>
          <h1 className="font-display-lg text-3xl sm:text-5xl font-black text-on-surface dark:text-white leading-tight">
            {isHi ? 'Partner App Policy aur Rules Hub' : 'Partner Application Policy Hub'}
          </h1>
          <p className="text-base sm:text-lg text-on-surface-variant dark:text-[#CBD5E1] leading-relaxed">
            {isHi
              ? 'Hamare 5 major partner apps ke liye verified host rules, agency commission slabs, withdrawal process aur official PDF documents yahan padhein.'
              : 'Review verified host rules, agency commission slabs, withdrawal mechanics, and official downloadable PDFs across our five core partner applications.'}
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {HOMEPAGE_PARTNER_APPS.map((app, idx) => {
            const isVerified = app.policy.status === 'verified';
            const isDropdownOpen = openDropdownId === app.id;
            const gridPlacementClass =
              idx === 3
                ? 'lg:col-span-2 lg:col-start-2'
                : idx === 4
                  ? 'md:max-lg:col-span-2 md:max-lg:w-full md:max-lg:max-w-[calc(50%-0.75rem)] md:max-lg:mx-auto lg:col-span-2 lg:col-start-4'
                  : 'lg:col-span-2';
            return (
              <article
                key={app.id}
                className={`${gridPlacementClass} ${
                  isDropdownOpen ? 'z-40' : 'z-10'
                } relative rounded-3xl bg-surface-container-lowest dark:bg-[#140724] border border-outline-variant/30 dark:border-white/10 p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-sm hover:border-primary/50 transition-colors`}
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
                        <h2 className="font-extrabold text-xl text-on-surface dark:text-white truncate">
                          {isHi ? app.displayName.hi : app.displayName.en}
                        </h2>
                        <span
                          className={`inline-flex items-center gap-1 text-[11px] font-bold ${
                            isVerified
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-amber-700 dark:text-amber-400'
                          }`}
                        >
                          {isVerified ? (
                            <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          ) : (
                            <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          )}
                          {isVerified
                            ? isHi
                              ? 'Verified Policy Available'
                              : 'Verified Policy Live'
                            : isHi
                              ? 'Policy Document Pending'
                              : 'Policy Document Pending'}
                        </span>
                      </div>
                    </div>

                    <PolicyDownloadDropdown
                      app={app}
                      source="application_policies_hub"
                      variant="surface"
                      romanHindi
                      onOpenAppDownload={(targetApp) => setDownloadApp(targetApp)}
                      onOpenChange={(isOpen) => setOpenDropdownId(isOpen ? app.id : null)}
                    />
                  </div>

                  <p className="text-sm text-on-surface-variant dark:text-[#CBD5E1] leading-relaxed">
                    {isHi ? ROMAN_SOURCE_LABELS[app.id] || app.policy.sourceLabel.en : app.policy.sourceLabel.en}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-4 border-t border-outline-variant/20 dark:border-white/10">
                  <Link
                    href={app.policy.pageUrl}
                    className="flex-1 min-h-[42px] px-4 py-2 rounded-full btn-gradient text-white font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5"
                  >
                    <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isHi ? 'Policy Dekhein' : 'View Policy'}</span>
                  </Link>

                  {app.policy.pdfUrl && (
                    <a
                      href={app.policy.pdfUrl}
                      download
                      onClick={() =>
                        trackPolicyPdfDownload({
                          app: app.name,
                          pdfUrl: app.policy.pdfUrl || '',
                          source: 'application_policies_hub',
                        })
                      }
                      className="min-h-[42px] px-4 py-2 rounded-full border border-outline-variant/50 dark:border-white/20 text-on-surface dark:text-white font-bold text-xs inline-flex items-center justify-center gap-1.5 hover:bg-primary/10 transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>PDF</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Livengage Governance & Guidelines Links */}
        <section className="rounded-3xl bg-surface-container dark:bg-white/5 border border-outline-variant/30 dark:border-white/10 p-6 sm:p-8 space-y-4">
          <h2 className="font-headline-lg text-xl sm:text-2xl font-extrabold text-on-surface dark:text-white">
            {isHi ? 'Livengage Legal aur Compliance Guidelines' : 'Livengage Legal & Compliance Guidelines'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm font-bold">
            {[
              { href: '/agent-guidelines', en: 'Agent Guidelines', hi: 'Agent Guidelines' },
              { href: '/host-guidelines', en: 'Host Guidelines', hi: 'Host Guidelines' },
              { href: '/disclaimer', en: 'Disclaimer & Zero-Fee Notice', hi: 'Disclaimer aur Zero-Fee Notice' },
              { href: '/cookie-policy', en: 'Cookie Policy', hi: 'Cookie Policy' },
              { href: '/privacy-policy', en: 'Privacy Policy', hi: 'Privacy Policy' },
              { href: '/terms-and-conditions', en: 'Terms & Conditions', hi: 'Terms & Conditions' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="p-4 rounded-2xl bg-surface-container-lowest dark:bg-white/5 border border-outline-variant/25 dark:border-white/10 hover:border-primary transition-colors text-on-surface dark:text-white"
              >
                {isHi ? item.hi : item.en} →
              </Link>
            ))}
          </div>
        </section>
      </div>

      <AppDownloadModal
        app={downloadApp}
        open={Boolean(downloadApp)}
        source="application_policies_hub"
        onClose={() => setDownloadApp(null)}
      />
    </div>
  );
}
