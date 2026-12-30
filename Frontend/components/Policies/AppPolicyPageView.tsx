'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  ChevronDown,
  Clock,
  Download,
  FileText,
  Info,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import type { PartnerAppConfig } from '@/lib/partner-apps-config';
import type { AppPolicyDocument } from '@/data/app-policies';
import {
  trackPolicyPageView,
  trackPolicyPdfDownload,
  trackRegistrationClick,
} from '@/lib/analytics';
import { useI18n } from '@/lib/i18n';
import { TrackedWhatsAppLink } from '@/components/TrackedWhatsAppLink';

interface AppPolicyPageViewProps {
  app: PartnerAppConfig;
  policy: AppPolicyDocument;
}

export function AppPolicyPageView({ app, policy }: AppPolicyPageViewProps) {
  const { locale, t } = useI18n();
  const isHi = locale === 'hi';
  const p = app.palette;

  useEffect(() => {
    trackPolicyPageView({
      app: app.name,
      policyStatus: policy.status,
    });
  }, [app.name, policy.status]);

  const displayName = isHi ? app.displayName.hi : app.displayName.en;
  const agentHref = app.registration.agentUrl;

  return (
    <div className="min-h-screen bg-background text-on-background pt-24 sm:pt-28 pb-24 overflow-x-clip">
      {/* Unpublished / Draft Notice for Poppo Live */}
      {policy.status === 'unpublished' && (
        <div className="bg-amber-600 text-white py-3 px-4 text-center text-xs sm:text-sm font-bold">
          {isHi
            ? 'Reference Policy Page (Unpublished Draft) — Approval milne tak public navigation aur search index se bahar.'
            : 'Internal Policy Reference (Unpublished / Noindex) — Excluded from public navigation and search indexing until approved.'}
        </div>
      )}

      {/* Branded Policy Header */}
      <section
        style={{ background: p.heroGradient, color: p.heroInk }}
        className="py-12 sm:py-16 border-b border-outline-variant/20"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href={policy.status === 'unpublished' ? '/application-policies' : app.routePath}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold underline underline-offset-4 hover:opacity-80"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>
                {policy.status === 'unpublished'
                  ? isHi
                    ? 'Sabhi App Policies par wapas jayein'
                    : 'Back to Application Policies'
                  : isHi
                    ? `${displayName} page par wapas jayein`
                    : `Back to ${displayName} Agency Page`}
              </span>
            </Link>

            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/90 text-[#0F172A] text-xs font-extrabold shadow-xs">
              {policy.status === 'verified' ? (
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
              ) : (
                <Clock className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />
              )}
              <span>
                {policy.status === 'verified'
                  ? isHi
                    ? 'Official Policy Document se Verified'
                    : 'Verified Policy Guide'
                  : policy.status === 'pending'
                    ? isHi
                      ? 'Policy Document Pending hai'
                      : 'Policy Document Pending'
                    : isHi
                      ? 'Reference Draft'
                      : 'Reference Draft'}
              </span>
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-2xl bg-white p-2 shadow-md border border-black/10 shrink-0">
                <Image
                  src={app.logo}
                  alt={`${app.name} official logo`}
                  width={56}
                  height={56}
                  priority
                  className="w-full h-full object-contain rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <h1 className="font-display-lg text-3xl sm:text-4xl lg:text-5xl font-black leading-tight">
                  {isHi ? `${displayName} Official Policy Guide` : `${displayName} Official Policy Guide`}
                </h1>
                <p style={{ color: p.heroSoft }} className="text-sm sm:text-base max-w-2xl leading-relaxed">
                  {isHi ? policy.overview.hi : policy.overview.en}
                </p>
                <p style={{ color: p.heroSoft }} className="text-xs font-bold opacity-85">
                  {isHi ? policy.documentDate.hi : policy.documentDate.en}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 shrink-0">
              {policy.pdfUrl && (
                <a
                  href={policy.pdfUrl}
                  download
                  onClick={() =>
                    trackPolicyPdfDownload({
                      app: app.name,
                      pdfUrl: policy.pdfUrl || '',
                      source: 'policy_page_header',
                    })
                  }
                  style={{ backgroundColor: p.buttonBg, color: p.buttonText }}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-extrabold text-sm shadow-lg hover:opacity-95 transition-opacity min-h-[48px]"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>{isHi ? 'Policy PDF Download karein' : 'Download Policy PDF'}</span>
                </a>
              )}

              {app.registration.agentAvailable && agentHref && (
                app.registration.agentIsExternal ? (
                  <a
                    href={agentHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackRegistrationClick({
                        app: app.name,
                        role: 'agent',
                        destination: agentHref,
                        source: 'policy_page_header',
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-6 py-3.5 rounded-full bg-white text-[#0F172A] border border-black/15 font-extrabold text-sm shadow-md hover:bg-gray-50 transition-colors min-h-[48px]"
                  >
                    <span>{isHi ? 'Agent Banein' : t('commonButtons.becomeAgent')}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    href={agentHref}
                    className="inline-flex items-center gap-1.5 px-6 py-3.5 rounded-full bg-white text-[#0F172A] border border-black/15 font-extrabold text-sm shadow-md hover:bg-gray-50 transition-colors min-h-[48px]"
                  >
                    <span>{isHi ? 'Agent Banein' : t('commonButtons.becomeAgent')}</span>
                  </Link>
                )
              )}
            </div>
          </div>

          {/* Key Policy Highlights */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
            {policy.highlights.map((h, i) => (
              <div
                key={i}
                className="rounded-2xl bg-white/90 text-[#0F172A] p-4 border border-black/10 shadow-xs"
              >
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#475569]">
                  {isHi ? h.label.hi : h.label.en}
                </div>
                <div className="font-extrabold text-sm sm:text-base mt-1 leading-snug">
                  {h.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 space-y-12">
        {/* Quick Jump Links */}
        {policy.sections.length > 1 && (
          <nav
            aria-label={isHi ? 'Policy sections' : 'Policy sections'}
            className="flex flex-wrap items-center gap-2.5 p-4 rounded-2xl bg-surface-container-low dark:bg-white/5 border border-outline-variant/30 dark:border-white/10"
          >
            <span className="text-xs font-extrabold uppercase tracking-wider text-on-surface-variant mr-2 inline-flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              {isHi ? 'Section:' : 'Jump to:'}
            </span>
            {policy.sections.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold bg-surface dark:bg-white/10 border border-outline-variant/30 dark:border-white/15 hover:border-primary transition-colors"
              >
                {sec.partLabel
                  ? isHi
                    ? sec.partLabel.hi
                    : sec.partLabel.en
                  : isHi
                    ? sec.heading.hi
                    : sec.heading.en}
              </a>
            ))}
          </nav>
        )}

        {/* Policy Sections */}
        {policy.sections.map((sec) => (
          <section
            key={sec.id}
            id={sec.id}
            className="rounded-3xl bg-surface-container-lowest dark:bg-[#140724] border border-outline-variant/30 dark:border-white/10 p-6 sm:p-8 lg:p-10 space-y-6 shadow-sm scroll-mt-28"
          >
            <div className="space-y-2">
              {sec.partLabel && (
                <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary dark:text-[#D2BBFF] text-xs font-extrabold uppercase tracking-wider">
                  {isHi ? sec.partLabel.hi : sec.partLabel.en}
                </span>
              )}
              <h2 className="font-display-md text-2xl sm:text-3xl font-black text-on-surface dark:text-white">
                {isHi ? sec.heading.hi : sec.heading.en}
              </h2>
              {sec.intro && (
                <p className="text-sm sm:text-base text-on-surface-variant dark:text-[#CBD5E1] leading-relaxed">
                  {isHi ? sec.intro.hi : sec.intro.en}
                </p>
              )}
            </div>

            {sec.callout && (
              <div
                className={`rounded-2xl p-4 sm:p-5 flex items-start gap-3 text-sm sm:text-base font-medium leading-relaxed ${
                  sec.callout.tone === 'warning'
                    ? 'bg-red-50 dark:bg-red-950/50 border border-red-300 dark:border-red-700 text-red-900 dark:text-red-100'
                    : 'bg-blue-50 dark:bg-blue-950/50 border border-blue-300 dark:border-blue-700 text-blue-900 dark:text-blue-100'
                }`}
              >
                {sec.callout.tone === 'warning' ? (
                  <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <Info className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <span>{isHi ? sec.callout.text.hi : sec.callout.text.en}</span>
              </div>
            )}

            {sec.bullets && sec.bullets.length > 0 && (
              <ul className="space-y-2.5 list-disc pl-5 text-sm sm:text-base text-on-surface-variant dark:text-[#E2E8F0] leading-relaxed">
                {sec.bullets.map((b, idx) => (
                  <li key={idx}>{isHi ? b.hi : b.en}</li>
                ))}
              </ul>
            )}

            {/* Accessible Responsive HTML Tables */}
            {sec.tables && sec.tables.length > 0 && (
              <div className="space-y-6 pt-2">
                {sec.tables.map((tbl, tIdx) => (
                  <div key={tIdx} className="space-y-2">
                    <h3 className="font-bold text-base sm:text-lg text-on-surface dark:text-white">
                      {isHi ? tbl.caption.hi : tbl.caption.en}
                    </h3>
                    <div
                      role="region"
                      aria-label={isHi ? tbl.caption.hi : tbl.caption.en}
                      tabIndex={0}
                      className="responsive-table-wrap border border-outline-variant/40 dark:border-white/15 bg-surface dark:bg-white/[0.03]"
                    >
                      <table className="policy-table min-w-[500px] text-sm">
                        <thead>
                          <tr className="bg-surface-container dark:bg-white/10 text-on-surface dark:text-white border-b border-outline-variant/40 dark:border-white/15">
                            {tbl.headers.map((h, hIdx) => (
                              <th key={hIdx} scope="col" className="font-extrabold text-xs uppercase tracking-wider">
                                {isHi ? h.hi : h.en}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {tbl.rows.map((row, rIdx) => (
                            <tr
                              key={rIdx}
                              className="border-b border-outline-variant/25 dark:border-white/10 even:bg-surface-container-low/50 dark:even:bg-white/[0.02]"
                            >
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={
                                    cIdx === 0
                                      ? 'font-bold text-on-surface dark:text-white'
                                      : 'text-on-surface-variant dark:text-[#E2E8F0]'
                                  }
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    {tbl.footnote && (
                      <p className="text-xs text-on-surface-variant dark:text-[#94A3B8] leading-relaxed">
                        {isHi ? tbl.footnote.hi : tbl.footnote.en}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Official Step-by-Step Visual Screenshots from app-policy */}
            {sec.images && sec.images.length > 0 && (
              <div className="pt-4 space-y-3">
                <h3 className="font-bold text-sm uppercase tracking-wider text-on-surface-variant dark:text-[#CBD5E1]">
                  {isHi ? 'Official Step-by-Step Guide Screenshots' : 'Official Visual Walkthrough Screenshots'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {sec.images.map((img, iIdx) => (
                    <figure
                      key={iIdx}
                      className="rounded-2xl overflow-hidden border border-outline-variant/30 dark:border-white/15 bg-surface-container-low dark:bg-black/30 flex flex-col"
                    >
                      <div className="relative w-full aspect-[4/3] bg-black/5 dark:bg-black/40">
                        <Image
                          src={img.src}
                          alt={isHi ? img.caption.hi : img.caption.en}
                          fill
                          loading="lazy"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 340px"
                          className="object-contain p-2"
                        />
                      </div>
                      <figcaption className="p-3 text-xs font-semibold text-on-surface-variant dark:text-[#CBD5E1] border-t border-outline-variant/20 dark:border-white/10">
                        {isHi ? img.caption.hi : img.caption.en}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            )}
          </section>
        ))}

        {/* Policy FAQs */}
        {policy.faqs.length > 0 && (
          <section className="space-y-4">
            <h2 className="font-display-md text-2xl sm:text-3xl font-black text-on-surface dark:text-white">
              {isHi ? 'Policy se jude Sawal-Jawab (FAQ)' : 'Policy Frequently Asked Questions'}
            </h2>
            <div className="space-y-3">
              {policy.faqs.map((faq, idx) => (
                <details
                  key={idx}
                  open={idx === 0}
                  className="rounded-2xl border border-outline-variant/30 dark:border-white/15 bg-surface-container-lowest dark:bg-[#140724] p-5 sm:p-6 group"
                >
                  <summary className="list-none flex items-center justify-between gap-4 cursor-pointer font-bold text-base sm:text-lg text-on-surface dark:text-white">
                    <span>{isHi ? faq.question.hi : faq.question.en}</span>
                    <ChevronDown className="w-5 h-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="mt-3 text-sm sm:text-base text-on-surface-variant dark:text-[#CBD5E1] leading-relaxed">
                    {isHi ? faq.answer.hi : faq.answer.en}
                  </p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* Official Disclaimer + Livengage Support CTA */}
        <section className="rounded-3xl bg-surface-container dark:bg-white/5 border border-outline-variant/35 dark:border-white/15 p-6 sm:p-8 space-y-4">
          <p className="text-xs sm:text-sm text-on-surface-variant dark:text-[#CBD5E1] leading-relaxed">
            {isHi ? policy.disclaimer.hi : policy.disclaimer.en}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {policy.pdfUrl && (
              <a
                href={policy.pdfUrl}
                download
                onClick={() =>
                  trackPolicyPdfDownload({
                    app: app.name,
                    pdfUrl: policy.pdfUrl || '',
                    source: 'policy_page_footer',
                  })
                }
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full btn-gradient text-white font-bold text-sm shadow-md min-h-[46px]"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>{isHi ? 'Official PDF Download karein' : 'Download Full Policy PDF'}</span>
              </a>
            )}
            <TrackedWhatsAppLink
              app={app.analyticsKey}
              source="policy_page_support"
              message={`Hello Livengage! I have a question regarding the ${app.name} policy guide.`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#15803D] hover:bg-[#166534] text-white font-bold text-sm shadow-md transition-colors min-h-[46px]"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>{isHi ? 'WhatsApp par Policy Help' : 'Policy Help on WhatsApp'}</span>
            </TrackedWhatsAppLink>
          </div>
        </section>
      </div>
    </div>
  );
}
