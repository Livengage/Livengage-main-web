export interface FeaturedAppItem {
  id: number;
  title: string;
  slug: string;
  hero: {
    badgeText: string;
    description: string;
    primaryCtaLabel: string;
    heroImage: {
      url: string;
    };
  };
  videoPreview?: {
    video: {
      url: string;
    };
  };
}

export const EXACT_FEATURED_PARTNER_APPS: FeaturedAppItem[] = [
  {
    id: 1,
    title: 'Chamet',
    slug: 'chamet-agency',
    hero: {
      badgeText: 'Global Live Video Chat Network',
      description:
        'Global live video chat and broadcasting platform (Chill Chat in India) with 5%–24% rolling 30-day agency commissions and daily host withdrawals.',
      primaryCtaLabel: 'Become an Agent',
      heroImage: { url: '/images/apps/chamet-card.webp' },
    },
    videoPreview: {
      video: { url: 'https://api.livengage.com/uploads/Chamet_video_ee1d497658.mp4' },
    },
  },
  {
    id: 2,
    title: 'NIKI Live',
    slug: 'niki-live-agency',
    hero: {
      badgeText: 'Party Rooms & Weekly Commissions',
      description:
        'Social live-streaming and party-room platform with weekly Monday agency commissions (4%–20%), Growth Rewards, and beginner-friendly host milestones.',
      primaryCtaLabel: 'Become an Agent',
      heroImage: { url: '/images/apps/niki-live-card.webp' },
    },
    videoPreview: {
      video: { url: 'https://api.livengage.com/uploads/Niki_Live_video_b98e33a61d.mp4' },
    },
  },
  {
    id: 3,
    title: 'Vone App',
    slug: 'vone-app-agency',
    hero: {
      badgeText: 'Agent-Focused Video Party Network',
      description:
        'India’s live video party, PK battle, and social broadcasting platform. Dedicated Agent Registration, official store downloads, and Livengage training.',
      primaryCtaLabel: 'Become an Agent',
      heroImage: { url: '/images/apps/vone-card.webp' },
    },
    videoPreview: {
      video: { url: 'https://api.livengage.com/uploads/Poppo_Live_Video_8251861183.mp4' },
    },
  },
  {
    id: 4,
    title: 'Crush Live',
    slug: 'crush-live-agency',
    hero: {
      badgeText: 'Live Streaming, Party Rooms & Games',
      description:
        'Entertainment-focused live video, party rooms, and interactive games with official A1–A5 agency commissions (4%–20%) and 24-hour withdrawals.',
      primaryCtaLabel: 'Become an Agent',
      heroImage: { url: '/images/apps/crush-live-card.webp' },
    },
  },
  {
    id: 5,
    title: 'Takka',
    slug: 'takka-agency',
    hero: {
      badgeText: 'Voice Party Rooms & Live Streaming',
      description:
        'Vibrant voice chat rooms, live streaming, and social party entertainment (Taka) with official Host & Agent registration links via Livengage.',
      primaryCtaLabel: 'Become an Agent',
      heroImage: { url: '/images/apps/takka-card.webp' },
    },
  },
];
