import type { Metadata } from 'next';
import { BreadcrumbJsonLd } from '@/components/JsonLd';
import { ApplicationPoliciesHubView } from '@/components/Policies/ApplicationPoliciesHubView';
import { buildMultilingualMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return buildMultilingualMetadata({
    path: '/application-policies',
    enTitle: 'Partner Application Policies & Official PDFs – Livengage',
    enDescription:
      'Access verified host and agency policies for Chamet, NIKI Live, Crush Live, Vone App, and Takka, plus Livengage Agent and Host Guidelines.',
    hiTitle: 'Partner App Policies aur Official PDF Guides – Livengage',
    hiDescription:
      'Chamet, NIKI Live, Crush Live, Vone App aur Takka ki verified Host aur Agency Policies aur official PDF guides download karein.',
  });
}

export default function ApplicationPoliciesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Application Policies', url: '/application-policies' },
        ]}
      />
      <ApplicationPoliciesHubView />
    </>
  );
}
