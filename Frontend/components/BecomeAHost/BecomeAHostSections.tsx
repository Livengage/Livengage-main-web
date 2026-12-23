'use client';

import { Landmark, ShieldCheck, Zap, ChevronDown, CheckCircle2, MessageCircle } from 'lucide-react';
import { TrackedWhatsAppLink } from '@/components/TrackedWhatsAppLink';
import { useI18n } from '@/lib/i18n';

const EN_HOST_FAQS = [
  {
    question: 'How much can a live streaming host earn with Livengage?',
    answer:
      'Earnings depend entirely on your active streaming hours, audience engagement, and viewer gifting volume. On platforms like Chill Chat (Chamet India) and Vone App (Poppo Live), hosts earn Beans or Points (typically 10,000 units = $1 USD platform baseline) with weekly UPI or bank payouts after reaching the $10 minimum withdrawal threshold.',
  },
  {
    question: 'Do I have to pay any registration or onboarding fees to join?',
    answer:
      'No. Joining Livengage as a verified creator is 100% free with zero registration fees or security deposits. 100% of your coin and bean earnings remain yours.',
  },
  {
    question: 'Which live streaming apps can I broadcast on in India?',
    answer:
      'We support creators on Chill Chat (Chamet India), Vone App (Poppo Live India), Livestream, and Niki Live, matching you to the platform that best fits your skills.',
  },
  {
    question: 'How and when do I receive payouts in India?',
    answer:
      'Payouts in India settle weekly directly into your verified bank account (IMPS/NEFT) or registered UPI ID (Google Pay, PhonePe, Paytm, BHIM).',
  },
  {
    question: 'What safety and privacy protections exist for female hosts?',
    answer:
      'Host safety comes first. Partner apps provide instant blocking, room moderation, and AI safety checks, and you may use a stage name without sharing personal contact details.',
  },
];

const HI_HOST_FAQS = [
  {
    question: 'Livengage के साथ लाइव स्ट्रीमिंग होस्ट कितनी कमाई कर सकते हैं?',
    answer:
      'कमाई पूरी तरह आपके सक्रिय स्ट्रीमिंग घंटों, दर्शकों के जुड़ाव और वर्चुअल गिफ्ट्स पर निर्भर करती है। Chill Chat (Chamet India) और Vone App (Poppo Live) पर होस्ट्स बीन्स या पॉइंट्स कमाते हैं (मानक आधार: 10,000 यूनिट = $1 USD), जिन्हें $10 न्यूनतम सीमा पूरी होने पर हर हफ्ते UPI या बैंक खाते में निकाला जा सकता है।',
  },
  {
    question: 'क्या जुड़ने के लिए कोई रजिस्ट्रेशन या ऑनबोर्डिंग फीस लगती है?',
    answer:
      'नहीं। Livengage के साथ वेरिफाइड होस्ट बनना 100% मुफ्त है — कोई रजिस्ट्रेशन फीस या सिक्योरिटी डिपॉजिट नहीं लगता। आपके कॉइन और बीन्स की कमाई 100% आपकी रहती है।',
  },
  {
    question: 'भारत में मैं किन लाइव स्ट्रीमिंग ऐप्स पर ब्रॉडकास्ट कर सकता/सकती हूँ?',
    answer:
      'आप Chill Chat (Chamet India), Vone App (Poppo Live India), Livestream और Niki Live पर लाइव स्ट्रीमिंग कर सकते हैं। हमारी टीम आपकी प्रतिभा के अनुसार सही ऐप चुनने में मदद करती है।',
  },
  {
    question: 'भारत में पेआउट कब और कैसे मिलता है?',
    answer:
      'भारत में पेआउट साप्ताहिक रूप से सीधे आपके वेरिफाइड बैंक खाते (IMPS/NEFT) या UPI ID (Google Pay, PhonePe, Paytm, BHIM) में भेजा जाता है।',
  },
  {
    question: 'महिला होस्ट्स की सुरक्षा और गोपनीयता के लिए क्या व्यवस्था है?',
    answer:
      'होस्ट सुरक्षा हमारी सर्वोच्च प्राथमिकता है। सभी पार्टनर ऐप्स में तुरंत यूज़र ब्लॉक करने, रूम मॉडरेशन और AI सुरक्षा टूल्स मौजूद हैं, और आप स्टेज नाम का उपयोग कर सकती हैं।',
  },
];

export function BecomeAHostPayoutAndFaqSections() {
  const { isHindi, dict, t } = useI18n();
  const bh = dict.becomeHost;
  const faqs = isHindi ? HI_HOST_FAQS : EN_HOST_FAQS;

  const payoutIcons = [Zap, Landmark, ShieldCheck];
  const payoutHighlights = isHindi
    ? [
        ['शून्य अतिरिक्त शुल्क', 'तेज पेआउट नोटिफिकेशन', 'सभी भारतीय बैंकों में मान्य'],
        ['SBI, HDFC, ICICI आदि द्वारा समर्थित', 'आधिकारिक बैंक UTR ट्रैकिंग', 'पारदर्शी स्टेटमेंट'],
        ['Payoneer और Epay सपोर्ट', '50+ देशों में मान्य', '24/7 WhatsApp सहायता'],
      ]
    : [
        ['Zero hidden transaction fees', 'Instant notification alerts', 'Works with all Indian UPI apps'],
        ['Supported by SBI, HDFC, ICICI & more', 'Official bank UTR tracking', 'Transparent payout statements'],
        ['Payoneer & Epay global wallets', 'Supported across 50+ countries', 'Dedicated 24/7 WhatsApp helpdesk'],
      ];

  return (
    <>
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-4">
            <Zap className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{bh.payoutBadge}</span>
          </div>
          <h2 className="font-display-md text-3xl md:text-5xl font-black text-on-surface dark:text-white mb-6">
            {bh.payoutHeading}
          </h2>
          <p className="text-on-surface-variant dark:text-[#E2E8F0] text-base md:text-lg leading-relaxed">
            {bh.payoutDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {bh.payoutCards.map((card, i) => {
            const CardIcon = payoutIcons[i % payoutIcons.length];
            const colorClass =
              i === 0 ? 'bg-primary/10 text-primary' : i === 1 ? 'bg-secondary/10 text-secondary' : 'bg-tertiary/10 text-tertiary';
            return (
              <div
                key={card.title}
                className="glass-card rounded-[28px] p-8 border border-outline-variant/30 dark:border-white/10 space-y-4 hover:border-primary/40 transition-all"
              >
                <div className={`w-14 h-14 rounded-2xl ${colorClass} flex items-center justify-center mb-6`}>
                  <CardIcon className="w-7 h-7" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-2xl text-on-surface dark:text-white">{card.title}</h3>
                <p className="text-on-surface-variant dark:text-[#E2E8F0] leading-relaxed text-sm md:text-base">
                  {card.desc}
                </p>
                <ul className="space-y-2 pt-2 text-sm text-on-surface dark:text-white/90">
                  {payoutHighlights[i].map((bullet) => (
                    <li key={bullet} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-20 px-6 md:px-12 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-display-md text-3xl md:text-5xl font-extrabold text-on-surface dark:text-white mb-4">
            {bh.faqHeading}
          </h2>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={index}
              className="glass-card rounded-2xl p-6 border border-outline-variant/30 dark:border-white/15 group cursor-pointer"
            >
              <summary className="font-bold text-lg text-on-surface dark:text-white list-none flex justify-between items-center select-none gap-4">
                <span>{faq.question}</span>
                <ChevronDown className="w-5 h-5 text-primary shrink-0 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-base text-on-surface-variant dark:text-[#E2E8F0] leading-relaxed">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>

        <p className="mt-8 text-xs text-center text-on-surface-variant dark:text-[#CBD5E1] leading-relaxed">
          {bh.disclaimer}
        </p>

        <div className="mt-8 text-center">
          <TrackedWhatsAppLink
            app="general"
            source="faq"
            message="Hello Livengage! I have questions about becoming a Host."
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#25D366] hover:bg-[#128C7E] text-white font-bold text-base shadow-lg transition-colors min-h-[48px]"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            <span>{t('commonButtons.moreQuestionsWhatsapp')}</span>
          </TrackedWhatsAppLink>
        </div>
      </section>
    </>
  );
}
