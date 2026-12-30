import type { Metadata } from 'next';
import { BreadcrumbJsonLd } from '@/components/JsonLd';
import { LegalDocumentView } from '@/components/Policies/LegalDocumentView';
import { LEGAL_PAGES } from '@/data/legal-pages';
import { buildMultilingualMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return buildMultilingualMetadata({
    path: '/cookie-policy',
    enTitle: 'Cookie & Local Preference Policy – Livengage',
    enDescription:
      'Learn how Livengage uses cookies and browser storage for language preferences, dark/light theme settings, and website analytics.',
    hiTitle: 'कुकी और ब्राउज़र प्राथमिकता नीति – Livengage',
    hiDescription:
      'जानें कि Livengage भाषा प्राथमिकता, थीम और एनालिटिक्स के लिए कुकीज़ का उपयोग कैसे करता है।',
  });
}

export default function CookiePolicyPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Cookie Policy', url: '/cookie-policy' },
        ]}
      />
      <LegalDocumentView content={LEGAL_PAGES['cookie-policy']} />
    </>
  );
}
