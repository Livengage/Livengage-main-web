import {
  EcosystemCTAContent,
  EcosystemHeroContent,
  EcosystemStat,
  PartnershipTier,
} from '@/types/agent-ecosystem';

export const ECOSYSTEM_HERO_DATA: EcosystemHeroContent = {
  badge: 'Verified Agency Network',
  title: 'Start your agency for free — we provide training and support',
  description:
    'Recruit hosts, guide them, and earn every month. Earn tiered commission on your team hosts’ earnings — settled weekly via UPI or Bank with zero joining fees.',
  primaryButtonText: 'Apply Now',
  secondaryButtonText: 'View Agent Benefits',
  imageUrl:
    'https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1200&auto=format&fit=crop',
  imageAlt:
    'Livengage live streaming sub-agency management dashboard and growth overview.',
};

export const PARTNERSHIP_TIERS: PartnershipTier[] = [
  {
    id: 'tier-1',
    number: '01',
    title: 'Weekly UPI & Bank Commission',
    subtitle: 'Weekly Settlements',
    features: [
      'Earn commission overrides on your team hosts’ earnings — paid weekly via UPI or Bank.',
      'The more active hosts you manage, the higher your commission tier (10%–20%).',
      'Zero hidden fees — nothing is deducted from host earnings.',
    ],
  },
  {
    id: 'tier-2',
    number: '02',
    title: 'Build Your Sub-Agency',
    subtitle: 'Free Onboarding & Code',
    isHighlight: true,
    features: [
      'Recruit hosts, mentor their growth, and scale your monthly agency income.',
      'Track real-time team performance from your official agency dashboard.',
      'New agent earnings depend on team size and active host streaming hours.',
    ],
  },
  {
    id: 'tier-3',
    number: '03',
    title: 'Dedicated Training & Support',
    subtitle: '24/7 WhatsApp Help',
    features: [
      'Start your agency for free with complete training and dedicated partner support.',
      'Host recruitment posters, bilingual onboarding guides, and retention tips.',
      '24/7 priority operational support via our official WhatsApp team.',
    ],
  },
];

export const ECOSYSTEM_STATS: EcosystemStat[] = [
  { value: '0%', label: 'Startup Fees' },
  { value: 'Weekly', label: 'Verified Payouts' },
  { value: '24/7', label: 'Dedicated Support' },
  { value: '6,500+', label: 'Active Creators' },
];

export const ECOSYSTEM_CTA_DATA: EcosystemCTAContent = {
  title: 'Ready to Build Your Agency Empire?',
  description:
    'Partner with Livengage today and get direct access to the world\'s top live-streaming applications. Start recruiting and watch your commission grow.',
  buttonText: 'Join as an Agent',
  footerText: '100% Free to join. Fast onboarding within 24 hours.',
};
