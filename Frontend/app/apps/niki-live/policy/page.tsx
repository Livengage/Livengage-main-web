import type { Metadata } from 'next';
import { BreadcrumbJsonLd, FaqJsonLd } from '@/components/JsonLd';
import { AppPolicyPageView } from '@/components/Policies/AppPolicyPageView';
import { APP_POLICIES } from '@/data/app-policies';
import { PARTNER_APPS_CONFIG } from '@/lib/partner-apps-config';
import { buildMultilingualMetadata } from '@/lib/seo';

const app = PARTNER_APPS_CONFIG['niki-live'];
const policy = APP_POLICIES['niki-live'];

export async function generateMetadata(): Promise<Metadata> {
  return buildMultilingualMetadata({
    path: '/apps/niki-live/policy',
    enTitle: 'NIKI Live Host, Agency & Coin Seller Policy Guide – Livengage',
    enDescription:
      'Official NIKI Live Policy Guide: weekly Monday 4%–20% agency commission levels (D–SS), Growth Rewards Levels 0–10, anti-poaching rules, Coin Seller policy, and PDF download.',
    hiTitle: 'NIKI Live होस्ट, एजेंसी और कॉइन सेलर नीति गाइड – Livengage',
    hiDescription:
      'NIKI Live की संपूर्ण नीति: साप्ताहिक 4%–20% एजेंसी कमीशन (D–SS), ग्रोथ रिवार्ड्स, एंटी-पोचिंग नियम, कॉइन सेलर नीति और PDF डाउनलोड।',
  });
}

export default function NikiLivePolicyPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'NIKI Live Agency', url: '/niki-live-agency' },
          { name: 'NIKI Live Policy', url: '/apps/niki-live/policy' },
        ]}
      />
      <FaqJsonLd
        faqs={policy.faqs.map((f) => ({ question: f.question.en, answer: f.answer.en }))}
      />
      <AppPolicyPageView app={app} policy={policy} />
    </>
  );
}
