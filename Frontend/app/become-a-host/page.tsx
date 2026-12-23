import type { Metadata } from 'next';
import { HeroSection } from '@/components/BecomeAHost/HeroSection';
import { StatsSection } from '@/components/BecomeAHost/StatsSection';
import { RequirementsSection } from '@/components/BecomeAHost/RequirementsSection';
import { BenefitsSection } from '@/components/BecomeAHost/BenefitsSection';
import { ApplicationSection } from '@/components/BecomeAHost/ApplicationSection';
import { BecomeAHostPayoutAndFaqSections } from '@/components/BecomeAHost/BecomeAHostSections';
import { PartnerApps } from '@/components/PartnerApps';
import { fetchAPI, getBecomeAHostPageQuery } from '@/lib/api';
import { BreadcrumbJsonLd, HowToJsonLd, FaqJsonLd } from '@/components/JsonLd';
import { EXACT_FEATURED_PARTNER_APPS } from '@/data/featured-partner-apps';
import { buildMultilingualMetadata } from '@/lib/seo';
import { getServerLocale } from '@/lib/i18n-server';

export async function generateMetadata(): Promise<Metadata> {
  return buildMultilingualMetadata({
    path: '/become-a-host',
    enTitle: 'Become a Live Streaming Host – Free, Earn From Home',
    enDescription:
      'Become a live streaming host on Vone, Chill Chat, Livestream, and Niki Live. Free to join, step-by-step training, India payouts via UPI and bank.',
    hiTitle: 'लाइव स्ट्रीमिंग होस्ट बनें – मुफ्त पंजीकरण, घर बैठे कमाई | Livengage',
    hiDescription:
      'Vone, Chill Chat, Livestream और Niki Live पर लाइव स्ट्रीमिंग होस्ट बनें। 100% मुफ्त पंजीकरण, पूरी ट्रेनिंग और हर हफ्ते UPI व बैंक में पेआउट।',
  });
}

export const revalidate = 0;

const HOST_SCHEMA_FAQS = [
  {
    question: 'Do I have to pay any registration or onboarding fees to join?',
    answer:
      'No. Joining Livengage as a verified creator is 100% free with zero upfront fees.',
  },
  {
    question: 'How and when do I receive payouts in India?',
    answer:
      'Payouts in India are processed weekly via verified UPI or IMPS/NEFT bank transfer.',
  },
];

export default async function BecomeAHostPage() {
  const locale = await getServerLocale();

  try {
    const query = getBecomeAHostPageQuery();
    await fetchAPI(`/api/become-a-host-page?${query}`);
  } catch (err) {
    console.warn('[BecomeAHostPage] Using fallback data:', err);
  }

  const breadcrumbs = [
    { name: locale === 'hi' ? 'होम' : 'Home', url: locale === 'hi' ? '/hi' : '/' },
    { name: locale === 'hi' ? 'होस्ट बनें' : 'Become a Host', url: '/become-a-host' },
  ];

  const howToSteps = [
    {
      name: 'Submit Host Application',
      text: 'Fill out the host application form with your name, WhatsApp number, and chosen streaming platform.',
    },
    {
      name: 'Onboarding & Verification',
      text: 'Complete in-app KYC verification with free WhatsApp support from our coordinators.',
    },
    {
      name: 'Go Live & Collect Weekly Earnings',
      text: 'Broadcast on top streaming apps and receive automated weekly payouts via UPI or bank transfer.',
    },
  ];

  return (
    <main className="min-h-screen bg-background">
      <BreadcrumbJsonLd items={breadcrumbs} />
      <HowToJsonLd steps={howToSteps} />
      <FaqJsonLd faqs={HOST_SCHEMA_FAQS} />

      <HeroSection />
      <StatsSection />
      <RequirementsSection />
      <BecomeAHostPayoutAndFaqSections />
      <BenefitsSection />
      <PartnerApps data={{ apps: EXACT_FEATURED_PARTNER_APPS }} />
      <ApplicationSection />
    </main>
  );
}
