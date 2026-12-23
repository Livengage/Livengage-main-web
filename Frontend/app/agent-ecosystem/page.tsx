import type { Metadata } from 'next';
import {
  EcosystemHero,
  EcosystemFeatures,
  PartnershipTiers,
  EcosystemStats,
  EcosystemCTA,
} from '@/components/agent-ecosystem';
import { PartnerApps } from '@/components/PartnerApps';
import { EXACT_FEATURED_PARTNER_APPS } from '@/data/featured-partner-apps';
import {
  ECOSYSTEM_HERO_DATA,
  PARTNERSHIP_TIERS,
  ECOSYSTEM_STATS,
  ECOSYSTEM_CTA_DATA,
} from '@/constants/agent-ecosystem';
import { BreadcrumbJsonLd } from '@/components/JsonLd';
import { buildMultilingualMetadata } from '@/lib/seo';
import { getServerLocale } from '@/lib/i18n-server';

export async function generateMetadata(): Promise<Metadata> {
  return buildMultilingualMetadata({
    path: '/agent-ecosystem',
    enTitle: 'Live Streaming Sub-Agency Program – Livengage',
    enDescription:
      'Build a sub-agency with Livengage: recruit hosts, use our agency dashboard, get weekly UPI/bank payouts and 24/7 partner support. Zero startup fees.',
    hiTitle: 'लाइव स्ट्रीमिंग सब-एजेंसी प्रोग्राम (Agent Ecosystem) – Livengage',
    hiDescription:
      'Livengage के साथ अपनी सब-एजेंसी बनाएं: होस्ट्स जोड़ें, एजेंसी डैशबोर्ड पाएं, साप्ताहिक UPI/बैंक पेआउट और 24/7 सहायता प्राप्त करें।',
  });
}

export default async function AgentEcosystemPage() {
  const locale = await getServerLocale();

  const breadcrumbs = [
    { name: locale === 'hi' ? 'होम' : 'Home', url: locale === 'hi' ? '/hi' : '/' },
    { name: locale === 'hi' ? 'एजेंट इकोसिस्टम' : 'Agent Ecosystem', url: '/agent-ecosystem' },
  ];

  return (
    <main className="bg-background text-on-background font-body-md antialiased pt-20 selection:bg-primary-fixed selection:text-on-primary-fixed">
      <BreadcrumbJsonLd items={breadcrumbs} />
      <EcosystemHero {...ECOSYSTEM_HERO_DATA} />
      <EcosystemFeatures />
      <PartnershipTiers tiers={PARTNERSHIP_TIERS} />
      <EcosystemStats stats={ECOSYSTEM_STATS} />
      <PartnerApps data={{ apps: EXACT_FEATURED_PARTNER_APPS }} />
      <EcosystemCTA {...ECOSYSTEM_CTA_DATA} />
    </main>
  );
}
