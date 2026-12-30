import type { Metadata } from 'next';
import { AppPolicyPageView } from '@/components/Policies/AppPolicyPageView';
import { APP_POLICIES } from '@/data/app-policies';
import { PARTNER_APPS_CONFIG } from '@/lib/partner-apps-config';

const app = PARTNER_APPS_CONFIG['poppo-live'];
const policy = APP_POLICIES['poppo-live'];

export const metadata: Metadata = {
  title: 'Poppo Live Official Policy Reference (Unpublished) – Livengage',
  description:
    'Unpublished Poppo Live policy reference guide covering Host, Agency, Coin Seller, and Rocket/Star/S-Idol rules. Excluded from search indexing pending approval.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function PoppoLivePolicyPage() {
  return <AppPolicyPageView app={app} policy={policy} />;
}
