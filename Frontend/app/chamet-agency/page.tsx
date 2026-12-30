import type { Metadata } from 'next';
import {
  BreadcrumbJsonLd,
  FaqJsonLd,
  HowToJsonLd,
  SoftwareApplicationJsonLd,
  VideoObjectJsonLd,
} from '@/components/JsonLd';
import { BrandedPartnerAppPage } from '@/components/PartnerAppDetail/BrandedPartnerAppPage';
import { PARTNER_APPS_CONFIG } from '@/lib/partner-apps-config';
import { buildMultilingualMetadata } from '@/lib/seo';

const app = PARTNER_APPS_CONFIG.chamet;

export async function generateMetadata(): Promise<Metadata> {
  return buildMultilingualMetadata({
    path: '/chamet-agency',
    enTitle: app.seo.title.en,
    enDescription: app.seo.description.en,
    hiTitle: app.seo.title.hi,
    hiDescription: app.seo.description.hi,
  });
}

export default function ChametAgencyPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Partner Apps', url: '/earning-apps' },
    { name: 'Chamet Agency', url: '/chamet-agency' },
  ];

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <SoftwareApplicationJsonLd
        name="Chamet"
        alternateName="Chill Chat"
        description={app.seo.description.en}
        url="https://www.livengage.com/chamet-agency"
      />
      <HowToJsonLd
        name="How to Start a Chamet Agency"
        description={app.seo.description.en}
        steps={app.content.agentSteps.map((s, i) => ({
          name: `Step ${i + 1}`,
          text: s.en,
        }))}
      />
      {app.videoUrl && (
        <VideoObjectJsonLd
          name="Chamet Live Streaming Agency Overview"
          description={app.seo.description.en}
          thumbnailUrl="https://www.livengage.com/images/apps/chamet-card.webp"
          contentUrl={app.videoUrl}
        />
      )}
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
