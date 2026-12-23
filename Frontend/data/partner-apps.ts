import { VONE_LINKS } from '@/constants/site-stats';

export interface FallbackPartnerApp {
  slug: string;
  name: string;
  appName: string;
  metaTitle: string;
  metaDescription: string;
  operatingSystem: string;
  ratingValue: string;
  reviewCount: string;
  hero: {
    badgeText: string;
    titlePart1: string;
    titleHighlight: string;
    description: string;
    primaryCtaLabel: string;
    primaryCtaUrl: string;
    secondaryCtaLabel: string;
    secondaryCtaUrl: string;
    statsValue: string;
    statsLabel: string;
    heroImage?: {
      url: string;
      alternativeText: string;
    };
  };
  benefits?: {
    heading: string;
    description: string;
    benefits: Array<{
      title: string;
      description: string;
      icon?: string;
    }>;
  };
  faqs?: {
    heading: string;
    faqs: Array<{
      question: string;
      answer: string;
    }>;
  };
}

export const FALLBACK_PARTNER_APPS: Record<string, FallbackPartnerApp> = {
  'vone-app-agency': {
    slug: 'vone-app-agency',
    name: 'Vone App (Poppo Live)',
    appName: 'Vone App',
    metaTitle: 'Become a VONE App (Poppo Live) Agent India – Livengage',
    metaDescription:
      'Become a VONE App (Poppo Live) Agent in India with Livengage. Launch your free sub-agency, recruit creators, download VONE App, and earn weekly commissions via UPI & bank.',
    operatingSystem: 'Android, iOS',
    ratingValue: '4.9',
    reviewCount: '3420',
    hero: {
      badgeText: 'Official VONE App Agency Program',
      titlePart1: 'Become a VONE App (Poppo Live) Agent',
      titleHighlight: '',
      description:
        'Build and scale your own VONE App sub-agency with Livengage. Recruit creators, track team volume, and earn platform-funded weekly commissions via UPI and Indian bank transfer.',
      primaryCtaLabel: 'Become a VONE Agent',
      primaryCtaUrl: '/become-an-agent',
      secondaryCtaLabel: 'Download VONE App',
      secondaryCtaUrl: VONE_LINKS.agentDownloadUrl,
      statsValue: 'Weekly',
      statsLabel: 'Agent Commission Settlements',
      heroImage: {
        url: 'https://images.unsplash.com/photo-1516251193007-45ef944ab0c6?q=80&w=1200&auto=format&fit=crop',
        alternativeText: 'Vone App live streaming agency partner program',
      },
    },
    benefits: {
      heading: 'Why Launch Your VONE App Agency with Livengage?',
      description:
        'VONE App delivers high host engagement across solo live rooms and PK battles, giving partner agents strong recurring commission potential.',
      benefits: [
        {
          title: 'Platform-Funded Commissions',
          description: 'Earn tiered commission overrides paid by the platform without deducting anything from your hosts.',
          icon: 'payments',
        },
        {
          title: 'Official Agency Dashboard',
          description: 'Track host broadcast hours, points volume, and weekly commission summaries in real time.',
          icon: 'verified',
        },
        {
          title: 'Weekly India Payouts',
          description: 'Receive weekly agency settlements directly via UPI or IMPS/NEFT bank transfer.',
          icon: 'account_balance_wallet',
        },
      ],
    },
    faqs: {
      heading: 'Vone App Agent FAQs',
      faqs: [
        {
          question: 'How do I become a VONE App agent?',
          answer:
            'Apply free through Livengage on our Become an Agent page, download the VONE App using our official link, and receive your sub-agency code within 24 hours.',
        },
        {
          question: 'How much does it cost to start a VONE App agency?',
          answer:
            'Starting a VONE App sub-agency with Livengage is 100% free with zero registration fees or security deposits.',
        },
      ],
    },
  },
  'chill-chat-agency': {
    slug: 'chill-chat-agency',
    name: 'Chill Chat (Chamet)',
    appName: 'Chill Chat',
    metaTitle: 'Chill Chat (Chamet) Agency India: Host Registration',
    metaDescription:
      'Chamet is now Chill Chat in India. Join Chill Chat as a host or agent with Livengage: how it works, how hosts earn, and free registration with full support.',
    operatingSystem: 'Android, iOS',
    ratingValue: '4.8',
    reviewCount: '5890',
    hero: {
      badgeText: 'Top Tier Global Platform',
      titlePart1: 'Join Chill Chat (Chamet) as a Host or Agent in India',
      titleHighlight: '',
      description:
        'Chamet is now Chill Chat in India. Join as a verified host or Indian sub-agent for 1-on-1 video calls, virtual gifts, and weekly UPI & Indian bank payouts.',
      primaryCtaLabel: 'Join as an Agent',
      primaryCtaUrl: '/become-an-agent',
      secondaryCtaLabel: 'Learn More',
      secondaryCtaUrl: '#benefits',
      statsValue: 'Weekly',
      statsLabel: 'UPI & INR Bank Payouts',
      heroImage: {
        url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop',
        alternativeText: 'Chill Chat Chamet live streaming host video interface',
      },
    },
    benefits: {
      heading: 'The Global Power of Chill Chat (Chamet)',
      description:
        'With hundreds of millions of users globally, Chamet is the premier visual video chat network for high-earning talent.',
      benefits: [
        {
          title: 'Massive International Gifting',
          description: 'High-spender audiences across North America, Europe, and the Middle East.',
          icon: 'loyalty',
        },
        {
          title: 'Top Agency Commission Rates',
          description: 'Sub-agencies receive the highest override tier with zero platform deductions.',
          icon: 'trending_up',
        },
      ],
    },
    faqs: {
      heading: 'Chill Chat (Chamet) FAQs',
      faqs: [
        {
          question: 'Is Chill Chat the same as Chamet?',
          answer:
            'Yes. Chill Chat is the official, rebranded global application running on the Chamet video architecture.',
        },
        {
          question: 'How do host payouts work on Chill Chat in India?',
          answer:
            'Payouts are processed weekly via direct bank transfer (IMPS/NEFT) and UPI at competitive currency conversion rates.',
        },
      ],
    },
  },
  'niki-live-agency': {
    slug: 'niki-live-agency',
    name: 'Niki Live',
    appName: 'Niki Live',
    metaTitle: 'Niki Live Agency – Host Registration & Earnings',
    metaDescription:
      'Become a Niki Live host or agent with Livengage. How Niki Live works, how hosts earn from gifts and calls, and how to register for free.',
    operatingSystem: 'Android, iOS',
    ratingValue: '4.7',
    reviewCount: '2100',
    hero: {
      badgeText: 'Beginner Friendly Platform',
      titlePart1: 'Earn on Niki Live as a Host',
      titleHighlight: '',
      description:
        'Turn your talent into daily earnings with flexible party room streaming, accessible payout targets, and high commission agency structures.',
      primaryCtaLabel: 'Join as an Agent',
      primaryCtaUrl: '/become-an-agent',
      secondaryCtaLabel: 'Agency Program',
      secondaryCtaUrl: '/agent-ecosystem',
      statsValue: '100% Free',
      statsLabel: 'Agency Onboarding',
      heroImage: {
        url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1200&auto=format&fit=crop',
        alternativeText: 'Niki Live streaming host interactive room',
      },
    },
    benefits: {
      heading: 'Why Creators Love Niki Live',
      description:
        'An accessible, welcoming streaming platform with lower threshold targets and vibrant community games.',
      benefits: [
        {
          title: 'Accessible Daily Targets',
          description: 'Reach withdrawal eligibility faster with creator-friendly milestone thresholds.',
          icon: 'flag',
        },
        {
          title: 'Party Room Games',
          description: 'Interactive multiplayer rooms keep audiences engaged and gifting consistently.',
          icon: 'sports_esports',
        },
      ],
    },
    faqs: {
      heading: 'Niki Live FAQs',
      faqs: [
        {
          question: 'Can beginners join Niki Live?',
          answer:
            'Yes! Niki Live is ideal for new streamers. Livengage provides 1-on-1 coaching to help you hit your initial payout targets quickly.',
        },
      ],
    },
  },
  'poppo-live-agency': {
    slug: 'poppo-live-agency',
    name: 'Poppo Live',
    appName: 'Poppo Live',
    metaTitle: 'Become a VONE / Poppo Live Agent – Livengage',
    metaDescription:
      'Launch your VONE App (Poppo Live) sub-agency with Livengage. Free agent onboarding, VONE App download, and weekly payouts.',
    operatingSystem: 'Android, iOS',
    ratingValue: '4.8',
    reviewCount: '4500',
    hero: {
      badgeText: 'Official VONE / Poppo Agency Program',
      titlePart1: 'Become a VONE App (Poppo Live) Agent',
      titleHighlight: '',
      description:
        'Build your sub-agency network on VONE App (Poppo Live) with Livengage. Get official agency setup, recruitment support, and weekly commission payouts.',
      primaryCtaLabel: 'Become a VONE Agent',
      primaryCtaUrl: '/become-an-agent',
      secondaryCtaLabel: 'Download VONE App',
      secondaryCtaUrl: VONE_LINKS.agentDownloadUrl,
      statsValue: '24/7',
      statsLabel: 'Active Agency Support',
      heroImage: {
        url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop',
        alternativeText: 'Poppo Live verified host and agency community',
      },
    },
    benefits: {
      heading: 'Poppo Live Agency Advantages',
      description:
        'Superior host support structures, community challenges, and proven long-term earnings stability.',
      benefits: [
        {
          title: 'Stable Weekly Income',
          description: 'Reliable payment schedules with instant settlements for verified creators.',
          icon: 'account_balance',
        },
      ],
    },
    faqs: {
      heading: 'Poppo Live FAQs',
      faqs: [
        {
          question: 'Are you in India? Which app should you download?',
          answer:
            'If you are located in India, you should download and stream on Vone App, which is the official compliant Indian application for the Poppo Live network. Visit our Vone App Agency page for Indian host registration.',
        },
        {
          question: 'How do agency creators get verified on Poppo Live?',
          answer:
            'Livengage fast-tracks host verification with official agency recommendation badges within 24 hours of application.',
        },
      ],
    },
  },
  'livestream-agency': {
    slug: 'livestream-agency',
    name: 'Livestream',
    appName: 'Livestream',
    metaTitle: 'Livestream App Agency & Host Program India – Livengage',
    metaDescription:
      'Livestream App par Agent ya Host banein Livengage ke saath. Free agency registration, 10%–20% commission, aur weekly UPI/Bank payouts.',
    operatingSystem: 'Android, iOS',
    ratingValue: '4.8',
    reviewCount: '3100',
    hero: {
      badgeText: 'Official Livestream Agency Program',
      titlePart1: 'Join Livestream App as an',
      titleHighlight: 'Agent or Host',
      description:
        'Start your sub-agency on the Livestream app or go live daily as a creator. Free onboarding, dedicated training, and weekly UPI/Bank payouts.',
      primaryCtaLabel: 'Apply Now',
      primaryCtaUrl: '#apply',
      secondaryCtaLabel: 'WhatsApp Support',
      secondaryCtaUrl: 'https://wa.me/918796802120',
      statsValue: 'Weekly',
      statsLabel: 'UPI & Bank Payouts',
      heroImage: {
        url: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop',
        alternativeText: 'Livestream App official agency onboarding',
      },
    },
    benefits: {
      heading: 'Livestream Agency Advantages',
      description:
        'Earn tiered commission overrides on your team hosts’ earnings with weekly UPI and bank payouts and zero joining fees.',
      benefits: [
        {
          title: 'Free Agency Onboarding',
          description: 'Receive your official agency code and dedicated mentor support with zero registration fees.',
          icon: 'verified',
        },
      ],
    },
    faqs: {
      heading: 'Livestream App FAQs',
      faqs: [
        {
          question: 'How do I become a Livestream app agent?',
          answer:
            'Submit the application form on this page with Livestream preselected. Our team will contact you within 24 hours with your official agency code and onboarding training.',
        },
        {
          question: 'When and how are payouts processed?',
          answer:
            'Active hosts and sub-agents receive weekly settlements directly to their Indian bank account or verified UPI ID.',
        },
      ],
    },
  },
};

// Aliases mapping old slugs to fallback items correctly
FALLBACK_PARTNER_APPS['partner-app'] = FALLBACK_PARTNER_APPS['vone-app-agency'];
FALLBACK_PARTNER_APPS['partner-app-1'] = FALLBACK_PARTNER_APPS['chill-chat-agency'];
FALLBACK_PARTNER_APPS['partner-app-2'] = FALLBACK_PARTNER_APPS['niki-live-agency'];
FALLBACK_PARTNER_APPS['partner-app-3'] = FALLBACK_PARTNER_APPS['niki-live-agency'];
FALLBACK_PARTNER_APPS['poppo'] = FALLBACK_PARTNER_APPS['poppo-live-agency'];
FALLBACK_PARTNER_APPS['vone'] = FALLBACK_PARTNER_APPS['vone-app-agency'];
FALLBACK_PARTNER_APPS['chamet'] = FALLBACK_PARTNER_APPS['chill-chat-agency'];
FALLBACK_PARTNER_APPS['livestream'] = FALLBACK_PARTNER_APPS['livestream-agency'];
FALLBACK_PARTNER_APPS['chill-chat'] = FALLBACK_PARTNER_APPS['chill-chat-agency'];
FALLBACK_PARTNER_APPS['niki'] = FALLBACK_PARTNER_APPS['niki-live-agency'];
