import type { Metadata } from 'next';
import { BreadcrumbJsonLd } from '@/components/JsonLd';
import { LegalDocumentView } from '@/components/Policies/LegalDocumentView';
import { LEGAL_PAGES } from '@/data/legal-pages';
import { buildMultilingualMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return buildMultilingualMetadata({
    path: '/disclaimer',
    enTitle: 'Disclaimer & Zero-Fee Disclosure – Livengage',
    enDescription:
      'Read Livengage’s official disclaimer on independent agency status, platform-controlled earnings, trademark ownership, and 100% free registration.',
    hiTitle: 'अस्वीकरण और शून्य-शुल्क नीति – Livengage',
    hiDescription:
      'Livengage की स्वतंत्र एजेंसी स्थिति, कमाई अस्वीकरण, ट्रेडमार्क और 100% मुफ्त रजिस्ट्रेशन से जुड़े महत्वपूर्ण नियम।',
  });
}

export default function DisclaimerPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Disclaimer', url: '/disclaimer' },
        ]}
      />
      <LegalDocumentView content={LEGAL_PAGES.disclaimer} />
    </>
  );
}
