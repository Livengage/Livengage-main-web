/**
 * Centralized Partner Application Configuration (Single Source of Truth)
 * Update registration URLs, download URLs, policy links, palettes, and visibility here.
 */

export type PartnerAppId = 'chamet' | 'niki-live' | 'vone' | 'crush-live' | 'takka' | 'poppo-live';

export interface LocalizedText {
  en: string;
  hi: string;
}

export interface AppFaqItem {
  question: LocalizedText;
  answer: LocalizedText;
}

export interface CommissionTierItem {
  label: LocalizedText;
  rate: number;
  note?: LocalizedText;
}

export interface AppInfoBlock {
  title: LocalizedText;
  items: LocalizedText[];
}

export interface PartnerAppPalette {
  mode: 'light' | 'dark';
  bg: string;
  surface: string;
  ink: string;
  soft: string;
  border: string;
  primary: string;
  secondary: string;
  accent: string;
  buttonBg: string;
  buttonText: string;
  factBg: string;
  factText: string;
  rateBg: string;
  rateText: string;
  rateBarBg: string;
  rateBarText: string;
  endBg: string;
  endText: string;
  heroGradient: string;
  heroInk: string;
  heroSoft: string;
}

export interface PartnerAppConfig {
  id: PartnerAppId;
  name: string;
  displayName: LocalizedText;
  regionalAlias?: LocalizedText;
  slug: string;
  routePath: string;
  alternateRoutes?: string[];
  querySlug: string;
  analyticsKey: 'chamet' | 'chill_chat' | 'niki' | 'vone' | 'crush_live' | 'takka' | 'other';
  logo: string;
  logoPng: string;
  cardImage: string;
  heroImage: string;
  screenPreviews: string[];
  videoUrl?: string;
  captionUrl?: string;
  palette: PartnerAppPalette;
  visibility: {
    showOnHomepage: boolean;
    indexable: boolean;
    homepageOrder?: number;
  };
  registration: {
    agentUrl: string | null;
    agentIsExternal: boolean;
    agentAvailable: boolean;
    hostUrl: string | null;
    hostIsExternal: boolean;
    hostAvailable: boolean;
  };
  downloads: {
    downloadAvailable: boolean;
    androidPlayUrl: string | null;
    androidPlayLabel?: LocalizedText;
    androidPlayIndiaUrl?: string | null;
    androidPlayIndiaLabel?: LocalizedText;
    iosAppStoreUrl: string | null;
    officialDownloadPageUrl?: string | null;
    officialApkUrl?: string | null;
    regionalNote?: LocalizedText;
  };
  policy: {
    pageUrl: string;
    pdfUrl: string | null;
    status: 'verified' | 'pending' | 'unpublished';
    sourceLabel: LocalizedText;
  };
  seo: {
    title: LocalizedText;
    description: LocalizedText;
  };
  content: {
    badge: LocalizedText;
    heroHeadline: LocalizedText;
    heroHighlight: string;
    shortDescription: LocalizedText;
    overview: LocalizedText;
    facts: Array<{ value: LocalizedText; label: LocalizedText }>;
    warningBanner?: { title: LocalizedText; body: LocalizedText };
    keyFeatures: LocalizedText[];
    agentBenefits: LocalizedText[];
    hostBenefits?: LocalizedText[];
    agentSteps: LocalizedText[];
    hostSteps?: LocalizedText[];
    commissionHeading: LocalizedText;
    commissionSub: LocalizedText;
    commissionTiers: CommissionTierItem[];
    commissionExample?: LocalizedText;
    commissionVerified: boolean;
    requirements: Array<{ category: LocalizedText; requirement: LocalizedText }>;
    infoBlocks: AppInfoBlock[];
    faqs: AppFaqItem[];
  };
}

export const OFFICIAL_REGISTRATION_URLS = {
  chametAgent: 'https://h5.schamet.com/webH5/inviteAgent/bind.html?companyId=549709',
  chametHost: 'https://h5.schamet.com/webH5/agent/bind.html?companyId=549709',
  crushLiveAgent:
    'https://d3gnh1a3mdbm1u.cloudfront.net/agent?inviteCode=S2CYEV&languages=en&inviterType=2&imageType=1',
  takkaHost: 'https://os8.me/0ACs5PRr',
  takkaAgent: 'https://os8.me/0A772S5y',
  voneAgent: 'https://vp.vone.live/wx5GEZ',
} as const;

export const PARTNER_APPS_CONFIG: Record<PartnerAppId, PartnerAppConfig> = {
  chamet: {
    id: 'chamet',
    name: 'Chamet',
    displayName: { en: 'Chamet', hi: 'Chamet' },
    regionalAlias: {
      en: 'Operates as Chill Chat in India',
      hi: 'भारत में Chill Chat के रूप में संचालित',
    },
    slug: 'chamet-agency',
    routePath: '/chamet-agency',
    alternateRoutes: ['/chill-chat-agency'],
    querySlug: 'chamet',
    analyticsKey: 'chamet',
    logo: '/images/logos/chamet.webp',
    logoPng: '/images/logos/chamet.png',
    cardImage: '/images/apps/chamet-card.webp',
    heroImage: '/images/apps/chamet-card.webp',
    screenPreviews: ['/images/policies/chamet/agency-dashboard-share.webp'],
    videoUrl: 'https://api.livengage.com/uploads/Chamet_video_ee1d497658.mp4',
    captionUrl: '/captions/chamet-agency.vtt',
    palette: {
      mode: 'light',
      bg: '#f7ecff',
      surface: '#ffffff',
      ink: '#2b0a47',
      soft: '#573b71',
      border: '#dfc6f6',
      primary: '#8d14cc',
      secondary: '#6b0a9f',
      accent: '#c77dff',
      buttonBg: '#8d14cc',
      buttonText: '#ffffff',
      factBg: '#e6c8fb',
      factText: '#2b0a47',
      rateBg: '#8d14cc',
      rateText: '#ffffff',
      rateBarBg: '#ffffff',
      rateBarText: '#6b0a9f',
      endBg: '#2b0a47',
      endText: '#ffffff',
      heroGradient: 'linear-gradient(180deg, #fdf8ff 0%, #e7c2fc 100%)',
      heroInk: '#2b0a47',
      heroSoft: '#573b71',
    },
    visibility: {
      showOnHomepage: true,
      indexable: true,
      homepageOrder: 1,
    },
    registration: {
      agentUrl: OFFICIAL_REGISTRATION_URLS.chametAgent,
      agentIsExternal: true,
      agentAvailable: true,
      hostUrl: OFFICIAL_REGISTRATION_URLS.chametHost,
      hostIsExternal: true,
      hostAvailable: true,
    },
    downloads: {
      downloadAvailable: true,
      androidPlayUrl: 'https://play.google.com/store/apps/details?id=com.hkfuliao.chamet',
      androidPlayLabel: {
        en: 'Google Play – Chamet (Global)',
        hi: 'Google Play – Chamet (ग्लोबल)',
      },
      androidPlayIndiaUrl: 'https://play.google.com/store/apps/details?id=com.bite.chillchat',
      androidPlayIndiaLabel: {
        en: 'Google Play – Chill Chat (India)',
        hi: 'Google Play – Chill Chat (भारत)',
      },
      iosAppStoreUrl: null,
      officialDownloadPageUrl: 'https://www.chamet.com/download',
      officialApkUrl: null,
      regionalNote: {
        en: 'In India, use Chill Chat on Google Play. For iOS or official global installers, use the official Chamet download page.',
        hi: 'भारत में Google Play पर Chill Chat डाउनलोड करें। iOS या आधिकारिक ग्लोबल इंस्टॉलर के लिए Chamet का आधिकारिक डाउनलोड पेज उपयोग करें।',
      },
    },
    policy: {
      pageUrl: '/apps/chamet/policy',
      pdfUrl: '/policies/chamet-policy.pdf',
      status: 'verified',
      sourceLabel: {
        en: 'Livengage Official Chamet Host & Agency Policy Guide',
        hi: 'Livengage आधिकारिक Chamet होस्ट एवं एजेंसी नीति गाइड',
      },
    },
    seo: {
      title: {
        en: 'Chamet Agency & Host Registration (Chill Chat India) – Livengage',
        hi: 'Chamet एजेंसी और होस्ट रजिस्ट्रेशन (भारत में Chill Chat) – Livengage',
      },
      description: {
        en: 'Start your Chamet (Chill Chat) agency or register as a verified female host with Livengage. Official 5%–24% rolling 30-day agency commission tiers, free onboarding, and verified downloads.',
        hi: 'Livengage के साथ मुफ्त में Chamet (Chill Chat) एजेंसी शुरू करें या वेरिफाइड होस्ट बनें। आधिकारिक 5%–24% एजेंसी कमीशन स्लैब, वेरिफाइड ऐप डाउनलोड और नीति गाइड।',
      },
    },
    content: {
      badge: {
        en: 'Global Video Chat & Live Streaming Network',
        hi: 'ग्लोबल वीडियो चैट और लाइव स्ट्रीमिंग नेटवर्क',
      },
      heroHeadline: {
        en: 'Talk to the world on',
        hi: 'दुनिया से जुड़ें और आगे बढ़ें',
      },
      heroHighlight: 'Chamet',
      shortDescription: {
        en: 'Global live video chat and broadcasting platform (Chill Chat in India) with 5%–24% rolling agency commissions and daily host withdrawals.',
        hi: 'ग्लोबल लाइव वीडियो चैट और स्ट्रीमिंग प्लेटफॉर्म (भारत में Chill Chat), 5%–24% एजेंसी कमीशन और दैनिक होस्ट विथड्रॉल के साथ।',
      },
      overview: {
        en: 'Chamet connects hosts and audiences across 150+ countries through one-to-one video calls, live rooms, and party chats. Build a scalable agency under Livengage with official dashboard access, sub-agent override earnings, and transparent rolling 30-day commission slabs. In India, Chamet operates as Chill Chat.',
        hi: 'Chamet 150+ देशों में वन-टू-वन वीडियो कॉल, लाइव रूम और पार्टी चैट के माध्यम से होस्ट्स और दर्शकों को जोड़ता है। Livengage के साथ आधिकारिक एजेंसी डैशबोर्ड, सब-एजेंट ओवरराइड और पारदर्शी 30-दिन के रोलिंग कमीशन स्लैब के साथ अपनी एजेंसी बनाएं। भारत में यह Chill Chat के नाम से उपलब्ध है।',
      },
      facts: [
        { value: { en: '5% – 24%', hi: '5% – 24%' }, label: { en: '30-day rolling agency commission', hi: '30-दिन का रोलिंग एजेंसी कमीशन' } },
        { value: { en: '10,000 Beans', hi: '10,000 Beans' }, label: { en: 'Equals $1 USD baseline', hi: '$1 USD के बराबर मानक दर' } },
        { value: { en: '$10 Min', hi: '$10 न्यूनतम' }, label: { en: 'Daily withdrawal from previous day', hi: 'पिछले दिन की कमाई से दैनिक विथड्रॉल' } },
        { value: { en: '100% Free', hi: '100% मुफ्त' }, label: { en: 'Zero joining fee for agents & hosts', hi: 'एजेंट और होस्ट के लिए शून्य शुल्क' } },
      ],
      keyFeatures: [
        { en: '1-on-1 paid private video calls (1,200 to 6,000 beans/min)', hi: '1-ऑन-1 पेड प्राइवेट वीडियो कॉल (1,200 से 6,000 beans/मिनट)' },
        { en: 'Live video rooms, multi-guest party rooms, and PK battles', hi: 'लाइव वीडियो रूम, मल्टी-गेस्ट पार्टी रूम और PK बैटल' },
        { en: 'Built-in real-time chat translation for global viewers', hi: 'ग्लोबल दर्शकों के लिए इन-बिल्ट रियल-टाइम टेक्स्ट ट्रांसलेशन' },
        { en: 'Official agency dashboard with host/sub-agent invite links and analytics', hi: 'होस्ट और सब-एजेंट इनवाइट लिंक व रिपोर्ट्स वाला आधिकारिक एजेंसी डैशबोर्ड' },
      ],
      agentBenefits: [
        { en: '7 verified rolling 30-day commission tiers from 5% up to 24%', hi: '5% से 24% तक 7 वेरिफाइड 30-दिन के रोलिंग कमीशन स्लैब' },
        { en: 'Earn sub-agent commission spread: (your rate − sub-agent rate) × daily team revenue', hi: 'सब-एजेंट स्प्रेड कमाई: (आपकी दर − सब-एजेंट की दर) × टीम की दैनिक आय' },
        { en: 'Zero deductions from host earnings — Chamet pays agency commissions separately', hi: 'होस्ट की कमाई से कोई कटौती नहीं — Chamet एजेंसी कमीशन अलग से देता है' },
        { en: 'Free training, onboarding templates, and WhatsApp coordinator assistance', hi: 'मुफ्त ट्रेनिंग, ऑनबोर्डिंग गाइड और WhatsApp कोऑर्डिनेटर सहायता' },
      ],
      hostBenefits: [
        { en: 'Earn beans from 1-on-1 video calls, live gifts, party rooms, and PK matches', hi: '1-ऑन-1 वीडियो कॉल, लाइव गिफ्ट्स, पार्टी रूम और PK मैच से Beans कमाएं' },
        { en: 'Daily withdrawal availability starting at $10 (in multiples of $10)', hi: '$10 से शुरू होने वाला दैनिक विथड्रॉल ($10 के गुणकों में)' },
        { en: 'MetWallet globally; Epay and bank transfer options in India', hi: 'विदेश में MetWallet; भारत में Epay और बैंक ट्रांसफर विकल्प' },
        { en: '100% free registration and face-verification onboarding guidance', hi: '100% मुफ्त रजिस्ट्रेशन और फेस वेरिफिकेशन सहायता' },
      ],
      agentSteps: [
        { en: 'Open Livengage’s official Chamet Agent Registration link.', hi: 'Livengage का आधिकारिक Chamet एजेंट रजिस्ट्रेशन लिंक खोलें।' },
        { en: 'Enter your mobile number, request a verification code, and verify via WhatsApp or SMS.', hi: 'अपना मोबाइल नंबर दर्ज करें और WhatsApp या SMS से प्राप्त कोड वेरिफाई करें।' },
        { en: 'Set your secure agency password and tap Register.', hi: 'अपना सुरक्षित एजेंसी पासवर्ड सेट करें और Register पर टैप करें।' },
        { en: 'Sign in to the agency dashboard with the same mobile number.', hi: 'उसी मोबाइल नंबर से एजेंसी डैशबोर्ड में लॉग इन करें।' },
        { en: 'Connect MetWallet (global) or Epay/bank withdrawal (India) to receive commissions.', hi: 'कमीशन प्राप्त करने के लिए MetWallet (ग्लोबल) या Epay/बैंक (भारत) जोड़ें।' },
        { en: 'Share your Host and Sub-Agent invite links from the dashboard to grow your roster.', hi: 'अपनी टीम बढ़ाने के लिए डैशबोर्ड से होस्ट और सब-एजेंट इनवाइट लिंक साझा करें।' },
      ],
      hostSteps: [
        { en: 'Open Livengage’s official Chamet Host Registration link.', hi: 'Livengage का आधिकारिक Chamet होस्ट रजिस्ट्रेशन लिंक खोलें।' },
        { en: 'Confirm your phone number or email address on the registration form.', hi: 'रजिस्ट्रेशन फॉर्म में अपना फोन नंबर या ईमेल वेरिफाई करें।' },
        { en: 'Download Chamet (or Chill Chat in India) from the official store.', hi: 'आधिकारिक स्टोर से Chamet (या भारत में Chill Chat) डाउनलोड करें।' },
        { en: 'Sign in with the exact same phone number or email used during registration.', hi: 'रजिस्ट्रेशन में उपयोग किए गए उसी फोन नंबर या ईमेल से लॉग इन करें।' },
        { en: 'Go to Profile > My Earnings > Withdraw > Face Verification to unlock broadcasting.', hi: 'ब्रॉडकास्टिंग शुरू करने के लिए Profile > My Earnings > Withdraw > Face Verification पूरा करें।' },
      ],
      commissionHeading: {
        en: 'Official 30-Day Rolling Agency Commission Tiers',
        hi: 'आधिकारिक 30-दिन के रोलिंग एजेंसी कमीशन स्लैब',
      },
      commissionSub: {
        en: 'Your commission rate adjusts automatically based on your agency team’s combined verified revenue over the last 30 days (from the Chamet Agency Policy Guide).',
        hi: 'आपकी कमीशन दर पिछले 30 दिनों में आपकी टीम की कुल वेरिफाइड आय के आधार पर स्वतः निर्धारित होती है (Chamet एजेंसी नीति गाइड के अनुसार)।',
      },
      commissionVerified: true,
      commissionTiers: [
        { label: { en: '$500 – $1,500', hi: '$500 – $1,500' }, rate: 5 },
        { label: { en: '$1,500 – $5,000', hi: '$1,500 – $5,000' }, rate: 10 },
        { label: { en: '$5,000 – $15,000', hi: '$5,000 – $15,000' }, rate: 15 },
        { label: { en: '$15,000 – $50,000', hi: '$15,000 – $50,000' }, rate: 18 },
        { label: { en: '$50,000 – $150,000', hi: '$50,000 – $150,000' }, rate: 20 },
        { label: { en: '$150,000 – $500,000', hi: '$150,000 – $500,000' }, rate: 22 },
        { label: { en: 'Over $500,000', hi: '$500,000 से अधिक' }, rate: 24 },
      ],
      commissionExample: {
        en: 'Example: If your direct hosts generate $3,000 and a sub-agent team generates $1,000 (your tier 10%, sub-agent tier 5%), you earn $300 + $50 = $350. Earnings depend on verified team activity and are not guaranteed.',
        hi: 'उदाहरण: यदि आपके सीधे होस्ट्स $3,000 और सब-एजेंट टीम $1,000 कमाती है (आपका स्लैब 10%, सब-एजेंट 5%), तो आपका कमीशन $300 + $50 = $350 बनता है। आय टीम की सक्रियता पर निर्भर करती है।',
      },
      requirements: [
        { category: { en: 'Host Eligibility', hi: 'होस्ट पात्रता' }, requirement: { en: 'Female hosts only, aged 18+ with completed in-app Face Verification.', hi: 'केवल 18+ महिला होस्ट्स, इन-ऐप फेस वेरिफिकेशन अनिवार्य।' } },
        { category: { en: 'Agent Eligibility', hi: 'एजेंट पात्रता' }, requirement: { en: '18+, smartphone & active internet, ability to recruit and coach verified hosts.', hi: '18+, स्मार्टफोन व इंटरनेट, वेरिफाइड होस्ट्स को रिक्रूट व गाइड करने की क्षमता।' } },
        { category: { en: 'Payout Accounts', hi: 'पेआउट अकाउंट' }, requirement: { en: 'MetWallet (global) or Epay / Bank Withdrawal (India); minimum $10 in $10 multiples.', hi: 'MetWallet (ग्लोबल) या Epay / बैंक विथड्रॉल (भारत); न्यूनतम $10 ($10 के गुणक)।' } },
        { category: { en: 'Broadcast Compliance', hi: 'ब्रॉडकास्ट नियम' }, requirement: { en: 'Single account per person, clear natural cover photo, never show a bed on camera.', hi: 'प्रति व्यक्ति एक अकाउंट, स्पष्ट कवर फोटो, कैमरे में बेड न दिखाएं।' } },
      ],
      infoBlocks: [
        {
          title: { en: 'Inside the Agency Dashboard', hi: 'एजेंसी डैशबोर्ड की सुविधाएं' },
          items: [
            { en: 'Dedicated invite links for recruiting hosts and sub-agents', hi: 'होस्ट और सब-एजेंट जोड़ने के लिए अलग इनवाइट लिंक' },
            { en: 'Real-time roster overview of daily streaming hours and beans', hi: 'दैनिक स्ट्रीमिंग घंटे और Beans की रियल-टाइम रिपोर्ट' },
            { en: 'Rolling 30-day revenue progress and commission rate indicator', hi: 'रोलिंग 30-दिन की आय और वर्तमान कमीशन दर का विवरण' },
            { en: 'Separate wallet accounting for agency commissions', hi: 'एजेंसी कमीशन के लिए अलग वॉलेट और सेटलमेंट ट्रैकिंग' },
          ],
        },
        {
          title: { en: 'Key Compliance Rules', hi: 'मुख्य अनुपालन नियम' },
          items: [
            { en: 'Do not recruit hosts who are already bound to another Chamet agency', hi: 'किसी अन्य Chamet एजेंसी से जुड़े होस्ट को न जोड़ें' },
            { en: 'Do not move Chamet hosts to competing platforms', hi: 'Chamet होस्ट्स को प्रतिस्पर्धी ऐप्स पर न ले जाएं' },
            { en: 'Never deduct money or take a cut from a host’s earned beans', hi: 'होस्ट की कमाई से कभी कोई हिस्सा या शुल्क न लें' },
            { en: 'Diamond Seller access requires ≥20% commission rate & ≥$8,000 single purchase', hi: 'डायमंड सेलर के लिए ≥20% कमीशन दर और ≥$8,000 सिंगल परचेज़ आवश्यक है' },
          ],
        },
      ],
      faqs: [
        {
          question: { en: 'Do Chamet agents have to stream on camera?', hi: 'क्या Chamet एजेंट को खुद लाइव स्ट्रीमिंग करनी होती है?' },
          answer: { en: 'No. Agents focus on recruiting, onboarding, coaching, and retaining active hosts and sub-agents.', hi: 'नहीं। एजेंट का काम होस्ट्स और सब-एजेंट्स को रिक्रूट करना, गाइड करना और सक्रिय रखना है।' },
        },
        {
          question: { en: 'What is the difference between Chamet and Chill Chat?', hi: 'Chamet और Chill Chat में क्या अंतर है?' },
          answer: { en: 'Chill Chat is the localized Indian edition of the global Chamet network, offering India-compatible download and Epay/bank payout support while connecting to global viewers.', hi: 'Chill Chat ग्लोबल Chamet नेटवर्क का भारतीय संस्करण है, जो भारत के लिए डाउनलोड व Epay/बैंक पेआउट समर्थन देता है।' },
        },
        {
          question: { en: 'How much does it cost to start a Chamet agency?', hi: 'Chamet एजेंसी शुरू करने में कितना खर्च आता है?' },
          answer: { en: 'Joining as an agent or host through Livengage is 100% free with zero upfront charges.', hi: 'Livengage के माध्यम से एजेंट या होस्ट बनना 100% मुफ्त है, कोई अग्रिम शुल्क नहीं है।' },
        },
        {
          question: { en: 'How do sub-agent overrides work on Chamet?', hi: 'Chamet में सब-एजेंट कमीशन कैसे मिलता है?' },
          answer: { en: 'When you invite sub-agents, you earn the percentage difference between your commission rate and theirs multiplied by their team’s daily verified revenue.', hi: 'सब-एजेंट जोड़ने पर आपको अपनी दर और उनकी दर के अंतर का प्रतिशत उनकी टीम की दैनिक आय पर मिलता है।' },
        },
      ],
    },
  },

  'niki-live': {
    id: 'niki-live',
    name: 'NIKI Live',
    displayName: { en: 'NIKI Live', hi: 'NIKI Live' },
    slug: 'niki-live-agency',
    routePath: '/niki-live-agency',
    querySlug: 'niki',
    analyticsKey: 'niki',
    logo: '/images/logos/niki-live.webp',
    logoPng: '/images/logos/niki-live.png',
    cardImage: '/images/apps/niki-live-card.webp',
    heroImage: '/images/apps/niki-live-card.webp',
    screenPreviews: ['/images/apps/niki-live-screen-1.webp'],
    videoUrl: 'https://api.livengage.com/uploads/Niki_Live_video_b98e33a61d.mp4',
    captionUrl: '/captions/niki-live-agency.vtt',
    palette: {
      mode: 'light',
      bg: '#e4fafb',
      surface: '#ffffff',
      ink: '#04304f',
      soft: '#285370',
      border: '#a5e4ea',
      primary: '#0a6fd1',
      secondary: '#04304f',
      accent: '#ffd21f',
      buttonBg: '#ffd21f',
      buttonText: '#04304f',
      factBg: '#0a6fd1',
      factText: '#ffffff',
      rateBg: '#0a6fd1',
      rateText: '#ffffff',
      rateBarBg: '#ffd21f',
      rateBarText: '#04304f',
      endBg: '#04304f',
      endText: '#ffffff',
      heroGradient: 'linear-gradient(180deg, #8fe9ee 0%, #c9f6f7 100%)',
      heroInk: '#04304f',
      heroSoft: '#1e4866',
    },
    visibility: {
      showOnHomepage: true,
      indexable: true,
      homepageOrder: 2,
    },
    registration: {
      agentUrl: '/become-an-agent?app=niki#apply',
      agentIsExternal: false,
      agentAvailable: true,
      hostUrl: '/become-a-host?app=niki#apply',
      hostIsExternal: false,
      hostAvailable: true,
    },
    downloads: {
      downloadAvailable: true,
      androidPlayUrl: 'https://play.google.com/store/apps/details?id=com.glive.niki',
      androidPlayLabel: {
        en: 'Google Play – NIKI Live (Global)',
        hi: 'Google Play – NIKI Live (ग्लोबल)',
      },
      iosAppStoreUrl: 'https://apps.apple.com/app/niki-live-live-stream-party/id1513868713',
      officialApkUrl: null,
      regionalNote: {
        en: 'Available on Apple App Store (India & Global) and Google Play globally. Regional Play Store visibility may vary by country.',
        hi: 'Apple App Store (भारत व ग्लोबल) और Google Play ग्लोबल पर उपलब्ध। कुछ क्षेत्रों में Google Play उपलब्धता भिन्न हो सकती है।',
      },
    },
    policy: {
      pageUrl: '/apps/niki-live/policy',
      pdfUrl: '/policies/niki-live-policy.pdf',
      status: 'verified',
      sourceLabel: {
        en: 'Livengage Official NIKI Live Host, Agency & Coin Seller Policy Guide',
        hi: 'Livengage आधिकारिक NIKI Live होस्ट, एजेंसी व कॉइन सेलर नीति गाइड',
      },
    },
    seo: {
      title: {
        en: 'NIKI Live Agency & Host Registration – Weekly 4%–20% Commission | Livengage',
        hi: 'NIKI Live एजेंसी और होस्ट रजिस्ट्रेशन – साप्ताहिक 4%–20% कमीशन | Livengage',
      },
      description: {
        en: 'Launch your NIKI Live agency or join as a verified female host with Livengage. Weekly Monday commission payouts (4%–20%), Growth Rewards, official policy guide, and verified downloads.',
        hi: 'Livengage के साथ NIKI Live एजेंसी शुरू करें या वेरिफाइड होस्ट बनें। हर सोमवार साप्ताहिक 4%–20% कमीशन, ग्रोथ रिवार्ड्स और आधिकारिक नीति गाइड।',
      },
    },
    content: {
      badge: {
        en: 'Audio & Video Party Rooms + Weekly Commissions',
        hi: 'ऑडियो और वीडियो पार्टी रूम + साप्ताहिक कमीशन',
      },
      heroHeadline: {
        en: 'Your room, your crowd, on',
        hi: 'आपका लाइव रूम, आपकी कम्युनिटी',
      },
      heroHighlight: 'NIKI Live',
      shortDescription: {
        en: 'Social live-streaming and party-room platform with weekly Monday agency commissions (4%–20%), Growth Rewards, and beginner-friendly host milestones.',
        hi: 'सोशल लाइव स्ट्रीमिंग और पार्टी रूम ऐप — हर सोमवार 4%–20% साप्ताहिक एजेंसी कमीशन, ग्रोथ रिवार्ड्स और आसान होस्ट माइलस्टोन।',
      },
      overview: {
        en: 'NIKI Live brings creators and fans together across solo live video, audio party rooms, video party rooms, and 1-on-1 calls. Agencies receive weekly commission settlements every Monday across 6 tiers (D to SS, 4%–20%) plus Agency Growth Rewards and Coin Seller opportunities.',
        hi: 'NIKI Live सोलो लाइव वीडियो, ऑडियो पार्टी रूम, वीडियो पार्टी रूम और 1-ऑन-1 कॉल के जरिए क्रिएटर्स को जोड़ता है। एजेंसियों को हर सोमवार 6 स्तरों (D से SS, 4%–20%) पर साप्ताहिक कमीशन और एजेंसी ग्रोथ रिवार्ड्स मिलते हैं।',
      },
      facts: [
        { value: { en: '4% – 20%', hi: '4% – 20%' }, label: { en: '6 weekly agency tiers (D to SS)', hi: '6 साप्ताहिक एजेंसी स्तर (D से SS)' } },
        { value: { en: 'Every Monday', hi: 'हर सोमवार' }, label: { en: 'Agency commission credited', hi: 'एजेंसी कमीशन क्रेडिट होता है' } },
        { value: { en: '10,000 Beans', hi: '10,000 Beans' }, label: { en: 'Equals $1 USD ($10 min payout)', hi: '$1 USD ($10 न्यूनतम विथड्रॉल)' } },
        { value: { en: '70% Gifts', hi: '70% गिफ्ट्स' }, label: { en: 'Host gift share + call beans', hi: 'होस्ट गिफ्ट शेयर + कॉल Beans' } },
      ],
      keyFeatures: [
        { en: 'Solo Live Video, Audio Party Rooms, and Video Party Rooms', hi: 'सोलो लाइव वीडियो, ऑडियो पार्टी रूम और वीडियो पार्टी रूम' },
        { en: '1-on-1 video calls (1,200 beans/min) and voice calls (800 beans/min)', hi: '1-ऑन-1 वीडियो कॉल (1,200 beans/मिनट) और वॉयस कॉल (800 beans/मिनट)' },
        { en: 'Weekly Tuesday–Monday host cycle paid Thursday; agency payouts every Monday', hi: 'मंगलवार–सोमवार होस्ट साइकिल (गुरुवार भुगतान); एजेंसी भुगतान हर सोमवार' },
        { en: 'Dedicated Agency Growth Rewards (Levels 0–10) and Official Coin Seller Program', hi: 'एजेंसी ग्रोथ रिवार्ड्स (लेवल 0–10) और आधिकारिक कॉइन सेलर प्रोग्राम' },
      ],
      agentBenefits: [
        { en: 'Weekly commission cycle across 6 transparent tiers (4%, 7%, 11%, 14%, 18%, 20%)', hi: '6 पारदर्शी स्तरों (4%, 7%, 11%, 14%, 18%, 20%) पर साप्ताहिक कमीशन' },
        { en: 'Sub-agent override margin calculated weekly across combined team volume', hi: 'सब-एजेंट टीम की संयुक्त आय पर साप्ताहिक ओवरराइड कमीशन' },
        { en: 'Agency Growth Rewards spanning Level 0 ($70/wk) up to Level 10 ($4,000/wk)', hi: 'एजेंसी ग्रोथ रिवार्ड्स: लेवल 0 ($70/सप्ताह) से लेवल 10 ($4,000/सप्ताह) तक' },
        { en: 'Optional Coin Seller eligibility for qualified high-volume agencies', hi: 'योग्य एजेंसियों के लिए आधिकारिक कॉइन सेलर पात्रता' },
      ],
      hostBenefits: [
        { en: 'Keep 70% share of virtual gifts plus 1,200 beans/min video & 800 beans/min voice calls', hi: 'वर्चुअल गिफ्ट्स का 70% हिस्सा + 1,200 beans/मिनट वीडियो व 800 beans/मिनट वॉयस कॉल' },
        { en: 'Structured daily live task rewards covering 2–3 hours per day', hi: 'रोज़ाना 2–3 घंटे के स्ट्रीमिंग टास्क पर अतिरिक्त रिवार्ड्स' },
        { en: 'Minimum withdrawal from $10 (100,000 beans) via Epay, Payoneer, PayPal, or bank', hi: '$10 (100,000 beans) से विथड्रॉल — Epay, Payoneer, PayPal या बैंक द्वारा' },
        { en: 'Free Livengage onboarding, profile cover approval tips, and WhatsApp mentorship', hi: 'मुफ्त Livengage ऑनबोर्डिंग, कवर फोटो गाइड और WhatsApp सहायता' },
      ],
      agentSteps: [
        { en: 'Download NIKI Live from Google Play or the Apple App Store and register an account.', hi: 'Google Play या Apple App Store से NIKI Live डाउनलोड करें और अकाउंट बनाएं।' },
        { en: 'Copy your numeric NIKI ID from your profile page.', hi: 'अपनी प्रोफ़ाइल से अपना NIKI ID कॉपी करें।' },
        { en: 'Submit Livengage’s Agent Registration form with NIKI Live preselected.', hi: 'NIKI Live चुनकर Livengage का एजेंट रजिस्ट्रेशन फॉर्म सबमिट करें।' },
        { en: 'Receive our official NIKI Live agency link on WhatsApp, paste your ID, and tap Get.', hi: 'WhatsApp पर आधिकारिक एजेंसी लिंक प्राप्त करें, अपना ID डालें और Get पर टैप करें।' },
        { en: 'Enter the verification code sent to your NIKI in-app Messages and submit (approval within 24 hours).', hi: 'NIKI इन-ऐप मैसेज में प्राप्त वेरिफिकेशन कोड दर्ज कर सबमिट करें (24 घंटे के भीतर अप्रूवल)।' },
      ],
      hostSteps: [
        { en: 'Install NIKI Live and sign up with your mobile number or email.', hi: 'NIKI Live इंस्टॉल करें और मोबाइल नंबर या ईमेल से साइन अप करें।' },
        { en: 'Copy your NIKI ID from your profile and apply via Livengage’s Host Registration form.', hi: 'अपना NIKI ID कॉपी करें और Livengage होस्ट रजिस्ट्रेशन फॉर्म में आवेदन करें।' },
        { en: 'Open your NIKI in-app Messages and accept the agency invitation from Livengage.', hi: 'अपने NIKI इन-ऐप मैसेज में Livengage का एजेंसी अनुरोध स्वीकार करें।' },
        { en: 'Upload a clear, well-lit upper-body cover photo, pick Live or Party Room, and go live.', hi: 'स्पष्ट व अच्छी रोशनी वाली कवर फोटो लगाएं, लाइव या पार्टी रूम चुनें और शुरू करें।' },
      ],
      commissionHeading: {
        en: 'Six Weekly Agency Commission Tiers (D to SS)',
        hi: 'छह साप्ताहिक एजेंसी कमीशन स्तर (D से SS)',
      },
      commissionSub: {
        en: 'Calculated every week from your entire agency team’s verified income from calls, gifts, and games (NIKI Live Agency Policy Guide).',
        hi: 'आपकी टीम की साप्ताहिक कॉल, गिफ्ट और गेम आय पर आधारित (NIKI Live एजेंसी नीति गाइड के अनुसार)।',
      },
      commissionVerified: true,
      commissionTiers: [
        { label: { en: 'D: 0 – 500k beans', hi: 'D: 0 – 500k beans' }, rate: 4 },
        { label: { en: 'C: 500k – 2M beans', hi: 'C: 500k – 2M beans' }, rate: 7 },
        { label: { en: 'B: 2M – 11M beans', hi: 'B: 2M – 11M beans' }, rate: 11 },
        { label: { en: 'A: 11M – 30M beans', hi: 'A: 11M – 30M beans' }, rate: 14 },
        { label: { en: 'S: 30M – 65M beans', hi: 'S: 30M – 65M beans' }, rate: 18 },
        { label: { en: 'SS: Over 65M beans', hi: 'SS: 65M beans से अधिक' }, rate: 20 },
      ],
      commissionExample: {
        en: 'Example: Agency A’s hosts earn $170 and Sub-agent B’s team earns $40 (combined $210 = Tier B at 11%; Sub-agent B at 4%). Agency A earns 11% on $170 + (11% − 4%) on $40. Results vary by weekly activity.',
        hi: 'उदाहरण: एजेंसी A के होस्ट्स $170 और सब-एजेंट B की टीम $40 कमाती है (कुल $210 = स्तर B 11%, सब-एजेंट 4%)। एजेंसी A को $170 पर 11% और $40 पर 7% स्प्रेड मिलता है।',
      },
      requirements: [
        { category: { en: 'Host Eligibility', hi: 'होस्ट पात्रता' }, requirement: { en: 'Female hosts only, aged 18+, approved upper-body cover photo.', hi: 'केवल 18+ महिला होस्ट्स, स्वीकृत स्पष्ट कवर फोटो आवश्यक।' } },
        { category: { en: 'Active Agency Rule', hi: 'सक्रिय एजेंसी नियम' }, requirement: { en: 'At least 10 active hosts (1 hr/day × 4 days/wk) & ≥500,000 beans every 2 weeks.', hi: 'कम से कम 10 सक्रिय होस्ट्स (1 घंटा/दिन × 4 दिन/सप्ताह) और हर 2 सप्ताह में ≥500,000 beans।' } },
        { category: { en: 'Payout Methods', hi: 'पेआउट माध्यम' }, requirement: { en: 'Minimum $10 (100,000 beans) via Epay, Payoneer, PayPal, or bank transfer.', hi: 'न्यूनतम $10 (100,000 beans) — Epay, Payoneer, PayPal या बैंक ट्रांसफर।' } },
        { category: { en: 'Anti-Poaching Policy', hi: 'एंटी-पोचिंग नियम' }, requirement: { en: 'Strict fines ($10 first, $100 second, agency termination third) for poaching bound hosts.', hi: 'अन्य एजेंसी के होस्ट जोड़ने पर जुर्माना ($10 पहली बार, $100 दूसरी बार, तीसरी बार एजेंसी बंद)।' } },
      ],
      infoBlocks: [
        {
          title: { en: 'Managing Your NIKI Team', hi: 'अपनी NIKI टीम का प्रबंधन' },
          items: [
            { en: 'Add a host: Profile > Agency > Add > enter Host ID', hi: 'होस्ट जोड़ें: Profile > Agency > Add > Host ID दर्ज करें' },
            { en: 'Invite a sub-agent: Profile > Agency > My Sub-agents > Invite', hi: 'सब-एजेंट जोड़ें: Profile > Agency > My Sub-agents > Invite' },
            { en: 'Review daily beans, live hours, and weekly tier progress inside the app', hi: 'ऐप के भीतर दैनिक Beans, लाइव घंटे और साप्ताहिक स्तर ट्रैक करें' },
          ],
        },
        {
          title: { en: 'Coin Seller Program Summary', hi: 'कॉइन सेलर प्रोग्राम सारांश' },
          items: [
            { en: 'Requires registered NIKI agency + either >$1,000 weekly income with $1,000 coin buy, or $1,600 single buy', hi: 'रजिस्टर्ड NIKI एजेंसी + >$1,000 साप्ताहिक आय व $1,000 खरीद, या $1,600 सिंगल खरीद आवश्यक' },
            { en: 'Trading rates: 9,300 coins/$ (<$20) and 9,500 coins/$ (≥$20)', hi: 'ट्रेडिंग दर: 9,300 कॉइन्स/$ (<$20) और 9,500 कॉइन्स/$ (≥$20)' },
            { en: 'Bean-to-coin exchange ratios: 0.92, 0.95, or 0.98 based on tier', hi: 'Beans से कॉइन एक्सचेंज दर: स्तर के अनुसार 0.92, 0.95 या 0.98' },
          ],
        },
      ],
      faqs: [
        {
          question: { en: 'When is NIKI Live agency commission paid?', hi: 'NIKI Live एजेंसी कमीशन कब मिलता है?' },
          answer: { en: 'Agency commission is calculated weekly and credited every Monday (or the next business day if Monday is a holiday).', hi: 'एजेंसी कमीशन हर सप्ताह गणना होकर प्रत्येक सोमवार को क्रेडिट होता है (अवकाश होने पर अगले कार्यदिवस)।' },
        },
        {
          question: { en: 'Can I register a NIKI Live agency before recruiting hosts?', hi: 'क्या मैं बिना होस्ट के NIKI Live एजेंसी रजिस्टर कर सकता हूँ?' },
          answer: { en: 'Yes, you can register first, then recruit at least 10 active hosts and reach 500,000 beans per 2 weeks to keep your agency active.', hi: 'हाँ, आप पहले रजिस्टर कर सकते हैं, फिर एजेंसी सक्रिय रखने के लिए कम से कम 10 सक्रिय होस्ट्स व 500,000 beans/2 सप्ताह का लक्ष्य पूरा करें।' },
        },
        {
          question: { en: 'Where can I read the complete NIKI Live policy tables?', hi: 'मैं NIKI Live की पूरी नीति और तालिकाएँ कहाँ पढ़ सकता हूँ?' },
          answer: { en: 'Click the View Full Policy or Download Policy PDF buttons on this page to read the full Host, Agency, Growth Rewards, and Coin Seller rules.', hi: 'पूरी होस्ट, एजेंसी, ग्रोथ रिवार्ड्स और कॉइन सेलर नीति देखने के लिए इस पेज पर "पूरी नीति देखें" या "नीति PDF डाउनलोड करें" पर क्लिक करें।' },
        },
      ],
    },
  },

  vone: {
    id: 'vone',
    name: 'Vone App',
    displayName: { en: 'Vone App', hi: 'Vone App' },
    regionalAlias: {
      en: 'Official India Edition of Poppo Live Ecosystem',
      hi: 'Poppo Live इकोसिस्टम का भारतीय संस्करण',
    },
    slug: 'vone-app-agency',
    routePath: '/vone-app-agency',
    querySlug: 'vone',
    analyticsKey: 'vone',
    logo: '/images/logos/vone.webp',
    logoPng: '/images/logos/vone.png',
    cardImage: '/images/apps/vone-card.webp',
    heroImage: '/images/apps/vone-card.webp',
    screenPreviews: ['/images/apps/vone-screen-1.webp'],
    videoUrl: 'https://api.livengage.com/uploads/Poppo_Live_Video_8251861183.mp4',
    captionUrl: '/captions/vone-app-agency.vtt',
    palette: {
      mode: 'light',
      bg: '#f2f7ff',
      surface: '#ffffff',
      ink: '#0a1026',
      soft: '#37446b',
      border: '#cbdcf8',
      primary: '#6d28d9',
      secondary: '#0096c7',
      accent: '#18c8ff',
      buttonBg: '#0ea5e9',
      buttonText: '#061124',
      factBg: '#0c142c',
      factText: '#ffffff',
      rateBg: '#121b3a',
      rateText: '#ffffff',
      rateBarBg: '#18c8ff',
      rateBarText: '#061124',
      endBg: '#0c142c',
      endText: '#ffffff',
      heroGradient: 'linear-gradient(135deg, #070b18 0%, #141c3d 55%, #2b175c 100%)',
      heroInk: '#ffffff',
      heroSoft: '#d8e4ff',
    },
    visibility: {
      showOnHomepage: true,
      indexable: true,
      homepageOrder: 3,
    },
    registration: {
      agentUrl: OFFICIAL_REGISTRATION_URLS.voneAgent,
      agentIsExternal: true,
      agentAvailable: true,
      hostUrl: null,
      hostIsExternal: false,
      hostAvailable: false,
    },
    downloads: {
      downloadAvailable: true,
      androidPlayUrl: 'https://play.google.com/store/apps/details?id=com.love.vone',
      androidPlayLabel: {
        en: 'Google Play – Vone App',
        hi: 'Google Play – Vone App',
      },
      iosAppStoreUrl: 'https://apps.apple.com/in/app/vone-live-video-party-fun/id1620859081',
      officialApkUrl: null,
      regionalNote: {
        en: 'Officially listed on Google Play (com.love.vone) and Apple App Store India (HAPPY SYSTEM LIMITED).',
        hi: 'Google Play (com.love.vone) और Apple App Store भारत (HAPPY SYSTEM LIMITED) पर आधिकारिक रूप से उपलब्ध।',
      },
    },
    policy: {
      pageUrl: '/apps/vone/policy',
      pdfUrl: null,
      status: 'pending',
      sourceLabel: {
        en: 'Dedicated Vone App policy document pending official upload',
        hi: 'Vone App के लिए समर्पित नीति दस्तावेज़ अपलोड लंबित है',
      },
    },
    seo: {
      title: {
        en: 'Vone App Agent Registration – Start Your Vone Agency Free | Livengage',
        hi: 'Vone App एजेंट रजिस्ट्रेशन – मुफ्त में अपनी Vone एजेंसी शुरू करें | Livengage',
      },
      description: {
        en: 'Register as a Vone App agent with Livengage for free. Official Vone App Android & iOS downloads, South Asia Wealth Level 3 agency onboarding checklist, and agency support.',
        hi: 'Livengage के साथ मुफ्त में Vone App एजेंट बनें। आधिकारिक Android व iOS डाउनलोड, दक्षिण एशिया Wealth Level 3 चेकलिस्ट और एजेंसी सहायता।',
      },
    },
    content: {
      badge: {
        en: 'Agent-Focused Live Video Party & Streaming Network',
        hi: 'एजेंट-केंद्रित लाइव वीडियो पार्टी और स्ट्रीमिंग नेटवर्क',
      },
      heroHeadline: {
        en: 'Build and lead your agency on',
        hi: 'अपनी सफल एजेंसी बनाएं',
      },
      heroHighlight: 'Vone App',
      shortDescription: {
        en: 'India’s live video party, PK battle, and social broadcasting platform. Dedicated Agent Registration, official store downloads, and Livengage training.',
        hi: 'भारत का लाइव वीडियो पार्टी, PK बैटल और ब्रॉडकास्टिंग प्लेटफॉर्म। समर्पित एजेंट रजिस्ट्रेशन, आधिकारिक ऐप डाउनलोड और Livengage ट्रेनिंग।',
      },
      overview: {
        en: 'Vone App brings live video streams, multi-guest party rooms, and interactive PK matches to creators across India. Livengage focuses exclusively on Vone App Agent Registration — helping you set up your agency account, understand regional activation requirements (including Wealth Level 3 in South Asia), and coach your creator roster.',
        hi: 'Vone App भारत में लाइव वीडियो स्ट्रीम, मल्टी-गेस्ट पार्टी रूम और इंटरैक्टिव PK मैच की सुविधा देता है। Livengage विशेष रूप से Vone App एजेंट रजिस्ट्रेशन पर केंद्रित है — आपको अकाउंट सेटअप, क्षेत्रीय सक्रियण शर्तों और टीम प्रबंधन में पूरा सहयोग मिलता है।',
      },
      facts: [
        { value: { en: 'Agent Focus', hi: 'एजेंट प्रोग्राम' }, label: { en: 'Dedicated Vone agency onboarding', hi: 'समर्पित Vone एजेंसी ऑनबोर्डिंग' } },
        { value: { en: '100% Free', hi: '100% मुफ्त' }, label: { en: 'Zero agency setup or training fees', hi: 'शून्य एजेंसी सेटअप या ट्रेनिंग शुल्क' } },
        { value: { en: 'Android & iOS', hi: 'Android व iOS' }, label: { en: 'Verified official store apps', hi: 'वेरिफाइड आधिकारिक स्टोर ऐप्स' } },
        { value: { en: '24/7 Support', hi: '24/7 सहायता' }, label: { en: 'Hindi & English WhatsApp team', hi: 'हिंदी और अंग्रेजी WhatsApp टीम' } },
      ],
      warningBanner: {
        title: {
          en: 'Important Note for India & South Asia Agents',
          hi: 'भारत और दक्षिण एशिया के एजेंट्स के लिए महत्वपूर्ण सूचना',
        },
        body: {
          en: 'Within the Poppo Live / Vone regional ecosystem, new agency accounts in India and South Asia may require face authentication and Wealth Level 3 before full agency activation. Check directly with our WhatsApp onboarding team for the latest Vone App activation requirements.',
          hi: 'Poppo Live / Vone क्षेत्रीय इकोसिस्टम में भारत और दक्षिण एशिया के नए एजेंसी अकाउंट्स के लिए फेस ऑथेंटिकेशन और Wealth Level 3 आवश्यक हो सकता है। नवीनतम Vone App नियमों के लिए हमारी WhatsApp टीम से पुष्टि करें।',
        },
      },
      keyFeatures: [
        { en: 'Solo live broadcasts, multi-guest audio & video party rooms, and PK battles', hi: 'सोलो लाइव ब्रॉडकास्ट, मल्टी-गेस्ट ऑडियो/वीडियो पार्टी रूम और PK बैटल' },
        { en: 'Direct official Vone App Agent invitation link provided by Livengage', hi: 'Livengage द्वारा प्रदत्त आधिकारिक Vone App एजेंट इनवाइट लिंक' },
        { en: 'Official Google Play & Apple App Store listings for safe installation', hi: 'सुरक्षित इंस्टॉलेशन के लिए आधिकारिक Google Play और Apple App Store लिंक' },
        { en: 'Dedicated Livengage agency onboarding, compliance coaching, and WhatsApp support', hi: 'समर्पित Livengage एजेंसी ऑनबोर्डिंग, अनुपालन मार्गदर्शन और WhatsApp सहायता' },
      ],
      agentBenefits: [
        { en: '100% free Vone agent registration with zero upfront capital', hi: 'बिना किसी अग्रिम पूंजी के 100% मुफ्त Vone एजेंट रजिस्ट्रेशन' },
        { en: 'Manage both hosts and sub-agents from your in-app agency tools', hi: 'इन-ऐप एजेंसी टूल्स से होस्ट्स और सब-एजेंट्स दोनों का प्रबंधन' },
        { en: 'Step-by-step guidance on face authentication and account verification', hi: 'फेस ऑथेंटिकेशन और अकाउंट वेरिफिकेशन के लिए चरण-दर-चरण मार्गदर्शन' },
        { en: 'Ongoing recruitment playbooks and Hindi/English support via Livengage', hi: 'Livengage के माध्यम से हिंदी/अंग्रेजी में निरंतर रिक्रूटमेंट और सपोर्ट' },
      ],
      agentSteps: [
        { en: 'Download the official Vone App from Google Play or the Apple App Store.', hi: 'Google Play या Apple App Store से आधिकारिक Vone App डाउनलोड करें।' },
        { en: 'Create your Vone account using your mobile number and complete Profile > Auth (Face Check).', hi: 'अपने मोबाइल नंबर से Vone अकाउंट बनाएं और Profile > Auth (फेस चेक) पूरा करें।' },
        { en: 'Copy your numeric Vone ID from your profile screen.', hi: 'अपनी प्रोफ़ाइल स्क्रीन से अपना न्यूमेरिक Vone ID कॉपी करें।' },
        { en: 'Open Livengage’s official Vone Agent Registration link in Chrome or Safari (not inside an in-app browser).', hi: 'Livengage का आधिकारिक Vone एजेंट रजिस्ट्रेशन लिंक Chrome या Safari में खोलें।' },
        { en: 'Paste your Vone ID, tap Get to receive the verification code in your Vone messages, enter the code, and submit.', hi: 'अपना Vone ID पेस्ट करें, Get पर टैप कर Vone मैसेज में आया कोड दर्ज करें और सबमिट करें।' },
      ],
      commissionHeading: {
        en: 'Official Vone App Policy & Commission Schedule',
        hi: 'आधिकारिक Vone App नीति एवं कमीशन विवरण',
      },
      commissionSub: {
        en: 'A dedicated Vone App policy document is pending confirmation from the platform. Livengage displays verified platform rules inside your live agency dashboard rather than publishing unverified figures.',
        hi: 'Vone App का समर्पित नीति दस्तावेज़ अभी आधिकारिक पुष्टि हेतु लंबित है। Livengage अप्रमाणित आंकड़े प्रकाशित नहीं करता; वर्तमान दरें सीधे आपके आधिकारिक एजेंसी डैशबोर्ड में दिखाई जाती हैं।',
      },
      commissionVerified: false,
      commissionTiers: [],
      requirements: [
        { category: { en: 'Age & Identity', hi: 'आयु एवं पहचान' }, requirement: { en: 'Must be 18+ with a single personal account and completed face authentication.', hi: '18+ आयु, प्रति व्यक्ति एक अकाउंट और पूर्ण फेस ऑथेंटिकेशन।' } },
        { category: { en: 'Registration Focus', hi: 'रजिस्ट्रेशन फ़ोकस' }, requirement: { en: 'Livengage currently supports Vone App Agent Registration only.', hi: 'Livengage वर्तमान में केवल Vone App एजेंट रजिस्ट्रेशन का समर्थन करता है।' } },
        { category: { en: 'Policy Status', hi: 'नीति स्थिति' }, requirement: { en: 'Dedicated Vone App policy PDF is pending official publication; confirm current terms inside the Vone Agent Portal.', hi: 'समर्पित Vone App नीति PDF लंबित है; वर्तमान नियमों की पुष्टि Vone एजेंट पोर्टल में करें।' } },
      ],
      infoBlocks: [
        {
          title: { en: 'What Livengage Helps Vone Agents With', hi: 'Livengage Vone एजेंट्स की कैसे मदद करता है' },
          items: [
            { en: 'Verifying your Vone ID binding and activation status', hi: 'आपके Vone ID बाइंडिंग और एक्टिवेशन स्टेटस की पुष्टि' },
            { en: 'Training new recruiters on compliant host sourcing and onboarding', hi: 'नए रिक्रूटर्स को अनुपालन-आधारित होस्ट ऑनबोर्डिंग की ट्रेनिंग' },
            { en: 'Troubleshooting face authentication or in-app agency menu questions', hi: 'फेस ऑथेंटिकेशन या इन-ऐप एजेंसी मेनू संबंधी सहायता' },
          ],
        },
        {
          title: { en: 'Compliance & Transparency', hi: 'अनुपालन एवं पारदर्शिता' },
          items: [
            { en: 'One agency account per verified individual — never use shared logins', hi: 'प्रति वेरिफाइड व्यक्ति एक एजेंसी अकाउंट — साझा लॉगिन का उपयोग न करें' },
            { en: 'Never charge registration fees to hosts or sub-agents', hi: 'होस्ट्स या सब-एजेंट्स से कभी कोई रजिस्ट्रेशन शुल्क न लें' },
            { en: 'No fabricated income promises — agency earnings depend strictly on active team output', hi: 'कोई काल्पनिक आय का वादा नहीं — कमाई केवल सक्रिय टीम के प्रदर्शन पर निर्भर करती है' },
          ],
        },
      ],
      faqs: [
        {
          question: { en: 'Does Livengage offer Vone App Agent Registration for free?', hi: 'क्या Livengage Vone App एजेंट रजिस्ट्रेशन मुफ्त में देता है?' },
          answer: { en: 'Yes. Registering through Livengage’s official Vone Agent link is 100% free with zero registration or training fees.', hi: 'हाँ। Livengage के आधिकारिक Vone एजेंट लिंक से रजिस्ट्रेशन 100% मुफ्त है।' },
        },
        {
          question: { en: 'Why is there no Host Registration button on the Vone App page?', hi: 'Vone App पेज पर होस्ट रजिस्ट्रेशन बटन क्यों नहीं है?' },
          answer: { en: 'Livengage currently focuses specifically on Agent Registration for Vone App. If you are looking to join as a host, explore our Chamet, NIKI Live, or Takka programs.', hi: 'Livengage वर्तमान में Vone App के लिए विशेष रूप से एजेंट रजिस्ट्रेशन पर केंद्रित है। होस्ट बनने के लिए आप Chamet, NIKI Live या Takka देख सकते हैं।' },
        },
        {
          question: { en: 'Where is the official Vone App policy PDF?', hi: 'Vone App का आधिकारिक नीति PDF कहाँ है?' },
          answer: { en: 'Our dedicated Vone App policy page (/apps/vone/policy) tracks the status of the official Vone policy document, which is currently pending final verification. We do not publish unverified figures.', hi: 'हमारा Vone App नीति पेज (/apps/vone/policy) आधिकारिक दस्तावेज़ की स्थिति दर्शाता है, जो अभी सत्यापन हेतु लंबित है।' },
        },
      ],
    },
  },

  'crush-live': {
    id: 'crush-live',
    name: 'Crush Live',
    displayName: { en: 'Crush Live', hi: 'Crush Live' },
    slug: 'crush-live-agency',
    routePath: '/crush-live-agency',
    querySlug: 'crush-live',
    analyticsKey: 'crush_live',
    logo: '/images/logos/crush-live.webp',
    logoPng: '/images/logos/crush-live.png',
    cardImage: '/images/apps/crush-live-card.webp',
    heroImage: '/images/apps/crush-live-card.webp',
    screenPreviews: [
      '/images/apps/crush-live-screen-1.webp',
      '/images/apps/crush-live-screen-2.webp',
    ],
    palette: {
      mode: 'dark',
      bg: '#1d0524',
      surface: '#390a40',
      ink: '#ffffff',
      soft: '#f3d3e6',
      border: '#7b2473',
      primary: '#e8246f',
      secondary: '#7a1fe0',
      accent: '#ff4f8b',
      buttonBg: '#ffffff',
      buttonText: '#a3084f',
      factBg: '#5d1165',
      factText: '#ffffff',
      rateBg: '#ff4f8b',
      rateText: '#22031a',
      rateBarBg: '#22031a',
      rateBarText: '#ffffff',
      endBg: '#6a22d9',
      endText: '#ffffff',
      heroGradient: 'linear-gradient(120deg, #7a1fe0 0%, #e8246f 62%, #ff7a59 100%)',
      heroInk: '#ffffff',
      heroSoft: '#fff0f7',
    },
    visibility: {
      showOnHomepage: true,
      indexable: true,
      homepageOrder: 4,
    },
    registration: {
      agentUrl: OFFICIAL_REGISTRATION_URLS.crushLiveAgent,
      agentIsExternal: true,
      agentAvailable: true,
      hostUrl: null,
      hostIsExternal: false,
      hostAvailable: false,
    },
    downloads: {
      downloadAvailable: true,
      androidPlayUrl: 'https://play.google.com/store/apps/details?id=com.starlink.crushlive',
      androidPlayLabel: {
        en: 'Google Play – Crush Live',
        hi: 'Google Play – Crush Live',
      },
      iosAppStoreUrl: 'https://apps.apple.com/app/crush-live/id6745060350',
      officialApkUrl: null,
      regionalNote: {
        en: 'Official Crush Live listings verified on Google Play and Apple App Store (STARLINK NETWORK TECHNOLOGY PTE. LTD.).',
        hi: 'Google Play और Apple App Store (STARLINK NETWORK TECHNOLOGY PTE. LTD.) पर आधिकारिक Crush Live ऐप वेरिफाइड है।',
      },
    },
    policy: {
      pageUrl: '/apps/crush-live/policy',
      pdfUrl: '/policies/crush-live-policy.pdf',
      status: 'verified',
      sourceLabel: {
        en: 'Livengage Official Crush Live Host & Agency Policy Guide',
        hi: 'Livengage आधिकारिक Crush Live होस्ट एवं एजेंसी नीति गाइड',
      },
    },
    seo: {
      title: {
        en: 'Crush Live Agent Registration – 4% to 20% A1–A5 Commission | Livengage',
        hi: 'Crush Live एजेंट रजिस्ट्रेशन – 4% से 20% A1–A5 कमीशन | Livengage',
      },
      description: {
        en: 'Start your Crush Live agency with Livengage using our official agent invite link. Official A1–A5 30-day commission tiers (4%–20%), verified downloads, and complete Crush Live policy guide.',
        hi: 'Livengage के आधिकारिक एजेंट लिंक से अपनी Crush Live एजेंसी शुरू करें। आधिकारिक A1–A5 कमीशन स्लैब (4%–20%), वेरिफाइड डाउनलोड और संपूर्ण Crush Live नीति गाइड।',
      },
    },
    content: {
      badge: {
        en: 'High-Energy Live Streaming, Party Rooms & Games',
        hi: 'लाइव स्ट्रीमिंग, पार्टी रूम और इंटरैक्टिव गेम्स',
      },
      heroHeadline: {
        en: 'Lead creators and scale on',
        hi: 'क्रिएटर्स की टीम बनाएं और आगे बढ़ें',
      },
      heroHighlight: 'Crush Live',
      shortDescription: {
        en: 'Entertainment-focused live video, party rooms, and interactive games with official A1–A5 agency commissions (4%–20%) and 24-hour withdrawals.',
        hi: 'एंटरटेनमेंट लाइव वीडियो, पार्टी रूम और गेम्स प्लेटफॉर्म — आधिकारिक A1–A5 एजेंसी कमीशन (4%–20%) और 24 घंटे में विथड्रॉल।',
      },
      overview: {
        en: 'Crush Live blends live video broadcasting, 1-to-1 video calls, multi-seat party rooms, and casual in-room games. Register as a Crush Live Agent through Livengage’s official invite link to unlock A1–A5 30-day commission levels (4%–20%), 14-day new-host bonuses, and in-room game rewards.',
        hi: 'Crush Live लाइव वीडियो ब्रॉडकास्टिंग, 1-टू-1 वीडियो कॉल, मल्टी-सीट पार्टी रूम और कैजुअल गेम्स को एक साथ लाता है। Livengage के आधिकारिक इनवाइट लिंक से Crush Live एजेंट बनें और A1–A5 30-दिन के कमीशन स्लैब (4%–20%), 14-दिन के नए होस्ट बोनस और गेम रिवार्ड्स का लाभ उठाएं।',
      },
      facts: [
        { value: { en: '4% – 20%', hi: '4% – 20%' }, label: { en: '5 agency tiers (A1 to A5)', hi: '5 एजेंसी स्तर (A1 से A5)' } },
        { value: { en: '10,000 Gems', hi: '10,000 Gems' }, label: { en: 'Equals $1 USD ($10 min payout)', hi: '$1 USD ($10 न्यूनतम विथड्रॉल)' } },
        { value: { en: 'Within 24h', hi: '24 घंटे में' }, label: { en: 'UPI, Bank, PayPal & Epay payouts', hi: 'UPI, बैंक, PayPal व Epay पेआउट' } },
        { value: { en: '18+ Verified', hi: '18+ वेरिफाइड' }, label: { en: 'Real-person face check required', hi: 'रियल-पर्सन फेस वेरिफिकेशन अनिवार्य' } },
      ],
      keyFeatures: [
        { en: 'Official Crush Live Agent Registration via Livengage invite link', hi: 'Livengage इनवाइट लिंक के माध्यम से आधिकारिक Crush Live एजेंट रजिस्ट्रेशन' },
        { en: '30-day rolling agency tiers A1 through A5 (4%, 8%, 12%, 16%, 20%)', hi: '30-दिन के रोलिंग एजेंसी स्तर A1 से A5 (4%, 8%, 12%, 16%, 20%)' },
        { en: 'Host incentives including 70% gifts, 1,400 gems/min 1-on-1 calls, 7-Day Task & Golden Host bonuses', hi: 'होस्ट इंसेंटिव: 70% गिफ्ट्स, 1,400 gems/मिनट 1-ऑन-1 कॉल, 7-डे टास्क और गोल्डन होस्ट बोनस' },
        { en: 'Fast withdrawals from $10 within 24 hours via UPI, bank transfer, PayPal, or Epay', hi: 'UPI, बैंक ट्रांसफर, PayPal या Epay के जरिए 24 घंटे के भीतर $10 से विथड्रॉल' },
      ],
      agentBenefits: [
        { en: 'Transparent A1–A5 30-day commission scale from 4% up to 20%', hi: '4% से 20% तक पारदर्शी A1–A5 30-दिन का कमीशन स्केल' },
        { en: '14-day new-host incentive bonus plus in-room game rewards (20–30 gems per 10k coins)', hi: '14-दिन का न्यू-होस्ट बोनस और इन-रूम गेम रिवार्ड्स (20–30 gems प्रति 10k कॉइन्स)' },
        { en: 'Direct in-app tools to add hosts (within 7 days of signup) and invite sub-agents', hi: 'होस्ट जोड़ने (साइनअप के 7 दिन के भीतर) और सब-एजेंट इनवाइट करने के इन-ऐप टूल्स' },
        { en: 'Complete English & Hindi policy guide and Livengage WhatsApp onboarding support', hi: 'संपूर्ण अंग्रेजी व हिंदी नीति गाइड और Livengage WhatsApp सहायता' },
      ],
      agentSteps: [
        { en: 'Install Crush Live from Google Play or the Apple App Store and sign in.', hi: 'Google Play या Apple App Store से Crush Live इंस्टॉल करें और साइन इन करें।' },
        { en: 'Complete your profile details (nickname, date of birth, gender) and copy your numeric User ID.', hi: 'अपनी प्रोफ़ाइल पूरी करें और अपना न्यूमेरिक User ID कॉपी करें।' },
        { en: 'Open Livengage’s official Crush Live Agent Registration link.', hi: 'Livengage का आधिकारिक Crush Live एजेंट रजिस्ट्रेशन लिंक खोलें।' },
        { en: 'Enter your Crush Live User ID, tap Code, and retrieve the verification code from your app messages.', hi: 'अपना Crush Live User ID दर्ज करें, Code पर टैप करें और ऐप मैसेज से कोड प्राप्त करें।' },
        { en: 'Submit the verification code to activate your agency and begin inviting hosts via Add Host.', hi: 'अपनी एजेंसी सक्रिय करने के लिए कोड सबमिट करें और Add Host से होस्ट जोड़ना शुरू करें।' },
      ],
      commissionHeading: {
        en: 'Official A1 to A5 Agency Commission Tiers',
        hi: 'आधिकारिक A1 से A5 एजेंसी कमीशन स्तर',
      },
      commissionSub: {
        en: 'Your Crush Live agency tier is calculated from the combined verified income of your hosts and sub-agents over the last 30 days (counted in gems).',
        hi: 'आपका Crush Live एजेंसी स्तर पिछले 30 दिनों में आपके होस्ट्स और सब-एजेंट्स की कुल वेरिफाइड आय (Gems में) से तय होता है।',
      },
      commissionVerified: true,
      commissionTiers: [
        { label: { en: 'A1: 0 – 5M gems', hi: 'A1: 0 – 5M gems' }, rate: 4 },
        { label: { en: 'A2: 5M – 30M gems', hi: 'A2: 5M – 30M gems' }, rate: 8 },
        { label: { en: 'A3: 30M – 100M gems', hi: 'A3: 30M – 100M gems' }, rate: 12 },
        { label: { en: 'A4: 100M – 200M gems', hi: 'A4: 100M – 200M gems' }, rate: 16 },
        { label: { en: 'A5: Over 200M gems', hi: 'A5: 200M gems से अधिक' }, rate: 20 },
      ],
      commissionExample: {
        en: 'Example: If your hosts generate 20,000,000 gems in 30 days, your agency qualifies for A2 (8%), earning 1,600,000 gems ($160). Actual results depend on verified team activity.',
        hi: 'उदाहरण: यदि आपके होस्ट्स 30 दिनों में 20,000,000 gems कमाते हैं, तो स्तर A2 (8%) पर आपको 1,600,000 gems ($160) मिलते हैं। वास्तविक आय टीम की गतिविधि पर निर्भर करती है।',
      },
      requirements: [
        { category: { en: 'Age & Face Verification', hi: 'आयु व फेस वेरिफिकेशन' }, requirement: { en: 'Strict 18+ requirement; real-person face verification required before withdrawing.', hi: '18+ अनिवार्य; विथड्रॉल से पहले रियल-पर्सन फेस वेरिफिकेशन जरूरी।' } },
        { category: { en: 'Host Invitation Window', hi: 'होस्ट इनवाइट समयसीमा' }, requirement: { en: 'A new host can only be invited to an agency within 7 days of registering on Crush Live.', hi: 'नए होस्ट को रजिस्ट्रेशन के केवल 7 दिनों के भीतर एजेंसी में जोड़ा जा सकता है।' } },
        { category: { en: 'Male User Rules', hi: 'पुरुष यूज़र्स के नियम' }, requirement: { en: 'Male users require Wealth Level 10 to go live and Wealth Level 5 to open a party room.', hi: 'पुरुष यूज़र्स को लाइव जाने के लिए Wealth Level 10 और पार्टी रूम के लिए Wealth Level 5 आवश्यक है।' } },
        { category: { en: 'Withdrawal Rules', hi: 'विथड्रॉल नियम' }, requirement: { en: 'Profile > Gems > Withdrawal Methods; $10 min (10,000 gems = $1), arrives within 24 hours.', hi: 'Profile > Gems > Withdrawal Methods; न्यूनतम $10 (10,000 gems = $1), 24 घंटे में भुगतान।' } },
      ],
      infoBlocks: [
        {
          title: { en: 'Additional Platform Rewards (Verified Policy)', hi: 'अतिरिक्त प्लेटफॉर्म रिवार्ड्स (वेरिफाइड नीति)' },
          items: [
            { en: '70% gift return (7,000 gems per 10,000 coins gifted); 3%–4% on lucky gifts', hi: 'गिफ्ट्स पर 70% रिटर्न (प्रति 10,000 कॉइन्स पर 7,000 gems); लकी गिफ्ट्स पर 3%–4%' },
            { en: 'Game rewards: 20 gems per 10,000 coins played by invited users; 30 gems in live/party rooms', hi: 'गेम रिवार्ड्स: इनवाइटेड यूज़र द्वारा 10,000 कॉइन्स खेलने पर 20 gems; लाइव/पार्टी रूम में 30 gems' },
            { en: 'Weekly Ranking rewards up to 5,000,000 gems ($500) for Rank 1', hi: 'साप्ताहिक रैंकिंग में रैंक 1 के लिए 5,000,000 gems ($500) तक का रिवार्ड' },
            { en: '7-Day New Host Task (up to $31/day) & Golden Host weekly targets ($40 / $80)', hi: '7-डे न्यू होस्ट टास्क ($31/दिन तक) और गोल्डन होस्ट साप्ताहिक लक्ष्य ($40 / $80)' },
          ],
        },
        {
          title: { en: 'Account & Content Rules', hi: 'अकाउंट और कंटेंट नियम' },
          items: [
            { en: 'Use a real, unedited cover photo of yourself with no competing app logos', hi: 'बिना किसी अन्य ऐप लोगो के अपनी वास्तविक व स्पष्ट कवर फोटो उपयोग करें' },
            { en: 'Withdraw exclusively using your own face-verified identity', hi: 'केवल अपनी स्वयं की फेस-वेरिफाइड पहचान से ही विथड्रॉल करें' },
            { en: 'Agency change can only be requested once every 14 days', hi: 'एजेंसी बदलने का अनुरोध केवल हर 14 दिन में एक बार किया जा सकता है' },
            { en: 'Zero tolerance for minors, nudity, hate speech, or misleading claims', hi: 'नाबालिगों, अश्लीलता, घृणास्पद भाषा या भ्रामक दावों के प्रति सख्त प्रतिबंध' },
          ],
        },
      ],
      faqs: [
        {
          question: { en: 'How do I become a Crush Live agent with Livengage?', hi: 'मैं Livengage के साथ Crush Live एजेंट कैसे बनूँ?' },
          answer: { en: 'Download Crush Live, copy your User ID, and click the Become an Agent button on this page to open our official Crush Live invite link.', hi: 'Crush Live डाउनलोड करें, अपना User ID कॉपी करें और इस पेज के "एजेंट बनें" बटन पर क्लिक करके आधिकारिक इनवाइट लिंक खोलें।' },
        },
        {
          question: { en: 'How long does a Crush Live withdrawal take?', hi: 'Crush Live विथड्रॉल आने में कितना समय लगता है?' },
          answer: { en: 'According to the official Crush Live Policy Guide, minimum withdrawals start at $10 (10,000 gems = $1) and arrive within 24 hours via UPI, bank transfer, PayPal, or Epay.', hi: 'आधिकारिक Crush Live नीति गाइड के अनुसार, न्यूनतम $10 (10,000 gems = $1) से विथड्रॉल 24 घंटे के भीतर UPI, बैंक, PayPal या Epay में आता है।' },
        },
        {
          question: { en: 'Is there a Host Registration link for Crush Live?', hi: 'क्या Crush Live के लिए होस्ट रजिस्ट्रेशन लिंक उपलब्ध है?' },
          answer: { en: 'Currently, Livengage offers direct Crush Live Agent Registration on our website. Once your agency is active, you invite hosts directly from your in-app Add Host menu within 7 days of their registration.', hi: 'वर्तमान में Livengage वेबसाइट पर सीधे Crush Live एजेंट रजिस्ट्रेशन प्रदान करता है। एजेंसी सक्रिय होने के बाद आप इन-ऐप Add Host मेनू से नए होस्ट्स जोड़ सकते हैं।' },
        },
      ],
    },
  },

  takka: {
    id: 'takka',
    name: 'Takka',
    displayName: { en: 'Takka', hi: 'Takka' },
    regionalAlias: {
      en: 'Listed as Taka – Chat Room, Live Stream on App Stores',
      hi: 'ऐप स्टोर्स पर Taka – Chat Room, Live Stream के रूप में सूचीबद्ध',
    },
    slug: 'takka-agency',
    routePath: '/takka-agency',
    querySlug: 'takka',
    analyticsKey: 'takka',
    logo: '/images/logos/takka.webp',
    logoPng: '/images/logos/takka.png',
    cardImage: '/images/apps/takka-card.webp',
    heroImage: '/images/apps/takka-card.webp',
    screenPreviews: [
      '/images/apps/takka-screen-1.webp',
      '/images/apps/takka-screen-2.webp',
    ],
    palette: {
      mode: 'light',
      bg: '#edfcf2',
      surface: '#ffffff',
      ink: '#072c24',
      soft: '#285449',
      border: '#b8ebd0',
      primary: '#0057d9',
      secondary: '#19a94b',
      accent: '#ff9f0a',
      buttonBg: '#0057d9',
      buttonText: '#ffffff',
      factBg: '#072c24',
      factText: '#ffffff',
      rateBg: '#072c24',
      rateText: '#ffffff',
      rateBarBg: '#19a94b',
      rateBarText: '#ffffff',
      endBg: '#072c24',
      endText: '#ffffff',
      heroGradient: 'linear-gradient(135deg, #e6fff5 0%, #d8f4ff 55%, #ecfef2 100%)',
      heroInk: '#072c24',
      heroSoft: '#224c42',
    },
    visibility: {
      showOnHomepage: true,
      indexable: true,
      homepageOrder: 5,
    },
    registration: {
      agentUrl: OFFICIAL_REGISTRATION_URLS.takkaAgent,
      agentIsExternal: true,
      agentAvailable: true,
      hostUrl: OFFICIAL_REGISTRATION_URLS.takkaHost,
      hostIsExternal: true,
      hostAvailable: true,
    },
    downloads: {
      downloadAvailable: true,
      androidPlayUrl: 'https://play.google.com/store/apps/details?id=com.taka.vhgyk',
      androidPlayLabel: {
        en: 'Google Play – Taka (Takka)',
        hi: 'Google Play – Taka (Takka)',
      },
      iosAppStoreUrl: 'https://apps.apple.com/app/taka-chat-room-live-stream/id6465892507',
      officialApkUrl: null,
      regionalNote: {
        en: 'Officially published on Google Play (com.taka.vhgyk) and Apple App Store (AGI INNOVATIONS LIMITED) as Taka – Chat Room, Live Stream.',
        hi: 'Google Play (com.taka.vhgyk) और Apple App Store (AGI INNOVATIONS LIMITED) पर Taka – Chat Room, Live Stream के रूप में आधिकारिक रूप से उपलब्ध।',
      },
    },
    policy: {
      pageUrl: '/apps/takka/policy',
      pdfUrl: null,
      status: 'pending',
      sourceLabel: {
        en: 'Official Takka policy document pending upload',
        hi: 'आधिकारिक Takka नीति दस्तावेज़ अपलोड लंबित है',
      },
    },
    seo: {
      title: {
        en: 'Takka Host & Agent Registration – Official Taka Live Onboarding | Livengage',
        hi: 'Takka होस्ट और एजेंट रजिस्ट्रेशन – आधिकारिक Taka Live ऑनबोर्डिंग | Livengage',
      },
      description: {
        en: 'Register as a Takka (Taka) Host or Agent through Livengage’s official registration links. Verified Google Play & Apple App Store downloads, onboarding steps, and WhatsApp support.',
        hi: 'Livengage के आधिकारिक लिंक से Takka (Taka) होस्ट या एजेंट बनें। वेरिफाइड Google Play व Apple App Store डाउनलोड, रजिस्ट्रेशन स्टेप्स और WhatsApp सपोर्ट।',
      },
    },
    content: {
      badge: {
        en: 'Voice Party Rooms, Live Streaming & Social Chat',
        hi: 'वॉयस पार्टी रूम, लाइव स्ट्रीमिंग और सोशल चैट',
      },
      heroHeadline: {
        en: 'Stream, host parties & grow on',
        hi: 'वॉयस पार्टी और लाइव स्ट्रीमिंग से जुड़ें',
      },
      heroHighlight: 'Takka',
      shortDescription: {
        en: 'Vibrant voice chat rooms, live streaming, and social party entertainment (Taka) with official Host & Agent registration links via Livengage.',
        hi: 'रोमांचक वॉयस चैट रूम, लाइव स्ट्रीमिंग और सोशल पार्टी ऐप (Taka) — Livengage के साथ आधिकारिक होस्ट और एजेंट रजिस्ट्रेशन।',
      },
      overview: {
        en: 'Takka (officially listed as Taka – Chat Room, Live Stream on Google Play and the Apple App Store) brings creators together in lively voice party rooms, music rooms, and live video broadcasts. Join directly via Livengage’s official Host or Agent registration links with 100% free setup and dedicated WhatsApp guidance.',
        hi: 'Takka (Google Play और Apple App Store पर Taka – Chat Room, Live Stream के रूप में सूचीबद्ध) क्रिएटर्स को वॉयस पार्टी रूम, म्यूज़िक रूम और लाइव ब्रॉडकास्ट में जोड़ता है। Livengage के आधिकारिक होस्ट या एजेंट लिंक से 100% मुफ्त रजिस्ट्रेशन और WhatsApp सहायता प्राप्त करें।',
      },
      facts: [
        { value: { en: 'Host & Agent', hi: 'होस्ट व एजेंट' }, label: { en: 'Both official registration links active', hi: 'दोनों आधिकारिक रजिस्ट्रेशन लिंक सक्रिय' } },
        { value: { en: '100% Free', hi: '100% मुफ्त' }, label: { en: 'Zero joining fees via Livengage', hi: 'Livengage के जरिए शून्य शुल्क' } },
        { value: { en: 'Android & iOS', hi: 'Android व iOS' }, label: { en: 'Verified on Play Store & App Store', hi: 'Play Store और App Store पर वेरिफाइड' } },
        { value: { en: '24/7 Support', hi: '24/7 सहायता' }, label: { en: 'Guided Hindi & English onboarding', hi: 'हिंदी और अंग्रेजी ऑनबोर्डिंग सहायता' } },
      ],
      keyFeatures: [
        { en: 'Multi-guest voice party rooms, singing sessions, and social chat lounges', hi: 'मल्टी-गेस्ट वॉयस पार्टी रूम, सिंगिंग सेशन और सोशल चैट लाउंज' },
        { en: 'Live video streaming and real-time virtual gifting interactions', hi: 'लाइव वीडियो स्ट्रीमिंग और रियल-टाइम वर्चुअल गिफ्टिंग इंटरैक्शन' },
        { en: 'Official Livengage Host Registration and Agent Registration links', hi: 'Livengage के आधिकारिक होस्ट और एजेंट रजिस्ट्रेशन लिंक' },
        { en: 'Verified Android (Google Play) and iOS (App Store) installations', hi: 'वेरिफाइड Android (Google Play) और iOS (App Store) इंस्टॉलेशन' },
      ],
      agentBenefits: [
        { en: 'Launch your Takka agency using Livengage’s direct official Agent Registration link', hi: 'Livengage के आधिकारिक एजेंट लिंक से अपनी Takka एजेंसी शुरू करें' },
        { en: 'Recruit and mentor hosts across voice chat rooms and live video broadcasts', hi: 'वॉयस चैट रूम और लाइव वीडियो ब्रॉडकास्ट के लिए होस्ट्स को रिक्रूट व गाइड करें' },
        { en: '100% free setup with Livengage coordinator onboarding and WhatsApp helpdesk', hi: 'Livengage कोऑर्डिनेटर और WhatsApp हेल्पडेस्क के साथ 100% मुफ्त सेटअप' },
      ],
      hostBenefits: [
        { en: 'Fast official Takka Host Registration with zero upfront fees', hi: 'बिना किसी शुल्क के तेज़ और आधिकारिक Takka होस्ट रजिस्ट्रेशन' },
        { en: 'Host engaging voice party rooms, talent showcases, and interactive live streams', hi: 'रोचक वॉयस पार्टी रूम, टैलेंट शो और इंटरैक्टिव लाइव स्ट्रीम होस्ट करें' },
        { en: 'Personal onboarding support in Hindi and English via Livengage', hi: 'Livengage के माध्यम से हिंदी और अंग्रेजी में व्यक्तिगत ऑनबोर्डिंग सहायता' },
      ],
      agentSteps: [
        { en: 'Download the official Taka (Takka) app from Google Play or the Apple App Store.', hi: 'Google Play या Apple App Store से आधिकारिक Taka (Takka) ऐप डाउनलोड करें।' },
        { en: 'Sign up and complete your basic Takka profile.', hi: 'साइन अप करें और अपनी बेसिक Takka प्रोफ़ाइल पूरी करें।' },
        { en: 'Open Livengage’s official Takka Agent Registration link on this page.', hi: 'इस पेज पर Livengage का आधिकारिक Takka एजेंट रजिस्ट्रेशन लिंक खोलें।' },
        { en: 'Follow the on-screen official binding prompts and confirm your agency details.', hi: 'स्क्रीन पर दिए गए आधिकारिक बाइंडिंग चरणों का पालन करें और पुष्टि करें।' },
        { en: 'Connect with our WhatsApp support team for onboarding verification and policy briefings.', hi: 'ऑनबोर्डिंग वेरिफिकेशन और नवीनतम नीति विवरण के लिए हमारी WhatsApp टीम से जुड़ें।' },
      ],
      hostSteps: [
        { en: 'Install the official Taka (Takka) app on Android or iOS.', hi: 'Android या iOS पर आधिकारिक Taka (Takka) ऐप इंस्टॉल करें।' },
        { en: 'Create your personal creator profile (18+ only).', hi: 'अपनी क्रिएटर प्रोफ़ाइल बनाएं (केवल 18+)।' },
        { en: 'Open Livengage’s official Takka Host Registration link on this page.', hi: 'इस पेज पर Livengage का आधिकारिक Takka होस्ट रजिस्ट्रेशन लिंक खोलें।' },
        { en: 'Complete the binding confirmation and reach out on WhatsApp for free first-week streaming tips.', hi: 'बाइंडिंग पूरी करें और पहले सप्ताह की मुफ्त स्ट्रीमिंग टिप्स के लिए WhatsApp पर संपर्क करें।' },
      ],
      commissionHeading: {
        en: 'Takka Commission & Policy Verification',
        hi: 'Takka कमीशन एवं नीति सत्यापन',
      },
      commissionSub: {
        en: 'Livengage never publishes unverified or estimated commission percentages or payment schedules. Official Takka commission tables and withdrawal rules will be published here once the formal Takka policy document is approved — in the meantime, view live terms inside your official Takka dashboard or confirm with our team on WhatsApp.',
        hi: 'Livengage कभी भी अप्रमाणित या काल्पनिक कमीशन दरें या भुगतान नियम प्रकाशित नहीं करता। आधिकारिक Takka नीति दस्तावेज़ स्वीकृत होते ही संपूर्ण तालिकाएँ यहाँ जोड़ी जाएंगी — तब तक आधिकारिक Takka डैशबोर्ड या हमारी WhatsApp टीम से ताज़ा नियम जानें।',
      },
      commissionVerified: false,
      commissionTiers: [],
      requirements: [
        { category: { en: 'Eligibility', hi: 'पात्रता' }, requirement: { en: 'Must be 18+ with a valid smartphone and reliable internet connection.', hi: '18+ आयु, स्मार्टफोन और स्थिर इंटरनेट कनेक्शन।' } },
        { category: { en: 'Official App Store Name', hi: 'आधिकारिक ऐप स्टोर नाम' }, requirement: { en: 'Listed as "Taka - Chat Room, Live Stream" on Google Play & Apple App Store.', hi: 'Google Play और Apple App Store पर "Taka - Chat Room, Live Stream" के नाम से उपलब्ध।' } },
        { category: { en: 'Policy Document', hi: 'नीति दस्तावेज़' }, requirement: { en: 'Dedicated Takka policy PDF is currently pending official confirmation; no unverified rules are fabricated.', hi: 'आधिकारिक Takka नीति PDF अभी सत्यापन हेतु लंबित है; कोई काल्पनिक नियम नहीं जोड़ा गया है।' } },
      ],
      infoBlocks: [
        {
          title: { en: 'Why Register Takka Through Livengage?', hi: 'Livengage के साथ Takka रजिस्ट्रेशन क्यों करें?' },
          items: [
            { en: 'Direct verified Host Registration and Agent Registration links', hi: 'सीधे वेरिफाइड होस्ट और एजेंट रजिस्ट्रेशन लिंक' },
            { en: '100% free joining with transparent onboarding — zero middleman fees', hi: '100% मुफ्त जॉइनिंग और पारदर्शी ऑनबोर्डिंग — कोई बिचौलिया शुल्क नहीं' },
            { en: 'Responsive WhatsApp support for profile setup and host coaching', hi: 'प्रोफ़ाइल सेटअप और होस्ट मार्गदर्शन के लिए त्वरित WhatsApp सपोर्ट' },
          ],
        },
        {
          title: { en: 'Important Compliance Standards', hi: 'महत्वपूर्ण अनुपालन मानक' },
          items: [
            { en: 'Use only official Google Play or Apple App Store installs', hi: 'केवल आधिकारिक Google Play या Apple App Store से ही ऐप इंस्टॉल करें' },
            { en: 'Keep login OTPs and payout passwords strictly confidential', hi: 'लॉगिन OTP और पेआउट पासवर्ड हमेशा गोपनीय रखें' },
            { en: 'Follow Takka’s in-app community guidelines and age policies at all times', hi: 'हमेशा Takka के इन-ऐप कम्युनिटी नियमों और आयु नीति का पालन करें' },
          ],
        },
      ],
      faqs: [
        {
          question: { en: 'Why is Takka called "Taka" on Google Play and the App Store?', hi: 'Google Play और App Store पर Takka का नाम "Taka" क्यों दिखता है?' },
          answer: { en: 'The official mobile app is published by AGI INNOVATIONS LIMITED as "Taka - Chat Room, Live Stream" and is widely referred to as Takka across agency networks.', hi: 'यह आधिकारिक ऐप AGI INNOVATIONS LIMITED द्वारा "Taka - Chat Room, Live Stream" नाम से प्रकाशित है और एजेंसी नेटवर्क में Takka नाम से जाना जाता है।' },
        },
        {
          question: { en: 'Can I register as both a Takka Host or a Takka Agent?', hi: 'क्या मैं Takka होस्ट या Takka एजेंट के रूप में रजिस्टर कर सकता हूँ?' },
          answer: { en: 'Yes! Both official Host Registration and Agent Registration links are live on this page, and registration is 100% free.', hi: 'हाँ! इस पेज पर आधिकारिक होस्ट रजिस्ट्रेशन और एजेंट रजिस्ट्रेशन दोनों लिंक सक्रिय हैं और पंजीकरण 100% मुफ्त है।' },
        },
        {
          question: { en: 'Where can I check Takka’s commission rates and payout schedule?', hi: 'मैं Takka की कमीशन दरें और पेआउट नियम कहाँ देख सकता हूँ?' },
          answer: { en: 'Once you activate your official Takka dashboard, all current commission slabs and payout terms appear directly inside the app. Our team on WhatsApp can also walk you through the live dashboard terms.', hi: 'आपका आधिकारिक Takka डैशबोर्ड सक्रिय होने के बाद सभी वर्तमान कमीशन स्लैब और पेआउट नियम सीधे ऐप में दिखाई देते हैं।' },
        },
      ],
    },
  },

  'poppo-live': {
    id: 'poppo-live',
    name: 'Poppo Live',
    displayName: { en: 'Poppo Live', hi: 'Poppo Live' },
    regionalAlias: {
      en: 'Policy Reference Archive (Not Listed on Public Navigation)',
      hi: 'नीति संदर्भ पृष्ठ (सार्वजनिक नेविगेशन में सूचीबद्ध नहीं)',
    },
    slug: 'poppo-live-agency',
    routePath: '/apps/poppo-live/policy',
    querySlug: 'vone',
    analyticsKey: 'vone',
    logo: '/images/logos/poppo-live.webp',
    logoPng: '/images/logos/poppo-live.png',
    cardImage: '/images/apps/vone-card.webp',
    heroImage: '/images/apps/vone-card.webp',
    screenPreviews: ['/images/policies/poppo-live/agency-dashboard-overview.webp'],
    palette: {
      mode: 'light',
      bg: '#fff8e6',
      surface: '#ffffff',
      ink: '#241300',
      soft: '#59442a',
      border: '#e5cf9c',
      primary: '#ff8a00',
      secondary: '#241300',
      accent: '#ffc21a',
      buttonBg: '#241300',
      buttonText: '#ffffff',
      factBg: '#ff8a00',
      factText: '#241300',
      rateBg: '#241300',
      rateText: '#ffffff',
      rateBarBg: '#ffc21a',
      rateBarText: '#241300',
      endBg: '#ffc21a',
      endText: '#241300',
      heroGradient: 'linear-gradient(135deg, #fff2c6 0%, #ffd36b 100%)',
      heroInk: '#241300',
      heroSoft: '#59442a',
    },
    visibility: {
      showOnHomepage: false,
      indexable: false,
    },
    registration: {
      agentUrl: null,
      agentIsExternal: false,
      agentAvailable: false,
      hostUrl: null,
      hostIsExternal: false,
      hostAvailable: false,
    },
    downloads: {
      downloadAvailable: true,
      androidPlayUrl: 'https://play.google.com/store/apps/details?id=com.baitu.qingshu',
      iosAppStoreUrl: 'https://apps.apple.com/us/app/poppo-live-live-stream/id1544908797',
      officialApkUrl: null,
    },
    policy: {
      pageUrl: '/apps/poppo-live/policy',
      pdfUrl: '/policies/poppo-live-policy.pdf',
      status: 'unpublished',
      sourceLabel: {
        en: 'Livengage Poppo Live Host, Agency, Coin Seller & Star/Rocket Policy Guide (Pending Publication Approval)',
        hi: 'Livengage Poppo Live होस्ट, एजेंसी, कॉइन सेलर व Star/Rocket नीति गाइड (प्रकाशन स्वीकृति लंबित)',
      },
    },
    seo: {
      title: {
        en: 'Poppo Live Official Policy Reference (Draft) – Livengage',
        hi: 'Poppo Live आधिकारिक नीति संदर्भ (ड्राफ्ट) – Livengage',
      },
      description: {
        en: 'Internal Poppo Live policy reference covering Host, Agency, Coin Seller, and Rocket/Star/S-Idol rules. Excluded from public navigation pending approval.',
        hi: 'Poppo Live के होस्ट, एजेंसी, कॉइन सेलर और Rocket/Star/S-Idol नियमों का नीति संदर्भ।',
      },
    },
    content: {
      badge: { en: 'Policy Reference (Pending Approval)', hi: 'नीति संदर्भ (स्वीकृति लंबित)' },
      heroHeadline: { en: 'Policy documentation for', hi: 'नीति दस्तावेज़' },
      heroHighlight: 'Poppo Live',
      shortDescription: {
        en: 'Reference policy guide prepared from official documentation; kept unpublished from public navigation pending approval.',
        hi: 'आधिकारिक दस्तावेज़ों से तैयार नीति गाइड; स्वीकृति तक सार्वजनिक नेविगेशन से बाहर।',
      },
      overview: {
        en: 'Structured policy reference prepared directly from the supplied Poppo Live Policy Guide.',
        hi: 'प्रदान किए गए Poppo Live नीति गाइड से तैयार संरचित नीति संदर्भ।',
      },
      facts: [
        { value: { en: '4% – 20%', hi: '4% – 20%' }, label: { en: '30-day agency commission', hi: '30-दिन का एजेंसी कमीशन' } },
        { value: { en: '10,000 pts', hi: '10,000 pts' }, label: { en: 'Equals $1 USD', hi: '$1 USD के बराबर' } },
        { value: { en: '$10 Min', hi: '$10 न्यूनतम' }, label: { en: 'Multiples of $10 within 24h', hi: '24 घंटे में $10 के गुणक' } },
        { value: { en: 'Wealth L3', hi: 'Wealth L3' }, label: { en: 'South Asia agent requirement', hi: 'दक्षिण एशिया एजेंट शर्त' } },
      ],
      keyFeatures: [],
      agentBenefits: [],
      agentSteps: [],
      commissionHeading: { en: '30-Day Agency Commission Tiers', hi: '30-दिन के एजेंसी कमीशन स्लैब' },
      commissionSub: { en: 'Tiers D through S based on 30-day total team income.', hi: '30-दिन की कुल टीम आय पर आधारित स्तर D से S।' },
      commissionVerified: true,
      commissionTiers: [
        { label: { en: 'D: 0 pts', hi: 'D: 0 pts' }, rate: 4 },
        { label: { en: 'C: 2M pts', hi: 'C: 2M pts' }, rate: 8 },
        { label: { en: 'B: 10M pts', hi: 'B: 10M pts' }, rate: 12 },
        { label: { en: 'A: 50M pts', hi: 'A: 50M pts' }, rate: 16 },
        { label: { en: 'S: 150M pts', hi: 'S: 150M pts' }, rate: 20 },
      ],
      requirements: [],
      infoBlocks: [],
      faqs: [],
    },
  },
};

export const HOMEPAGE_PARTNER_APPS: PartnerAppConfig[] = [
  PARTNER_APPS_CONFIG.chamet,
  PARTNER_APPS_CONFIG['niki-live'],
  PARTNER_APPS_CONFIG.vone,
  PARTNER_APPS_CONFIG['crush-live'],
  PARTNER_APPS_CONFIG.takka,
];

export function getPartnerAppById(id: string): PartnerAppConfig | null {
  const normalized = id.toLowerCase().trim();
  if (normalized === 'chamet' || normalized === 'chill-chat' || normalized === 'chill-chat-agency' || normalized === 'chamet-agency' || normalized === 'partner-app-1') {
    return PARTNER_APPS_CONFIG.chamet;
  }
  if (normalized === 'niki' || normalized === 'niki-live' || normalized === 'niki-live-agency' || normalized === 'partner-app-2' || normalized === 'partner-app-3') {
    return PARTNER_APPS_CONFIG['niki-live'];
  }
  if (normalized === 'vone' || normalized === 'vone-app' || normalized === 'vone-app-agency' || normalized === 'partner-app') {
    return PARTNER_APPS_CONFIG.vone;
  }
  if (normalized === 'crush' || normalized === 'crush-live' || normalized === 'crush-live-agency') {
    return PARTNER_APPS_CONFIG['crush-live'];
  }
  if (normalized === 'takka' || normalized === 'taka' || normalized === 'takka-agency') {
    return PARTNER_APPS_CONFIG.takka;
  }
  if (normalized === 'poppo' || normalized === 'poppo-live' || normalized === 'poppo-live-agency') {
    return PARTNER_APPS_CONFIG['poppo-live'];
  }
  return null;
}
