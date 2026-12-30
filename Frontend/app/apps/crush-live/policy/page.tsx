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
    hiTitle: 'Crush Live Host aur Agency Policy Guide (A1–A5 Commission) – Livengage',
    hiDescription:
      'Crush Live ki poori policy: A1–A5 agency commission (4%–20%), 7-Day Task, Golden Host, weekly ranking, 24 ghante mein withdrawal aur PDF download.',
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
