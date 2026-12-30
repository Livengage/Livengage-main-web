import type { Metadata } from 'next';
import {
  BreadcrumbJsonLd,
  FaqJsonLd,
  HowToJsonLd,
  SoftwareApplicationJsonLd,
} from '@/components/JsonLd';
import { BrandedPartnerAppPage } from '@/components/PartnerAppDetail/BrandedPartnerAppPage';
import { PARTNER_APPS_CONFIG } from '@/lib/partner-apps-config';
import { buildMultilingualMetadata } from '@/lib/seo';

const app = PARTNER_APPS_CONFIG.takka;

export async function generateMetadata(): Promise<Metadata> {
  return buildMultilingualMetadata({
    path: '/takka-agency',
    enTitle: app.seo.title.en,
    enDescription: app.seo.description.en,
    hiTitle: app.seo.title.hi,
    hiDescription: app.seo.description.hi,
  });
}

export default function TakkaAgencyPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Partner Apps', url: '/earning-apps' },
    { name: 'Takka Agency', url: '/takka-agency' },
  ];

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <SoftwareApplicationJsonLd
        name="Takka"
        alternateName="Taka - Chat Room, Live Stream"
        description={app.seo.description.en}
        url="https://www.livengage.com/takka-agency"
      />
      <HowToJsonLd
        name="How to Become a Takka Agent"
        description={app.seo.description.en}
        steps={app.content.agentSteps.map((s, i) => ({
          name: `Step ${i + 1}`,
          text: s.en,
        }))}
      />
      <FaqJsonLd
        faqs={app.content.faqs.map((f) => ({
          question: f.question.en,
          answer: f.answer.en,
        }))}
      />
      <BrandedPartnerAppPage app={app} />
    </>
  );
}
