import type { LocalizedText, PartnerAppId } from '@/lib/partner-apps-config';

export interface PolicyTableData {
  caption: LocalizedText;
  headers: LocalizedText[];
  rows: string[][];
  footnote?: LocalizedText;
}

export interface PolicyImageItem {
  src: string;
  caption: LocalizedText;
}

export interface PolicySectionBlock {
  id: string;
  partLabel?: LocalizedText;
  heading: LocalizedText;
  intro?: LocalizedText;
  bullets?: LocalizedText[];
  callout?: {
    tone: 'warning' | 'info';
    text: LocalizedText;
  };
  tables?: PolicyTableData[];
  images?: PolicyImageItem[];
}

export interface AppPolicyDocument {
  appId: PartnerAppId;
  status: 'verified' | 'pending' | 'unpublished';
  documentDate: LocalizedText;
  pdfUrl: string | null;
  overview: LocalizedText;
  highlights: Array<{ label: LocalizedText; value: string }>;
  sections: PolicySectionBlock[];
  faqs: Array<{ question: LocalizedText; answer: LocalizedText }>;
  disclaimer: LocalizedText;
}

const STANDARD_DISCLAIMER: LocalizedText = {
  en: 'Please note: The partner platform sets and pays these commission rates, task targets, and rewards, and may update them at any time. Always verify current figures inside the official application before relying on them. Earnings depend strictly on individual and team activity and are never guaranteed. Joining through Livengage is 100% free.',
  hi: 'कृपया ध्यान दें: ये कमीशन दरें, टास्क लक्ष्य और रिवार्ड्स संबंधित प्लेटफॉर्म द्वारा निर्धारित और भुगतान किए जाते हैं और वे इन्हें कभी भी बदल सकते हैं। कृपया भरोसा करने से पहले ऐप में ताज़ा आंकड़े अवश्य जांचें। आय व्यक्तिगत और टीम की सक्रियता पर निर्भर करती है और इसकी कोई गारंटी नहीं है। Livengage से जुड़ना 100% मुफ्त है।',
};

export const APP_POLICIES: Record<PartnerAppId, AppPolicyDocument> = {
  chamet: {
    appId: 'chamet',
    status: 'verified',
    documentDate: {
      en: 'Source Document: Chamet Policy Guide (Livengage Official Archive, Dec 2026)',
      hi: 'स्रोत दस्तावेज़: Chamet नीति गाइड (Livengage आधिकारिक दस्तावेज़, दिसंबर 2026)',
    },
    pdfUrl: '/policies/chamet-policy.pdf',
    overview: {
      en: 'Complete verified Host Policy and Agency Policy for Chamet (known as Chill Chat in India), converted verbatim from the official Chamet Policy Guide provided by Livengage.',
      hi: 'Chamet (भारत में Chill Chat के रूप में प्रसिद्ध) के लिए संपूर्ण सत्यापित होस्ट नीति और एजेंसी नीति — आधिकारिक Chamet नीति गाइड से संरचित।',
    },
    highlights: [
      { label: { en: 'Host Eligibility', hi: 'होस्ट पात्रता' }, value: 'Female hosts, 18+ only' },
      { label: { en: 'Bean Conversion', hi: 'Bean मूल्य' }, value: '10,000 beans = $1' },
      { label: { en: 'Min Withdrawal', hi: 'न्यूनतम विथड्रॉल' }, value: '$10 (multiples of $10, daily)' },
      { label: { en: 'Agency Tiers', hi: 'एजेंसी स्लैब' }, value: '5% to 24% (30-day rolling)' },
    ],
    sections: [
      {
        id: 'host-policy',
        partLabel: { en: 'Part 1: Host Policy', hi: 'भाग 1: होस्ट नीति' },
        heading: { en: 'Joining as a Chamet Host & Earning Rules', hi: 'Chamet होस्ट जॉइनिंग और कमाई के नियम' },
        intro: {
          en: 'Female hosts aged 18 or over can join via the official Livengage host registration link. Face verification is mandatory before streaming or withdrawing.',
          hi: '18 वर्ष या उससे अधिक आयु की महिला होस्ट्स आधिकारिक Livengage होस्ट लिंक से जुड़ सकती हैं। स्ट्रीमिंग या विथड्रॉल से पहले फेस वेरिफिकेशन अनिवार्य है।',
        },
        bullets: [
          { en: 'Open Livengage’s official Chamet Host Registration link and verify your phone number or email.', hi: 'Livengage का आधिकारिक Chamet होस्ट रजिस्ट्रेशन लिंक खोलें और फोन नंबर या ईमेल वेरिफाई करें।' },
          { en: 'Install Chamet (or Chill Chat in India) and sign in using the exact same phone number or email.', hi: 'Chamet (या भारत में Chill Chat) इंस्टॉल करें और उसी फोन नंबर या ईमेल से लॉग इन करें।' },
          { en: 'Complete Face Verification: Profile > My Earnings > Withdraw > Face Verification.', hi: 'फेस वेरिफिकेशन पूरा करें: Profile > My Earnings > Withdraw > Face Verification।' },
        ],
        callout: {
          tone: 'warning',
          text: {
            en: 'Female hosts only, aged 18 or over. You cannot stream or withdraw until face verification is completed.',
            hi: 'केवल 18+ महिला होस्ट्स। फेस वेरिफिकेशन पूरा हुए बिना स्ट्रीमिंग या विथड्रॉल संभव नहीं है।',
          },
        },
        tables: [
          {
            caption: { en: 'Host Earnings Breakdown', hi: 'होस्ट कमाई विवरण' },
            headers: [
              { en: 'Source', hi: 'स्रोत' },
              { en: 'You Receive', hi: 'आपको मिलता है' },
            ],
            rows: [
              ['Video calls', '1,200 to 6,000 beans a minute ($0.12 to $0.60)'],
              ['Gifts', 'Beans, by gift value'],
              ['Bean value', '10,000 beans = $1'],
            ],
          },
        ],
        images: [
          {
            src: '/images/policies/chamet/host-registration-flow.webp',
            caption: {
              en: 'Host onboarding flow: 1. Verify  2. Download  3. My Beans  4. Withdraw  5. Face verification  6. Start',
              hi: 'होस्ट ऑनबोर्डिंग चरण: 1. वेरिफाई  2. डाउनलोड  3. My Beans  4. विथड्रॉल  5. फेस वेरिफिकेशन  6. शुरू करें',
            },
          },
        ],
      },
      {
        id: 'host-withdrawals',
        partLabel: { en: 'Part 1: Withdrawals & MetWallet', hi: 'भाग 1: विथड्रॉल और MetWallet' },
        heading: { en: 'Daily Withdrawals & MetWallet Setup', hi: 'दैनिक विथड्रॉल और MetWallet सेटअप' },
        bullets: [
          { en: 'Withdraw daily from the previous day’s earnings. Minimum withdrawal is $10, in multiples of $10; any remainder carries forward.', hi: 'पिछले दिन की कमाई से दैनिक विथड्रॉल। न्यूनतम $10 ($10 के गुणकों में); शेष राशि आगे जुड़ती है।' },
          { en: 'Chamet pays hosts directly (in Bahrain, the agent receives and passes on the salary).', hi: 'Chamet होस्ट्स को सीधे भुगतान करता है (बहरीन में एजेंट भुगतान प्राप्त कर होस्ट को देता है)।' },
          { en: 'If a user receives a refund through Google, Apple, or another payment channel, the refunded amount is deducted from the host concerned.', hi: 'यदि कोई यूज़र Google, Apple या अन्य माध्यम से रिफंड लेता है, तो वह राशि संबंधित होस्ट से काटी जाती है।' },
          { en: 'Outside India, withdrawals go through MetWallet (Profile > Beans > Withdraw > MetWallet). Hosts in India can use Epay or bank withdrawal instead.', hi: 'भारत से बाहर MetWallet से विथड्रॉल होता है। भारत में Epay या बैंक विथड्रॉल उपलब्ध हैं।' },
          { en: 'Use the same phone number or email on both accounts. Each user may hold only one MetWallet.', hi: 'दोनों अकाउंट्स में एक ही फोन नंबर या ईमेल उपयोग करें। प्रति यूज़र केवल एक MetWallet मान्य है।' },
        ],
        tables: [
          {
            caption: { en: 'MetWallet Verification Levels & Daily Limits', hi: 'MetWallet वेरिफिकेशन स्तर और दैनिक सीमा' },
            headers: [
              { en: 'Level', hi: 'स्तर' },
              { en: 'What to Submit', hi: 'क्या जमा करें' },
              { en: 'Daily Limit', hi: 'दैनिक सीमा' },
            ],
            rows: [
              ['Basic', 'Name, date of birth, address', '$50'],
              ['Semi-verified', 'Front of government ID', '$5,000'],
              ['Fully verified', 'Back of government ID', '$10,000'],
            ],
          },
        ],
        images: [
          {
            src: '/images/policies/chamet/metwallet-open.webp',
            caption: { en: '1. My Beans  2. Withdraw  3. MetWallet', hi: '1. My Beans  2. Withdraw  3. MetWallet' },
          },
          {
            src: '/images/policies/chamet/metwallet-setup.webp',
            caption: { en: '1. Choose Email  2. Enter email  3. Create password  4. Check level', hi: '1. ईमेल चुनें  2. ईमेल डालें  3. पासवर्ड बनाएं  4. स्तर जांचें' },
          },
          {
            src: '/images/policies/chamet/withdrawal-account-1.webp',
            caption: { en: 'Step 1: Open Withdrawal Account', hi: 'चरण 1: Withdrawal Account खोलें' },
          },
          {
            src: '/images/policies/chamet/withdrawal-account-2.webp',
            caption: { en: 'Step 2: Fill in withdrawal details', hi: 'चरण 2: विथड्रॉल विवरण भरें' },
          },
          {
            src: '/images/policies/chamet/withdrawal-account-3.webp',
            caption: { en: 'Step 3: Bind your payout method', hi: 'चरण 3: पेआउट माध्यम जोड़ें' },
          },
        ],
      },
      {
        id: 'host-standards',
        partLabel: { en: 'Part 1: Standards & Rules', hi: 'भाग 1: लाइव मानक और नियम' },
        heading: { en: 'Cover Photo, Broadcast Standards & Host Rules', hi: 'कवर फोटो, लाइव मानक और होस्ट नियम' },
        bullets: [
          { en: 'Cover photo: your own clear high-definition photo in bright light, tidy background, and decent clothing (make-up or beauty filter is acceptable).', hi: 'कवर फोटो: आपकी अपनी HD स्पष्ट फोटो, अच्छी रोशनी, साफ बैकग्राउंड और शालीन परिधान।' },
          { en: 'Live & call standards: keep your face in frame, room well-lit, wear make-up/decent clothing and earphones, and do not lie down.', hi: 'लाइव मानक: चेहरा फ्रेम में रखें, रोशनी अच्छी हो, शालीन कपड़े व ईयरफोन पहनें और लेटकर स्ट्रीम न करें।' },
          { en: 'One account per host; switching between agencies inside Chamet is not permitted.', hi: 'प्रति होस्ट एक अकाउंट; Chamet के भीतर एजेंसी बदलना अनुमत नहीं है।' },
          { en: 'No pornographic content in live rooms or private calls. AI checks run continuously on all hosts.', hi: 'लाइव रूम या प्राइवेट कॉल में अश्लील कंटेंट सख्त वर्जित है। सभी होस्ट्स पर AI जांच चलती है।' },
        ],
        callout: {
          tone: 'warning',
          text: {
            en: 'Never show a bed on camera — it leads directly to a ban. A policy breach can result in a host ban and lost commission for the agency.',
            hi: 'कैमरे में कभी बेड न दिखाएं — इससे सीधा बैन लग सकता है। नियम उल्लंघन से होस्ट बैन और एजेंसी का कमीशन समाप्त हो सकता है।',
          },
        },
        images: [
          {
            src: '/images/policies/chamet/cover-photo-examples.webp',
            caption: { en: 'Approved live framing standard: face in frame, bright room, earphones on', hi: 'स्वीकृत लाइव मानक: स्पष्ट चेहरा, रोशनी और ईयरफोन' },
          },
        ],
      },
      {
        id: 'agency-policy',
        partLabel: { en: 'Part 2: Agency Policy', hi: 'भाग 2: एजेंसी नीति' },
        heading: { en: 'Agency Registration, 30-Day Commission Slabs & Diamond Seller', hi: 'एजेंसी रजिस्ट्रेशन, 30-दिन कमीशन स्लैब और डायमंड सेलर' },
        bullets: [
          { en: 'Register using Livengage’s official Chamet Agent link, verify your mobile number via WhatsApp/SMS code, set a password, and sign in to your agency dashboard.', hi: 'Livengage के आधिकारिक Chamet एजेंट लिंक से रजिस्टर करें, WhatsApp/SMS कोड वेरिफाई करें और डैशबोर्ड लॉग इन करें।' },
          { en: 'Connect MetWallet inside the dashboard to receive commissions (Epay and bank withdrawal available in India). Minimum withdrawal is $10, open daily.', hi: 'डैशबोर्ड में MetWallet (या भारत में Epay/बैंक) जोड़ें। न्यूनतम विथड्रॉल $10, दैनिक उपलब्ध।' },
          { en: 'Host earnings and agency commissions are paid to separate accounts; Chamet handles all withdrawals.', hi: 'होस्ट कमाई और एजेंसी कमीशन अलग-अलग खातों में दिए जाते हैं।' },
          { en: 'A host who already has valid earnings cannot be added by manual invitation.', hi: 'जिस होस्ट के पास पहले से वैध कमाई है उसे मैन्युअल इनवाइट से नहीं जोड़ा जा सकता।' },
          { en: 'Diamond Seller eligibility: commission level of 20% or higher AND a single diamond purchase of at least $8,000.', hi: 'डायमंड सेलर पात्रता: 20% या अधिक कमीशन स्तर और कम से कम $8,000 की सिंगल डायमंड खरीद।' },
          { en: 'Agency rules: never poach hosts from another Chamet agency, never move Chamet hosts to competing apps, and never take extra fees from host earnings.', hi: 'एजेंसी नियम: दूसरी Chamet एजेंसी के होस्ट न जोड़ें, होस्ट्स को अन्य ऐप्स पर न ले जाएं और होस्ट की कमाई से कोई कटौती न करें।' },
        ],
        tables: [
          {
            caption: { en: 'Chamet Rolling 30-Day Agency Commission Levels (Reset Daily)', hi: 'Chamet रोलिंग 30-दिन एजेंसी कमीशन स्तर (दैनिक रीसेट)' },
            headers: [
              { en: '30-Day Team Earnings', hi: '30-दिन की टीम आय' },
              { en: 'Commission Rate', hi: 'कमीशन दर' },
            ],
            rows: [
              ['$500 to $1,500', '5%'],
              ['$1,500 to $5,000', '10%'],
              ['$5,000 to $15,000', '15%'],
              ['$15,000 to $50,000', '18%'],
              ['$50,000 to $150,000', '20%'],
              ['$150,000 to $500,000', '22%'],
              ['Over $500,000', '24%'],
            ],
            footnote: {
              en: 'For agencies under 30 days old, rolling earnings run from registration date to yesterday.',
              hi: '30 दिन से कम पुरानी एजेंसियों के लिए गणना रजिस्ट्रेशन तिथि से कल तक की जाती है।',
            },
          },
          {
            caption: { en: 'How Daily Agency & Sub-Agent Commission Is Calculated', hi: 'दैनिक एजेंसी और सब-एजेंट कमीशन गणना सूत्र' },
            headers: [
              { en: 'Source', hi: 'स्रोत' },
              { en: 'Formula', hi: 'सूत्र' },
            ],
            rows: [
              ['Your direct hosts', 'Your rate × their total daily cashable income'],
              ['Each sub-agent', '(Your rate − their rate) × their daily revenue'],
            ],
            footnote: {
              en: 'Example: At 15%, direct hosts earning $200 in a day bring $30. A sub-agent at 10% with $100 revenue adds (15% − 10%) × $100 = $5. Total = $35.',
              hi: 'उदाहरण: 15% स्तर पर $200 कमाने वाले होस्ट्स से $30, और 10% पर $100 कमाने वाले सब-एजेंट से (15% − 10%) × $100 = $5। कुल $35।',
            },
          },
        ],
        images: [
          {
            src: '/images/policies/chamet/agency-registration-form.webp',
            caption: { en: 'Official Chamet Agency Registration Form', hi: 'आधिकारिक Chamet एजेंसी रजिस्ट्रेशन फॉर्म' },
          },
          {
            src: '/images/policies/chamet/agency-dashboard-share.webp',
            caption: { en: 'Agency Dashboard: tap Share to copy your Host or Sub-Agent invite links', hi: 'एजेंसी डैशबोर्ड: होस्ट या सब-एजेंट इनवाइट करने के लिए Share टैप करें' },
          },
        ],
      },
    ],
    faqs: [
      {
        question: { en: 'What is the minimum withdrawal amount on Chamet?', hi: 'Chamet पर न्यूनतम विथड्रॉल राशि क्या है?' },
        answer: { en: 'Both hosts and agents can withdraw daily starting at $10 (in multiples of $10). Any remaining balance carries forward.', hi: 'होस्ट्स और एजेंट्स दोनों दैनिक रूप से $10 ($10 के गुणकों में) से विथड्रॉल कर सकते हैं।' },
      },
      {
        question: { en: 'How do Indian Chamet (Chill Chat) hosts withdraw without MetWallet?', hi: 'भारतीय Chamet (Chill Chat) होस्ट्स बिना MetWallet कैसे विथड्रॉल करें?' },
        answer: { en: 'While global users withdraw via MetWallet, hosts and agents in India can use Epay or direct bank withdrawal.', hi: 'विदेश में MetWallet उपयोग होता है, जबकि भारत में Epay और बैंक विथड्रॉल विकल्प उपलब्ध हैं।' },
      },
      {
        question: { en: 'Can I become a Chamet Diamond Seller?', hi: 'क्या मैं Chamet डायमंड सेलर बन सकता हूँ?' },
        answer: { en: 'To apply for Diamond Seller status, your agency must hold at least a 20% commission tier and complete a single diamond purchase of $8,000 or more.', hi: 'डायमंड सेलर बनने के लिए कम से कम 20% कमीशन स्तर और $8,000 या अधिक की एकल डायमंड खरीद आवश्यक है।' },
      },
    ],
    disclaimer: STANDARD_DISCLAIMER,
  },

  'niki-live': {
    appId: 'niki-live',
    status: 'verified',
    documentDate: {
      en: 'Source Document: NIKI Live Policy Guide (Livengage Official Archive, Dec 2026)',
      hi: 'स्रोत दस्तावेज़: NIKI Live नीति गाइड (Livengage आधिकारिक दस्तावेज़, दिसंबर 2026)',
    },
    pdfUrl: '/policies/niki-live-policy.pdf',
    overview: {
      en: 'Complete verified Host Policy, Agency Policy (Commission Levels D–SS & Growth Rewards Levels 0–10), Anti-Poaching Rules, and Coin Seller Policy for NIKI Live.',
      hi: 'NIKI Live के लिए संपूर्ण सत्यापित होस्ट नीति, एजेंसी नीति (कमीशन स्तर D–SS और ग्रोथ रिवार्ड्स स्तर 0–10), एंटी-पोचिंग नियम और कॉइन सेलर नीति।',
    },
    highlights: [
      { label: { en: 'Host Eligibility', hi: 'होस्ट पात्रता' }, value: 'Female hosts, 18+ only' },
      { label: { en: 'Host Payout Week', hi: 'होस्ट साइकिल' }, value: 'Tue–Mon, paid Thursday ($10 min)' },
      { label: { en: 'Agency Commission', hi: 'एजेंसी कमीशन' }, value: '4% to 20% (paid Monday)' },
      { label: { en: 'Growth Rewards', hi: 'ग्रोथ रिवार्ड्स' }, value: 'Levels 0–10 ($70 to $4,000/wk)' },
    ],
    sections: [
      {
        id: 'host-policy',
        partLabel: { en: 'Part 1: Host Policy', hi: 'भाग 1: होस्ट नीति' },
        heading: { en: 'Host Onboarding, Earnings, Tasks & Withdrawals', hi: 'होस्ट जॉइनिंग, कमाई, टास्क और विथड्रॉल' },
        bullets: [
          { en: 'Install NIKI Live, create your account, copy your NIKI ID from your profile, submit via Livengage, and accept our agency invitation in your in-app messages.', hi: 'NIKI Live इंस्टॉल करें, प्रोफ़ाइल से NIKI ID कॉपी करें, Livengage को भेजें और इन-ऐप मैसेज में एजेंसी अनुरोध स्वीकार करें।' },
          { en: 'NIKI Live recruits female hosts only; minors may not stream.', hi: 'NIKI Live केवल 18+ महिला होस्ट्स की भर्ती करता है; नाबालिग स्ट्रीम नहीं कर सकते।' },
          { en: 'Task level is calculated from the last 7 days (today + previous 6 days), covering 2–3 hours/day. Only Video Party and Live Broadcast time counts toward duration tasks.', hi: 'टास्क स्तर पिछले 7 दिनों पर आधारित होता है (2–3 घंटे/दिन)। केवल वीडियो पार्टी और लाइव ब्रॉडकास्ट समय गिना जाता है।' },
          { en: 'Withdrawals: $10 minimum (100,000 beans), in multiples of $10. Settlement week runs Tuesday to Monday and pays the following Thursday via Epay, Payoneer, PayPal, or bank transfer.', hi: 'विथड्रॉल: न्यूनतम $10 (100,000 beans), $10 के गुणक। मंगलवार–सोमवार साइकिल का भुगतान अगले गुरुवार को Epay, Payoneer, PayPal या बैंक से होता है।' },
          { en: 'Rules: strictly one account per host (extra accounts cancel all rewards), upper-body clear cover photo, never lie in bed, no sexual content, and no promoting competing platforms.', hi: 'नियम: प्रति होस्ट केवल एक अकाउंट, स्पष्ट कवर फोटो, बिस्तर पर लेटकर लाइव न करें और अन्य ऐप प्रमोट न करें।' },
        ],
        tables: [
          {
            caption: { en: 'NIKI Live Host Earning Sources', hi: 'NIKI Live होस्ट कमाई स्रोत' },
            headers: [
              { en: 'Source', hi: 'स्रोत' },
              { en: 'You Receive', hi: 'आपको मिलता है' },
            ],
            rows: [
              ['Gifts', '70% of the gift value'],
              ['Video calls', '1,200 beans a minute'],
              ['Voice calls', '800 beans a minute'],
              ['Daily tasks', 'Extra beans, by level'],
              ['Bean value', '10,000 beans = $1'],
            ],
          },
        ],
        images: [
          { src: '/images/policies/niki-live/host-join-steps.webp', caption: { en: '1. Copy ID  2. Open message  3. Agree to join  4. Accept', hi: '1. ID कॉपी  2. मैसेज खोलें  3. सहमत हों  4. स्वीकार करें' } },
          { src: '/images/policies/niki-live/go-live-1.webp', caption: { en: 'Step 1: Tap the Live icon', hi: 'चरण 1: Live आइकन टैप करें' } },
          { src: '/images/policies/niki-live/go-live-2.webp', caption: { en: 'Step 2: Set cover photo, pick room type, tap Go LIVE', hi: 'चरण 2: कवर फोटो बदलें, प्रकार चुनें और Go LIVE टैप करें' } },
          { src: '/images/policies/niki-live/cover-guide-1.webp', caption: { en: 'Approved cover standard: upper body in frame', hi: 'स्वीकृत कवर मानक: स्पष्ट अपर बॉडी फ्रेम' } },
          { src: '/images/policies/niki-live/cover-guide-2.webp', caption: { en: 'Approved cover standard: bright, clean background', hi: 'स्वीकृत कवर मानक: साफ और रोशन बैकग्राउंड' } },
          { src: '/images/policies/niki-live/cover-guide-3.webp', caption: { en: 'Approved cover standard: clear face and good lighting', hi: 'स्वीकृत कवर मानक: स्पष्ट चेहरा और अच्छी रोशनी' } },
        ],
      },
      {
        id: 'agency-policy',
        partLabel: { en: 'Part 2: Agency Policy', hi: 'भाग 2: एजेंसी नीति' },
        heading: { en: 'Weekly Commission Tiers (D–SS), Growth Rewards & Compliance', hi: 'साप्ताहिक कमीशन स्लैब (D–SS), ग्रोथ रिवार्ड्स और नियम' },
        bullets: [
          { en: 'Commission is calculated weekly on calls, gifts, and games (excluding platform task rewards), credited every Monday, and withdrawable anytime from $10.', hi: 'कमीशन साप्ताहिक कॉल, गिफ्ट और गेम आय पर गणना होकर हर सोमवार क्रेडिट होता है (न्यूनतम $10 विथड्रॉल)।' },
          { en: 'Active Agency Requirement: at least 10 hosts (each live 1 hr/day on 4 days/week) AND ≥500,000 beans within 2 weeks, or the agency may be dismissed.', hi: 'सक्रिय एजेंसी शर्त: कम से कम 10 होस्ट्स (1 घंटा/दिन × 4 दिन/सप्ताह) और 2 सप्ताह में ≥500,000 beans।' },
          { en: 'Sub-agency formula: sub-agent revenue helps raise your weekly tier rate, and you keep (your rate − sub-agent rate) × sub-agent income. Example: A’s team $170 + Sub-agent B’s team $40 = $210 (Tier B 11%), giving A 11% on $170 + 7% spread on $40.', hi: 'सब-एजेंट आय आपका स्तर बढ़ाने में मदद करती है और आपको (आपकी दर − सब-एजेंट दर) का अंतर मिलता है।' },
          { en: 'Never deduct extra fees from host pay; any exchange-rate difference must stay within 5% of Google’s rate.', hi: 'होस्ट के भुगतान से अतिरिक्त कटौती वर्जित है; विनिमय दर का अंतर Google दर से 5% के भीतर होना चाहिए।' },
        ],
        tables: [
          {
            caption: { en: 'NIKI Live Weekly Agency Commission Levels (Paid Every Monday)', hi: 'NIKI Live साप्ताहिक एजेंसी कमीशन स्तर (हर सोमवार भुगतान)' },
            headers: [
              { en: 'Level', hi: 'स्तर' },
              { en: 'Weekly Team Income (Beans)', hi: 'साप्ताहिक टीम आय (Beans)' },
              { en: 'Rate', hi: 'दर' },
              { en: 'Agency Reward (Gold Beans)', hi: 'एजेंसी रिवार्ड (Gold Beans)' },
            ],
            rows: [
              ['D', '0 to 500,000', '4%', '20,000'],
              ['C', '500,000 to 2,000,000', '7%', '140,000'],
              ['B', '2,000,000 to 11,000,000', '11%', '1,210,000'],
              ['A', '11,000,000 to 30,000,000', '14%', '4,200,000'],
              ['S', '30,000,000 to 65,000,000', '18%', '11,700,000'],
              ['SS', 'Above 65,000,000', '20%', 'Check in the app'],
            ],
            footnote: { en: 'Recharging or games give at most 9,800 coins per $1.', hi: 'रिचार्ज या गेम्स में अधिकतम 9,800 कॉइन्स प्रति $1 मिलते हैं।' },
          },
          {
            caption: { en: 'Agency Growth Rewards (Host Qualification: 6 Valid Days & 18 Hours/Week, ≥1 hr/day)', hi: 'एजेंसी ग्रोथ रिवार्ड्स (योग्य होस्ट: 6 दिन और 18 घंटे/सप्ताह)' },
            headers: [
              { en: 'Level', hi: 'स्तर' },
              { en: 'Top 15 Last Week?', hi: 'पिछले सप्ताह टॉप 15?' },
              { en: 'Qualified Hosts', hi: 'योग्य होस्ट्स' },
              { en: 'Weekly Earnings', hi: 'साप्ताहिक आय' },
              { en: 'Agency Reward', hi: 'एजेंसी रिवार्ड' },
            ],
            rows: [
              ['0', 'No', '10', '$500', '$70'],
              ['1', 'No', '15', '$1,000', '$180'],
              ['2', 'No', '15', '$2,000', '$350'],
              ['3', 'No', '25', '$3,000', '$500'],
              ['4', 'No', '25', '$4,000', '$650'],
              ['5', 'No', '30', '$5,000', '$850'],
              ['6', 'No', '30', '$6,500', '$1,100'],
              ['7', 'No', '30', '$8,500', '$1,250'],
              ['8', 'Yes', '30', '$11,000', '$1,800'],
              ['9', 'Yes', '30', '$17,500', '$3,000'],
              ['10', 'Yes', '30', '$22,500', '$4,000'],
            ],
            footnote: {
              en: 'Meet both host count and earnings target. Only the highest level reached is paid the following week. Level 0 may be claimed at most 3 times.',
              hi: 'होस्ट संख्या और आय दोनों लक्ष्य पूरे होने आवश्यक हैं। केवल उच्चतम स्तर का भुगतान अगले सप्ताह किया जाता है। लेवल 0 अधिकतम 3 बार मिल सकता है।',
            },
          },
          {
            caption: { en: 'Anti-Poaching Penalties (Recruiting Bound Hosts)', hi: 'एंटी-पोचिंग जुर्माना (पहले से जुड़े होस्ट को लेने पर)' },
            headers: [
              { en: 'Violation Occurrence', hi: 'उल्लंघन' },
              { en: 'Penalty', hi: 'जुर्माना' },
            ],
            rows: [
              ['First time', '$10'],
              ['Second time', '$100'],
              ['Repeated', 'All commission lost and partnership ended'],
            ],
          },
        ],
        images: [
          { src: '/images/policies/niki-live/agency-register-steps.webp', caption: { en: 'Agency signup: 1. Copy ID  2. Get code  3. Read in Messages  4. Submit', hi: 'एजेंसी साइनअप: 1. ID कॉपी  2. कोड प्राप्त करें  3. मैसेज पढ़ें  4. सबमिट' } },
          { src: '/images/policies/niki-live/agency-growth-rewards.webp', caption: { en: 'The Agency Growth Rewards page inside NIKI Live', hi: 'NIKI Live ऐप के अंदर Agency Growth Rewards स्क्रीन' } },
          { src: '/images/policies/niki-live/agency-add-host-steps.webp', caption: { en: 'Add a host: 1. Agency  2. Add  3. Enter Host ID  4. Confirm', hi: 'होस्ट जोड़ें: 1. Agency  2. Add  3. Host ID डालें  4. पुष्टि करें' } },
        ],
      },
      {
        id: 'coin-seller-policy',
        partLabel: { en: 'Part 3: Coin Seller Policy', hi: 'भाग 3: कॉइन सेलर नीति' },
        heading: { en: 'Official Coin Seller Qualification, Rates & Deactivation Rules', hi: 'आधिकारिक कॉइन सेलर पात्रता, दरें और नियम' },
        bullets: [
          { en: 'Eligibility: Registered NIKI Live agent meeting EITHER weekly income >$1,000 + $1,000 single coin buy, OR a single coin purchase of $1,600.', hi: 'पात्रता: रजिस्टर्ड NIKI Live एजेंट — या तो साप्ताहिक आय >$1,000 + $1,000 सिंगल खरीद, या $1,600 की सिंगल कॉइन खरीद।' },
          { en: 'Exchange beans for trading coins in multiples of 100. Sell coins via Coin Trade by entering buyer ID and amount.', hi: '100 के गुणकों में Beans को ट्रेडिंग कॉइन में बदलें और Coin Trade से बेचें।' },
        ],
        callout: {
          tone: 'warning',
          text: {
            en: 'Automatic deactivation: A coin seller account closes automatically if coin movement stays under 200,000 for 15 consecutive days while the balance is below 1,000,000 coins.',
            hi: 'स्वतः निष्क्रियता: यदि 1,000,000 से कम बैलेंस के साथ लगातार 15 दिनों तक कॉइन मूवमेंट 200,000 से नीचे रहता है, तो सेलर अकाउंट स्वतः बंद हो जाता है।',
          },
        },
        tables: [
          {
            caption: { en: 'Coin Seller Margins & Purchase Rates', hi: 'कॉइन सेलर मार्जिन और खरीद दरें' },
            headers: [
              { en: 'Category', hi: 'श्रेणी' },
              { en: 'Official Policy Rate / Margin', hi: 'आधिकारिक नीति दर / मार्जिन' },
            ],
            rows: [
              ['Selling to Users (stated margin)', '10% to 21%'],
              ['Selling to Other Agents (stated margin)', '7% to 14%'],
              ['Single purchase under $20', '9,300 coins per $1'],
              ['Single purchase $20 or more', '9,500 coins per $1'],
            ],
          },
          {
            caption: { en: 'Exchange Beans for Trading Coins', hi: 'Beans से ट्रेडिंग कॉइन एक्सचेंज दर' },
            headers: [
              { en: 'Beans Exchanged', hi: 'एक्सचेंज किए गए Beans' },
              { en: 'Rate per Bean', hi: 'प्रति Bean दर' },
            ],
            rows: [
              ['100 to under 300,000', '0.92 coins'],
              ['300,000 to under 8,000,000', '0.95 coins'],
              ['8,000,000 or more', '0.98 coins'],
            ],
          },
          {
            caption: { en: 'Coin Seller Visibility & Exposure Requirements', hi: 'कॉइन सेलर विज़िबिलिटी आवश्यकताएं' },
            headers: [
              { en: 'Benefit', hi: 'लाभ' },
              { en: 'Requirement', hi: 'आवश्यकता' },
            ],
            rows: [
              ['Customer management & recommendations', 'Balance of 1,000,000 coins'],
              ['Coin seller logo', 'Balance of 1,000,000 coins (hidden temporarily if balance drops below)'],
              ['Extra exposure', 'One purchase above 3,000,000 coins AND balance of 2,000,000 coins'],
            ],
          },
        ],
        images: [
          { src: '/images/policies/niki-live/coin-seller-buy-1.webp', caption: { en: 'Buy coins: My > Coin Seller > Recharge now', hi: 'कॉइन खरीदें: My > Coin Seller > Recharge now' } },
          { src: '/images/policies/niki-live/coin-seller-exchange-1.webp', caption: { en: 'Exchange beans for trading coins', hi: 'Beans को ट्रेडिंग कॉइन्स में बदलें' } },
          { src: '/images/policies/niki-live/coin-seller-trade.webp', caption: { en: 'Sell coins via Coin Trade', hi: 'Coin Trade के माध्यम से कॉइन ट्रांसफर करें' } },
        ],
      },
    ],
    faqs: [
      {
        question: { en: 'How many active hosts are needed to keep a NIKI Live agency active?', hi: 'NIKI Live एजेंसी सक्रिय रखने के लिए कितने होस्ट्स चाहिए?' },
        answer: { en: 'An agency must maintain at least 10 active hosts (1 hour/day on 4 days/week) and reach at least 500,000 beans every 2 weeks.', hi: 'कम से कम 10 सक्रिय होस्ट्स (1 घंटा/दिन × 4 दिन/सप्ताह) और हर 2 सप्ताह में 500,000 beans आवश्यक हैं।' },
      },
      {
        question: { en: 'When are NIKI Live hosts vs. agents paid?', hi: 'NIKI Live होस्ट्स और एजेंट्स का भुगतान कब होता है?' },
        answer: { en: 'Hosts operate on a Tuesday–Monday settlement week paid the following Thursday. Agency commissions are credited every Monday.', hi: 'होस्ट्स का मंगलवार–सोमवार साइकिल अगले गुरुवार को और एजेंसी कमीशन हर सोमवार को क्रेडिट होता है।' },
      },
    ],
    disclaimer: STANDARD_DISCLAIMER,
  },

  'crush-live': {
    appId: 'crush-live',
    status: 'verified',
    documentDate: {
      en: 'Source Document: Crush Live Policy Guide (Livengage Official Archive, Dec 2026)',
      hi: 'स्रोत दस्तावेज़: Crush Live नीति गाइड (Livengage आधिकारिक दस्तावेज़, दिसंबर 2026)',
    },
    pdfUrl: '/policies/crush-live-policy.pdf',
    overview: {
      en: 'Complete verified Host Policy (Normal Task, Golden Host $40/$80, 7-Day Task Levels 0–8, Weekly/Hourly Rankings, Withdrawals, Face Check) and Agency Policy (A1–A5 Commission Levels, Game Rewards, Sub-Agent Formula) for Crush Live.',
      hi: 'Crush Live के लिए संपूर्ण सत्यापित होस्ट नीति (नॉर्मल टास्क, गोल्डन होस्ट $40/$80, 7-डे टास्क, रैंकिंग, विथड्रॉल) और एजेंसी नीति (A1–A5 कमीशन स्लैब, गेम रिवार्ड्स, सब-एजेंट सूत्र)।',
    },
    highlights: [
      { label: { en: 'Gem Value', hi: 'Gem मूल्य' }, value: '10,000 gems = $1' },
      { label: { en: 'Withdrawals', hi: 'विथड्रॉल' }, value: '$10 min, within 24 hours' },
      { label: { en: 'Agency Levels', hi: 'एजेंसी स्तर' }, value: 'A1 (4%) to A5 (20%)' },
      { label: { en: 'Host Invite Window', hi: 'होस्ट इनवाइट समय' }, value: 'Within 7 days of signup' },
    ],
    sections: [
      {
        id: 'host-policy',
        partLabel: { en: 'Part 1: Host Policy', hi: 'भाग 1: होस्ट नीति' },
        heading: { en: 'Host Earnings, Normal Tasks, Golden Host & 7-Day Task', hi: 'होस्ट कमाई, नॉर्मल टास्क, गोल्डन होस्ट और 7-डे टास्क' },
        bullets: [
          { en: 'Male users require Wealth Level 10 to go live and Wealth Level 5 to open a party room. Live Room Call button unlocks at Charm Level 2; users can call from Wealth Level 2.', hi: 'पुरुष यूज़र्स के लिए लाइव जाने हेतु Wealth Level 10 और पार्टी रूम हेतु Wealth Level 5 अनिवार्य है।' },
          { en: 'Golden Host application: submit a talent video (at least 20 seconds) with your ID and agency name to your agent.', hi: 'गोल्डन होस्ट आवेदन: कम से कम 20 सेकंड का टैलेंट वीडियो अपनी ID व एजेंसी नाम सहित एजेंट को भेजें।' },
          { en: 'Normal and Golden tasks count both Live and Party rooms at any time of day.', hi: 'नॉर्मल और गोल्डन टास्क में दिन के किसी भी समय के लाइव और पार्टी रूम दोनों शामिल होते हैं।' },
          { en: '7-Day Task (India, Bangladesh, Pakistan): counts today + previous 6 days from Live & Party rooms (including lucky gifts). Video chat, private chat gifts, game shares, and official rewards do NOT count. Only solo live counts as task time; refreshes GMT+8.', hi: '7-डे टास्क (भारत, बांग्लादेश, पाकिस्तान): आज + पिछले 6 दिन की लाइव व पार्टी आय गिनी जाती है। केवल सोलो लाइव समय गिना जाता है; GMT+8 पर रिफ्रेश।' },
        ],
        tables: [
          {
            caption: { en: 'Crush Live Host Earning Sources', hi: 'Crush Live होस्ट कमाई स्रोत' },
            headers: [
              { en: 'Source', hi: 'स्रोत' },
              { en: 'You Receive', hi: 'आपको मिलता है' },
            ],
            rows: [
              ['Gifts (live, party, chat)', '70%'],
              ['Lucky gifts', '3% to 4%'],
              ['1-to-1 video calls', '1,400 gems a minute'],
              ['7-Day Task', 'Up to $31 a day'],
              ['Golden Host', 'Weekly base salary'],
              ['Weekly Ranking', 'Up to 5,000,000 gems ($500)'],
              ['Gem value', '10,000 gems = $1'],
            ],
          },
          {
            caption: { en: 'Normal Host Task', hi: 'नॉर्मल होस्ट टास्क' },
            headers: [
              { en: 'Level', hi: 'स्तर' },
              { en: 'Gift Income (Gems)', hi: 'गिफ्ट आय (Gems)' },
              { en: 'Work Needed', hi: 'आवश्यक समय' },
              { en: 'Host Reward', hi: 'होस्ट रिवार्ड' },
              { en: 'Agent Reward (A5)', hi: 'एजेंट रिवार्ड (A5)' },
            ],
            rows: [
              ['1', '500,000', '5 days, 15 hours', '$12', '$2'],
              ['2', '1,000,000', '4 days, 15 hours', '$16', '$2.50'],
              ['3', '2,000,000', '4 days, 12 hours', '$25', '$3.50'],
              ['4', '5,000,000', '4 days, 10 hours', '$45', '$7.50'],
            ],
          },
          {
            caption: { en: 'Golden Host Task ($40 Hosts, Single Week)', hi: 'गोल्डन होस्ट टास्क ($40 होस्ट्स, एकल सप्ताह)' },
            headers: [
              { en: 'Level', hi: 'स्तर' },
              { en: 'Gift Income (Gems)', hi: 'गिफ्ट आय (Gems)' },
              { en: 'Work Needed', hi: 'आवश्यक समय' },
              { en: 'Host Reward', hi: 'होस्ट रिवार्ड' },
              { en: 'Agent Reward (A5)', hi: 'एजेंट रिवार्ड (A5)' },
            ],
            rows: [
              ['1', '1,500,000', '4 days, 12 hours', '$40', '$4.50'],
              ['2', '6,000,000', '4 days, 12 hours', '$100', '$7.50'],
              ['3', '12,000,000', '4 days, 10 hours', '$180', '$12.50'],
              ['4', '33,000,000', '3 days, 10 hours', '$250', '$25'],
            ],
          },
          {
            caption: { en: 'Golden Host Task ($80 Hosts, Single Week)', hi: 'गोल्डन होस्ट टास्क ($80 होस्ट्स, एकल सप्ताह)' },
            headers: [
              { en: 'Level', hi: 'स्तर' },
              { en: 'Gift Income (Gems)', hi: 'गिफ्ट आय (Gems)' },
              { en: 'Work Needed', hi: 'आवश्यक समय' },
              { en: 'Host Reward', hi: 'होस्ट रिवार्ड' },
              { en: 'Agent Reward (A5)', hi: 'एजेंट रिवार्ड (A5)' },
            ],
            rows: [
              ['1', '3,000,000', '4 days, 12 hours', '$80', '$7.50'],
              ['2', '7,000,000', '4 days, 12 hours', '$130', '$10.50'],
              ['3', '16,500,000', '4 days, 10 hours', '$270', '$27.50'],
              ['4', '50,000,000', '3 days, 10 hours', '$390', '$37.50'],
            ],
          },
          {
            caption: { en: '7-Day Task (India, Bangladesh, Pakistan)', hi: '7-डे टास्क (भारत, बांग्लादेश, पाकिस्तान)' },
            headers: [
              { en: 'Level', hi: 'स्तर' },
              { en: '7-Day Income (Gems)', hi: '7-दिन आय (Gems)' },
              { en: 'Gems / Hr', hi: 'Gems / घंटा' },
              { en: 'Paid Hrs / Day', hi: 'पेड घंटे / दिन' },
              { en: '7-Day Lucky Income', hi: '7-दिन लकी आय' },
              { en: 'Daily Lucky Bonus', hi: 'दैनिक लकी बोनस' },
            ],
            rows: [
              ['8', '20,000,000+', '70,000', '3', '12,000,000', '100,000'],
              ['7', '12,000,000', '48,000', '3', '1,000,000', '80,000'],
              ['6', '6,000,000', '30,000', '3', '550,000', '35,000'],
              ['5', '2,500,000', '14,000', '3', '330,000', '20,000'],
              ['4', '1,000,000', '8,500', '3', '140,000', '12,000'],
              ['3', '300,000', '4,000', '2', '80,000', '6,000'],
              ['2', '150,000', '2,200', '2', '40,000', '3,000'],
              ['1', '50,000', '1,500', '1', '20,000', '1,500'],
              ['0', 'No minimum', '1,200', '1', '0', '1,000'],
            ],
          },
        ],
      },
      {
        id: 'rankings-withdrawals',
        partLabel: { en: 'Part 1: Rankings, Withdrawals & Face Check', hi: 'भाग 1: रैंकिंग, विथड्रॉल और फेस वेरिफिकेशन' },
        heading: { en: 'Weekly/Daily Rankings, Withdrawals & Agency Change Rules', hi: 'साप्ताहिक/दैनिक रैंकिंग, विथड्रॉल और एजेंसी बदलने के नियम' },
        bullets: [
          { en: 'Withdrawals: Profile > Gems > Withdrawal Methods > select region & method (UPI, bank, PayPal, Epay) > enter account holder email & submit. Minimum $10, arrives within 24 hours.', hi: 'विथड्रॉल: Profile > Gems > Withdrawal Methods (UPI, बैंक, PayPal, Epay)। न्यूनतम $10, 24 घंटे में भुगतान।' },
          { en: 'Compliance: Users must be 18+, real-person face check must match the broadcaster on camera (or permanent ban), real unedited cover photo with no rival app logos.', hi: 'नियम: 18+ अनिवार्य, कैमरे पर वही व्यक्ति होना चाहिए जिसने फेस चेक किया है, वास्तविक व स्पष्ट कवर फोटो।' },
          { en: 'Change Agency: hosts can request an agency change once every 14 days. If an agency is inactive for more than 14 days, the host leaves automatically.', hi: 'एजेंसी बदलना: हर 14 दिन में एक बार अनुरोध संभव है। यदि एजेंसी 14 दिन से अधिक निष्क्रिय रहे तो होस्ट स्वतः मुक्त हो जाता है।' },
        ],
        tables: [
          {
            caption: { en: 'Weekly Ranking Rewards', hi: 'साप्ताहिक रैंकिंग रिवार्ड्स' },
            headers: [
              { en: 'Rank', hi: 'रैंक' },
              { en: 'Reward (Gems)', hi: 'रिवार्ड (Gems)' },
              { en: 'Charm Points Needed', hi: 'आवश्यक चार्म पॉइंट्स' },
            ],
            rows: [
              ['1', '5,000,000', '35 million'],
              ['2', '2,000,000', '30 million'],
              ['3', '1,000,000', '30 million'],
              ['4', '500,000', '25 million'],
              ['5', '400,000', '20 million'],
              ['6', '300,000', '20 million'],
              ['7', '250,000', '15 million'],
              ['8', '200,000', '15 million'],
              ['9', '180,000', '15 million'],
              ['10', '150,000', '10 million'],
            ],
          },
          {
            caption: { en: 'Hourly & Daily Ranking Perks', hi: 'घंटेवार और दैनिक रैंकिंग लाभ' },
            headers: [
              { en: 'Rank', hi: 'रैंक' },
              { en: 'Hourly Title (1 hr)', hi: 'घंटेवार शीर्षक' },
              { en: 'Room Popularity', hi: 'रूम पॉपुलैरिटी' },
              { en: 'Daily Frame & Title (1 day)', hi: 'दैनिक फ्रेम व शीर्षक' },
            ],
            rows: [
              ['1', 'Hour Top 1', '+5,000', 'Daily Top 1'],
              ['2', 'Hour Top 2', '+4,500', 'Daily Top 2'],
              ['3', 'Hour Top 3', '+4,000', 'Daily Top 3'],
              ['4 to 10', 'Hour Top 4–10', '+500 to 3,500', 'None'],
            ],
          },
        ],
        images: [
          { src: '/images/policies/crush-live/face-verify-1.webp', caption: { en: '1. Tap Real person detection', hi: '1. Real person detection टैप करें' } },
          { src: '/images/policies/crush-live/face-verify-2.webp', caption: { en: '2. Upload your photo and tap Go', hi: '2. फोटो अपलोड करें और Go टैप करें' } },
          { src: '/images/policies/crush-live/face-verify-3.webp', caption: { en: '3. Review successful', hi: '3. वेरिफिकेशन सफल' } },
        ],
      },
      {
        id: 'agency-policy',
        partLabel: { en: 'Part 2: Agency Policy', hi: 'भाग 2: एजेंसी नीति' },
        heading: { en: 'A1–A5 Commission Slabs, Game Rewards & Inviting Teams', hi: 'A1–A5 कमीशन स्लैब, गेम रिवार्ड्स और टीम जोड़ना' },
        bullets: [
          { en: 'Register using Livengage’s official Crush Live Agent invite link, enter your Crush Live ID, tap Code, and submit the in-app verification code.', hi: 'Livengage के आधिकारिक Crush Live एजेंट लिंक से ID दर्ज करें और इन-ऐप कोड से पुष्टि करें।' },
          { en: 'Agencies also earn a bonus on the income of new hosts during their first 14 days.', hi: 'एजेंसियों को नए होस्ट्स के पहले 14 दिनों की आय पर अतिरिक्त बोनस मिलता है।' },
          { en: 'Host calculation example: 10 hosts × 1,000,000 gems = 10,000,000 gems ($1,000) → A2 (8%) = 800,000 gems ($80).', hi: 'होस्ट उदाहरण: 10 होस्ट्स × 1M gems = 10M gems ($1,000) → स्तर A2 (8%) = 800,000 gems ($80)।' },
          { en: 'Sub-agent formula: (your rate − their rate) × their income. Example: 12% vs 4% on $300 = $24. Same-tier sub-agents earn no spread.', hi: 'सब-एजेंट सूत्र: (आपकी दर − उनकी दर) × उनकी आय। समान स्तर पर कोई स्प्रेड नहीं मिलता।' },
          { en: 'Important host window: a host can ONLY be invited to an agency within 7 days of registering on Crush Live (Profile > Add Host).', hi: 'महत्वपूर्ण नियम: नए होस्ट को रजिस्ट्रेशन के केवल 7 दिनों के भीतर एजेंसी में जोड़ा जा सकता है (Profile > Add Host)।' },
        ],
        tables: [
          {
            caption: { en: 'Crush Live 30-Day Agency Commission Tiers (A1–A5)', hi: 'Crush Live 30-दिन एजेंसी कमीशन स्तर (A1–A5)' },
            headers: [
              { en: 'Level', hi: 'स्तर' },
              { en: '30-Day Income (Gems)', hi: '30-दिन की आय (Gems)' },
              { en: 'Commission Rate', hi: 'कमीशन दर' },
            ],
            rows: [
              ['A5', '200,000,001 and above', '20%'],
              ['A4', '100,000,001 to 200,000,000', '16%'],
              ['A3', '30,000,001 to 100,000,000', '12%'],
              ['A2', '5,000,001 to 30,000,000', '8%'],
              ['A1', '0 to 5,000,000', '4%'],
            ],
          },
          {
            caption: { en: 'Other Official Ways to Earn', hi: 'कमाई के अन्य आधिकारिक तरीके' },
            headers: [
              { en: 'Activity', hi: 'गतिविधि' },
              { en: 'Reward', hi: 'रिवार्ड' },
            ],
            rows: [
              ['Invited user plays 10,000 coins of games', '20 gems'],
              ['User plays 10,000 coins in your live or party room', '30 gems'],
              ['Tasks', 'Golden Host, invitation, and other task rewards'],
              ['First place in weekly charm ranking', '$500'],
            ],
          },
        ],
        images: [
          { src: '/images/policies/crush-live/invite-host-1.webp', caption: { en: 'Add Host Step 1: Tap Add host', hi: 'होस्ट जोड़ें 1: Add host टैप करें' } },
          { src: '/images/policies/crush-live/invite-host-2.webp', caption: { en: 'Add Host Step 2: Enter ID & search', hi: 'होस्ट जोड़ें 2: ID डालें और खोजें' } },
          { src: '/images/policies/crush-live/invite-host-3.webp', caption: { en: 'Add Host Step 3: Confirm Add host', hi: 'होस्ट जोड़ें 3: पुष्टि करें' } },
          { src: '/images/policies/crush-live/invite-subagent-1.webp', caption: { en: 'Sub-Agent Step 1: Tap Invite agent', hi: 'सब-एजेंट 1: Invite agent टैप करें' } },
          { src: '/images/policies/crush-live/invite-subagent-2.webp', caption: { en: 'Sub-Agent Step 2: Copy or share link', hi: 'सब-एजेंट 2: लिंक कॉपी/शेयर करें' } },
          { src: '/images/policies/crush-live/invite-subagent-3.webp', caption: { en: 'Sub-Agent Step 3: Track sub-agents', hi: 'सब-एजेंट 3: सब-एजेंट्स ट्रैक करें' } },
        ],
      },
    ],
    faqs: [
      {
        question: { en: 'Within how many days must a new host be invited to a Crush Live agency?', hi: 'नए होस्ट को कितने दिनों के भीतर Crush Live एजेंसी में जोड़ा जा सकता है?' },
        answer: { en: 'A newly registered Crush Live host can only be invited within 7 days of signing up.', hi: 'नए रजिस्टर्ड Crush Live होस्ट को साइनअप के केवल 7 दिनों के भीतर जोड़ा जा सकता है।' },
      },
      {
        question: { en: 'How fast are Crush Live payouts processed?', hi: 'Crush Live विथड्रॉल कितने समय में आता है?' },
        answer: { en: 'Minimum withdrawal is $10 (10,000 gems = $1) via UPI, bank, PayPal, or Epay and arrives within 24 hours.', hi: 'न्यूनतम $10 (10,000 gems = $1) से UPI, बैंक, PayPal या Epay के जरिए 24 घंटे के भीतर भुगतान आता है।' },
      },
    ],
    disclaimer: STANDARD_DISCLAIMER,
  },

  vone: {
    appId: 'vone',
    status: 'pending',
    documentDate: {
      en: 'Status: Dedicated Vone App Policy Document Pending Official Upload',
      hi: 'स्थिति: Vone App का समर्पित नीति दस्तावेज़ आधिकारिक अपलोड हेतु लंबित',
    },
    pdfUrl: null,
    overview: {
      en: 'Livengage maintains strict policy accuracy and never substitutes another platform’s policy document without approval. A dedicated Vone App policy PDF is currently pending official upload. In the meantime, verified Vone App Agent Registration and official Google Play / Apple App Store downloads are live on our Vone App Agency page.',
      hi: 'Livengage सख्त नीति सटीकता का पालन करता है और बिना स्वीकृति किसी अन्य ऐप की नीति को विकल्प के रूप में नहीं दिखाता। Vone App के लिए समर्पित नीति PDF अभी आधिकारिक अपलोड हेतु लंबित है।',
    },
    highlights: [
      { label: { en: 'Policy PDF Status', hi: 'नीति PDF स्थिति' }, value: 'Pending Confirmation' },
      { label: { en: 'Agent Registration', hi: 'एजेंट रजिस्ट्रेशन' }, value: 'Active (100% Free)' },
      { label: { en: 'Official Stores', hi: 'आधिकारिक स्टोर' }, value: 'Google Play & Apple App Store' },
      { label: { en: 'Live Support', hi: 'सहायता' }, value: 'WhatsApp +91 87968 02120' },
    ],
    sections: [
      {
        id: 'pending-notice',
        partLabel: { en: 'Policy Status', hi: 'नीति स्थिति' },
        heading: { en: 'Dedicated Vone App Policy Pending Official Confirmation', hi: 'समर्पित Vone App नीति आधिकारिक पुष्टि हेतु लंबित' },
        intro: {
          en: 'Because Livengage does not fabricate commission schedules, payment rules, or substitute another storefront’s PDF without explicit sign-off, this page holds the official Vone App policy slot until the Vone-specific policy document is published.',
          hi: 'Livengage कभी भी काल्पनिक कमीशन दरें या भुगतान नियम नहीं बनाता। Vone App के लिए समर्पित नीति दस्तावेज़ स्वीकृत होने तक यह पेज आधिकारिक स्थिति दर्शाता है।',
        },
        bullets: [
          { en: 'Official Vone App Android & iOS links are verified and active on /vone-app-agency.', hi: 'आधिकारिक Vone App Android और iOS डाउनलोड लिंक /vone-app-agency पर सक्रिय हैं।' },
          { en: 'South Asia agents should verify face authentication and current Wealth Level requirements inside the Vone Agent Portal or with our WhatsApp coordinators.', hi: 'दक्षिण एशिया के एजेंट्स Vone एजेंट पोर्टल या हमारी WhatsApp टीम से नवीनतम फेस वेरिफिकेशन व Wealth Level शर्तों की पुष्टि करें।' },
          { en: 'Never pay any upfront fee — Livengage agent onboarding is always 100% free.', hi: 'कभी कोई अग्रिम शुल्क न दें — Livengage एजेंट ऑनबोर्डिंग हमेशा 100% मुफ्त है।' },
        ],
      },
    ],
    faqs: [
      {
        question: { en: 'Why are Vone App commission tables not listed here yet?', hi: 'यहाँ अभी Vone App की कमीशन तालिकाएँ क्यों नहीं हैं?' },
        answer: { en: 'Our policy standard requires publishing only dedicated, officially verified documents for each app. Once the Vone-specific PDF is approved, all structured HTML tables and the downloadable PDF will appear on this page.', hi: 'हम प्रत्येक ऐप के लिए केवल आधिकारिक रूप से सत्यापित दस्तावेज़ ही प्रकाशित करते हैं। Vone-विशिष्ट PDF स्वीकृत होते ही संपूर्ण तालिकाएँ यहाँ प्रकाशित की जाएंगी।' },
      },
    ],
    disclaimer: STANDARD_DISCLAIMER,
  },

  takka: {
    appId: 'takka',
    status: 'pending',
    documentDate: {
      en: 'Status: Official Takka Policy Document Pending Verification',
      hi: 'स्थिति: आधिकारिक Takka नीति दस्तावेज़ सत्यापन हेतु लंबित',
    },
    pdfUrl: null,
    overview: {
      en: 'Official Takka (Taka – Chat Room, Live Stream) Host Registration, Agent Registration, and verified Android/iOS store downloads are active on /takka-agency. A dedicated official Takka policy PDF is currently pending upload — Livengage never fabricates commission rates or payment policies.',
      hi: 'आधिकारिक Takka (Taka – Chat Room, Live Stream) होस्ट रजिस्ट्रेशन, एजेंट रजिस्ट्रेशन और वेरिफाइड Android/iOS डाउनलोड /takka-agency पर सक्रिय हैं। आधिकारिक Takka नीति PDF अभी सत्यापन हेतु लंबित है — Livengage कभी काल्पनिक कमीशन दरें नहीं बनाता।',
    },
    highlights: [
      { label: { en: 'Policy PDF Status', hi: 'नीति PDF स्थिति' }, value: 'Pending Confirmation' },
      { label: { en: 'Host Registration', hi: 'होस्ट रजिस्ट्रेशन' }, value: 'Active via Livengage' },
      { label: { en: 'Agent Registration', hi: 'एजेंट रजिस्ट्रेशन' }, value: 'Active via Livengage' },
      { label: { en: 'App Store Listing', hi: 'ऐप स्टोर नाम' }, value: 'Taka – Chat Room, Live Stream' },
    ],
    sections: [
      {
        id: 'pending-notice',
        partLabel: { en: 'Policy Status', hi: 'नीति स्थिति' },
        heading: { en: 'Official Takka Policy Document Pending Approval', hi: 'आधिकारिक Takka नीति दस्तावेज़ स्वीकृति लंबित' },
        intro: {
          en: 'Livengage will publish Takka’s full commission tiers, host targets, and payout schedules here as soon as the authoritative Takka policy document is supplied and verified.',
          hi: 'आधिकारिक Takka नीति दस्तावेज़ प्राप्त और सत्यापित होते ही हम सभी कमीशन स्लैब, होस्ट लक्ष्य और पेआउट नियम यहाँ प्रकाशित करेंगे।',
        },
        bullets: [
          { en: 'Both official Host Registration and Agent Registration links are live on /takka-agency.', hi: 'आधिकारिक होस्ट और एजेंट रजिस्ट्रेशन दोनों लिंक /takka-agency पर उपलब्ध हैं।' },
          { en: 'Always check the live commission and withdrawal policy inside your official Takka dashboard after binding.', hi: 'अकाउंट बाइंड होने के बाद आधिकारिक Takka डैशबोर्ड में वर्तमान कमीशन और विथड्रॉल नियम देखें।' },
          { en: 'Message our WhatsApp onboarding team (+91 87968 02120) for current Takka onboarding assistance.', hi: 'वर्तमान Takka ऑनबोर्डिंग सहायता के लिए हमारी WhatsApp टीम (+91 87968 02120) से संपर्क करें।' },
        ],
      },
    ],
    faqs: [
      {
        question: { en: 'When will Takka’s commission and payout policy PDF be added?', hi: 'Takka की कमीशन और पेआउट नीति PDF कब जोड़ी जाएगी?' },
        answer: { en: 'As soon as the official Takka policy document is received and verified, we will publish the complete HTML guide and downloadable PDF here without relying on unverified third-party claims.', hi: 'आधिकारिक Takka नीति दस्तावेज़ प्राप्त और सत्यापित होते ही हम यहाँ पूरी HTML गाइड और PDF अपलोड कर देंगे।' },
      },
    ],
    disclaimer: STANDARD_DISCLAIMER,
  },

  'poppo-live': {
    appId: 'poppo-live',
    status: 'unpublished',
    documentDate: {
      en: 'Internal Policy Reference (Unpublished / Excluded from Public Navigation Pending Approval)',
      hi: 'आंतरिक नीति संदर्भ (स्वीकृति लंबित होने के कारण सार्वजनिक नेविगेशन से बाहर)',
    },
    pdfUrl: '/policies/poppo-live-policy.pdf',
    overview: {
      en: 'Complete structured policy prepared from the supplied Poppo Live Policy Guide (Part 1: Host Policy, Part 2: Agency Policy, Part 3: Coin Seller Policy, Part 4: Rocket, Star & S-Idol Policy). Kept unpublished (noindex) and excluded from public navigation until approved.',
      hi: 'प्रदान किए गए Poppo Live नीति गाइड से तैयार संपूर्ण संरचित नीति संदर्भ (स्वीकृति तक सार्वजनिक नेविगेशन और सर्च इंडेक्स से बाहर)।',
    },
    highlights: [
      { label: { en: 'Point Value', hi: 'पॉइंट मूल्य' }, value: '10,000 points = $1' },
      { label: { en: 'Agency Commission', hi: 'एजेंसी कमीशन' }, value: '4% to 20% (D to S, 30-day)' },
      { label: { en: 'South Asia Rule', hi: 'दक्षिण एशिया नियम' }, value: 'Wealth Level 3 required' },
      { label: { en: 'Withdrawals', hi: 'विथड्रॉल' }, value: 'Multiples of $10, within 24h' },
    ],
    sections: [
      {
        id: 'host-policy',
        partLabel: { en: 'Part 1: Host Policy', hi: 'भाग 1: होस्ट नीति' },
        heading: { en: 'Host Onboarding, Hourly Task Levels (S–I), Rankings & Withdrawals', hi: 'होस्ट जॉइनिंग, घंटेवार टास्क (S–I), रैंकिंग और विथड्रॉल' },
        bullets: [
          { en: 'Male hosts require Wealth Level 5 before going live ($10 recharge sent as gifts).', hi: 'पुरुष होस्ट्स को लाइव जाने के लिए Wealth Level 5 ($10 कॉइन रिचार्ज व गिफ्ट) आवश्यक है।' },
          { en: 'Earnings: 70% of gift value, 4 points per message, hourly salary reward (~$100–$300/wk), 10,000 points = $1.', hi: 'कमाई: गिफ्ट्स का 70%, प्रति मैसेज 4 पॉइंट्स, घंटेवार टास्क रिवार्ड, 10,000 पॉइंट्स = $1।' },
          { en: 'Withdraw in multiples of $10 within 24 hours via Epay, USDT, Binance, or bank transfer. One person, one face-verified account.', hi: 'Epay, USDT, Binance या बैंक से 24 घंटे में $10 के गुणकों में विथड्रॉल। प्रति व्यक्ति एक फेस-वेरिफाइड अकाउंट।' },
        ],
        tables: [
          {
            caption: { en: 'Poppo Live Hourly Task Reward Levels (UTC+8, Claim Same Day)', hi: 'Poppo Live घंटेवार टास्क स्तर (UTC+8)' },
            headers: [
              { en: 'Level', hi: 'स्तर' },
              { en: 'Last 7 Days (Points)', hi: 'पिछले 7 दिन (Points)' },
              { en: 'Points / Hour', hi: 'पॉइंट्स / घंटा' },
              { en: 'Paid Hours / Day', hi: 'पेड घंटे / दिन' },
            ],
            rows: [
              ['S', '50,000,000', '120,000', '4'],
              ['A', '22,000,000', '70,000', '4'],
              ['B', '10,000,000', '50,000', '3'],
              ['C', '7,000,000', '40,000', '3'],
              ['D', '4,000,000', '28,000', '3'],
              ['E', '2,000,000', '18,000', '3'],
              ['F', '1,200,000', '12,000', '3'],
              ['G', '900,000', '9,000', '3'],
              ['H', '300,000', '5,000', '2'],
              ['I', '150,000', '3,000', '2'],
            ],
          },
          {
            caption: { en: 'Ranking Rewards', hi: 'रैंकिंग रिवार्ड्स' },
            headers: [
              { en: 'Rank Type', hi: 'रैंक प्रकार' },
              { en: 'How It Is Scored', hi: 'गणना विधि' },
              { en: 'Key Conditions', hi: 'मुख्य शर्तें' },
            ],
            rows: [
              ['Live', 'Points from live streams over past 3 days', '≥1 hour live; excludes task & ranking rewards; claim daily'],
              ['Wish', 'Number of wishes completed', 'Top 20 earn every minute from 960,000 pts daily; claim resets count'],
              ['Tips', '(Winning amount − bet amount) × 1%', 'Restarts Monday 00:00 UTC+8; claim daily'],
            ],
          },
        ],
        images: [
          { src: '/images/policies/poppo-live/host-bind-1.webp', caption: { en: '1. Tap My agent', hi: '1. My agent टैप करें' } },
          { src: '/images/policies/poppo-live/host-withdraw-1.webp', caption: { en: 'Host Withdrawal menu', hi: 'होस्ट विथड्रॉल मेनू' } },
          { src: '/images/policies/poppo-live/cover-rejected-examples.webp', caption: { en: 'Rejected cover examples: blurry, bordered, covered face, back view, scenery', hi: 'अस्वीकृत कवर उदाहरण' } },
        ],
      },
      {
        id: 'agency-policy',
        partLabel: { en: 'Part 2: Agency Policy', hi: 'भाग 2: एजेंसी नीति' },
        heading: { en: 'South Asia Wealth Level 3 & 30-Day Commission Tiers (D–S)', hi: 'दक्षिण एशिया Wealth Level 3 और 30-दिन कमीशन स्लैब (D–S)' },
        callout: {
          tone: 'warning',
          text: {
            en: 'South Asia Requirement: Users in Afghanistan, Bangladesh, Bhutan, India, Maldives, Nepal, Pakistan, and Sri Lanka must reach Wealth Level 3 before applying as an agency.',
            hi: 'दक्षिण एशिया नियम: अफगानिस्तान, बांग्लादेश, भूटान, भारत, मालदीव, नेपाल, पाकिस्तान और श्रीलंका के यूज़र्स को आवेदन से पहले Wealth Level 3 पूरा करना अनिवार्य है।',
          },
        },
        bullets: [
          { en: 'Host commission = host earnings × your rate, credited when the gift lands (Live & Party gifts only). $1 buys up to 9,500 coins; a 10,000-coin gift gives the host 7,000 points.', hi: 'होस्ट कमीशन = होस्ट की कमाई × आपकी दर (गिफ्ट मिलने पर तुरंत क्रेडिट)।' },
          { en: 'Invited agent reward = (your rate − their rate) × their total host income. Agents in India receive this as coins in the coin trading wallet; others receive points.', hi: 'इनवाइटेड एजेंट रिवार्ड = (आपकी दर − उनकी दर) × उनकी कुल होस्ट आय। भारत में यह कॉइन ट्रेडिंग वॉलेट में मिलता है।' },
        ],
        tables: [
          {
            caption: { en: 'Poppo Live 30-Day Agency Commission Tiers', hi: 'Poppo Live 30-दिन एजेंसी कमीशन स्तर' },
            headers: [
              { en: 'Level', hi: 'स्तर' },
              { en: '30-Day Earnings From (Points)', hi: '30-दिन की आय (Points)' },
              { en: 'Live Rate', hi: 'लाइव दर' },
              { en: 'Match & Chat Rate', hi: 'मैच व चैट दर' },
            ],
            rows: [
              ['D', '0', '4%', '4%'],
              ['C', '2,000,000', '8%', '8%'],
              ['B', '10,000,000', '12%', '12%'],
              ['A', '50,000,000', '16%', '16%'],
              ['S', '150,000,000', '20%', '20%'],
            ],
          },
        ],
        images: [
          { src: '/images/policies/poppo-live/agency-register-1.webp', caption: { en: 'Agency registration step 1: copy Poppo ID', hi: 'एजेंसी रजिस्ट्रेशन: Poppo ID कॉपी करें' } },
          { src: '/images/policies/poppo-live/agency-dashboard-overview.webp', caption: { en: 'Agent dashboard overview (team, points, coins, rate, earnings)', hi: 'एजेंट डैशबोर्ड अवलोकन' } },
          { src: '/images/policies/poppo-live/agency-withdraw-1.webp', caption: { en: 'Agency commission withdrawal: Home > Agent > Remaining Points', hi: 'एजेंसी कमीशन विथड्रॉल' } },
        ],
      },
      {
        id: 'coin-seller-and-programs',
        partLabel: { en: 'Parts 3 & 4: Coin Seller, Rocket, Star & S-Idol', hi: 'भाग 3 व 4: कॉइन सेलर, Rocket, Star व S-Idol' },
        heading: { en: 'Coin Seller, Rocket Host, Star Host & S-Idol / SS-Idol Tables', hi: 'कॉइन सेलर, Rocket, Star और S-Idol / SS-Idol तालिकाएँ' },
        bullets: [
          { en: 'Official Coin Seller: registered agent with EITHER ≥5 active hosts (6+ hrs/7d) & $2,000 single coin transaction, OR $6,000 single transaction. Stock rate: 9,200–9,900 coins per $1 / per 10,000 points. Transfers are irreversible.', hi: 'आधिकारिक कॉइन सेलर: या तो ≥5 सक्रिय होस्ट्स व $2,000 सिंगल लेनदेन, या $6,000 सिंगल लेनदेन। दर: 9,200–9,900 कॉइन प्रति $1।' },
          { en: 'Rocket Host: ≥45s talent video, activate tag at 500,000 pts + 4 hrs/wk (Solo Live only, max 2 hrs/day). Star Host: existing Rocket/S-Idol with ≥2,500,000 pts ($250)/wk for 3 consecutive weeks.', hi: 'Rocket Host: ≥45 सेकंड टैलेंट वीडियो, 500k पॉइंट्स व 4 घंटे/सप्ताह। Star Host: लगातार 3 सप्ताह ≥2.5M पॉइंट्स।' },
          { en: 'S-Idol / SS-Idol: open to men and women with ≥45s video & ≥3 fan club members. SS-Idol doubles live-hour targets when prior month income ≥40,000,000 points (no doubling first month). Daily tasks switched off.', hi: 'S-Idol / SS-Idol: महिला व पुरुष दोनों के लिए, ≥3 फैन क्लब सदस्य आवश्यक।' },
        ],
        tables: [
          {
            caption: { en: 'Rocket Host Weekly Targets & Weekly Ranking', hi: 'Rocket Host साप्ताहिक लक्ष्य और रैंकिंग' },
            headers: [
              { en: 'Weekly Target', hi: 'साप्ताहिक लक्ष्य' },
              { en: 'Reward', hi: 'रिवार्ड' },
            ],
            rows: [
              ['4 hours live', '$5'],
              ['8 hours live', '$5'],
              ['500,000 / 1M / 2M / 4M / 6M / 8M points', '$5 at each milestone'],
              ['10,000,000 points', '7-day Super Rocket tag'],
              ['Rocket Ranking: #1 / #2 / #3 / #4 / #5', '$120 / $60 / $40 / $30 / $20'],
              ['Rocket Ranking: #6–7 / #8–10 / #11–20 / #21–30 / #31–40 / #41–50', '$10 / $8 / $5 / $3 / $2 / $1'],
            ],
          },
          {
            caption: { en: 'Star Host Weekly Targets & S-Idol / SS-Idol Monthly Targets', hi: 'Star Host साप्ताहिक व S-Idol / SS-Idol मासिक लक्ष्य' },
            headers: [
              { en: 'Program Target', hi: 'लक्ष्य' },
              { en: 'Standard / S-Idol', hi: 'S-Idol / मानक' },
              { en: 'SS-Idol*', hi: 'SS-Idol*' },
            ],
            rows: [
              ['Star Host: 12h / 18h / 24h live', '80,000 / 40,000 / 80,000 pts', 'Ranking up to 200,000 pts (18h needed)'],
              ['S-Idol Weekly Tags: 500k / 2M / 10M pts', 'Bronze / Silver / Gold', 'Same'],
              ['Monthly 6h / 12h / 18h / 24h / 30h live', '$6 each milestone', '$12 each milestone'],
              ['Monthly 500k / 2.5M / 5M / 9M pts', '$5 / $10 / $20 / $40', '$5 / $10 / $20 / $40'],
              ['Monthly 20M / 40M / 60M pts', '$60 / $60 / $80', '$60 / $60 / $80'],
              ['Extra: 50 hours live', '$10', '$10'],
            ],
          },
        ],
        images: [
          { src: '/images/policies/poppo-live/star-host-page.webp', caption: { en: 'Star Host page: open and tap Go to claim Monday reward', hi: 'Star Host पेज अवलोकन' } },
        ],
      },
    ],
    faqs: [],
    disclaimer: STANDARD_DISCLAIMER,
  },
};
