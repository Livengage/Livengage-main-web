import type { Metadata } from 'next';
import { BreadcrumbJsonLd, FaqJsonLd, HowToJsonLd } from '@/components/JsonLd';
import { BrandedPartnerAppPage } from '@/components/PartnerAppDetail/BrandedPartnerAppPage';
import { PARTNER_APPS_CONFIG } from '@/lib/partner-apps-config';

const app = PARTNER_APPS_CONFIG.vone;

export const metadata: Metadata = {
  title: 'Vone App एजेंट रजिस्ट्रेशन भारत (Poppo Live इकोसिस्टम) | Livengage',
  description:
    'Vone App पर मुफ्त में आधिकारिक एजेंट बनें। वेरिफाइड Android और iOS डाउनलोड, दक्षिण एशिया Wealth Level 3 गाइड और हिंदी WhatsApp सहायता।',
  alternates: {
    canonical: 'https://www.livengage.com/hi/vone-app-agency',
    languages: {
      'hi-IN': 'https://www.livengage.com/hi/vone-app-agency',
      'en-IN': 'https://www.livengage.com/vone-app-agency',
      en: 'https://www.livengage.com/vone-app-agency',
      'x-default': 'https://www.livengage.com/vone-app-agency',
    },
  },
  openGraph: {
    title: 'Vone App एजेंट रजिस्ट्रेशन भारत | Livengage',
    description:
      'Vone App पर आधिकारिक एजेंट बनें। 100% मुफ्त रजिस्ट्रेशन, वेरिफाइड डाउनलोड और हिंदी WhatsApp सहायता।',
    url: 'https://www.livengage.com/hi/vone-app-agency',
    siteName: 'Livengage',
    images: [{ url: '/images/apps/vone-card.webp', width: 900, height: 490 }],
    locale: 'hi_IN',
    type: 'website',
  },
};

export default function HindiVoneAppAgencyPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'होम', url: '/hi' },
          { name: 'Vone App एजेंसी', url: '/hi/vone-app-agency' },
        ]}
      />
      <HowToJsonLd
        name="Vone App एजेंट रजिस्ट्रेशन प्रक्रिया"
        steps={app.content.agentSteps.map((s, i) => ({ name: `चरण ${i + 1}`, text: s.hi }))}
      />
      <FaqJsonLd
        faqs={app.content.faqs.map((f) => ({
          question: f.question.hi,
          answer: f.answer.hi,
        }))}
      />
      <BrandedPartnerAppPage app={app} forceHindi />
    </>
  );
}
