import type { Metadata } from 'next';
import { BreadcrumbJsonLd, FaqJsonLd } from '@/components/JsonLd';
import { ContactPageView } from '@/components/contact/ContactPageView';
import { buildMultilingualMetadata } from '@/lib/seo';
import { getServerLocale } from '@/lib/i18n-server';

export async function generateMetadata(): Promise<Metadata> {
  return buildMultilingualMetadata({
    path: '/contact-us',
    enTitle: 'Contact Livengage – Support & WhatsApp',
    enDescription:
      'Questions about becoming a live streaming host or agent? Contact Livengage on WhatsApp or email support@livengage.com. 24/7 support across India and worldwide.',
    hiTitle: 'हमसे संपर्क करें (Contact Livengage) – 24/7 WhatsApp और ईमेल सहायता',
    hiDescription:
      'होस्ट या एजेंट बनने से जुड़े सवालों के लिए Livengage से WhatsApp या support@livengage.com पर संपर्क करें। 24/7 सहायता उपलब्ध।',
  });
}

const CONTACT_SCHEMA_FAQS = [
  {
    question: 'How fast does Livengage review host applications?',
    answer:
      'Most applications are reviewed within 24 hours with onboarding guidance via WhatsApp.',
  },
  {
    question: 'Is there any upfront registration fee?',
    answer: 'No. Joining Livengage as a host or partner agent is 100% free.',
  },
];

export default async function ContactPage() {
  const locale = await getServerLocale();

  const breadcrumbs = [
    { name: locale === 'hi' ? 'होम' : 'Home', url: locale === 'hi' ? '/hi' : '/' },
    { name: locale === 'hi' ? 'हमसे संपर्क करें' : 'Contact Us', url: '/contact-us' },
  ];

  return (
    <main>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <FaqJsonLd faqs={CONTACT_SCHEMA_FAQS} />
      <ContactPageView />
    </main>
  );
}
