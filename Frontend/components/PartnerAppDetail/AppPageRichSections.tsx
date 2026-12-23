'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Smartphone,
  Wallet,
  Sparkles,
  BookOpen,
  MessageCircle,
  ShieldAlert,
  PlayCircle,
} from 'lucide-react';
import { AppRichContent } from '@/data/app-pages-content';
import { APP_RICH_CONTENT_HI } from '@/data/app-pages-hi';
import { TrackedWhatsAppLink } from '@/components/TrackedWhatsAppLink';
import { TrackedInviteLink } from '@/components/TrackedInviteLink';
import { useI18n } from '@/lib/i18n';

function InviteLinksButtons({
  appKey,
  inviteLinks,
  paddingClass,
}: {
  appKey: AppRichContent['appKey'];
  inviteLinks?: AppRichContent['inviteLinks'];
  paddingClass: string;
}) {
  const { t } = useI18n();
  if (!inviteLinks) return null;
  return (
    <>
      {inviteLinks.hostUrl && inviteLinks.hostLabel && (
        <TrackedInviteLink
          app={appKey}
          href={inviteLinks.hostUrl}
          className={`${paddingClass} rounded-full border border-primary/40 bg-primary/10 text-primary font-bold inline-flex items-center gap-2 hover:bg-primary/20 transition-colors`}
        >
          <span>{inviteLinks.hostLabel}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </TrackedInviteLink>
      )}
      <TrackedInviteLink
        app={appKey}
        href={inviteLinks.agentUrl}
        className={`${paddingClass} rounded-full border border-secondary/40 bg-secondary/10 text-secondary font-bold inline-flex items-center gap-2 hover:bg-secondary/20 transition-colors`}
      >
        <span>{appKey === 'vone' ? t('commonButtons.downloadVoneApp') : inviteLinks.agentLabel}</span>
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </TrackedInviteLink>
    </>
  );
}

export function AppPageRichSections({ content }: { content: AppRichContent }) {
  const { isHindi, dict, t } = useI18n();
  const ap = dict.appPages;
  const active = isHindi && APP_RICH_CONTENT_HI[content.slug] ? APP_RICH_CONTENT_HI[content.slug] : content;

  return (
    <div className="space-y-20 py-14">
      {active.crossLinkBanner && (
        <section className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-4 text-sm">
            <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-on-surface dark:text-white leading-relaxed">
              <strong className="text-amber-600 dark:text-amber-400">{active.crossLinkBanner.label}: </strong>
              {active.crossLinkBanner.textBefore}
              <Link href={active.crossLinkBanner.href} className="text-primary font-bold underline hover:opacity-80">
                {active.crossLinkBanner.linkText}
              </Link>
              {active.crossLinkBanner.textAfter}
            </p>
          </div>
        </section>
      )}

      {/* 1. Intro */}
      <section className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="glass-card p-8 md:p-12 rounded-3xl border border-outline-variant/30 dark:border-white/10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{active.indiaNameNote}</span>
          </div>
          <h2 className="font-display-md text-2xl md:text-4xl font-black text-on-surface dark:text-white mb-6">
            {active.introHeading}
          </h2>
          <div className="space-y-4 text-on-surface-variant text-base md:text-lg leading-relaxed max-w-4xl">
            {active.introParagraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="#apply"
              className="btn-gradient px-7 py-3.5 rounded-full text-white font-bold text-sm md:text-base inline-flex items-center gap-2 shadow-lg hover:scale-[1.02] transition-transform"
            >
              <span>
                {active.isExclusiveLanding
                  ? t('commonButtons.becomeVoneAgent')
                  : t('commonButtons.joinAsAgent')}
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <TrackedWhatsAppLink
              app={active.appKey}
              source={`${active.slug}_intro`}
              message={active.whatsappMessage}
              className="px-7 py-3.5 rounded-full border-2 border-[#25D366]/60 bg-[#25D366]/10 text-[#128C7E] dark:text-[#4ade80] font-bold text-sm md:text-base inline-flex items-center gap-2 hover:bg-[#25D366]/20 transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>{t('commonButtons.whatsappChat')}</span>
            </TrackedWhatsAppLink>
            <InviteLinksButtons
              appKey={active.appKey}
              inviteLinks={active.inviteLinks}
              paddingClass="px-6 py-3.5 text-sm md:text-base"
            />
            {!active.isExclusiveLanding && (
              <Link
                href="/earning-apps"
                className="px-6 py-3.5 rounded-full border border-outline-variant text-on-surface dark:text-white font-semibold text-sm md:text-base inline-flex items-center gap-2 hover:bg-surface-container transition-colors"
              >
                <span>{t('commonButtons.compareAllApps')}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* 2. Who Can Join & Requirements */}
      <section className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-display-md text-2xl md:text-3xl font-black text-on-surface dark:text-white">
              {active.whoCanJoinHeading}
            </h2>
            <p className="text-on-surface-variant leading-relaxed">{active.whoCanJoinIntro}</p>
            <ul className="space-y-3.5">
              {active.eligibilityBullets.map((b, i) => (
                <li key={i} className="flex items-start gap-3 text-sm md:text-base text-on-surface-variant">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 glass-card rounded-3xl border border-outline-variant/30 dark:border-white/10 overflow-hidden">
            <div className="px-6 py-4 bg-surface-container/70 dark:bg-white/5 border-b border-outline-variant/30 flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-primary" aria-hidden="true" />
              <h3 className="font-bold text-lg text-on-surface dark:text-white">
                {ap.requirementsHeading}
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[520px]">
                <thead>
                  <tr className="border-b border-outline-variant/30 text-xs uppercase tracking-wider text-on-surface-variant">
                    <th className="py-3.5 px-5 font-bold">{ap.categoryCol}</th>
                    <th className="py-3.5 px-5 font-bold">{ap.androidCol}</th>
                    <th className="py-3.5 px-5 font-bold">{ap.iosCol}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/20 text-sm">
                  {active.requirementsTable.map((row, idx) => (
                    <tr key={idx}>
                      <td className="py-3.5 px-5 font-semibold text-on-surface dark:text-white">{row.category}</td>
                      <td className="py-3.5 px-5 text-on-surface-variant">{row.android}</td>
                      <td className="py-3.5 px-5 text-on-surface-variant">{row.ios}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Registration Steps */}
      <section className="max-w-7xl mx-auto px-6 md:px-12">
        <h2 className="font-display-md text-2xl md:text-4xl font-black text-on-surface dark:text-white mb-8 text-center">
          {active.stepsHeading}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
          {active.steps.map((step, i) => (
            <div
              key={i}
              className="glass-card p-6 rounded-2xl border border-outline-variant/30 dark:border-white/10 flex flex-col gap-3"
            >
              <span className="w-10 h-10 rounded-xl btn-gradient text-white font-black flex items-center justify-center text-sm shadow">
                0{i + 1}
              </span>
              <h3 className="font-bold text-base text-on-surface dark:text-white">{step.name}</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Earnings & Payouts */}
      <section className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest">
              <Wallet className="w-4 h-4" aria-hidden="true" />
              <span>{ap.payoutBannerHeading}</span>
            </div>
            <h2 className="font-display-md text-2xl md:text-3xl font-black text-on-surface dark:text-white">
              {active.earningsHeading}
            </h2>
            {active.earningsParagraphs.map((p, i) => (
              <p key={i} className="text-on-surface-variant text-base leading-relaxed">
                {p}
              </p>
            ))}
          </div>

          <div className="lg:col-span-5 glass-card p-7 rounded-3xl border border-outline-variant/30 dark:border-white/10 space-y-4">
            <h3 className="font-bold text-xl text-on-surface dark:text-white">{ap.summaryTitle}</h3>
            <dl className="divide-y divide-outline-variant/20 text-sm">
              {active.payoutFacts.map((fact, idx) => (
                <div key={idx} className="py-3 flex flex-col gap-1">
                  <dt className="text-xs font-bold uppercase tracking-wider text-primary">{fact.label}</dt>
                  <dd className="text-on-surface dark:text-white font-medium">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* 5. First-Week Tips */}
      <section className="max-w-7xl mx-auto px-6 md:px-12">
        <h2 className="font-display-md text-2xl md:text-3xl font-black text-on-surface dark:text-white mb-8">
          {active.firstWeekHeading}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {active.firstWeekTips.map((tip, idx) => (
            <div
              key={idx}
              className="glass-card p-6 rounded-2xl border border-outline-variant/30 dark:border-white/10 space-y-2"
            >
              <h3 className="font-bold text-lg text-on-surface dark:text-white">{tip.title}</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">{tip.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Video Preview */}
      {active.video && (
        <section className="max-w-5xl mx-auto px-6 md:px-12">
          <div className="glass-card p-6 md:p-8 rounded-3xl border border-outline-variant/30 dark:border-white/10">
            <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider mb-2">
              <PlayCircle className="w-4 h-4" aria-hidden="true" />
              <span>{ap.videoBadge}</span>
            </div>
            <h2 className="font-display-md text-2xl font-bold text-on-surface dark:text-white mb-3">
              {active.video.title}
            </h2>
            <p className="text-sm text-on-surface-variant mb-6">{active.video.description}</p>
            <div className="rounded-2xl overflow-hidden bg-black aspect-video">
              <video
                controls
                preload="none"
                playsInline
                poster={active.video.posterUrl}
                className="w-full h-full object-cover"
                aria-label={active.video.title}
              >
                <source src={active.video.contentUrl} type="video/mp4" />
                <track
                  kind="captions"
                  src={`/captions/${active.slug}.vtt`}
                  srcLang="en"
                  label="English captions"
                  default
                />
              </video>
            </div>
          </div>
        </section>
      )}

      {/* 7. FAQs */}
      <section className="max-w-4xl mx-auto px-6 md:px-12">
        <h2 className="font-display-md text-2xl md:text-4xl font-black text-center text-on-surface dark:text-white mb-10">
          {active.displayName} {ap.faqHeadingSuffix}
        </h2>
        <div className="space-y-4">
          {active.faqs.map((faq, idx) => (
            <div
              key={idx}
              className="glass-card p-6 rounded-2xl border border-outline-variant/30 dark:border-white/10"
            >
              <h3 className="font-bold text-lg text-on-surface dark:text-white mb-2">{faq.question}</h3>
              <p className="text-on-surface-variant dark:text-[#E2E8F0] text-sm md:text-base leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <TrackedWhatsAppLink
            app={active.appKey}
            source="faq"
            message={active.whatsappMessage}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#25D366] text-white font-bold text-base shadow-lg hover:bg-[#1ebe5d] transition-colors min-h-[48px]"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            <span>{t('commonButtons.moreQuestionsWhatsapp')}</span>
          </TrackedWhatsAppLink>
        </div>
      </section>

      {/* 8. Related Blog Guides */}
      <section className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider mb-2">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>{ap.relatedBlogsBadge}</span>
            </div>
            <h2 className="font-display-md text-2xl md:text-3xl font-black text-on-surface dark:text-white">
              {ap.relatedBlogsHeading}
            </h2>
          </div>
          {!active.isExclusiveLanding && (
            <Link href="/earning-apps" className="text-primary font-bold text-sm inline-flex items-center gap-1 hover:underline">
              <span>{ap.viewComparison}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {active.relatedBlogs.map((b, i) => (
            <Link
              key={i}
              href={b.slug}
              className="glass-card p-6 rounded-2xl border border-outline-variant/30 dark:border-white/10 hover:border-primary/50 transition-all flex flex-col justify-between gap-4 group"
            >
              <div>
                <h3 className="font-bold text-lg text-on-surface dark:text-white group-hover:text-primary transition-colors mb-2">
                  {b.title}
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">{b.desc}</p>
              </div>
              <span className="text-xs font-bold text-primary inline-flex items-center gap-1">
                {t('commonButtons.readMore')} <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 9. Income Disclaimer + Final CTA */}
      <section className="max-w-5xl mx-auto px-6 md:px-12 space-y-6">
        <div className="p-5 rounded-2xl bg-surface-container/60 dark:bg-white/5 border border-outline-variant/40 flex items-start gap-3 text-xs md:text-sm text-on-surface-variant leading-relaxed">
          <ShieldAlert className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <p>{ap.incomeDisclaimer}</p>
        </div>

        <div className="glass-card p-8 md:p-10 rounded-3xl border border-primary/25 text-center space-y-5">
          <h2 className="font-display-md text-2xl md:text-3xl font-black text-on-surface dark:text-white">
            {ap.readyTitlePrefix} {active.displayName}?
          </h2>
          <p className="text-on-surface-variant max-w-2xl mx-auto">{ap.readyDesc}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="#apply"
              className="btn-gradient px-8 py-4 rounded-full text-white font-bold inline-flex items-center gap-2 shadow-lg hover:scale-[1.02] transition-transform"
            >
              <span>{t('commonButtons.applyFree')}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <TrackedWhatsAppLink
              app={active.appKey}
              source={`${active.slug}_bottom_cta`}
              message={active.whatsappMessage}
              className="px-8 py-4 rounded-full border-2 border-[#25D366]/60 bg-[#25D366]/10 text-[#128C7E] dark:text-[#4ade80] font-bold inline-flex items-center gap-2 hover:bg-[#25D366]/20 transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>{ap.whatsappCoordinator}</span>
            </TrackedWhatsAppLink>
            <InviteLinksButtons
              appKey={active.appKey}
              inviteLinks={active.inviteLinks}
              paddingClass="px-7 py-4"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
