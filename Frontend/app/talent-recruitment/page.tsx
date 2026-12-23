import type { Metadata } from 'next';
import { TalentHero } from '@/components/talent-recruitment/TheTalentHero';
import { ScoutingProcess } from '@/components/talent-recruitment/TheScoutingProcess';
import { ValueProposition } from '@/components/talent-recruitment/TheValueProposition';
import { TalentCTA } from '@/components/talent-recruitment/TheTalentCTA';
import { PartnerApps } from '@/components/PartnerApps';
import { EXACT_FEATURED_PARTNER_APPS } from '@/data/featured-partner-apps';
import {
  TALENT_HERO,
  SCOUTING_PROCESS_STEPS,
  VALUE_PROPOSITION,
  TALENT_CTA,
} from '@/constants/talent-recruitment';
import { BreadcrumbJsonLd } from '@/components/JsonLd';
import { buildMultilingualMetadata } from '@/lib/seo';
import { getServerLocale } from '@/lib/i18n-server';

export async function generateMetadata(): Promise<Metadata> {
  return buildMultilingualMetadata({
    path: '/talent-recruitment',
    enTitle: 'Live Streaming Talent Recruitment – Livengage',
    enDescription:
      'We scout and train new live streaming talent. Apply, get matched to the right app and start streaming with a dedicated Livengage manager.',
    hiTitle: 'लाइव स्ट्रीमिंग टैलेंट भर्ती (Talent Recruitment) – Livengage',
    hiDescription:
      'Livengage के साथ नए लाइव स्ट्रीमिंग क्रिएटर्स को जोड़ें और प्रशिक्षित करें। मुफ्त एजेंसी कोड और 24/7 सहायता प्राप्त करें।',
  });
}

export default async function TalentRecruitmentPage() {
  const locale = await getServerLocale();
  const breadcrumbs = [
    { name: locale === 'hi' ? 'होम' : 'Home', url: locale === 'hi' ? '/hi' : '/' },
    { name: locale === 'hi' ? 'टैलेंट भर्ती' : 'Talent Recruitment', url: '/talent-recruitment' },
  ];

  return (
    <main className="bg-background text-on-background font-body-md overflow-x-hidden selection:bg-primary-fixed selection:text-on-primary-fixed">
      <BreadcrumbJsonLd items={breadcrumbs} />
      <TalentHero {...TALENT_HERO} />
      <ScoutingProcess steps={SCOUTING_PROCESS_STEPS} />
      <ValueProposition {...VALUE_PROPOSITION} />
      <PartnerApps data={{ apps: EXACT_FEATURED_PARTNER_APPS }} />
      <TalentCTA {...TALENT_CTA} />
    </main>
  );
}
