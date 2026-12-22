import {
  EcosystemCTAContent,
  EcosystemHeroContent,
  EcosystemStat,
  PartnershipTier,
} from '@/types/agent-ecosystem';

export const ECOSYSTEM_HERO_DATA: EcosystemHeroContent = {
  badge: 'Verified Agency Network',
  title: 'Free mein agency shuru karo, hum training aur support denge',
  description:
    'Hosts jodo, unhe guide karo, aur har mahine kamao. Apni team ke hosts ki kamai par commission kamao – har hafte UPI/Bank mein, bina kisi joining fees ke.',
  primaryButtonText: 'Apply Karein – Free',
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
      'Apni team ke hosts ki kamai par commission kamao – har hafte UPI/Bank mein.',
      'Jitne zyada active hosts, utna zyada commission (10%–20%).',
      'Zero hidden fees — host ki earning se koi cut nahi hota.',
    ],
  },
  {
    id: 'tier-2',
    number: '02',
    title: 'Build Your Sub-Agency',
    subtitle: 'Free Onboarding & Code',
    isHighlight: true,
    features: [
      'Hosts jodo, unhe guide karo, aur har mahine kamao.',
      'Official agency dashboard se team performance real-time dekhein.',
      'Shuruaati agents ki kamai team size aur host activity par depend karti hai.',
    ],
  },
  {
    id: 'tier-3',
    number: '03',
    title: 'Dedicated Training & Support',
    subtitle: '24/7 WhatsApp Help',
    features: [
      'Free mein agency shuru karo, hum training aur support denge.',
      'Host recruitment posters, Hinglish guide aur retention tips.',
      '24/7 priority operational support via official WhatsApp team.',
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
