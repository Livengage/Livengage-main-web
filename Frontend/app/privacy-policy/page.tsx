import type { Metadata } from 'next';
import { PrivacyHero, PrivacyContent, PrivacyCTA } from '@/components/privacy-policy';
import { PRIVACY_HERO, PRIVACY_NAV_ITEMS, PRIVACY_SECTIONS, PRIVACY_CTA } from '@/constants/privacy-policy';
import { BreadcrumbJsonLd } from '@/components/JsonLd';
import { buildMultilingualMetadata } from '@/lib/seo';
import { getServerLocale } from '@/lib/i18n-server';

export async function generateMetadata(): Promise<Metadata> {
  return buildMultilingualMetadata({
    path: '/privacy-policy',
    enTitle: 'Privacy Policy – Livengage',
    enDescription:
      'How Livengage collects, uses and protects the information you share when you apply as a host or agent.',
    hiTitle: 'गोपनीयता नीति (Privacy Policy) – Livengage',
    hiDescription:
      'जानिए Livengage होस्ट या एजेंट आवेदन करते समय आपकी साझा की गई जानकारी को कैसे सुरक्षित रखता है।',
  });
}

export default async function PrivacyPolicyPage() {
  const locale = await getServerLocale();
  const breadcrumbs = [
    { name: locale === 'hi' ? 'होम' : 'Home', url: locale === 'hi' ? '/hi' : '/' },
    { name: locale === 'hi' ? 'गोपनीयता नीति' : 'Privacy Policy', url: '/privacy-policy' },
  ];

  return (
    <main className="bg-background text-on-surface font-body-md pt-20 selection:bg-primary-fixed selection:text-on-primary-fixed">
      <BreadcrumbJsonLd items={breadcrumbs} />
      <PrivacyHero {...PRIVACY_HERO} />
      <PrivacyContent navItems={PRIVACY_NAV_ITEMS} sections={PRIVACY_SECTIONS} />
      <PrivacyCTA {...PRIVACY_CTA} />
    </main>
  );
}
