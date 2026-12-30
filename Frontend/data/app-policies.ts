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
  hi: 'Kripya dhyan dein: Ye commission rates, task targets aur rewards respective platform dwara set aur pay kiye jaate hain aur wo inhe kabhi bhi update kar sakte hain. Bharosa karne se pehle official app mein latest figures zaroor check karein. Income individual aur team activity par depend karti hai aur iski koi guarantee nahi hai. Livengage se judna 100% free hai.',
};

export const APP_POLICIES: Record<PartnerAppId, AppPolicyDocument> = {
  chamet: {
    appId: 'chamet',
    status: 'verified',
    documentDate: {
      en: 'Source Document: Chamet Policy Guide (Livengage Official Archive, Dec 2026)',
      hi: 'Source Document: Chamet Policy Guide (Livengage Official Archive, Dec 2026)',
    },
    pdfUrl: '/policies/chamet-policy.pdf',
    overview: {
      en: 'Complete verified Host Policy and Agency Policy for Chamet (known as Chill Chat in India), converted verbatim from the official Chamet Policy Guide provided by Livengage.',
      hi: 'Chamet (India mein Chill Chat ke naam se jaana jata hai) ki poori verified Host Policy aur Agency Policy — official Chamet Policy Guide se tayar ki gayi.',
    },
    highlights: [
      { label: { en: 'Host Eligibility', hi: 'Host Eligibility' }, value: 'Female hosts, 18+ only' },
      { label: { en: 'Bean Conversion', hi: 'Bean Value' }, value: '10,000 beans = $1' },
      { label: { en: 'Min Withdrawal', hi: 'Minimum Withdrawal' }, value: '$10 (multiples of $10, daily)' },
      { label: { en: 'Agency Tiers', hi: 'Agency Slabs' }, value: '5% to 24% (30-day rolling)' },
    ],
    sections: [
      {
        id: 'host-policy',
        partLabel: { en: 'Part 1: Host Policy', hi: 'Part 1: Host Policy' },
        heading: { en: 'Joining as a Chamet Host & Earning Rules', hi: 'Chamet Host Joining aur Earning Rules' },
        intro: {
          en: 'Female hosts aged 18 or over can join via the official Livengage host registration link. Face verification is mandatory before streaming or withdrawing.',
          hi: '18 saal ya usse zyada umr ki female hosts official Livengage host link se jud sakti hain. Streaming ya withdrawal se pehle face verification zaroori hai.',
        },
        bullets: [
          { en: 'Open Livengage’s official Chamet Host Registration link and verify your phone number or email.', hi: 'Livengage ka official Chamet Host Registration link kholein aur apna phone number ya email verify karein.' },
          { en: 'Install Chamet (or Chill Chat in India) and sign in using the exact same phone number or email.', hi: 'Chamet (ya India mein Chill Chat) install karein aur usi same phone number ya email se login karein.' },
          { en: 'Complete Face Verification: Profile > My Earnings > Withdraw > Face Verification.', hi: 'Face Verification poora karein: Profile > My Earnings > Withdraw > Face Verification.' },
        ],
        callout: {
          tone: 'warning',
          text: {
            en: 'Female hosts only, aged 18 or over. You cannot stream or withdraw until face verification is completed.',
            hi: 'Sirf 18+ female hosts. Face verification poora kiye bina streaming ya withdrawal possible nahi hai.',
          },
        },
        tables: [
          {
            caption: { en: 'Host Earnings Breakdown', hi: 'Host Earning Details' },
            headers: [
              { en: 'Source', hi: 'Source' },
              { en: 'You Receive', hi: 'Aapko Milta Hai' },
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
              hi: 'Host onboarding steps: 1. Verify  2. Download  3. My Beans  4. Withdraw  5. Face verification  6. Start karein',
            },
          },
        ],
      },
      {
        id: 'host-withdrawals',
        partLabel: { en: 'Part 1: Withdrawals & MetWallet', hi: 'Part 1: Withdrawal aur MetWallet' },
        heading: { en: 'Daily Withdrawals & MetWallet Setup', hi: 'Daily Withdrawal aur MetWallet Setup' },
        bullets: [
          { en: 'Withdraw daily from the previous day’s earnings. Minimum withdrawal is $10, in multiples of $10; any remainder carries forward.', hi: 'Pichle din ki kamai se daily withdrawal. Minimum $10 ($10 ke multiples mein); bacha hua balance aage carry forward hota hai.' },
          { en: 'Chamet pays hosts directly (in Bahrain, the agent receives and passes on the salary).', hi: 'Chamet hosts ko seedha payment karta hai (Bahrain mein agent payment receive karke host ko deta hai).' },
          { en: 'If a user receives a refund through Google, Apple, or another payment channel, the refunded amount is deducted from the host concerned.', hi: 'Agar koi user Google, Apple ya kisi aur channel se refund leta hai, to wo amount concerned host se deduct hota hai.' },
          { en: 'Outside India, withdrawals go through MetWallet (Profile > Beans > Withdraw > MetWallet). Hosts in India can use Epay or bank withdrawal instead.', hi: 'India ke bahar MetWallet se withdrawal hota hai. India mein Epay ya direct bank withdrawal available hain.' },
          { en: 'Use the same phone number or email on both accounts. Each user may hold only one MetWallet.', hi: 'Dono accounts mein same phone number ya email use karein. Ek user sirf ek MetWallet rakh sakta hai.' },
        ],
        tables: [
          {
            caption: { en: 'MetWallet Verification Levels & Daily Limits', hi: 'MetWallet Verification Levels aur Daily Limit' },
            headers: [
              { en: 'Level', hi: 'Level' },
              { en: 'What to Submit', hi: 'Kya Submit Karein' },
              { en: 'Daily Limit', hi: 'Daily Limit' },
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
            caption: { en: '1. Choose Email  2. Enter email  3. Create password  4. Check level', hi: '1. Email chunein  2. Email dalein  3. Password banayein  4. Level check karein' },
          },
          {
            src: '/images/policies/chamet/withdrawal-account-1.webp',
            caption: { en: 'Step 1: Open Withdrawal Account', hi: 'Step 1: Withdrawal Account kholein' },
          },
          {
            src: '/images/policies/chamet/withdrawal-account-2.webp',
            caption: { en: 'Step 2: Fill in withdrawal details', hi: 'Step 2: Withdrawal details bharein' },
          },
          {
            src: '/images/policies/chamet/withdrawal-account-3.webp',
            caption: { en: 'Step 3: Bind your payout method', hi: 'Step 3: Payout method bind karein' },
          },
        ],
      },
      {
        id: 'host-standards',
        partLabel: { en: 'Part 1: Standards & Rules', hi: 'Part 1: Live Standards aur Rules' },
        heading: { en: 'Cover Photo, Broadcast Standards & Host Rules', hi: 'Cover Photo, Live Standards aur Host Rules' },
        bullets: [
          { en: 'Cover photo: your own clear high-definition photo in bright light, tidy background, and decent clothing (make-up or beauty filter is acceptable).', hi: 'Cover photo: Aapki apni clear HD photo, acchi lighting, saaf background aur decent kapde.' },
          { en: 'Live & call standards: keep your face in frame, room well-lit, wear make-up/decent clothing and earphones, and do not lie down.', hi: 'Live standards: Face frame mein rakhein, room mein acchi lighting ho, decent kapde aur earphones pehnein, aur let kar stream na karein.' },
          { en: 'One account per host; switching between agencies inside Chamet is not permitted.', hi: 'Ek host ke liye sirf ek account; Chamet ke andar agency change karna allowed nahi hai.' },
          { en: 'No pornographic content in live rooms or private calls. AI checks run continuously on all hosts.', hi: 'Live room ya private call mein vulgar/pornographic content bilkul mana hai. Sabhi hosts par AI check chalta rehta hai.' },
        ],
        callout: {
          tone: 'warning',
          text: {
            en: 'Never show a bed on camera — it leads directly to a ban. A policy breach can result in a host ban and lost commission for the agency.',
            hi: 'Camera mein kabhi bed na dikhayein — isse seedha ban lag sakta hai. Rule todne se host ban aur agency ka commission khatam ho sakta hai.',
          },
        },
        images: [
          {
            src: '/images/policies/chamet/cover-photo-examples.webp',
            caption: { en: 'Approved live framing standard: face in frame, bright room, earphones on', hi: 'Approved live standard: clear face, acchi lighting aur earphones' },
          },
        ],
      },
      {
        id: 'agency-policy',
        partLabel: { en: 'Part 2: Agency Policy', hi: 'Part 2: Agency Policy' },
        heading: { en: 'Agency Registration, 30-Day Commission Slabs & Diamond Seller', hi: 'Agency Registration, 30-Day Commission Slabs aur Diamond Seller' },
        bullets: [
          { en: 'Register using Livengage’s official Chamet Agent link, verify your mobile number via WhatsApp/SMS code, set a password, and sign in to your agency dashboard.', hi: 'Livengage ke official Chamet Agent link se register karein, WhatsApp/SMS code verify karein aur agency dashboard login karein.' },
          { en: 'Connect MetWallet inside the dashboard to receive commissions (Epay and bank withdrawal available in India). Minimum withdrawal is $10, open daily.', hi: 'Dashboard mein MetWallet (ya India mein Epay/bank) connect karein. Minimum withdrawal $10, daily open.' },
          { en: 'Host earnings and agency commissions are paid to separate accounts; Chamet handles all withdrawals.', hi: 'Host ki earning aur agency commission alag-alag accounts mein diye jaate hain.' },
          { en: 'A host who already has valid earnings cannot be added by manual invitation.', hi: 'Jis host ke paas pehle se valid earnings hain usse manual invite se nahi joda ja sakta.' },
          { en: 'Diamond Seller eligibility: commission level of 20% or higher AND a single diamond purchase of at least $8,000.', hi: 'Diamond Seller eligibility: 20% ya usse upar ka commission level AUR kam se kam $8,000 ki single diamond purchase.' },
          { en: 'Agency rules: never poach hosts from another Chamet agency, never move Chamet hosts to competing apps, and never take extra fees from host earnings.', hi: 'Agency rules: Doosri Chamet agency ke host na jodein, hosts ko dusre apps par na le jayein aur host ki earning se extra fee na kaatein.' },
        ],
        tables: [
          {
            caption: { en: 'Chamet Rolling 30-Day Agency Commission Levels (Reset Daily)', hi: 'Chamet Rolling 30-Day Agency Commission Levels (Daily Reset)' },
            headers: [
              { en: '30-Day Team Earnings', hi: '30-Day Team Earnings' },
              { en: 'Commission Rate', hi: 'Commission Rate' },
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
              hi: '30 din se kam purani agencies ke liye calculation registration date se kal tak ki jaati hai.',
            },
          },
          {
            caption: { en: 'How Daily Agency & Sub-Agent Commission Is Calculated', hi: 'Daily Agency aur Sub-Agent Commission Calculation Formula' },
            headers: [
              { en: 'Source', hi: 'Source' },
              { en: 'Formula', hi: 'Formula' },
            ],
            rows: [
              ['Your direct hosts', 'Your rate × their total daily cashable income'],
              ['Each sub-agent', '(Your rate − their rate) × their daily revenue'],
            ],
            footnote: {
              en: 'Example: At 15%, direct hosts earning $200 in a day bring $30. A sub-agent at 10% with $100 revenue adds (15% − 10%) × $100 = $5. Total = $35.',
              hi: 'Example: 15% level par $200 kamane wale direct hosts se $30, aur 10% par $100 revenue wale sub-agent se (15% − 10%) × $100 = $5. Total = $35.',
            },
          },
        ],
        images: [
          {
            src: '/images/policies/chamet/agency-registration-form.webp',
            caption: { en: 'Official Chamet Agency Registration Form', hi: 'Official Chamet Agency Registration Form' },
          },
          {
            src: '/images/policies/chamet/agency-dashboard-share.webp',
            caption: { en: 'Agency Dashboard: tap Share to copy your Host or Sub-Agent invite links', hi: 'Agency Dashboard: Host ya Sub-Agent invite karne ke liye Share tap karein' },
          },
        ],
      },
    ],
    faqs: [
      {
        question: { en: 'What is the minimum withdrawal amount on Chamet?', hi: 'Chamet par minimum withdrawal amount kitna hai?' },
        answer: { en: 'Both hosts and agents can withdraw daily starting at $10 (in multiples of $10). Any remaining balance carries forward.', hi: 'Hosts aur agents dono daily $10 ($10 ke multiples mein) se withdrawal kar sakte hain.' },
      },
      {
        question: { en: 'How do Indian Chamet (Chill Chat) hosts withdraw without MetWallet?', hi: 'Indian Chamet (Chill Chat) hosts bina MetWallet kaise withdraw karein?' },
        answer: { en: 'While global users withdraw via MetWallet, hosts and agents in India can use Epay or direct bank withdrawal.', hi: 'India ke bahar MetWallet use hota hai, jabki India mein Epay aur bank withdrawal options available hain.' },
      },
      {
        question: { en: 'Can I become a Chamet Diamond Seller?', hi: 'Kya main Chamet Diamond Seller ban sakta hoon?' },
        answer: { en: 'To apply for Diamond Seller status, your agency must hold at least a 20% commission tier and complete a single diamond purchase of $8,000 or more.', hi: 'Diamond Seller banne ke liye kam se kam 20% commission level aur $8,000 ya usse zyada ki single diamond purchase zaroori hai.' },
      },
    ],
    disclaimer: STANDARD_DISCLAIMER,
  },

  'niki-live': {
    appId: 'niki-live',
    status: 'verified',
    documentDate: {
      en: 'Source Document: NIKI Live Policy Guide (Livengage Official Archive, Dec 2026)',
      hi: 'Source Document: NIKI Live Policy Guide (Livengage Official Archive, Dec 2026)',
    },
    pdfUrl: '/policies/niki-live-policy.pdf',
    overview: {
      en: 'Complete verified Host Policy, Agency Policy (Commission Levels D–SS & Growth Rewards Levels 0–10), Anti-Poaching Rules, and Coin Seller Policy for NIKI Live.',
      hi: 'NIKI Live ki poori verified Host Policy, Agency Policy (Commission Levels D–SS aur Growth Rewards Levels 0–10), Anti-Poaching Rules aur Coin Seller Policy.',
    },
    highlights: [
      { label: { en: 'Host Eligibility', hi: 'Host Eligibility' }, value: 'Female hosts, 18+ only' },
      { label: { en: 'Host Payout Week', hi: 'Host Cycle' }, value: 'Tue–Mon, paid Thursday ($10 min)' },
      { label: { en: 'Agency Commission', hi: 'Agency Commission' }, value: '4% to 20% (paid Monday)' },
      { label: { en: 'Growth Rewards', hi: 'Growth Rewards' }, value: 'Levels 0–10 ($70 to $4,000/wk)' },
    ],
    sections: [
      {
        id: 'host-policy',
        partLabel: { en: 'Part 1: Host Policy', hi: 'Part 1: Host Policy' },
        heading: { en: 'Host Onboarding, Earnings, Tasks & Withdrawals', hi: 'Host Joining, Earning, Tasks aur Withdrawals' },
        bullets: [
          { en: 'Install NIKI Live, create your account, copy your NIKI ID from your profile, submit via Livengage, and accept our agency invitation in your in-app messages.', hi: 'NIKI Live install karein, profile se NIKI ID copy karein, Livengage ko bhejein aur in-app message mein agency invite accept karein.' },
          { en: 'NIKI Live recruits female hosts only; minors may not stream.', hi: 'NIKI Live sirf 18+ female hosts ko recruit karta hai; minors stream nahi kar sakte.' },
          { en: 'Task level is calculated from the last 7 days (today + previous 6 days), covering 2–3 hours/day. Only Video Party and Live Broadcast time counts toward duration tasks.', hi: 'Task level pichle 7 din par based hota hai (2–3 ghante/din). Sirf Video Party aur Live Broadcast ka time count hota hai.' },
          { en: 'Withdrawals: $10 minimum (100,000 beans), in multiples of $10. Settlement week runs Tuesday to Monday and pays the following Thursday via Epay, Payoneer, PayPal, or bank transfer.', hi: 'Withdrawal: Minimum $10 (100,000 beans), $10 ke multiples mein. Tuesday–Monday cycle ka payout agle Thursday ko Epay, Payoneer, PayPal ya bank se hota hai.' },
          { en: 'Rules: strictly one account per host (extra accounts cancel all rewards), upper-body clear cover photo, never lie in bed, no sexual content, and no promoting competing platforms.', hi: 'Rules: Ek host ke liye sirf ek account, clear cover photo, bed par let kar live na karein aur dusre apps promote na karein.' },
        ],
        tables: [
          {
            caption: { en: 'NIKI Live Host Earning Sources', hi: 'NIKI Live Host Earning Sources' },
            headers: [
              { en: 'Source', hi: 'Source' },
              { en: 'You Receive', hi: 'Aapko Milta Hai' },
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
          { src: '/images/policies/niki-live/host-join-steps.webp', caption: { en: '1. Copy ID  2. Open message  3. Agree to join  4. Accept', hi: '1. ID copy karein  2. Message kholein  3. Agree karein  4. Accept karein' } },
          { src: '/images/policies/niki-live/go-live-1.webp', caption: { en: 'Step 1: Tap the Live icon', hi: 'Step 1: Live icon tap karein' } },
          { src: '/images/policies/niki-live/go-live-2.webp', caption: { en: 'Step 2: Set cover photo, pick room type, tap Go LIVE', hi: 'Step 2: Cover photo set karein, room type chunein aur Go LIVE tap karein' } },
          { src: '/images/policies/niki-live/cover-guide-1.webp', caption: { en: 'Approved cover standard: upper body in frame', hi: 'Approved cover standard: clear upper body frame' } },
          { src: '/images/policies/niki-live/cover-guide-2.webp', caption: { en: 'Approved cover standard: bright, clean background', hi: 'Approved cover standard: bright aur saaf background' } },
          { src: '/images/policies/niki-live/cover-guide-3.webp', caption: { en: 'Approved cover standard: clear face and good lighting', hi: 'Approved cover standard: clear face aur acchi lighting' } },
        ],
      },
      {
        id: 'agency-policy',
        partLabel: { en: 'Part 2: Agency Policy', hi: 'Part 2: Agency Policy' },
        heading: { en: 'Weekly Commission Tiers (D–SS), Growth Rewards & Compliance', hi: 'Weekly Commission Slabs (D–SS), Growth Rewards aur Rules' },
        bullets: [
          { en: 'Commission is calculated weekly on calls, gifts, and games (excluding platform task rewards), credited every Monday, and withdrawable anytime from $10.', hi: 'Commission weekly calls, gifts aur game income par calculate hoke har Monday credit hota hai (minimum $10 withdrawal).' },
          { en: 'Active Agency Requirement: at least 10 hosts (each live 1 hr/day on 4 days/week) AND ≥500,000 beans within 2 weeks, or the agency may be dismissed.', hi: 'Active agency shart: Kam se kam 10 hosts (1 ghanta/din × 4 din/week) aur 2 hafte mein ≥500,000 beans.' },
          { en: 'Sub-agency formula: sub-agent revenue helps raise your weekly tier rate, and you keep (your rate − sub-agent rate) × sub-agent income. Example: A’s team $170 + Sub-agent B’s team $40 = $210 (Tier B 11%), giving A 11% on $170 + 7% spread on $40.', hi: 'Sub-agent ki income aapka tier badhane mein madad karti hai aur aapko (aapka rate − sub-agent rate) ka spread milta hai.' },
          { en: 'Never deduct extra fees from host pay; any exchange-rate difference must stay within 5% of Google’s rate.', hi: 'Host ke payment se extra deduction mana hai; exchange rate ka difference Google rate ke 5% ke andar hona chahiye.' },
        ],
        tables: [
          {
            caption: { en: 'NIKI Live Weekly Agency Commission Levels (Paid Every Monday)', hi: 'NIKI Live Weekly Agency Commission Levels (Har Monday Payout)' },
            headers: [
              { en: 'Level', hi: 'Level' },
              { en: 'Weekly Team Income (Beans)', hi: 'Weekly Team Income (Beans)' },
              { en: 'Rate', hi: 'Rate' },
              { en: 'Agency Reward (Gold Beans)', hi: 'Agency Reward (Gold Beans)' },
            ],
            rows: [
              ['D', '0 to 500,000', '4%', '20,000'],
              ['C', '500,000 to 2,000,000', '7%', '140,000'],
              ['B', '2,000,000 to 11,000,000', '11%', '1,210,000'],
              ['A', '11,000,000 to 30,000,000', '14%', '4,200,000'],
              ['S', '30,000,000 to 65,000,000', '18%', '11,700,000'],
              ['SS', 'Above 65,000,000', '20%', 'Check in the app'],
            ],
            footnote: { en: 'Recharging or games give at most 9,800 coins per $1.', hi: 'Recharge ya games mein maximum 9,800 coins per $1 milte hain.' },
          },
          {
            caption: { en: 'Agency Growth Rewards (Host Qualification: 6 Valid Days & 18 Hours/Week, ≥1 hr/day)', hi: 'Agency Growth Rewards (Qualified Host: 6 din aur 18 ghante/week)' },
            headers: [
              { en: 'Level', hi: 'Level' },
              { en: 'Top 15 Last Week?', hi: 'Pichle Week Top 15?' },
              { en: 'Qualified Hosts', hi: 'Qualified Hosts' },
              { en: 'Weekly Earnings', hi: 'Weekly Earnings' },
              { en: 'Agency Reward', hi: 'Agency Reward' },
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
              hi: 'Host count aur earnings dono target poore hone zaroori hain. Sirf highest level ka reward agle week pay hota hai. Level 0 maximum 3 baar mil sakta hai.',
            },
          },
          {
            caption: { en: 'Anti-Poaching Penalties (Recruiting Bound Hosts)', hi: 'Anti-Poaching Penalty (Pehle se Bound Host ko Recruit karne par)' },
            headers: [
              { en: 'Violation Occurrence', hi: 'Violation' },
              { en: 'Penalty', hi: 'Penalty' },
            ],
            rows: [
              ['First time', '$10'],
              ['Second time', '$100'],
              ['Repeated', 'All commission lost and partnership ended'],
            ],
          },
        ],
        images: [
          { src: '/images/policies/niki-live/agency-register-steps.webp', caption: { en: 'Agency signup: 1. Copy ID  2. Get code  3. Read in Messages  4. Submit', hi: 'Agency signup: 1. ID copy  2. Code lein  3. Messages padhein  4. Submit karein' } },
          { src: '/images/policies/niki-live/agency-growth-rewards.webp', caption: { en: 'The Agency Growth Rewards page inside NIKI Live', hi: 'NIKI Live app ke andar Agency Growth Rewards screen' } },
          { src: '/images/policies/niki-live/agency-add-host-steps.webp', caption: { en: 'Add a host: 1. Agency  2. Add  3. Enter Host ID  4. Confirm', hi: 'Host jodein: 1. Agency  2. Add  3. Host ID dalein  4. Confirm karein' } },
        ],
      },
      {
        id: 'coin-seller-policy',
        partLabel: { en: 'Part 3: Coin Seller Policy', hi: 'Part 3: Coin Seller Policy' },
        heading: { en: 'Official Coin Seller Qualification, Rates & Deactivation Rules', hi: 'Official Coin Seller Eligibility, Rates aur Rules' },
        bullets: [
          { en: 'Eligibility: Registered NIKI Live agent meeting EITHER weekly income >$1,000 + $1,000 single coin buy, OR a single coin purchase of $1,600.', hi: 'Eligibility: Registered NIKI Live agent — ya to weekly income >$1,000 + $1,000 single purchase, ya $1,600 ki single coin purchase.' },
          { en: 'Exchange beans for trading coins in multiples of 100. Sell coins via Coin Trade by entering buyer ID and amount.', hi: '100 ke multiples mein Beans ko trading coins mein exchange karein aur Coin Trade se bechein.' },
        ],
        callout: {
          tone: 'warning',
          text: {
            en: 'Automatic deactivation: A coin seller account closes automatically if coin movement stays under 200,000 for 15 consecutive days while the balance is below 1,000,000 coins.',
            hi: 'Auto deactivation: Agar 1,000,000 se kam balance ke saath lagatar 15 din tak coin movement 200,000 se neeche rahe, to seller account apne aap band ho jata hai.',
          },
        },
        tables: [
          {
            caption: { en: 'Coin Seller Margins & Purchase Rates', hi: 'Coin Seller Margins aur Purchase Rates' },
            headers: [
              { en: 'Category', hi: 'Category' },
              { en: 'Official Policy Rate / Margin', hi: 'Official Policy Rate / Margin' },
            ],
            rows: [
              ['Selling to Users (stated margin)', '10% to 21%'],
              ['Selling to Other Agents (stated margin)', '7% to 14%'],
              ['Single purchase under $20', '9,300 coins per $1'],
              ['Single purchase $20 or more', '9,500 coins per $1'],
            ],
          },
          {
            caption: { en: 'Exchange Beans for Trading Coins', hi: 'Beans se Trading Coins Exchange Rate' },
            headers: [
              { en: 'Beans Exchanged', hi: 'Beans Exchanged' },
              { en: 'Rate per Bean', hi: 'Rate per Bean' },
            ],
            rows: [
              ['100 to under 300,000', '0.92 coins'],
              ['300,000 to under 8,000,000', '0.95 coins'],
              ['8,000,000 or more', '0.98 coins'],
            ],
          },
          {
            caption: { en: 'Coin Seller Visibility & Exposure Requirements', hi: 'Coin Seller Visibility Requirements' },
            headers: [
              { en: 'Benefit', hi: 'Benefit' },
              { en: 'Requirement', hi: 'Requirement' },
            ],
            rows: [
              ['Customer management & recommendations', 'Balance of 1,000,000 coins'],
              ['Coin seller logo', 'Balance of 1,000,000 coins (hidden temporarily if balance drops below)'],
              ['Extra exposure', 'One purchase above 3,000,000 coins AND balance of 2,000,000 coins'],
            ],
          },
        ],
        images: [
          { src: '/images/policies/niki-live/coin-seller-buy-1.webp', caption: { en: 'Buy coins: My > Coin Seller > Recharge now', hi: 'Coin kharidein: My > Coin Seller > Recharge now' } },
          { src: '/images/policies/niki-live/coin-seller-exchange-1.webp', caption: { en: 'Exchange beans for trading coins', hi: 'Beans ko trading coins mein exchange karein' } },
          { src: '/images/policies/niki-live/coin-seller-trade.webp', caption: { en: 'Sell coins via Coin Trade', hi: 'Coin Trade ke zariye coins transfer karein' } },
        ],
      },
    ],
    faqs: [
      {
        question: { en: 'How many active hosts are needed to keep a NIKI Live agency active?', hi: 'NIKI Live agency active rakhne ke liye kitne hosts chahiye?' },
        answer: { en: 'An agency must maintain at least 10 active hosts (1 hour/day on 4 days/week) and reach at least 500,000 beans every 2 weeks.', hi: 'Kam se kam 10 active hosts (1 ghanta/din × 4 din/week) aur har 2 week mein 500,000 beans zaroori hain.' },
      },
      {
        question: { en: 'When are NIKI Live hosts vs. agents paid?', hi: 'NIKI Live hosts aur agents ka payment kab hota hai?' },
        answer: { en: 'Hosts operate on a Tuesday–Monday settlement week paid the following Thursday. Agency commissions are credited every Monday.', hi: 'Hosts ka Tuesday–Monday cycle agle Thursday ko aur agency commission har Monday ko credit hota hai.' },
      },
    ],
    disclaimer: STANDARD_DISCLAIMER,
  },

  'crush-live': {
    appId: 'crush-live',
    status: 'verified',
    documentDate: {
      en: 'Source Document: Crush Live Policy Guide (Livengage Official Archive, Dec 2026)',
      hi: 'Source Document: Crush Live Policy Guide (Livengage Official Archive, Dec 2026)',
    },
    pdfUrl: '/policies/crush-live-policy.pdf',
    overview: {
      en: 'Complete verified Host Policy (Normal Task, Golden Host $40/$80, 7-Day Task Levels 0–8, Weekly/Hourly Rankings, Withdrawals, Face Check) and Agency Policy (A1–A5 Commission Levels, Game Rewards, Sub-Agent Formula) for Crush Live.',
      hi: 'Crush Live ki poori verified Host Policy (Normal Task, Golden Host $40/$80, 7-Day Task, Rankings, Withdrawals) aur Agency Policy (A1–A5 Commission Slabs, Game Rewards, Sub-Agent Formula).',
    },
    highlights: [
      { label: { en: 'Gem Value', hi: 'Gem Value' }, value: '10,000 gems = $1' },
      { label: { en: 'Withdrawals', hi: 'Withdrawals' }, value: '$10 min, within 24 hours' },
      { label: { en: 'Agency Levels', hi: 'Agency Levels' }, value: 'A1 (4%) to A5 (20%)' },
      { label: { en: 'Host Invite Window', hi: 'Host Invite Window' }, value: 'Within 7 days of signup' },
    ],
    sections: [
      {
        id: 'host-policy',
        partLabel: { en: 'Part 1: Host Policy', hi: 'Part 1: Host Policy' },
        heading: { en: 'Host Earnings, Normal Tasks, Golden Host & 7-Day Task', hi: 'Host Earnings, Normal Tasks, Golden Host aur 7-Day Task' },
        bullets: [
          { en: 'Male users require Wealth Level 10 to go live and Wealth Level 5 to open a party room. Live Room Call button unlocks at Charm Level 2; users can call from Wealth Level 2.', hi: 'Male users ke liye live jaane ke liye Wealth Level 10 aur party room ke liye Wealth Level 5 zaroori hai.' },
          { en: 'Golden Host application: submit a talent video (at least 20 seconds) with your ID and agency name to your agent.', hi: 'Golden Host apply karne ke liye: kam se kam 20 second ka talent video apni ID aur agency name ke saath agent ko bhejein.' },
          { en: 'Normal and Golden tasks count both Live and Party rooms at any time of day.', hi: 'Normal aur Golden tasks mein din ke kisi bhi time ke Live aur Party rooms dono count hote hain.' },
          { en: '7-Day Task (India, Bangladesh, Pakistan): counts today + previous 6 days from Live & Party rooms (including lucky gifts). Video chat, private chat gifts, game shares, and official rewards do NOT count. Only solo live counts as task time; refreshes GMT+8.', hi: '7-Day Task (India, Bangladesh, Pakistan): aaj + pichle 6 din ki Live aur Party income count hoti hai. Sirf solo live time count hota hai; GMT+8 par refresh hota hai.' },
        ],
        tables: [
          {
            caption: { en: 'Crush Live Host Earning Sources', hi: 'Crush Live Host Earning Sources' },
            headers: [
              { en: 'Source', hi: 'Source' },
              { en: 'You Receive', hi: 'Aapko Milta Hai' },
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
            caption: { en: 'Normal Host Task', hi: 'Normal Host Task' },
            headers: [
              { en: 'Level', hi: 'Level' },
              { en: 'Gift Income (Gems)', hi: 'Gift Income (Gems)' },
              { en: 'Work Needed', hi: 'Work Needed' },
              { en: 'Host Reward', hi: 'Host Reward' },
              { en: 'Agent Reward (A5)', hi: 'Agent Reward (A5)' },
            ],
            rows: [
              ['1', '500,000', '5 days, 15 hours', '$12', '$2'],
              ['2', '1,000,000', '4 days, 15 hours', '$16', '$2.50'],
              ['3', '2,000,000', '4 days, 12 hours', '$25', '$3.50'],
              ['4', '5,000,000', '4 days, 10 hours', '$45', '$7.50'],
            ],
          },
          {
            caption: { en: 'Golden Host Task ($40 Hosts, Single Week)', hi: 'Golden Host Task ($40 Hosts, Single Week)' },
            headers: [
              { en: 'Level', hi: 'Level' },
              { en: 'Gift Income (Gems)', hi: 'Gift Income (Gems)' },
              { en: 'Work Needed', hi: 'Work Needed' },
              { en: 'Host Reward', hi: 'Host Reward' },
              { en: 'Agent Reward (A5)', hi: 'Agent Reward (A5)' },
            ],
            rows: [
              ['1', '1,500,000', '4 days, 12 hours', '$40', '$4.50'],
              ['2', '6,000,000', '4 days, 12 hours', '$100', '$7.50'],
              ['3', '12,000,000', '4 days, 10 hours', '$180', '$12.50'],
              ['4', '33,000,000', '3 days, 10 hours', '$250', '$25'],
            ],
          },
          {
            caption: { en: 'Golden Host Task ($80 Hosts, Single Week)', hi: 'Golden Host Task ($80 Hosts, Single Week)' },
            headers: [
              { en: 'Level', hi: 'Level' },
              { en: 'Gift Income (Gems)', hi: 'Gift Income (Gems)' },
              { en: 'Work Needed', hi: 'Work Needed' },
              { en: 'Host Reward', hi: 'Host Reward' },
              { en: 'Agent Reward (A5)', hi: 'Agent Reward (A5)' },
            ],
            rows: [
              ['1', '3,000,000', '4 days, 12 hours', '$80', '$7.50'],
              ['2', '7,000,000', '4 days, 12 hours', '$130', '$10.50'],
              ['3', '16,500,000', '4 days, 10 hours', '$270', '$27.50'],
              ['4', '50,000,000', '3 days, 10 hours', '$390', '$37.50'],
            ],
          },
          {
            caption: { en: '7-Day Task (India, Bangladesh, Pakistan)', hi: '7-Day Task (India, Bangladesh, Pakistan)' },
            headers: [
              { en: 'Level', hi: 'Level' },
              { en: '7-Day Income (Gems)', hi: '7-Day Income (Gems)' },
              { en: 'Gems / Hr', hi: 'Gems / Hr' },
              { en: 'Paid Hrs / Day', hi: 'Paid Hrs / Day' },
              { en: '7-Day Lucky Income', hi: '7-Day Lucky Income' },
              { en: 'Daily Lucky Bonus', hi: 'Daily Lucky Bonus' },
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
        partLabel: { en: 'Part 1: Rankings, Withdrawals & Face Check', hi: 'Part 1: Rankings, Withdrawals aur Face Verification' },
        heading: { en: 'Weekly/Daily Rankings, Withdrawals & Agency Change Rules', hi: 'Weekly/Daily Rankings, Withdrawals aur Agency Change Rules' },
        bullets: [
          { en: 'Withdrawals: Profile > Gems > Withdrawal Methods > select region & method (UPI, bank, PayPal, Epay) > enter account holder email & submit. Minimum $10, arrives within 24 hours.', hi: 'Withdrawal: Profile > Gems > Withdrawal Methods (UPI, bank, PayPal, Epay). Minimum $10, 24 ghante mein payment.' },
          { en: 'Compliance: Users must be 18+, real-person face check must match the broadcaster on camera (or permanent ban), real unedited cover photo with no rival app logos.', hi: 'Rules: 18+ zaroori, camera par wahi person hona chahiye jisne face check kiya hai, real aur clear cover photo.' },
          { en: 'Change Agency: hosts can request an agency change once every 14 days. If an agency is inactive for more than 14 days, the host leaves automatically.', hi: 'Agency change: Har 14 din mein ek baar request kar sakte hain. Agar agency 14 din se zyada inactive rahe to host apne aap free ho jata hai.' },
        ],
        tables: [
          {
            caption: { en: 'Weekly Ranking Rewards', hi: 'Weekly Ranking Rewards' },
            headers: [
              { en: 'Rank', hi: 'Rank' },
              { en: 'Reward (Gems)', hi: 'Reward (Gems)' },
              { en: 'Charm Points Needed', hi: 'Charm Points Needed' },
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
            caption: { en: 'Hourly & Daily Ranking Perks', hi: 'Hourly aur Daily Ranking Perks' },
            headers: [
              { en: 'Rank', hi: 'Rank' },
              { en: 'Hourly Title (1 hr)', hi: 'Hourly Title' },
              { en: 'Room Popularity', hi: 'Room Popularity' },
              { en: 'Daily Frame & Title (1 day)', hi: 'Daily Frame aur Title' },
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
          { src: '/images/policies/crush-live/face-verify-1.webp', caption: { en: '1. Tap Real person detection', hi: '1. Real person detection tap karein' } },
          { src: '/images/policies/crush-live/face-verify-2.webp', caption: { en: '2. Upload your photo and tap Go', hi: '2. Photo upload karein aur Go tap karein' } },
          { src: '/images/policies/crush-live/face-verify-3.webp', caption: { en: '3. Review successful', hi: '3. Verification successful' } },
        ],
      },
      {
        id: 'agency-policy',
        partLabel: { en: 'Part 2: Agency Policy', hi: 'Part 2: Agency Policy' },
        heading: { en: 'A1–A5 Commission Slabs, Game Rewards & Inviting Teams', hi: 'A1–A5 Commission Slabs, Game Rewards aur Team Add Karna' },
        bullets: [
          { en: 'Register using Livengage’s official Crush Live Agent invite link, enter your Crush Live ID, tap Code, and submit the in-app verification code.', hi: 'Livengage ke official Crush Live Agent link se ID dalein aur in-app verification code se confirm karein.' },
          { en: 'Agencies also earn a bonus on the income of new hosts during their first 14 days.', hi: 'Agencies ko naye hosts ki pehle 14 din ki earning par extra bonus milta hai.' },
          { en: 'Host calculation example: 10 hosts × 1,000,000 gems = 10,000,000 gems ($1,000) → A2 (8%) = 800,000 gems ($80).', hi: 'Host example: 10 hosts × 1M gems = 10M gems ($1,000) → level A2 (8%) = 800,000 gems ($80).' },
          { en: 'Sub-agent formula: (your rate − their rate) × their income. Example: 12% vs 4% on $300 = $24. Same-tier sub-agents earn no spread.', hi: 'Sub-agent formula: (aapka rate − unka rate) × unki income. Same level par koi spread nahi milta.' },
          { en: 'Important host window: a host can ONLY be invited to an agency within 7 days of registering on Crush Live (Profile > Add Host).', hi: 'Important rule: Naye host ko registration ke sirf 7 din ke andar agency mein joda ja sakta hai (Profile > Add Host).' },
        ],
        tables: [
          {
            caption: { en: 'Crush Live 30-Day Agency Commission Tiers (A1–A5)', hi: 'Crush Live 30-Day Agency Commission Tiers (A1–A5)' },
            headers: [
              { en: 'Level', hi: 'Level' },
              { en: '30-Day Income (Gems)', hi: '30-Day Income (Gems)' },
              { en: 'Commission Rate', hi: 'Commission Rate' },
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
            caption: { en: 'Other Official Ways to Earn', hi: 'Kamai ke Anya Official Tareeke' },
            headers: [
              { en: 'Activity', hi: 'Activity' },
              { en: 'Reward', hi: 'Reward' },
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
          { src: '/images/policies/crush-live/invite-host-1.webp', caption: { en: 'Add Host Step 1: Tap Add host', hi: 'Host jodein 1: Add host tap karein' } },
          { src: '/images/policies/crush-live/invite-host-2.webp', caption: { en: 'Add Host Step 2: Enter ID & search', hi: 'Host jodein 2: ID dalein aur search karein' } },
          { src: '/images/policies/crush-live/invite-host-3.webp', caption: { en: 'Add Host Step 3: Confirm Add host', hi: 'Host jodein 3: Confirm karein' } },
          { src: '/images/policies/crush-live/invite-subagent-1.webp', caption: { en: 'Sub-Agent Step 1: Tap Invite agent', hi: 'Sub-agent 1: Invite agent tap karein' } },
          { src: '/images/policies/crush-live/invite-subagent-2.webp', caption: { en: 'Sub-Agent Step 2: Copy or share link', hi: 'Sub-agent 2: Link copy/share karein' } },
          { src: '/images/policies/crush-live/invite-subagent-3.webp', caption: { en: 'Sub-Agent Step 3: Track sub-agents', hi: 'Sub-agent 3: Sub-agents track karein' } },
        ],
      },
    ],
    faqs: [
      {
        question: { en: 'Within how many days must a new host be invited to a Crush Live agency?', hi: 'Naye host ko kitne din ke andar Crush Live agency mein joda ja sakta hai?' },
        answer: { en: 'A newly registered Crush Live host can only be invited within 7 days of signing up.', hi: 'Naye registered Crush Live host ko signup ke sirf 7 din ke andar add kiya ja sakta hai.' },
      },
      {
        question: { en: 'How fast are Crush Live payouts processed?', hi: 'Crush Live withdrawal kitne time mein aata hai?' },
        answer: { en: 'Minimum withdrawal is $10 (10,000 gems = $1) via UPI, bank, PayPal, or Epay and arrives within 24 hours.', hi: 'Minimum $10 (10,000 gems = $1) se UPI, bank, PayPal ya Epay ke zariye 24 ghante ke andar payment aata hai.' },
      },
    ],
    disclaimer: STANDARD_DISCLAIMER,
  },

  vone: {
    appId: 'vone',
    status: 'pending',
    documentDate: {
      en: 'Status: Dedicated Vone App Policy Document Pending Official Upload',
      hi: 'Status: Vone App ka dedicated policy document official upload ke liye pending hai',
    },
    pdfUrl: null,
    overview: {
      en: 'Livengage maintains strict policy accuracy and never substitutes another platform’s policy document without approval. A dedicated Vone App policy PDF is currently pending official upload. In the meantime, verified Vone App Agent Registration and official Google Play / Apple App Store downloads are live on our Vone App Agency page.',
      hi: 'Livengage strict policy accuracy follow karta hai aur bina approval kisi dusre app ki policy yahan nahi dikhata. Vone App ki dedicated policy PDF abhi official upload ke liye pending hai.',
    },
    highlights: [
      { label: { en: 'Policy PDF Status', hi: 'Policy PDF Status' }, value: 'Pending Confirmation' },
      { label: { en: 'Agent Registration', hi: 'Agent Registration' }, value: 'Active (100% Free)' },
      { label: { en: 'Official Stores', hi: 'Official Stores' }, value: 'Google Play & Apple App Store' },
      { label: { en: 'Live Support', hi: 'Live Support' }, value: 'WhatsApp +91 87968 02120' },
    ],
    sections: [
      {
        id: 'pending-notice',
        partLabel: { en: 'Policy Status', hi: 'Policy Status' },
        heading: { en: 'Dedicated Vone App Policy Pending Official Confirmation', hi: 'Dedicated Vone App Policy official confirmation ke liye pending hai' },
        intro: {
          en: 'Because Livengage does not fabricate commission schedules, payment rules, or substitute another storefront’s PDF without explicit sign-off, this page holds the official Vone App policy slot until the Vone-specific policy document is published.',
          hi: 'Livengage kabhi fake commission rates ya payment rules nahi banata. Vone App ka dedicated policy document approve hone tak ye page official status dikhata hai.',
        },
        bullets: [
          { en: 'Official Vone App Android & iOS links are verified and active on /vone-app-agency.', hi: 'Official Vone App Android aur iOS download links /vone-app-agency par active hain.' },
          { en: 'South Asia agents should verify face authentication and current Wealth Level requirements inside the Vone Agent Portal or with our WhatsApp coordinators.', hi: 'South Asia ke agents Vone Agent Portal ya hamari WhatsApp team se latest face verification aur Wealth Level rules confirm karein.' },
          { en: 'Never pay any upfront fee — Livengage agent onboarding is always 100% free.', hi: 'Kabhi koi upfront fee na dein — Livengage agent onboarding hamesha 100% free hai.' },
        ],
      },
    ],
    faqs: [
      {
        question: { en: 'Why are Vone App commission tables not listed here yet?', hi: 'Yahan abhi Vone App ki commission tables kyun nahi hain?' },
        answer: { en: 'Our policy standard requires publishing only dedicated, officially verified documents for each app. Once the Vone-specific PDF is approved, all structured HTML tables and the downloadable PDF will appear on this page.', hi: 'Hum har app ke liye sirf officially verified documents hi publish karte hain. Vone-specific PDF approve hote hi poori tables aur PDF yahan publish ki jayengi.' },
      },
    ],
    disclaimer: STANDARD_DISCLAIMER,
  },

  takka: {
    appId: 'takka',
    status: 'pending',
    documentDate: {
      en: 'Status: Official Takka Policy Document Pending Verification',
      hi: 'Status: Official Takka policy document verification ke liye pending hai',
    },
    pdfUrl: null,
    overview: {
      en: 'Official Takka (Taka – Chat Room, Live Stream) Host Registration, Agent Registration, and verified Android/iOS store downloads are active on /takka-agency. A dedicated official Takka policy PDF is currently pending upload — Livengage never fabricates commission rates or payment policies.',
      hi: 'Official Takka (Taka – Chat Room, Live Stream) Host Registration, Agent Registration aur verified Android/iOS downloads /takka-agency par active hain. Official Takka policy PDF abhi verification ke liye pending hai — Livengage kabhi fake commission rates nahi banata.',
    },
    highlights: [
      { label: { en: 'Policy PDF Status', hi: 'Policy PDF Status' }, value: 'Pending Confirmation' },
      { label: { en: 'Host Registration', hi: 'Host Registration' }, value: 'Active via Livengage' },
      { label: { en: 'Agent Registration', hi: 'Agent Registration' }, value: 'Active via Livengage' },
      { label: { en: 'App Store Listing', hi: 'App Store Name' }, value: 'Taka – Chat Room, Live Stream' },
    ],
    sections: [
      {
        id: 'pending-notice',
        partLabel: { en: 'Policy Status', hi: 'Policy Status' },
        heading: { en: 'Official Takka Policy Document Pending Approval', hi: 'Official Takka Policy Document approval ke liye pending hai' },
        intro: {
          en: 'Livengage will publish Takka’s full commission tiers, host targets, and payout schedules here as soon as the authoritative Takka policy document is supplied and verified.',
          hi: 'Official Takka policy document milte aur verify hote hi hum sabhi commission slabs, host targets aur payout rules yahan publish karenge.',
        },
        bullets: [
          { en: 'Both official Host Registration and Agent Registration links are live on /takka-agency.', hi: 'Official Host aur Agent Registration dono links /takka-agency par available hain.' },
          { en: 'Always check the live commission and withdrawal policy inside your official Takka dashboard after binding.', hi: 'Account bind hone ke baad official Takka dashboard mein current commission aur withdrawal rules check karein.' },
          { en: 'Message our WhatsApp onboarding team (+91 87968 02120) for current Takka onboarding assistance.', hi: 'Current Takka onboarding help ke liye hamari WhatsApp team (+91 87968 02120) se contact karein.' },
        ],
      },
    ],
    faqs: [
      {
        question: { en: 'When will Takka’s commission and payout policy PDF be added?', hi: 'Takka ki commission aur payout policy PDF kab add hogi?' },
        answer: { en: 'As soon as the official Takka policy document is received and verified, we will publish the complete HTML guide and downloadable PDF here without relying on unverified third-party claims.', hi: 'Official Takka policy document milte aur verify hote hi hum yahan poori HTML guide aur PDF upload kar denge.' },
      },
    ],
    disclaimer: STANDARD_DISCLAIMER,
  },

  'poppo-live': {
    appId: 'poppo-live',
    status: 'unpublished',
    documentDate: {
      en: 'Internal Policy Reference (Unpublished / Excluded from Public Navigation Pending Approval)',
      hi: 'Internal Policy Reference (Approval pending hone ke karan public navigation se bahar)',
    },
    pdfUrl: '/policies/poppo-live-policy.pdf',
    overview: {
      en: 'Complete structured policy prepared from the supplied Poppo Live Policy Guide (Part 1: Host Policy, Part 2: Agency Policy, Part 3: Coin Seller Policy, Part 4: Rocket, Star & S-Idol Policy). Kept unpublished (noindex) and excluded from public navigation until approved.',
      hi: 'Diye gaye Poppo Live Policy Guide se tayar poora structured policy reference (approval tak public navigation aur search index se bahar).',
    },
    highlights: [
      { label: { en: 'Point Value', hi: 'Point Value' }, value: '10,000 points = $1' },
      { label: { en: 'Agency Commission', hi: 'Agency Commission' }, value: '4% to 20% (D to S, 30-day)' },
      { label: { en: 'South Asia Rule', hi: 'South Asia Rule' }, value: 'Wealth Level 3 required' },
      { label: { en: 'Withdrawals', hi: 'Withdrawals' }, value: 'Multiples of $10, within 24h' },
    ],
    sections: [
      {
        id: 'host-policy',
        partLabel: { en: 'Part 1: Host Policy', hi: 'Part 1: Host Policy' },
        heading: { en: 'Host Onboarding, Hourly Task Levels (S–I), Rankings & Withdrawals', hi: 'Host Joining, Hourly Tasks (S–I), Rankings aur Withdrawals' },
        bullets: [
          { en: 'Male hosts require Wealth Level 5 before going live ($10 recharge sent as gifts).', hi: 'Male hosts ko live jaane ke liye Wealth Level 5 ($10 coin recharge aur gift) zaroori hai.' },
          { en: 'Earnings: 70% of gift value, 4 points per message, hourly salary reward (~$100–$300/wk), 10,000 points = $1.', hi: 'Earning: Gifts ka 70%, per message 4 points, hourly task reward, 10,000 points = $1.' },
          { en: 'Withdraw in multiples of $10 within 24 hours via Epay, USDT, Binance, or bank transfer. One person, one face-verified account.', hi: 'Epay, USDT, Binance ya bank se 24 ghante mein $10 ke multiples mein withdrawal. Ek person, ek face-verified account.' },
        ],
        tables: [
          {
            caption: { en: 'Poppo Live Hourly Task Reward Levels (UTC+8, Claim Same Day)', hi: 'Poppo Live Hourly Task Levels (UTC+8)' },
            headers: [
              { en: 'Level', hi: 'Level' },
              { en: 'Last 7 Days (Points)', hi: 'Last 7 Days (Points)' },
              { en: 'Points / Hour', hi: 'Points / Hour' },
              { en: 'Paid Hours / Day', hi: 'Paid Hrs / Day' },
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
            caption: { en: 'Ranking Rewards', hi: 'Ranking Rewards' },
            headers: [
              { en: 'Rank Type', hi: 'Rank Type' },
              { en: 'How It Is Scored', hi: 'How It Is Scored' },
              { en: 'Key Conditions', hi: 'Key Conditions' },
            ],
            rows: [
              ['Live', 'Points from live streams over past 3 days', '≥1 hour live; excludes task & ranking rewards; claim daily'],
              ['Wish', 'Number of wishes completed', 'Top 20 earn every minute from 960,000 pts daily; claim resets count'],
              ['Tips', '(Winning amount − bet amount) × 1%', 'Restarts Monday 00:00 UTC+8; claim daily'],
            ],
          },
        ],
        images: [
          { src: '/images/policies/poppo-live/host-bind-1.webp', caption: { en: '1. Tap My agent', hi: '1. My agent tap karein' } },
          { src: '/images/policies/poppo-live/host-withdraw-1.webp', caption: { en: 'Host Withdrawal menu', hi: 'Host Withdrawal Menu' } },
          { src: '/images/policies/poppo-live/cover-rejected-examples.webp', caption: { en: 'Rejected cover examples: blurry, bordered, covered face, back view, scenery', hi: 'Rejected Cover Examples' } },
        ],
      },
      {
        id: 'agency-policy',
        partLabel: { en: 'Part 2: Agency Policy', hi: 'Part 2: Agency Policy' },
        heading: { en: 'South Asia Wealth Level 3 & 30-Day Commission Tiers (D–S)', hi: 'South Asia Wealth Level 3 aur 30-Day Commission Slabs (D–S)' },
        callout: {
          tone: 'warning',
          text: {
            en: 'South Asia Requirement: Users in Afghanistan, Bangladesh, Bhutan, India, Maldives, Nepal, Pakistan, and Sri Lanka must reach Wealth Level 3 before applying as an agency.',
            hi: 'South Asia rule: Afghanistan, Bangladesh, Bhutan, India, Maldives, Nepal, Pakistan aur Sri Lanka ke users ko apply karne se pehle Wealth Level 3 poora karna zaroori hai.',
          },
        },
        bullets: [
          { en: 'Host commission = host earnings × your rate, credited when the gift lands (Live & Party gifts only). $1 buys up to 9,500 coins; a 10,000-coin gift gives the host 7,000 points.', hi: 'Host commission = host ki earning × aapka rate (gift milne par turant credit).' },
          { en: 'Invited agent reward = (your rate − their rate) × their total host income. Agents in India receive this as coins in the coin trading wallet; others receive points.', hi: 'Invited agent reward = (aapka rate − unka rate) × unki total host income. India mein ye coin trading wallet mein milta hai.' },
        ],
        tables: [
          {
            caption: { en: 'Poppo Live 30-Day Agency Commission Tiers', hi: 'Poppo Live 30-Day Agency Commission Tiers' },
            headers: [
              { en: 'Level', hi: 'Level' },
              { en: '30-Day Earnings From (Points)', hi: '30-Day Earnings (Points)' },
              { en: 'Live Rate', hi: 'Live Rate' },
              { en: 'Match & Chat Rate', hi: 'Match & Chat Rate' },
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
          { src: '/images/policies/poppo-live/agency-register-1.webp', caption: { en: 'Agency registration step 1: copy Poppo ID', hi: 'Agency registration: Poppo ID copy karein' } },
          { src: '/images/policies/poppo-live/agency-dashboard-overview.webp', caption: { en: 'Agent dashboard overview (team, points, coins, rate, earnings)', hi: 'Agent dashboard overview' } },
          { src: '/images/policies/poppo-live/agency-withdraw-1.webp', caption: { en: 'Agency commission withdrawal: Home > Agent > Remaining Points', hi: 'Agency commission withdrawal' } },
        ],
      },
      {
        id: 'coin-seller-and-programs',
        partLabel: { en: 'Parts 3 & 4: Coin Seller, Rocket, Star & S-Idol', hi: 'Parts 3 & 4: Coin Seller, Rocket, Star aur S-Idol' },
        heading: { en: 'Coin Seller, Rocket Host, Star Host & S-Idol / SS-Idol Tables', hi: 'Coin Seller, Rocket, Star aur S-Idol / SS-Idol Tables' },
        bullets: [
          { en: 'Official Coin Seller: registered agent with EITHER ≥5 active hosts (6+ hrs/7d) & $2,000 single coin transaction, OR $6,000 single transaction. Stock rate: 9,200–9,900 coins per $1 / per 10,000 points. Transfers are irreversible.', hi: 'Official Coin Seller: ya to ≥5 active hosts aur $2,000 single transaction, ya $6,000 single transaction. Rate: 9,200–9,900 coins per $1.' },
          { en: 'Rocket Host: ≥45s talent video, activate tag at 500,000 pts + 4 hrs/wk (Solo Live only, max 2 hrs/day). Star Host: existing Rocket/S-Idol with ≥2,500,000 pts ($250)/wk for 3 consecutive weeks.', hi: 'Rocket Host: ≥45 second talent video, 500k points aur 4 ghante/week. Star Host: lagatar 3 week ≥2.5M points.' },
          { en: 'S-Idol / SS-Idol: open to men and women with ≥45s video & ≥3 fan club members. SS-Idol doubles live-hour targets when prior month income ≥40,000,000 points (no doubling first month). Daily tasks switched off.', hi: 'S-Idol / SS-Idol: female aur male dono ke liye, ≥3 fan club members zaroori.' },
        ],
        tables: [
          {
            caption: { en: 'Rocket Host Weekly Targets & Weekly Ranking', hi: 'Rocket Host Weekly Targets aur Ranking' },
            headers: [
              { en: 'Weekly Target', hi: 'Weekly Target' },
              { en: 'Reward', hi: 'Reward' },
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
            caption: { en: 'Star Host Weekly Targets & S-Idol / SS-Idol Monthly Targets', hi: 'Star Host Weekly aur S-Idol / SS-Idol Monthly Targets' },
            headers: [
              { en: 'Program Target', hi: 'Target' },
              { en: 'Standard / S-Idol', hi: 'S-Idol / Standard' },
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
          { src: '/images/policies/poppo-live/star-host-page.webp', caption: { en: 'Star Host page: open and tap Go to claim Monday reward', hi: 'Star Host page overview' } },
        ],
      },
    ],
    faqs: [],
    disclaimer: STANDARD_DISCLAIMER,
  },
};
