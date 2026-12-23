import type { Metadata } from 'next';
import { BreadcrumbJsonLd } from '@/components/JsonLd';
import { AgentHelpView } from '@/components/agent/AgentHelpView';
import { buildMultilingualMetadata } from '@/lib/seo';
import { getServerLocale } from '@/lib/i18n-server';

export async function generateMetadata(): Promise<Metadata> {
  return buildMultilingualMetadata({
    path: '/agent-help',
    enTitle: 'Agency Partner Help Center & Support – Livengage',
    enDescription:
      'Dedicated support and guidance for Livengage sub-agents. Host recruitment strategies, commission payout cycles, and 24/7 agency dashboard support.',
    hiTitle: 'एजेंसी पार्टनर सहायता केंद्र (Agent Help Center) – Livengage',
    hiDescription:
      'Livengage सब-एजेंट्स के लिए सहायता और मार्गदर्शन: होस्ट भर्ती रणनीतियां, साप्ताहिक पेआउट चक्र और 24/7 WhatsApp सपोर्ट।',
  });
}

export default async function AgentHelpPage() {
  const locale = await getServerLocale();

  const breadcrumbs = [
    { name: locale === 'hi' ? 'होम' : 'Home', url: locale === 'hi' ? '/hi' : '/' },
    { name: locale === 'hi' ? 'एजेंट बनें' : 'Become an Agent', url: '/become-an-agent' },
    { name: locale === 'hi' ? 'सहायता केंद्र' : 'Agent Help', url: '/agent-help' },
  ];

  return (
    <main className="bg-background text-on-background min-h-screen pt-28 pb-20 overflow-x-hidden">
      <BreadcrumbJsonLd items={breadcrumbs} />
      <AgentHelpView />
    </main>
  );
}
