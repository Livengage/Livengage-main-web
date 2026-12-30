import type { LocalizedText } from '@/lib/partner-apps-config';

export interface LegalSection {
  heading: LocalizedText;
  paragraphs: LocalizedText[];
  bullets?: LocalizedText[];
}

export interface LegalPageContent {
  slug: string;
  badge: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  lastUpdated: LocalizedText;
  ownerApprovalNote?: LocalizedText;
  sections: LegalSection[];
}

export const LEGAL_PAGES: Record<
  'disclaimer' | 'cookie-policy' | 'agent-guidelines' | 'host-guidelines',
  LegalPageContent
> = {
  disclaimer: {
    slug: 'disclaimer',
    badge: { en: 'Legal & Transparency', hi: 'कानूनी और पारदर्शिता' },
    title: { en: 'Disclaimer & Zero-Fee Disclosure', hi: 'अस्वीकरण और शून्य-शुल्क प्रकटीकरण' },
    subtitle: {
      en: 'Clear disclosures on independent agency status, platform-controlled earnings, trademark ownership, and zero upfront fees.',
      hi: 'स्वतंत्र एजेंसी स्थिति, प्लेटफॉर्म-नियंत्रित कमाई, ट्रेडमार्क स्वामित्व और शून्य अग्रिम शुल्क पर स्पष्ट जानकारी।',
    },
    lastUpdated: { en: 'Updated December 2026', hi: 'अपडेट: दिसंबर 2026' },
    ownerApprovalNote: {
      en: 'Business Owner Review Notice: Registered legal entity name and governing jurisdiction clause should be confirmed by Livengage management prior to final legal sign-off.',
      hi: 'व्यावसायिक समीक्षा सूचना: अंतिम कानूनी अनुमोदन से पहले Livengage प्रबंधन द्वारा पंजीकृत कंपनी नाम और न्यायिक क्षेत्राधिकार की पुष्टि की जानी चाहिए।',
    },
    sections: [
      {
        heading: { en: '1. Independent Agency Status', hi: '1. स्वतंत्र एजेंसी की स्थिति' },
        paragraphs: [
          {
            en: 'Livengage operates as an independent live-streaming talent recruitment and agency support network. Partner applications referenced on this website — including Chamet (Chill Chat), NIKI Live, Vone App, Crush Live, and Takka — are owned and operated by their respective independent technology publishers.',
            hi: 'Livengage एक स्वतंत्र लाइव-स्ट्रीमिंग टैलेंट रिक्रूटमेंट और एजेंसी सपोर्ट नेटवर्क के रूप में कार्य करता है। वेबसाइट पर उल्लिखित पार्टनर ऐप्स (Chamet, NIKI Live, Vone App, Crush Live, Takka) उनके संबंधित स्वतंत्र प्रकाशकों के स्वामित्व में हैं।',
          },
          {
            en: 'All official application names, logos, and trademarks belong to their respective owners and are displayed strictly to identify supported live-streaming ecosystems.',
            hi: 'सभी आधिकारिक ऐप नाम, लोगो और ट्रेडमार्क उनके संबंधित स्वामियों की संपत्ति हैं और केवल समर्थित प्लेटफॉर्म्स की पहचान हेतु प्रदर्शित हैं।',
          },
        ],
      },
      {
        heading: { en: '2. No Guaranteed Income or Fixed Salary', hi: '2. कोई गारंटीकृत आय या निश्चित वेतन नहीं' },
        paragraphs: [
          {
            en: 'Livengage does not promise or guarantee fixed salaries, specific monthly earnings, or guaranteed agency commissions. All host payouts and agency commission slabs are determined, calculated, and settled directly by the respective live-streaming platforms according to their active in-app policies.',
            hi: 'Livengage किसी निश्चित वेतन, मासिक आय या गारंटीकृत एजेंसी कमीशन का वादा नहीं करता। सभी होस्ट पेआउट और एजेंसी कमीशन स्लैब संबंधित लाइव स्ट्रीमिंग प्लेटफॉर्म द्वारा उनके सक्रिय नियमों के अनुसार तय और भुगतान किए जाते हैं।',
          },
        ],
      },
      {
        heading: { en: '3. Zero Joining Fees & Refund / Cancellation Applicability', hi: '3. शून्य जॉइनिंग शुल्क और रिफंड नीति की प्रयोज्यता' },
        paragraphs: [
          {
            en: 'Registering as an agent or host through Livengage is 100% free. Livengage does not collect registration deposits, onboarding charges, franchise fees, or software subscriptions from hosts or sub-agents. Because Livengage does not charge payments for registration, paid refund or cancellation transactions do not apply to Livengage onboarding.',
            hi: 'Livengage के माध्यम से एजेंट या होस्ट बनना 100% मुफ्त है। Livengage कोई रजिस्ट्रेशन डिपॉजिट, फ्रैंचाइज़ी शुल्क या सब्सक्रिप्शन नहीं लेता। चूंकि हम पंजीकरण हेतु कोई शुल्क नहीं लेते, इसलिए पेड रिफंड या कैंसिलेशन लेनदेन लागू नहीं होते।',
          },
          {
            en: 'Any optional in-app virtual coin recharges or user purchases made inside third-party apps are governed exclusively by those apps’ own payment and refund policies (such as Google Play or Apple App Store terms).',
            hi: 'थर्ड-पार्टी ऐप्स के भीतर किए गए किसी भी वर्चुअल कॉइन रिचार्ज या खरीदारी पर केवल उस ऐप व Google Play / Apple App Store की रिफंड नीति लागू होती है।',
          },
        ],
      },
      {
        heading: { en: '4. Policy Accuracy & Third-Party Changes', hi: '4. नीति सटीकता और थर्ड-पार्टी परिवर्तन' },
        paragraphs: [
          {
            en: 'While Livengage publishes verified policy guides sourced directly from official platform documentation, partner apps may revise commission slabs, task thresholds, or regional rules without prior notice. Always verify current live rules inside your official app dashboard.',
            hi: 'यद्यपि Livengage आधिकारिक दस्तावेज़ों से सत्यापित नीति गाइड प्रकाशित करता है, पार्टनर ऐप्स बिना पूर्व सूचना के कमीशन स्लैब या नियम बदल सकते हैं। हमेशा अपने आधिकारिक ऐप डैशबोर्ड में ताज़ा नियम जांचें।',
          },
        ],
      },
    ],
  },

  'cookie-policy': {
    slug: 'cookie-policy',
    badge: { en: 'Privacy & Storage', hi: 'गोपनीयता और स्टोरेज' },
    title: { en: 'Cookie & Local Preference Policy', hi: 'कुकी और स्थानीय प्राथमिकता नीति' },
    subtitle: {
      en: 'How Livengage uses cookies and browser storage to preserve your language, theme, and website analytics.',
      hi: 'Livengage आपकी भाषा, थीम और वेबसाइट एनालिटिक्स को सहेजने के लिए कुकीज़ और ब्राउज़र स्टोरेज का उपयोग कैसे करता है।',
    },
    lastUpdated: { en: 'Updated December 2026', hi: 'अपडेट: दिसंबर 2026' },
    ownerApprovalNote: {
      en: 'Business Owner Review Notice: Confirm regional consent banner requirements (e.g., DPDP Act India / GDPR) with legal counsel before finalizing.',
      hi: 'व्यावसायिक समीक्षा सूचना: अंतिम प्रकाशन से पहले कानूनी सलाहकार के साथ क्षेत्रीय सहमति आवश्यकताओं की पुष्टि करें।',
    },
    sections: [
      {
        heading: { en: '1. Essential Preferences & Functional Storage', hi: '1. आवश्यक प्राथमिकताएं और फंक्शनल स्टोरेज' },
        paragraphs: [
          {
            en: 'Livengage stores lightweight browser preferences (cookies and localStorage) strictly to deliver a consistent bilingual and visual experience across pages:',
            hi: 'Livengage सभी पेजों पर आपकी चुनी गई भाषा और थीम बनाए रखने के लिए हल्के ब्राउज़र स्टोरेज (कुकीज़ और localStorage) का उपयोग करता है:',
          },
        ],
        bullets: [
          { en: 'Language preference cookie/storage (English or Hindi) so your selected language persists across reloads and navigation without flickering.', hi: 'भाषा प्राथमिकता (अंग्रेजी या हिंदी) ताकि पेज रिफ्रेश या नेविगेशन पर आपकी भाषा बनी रहे।' },
          { en: 'Color theme preference (Light or Dark mode) chosen via the header toggle.', hi: 'कलर थीम प्राथमिकता (लाइट या डार्क मोड)।' },
        ],
      },
      {
        heading: { en: '2. Analytics & Conversion Measurement', hi: '2. एनालिटिक्स और कन्वर्ज़न मापन' },
        paragraphs: [
          {
            en: 'We use Google Analytics 4 (GA4), Google Tag Manager (GTM), and Meta Pixel to measure page performance, understand which partner application guides help visitors most, and track registration, download, and policy clicks without collecting sensitive banking passwords or OTPs.',
            hi: 'हम वेबसाइट प्रदर्शन और उपयोगी ऐप गाइड्स को समझने के लिए Google Analytics 4 (GA4), Google Tag Manager (GTM) और Meta Pixel का उपयोग करते हैं। हम कभी बैंकिंग पासवर्ड या OTP एकत्र नहीं करते।',
          },
        ],
      },
      {
        heading: { en: '3. Managing Your Cookie Settings', hi: '3. कुकी सेटिंग्स प्रबंधित करना' },
        paragraphs: [
          {
            en: 'You can clear or block cookies anytime through your browser settings. Note that disabling local storage or cookies may reset your English/Hindi language selection on subsequent visits.',
            hi: 'आप अपने ब्राउज़र की सेटिंग्स से कभी भी कुकीज़ हटा या ब्लॉक कर सकते हैं। ध्यान दें कि कुकीज़ बंद करने पर आपकी अंग्रेजी/हिंदी भाषा प्राथमिकता रीसेट हो सकती है।',
          },
        ],
      },
    ],
  },

  'agent-guidelines': {
    slug: 'agent-guidelines',
    badge: { en: 'Partner Compliance', hi: 'पार्टनर अनुपालन' },
    title: { en: 'Livengage Official Agent Guidelines', hi: 'Livengage आधिकारिक एजेंट दिशानिर्देश' },
    subtitle: {
      en: 'Core ethical, recruitment, compliance, and operational standards for every sub-agent partnering with Livengage.',
      hi: 'Livengage के साथ जुड़ने वाले प्रत्येक सब-एजेंट के लिए नैतिक, रिक्रूटमेंट और अनुपालन मानक।',
    },
    lastUpdated: { en: 'Updated December 2026', hi: 'अपडेट: दिसंबर 2026' },
    sections: [
      {
        heading: { en: '1. Zero-Fee Recruitment & Honest Communication', hi: '1. शून्य-शुल्क रिक्रूटमेंट और ईमानदार संवाद' },
        paragraphs: [
          {
            en: 'Every agent operating under Livengage must uphold completely transparent and fee-free creator onboarding:',
            hi: 'Livengage के अंतर्गत कार्य करने वाले प्रत्येक एजेंट को पूर्ण पारदर्शिता और मुफ्त ऑनबोर्डिंग का पालन करना अनिवार्य है:',
          },
        ],
        bullets: [
          { en: 'Never charge hosts or sub-agents any registration fee, KYC fee, deposit, or coaching fee.', hi: 'होस्ट्स या सब-एजेंट्स से कभी कोई रजिस्ट्रेशन, KYC या ट्रेनिंग शुल्क न लें।' },
          { en: 'Never deduct money or demand personal cuts from a host’s platform earnings. Agency commission is paid separately by the platform.', hi: 'होस्ट की कमाई से कभी कोई हिस्सा न काटें। एजेंसी कमीशन प्लेटफॉर्म द्वारा अलग से दिया जाता है।' },
          { en: 'Never advertise fake fixed salaries or guaranteed overnight income claims when recruiting.', hi: 'रिक्रूटमेंट के समय कभी झूठे निश्चित वेतन या गारंटीकृत आय के दावे न करें।' },
        ],
      },
      {
        heading: { en: '2. Strict Anti-Poaching & Multi-App Integrity', hi: '2. सख्त एंटी-पोचिंग और प्लेटफॉर्म नियम' },
        paragraphs: [
          {
            en: 'Partner platforms enforce severe penalties — including fines, withheld commissions, and permanent agency termination — for poaching bound creators.',
            hi: 'पार्टनर प्लेटफॉर्म्स पहले से जुड़े होस्ट्स को दूसरी एजेंसी में खींचने पर जुर्माना, कमीशन रोकने और एजेंसी बंद करने जैसी कड़ी कार्रवाई करते हैं।',
          },
        ],
        bullets: [
          { en: 'Do not recruit hosts who are already actively bound to another agency on the same app.', hi: 'उसी ऐप पर किसी अन्य एजेंसी से जुड़े सक्रिय होस्ट को अपने रोस्टर में न जोड़ें।' },
          { en: 'Do not promote rival live-streaming apps inside an active platform’s chat or broadcast rooms.', hi: 'किसी सक्रिय ऐप के चैट या लाइव रूम में प्रतिस्पर्धी ऐप्स का प्रचार न करें।' },
          { en: 'Verify every recruited creator is 18+ and passes genuine self-completed face verification.', hi: 'सुनिश्चित करें कि प्रत्येक होस्ट 18+ हो और स्वयं अपना फेस वेरिफिकेशन पूरा करे।' },
        ],
      },
      {
        heading: { en: '3. Active Roster Mentorship & Account Security', hi: '3. सक्रिय टीम मार्गदर्शन और अकाउंट सुरक्षा' },
        paragraphs: [
          {
            en: 'Successful agencies coach hosts during their critical first 7 days (lighting, cover photo compliance, greeting habits) and protect login credentials.',
            hi: 'सफल एजेंसियां पहले 7 दिनों में होस्ट्स को लाइटिंग, कवर फोटो और नियमों का मार्गदर्शन देती हैं तथा लॉगिन विवरण सुरक्षित रखती हैं।',
          },
        ],
        bullets: [
          { en: 'Never buy, sell, or share agency dashboard login passwords or SMS OTPs.', hi: 'कभी भी एजेंसी डैशबोर्ड पासवर्ड या SMS OTP न खरीदें, न बेचें और न साझा करें।' },
          { en: 'Keep your payout wallet details accurate and match your verified identity.', hi: 'अपना पेआउट वॉलेट विवरण सटीक रखें और अपनी सत्यापित पहचान से मेल खाए।' },
        ],
      },
    ],
  },

  'host-guidelines': {
    slug: 'host-guidelines',
    badge: { en: 'Creator Safety & Standards', hi: 'क्रिएटर सुरक्षा एवं मानक' },
    title: { en: 'Livengage Official Host Guidelines', hi: 'Livengage आधिकारिक होस्ट दिशानिर्देश' },
    subtitle: {
      en: 'Essential safety, privacy, face verification, and broadcast quality rules for creators across all partner apps.',
      hi: 'सभी पार्टनर ऐप्स पर क्रिएटर्स के लिए आवश्यक सुरक्षा, गोपनीयता, फेस वेरिफिकेशन और ब्रॉडकास्ट मानक।',
    },
    lastUpdated: { en: 'Updated December 2026', hi: 'अपडेट: दिसंबर 2026' },
    sections: [
      {
        heading: { en: '1. Age, Identity & Single-Account Policy', hi: '1. आयु, पहचान और एकल-अकाउंट नीति' },
        paragraphs: [
          {
            en: 'All partner live-streaming platforms enforce strict identity rules to protect creators and maintain clean payouts:',
            hi: 'सभी पार्टनर लाइव स्ट्रीमिंग ऐप्स क्रिएटर्स की सुरक्षा और सही पेआउट के लिए सख्त पहचान नियमों का पालन करते हैं:',
          },
        ],
        bullets: [
          { en: 'Strict 18+ rule: minors may never create host accounts or appear on camera during live broadcasts.', hi: 'सख्त 18+ नियम: नाबालिग कभी होस्ट अकाउंट नहीं बना सकते और न ही लाइव कैमरे में आ सकते हैं।' },
          { en: 'One person, one face-verified account. Allowing another person to complete face verification or stream on your ID results in permanent bans.', hi: 'प्रति व्यक्ति केवल एक फेस-वेरिफाइड अकाउंट। किसी और से वेरिफिकेशन या स्ट्रीमिंग कराने पर स्थायी बैन लग सकता है।' },
          { en: 'Use official Google Play or Apple App Store downloads only — never install unverified APK files from strangers.', hi: 'केवल आधिकारिक Google Play या Apple App Store से ऐप डाउनलोड करें।' },
        ],
      },
      {
        heading: { en: '2. Privacy & Personal Safety Rules', hi: '2. गोपनीयता और व्यक्तिगत सुरक्षा नियम' },
        paragraphs: [
          {
            en: 'Your safety always comes before gifts or call duration. Follow these non-negotiable privacy habits:',
            hi: 'आपकी सुरक्षा हमेशा गिफ्ट्स या कॉल समय से पहले आती है। इन सुरक्षा नियमों का पालन करें:',
          },
        ],
        bullets: [
          { en: 'Use a friendly stage alias instead of your full legal name, home address, workplace, or phone number.', hi: 'अपने पूरे कानूनी नाम, घर के पते या फोन नंबर के बजाय स्टेज नाम का उपयोग करें।' },
          { en: 'Never share OTPs, banking PINs, or account passwords with viewers or anyone claiming to be support staff.', hi: 'कभी भी OTP, बैंक पिन या पासवर्ड किसी दर्शक या अज्ञात व्यक्ति के साथ साझा न करें।' },
          { en: 'Use built-in mute, block, and call-end controls immediately if any viewer behaves disrespectfully.', hi: 'किसी भी अभद्र व्यवहार पर तुरंत इन-ऐप म्यूट, ब्लॉक या कॉल-एंड टूल का उपयोग करें।' },
        ],
      },
      {
        heading: { en: '3. Cover Photo & Broadcast Quality Standards', hi: '3. कवर फोटो और ब्रॉडकास्ट गुणवत्ता मानक' },
        paragraphs: [
          {
            en: 'Across Chamet, NIKI Live, Crush Live, and Takka, clear presentation prevents AI warnings and keeps rooms discoverable:',
            hi: 'Chamet, NIKI Live, Crush Live और Takka पर स्पष्ट प्रस्तुति AI चेतावनियों से बचाती है और व्यूअर रिटेंशन बढ़ाती है:',
          },
        ],
        bullets: [
          { en: 'Upload a sharp, well-lit, unedited real portrait of yourself with no rival app logos or borders.', hi: 'बिना किसी अन्य ऐप लोगो या बॉर्डर के अपनी स्पष्ट और अच्छी रोशनी वाली वास्तविक पोर्ट्रेट फोटो लगाएं।' },
          { en: 'Sit upright in a tidy, well-lit space facing the camera. Never broadcast lying down or with a bed visible on camera.', hi: 'साफ व रोशन स्थान में सीधे बैठकर स्ट्रीम करें। लेटकर या कैमरे में बेड दिखाते हुए लाइव न जाएं।' },
          { en: 'Zero tolerance for explicit/adult content, hate speech, or promoting external apps on live stream.', hi: 'अश्लील कंटेंट, घृणास्पद भाषा या अन्य ऐप्स के प्रचार पर सख्त प्रतिबंध है।' },
        ],
      },
    ],
  },
};
