import type { Metadata } from 'next';
import { BreadcrumbJsonLd, FaqJsonLd, HowToJsonLd } from '@/components/JsonLd';
import { BrandedPartnerAppPage } from '@/components/PartnerAppDetail/BrandedPartnerAppPage';
import { PARTNER_APPS_CONFIG } from '@/lib/partner-apps-config';

const app = PARTNER_APPS_CONFIG.chamet;

export const metadata: Metadata = {
  title: 'Chill Chat एजेंसी भारत (Chamet): होस्ट और एजेंट रजिस्ट्रेशन | Livengage',
  description:
    'Chamet अब भारत में Chill Chat है। आधिकारिक एजेंट व होस्ट रजिस्ट्रेशन लिंक, 5%–24% रोलिंग एजेंसी कमीशन, वेरिफाइड डाउनलोड और हिंदी गाइड।',
  alternates: {
    canonical: 'https://www.livengage.com/hi/chill-chat-agency',
    languages: {
      'hi-IN': 'https://www.livengage.com/hi/chill-chat-agency',
      'en-IN': 'https://www.livengage.com/chill-chat-agency',
      en: 'https://www.livengage.com/chill-chat-agency',
      'x-default': 'https://www.livengage.com/chill-chat-agency',
    },
  },
  openGraph: {
    title: 'Chill Chat एजेंसी भारत (Chamet): होस्ट व एजेंट रजिस्ट्रेशन | Livengage',
    description:
      'भारत में Chamet अब Chill Chat है। आधिकारिक रजिस्ट्रेशन लिंक, 5%–24% कमीशन स्लैब और हिंदी सपोर्ट।',
    url: 'https://www.livengage.com/hi/chill-chat-agency',
    siteName: 'Livengage',
    images: [{ url: '/images/apps/chamet-card.webp', width: 900, height: 502 }],
    locale: 'hi_IN',
    type: 'website',
  },
};

export default function HindiChillChatAgencyPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'होम', url: '/hi' },
          { name: 'Chill Chat (Chamet भारत)', url: '/hi/chill-chat-agency' },
        ]}
      />
      <HowToJsonLd
        name="Chill Chat (Chamet) एजेंट रजिस्ट्रेशन प्रक्रिया"
        steps={app.content.agentSteps.map((s, i) => ({ name: `चरण ${i + 1}`, text: s.hi }))}
      />
      <FaqJsonLd
        faqs={app.content.faqs.map((f) => ({
          question: f.question.hi,
          answer: f.answer.hi,
        }))}
      />
      <BrandedPartnerAppPage app={app} isIndiaChillChat forceHindi />
    </>
  );
}
