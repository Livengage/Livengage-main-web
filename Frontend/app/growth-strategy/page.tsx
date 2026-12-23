import type { Metadata } from 'next';
import {
  GrowthHero,
  StrategicAnalytics,
  GlobalScalability,
  RevenueArchitecture,
} from '@/components/growth-strategy';
import { CTA } from '@/components/CTA';
import { PartnerApps } from '@/components/PartnerApps';
import { EXACT_FEATURED_PARTNER_APPS } from '@/data/featured-partner-apps';
import {
  GROWTH_HERO_DATA,
  STRATEGIC_ANALYTICS_DATA,
  REVENUE_ARCHITECTURE_DATA,
  GROWTH_CTA_DATA,
} from '@/constants/growth-strategy';
import { BreadcrumbJsonLd } from '@/components/JsonLd';
import { buildMultilingualMetadata } from '@/lib/seo';
import { getServerLocale } from '@/lib/i18n-server';

export async function generateMetadata(): Promise<Metadata> {
  return buildMultilingualMetadata({
    path: '/growth-strategy',
    enTitle: 'Live Streaming Growth Strategy for Hosts & Agents – Livengage',
    enDescription:
      'Grow your live streaming agency with stream reviews, PK battle tips, app algorithm updates and 1-on-1 mentoring from Livengage.',
    hiTitle: 'लाइव स्ट्रीमिंग ग्रोथ रणनीति (Growth Strategy) – Livengage',
    hiDescription:
      'Livengage के साथ स्ट्रीम समीक्षा, PK बैटल टिप्स और 1-ऑन-1 मेंटरिंग से अपनी एजेंसी और कमाई को बढ़ाएं।',
  });
}

export default async function GrowthStrategyPage() {
  const locale = await getServerLocale();
  const breadcrumbs = [
    { name: locale === 'hi' ? 'होम' : 'Home', url: locale === 'hi' ? '/hi' : '/' },
    { name: locale === 'hi' ? 'ग्रोथ रणनीति' : 'Growth Strategy', url: '/growth-strategy' },
  ];

  return (
    <main className="bg-surface-bright dark:bg-[#0B0114] text-on-surface dark:text-white font-body-md pt-20 selection:bg-primary-fixed selection:text-on-primary-fixed overflow-x-clip transition-colors duration-300">
      <BreadcrumbJsonLd items={breadcrumbs} />
      <GrowthHero {...GROWTH_HERO_DATA} />
      <StrategicAnalytics {...STRATEGIC_ANALYTICS_DATA} />
      <GlobalScalability />
      <RevenueArchitecture {...REVENUE_ARCHITECTURE_DATA} />
      <PartnerApps data={{ apps: EXACT_FEATURED_PARTNER_APPS }} />
      <CTA
        data={{
          headingPart1: 'Ready to',
          headingHighlight: 'Command the Market?',
          description: GROWTH_CTA_DATA.description,
          primaryCtaLabel: GROWTH_CTA_DATA.buttonText,
          primaryCtaHref: '/become-an-agent#apply',
        }}
      />
    </main>
  );
}
