import { VONE_LINKS } from '@/constants/site-stats';

export interface AppRichContent {
  slug: string;
  appKey: 'vone' | 'chill_chat' | 'livestream' | 'niki' | 'bigo';
  displayName: string;
  alternateName?: string;
  indiaNameNote: string;
  ogImage: string;
  metaTitle: string;
  metaDescription: string;
  hiAlternate?: string;
  crossLinkBanner?: {
    label: string;
    textBefore: string;
    linkText: string;
    href: string;
    textAfter: string;
  };
  introHeading: string;
  introParagraphs: string[];
  whoCanJoinHeading: string;
  whoCanJoinIntro: string;
  eligibilityBullets: string[];
  requirementsTable: Array<{
    category: string;
    android: string;
    ios: string;
  }>;
  stepsHeading: string;
  steps: Array<{
    name: string;
    text: string;
  }>;
  earningsHeading: string;
  earningsParagraphs: string[];
  payoutFacts: Array<{
    label: string;
    value: string;
  }>;
  firstWeekHeading: string;
  firstWeekTips: Array<{
    title: string;
    detail: string;
  }>;
  faqs: Array<{
    question: string;
    answer: string;
  }>;
  relatedBlogs: Array<{
    title: string;
    slug: string;
    desc: string;
  }>;
  video?: {
    title: string;
    description: string;
    contentUrl: string;
    posterUrl: string;
  };
  whatsappMessage: string;
  isExclusiveLanding?: boolean;
  inviteLinks?: {
    hostLabel?: string;
    hostUrl?: string;
    agentLabel: string;
    agentUrl: string;
  };
}

export const INCOME_DISCLAIMER_TEXT =
  'Income Disclaimer: Creator and agency earnings depend entirely on active streaming hours, viewer engagement, gift volume, platform policies, and regional demand. Livengage does not guarantee fixed salaries or specific monthly income figures. Registration through Livengage is 100% free with zero upfront fees.';

export const APP_RICH_CONTENT: Record<string, AppRichContent> = {
  'vone-app-agency': {
    slug: 'vone-app-agency',
    appKey: 'vone',
    isExclusiveLanding: true,
    displayName: 'Vone App (Poppo Live)',
    alternateName: 'Poppo Live',
    indiaNameNote: 'VONE App Official Agency Partner Program (Poppo Live India)',
    ogImage: '/og/vone-app-agency.png',
    metaTitle: 'Become a VONE App (Poppo Live) Agent India – Livengage',
    metaDescription:
      'Join VONE App (Poppo Live) as an Agent in India with Livengage. Free sub-agency setup, VONE App download, recruitment support, and weekly commission payouts via UPI & bank.',
    hiAlternate: 'https://www.livengage.com/hi/vone-app-agency',
    introHeading: 'Become a VONE App Agent (Poppo Live India) & Build Your Agency',
    introParagraphs: [
      'VONE App is the dedicated Indian platform connected to the global Poppo Live live-streaming network. Through Livengage, ambitious entrepreneurs, talent scouts, and community managers can launch an official VONE App sub-agency at zero cost and earn recurring platform-funded commissions.',
      'As a VONE App Agent, you recruit creators, guide them through in-app verification and live streaming best practices, and track their verified Points volume directly in your agency portal. Every gift and daily task completed by your host roster contributes to your rolling agency commission tier.',
      'Livengage supports VONE App Agents end-to-end—from issuing your official sub-agency setup and sharing the verified VONE App download link to providing host training playbooks and weekly Indian UPI or bank payout support. Prefer Hindi? Read our Hindi VONE App Agent guide.',
    ],
    whoCanJoinHeading: 'Who Can Join as a VONE App Agent?',
    whoCanJoinIntro:
      'Anyone with strong communication skills and the drive to recruit and guide 5+ active streamers can become a VONE App Agent with Livengage—zero upfront capital required.',
    eligibilityBullets: [
      'Age & KYC: Applicants must be 18 years or older with valid Indian KYC and a verified UPI ID or Indian bank account for commission settlements.',
      'Recruit & Mentor Hosts: Talent managers, social media community leads, and college/creator networkers who can onboard and support 5+ active streamers.',
      'Agency Management: Ability to coordinate daily streaming schedules, host onboarding checks, and friendly PK events using your VONE agency dashboard.',
      'Sub-Agent Expansion: Experienced recruiters can also build multi-tier sub-agent networks on VONE App under Livengage.',
    ],
    requirementsTable: [
      { category: 'Operating System', android: 'Android 8.0 or newer (Official VONE App download)', ios: 'iOS 13.0 or newer (Apple App Store / VONE link)' },
      { category: 'Agency Tools', android: 'VONE App + Agency CRM & tracking portal', ios: 'VONE App + Agency CRM & tracking portal' },
      { category: 'Internet & Device', android: 'Smartphone with stable Wi-Fi or 4G/5G', ios: 'iPhone with stable Wi-Fi or 4G/5G' },
      { category: 'Verification', android: '18+ valid KYC & agency binding verification', ios: '18+ valid KYC & agency binding verification' },
      { category: 'Commission Payout', android: 'Verified UPI ID or Indian Bank Account (IFSC)', ios: 'Verified UPI ID or Indian Bank Account (IFSC)' },
    ],
    stepsHeading: 'Step-by-Step VONE App Agent Registration Guide',
    steps: [
      {
        name: 'Apply to Become a VONE Agent',
        text: 'Submit the free Become an Agent registration form on Livengage with your name, active WhatsApp number, and target app selected as VONE App.',
      },
      {
        name: 'Download Official VONE App',
        text: 'Download and install VONE App using the official Download VONE App link on this page and set up your account profile.',
      },
      {
        name: 'Receive Sub-Agency Code & Setup',
        text: 'Our agency director contacts you via WhatsApp within 24 hours to activate your VONE App sub-agency ID and dashboard access.',
      },
      {
        name: 'Onboard & Train Your Host Roster',
        text: 'Use Livengage recruitment templates and onboarding checklists to bind your first 5+ hosts and coach them on daily milestones.',
      },
      {
        name: 'Track Volume & Withdraw Commissions Weekly',
        text: 'Monitor your team Points volume inside your VONE agency portal and receive platform-funded commission payouts weekly via UPI or bank.',
      },
    ],
    earningsHeading: 'How VONE App Agent Commissions & Payouts Work',
    earningsParagraphs: [
      'On VONE App (Poppo Live), viewers spend Coins to send gifts and join live party rooms, which credit hosts in Points (10,000 Points = $1 USD platform baseline). As a VONE App Agent, you earn tiered agency commission overrides based on the total verified Points generated by your active host roster.',
      'Crucially, agency commission is paid directly by the platform as a partner management reward and is never deducted from your hosts’ earned Points. Your hosts keep 100% of their earnings while you earn scalable override percentages as your active team grows.',
      'Agency commissions settle on a verified weekly schedule via direct Indian bank transfer (IMPS/NEFT), registered UPI ID, or supported digital wallets such as Epay.',
    ],
    payoutFacts: [
      { label: 'Commission Source', value: 'Platform-funded override (0% deducted from hosts)' },
      { label: 'Starter Requirement', value: '5+ active hosts to unlock standard agency tiers' },
      { label: 'India Payout Methods', value: 'UPI, Direct Bank Transfer (IMPS/NEFT), Epay' },
      { label: 'Settlement Cycle', value: 'Weekly verified agency settlement schedule' },
      { label: 'Agency Joining Cost', value: '100% Free — zero license or startup fees' },
    ],
    firstWeekHeading: 'First-Week Playbook for New VONE App Agents',
    firstWeekTips: [
      { title: 'Activate Your First 5 Hosts Quickly', detail: 'Start with friends, college performers, or short-video creators who are comfortable speaking on camera 2–3 hours daily.' },
      { title: 'Verify Every Host Properly', detail: 'Ensure each recruited creator finishes VONE face authentication and binds your agency ID before starting their first broadcast.' },
      { title: 'Coach Peak-Hour Consistency', detail: 'Encourage your roster to stream consistently during peak evening IST hours (8:00 PM – 11:00 PM) for stronger viewer traffic.' },
      { title: 'Organize Friendly Agency PKs', detail: 'Pair your VONE hosts in friendly 5-minute PK battles to boost gift velocity and keep new creators motivated during week one.' },
      { title: 'Scale with Sub-Agents', detail: 'Once your core roster is active, recruit regional sub-agents under your VONE agency to multiply monthly team Points volume.' },
    ],
    faqs: [
      {
        question: 'How do I become a VONE App Agent in India?',
        answer: 'Click Become a VONE Agent on this page to submit your agent application for free, and download the VONE App via our official VONE download button. Our coordinator activates your agency setup via WhatsApp within 24 hours.',
      },
      {
        question: 'How much does it cost to start a VONE App agency?',
        answer: 'Joining Livengage as a VONE App Agent is 100% free. There are zero registration fees, security deposits, or software charges.',
      },
      {
        question: 'Are VONE App agent commissions deducted from host earnings?',
        answer: 'No. VONE App agency commissions are funded separately by the platform based on your team volume. Hosts keep 100% of their earned Points.',
      },
      {
        question: 'How and when are VONE App agency commissions paid in India?',
        answer: 'Verified VONE App commissions settle on a weekly schedule directly to your Indian UPI ID, IMPS/NEFT bank account, or Epay wallet.',
      },
      {
        question: 'How many hosts do I need to start a VONE sub-agency?',
        answer: 'You can start a VONE App sub-agency with as few as 5 active hosts, and scale upward to Gold and Master agency tiers as your roster grows.',
      },
      {
        question: 'What support does Livengage provide to VONE Agents?',
        answer: 'Livengage provides official VONE agency ID onboarding, recruitment pitch templates, host camera/lighting checklists, dispute support, and 24/7 WhatsApp guidance.',
      },
    ],
    relatedBlogs: [
      { title: 'Vone App (Poppo Live): Real or Fake? An Honest Guide', slug: '/blog/vone-app-poppo-live-real-or-fake', desc: 'Transparent look at Vone App safety, verification, and payouts in India.' },
      { title: 'How to Build a Successful Live Streaming Agency', slug: '/blog/how-to-build-a-live-streaming-agency', desc: 'Step-by-step playbook for recruiting hosts and scaling a sub-agency.' },
      { title: 'Live Streaming Camera Setup: 9 Phone-Only Tips', slug: '/blog/live-streaming-camera-setup-tips', desc: 'Training guide you can share with your newly recruited Vone hosts.' },
    ],
    video: {
      title: 'Vone App (Poppo Live) Agency & Broadcast Preview',
      description: 'Preview of Vone App live streaming rooms, interactive video party seats, and creator ecosystem for Vone App Agents.',
      contentUrl: 'https://api.livengage.com/uploads/Poppo_Live_Video_8251861183.mp4',
      posterUrl: 'https://api.livengage.com/uploads/Gemini_Generated_Image_35wf8235wf8235wf_61fde5c937.png',
    },
    whatsappMessage: 'Hello Livengage! I want to join Vone App (Poppo Live) as an Agent.',
    inviteLinks: {
      agentLabel: 'Download VONE App',
      agentUrl: VONE_LINKS.agentDownloadUrl,
    },
  },

  'chill-chat-agency': {
    slug: 'chill-chat-agency',
    appKey: 'chill_chat',
    displayName: 'Chill Chat (Chamet India)',
    alternateName: 'Chamet',
    indiaNameNote: 'In India, Chamet officially operates under the compliant app name Chill Chat.',
    ogImage: '/og/chill-chat-agency.png',
    metaTitle: 'Chill Chat (Chamet) Agency India: Host Registration',
    metaDescription:
      'Chamet is now Chill Chat in India. Join Chill Chat as a host or agent with Livengage: how it works, UPI & INR payouts, and free registration with full support.',
    hiAlternate: 'https://www.livengage.com/hi/chill-chat-agency',
    crossLinkBanner: {
      label: 'International Creators Notice',
      textBefore: 'Streaming from outside India (Philippines, Middle East, or global)? Visit our dedicated ',
      linkText: 'International Chamet Agency Page',
      href: '/chamet-agency',
      textAfter: ' for USD, Payoneer, and global sub-agency details.',
    },
    introHeading: 'What Is Chill Chat (Chamet in India) and Why Register Through Livengage?',
    introParagraphs: [
      'Chill Chat is the official India edition of the globally recognized Chamet live video chat and streaming platform. Streaming outside India? See our international Chamet agency page (/chamet-agency) for global USD settlements. For Indian creators, Chill Chat connects verified hosts with active global callers through 1-on-1 private video calls, interactive live rooms, and virtual gifting, backed by native Indian UPI and INR bank transfer support.',
      'Indian hosts frequently search for "Chamet host registration" or "Chamet agency India" without realizing that the Indian storefront operates under the Chill Chat name. Both apps share the same underlying caller ecosystem, bean accounting structure, and host level progression, ensuring Indian broadcasters receive steady international call traffic alongside localized support.',
      'Registering your Chill Chat host account under Livengage provides fast agency binding, step-by-step KYC verification guidance, 1-on-1 mentor coaching on caller retention, and dedicated assistance with Indian bank and UPI payout setup—at zero cost to the creator.',
    ],
    whoCanJoinHeading: 'Who Can Join Chill Chat (Chamet India) as a Host?',
    whoCanJoinIntro:
      'Chill Chat is especially well-suited for warm, engaging conversationalists in India who enjoy 1-on-1 video chats and live interaction.',
    eligibilityBullets: [
      'Indian Residents Aged 18+: Must hold valid government photo identification and complete live face verification inside the app.',
      'Conversational Skills: Fluency in Hindi, English, or regional Indian languages is welcome; friendly eye contact and active listening matter most.',
      'Smartphone Ready: Any reliable Android or iOS smartphone with a clear front camera and steady 4G/5G or Wi-Fi connection works smoothly.',
      'Indian Sub-Agents: Recruiters managing Indian creator networks can join as Chill Chat sub-agents under Livengage to access agency tracking tools.',
    ],
    requirementsTable: [
      { category: 'Operating System', android: 'Android 8.0+ (verified Chill Chat build)', ios: 'iOS 13.0+ (official storefront)' },
      { category: 'Camera & Lighting', android: 'Clean front lens + soft front room light', ios: 'Clean front lens + soft front room light' },
      { category: 'Internet Connection', android: 'Minimum 10 Mbps stable upload speed', ios: 'Minimum 10 Mbps stable upload speed' },
      { category: 'KYC Verification', android: 'In-app facial verification + Indian ID', ios: 'In-app facial verification + Indian ID' },
      { category: 'India Payout Setup', android: 'UPI (GPay/PhonePe/Paytm) or IMPS/NEFT Bank', ios: 'UPI (GPay/PhonePe/Paytm) or IMPS/NEFT Bank' },
    ],
    stepsHeading: 'How to Complete Chill Chat Host Registration in India',
    steps: [
      {
        name: 'Apply Free on Livengage',
        text: 'Fill out the Host Application form on Livengage selecting Chill Chat (Chamet) and enter your active WhatsApp number for fast coordinator outreach.',
      },
      {
        name: 'Receive the Verified Chill Chat Onboarding Link',
        text: 'Your Livengage talent manager sends you the official India onboarding instructions and agency invitation link so your account binds cleanly from day one.',
      },
      {
        name: 'Complete Profile Setup & Face Verification',
        text: 'Register with your phone number, upload a clear smiling profile photo, choose a stage alias, and complete the quick in-app face verification check.',
      },
      {
        name: 'Bind Your Indian Payout Details (UPI / Bank)',
        text: 'Verify your Indian bank account (IFSC) or UPI details with help from your Livengage mentor so weekly bean withdrawals process smoothly.',
      },
      {
        name: 'Start Taking Calls & Joining Live Rooms',
        text: 'Follow our beginner first-week schedule, greet incoming callers warmly, and track your earned Beans directly in your host wallet.',
      },
    ],
    earningsHeading: 'How Beans Convert to Rupees & India Payout Timing',
    earningsParagraphs: [
      'Inside Chill Chat (Chamet), viewers purchase Diamonds to initiate private 1-on-1 video calls and send digital gifts. Hosts receive Beans in their wallet for every minute of verified private video calling, random match bonus, virtual gift, and daily event milestone.',
      'Under standard Chamet/Chill Chat wallet rules, 10,000 Beans equal $1 USD, which settles into Indian Rupees (INR) at prevailing conversion rates upon withdrawal. Minimum withdrawal thresholds start at 100,000 Beans ($10 USD equivalent).',
      'Verified Indian hosts receive payouts on a weekly cycle directly to their linked Indian bank account (IMPS/NEFT) or UPI ID. Livengage never deducts any hidden commission from your host Beans; agency overrides are settled separately by the platform.',
    ],
    payoutFacts: [
      { label: 'Host Wallet Unit', value: 'Beans (10,000 Beans = $1 USD platform baseline)' },
      { label: 'Minimum Cashout', value: '100,000 Beans ($10 USD equivalent)' },
      { label: 'India Payout Channels', value: 'UPI (PhonePe, GPay, Paytm) & Direct Bank (IMPS/NEFT)' },
      { label: 'Payout Schedule', value: 'Weekly verified settlement cycle' },
      { label: 'Upfront Registration Fee', value: '₹0 — 100% free via Livengage' },
    ],
    firstWeekHeading: 'First-Week Success Tips for Chill Chat Indian Hosts',
    firstWeekTips: [
      { title: 'Optimize Your Profile Cover Photo', detail: 'Your cover photo determines call click-through rate. Use a bright, uncluttered headshot taken in natural daylight.' },
      { title: 'Stay Online During Global Peak Hours', detail: 'Evening IST hours (7:30 PM – 11:30 PM) overlap with high caller traffic from the Middle East, Europe, and South Asia.' },
      { title: 'Keep Calls Warm and Conversational', detail: 'Ask open-ended questions, smile naturally, and maintain eye contact with the camera lens to turn first-time callers into regular supporters.' },
      { title: 'Protect Your Privacy Strictly', detail: 'Use a stage name, avoid showing personal IDs or backgrounds with identifying details, and block any disrespectful user immediately.' },
      { title: 'Check In Daily With Your Mentor', detail: 'Share your first-week call metrics with your Livengage manager so we can help you troubleshoot audio, lighting, or call-acceptance timing.' },
    ],
    faqs: [
      {
        question: 'Why is Chamet called Chill Chat in India?',
        answer: 'Chamet operates under the localized brand name Chill Chat in India to serve Indian creators with compliant onboarding and local INR payout support. Both apps connect to the same underlying global caller network and bean reward system.',
      },
      {
        question: 'How do Indian hosts withdraw Chill Chat earnings via UPI?',
        answer: 'Once your wallet reaches the 100,000-Bean ($10 equivalent) minimum threshold, you submit a withdrawal request linked to your verified UPI ID or Indian bank account (IFSC). Settlements are processed on a weekly schedule.',
      },
      {
        question: 'What is the difference between Diamonds and Beans on Chill Chat?',
        answer: 'Diamonds are the virtual currency viewers buy to pay for video calls and send gifts. Beans are the earning credits deposited into your host wallet whenever you complete calls or receive gifts, which convert into cash payouts.',
      },
      {
        question: 'Is Chill Chat host registration free with Livengage?',
        answer: 'Yes, joining Livengage as a Chill Chat host or Indian sub-agent is 100% free. We never charge joining fees, training fees, or security deposits. Your full host bean balance belongs directly to you.',
      },
      {
        question: 'Can I join Chill Chat if I live outside India?',
        answer: 'If you are located outside India—such as in the Philippines, UAE, Saudi Arabia, or Europe—please register through our dedicated International Chamet Agency page (/chamet-agency), which supports global USD, Payoneer, and USDT payout options.',
      },
      {
        question: 'How many hours should a new Chill Chat host stay active?',
        answer: 'You control your own schedule. Most steady Indian hosts start with 2 to 3 focused hours daily during evening peak traffic windows, which helps build repeat callers without causing fatigue.',
      },
      {
        question: 'What safety protections exist for female creators on Chill Chat?',
        answer: 'Chill Chat provides instant call-end, mute, report, and permanent user-blocking controls alongside automated AI moderation. Livengage also advises hosts to use stage aliases and never disclose personal contact details.',
      },
    ],
    relatedBlogs: [
      { title: 'What Is the Chill Chat (Chamet) App? Uses, Safety & How Hosts Earn', slug: '/blog/what-is-chill-chat-chamet-app', desc: 'Complete overview of Chill Chat features, safety controls, and host earnings.' },
      { title: 'Chamet Is Now Chill Chat: What Hosts Need to Know', slug: '/blog/chamet-is-now-chill-chat-guide', desc: 'Everything Indian hosts need to know about the Chamet to Chill Chat transition.' },
      { title: 'How to Earn on Chill Chat (Chamet): Host Guide 2026', slug: '/blog/how-to-earn-on-chill-chat-chamet', desc: 'Actionable guide to private calls, virtual gifts, and bean conversion.' },
    ],
    video: {
      title: 'Chill Chat (Chamet India) Creator Experience Preview',
      description: 'Overview of live video chat and creator monetization on Chill Chat (Chamet) through Livengage.',
      contentUrl: 'https://api.livengage.com/uploads/Chamet_video_ee1d497658.mp4',
      posterUrl: 'https://api.livengage.com/uploads/Gemini_Generated_Image_jluim4jluim4jlui_f29d4f72ca.png',
    },
    whatsappMessage: 'Hello Livengage! I want to register for Chill Chat (Chamet India) as a Host or Agent.',
  },

  'niki-live-agency': {
    slug: 'niki-live-agency',
    appKey: 'niki',
    displayName: 'Niki Live',
    alternateName: 'Niki Live Streaming App',
    indiaNameNote: 'Niki Live operates globally and across India under the Niki Live name.',
    ogImage: '/og/niki-live-agency.png',
    metaTitle: 'Niki Live Agency – Host Registration & Earnings',
    metaDescription:
      'Become a Niki Live host or agent with Livengage. How Niki Live works, how hosts earn from gifts and calls, Indian payout methods, and free registration.',
    introHeading: 'What Is Niki Live and Why Is It Popular With New Hosts?',
    introParagraphs: [
      'Niki Live is a social live streaming and multi-guest audio/video party app designed around friendly group interaction, interactive room games, and accessible creator milestones. Available across India and international markets under the Niki Live name, the platform has become a preferred starting point for first-time broadcasters who prefer lively group conversations over high-pressure solo broadcasting.',
      'On Niki Live, hosts can go live solo, invite up to multiple co-hosts into voice or video party rooms, compete in community PK matches, and receive animated virtual gifts from engaged audiences. Because the entry milestones are structured for growing creators, beginners often reach their initial payout targets smoothly when paired with consistent daily habits.',
      'Joining Niki Live through Livengage connects your profile with our agency verification workflow, beginner training sessions, audio/camera framing guidance, and reliable weekly payout assistance—with zero registration fees. Compare Niki Live with Vone App and Chill Chat on our Earning Apps page.',
    ],
    whoCanJoinHeading: 'Who Can Join Niki Live Through Livengage?',
    whoCanJoinIntro:
      'Niki Live is ideal for friendly hosts, singers, audio-room moderators, and aspiring sub-agents looking for a welcoming community environment.',
    eligibilityBullets: [
      '18+ Verified Creators: Open to eligible adults with a smartphone and valid identity verification.',
      'Audio & Video Entertainers: Great for both camera-confident video hosts and conversational audio party-room moderators.',
      'Flexible Part-Time Schedule: Suitable for college students, home-based creators, and part-time entertainers streaming 2+ hours daily.',
      'Niki Live Sub-Agents: Team leaders can register a Niki Live sub-agency under Livengage to onboard and support new hosts.',
    ],
    requirementsTable: [
      { category: 'Operating System', android: 'Android 8.0+ (Google Play Store)', ios: 'iOS 13.0+ (Apple App Store)' },
      { category: 'Camera & Mic', android: 'Clear front camera & earphones/mic for party rooms', ios: 'Clear front camera & earphones/mic for party rooms' },
      { category: 'Internet Speed', android: 'Stable Wi-Fi or 4G/5G connection', ios: 'Stable Wi-Fi or 4G/5G connection' },
      { category: 'Verification', android: 'Phone + in-app host face verification', ios: 'Phone + in-app host face verification' },
      { category: 'Payout Setup', android: 'Verified Indian Bank Transfer / UPI / Epay', ios: 'Verified Indian Bank Transfer / UPI / Epay' },
    ],
    stepsHeading: 'Step-by-Step Niki Live Host Registration Guide',
    steps: [
      {
        name: 'Submit Your Free Livengage Application',
        text: 'Apply via our Become a Host form, choose Niki Live as your preferred app, and provide your active WhatsApp number.',
      },
      {
        name: 'Download Niki Live and Set Up Your Host Profile',
        text: 'Install the official Niki Live app, sign up, pick an inviting stage name, and upload a bright, clear portrait picture.',
      },
      {
        name: 'Bind Your Account to the Livengage Agency ID',
        text: 'Enter the official agency code provided by your Livengage coordinator and complete the platform host verification prompt.',
      },
      {
        name: 'Review Room Rules & Beginner Milestones',
        text: 'Join a short orientation call with your Livengage mentor to learn party-room etiquette, audio clarity tips, and gift conversion tracking.',
      },
      {
        name: 'Start Hosting & Receive Weekly Settlements',
        text: 'Stream consistently during active evening hours, participate in community PK rooms, and withdraw verified wallet balances weekly.',
      },
    ],
    earningsHeading: 'How Niki Live Gifts, Beans & Payouts Work',
    earningsParagraphs: [
      'Viewers on Niki Live purchase in-app coins to send virtual gifts during solo streams, multi-seat audio/video party rooms, and scheduled PK battles. Every gift received credits your host wallet with withdrawable points/beans in real time.',
      'Once your verified balance meets the platform withdrawal minimum, settlements are processed on a weekly schedule via Indian bank transfer (IMPS/NEFT), UPI, or supported international wallets such as Epay, depending on your region.',
      'Livengage supports your account at zero upfront cost and takes no deductions from your earned host gifts; agency rewards are structured directly through platform partner tiers.',
    ],
    payoutFacts: [
      { label: 'Monetization Modes', value: 'Solo Video, Multi-Seat Party Rooms, Audio Rooms, PKs' },
      { label: 'Payout Methods', value: 'UPI, Indian Bank Transfer (IMPS/NEFT), Epay' },
      { label: 'Settlement Cycle', value: 'Weekly verified settlement schedule' },
      { label: 'Joining Cost', value: '100% Free registration & onboarding via Livengage' },
    ],
    firstWeekHeading: 'First-Week Tips for Niki Live Beginners',
    firstWeekTips: [
      { title: 'Start With Co-Host Party Rooms', detail: 'If solo streaming feels daunting on day one, co-hosting a multi-seat party room makes conversation effortless and keeps energy high.' },
      { title: 'Use Wired Earphones for Clean Audio', detail: 'In multi-seat rooms, earphones prevent speaker echo and make your voice sound crisp and professional.' },
      { title: 'Prepare Simple Room Themes', detail: 'Run themed sessions—Bollywood trivia, evening music requests, or regional chat nights—so viewers have a reason to stay and gift.' },
      { title: 'Keep a Steady Daily Routine', detail: 'Logging in at the same evening slot each day helps the Niki Live discovery feed recommend your room to active users.' },
      { title: 'Leverage Mentor Check-Ins', detail: 'Ask your Livengage coordinator to review your first 3 broadcasts so you can fine-tune lighting, audio, and viewer greetings quickly.' },
    ],
    faqs: [
      {
        question: 'Is Niki Live good for complete beginners?',
        answer: 'Yes. Niki Live is widely chosen by first-time hosts because its multi-seat audio and video party rooms reduce solo camera pressure while offering structured milestones and community engagement tools.',
      },
      {
        question: 'How do Niki Live hosts earn money?',
        answer: 'Hosts earn virtual gift points from viewers during solo live broadcasts, multi-guest party rooms, and friendly PK events. Accumulated points convert into cash withdrawals once you meet the platform minimum threshold.',
      },
      {
        question: 'How do I complete Niki Live agency registration?',
        answer: 'Fill out the free Become a Host or Become an Agent form on Livengage and select Niki Live. Our coordinator sends your agency binding instructions via WhatsApp and guides you through verification within 24 hours.',
      },
      {
        question: 'How are Niki Live payouts processed in India?',
        answer: 'Verified Indian hosts receive weekly settlements via direct bank transfer (IMPS/NEFT), UPI, or supported digital wallets once they reach the platform withdrawal threshold.',
      },
      {
        question: 'Can I host audio-only party rooms on Niki Live?',
        answer: 'Niki Live offers multi-seat voice party rooms in addition to live video broadcasts. However, completing standard host face verification is still required to keep the platform safe and unlock full host features.',
      },
      {
        question: 'Does Livengage charge any registration fee for Niki Live?',
        answer: 'No. Joining Niki Live as a host or sub-agent through Livengage is 100% free with zero registration charges, deposits, or hidden deductions from your host earnings.',
      },
    ],
    relatedBlogs: [
      { title: 'How to Start Live Streaming and Earn Money in 2026', slug: '/blog/how-to-start-live-streaming-and-earn', desc: 'Complete beginner roadmap from profile setup to your first weekly payout.' },
      { title: 'Live Streaming Camera Setup: 9 Phone-Only Tips', slug: '/blog/live-streaming-camera-setup-tips', desc: 'Simple smartphone lighting and framing adjustments for crisp streams.' },
      { title: 'How to Build a Successful Live Streaming Agency', slug: '/blog/how-to-build-a-live-streaming-agency', desc: 'Learn how sub-agents recruit, train, and support host rosters.' },
    ],
    video: {
      title: 'Niki Live Party Rooms & Host Preview',
      description: 'Preview of Niki Live social broadcasting and interactive party rooms supported by Livengage.',
      contentUrl: 'https://api.livengage.com/uploads/Niki_Live_video_b98e33a61d.mp4',
      posterUrl: 'https://api.livengage.com/uploads/Gemini_Generated_Image_rr644orr644orr64_b3d9f6f68f.png',
    },
    whatsappMessage: 'Hello Livengage! I want to join Niki Live as a Host or Agent.',
  },

  'chamet-agency': {
    slug: 'chamet-agency',
    appKey: 'chill_chat',
    displayName: 'Chamet Agency (Global)',
    alternateName: 'Chamet App',
    indiaNameNote: 'International Chamet program for hosts & sub-agents outside India (Philippines, Middle East, Europe, Americas).',
    ogImage: '/og/chamet-agency.png',
    metaTitle: 'Chamet Agency: International Host & Sub-Agency Program – Livengage',
    metaDescription:
      'Join Livengage as an international Chamet agency host or sub-agent (Philippines, Middle East & global). Chamet agency salary, commission tiers, and USD payouts.',
    crossLinkBanner: {
      label: 'In India?',
      textBefore: 'In India, Chamet officially operates as Chill Chat. Indian creators and agents should see our dedicated ',
      linkText: 'Chill Chat Agency India Page',
      href: '/chill-chat-agency',
      textAfter: ' for native UPI and INR rupee payouts.',
    },
    introHeading: 'What Is a Chamet App Agency for International Hosts & Sub-Agents?',
    introParagraphs: [
      'In India? See our Chill Chat agency page (/chill-chat-agency) for Indian UPI and rupee payouts. For international creators and talent recruiters across the Philippines, UAE, Saudi Arabia, Southeast Asia, Latin America, and Europe, Livengage operates a dedicated global Chamet agency program supporting USD settlements, sub-agency commission structures, and 24/7 multilingual operational mentorship.',
      'Chamet is an international 1-on-1 video chat, random match, and live party streaming network where verified broadcasters earn Beans from global callers and virtual gifts. International hosts who partner with an established Chamet app agency gain structured onboarding, verification guidance, call-rate progression coaching, and direct escalation support if account or payout questions arise.',
      'For entrepreneurs and team builders, the Chamet sub-agency model creates a scalable digital business. Sub-agents recruit, onboard, and coach international hosts through the official Chamet agency dashboard, earning platform-paid commission overrides scaled to their roster’s verified monthly bean volume—without deducting a single cent from host payouts.',
    ],
    whoCanJoinHeading: 'Who Can Join Our Global Chamet Agency Program?',
    whoCanJoinIntro:
      'Our international Chamet program supports both solo broadcasters and multi-country sub-agency leaders outside India.',
    eligibilityBullets: [
      'International Hosts (18+): Creators residing in the Philippines, Middle East (UAE, KSA, Qatar), Southeast Asia, Africa, Europe, or the Americas with valid ID.',
      'Multilingual Communicators: English, Tagalog, Arabic, Spanish, Bahasa, and bilingual hosts experience strong cross-border caller demand.',
      'Sub-Agency Leaders: Experienced recruiters or social media managers ready to build and coach a roster of 5 to 100+ international Chamet hosts.',
      'Zero Upfront Capital: Both host onboarding and sub-agency registration through Livengage are 100% free.',
    ],
    requirementsTable: [
      { category: 'Supported Devices', android: 'Android 8.0+ (Official Google Play Chamet app)', ios: 'iOS 13.0+ (Official Apple App Store Chamet app)' },
      { category: 'Video & Audio', android: 'HD front camera + soft front light & quiet room', ios: 'HD front camera + soft front light & quiet room' },
      { category: 'Connectivity', android: 'Stable Wi-Fi or 4G/5G (10+ Mbps upload)', ios: 'Stable Wi-Fi or 4G/5G (10+ Mbps upload)' },
      { category: 'Identity Verification', android: 'Face verification + valid national ID / passport', ios: 'Face verification + valid national ID / passport' },
      { category: 'Global Payouts', android: 'Payoneer, Epay, GCash (PH), USDT, Bank Wire', ios: 'Payoneer, Epay, GCash (PH), USDT, Bank Wire' },
    ],
    stepsHeading: 'Step-by-Step International Chamet Host & Sub-Agent Registration',
    steps: [
      {
        name: 'Submit Your International Application on Livengage',
        text: 'Apply via our Become a Host or Become an Agent form, select Chamet, enter your country, and provide an active WhatsApp number for direct coordinator outreach.',
      },
      {
        name: 'Receive Your Official Agency Invitation Link',
        text: 'Your Livengage international partner coordinator shares your verified Chamet host or sub-agency invitation link so your profile binds accurately under our master network.',
      },
      {
        name: 'Complete Face Authentication & Profile Setup',
        text: 'Install the official Chamet app, register your account, complete the mandatory face authentication prompt, and set up an appealing portrait photo.',
      },
      {
        name: 'Configure Global Payout Wallet (MetWallet / Epay / Payoneer)',
        text: 'Link your supported international payout method (such as Payoneer, Epay, GCash in the Philippines, or bank transfer) before requesting your first withdrawal.',
      },
      {
        name: 'Activate Dashboard & Launch Weekly Operations',
        text: 'Hosts begin taking global calls and live gifts; sub-agents log into the Chamet agency dashboard to monitor host activity, weekly settlements, and commission tiers.',
      },
    ],
    earningsHeading: 'Chamet Agency Salary, Commission Tiers & Global Payout Timing',
    earningsParagraphs: [
      'Chamet does not pay a fixed flat salary regardless of activity—instead, both host income and Chamet agency salary/commission are performance-based and tied directly to verified Beans earned on the platform. Under Chamet’s standard currency scale, 10,000 Beans equal $1 USD, with hosts able to withdraw once they cross the $10 (100,000 Beans) minimum balance.',
      'For sub-agents, Chamet agency commission is calculated automatically by the platform based on the total 30-day revenue generated by your active host roster (and sub-agents beneath you). Official platform commission tiers typically start around 5% for small starter rosters and scale upward (up to 15%–20%+ at high-volume agency tiers) as your team’s monthly revenue grows.',
      'International settlements are processed weekly via supported global wallets including Payoneer, Epay, GCash (for Philippines hosts), USDT, and international wire transfers, depending on local availability. Agency commissions are funded by the platform and are never subtracted from host earnings.',
    ],
    payoutFacts: [
      { label: 'Global Bean Baseline', value: '10,000 Beans = $1 USD (minimum cashout $10 / 100k Beans)' },
      { label: 'Sub-Agency Commission', value: 'Tiered platform overrides (scales with 30-day roster volume)' },
      { label: 'Global Payout Rails', value: 'Payoneer, Epay, GCash (PH), USDT, Bank Wire' },
      { label: 'Settlement Cadence', value: 'Weekly verified settlement cycle' },
      { label: 'Registration Cost', value: '100% Free for both international hosts and sub-agents' },
    ],
    firstWeekHeading: 'First-Week Playbook for International Chamet Hosts & Sub-Agents',
    firstWeekTips: [
      { title: 'Align With Cross-Timezone Peak Hours', detail: 'Target overlapping Gulf (GST), European (CET), and Asian evening traffic windows to maximize incoming 1-on-1 call volume.' },
      { title: 'Keep Call Acceptance Rate High', detail: 'Answering incoming calls promptly improves your algorithmic visibility in Chamet’s match queue during your crucial first 7 days.' },
      { title: 'Sub-Agents: Coach Your First 5 Hosts Closely', detail: 'Active onboarding in Week 1—checking each host’s lighting, face KYC, and payout wallet—dramatically improves host retention.' },
      { title: 'Audit Dashboard Metrics Every 48 Hours', detail: 'Sub-agents should review active hours and bean trends inside the Chamet agency dashboard regularly to spot technical blockers early.' },
      { title: 'Maintain Strict Platform Compliance', detail: 'Never share account logins, never recruit under-18 users, and keep all host interactions aligned with Chamet community standards.' },
    ],
    faqs: [
      {
        question: 'What is the difference between Chamet Agency and Chill Chat Agency?',
        answer: 'Chamet is the global application used in the Philippines, Middle East, Europe, and worldwide, whereas Chill Chat is the localized India edition of the same network. Indian hosts should register via our Chill Chat Agency page for UPI payouts.',
      },
      {
        question: 'How does Chamet agency salary and commission work?',
        answer: 'Chamet agencies earn tiered commission overrides calculated on the total verified revenue generated by their recruited hosts over a rolling 30-day window. Commission percentages rise as team volume grows and are paid by the platform without reducing host earnings.',
      },
      {
        question: 'What payout methods are available for international Chamet hosts?',
        answer: 'International hosts and sub-agents withdraw weekly via supported global wallets including Payoneer, Epay, GCash (in the Philippines), USDT, or bank transfer depending on country support inside the wallet.',
      },
      {
        question: 'How do I access the Chamet agency dashboard?',
        answer: 'After registering as a verified sub-agent through Livengage, you receive your official agency invitation and login workflow. You authenticate using your registered phone number or agency ID and verification code—never share passwords with third parties.',
      },
      {
        question: 'Can sub-agents in the Philippines or UAE recruit hosts globally?',
        answer: 'Yes. Once your Chamet sub-agency account is active under Livengage, you can recruit eligible 18+ hosts across multiple supported countries and monitor their performance from one unified agency portal.',
      },
      {
        question: 'Is there any fee to open a Chamet sub-agency with Livengage?',
        answer: 'No. Opening a Chamet sub-agency or registering as an international host with Livengage is 100% free. Never pay third parties claiming to sell Chamet agency panels or login credentials.',
      },
      {
        question: 'What happens if a host has a payment or verification issue?',
        answer: 'Livengage provides 24/7 WhatsApp operational support to help hosts and sub-agents troubleshoot KYC verification, wallet binding, and settlement queries promptly.',
      },
    ],
    relatedBlogs: [
      { title: 'Chamet Agency Salary and Commission Explained', slug: '/blog/chamet-agency-salary-and-commission', desc: 'Detailed breakdown of how Chamet agency commission tiers and overrides work.' },
      { title: 'How to Use the Chamet Agency Dashboard (Step by Step)', slug: '/blog/how-to-use-chamet-agency-dashboard', desc: 'Safe step-by-step walkthrough of dashboard setup, host binding, and reporting.' },
      { title: 'Chamet Is Now Chill Chat: What Hosts Need to Know', slug: '/blog/chamet-is-now-chill-chat-guide', desc: 'Regional naming guide for Indian vs international creators.' },
    ],
    video: {
      title: 'Chamet International Host & Agency Overview',
      description: 'Preview of Chamet global video chat and international agency onboarding through Livengage.',
      contentUrl: 'https://api.livengage.com/uploads/Chamet_video_ee1d497658.mp4',
      posterUrl: 'https://api.livengage.com/uploads/Gemini_Generated_Image_jluim4jluim4jlui_f29d4f72ca.png',
    },
    whatsappMessage: 'Hello Livengage! I am interested in the International Chamet Agency program (Host / Sub-Agent).',
  },

  'bigo-live-agency': {
    slug: 'bigo-live-agency',
    appKey: 'bigo',
    displayName: 'Bigo Live Agency',
    alternateName: 'Bigo Live',
    indiaNameNote: 'Global Bigo Live official host contract & agency family program for eligible regions.',
    ogImage: '/og/bigo-live-agency.png',
    metaTitle: 'Bigo Live Agency: Host Registration & Contracts – Livengage',
    metaDescription:
      'Join Livengage as a Bigo Live host or sub-agent. Learn how Bigo Live agency contracts, Family IDs, bean targets, PK battles, and payouts work. Free registration.',
    introHeading: 'What Is a Bigo Live Agency and How Do Official Host Contracts Work?',
    introParagraphs: [
      'Bigo Live is one of the world’s largest multi-category live streaming networks, featuring talent showcases, music performances, talk shows, gaming streams, and multi-guest live rooms across more than 150 countries. While anyone can download Bigo Live and broadcast casually, joining through a verified Bigo Live agency like Livengage unlocks structured official host auditions, Family ID membership, monthly bean target programs, and scheduled agency PK tournaments.',
      'Independent streamers on Bigo Live rely purely on occasional viewer gifts without structured monthly bonus tiers or dedicated mediation support. By contrast, contracted agency hosts work toward defined monthly streaming hours and bean goals that can qualify them for official platform tier rewards alongside their earned gift beans.',
      'Livengage guides aspiring Bigo Live hosts and talent recruiters through eligibility checks, audition preparation, lighting and audio coaching, and transparent payout onboarding—with zero registration fees. Want to compare Bigo Live against Vone App, Chill Chat, and Niki Live? Explore our Earning Apps comparison guide.',
    ],
    whoCanJoinHeading: 'Who Can Join Bigo Live as an Official Host or Recruiter?',
    whoCanJoinIntro:
      'Bigo Live prioritizes consistent entertainers and charismatic hosts who can maintain a structured monthly streaming schedule.',
    eligibilityBullets: [
      'Eligible Regions & Age (18+): Open to verified adult broadcasters in regions where Bigo Live officially operates, with valid government ID.',
      'Talent & Personality: Singers, musicians, dancers, lifestyle talk-show hosts, comedians, and engaging conversationalists perform strongest.',
      'Monthly Commitment: Official host contracts typically require streaming 30+ hours across 15+ valid days each month to remain eligible for monthly tier bonuses.',
      'Bigo Live Recruiters & Sub-Agents: Talent managers with access to entertainers and performers can partner with Livengage to scout and audition new Bigo hosts.',
    ],
    requirementsTable: [
      { category: 'Operating System', android: 'Android 8.0+ (Official Google Play Bigo Live)', ios: 'iOS 13.0+ (Official Apple App Store Bigo Live)' },
      { category: 'Production Setup', android: 'HD front camera, ring light, clear backdrop', ios: 'HD front camera, ring light, clear backdrop' },
      { category: 'Internet Speed', android: 'High-speed Wi-Fi or 5G (15+ Mbps recommended)', ios: 'High-speed Wi-Fi or 5G (15+ Mbps recommended)' },
      { category: 'Audition Process', android: 'Short agency audition video + valid ID verification', ios: 'Short agency audition video + valid ID verification' },
      { category: 'Payout Channels', android: 'In-app Bigo Wallet, Payoneer, Bank Transfer', ios: 'In-app Bigo Wallet, Payoneer, Bank Transfer' },
    ],
    stepsHeading: 'Step-by-Step Bigo Live Agency Registration Process',
    steps: [
      {
        name: 'Submit Your Bigo Live Host or Agent Inquiry',
        text: 'Apply through the Livengage Become a Host or Become an Agent form, select Bigo Live, and share your active WhatsApp number and region.',
      },
      {
        name: 'Eligibility Check & Audition Preparation',
        text: 'Your Livengage coordinator confirms regional availability, shares our short audition checklist (lighting, framing, 1-minute intro), and reviews your Bigo ID.',
      },
      {
        name: 'Complete Official Host Audition & Contract Review',
        text: 'Participate in the scheduled agency audition window and review the official monthly hour and bean target requirements transparently before signing.',
      },
      {
        name: 'Join Your Agency Family ID & PK Schedule',
        text: 'Once approved, link to the assigned Family ID so you receive official PK battle invitations, room raids, and community cross-promotion.',
      },
      {
        name: 'Track Monthly Quotas & Cash Out Beans',
        text: 'Monitor your live hours, valid days, and accumulated beans inside Bigo Creator Center and withdraw verified earnings through your supported payout channel.',
      },
    ],
    earningsHeading: 'How Bigo Live Beans, Monthly Targets & Payouts Work',
    earningsParagraphs: [
      'On Bigo Live, viewers buy Diamonds to send animated gifts during live streams and PK battles. Hosts receive Beans in their Bigo wallet. Under Bigo Live’s long-standing public conversion baseline, 210 Beans equal $1 USD.',
      'Official contracted hosts earn from two streams: direct gift beans received from viewers, plus eligibility for monthly target bonuses when both required live streaming hours and monthly bean tiers are achieved within the calendar month. Requirements and bonus tables vary by country and contract tier and are confirmed prior to activation.',
      'Payouts are withdrawn directly through the Bigo Live in-app wallet via Payoneer or bank transfer (or localized agency settlement rails where applicable). Livengage never charges upfront audition or agency fees.',
    ],
    payoutFacts: [
      { label: 'Bigo Bean Conversion', value: '210 Beans = $1 USD (standard platform baseline)' },
      { label: 'Monthly Activity Target', value: 'Typically 30+ hours across 15+ valid streaming days' },
      { label: 'Payout Channels', value: 'Bigo In-App Wallet, Payoneer, Bank Transfer' },
      { label: 'Contract Support', value: 'Family ID, official PK scheduling & account mediation' },
      { label: 'Agency Joining Cost', value: '100% Free audition coaching & onboarding via Livengage' },
    ],
    firstWeekHeading: 'First-Week Tips for New Bigo Live Agency Hosts',
    firstWeekTips: [
      { title: 'Treat Your First Month Like a TV Show', detail: 'Post a clear weekly broadcast schedule in your Bigo bio so fans know when your music, Q&A, or PK shows go live.' },
      { title: 'Never Miss Minimum Valid-Day Rules', detail: 'Check what counts as a valid streaming day (typically 30–60+ uninterrupted minutes) early so every session counts toward monthly targets.' },
      { title: 'Engage Actively With Your Family Room', detail: 'Supporting fellow family hosts builds genuine friendships and reciprocal room visits when you host your own PK battles.' },
      { title: 'Upgrade Audio & Backdrop Early', detail: 'Bigo Live viewers reward higher production polish—a tidy backdrop, steady tripod, and crisp microphone noticeably lift watch time.' },
      { title: 'Follow Community Guidelines Strictly', detail: 'Avoid copyright music issues, unsafe stunts, or unapproved third-party links to protect your host standing and monthly bonus eligibility.' },
    ],
    faqs: [
      {
        question: 'Why join Bigo Live through an agency instead of going solo?',
        answer: 'Joining through a verified agency like Livengage gives you official host audition access, Family ID support, monthly target bonus eligibility, organized PK matchmaking, and experienced mediation if technical or account questions occur.',
      },
      {
        question: 'How many Bigo Live beans equal $1 USD?',
        answer: 'Under Bigo Live’s standard conversion rate, 210 Beans equal $1 USD. Minimum cashout thresholds and transaction fees depend on the payout method selected inside your Bigo wallet.',
      },
      {
        question: 'What are the minimum hours required for an official Bigo Live host?',
        answer: 'While exact contract tiers vary by country, most official Bigo Live host agreements require at least 30 hours of live broadcasting spread across 15 or more valid days per calendar month.',
      },
      {
        question: 'Is Bigo Live available in India right now?',
        answer: 'Platform availability varies by regional regulations. Creators in India should explore our fully compliant Indian streaming partners—Vone App (Poppo Live), Chill Chat (Chamet), and Niki Live—for uninterrupted UPI and Indian bank payouts.',
      },
      {
        question: 'Can I become a Bigo Live sub-agent or recruiter with Livengage?',
        answer: 'Yes. Recruiters who scout talented entertainers in supported regions can apply through our Become an Agent page to partner with Livengage and earn platform-aligned agency rewards.',
      },
      {
        question: 'Does Livengage charge for Bigo Live auditions or Family IDs?',
        answer: 'No. Audition coaching, contract guidance, and onboarding through Livengage are 100% free. Never pay anyone asking for upfront fees to join a Bigo Live agency.',
      },
    ],
    relatedBlogs: [
      { title: 'Live Streaming Camera Setup: 9 Phone-Only Tips', slug: '/blog/live-streaming-camera-setup-tips', desc: 'Upgrade your smartphone broadcast quality for auditions and PK battles.' },
      { title: 'How to Start Live Streaming and Earn Money in 2026', slug: '/blog/how-to-start-live-streaming-and-earn', desc: 'Essential beginner roadmap for building your first loyal live audience.' },
      { title: 'How to Build a Successful Live Streaming Agency', slug: '/blog/how-to-build-a-live-streaming-agency', desc: 'Learn how to scout, train, and retain high-performing live hosts.' },
    ],
    video: {
      title: 'Bigo Live Agency Host Onboarding & Streaming Showcase',
      description: 'Overview of live broadcasting, Family ID onboarding, and host coaching supported by Livengage.',
      contentUrl: 'https://api.livengage.com/uploads/Poppo_Live_Video_8251861183.mp4',
      posterUrl: 'https://www.livengage.com/og/bigo-live-agency.png',
    },
    whatsappMessage: 'Hello Livengage! I want to inquire about Bigo Live Agency host contracts or sub-agency partnership.',
  },
  'livestream-agency': {
    slug: 'livestream-agency',
    appKey: 'livestream',
    displayName: 'Livestream',
    alternateName: 'Livestream App India',
    indiaNameNote: 'Official Livestream Agency Program India · UPI & Bank Payouts',
    ogImage: '/og-image.png',
    metaTitle: 'Livestream App Agency & Host Registration India – Livengage',
    metaDescription:
      'Livestream App par official Agent ya Host banein Livengage ke saath. Free agency code, Hinglish onboarding support, aur har hafte UPI/Bank commission payouts.',
    introHeading: 'Become a Livestream Agent or Host in India',
    introParagraphs: [
      'Free mein agency shuru karo, hum training aur support denge. Livengage ke saath aap Livestream app par apni sub-agency khol sakte hain aur apni team ke hosts ki kamai par har hafte UPI ya bank transfer mein commission pa sakte hain.',
      'Hosts jodo, unhe guide karo, aur har mahine kamao. Jitne zyada active hosts aapki agency mein honge, utna zyada commission (10%–20%) aap unlock karenge.',
    ],
    whoCanJoinHeading: 'Kaun Livestream Agency Join Kar Sakta Hai?',
    whoCanJoinIntro:
      'India mein 18+ aspiring agency managers, influencers, aur creators bina kisi joining fee ke shuru kar sakte hain.',
    eligibilityBullets: [
      'Valid smartphone (Android ya iOS) aur stable 4G/5G/Wi-Fi internet connection.',
      '18+ age requirement with active Indian Bank account ya UPI ID.',
      'Hosts jodne aur unhe guide karne ki leadership capability (koi prior experience zaroori nahi).',
      'Zero joining fee — Livengage registration 100% free hai.',
    ],
    requirementsTable: [
      { category: 'Operating System', android: 'Android 9.0+', ios: 'iOS 13.0+' },
      { category: 'Internet Speed', android: '10+ Mbps 4G/5G/Wi-Fi', ios: '10+ Mbps 4G/5G/Wi-Fi' },
      { category: 'Payout Method', android: 'UPI / Indian Bank', ios: 'UPI / Indian Bank' },
      { category: 'Joining Fee', android: '₹0 (100% Free)', ios: '₹0 (100% Free)' },
    ],
    stepsHeading: 'Livestream Agency Kaise Shuru Karein (5 Steps)',
    steps: [
      { name: 'Apply Online (Free)', text: 'Upar diya gaya form bharein — Livestream App already selected milega.' },
      { name: 'WhatsApp Call & Guidance', text: '24 ghante ke andar hamare agency coordinator aapko WhatsApp par call karenge.' },
      { name: 'Agency Code & Dashboard', text: 'Aapko official agency code aur real-time team tracking dashboard access milega.' },
      { name: 'Hosts Jodo', text: 'Apne shehar aur social media se hosts jodein — hum aapko Hinglish training guide denge.' },
      { name: 'Weekly Payout', text: 'Har hafte apni team ke active hosts ki kamai par commission seedha UPI/Bank mein paayein.' },
    ],
    earningsHeading: 'Livestream Commission & Weekly Payout Structure',
    earningsParagraphs: [
      'Jitne zyada active hosts, utna zyada commission (10%–20%). Apni team ke hosts ki kamai par commission kamao – har hafte UPI/Bank mein bina kisi hidden deduction ke.',
      'Shuruaati agents ki kamai team size aur host activity par depend karti hai. Hamari WhatsApp team aapko har stage par sahi guidance aur training deti hai.',
    ],
    payoutFacts: [
      { label: 'Joining Fee', value: '₹0 (100% Free)' },
      { label: 'Commission Tier', value: '10%–20% (team activity par)' },
      { label: 'Settlement Cycle', value: 'Har Hafte (Weekly UPI / Bank)' },
      { label: 'Support', value: '24/7 Hindi & Hinglish WhatsApp' },
    ],
    firstWeekHeading: 'New Livestream Agents ke liye First-Week Tips',
    firstWeekTips: [
      { title: 'Regular Active Hosts Par Focus Karein', detail: 'Rozana stream karne wale consistent hosts aapki agency ko steady growth dete hain.' },
      { title: 'Simple Hinglish Checklist Share Karein', detail: 'Naye hosts ko audio, lighting aur profile setup ka 5-minute guide dekar pehle din se ready rakhein.' },
      { title: 'WhatsApp Broadcast Group Banayein', detail: 'Daily platform events aur PK challenges ki update apne hosts ko ek group mein bhejein.' },
      { title: 'Weekly Tracking Check Karein', detail: 'Agency dashboard par har host ke valid hours check karke unhe guide karte rahein.' },
    ],
    faqs: [
      {
        question: 'Livestream agency join karne ki koi fees hai kya?',
        answer: 'Nahi. Livengage ke through Livestream agency aur host onboarding 100% free hai. Kabhi kisi ko advance payment na karein.',
      },
      {
        question: 'Agent bankar kitna commission milta hai?',
        answer: 'Shuruaati agents ki kamai team size aur host activity par depend karti hai. Aap 10%–20% tak commission tier achieve kar sakte hain.',
      },
      {
        question: 'Payout UPI ya bank account mein kaise aata hai?',
        answer: 'Har week cycle ke baad qualified balance seedha aapke registered Indian Bank account ya UPI ID mein transfer hota hai.',
      },
      {
        question: 'Kya bina experience ke Agent ban sakte hain?',
        answer: 'Haan. Hum aapko free mein agency shuru karna sikhate hain — training, posters aur host recruitment tips sab WhatsApp par milte hain.',
      },
    ],
    relatedBlogs: [
      { title: 'How to Build a Successful Live Streaming Agency', slug: '/blog/how-to-build-a-live-streaming-agency', desc: 'Step-by-step guide for scouting and mentoring active hosts.' },
      { title: 'Live Streaming Camera Setup: 9 Phone-Only Tips', slug: '/blog/live-streaming-camera-setup-tips', desc: 'Simple smartphone lighting and framing upgrades for hosts.' },
      { title: 'How to Start Live Streaming and Earn Money in 2026', slug: '/blog/how-to-start-live-streaming-and-earn', desc: 'Beginner playbook for creators joining live streaming apps.' },
    ],
    whatsappMessage: 'Hello Livengage! Mujhe Livestream App par Agent/Host registration ke baare mein jaankari chahiye.',
  },
};
