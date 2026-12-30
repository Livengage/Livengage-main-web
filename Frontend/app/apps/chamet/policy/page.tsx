import type { Metadata } from 'next';
import { BreadcrumbJsonLd, FaqJsonLd } from '@/components/JsonLd';
import { AppPolicyPageView } from '@/components/Policies/AppPolicyPageView';
import { APP_POLICIES } from '@/data/app-policies';
import { PARTNER_APPS_CONFIG } from '@/lib/partner-apps-config';
import { buildMultilingualMetadata } from '@/lib/seo';

const app = PARTNER_APPS_CONFIG.chamet;
const policy = APP_POLICIES.chamet;

export async function generateMetadata(): Promise<Metadata> {
  return buildMultilingualMetadata({
    path: '/apps/chamet/policy',
    enTitle: 'Chamet Host & Agency Policy Guide (5%–24% Commission) – Livengage',
    enDescription:
      'Official Chamet (Chill Chat India) Host & Agency Policy Guide: 5%–24% 30-day rolling commission slabs, daily $10 withdrawals, MetWallet setup, cover photo standards, and PDF download.',
    hiTitle: 'Chamet होस्ट और एजेंसी नीति गाइड (5%–24% कमीशन) – Livengage',
    hiDescription:
      'Chamet (भारत में Chill Chat) की संपूर्ण होस्ट एवं एजेंसी नीति: 5%–24% रोलिंग कमीशन स्लैब, दैनिक $10 विथड्रॉल, MetWallet सेटअप और PDF डाउनलोड।',
  });
}

export default function ChametPolicyPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Chamet Agency', url: '/chamet-agency' },
          { name: 'Chamet Policy', url: '/apps/chamet/policy' },
        ]}
      />
      <FaqJsonLd
        faqs={policy.faqs.map((f) => ({ question: f.question.en, answer: f.answer.en }))}
      />
      <AppPolicyPageView app={app} policy={policy} />
    </>
  );
}
