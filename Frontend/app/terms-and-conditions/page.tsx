import type { Metadata } from 'next';
import { TermsHero, TermsContent } from '@/components/terms-and-conditions';
import { TERMS_HERO, TERMS_NAV_ITEMS, TERMS_SECTIONS } from '@/constants/terms-and-conditions';
import { BreadcrumbJsonLd } from '@/components/JsonLd';
import { buildMultilingualMetadata } from '@/lib/seo';
import { getServerLocale } from '@/lib/i18n-server';

export async function generateMetadata(): Promise<Metadata> {
  return buildMultilingualMetadata({
    path: '/terms-and-conditions',
    enTitle: 'Terms & Conditions – Livengage',
    enDescription:
      'The terms that apply when you use the Livengage website and join as a live streaming host or agent.',
    hiTitle: 'नियम एवं शर्तें (Terms & Conditions) – Livengage',
    hiDescription:
      'Livengage वेबसाइट का उपयोग करने और होस्ट या एजेंट के रूप में जुड़ने के नियम व शर्तें पढ़ें।',
  });
}

export default async function TermsAndConditionsPage() {
  const locale = await getServerLocale();
  const breadcrumbs = [
    { name: locale === 'hi' ? 'होम' : 'Home', url: locale === 'hi' ? '/hi' : '/' },
    { name: locale === 'hi' ? 'नियम एवं शर्तें' : 'Terms & Conditions', url: '/terms-and-conditions' },
  ];

  return (
    <main className="bg-background text-on-surface font-body-md pt-20 pb-section selection:bg-primary-container selection:text-on-primary-container">
      <BreadcrumbJsonLd items={breadcrumbs} />
      <TermsHero {...TERMS_HERO} />
      <TermsContent navItems={TERMS_NAV_ITEMS} sections={TERMS_SECTIONS} />
    </main>
  );
}
