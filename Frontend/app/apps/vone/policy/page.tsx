import type { Metadata } from 'next';
import { AppPolicyPageView } from '@/components/Policies/AppPolicyPageView';
import { APP_POLICIES } from '@/data/app-policies';
import { PARTNER_APPS_CONFIG } from '@/lib/partner-apps-config';

const app = PARTNER_APPS_CONFIG.vone;
const policy = APP_POLICIES.vone;

export const metadata: Metadata = {
  title: 'Vone App Policy Status (Pending Official Upload) – Livengage',
  description:
    'Dedicated Vone App policy status page on Livengage. Official Vone-specific policy PDF pending confirmation; never substituted with unverified terms.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function VonePolicyPage() {
  return <AppPolicyPageView app={app} policy={policy} />;
}
