export const SERVICES_HERO = {
  badge: 'Livengage Agency Support',
  heading: 'Live Streaming Agency Services for Partner Agents',
  description:
    'Sub-agency onboarding, host recruitment training, platform placement, and 24/7 partner support across Vone, Chill Chat, Niki Live, and Bigo Live.',
};

export const SERVICES_LIST = [
  {
    icon: 'person_search',
    title: 'Talent Incubation',
    description:
      'We don\'t just connect you to apps; we provide the training, resources, and continuous support needed to maximize your audience engagement and multiply your earnings.',
    features: [
      'Audience retention training',
      'Content quality improvement',
      'Continuous 1-on-1 support',
    ],
    linkText: 'Get Started',
    href: '/talent-recruitment',
    accentColor: 'primary' as const,
  },
  {
    icon: 'groups',
    title: 'Agency Management',
    description:
      'Build your empire. We supply agents with the tools, operational frameworks, and high-commission structures required to manage large teams of successful streamers.',
    features: [
      'Sub-agent scaling',
      'High revenue share models',
      'Advanced tracking dashboards',
    ],
    linkText: 'Learn More',
    href: '/agent-ecosystem',
    accentColor: 'secondary' as const,
  },
  {
    icon: 'trending_up',
    title: 'Strategic Matchmaking',
    description:
      'We pair the right talent with the right platforms, ensuring a perfect fit for your content style and audience demographics.',
    features: [
      'App compatibility analysis',
      'Global demographic targeting',
      'Cross-platform transitions',
    ],
    linkText: 'View Paths',
    href: '/growth-strategy',
    accentColor: 'tertiary' as const,
  },
];

export const PARTNER_APPS_SECTION = {
  heading: 'Elite Partner Apps',
  description:
    'We provide direct access and representation across the world\'s most lucrative streaming ecosystems.',
  apps: [
    {
      icon: 'videocam',
      title: 'Poppo Live',
      badge: 'High Earning',
    },
    {
      icon: 'forum',
      title: 'Chamet',
      badge: 'Global Reach',
    },
    {
      icon: 'star',
      title: 'Niki Live',
      badge: 'Top Tier',
    },
    {
      icon: 'more_horiz',
      title: 'Taka & Crush',
      badge: 'Rapid Growth',
    },
  ],
};

export const SERVICES_STATS = [
  { value: '6,500+', label: 'Active Creators' },
  { value: '50+', label: 'Countries' },
  { value: '5+', label: 'Core Partner Platforms' },
];

export const SERVICES_CTA = {
  heading: 'Ready to Scale Your Agency?',
  description:
    'Partner with Livengage to build your creator roster and earn weekly tiered commissions across the world\'s top live-streaming platforms.',
  primaryCtaLabel: 'Join as an Agent',
  primaryCtaHref: '/become-an-agent',
  secondaryCtaLabel: 'Explore Agent Ecosystem',
  secondaryCtaHref: '/agent-ecosystem',
};
