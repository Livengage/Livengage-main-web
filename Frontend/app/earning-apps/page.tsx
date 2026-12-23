import type { Metadata } from 'next';
import { FaqJsonLd, BreadcrumbJsonLd } from '@/components/JsonLd';
import { EarningAppsView } from '@/components/earning-apps/EarningAppsView';
import { buildMultilingualMetadata } from '@/lib/seo';
import { getServerLocale } from '@/lib/i18n-server';

export async function generateMetadata(): Promise<Metadata> {
  return buildMultilingualMetadata({
    path: '/earning-apps',
    enTitle: 'Top Live Streaming Earning Apps in India (2026 Comparison) – Livengage',
    enDescription:
      'Compare top live streaming earning apps in India: Chill Chat (Chamet), Vone App (Poppo Live), Livestream, Niki Live, and Bigo Live.',
    hiTitle: 'भारत में शीर्ष लाइव स्ट्रीमिंग अर्निंग ऐप्स (2026 तुलना) – Livengage',
    hiDescription:
      'Chill Chat (Chamet), Vone App (Poppo Live), Livestream, Niki Live और Bigo Live की तुलना देखें — UPI पेआउट और मुफ्त एजेंसी सहायता के साथ।',
  });
}

const EARNING_SCHEMA_FAQS = [
  {
    question: 'Which live streaming app is best for Indian hosts?',
    answer:
      'Chill Chat (Chamet India) and Vone App (Poppo Live India) are popular Indian platforms offering weekly UPI and Indian bank payouts.',
  },
  {
    question: 'Do I need to pay any registration fee?',
    answer: 'No. Livengage registration is 100% free for hosts and agents.',
  },
];

export default async function EarningAppsPage() {
  const locale = await getServerLocale();

  const breadcrumbs = [
    { name: locale === 'hi' ? 'होम' : 'Home', url: locale === 'hi' ? '/hi' : '/' },
    { name: locale === 'hi' ? 'अर्निंग ऐप्स' : 'Earning Apps', url: '/earning-apps' },
  ];

  return (
    <main className="bg-background text-on-background min-h-screen pt-28 pb-20 overflow-x-hidden">
      <BreadcrumbJsonLd items={breadcrumbs} />
      <FaqJsonLd faqs={EARNING_SCHEMA_FAQS} />
      <EarningAppsView />
    </main>
  );
}
