import type { Metadata } from 'next';
import { BreadcrumbJsonLd } from '@/components/JsonLd';
import { LegalDocumentView } from '@/components/Policies/LegalDocumentView';
import { LEGAL_PAGES } from '@/data/legal-pages';
import { buildMultilingualMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return buildMultilingualMetadata({
    path: '/agent-guidelines',
    enTitle: 'Official Agent Guidelines & Code of Conduct – Livengage',
    enDescription:
      'Livengage’s mandatory guidelines for live streaming sub-agents: zero joining fees, anti-poaching rules, honest recruitment, and account security.',
    hiTitle: 'आधिकारिक एजेंट दिशानिर्देश और आचार संहिता – Livengage',
    hiDescription:
      'Livengage सब-एजेंट्स के लिए अनिवार्य नियम: शून्य शुल्क, एंटी-पोचिंग नीति, ईमानदार रिक्रूटमेंट और अकाउंट सुरक्षा।',
  });
}

export default function AgentGuidelinesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Agent Guidelines', url: '/agent-guidelines' },
        ]}
      />
      <LegalDocumentView content={LEGAL_PAGES['agent-guidelines']} />
    </>
  );
}
