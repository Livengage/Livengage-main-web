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
  videoPreview: {
    video: {
      url: string;
    };
  };
}

export const EXACT_FEATURED_PARTNER_APPS: FeaturedAppItem[] = [
  {
    id: 9,
    title: 'Chill Chat (Chamet)',
    slug: 'chill-chat-agency',
    hero: {
      badgeText: 'Live Video Chat & Social Agency',
      description:
        'Partner with Chill Chat (Chamet in India) as a verified agency. Recruit active hosts, earn tiered platform commissions, and receive automated weekly settlements via UPI and Indian bank transfer.',
      primaryCtaLabel: 'Join as an Agent',
      heroImage: {
        url: 'https://api.livengage.com/uploads/Gemini_Generated_Image_jluim4jluim4jlui_f29d4f72ca.png',
      },
    },
    videoPreview: {
      video: {
        url: 'https://api.livengage.com/uploads/Chamet_video_ee1d497658.mp4',
      },
    },
  },
  {
    id: 10,
    title: 'Niki Live',
    slug: 'niki-live-agency',
    hero: {
      badgeText: 'Beginner Friendly Live Streaming Agency',
      description:
        'Build your Niki Live sub-agency with Livengage. Easy host onboarding milestones, engaging party rooms, dedicated agency support, and structured weekly commission settlements.',
      primaryCtaLabel: 'Join as an Agent',
      heroImage: {
        url: 'https://api.livengage.com/uploads/Gemini_Generated_Image_rr644orr644orr64_b3d9f6f68f.png',
      },
    },
    videoPreview: {
      video: {
        url: 'https://api.livengage.com/uploads/Niki_Live_video_b98e33a61d.mp4',
      },
    },
  },
  {
    id: 11,
    title: 'Vone App (Poppo Live)',
    slug: 'vone-app-agency',
    hero: {
      badgeText: 'Official Indian Live Streaming Network',
      description:
        'Vone App is the official Indian platform for Poppo Live. Launch your Vone sub-agency, recruit live & PK battle creators, and scale your agency commissions with weekly INR settlements.',
      primaryCtaLabel: 'Become a VONE Agent',
      heroImage: {
        url: 'https://api.livengage.com/uploads/Gemini_Generated_Image_35wf8235wf8235wf_61fde5c937.png',
      },
    },
    videoPreview: {
      video: {
        url: 'https://api.livengage.com/uploads/Poppo_Live_Video_8251861183.mp4',
      },
    },
  },
];
