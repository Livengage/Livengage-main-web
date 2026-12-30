import type { Metadata } from 'next';
import { BreadcrumbJsonLd } from '@/components/JsonLd';
import { LegalDocumentView } from '@/components/Policies/LegalDocumentView';
import { LEGAL_PAGES } from '@/data/legal-pages';
import { buildMultilingualMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return buildMultilingualMetadata({
    path: '/host-guidelines',
    enTitle: 'Official Host Safety & Broadcast Guidelines – Livengage',
    enDescription:
      'Essential safety, privacy, 18+ face verification, and broadcast presentation guidelines for live streaming hosts on Livengage partner apps.',
    hiTitle: 'आधिकारिक होस्ट सुरक्षा और ब्रॉडकास्ट दिशानिर्देश – Livengage',
    hiDescription:
      'Livengage पार्टनर ऐप्स पर लाइव स्ट्रीमिंग होस्ट्स के लिए सुरक्षा, गोपनीयता, 18+ फेस वेरिफिकेशन और ब्रॉडकास्ट नियम।',
  });
}

export default function HostGuidelinesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Host Guidelines', url: '/host-guidelines' },
        ]}
      />
      <LegalDocumentView content={LEGAL_PAGES['host-guidelines']} />
    </>
  );
}
