import type { Metadata } from 'next';
import { ServicesHero } from '@/components/Services/sections/ServicesHero';
import { ServicesGrid } from '@/components/Services/sections/ServicesGrid';
import { PartnerAppsSection } from '@/components/Services/sections/PartnerAppsSection';
import { PartnerApps } from '@/components/PartnerApps';
import { ServicesStats } from '@/components/Services/sections/ServicesStats';
import { ServicesCTA } from '@/components/Services/sections/ServicesCTA';
import { fetchAPI, getServicesPageQuery } from '@/lib/api';
import { BreadcrumbJsonLd } from '@/components/JsonLd';
import {
  SERVICES_HERO,
  SERVICES_LIST,
  PARTNER_APPS_SECTION,
  SERVICES_STATS,
  SERVICES_CTA,
} from '@/constants/services';
import { EXACT_FEATURED_PARTNER_APPS } from '@/data/featured-partner-apps';
import { buildMultilingualMetadata } from '@/lib/seo';
import { getServerLocale } from '@/lib/i18n-server';

export async function generateMetadata(): Promise<Metadata> {
  return buildMultilingualMetadata({
    path: '/services',
    enTitle: 'Live Streaming Agency Services – Livengage',
    enDescription:
      'Host recruitment, agent training, platform placement and 24/7 support for live streaming creators on Vone, Chill Chat, Livestream, Niki Live and Bigo Live.',
    hiTitle: 'लाइव स्ट्रीमिंग एजेंसी सेवाएं (Agency Services) – Livengage',
    hiDescription:
      'Vone, Chill Chat, Livestream, Niki Live और Bigo Live पर होस्ट भर्ती, एजेंट ट्रेनिंग, प्लेटफॉर्म प्लेसमेंट और 24/7 सहायता।',
  });
}

export const revalidate = 0;

export default async function ServicesPage() {
  const locale = await getServerLocale();
  const query = getServicesPageQuery();
  const strapiRes = await fetchAPI(`/api/services-page?${query}`);
  const pageData = strapiRes?.data?.attributes || strapiRes?.data || {};

  const servicesListData = pageData.servicesList || pageData.ServicesList || { items: SERVICES_LIST };
  const partnerAppsData = pageData.partnerApps || pageData.PartnerApps || PARTNER_APPS_SECTION;
  const rawStatsObj = pageData.stats || pageData.Stats || { stats: SERVICES_STATS };
  const rawStatsArr = rawStatsObj.Stats || rawStatsObj.stats || SERVICES_STATS;
  const sanitizedStats = rawStatsArr.map((s: any) => {
    const labelLower = (s.label || '').toLowerCase();
    if (labelLower.includes('platform')) return { ...s, value: '6+', label: 'Partner Platforms' };
    if (labelLower.includes('creator') || labelLower.includes('host'))
      return { ...s, value: '6,500+', label: 'Active Creators' };
    if (labelLower.includes('countr')) return { ...s, value: '50+', label: 'Countries' };
    return s;
  });
  const statsData = { ...rawStatsObj, Stats: sanitizedStats, stats: sanitizedStats };

  const breadcrumbs = [
    { name: locale === 'hi' ? 'होम' : 'Home', url: locale === 'hi' ? '/hi' : '/' },
    { name: locale === 'hi' ? 'सेवाएं' : 'Services', url: '/services' },
  ];

  return (
    <main className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B0114] relative overflow-x-hidden">
      <BreadcrumbJsonLd items={breadcrumbs} />
      <ServicesHero data={SERVICES_HERO} />
      <ServicesGrid data={servicesListData} />
      <PartnerApps data={{ apps: EXACT_FEATURED_PARTNER_APPS }} />
      <PartnerAppsSection data={partnerAppsData} />
      <ServicesStats data={statsData} />
      <ServicesCTA data={SERVICES_CTA} />
    </main>
  );
}
