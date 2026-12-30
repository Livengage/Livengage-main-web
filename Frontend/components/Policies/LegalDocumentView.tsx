'use client';

import React from 'react';
import Link from 'next/link';
import { AlertCircle, ArrowRight, CheckCircle2, FileText, MessageCircle } from 'lucide-react';
import type { LegalPageContent } from '@/data/legal-pages';
import { useI18n } from '@/lib/i18n';
import { TrackedWhatsAppLink } from '@/components/TrackedWhatsAppLink';

interface Props {
  content: LegalPageContent;
}

export function LegalDocumentView({ content }: Props) {
  const { locale } = useI18n();
  const isHi = locale === 'hi';

  return (
    <div className="min-h-screen bg-background text-on-background pt-28 pb-24 overflow-x-clip">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-10">
        {/* Header */}
        <header className="space-y-4 text-center">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary dark:text-[#D2BBFF] text-xs font-extrabold uppercase tracking-wider">
            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
            {isHi ? content.badge.hi : content.badge.en}
          </span>
          <h1 className="font-display-lg text-3xl sm:text-5xl font-black text-on-surface dark:text-white leading-tight">
            {isHi ? content.title.hi : content.title.en}
          </h1>
          <p className="text-base sm:text-lg text-on-surface-variant dark:text-[#CBD5E1] max-w-2xl mx-auto leading-relaxed">
            {isHi ? content.subtitle.hi : content.subtitle.en}
          </p>
          <p className="text-xs font-bold text-on-surface-variant">
            {isHi ? content.lastUpdated.hi : content.lastUpdated.en}
          </p>
        </header>

        {/* Owner Review Notice (transparent governance per Section 11) */}
        {content.ownerApprovalNote && (
          <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700/60 p-4 sm:p-5 flex items-start gap-3 text-xs sm:text-sm text-amber-950 dark:text-amber-100 leading-relaxed">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{isHi ? content.ownerApprovalNote.hi : content.ownerApprovalNote.en}</span>
          </div>
        )}

        {/* Legal Sections */}
        <div className="space-y-6">
          {content.sections.map((section, idx) => (
            <section
              key={idx}
              className="rounded-3xl bg-surface-container-lowest dark:bg-[#140724] border border-outline-variant/30 dark:border-white/10 p-6 sm:p-8 space-y-4 shadow-sm"
            >
              <h2 className="font-headline-lg text-xl sm:text-2xl font-extrabold text-on-surface dark:text-white">
                {isHi ? section.heading.hi : section.heading.en}
              </h2>
              {section.paragraphs.map((para, pIdx) => (
                <p
                  key={pIdx}
                  className="text-sm sm:text-base text-on-surface-variant dark:text-[#E2E8F0] leading-relaxed"
                >
                  {isHi ? para.hi : para.en}
                </p>
              ))}
              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-2.5 pt-1">
                  {section.bullets.map((b, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-on-surface-variant dark:text-[#E2E8F0] leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-primary dark:text-[#D2BBFF] shrink-0 mt-1" aria-hidden="true" />
                      <span>{isHi ? b.hi : b.en}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Footer Legal Cross-Links */}
        <div className="rounded-3xl bg-surface-container dark:bg-white/5 border border-outline-variant/30 dark:border-white/10 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-bold text-base sm:text-lg text-on-surface dark:text-white">
              {isHi ? 'अन्य नीतियाँ और सहायता' : 'Related Policies & Support'}
            </h3>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs sm:text-sm font-semibold text-primary dark:text-[#D2BBFF]">
              <Link href="/privacy-policy" className="hover:underline">
                {isHi ? 'गोपनीयता नीति' : 'Privacy Policy'}
              </Link>
              <Link href="/terms-and-conditions" className="hover:underline">
                {isHi ? 'नियम एवं शर्तें' : 'Terms & Conditions'}
              </Link>
              <Link href="/application-policies" className="hover:underline">
                {isHi ? 'ऐप नीतियाँ' : 'Application Policies'}
              </Link>
              <Link href="/contact-us" className="hover:underline inline-flex items-center gap-1">
                <span>{isHi ? 'संपर्क करें' : 'Contact Us'}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <TrackedWhatsAppLink
            app="general"
            source={`legal_${content.slug}`}
            message="Hello Livengage! I have a question regarding your legal policies and guidelines."
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#15803D] hover:bg-[#166534] text-white font-bold text-sm shadow-md transition-colors shrink-0 min-h-[46px]"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>{isHi ? 'WhatsApp सहायता' : 'WhatsApp Support'}</span>
          </TrackedWhatsAppLink>
        </div>
      </div>
    </div>
  );
}
