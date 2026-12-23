import type { Metadata } from 'next';
import {
  FaqJsonLd,
  BreadcrumbJsonLd,
  SoftwareApplicationJsonLd,
  HowToJsonLd,
  VideoObjectJsonLd,
} from '@/components/JsonLd';
import { APP_RICH_CONTENT } from '@/data/app-pages-content';
import { AppPageRichSections } from '@/components/PartnerAppDetail/AppPageRichSections';
import { AppCustomAgencyHeader } from '@/components/PartnerAppDetail/AppCustomAgencyHeader';
import { PartnerApps } from '@/components/PartnerApps';
import { EXACT_FEATURED_PARTNER_APPS } from '@/data/featured-partner-apps';
import { AgentApplicationForm } from '@/components/AgentForm';
import { buildMultilingualMetadata } from '@/lib/seo';

const content = APP_RICH_CONTENT['bigo-live-agency'];

export async function generateMetadata(): Promise<Metadata> {
  return buildMultilingualMetadata({
    path: '/bigo-live-agency',
    enTitle: content.metaTitle,
    enDescription: content.metaDescription,
    hiTitle: 'Bigo Live एजेंसी: होस्ट रजिस्ट्रेशन और आधिकारिक कॉन्ट्रैक्ट्स – Livengage',
    hiDescription:
      'Bigo Live एजेंसी के साथ ऑडिशन तैयारी, Family ID और आधिकारिक कॉन्ट्रैक्ट्स की पूरी जानकारी। 100% मुफ्त पंजीकरण।',
  });
}

export default function BigoLiveAgencyPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Earning Apps', url: '/earning-apps' },
    { name: 'Bigo Live Agency', url: '/bigo-live-agency' },
  ];

  return (
    <div className="bg-background text-on-background min-h-screen pt-28 pb-12 overflow-x-hidden">
      <BreadcrumbJsonLd items={breadcrumbs} />
      <SoftwareApplicationJsonLd
        name="Bigo Live"
        description={content.metaDescription}
        url="https://www.livengage.com/bigo-live-agency"
      />
      <HowToJsonLd
        name={content.stepsHeading}
        description={content.metaDescription}
        steps={content.steps}
      />
      {content.video && (
        <VideoObjectJsonLd
          name={content.video.title}
          description={content.video.description}
          thumbnailUrl={content.video.posterUrl}
          contentUrl={content.video.contentUrl}
        />
      )}
      <FaqJsonLd faqs={content.faqs} />

      <AppCustomAgencyHeader appKey="bigo" whatsappMessage={content.whatsappMessage} />

      <section className="max-w-3xl mx-auto px-6 md:px-12 pb-16">
        <AgentApplicationForm id="apply" defaultApp="Bigo" />
      </section>

      <AppPageRichSections content={content} />
      <PartnerApps data={{ apps: EXACT_FEATURED_PARTNER_APPS }} />
    </div>
  );
}
