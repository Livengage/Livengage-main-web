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

const content = APP_RICH_CONTENT['chamet-agency'];

export async function generateMetadata(): Promise<Metadata> {
  return buildMultilingualMetadata({
    path: '/chamet-agency',
    enTitle: content.metaTitle,
    enDescription: content.metaDescription,
    hiTitle: 'Chamet एजेंसी (वैश्विक): अंतरराष्ट्रीय होस्ट और सब-एजेंसी प्रोग्राम – Livengage',
    hiDescription:
      'अंतरराष्ट्रीय क्रिएटर्स और रिक्रूटर्स के लिए Chamet एजेंसी और सब-एजेंसी प्रोग्राम। 100% मुफ्त पंजीकरण और साप्ताहिक पेआउट सहायता।',
  });
}

export default function ChametAgencyPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Earning Apps', url: '/earning-apps' },
    { name: 'Chamet Agency (Global)', url: '/chamet-agency' },
  ];

  return (
    <div className="bg-background text-on-background min-h-screen pt-28 pb-12 overflow-x-hidden">
      <BreadcrumbJsonLd items={breadcrumbs} />
      <SoftwareApplicationJsonLd
        name="Chamet"
        alternateName="Chill Chat"
        description={content.metaDescription}
        url="https://www.livengage.com/chamet-agency"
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

      <AppCustomAgencyHeader appKey="chill_chat" whatsappMessage={content.whatsappMessage} />

      <section className="max-w-3xl mx-auto px-6 md:px-12 pb-16">
        <AgentApplicationForm id="apply" defaultApp="Chamet" />
      </section>

      <AppPageRichSections content={content} />
      <PartnerApps data={{ apps: EXACT_FEATURED_PARTNER_APPS }} />
    </div>
  );
}
