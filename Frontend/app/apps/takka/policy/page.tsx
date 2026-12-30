import type { Metadata } from 'next';
import { AppPolicyPageView } from '@/components/Policies/AppPolicyPageView';
import { APP_POLICIES } from '@/data/app-policies';
import { PARTNER_APPS_CONFIG } from '@/lib/partner-apps-config';

const app = PARTNER_APPS_CONFIG.takka;
const policy = APP_POLICIES.takka;

export const metadata: Metadata = {
  title: 'Takka Policy Status (Pending Official Verification) – Livengage',
  description:
    'Official Takka policy status page on Livengage. Official Takka policy document pending verification; zero fabricated commission rates or payment rules.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function TakkaPolicyPage() {
  return <AppPolicyPageView app={app} policy={policy} />;
}
