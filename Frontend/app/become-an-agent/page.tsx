import type { Metadata } from 'next';
import { fetchAPI, getBecomeAnAgentPageQuery } from '@/lib/api';
import { BreadcrumbJsonLd, FaqJsonLd } from '@/components/JsonLd';
import { BecomeAnAgentView } from '@/components/agent/BecomeAnAgentView';
import { buildMultilingualMetadata } from '@/lib/seo';
import { getServerLocale } from '@/lib/i18n-server';

export async function generateMetadata(): Promise<Metadata> {
  return buildMultilingualMetadata({
    path: '/become-an-agent',
    enTitle: 'Build Your Own Live Streaming Agency – Livengage',
    enDescription:
      'Start your live streaming agency for free. Recruit hosts, mentor your team, and earn weekly UPI or bank commissions across Vone, Chill Chat, Livestream, and Niki Live.',
    hiTitle: 'एजेंट बनें (Become an Agent India) | मुफ्त एजेंसी शुरू करें – Livengage',
    hiDescription:
      'Livengage के साथ 100% मुफ्त में अपनी लाइव स्ट्रीमिंग एजेंसी शुरू करें। Vone App, Chill Chat, Livestream, Niki और Bigo पर होस्ट्स जोड़ें और हर हफ्ते UPI/बैंक में 10%–20% कमीशन पाएं।',
  });
}

export const revalidate = 0;

const AGENT_FAQS = [
  {
    question: 'How do I become an agent and is there any joining fee?',
    answer:
      'Partnering with Livengage as an agent is 100% free with zero registration fees or security deposits.',
  },
  {
    question: 'How do agents earn commissions?',
    answer:
      'Agents unlock 10%–20% tiered commission overrides paid by the platform based on active host earnings.',
  },
];

export default async function BecomeAnAgentPage() {
  const locale = await getServerLocale();

  try {
    const query = getBecomeAnAgentPageQuery();
    await fetchAPI(`/api/become-an-agent-page?${query}`);
  } catch (err) {
    console.warn('[BecomeAnAgentPage] Fallback data used:', err);
  }

  const breadcrumbs = [
    { name: locale === 'hi' ? 'होम' : 'Home', url: locale === 'hi' ? '/hi' : '/' },
    { name: locale === 'hi' ? 'एजेंट बनें' : 'Become an Agent', url: '/become-an-agent' },
  ];

  return (
    <main>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <FaqJsonLd faqs={AGENT_FAQS} />
      <BecomeAnAgentView />
    </main>
  );
}
