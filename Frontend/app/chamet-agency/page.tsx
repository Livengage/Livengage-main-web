import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import {
  FaqJsonLd,
  BreadcrumbJsonLd,
  SoftwareApplicationJsonLd,
  HowToJsonLd,
  VideoObjectJsonLd,
} from '@/components/JsonLd';
import { APP_RICH_CONTENT } from '@/data/app-pages-content';
import { AppPageRichSections } from '@/components/PartnerAppDetail/AppPageRichSections';
import { PartnerApps } from '@/components/PartnerApps';
import { EXACT_FEATURED_PARTNER_APPS } from '@/data/featured-partner-apps';
import { TrackedWhatsAppLink } from '@/components/TrackedWhatsAppLink';
import { AgentApplicationForm } from '@/components/AgentForm';

const content = APP_RICH_CONTENT['chamet-agency'];

export const metadata: Metadata = {
  title: content.metaTitle,
  description: content.metaDescription,
  alternates: {
    canonical: 'https://www.livengage.com/chamet-agency',
  },
  openGraph: {
    title: content.metaTitle,
    description: content.metaDescription,
    url: 'https://www.livengage.com/chamet-agency',
    siteName: 'Livengage',
    images: [{ url: content.ogImage, width: 1200, height: 630, alt: content.metaTitle }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: content.metaTitle,
    description: content.metaDescription,
    images: [content.ogImage],
  },
};

export default function ChametAgencyPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Earning Apps', url: '/earning-apps' },
    { name: 'Chamet Agency (Global)', url: '/chamet-agency' },
  ];

  return (
    <div className="bg-background text-on-background min-h-screen pt-28 pb-12 overflow-x-hidden">
      <BreadcrumbJsonLd items={breadcrumbs} />
      <SoftwareApplicationJsonLd
        name="Chamet"
        alternateName="Chill Chat"
        description={content.metaDescription}
        url="https://www.livengage.com/chamet-agency"
      />
      <HowToJsonLd
        name={content.stepsHeading}
        description={content.metaDescription}
        steps={content.steps}
      />
      {content.video && (
        <VideoObjectJsonLd
          name={content.video.title}
          description={content.video.description}
          thumbnailUrl={content.video.posterUrl}
          contentUrl={content.video.contentUrl}
        />
      )}
      <FaqJsonLd faqs={content.faqs} />

      {/* Hero Section */}
      <section className="relative px-6 md:px-12 max-w-7xl mx-auto pt-10 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-6">
              International Partner Agency (Outside India)
            </span>
            <h1 className="font-display-lg text-4xl md:text-6xl font-black text-on-surface dark:text-white mb-6 leading-tight">
              Chamet Agency:{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                Global Host &amp; Sub-Agency Program
              </span>
            </h1>
            <p className="text-on-surface-variant text-lg leading-relaxed mb-8 max-w-2xl">
              In India? See our{' '}
              <Link href="/chill-chat-agency" className="text-primary font-bold underline">
                Chill Chat agency page
              </Link>{' '}
              for UPI and INR payouts. For international hosts and recruiters in the Philippines, Middle East, and worldwide, Livengage offers verified Chamet onboarding, transparent agency commission tiers, and weekly USD settlements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="#apply"
                className="btn-gradient px-8 py-4 rounded-full text-white font-bold text-lg flex items-center justify-center gap-2 hover:scale-[1.02] transition-all shadow-lg"
              >
                <span>Join as an Agent</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Link>
              <TrackedWhatsAppLink
                app="chill_chat"
                source="chamet_hero"
                message={content.whatsappMessage}
                className="px-8 py-4 rounded-full border-2 border-[#25D366]/60 bg-[#25D366]/10 text-[#128C7E] dark:text-[#4ade80] font-bold text-lg flex items-center justify-center gap-2 hover:bg-[#25D366]/20 transition-colors"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span>WhatsApp Support</span>
              </TrackedWhatsAppLink>
            </div>
          </div>

          <div className="lg:col-span-5 glass-card p-8 rounded-3xl border border-outline-variant/30">
            <h2 className="font-bold text-xl text-on-surface dark:text-white mb-6">
              International Chamet Program Highlights
            </h2>
            <ul className="space-y-4">
              {[
                'Dedicated support for Philippines, UAE, KSA, Europe & global hosts',
                'Transparent platform-paid sub-agency commission tiers',
                'Weekly settlements via Payoneer, Epay, GCash, and USDT',
                'Step-by-step Chamet agency dashboard training (100% free)',
                '24/7 WhatsApp onboarding and account verification assistance',
              ].map((feat, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-on-surface-variant">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-6 md:px-12 pb-16">
        <AgentApplicationForm
          id="apply"
          defaultApp="Chamet"
          title="Chamet Agency & Host Apply Form"
          subtitle="Chamet already selected hai — 30 seconds mein free apply karein."
        />
      </section>

      <AppPageRichSections content={content} />
      <PartnerApps data={{ heading: 'Featured Partner Apps', apps: EXACT_FEATURED_PARTNER_APPS }} />
    </div>
  );
}
