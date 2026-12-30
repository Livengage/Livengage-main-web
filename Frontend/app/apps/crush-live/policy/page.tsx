import type { Metadata } from 'next';
import { BreadcrumbJsonLd, FaqJsonLd } from '@/components/JsonLd';
import { AppPolicyPageView } from '@/components/Policies/AppPolicyPageView';
import { APP_POLICIES } from '@/data/app-policies';
import { PARTNER_APPS_CONFIG } from '@/lib/partner-apps-config';
import { buildMultilingualMetadata } from '@/lib/seo';

const app = PARTNER_APPS_CONFIG['crush-live'];
const policy = APP_POLICIES['crush-live'];

export async function generateMetadata(): Promise<Metadata> {
  return buildMultilingualMetadata({
    path: '/apps/crush-live/policy',
    enTitle: 'Crush Live Host & Agency Policy Guide (A1–A5 Commission) – Livengage',
    enDescription:
      'Official Crush Live Policy Guide: A1–A5 agency commissions (4%–20%), 7-Day Task, Golden Host $40/$80 tasks, Weekly Rankings, 24-hour $10 withdrawals, and PDF download.',
    hiTitle: 'Crush Live होस्ट और एजेंसी नीति गाइड (A1–A5 कमीशन) – Livengage',
    hiDescription:
      'Crush Live की संपूर्ण नीति: A1–A5 एजेंसी कमीशन (4%–20%), 7-डे टास्क, गोल्डन होस्ट, साप्ताहिक रैंकिंग, 24 घंटे में विथड्रॉल और PDF डाउनलोड।',
  });
}

export default function CrushLivePolicyPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Crush Live Agency', url: '/crush-live-agency' },
          { name: 'Crush Live Policy', url: '/apps/crush-live/policy' },
        ]}
      />
      <FaqJsonLd
        faqs={policy.faqs.map((f) => ({ question: f.question.en, answer: f.answer.en }))}
      />
      <AppPolicyPageView app={app} policy={policy} />
    </>
  );
}
