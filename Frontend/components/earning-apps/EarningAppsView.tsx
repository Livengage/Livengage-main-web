'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useI18n } from '@/lib/i18n';

const APPS_DATA = {
  en: [
    {
      name: 'Chill Chat (Chamet)',
      slug: '/chill-chat-agency',
      query: 'chill-chat',
      earningModel: '1-on-1 Video Calls, Private Audio, Virtual Gifts',
      payoutSpeed: 'Weekly via UPI & Direct Indian Bank Deposit',
      bestFor: 'Creators & agencies focused on active video interactions',
      minRequirements: 'Smartphone, verified KYC, stable 4G/Wi-Fi',
    },
    {
      name: 'Vone App (Poppo Live)',
      slug: '/vone-app-agency',
      query: 'vone',
      earningModel: 'Live Broadcasts, PK Battles, Party Rooms, Daily Tasks',
      payoutSpeed: 'Weekly via UPI, Bank Transfer & Epay',
      bestFor: 'Talk show hosts, singers, entertainers, and agency managers',
      minRequirements: 'iOS or Android phone, face authentication',
    },
    {
      name: 'Livestream App',
      slug: '/livestream-agency',
      query: 'livestream',
      earningModel: 'Live Broadcasting, Gifting & Agency Commissions',
      payoutSpeed: 'Weekly UPI & Direct Bank Transfer',
      bestFor: 'New agents and hosts across India seeking quick onboarding',
      minRequirements: 'Android/iOS smartphone, 18+ age, Indian Bank/UPI',
    },
    {
      name: 'Niki Live',
      slug: '/niki-live-agency',
      query: 'niki',
      earningModel: 'Multi-seat Audio/Video Rooms, Virtual Gifting, PKs',
      payoutSpeed: 'Weekly Settlements directly to verified accounts',
      bestFor: 'Group entertainment, conversational rooms, and beginner hosts',
      minRequirements: 'Smartphone with front camera, 18+ years',
    },
    {
      name: 'Chamet एजेंसी (वैश्विक)',
      slug: '/chamet-agency',
      query: 'chamet',
      earningModel: 'International 1-on-1 Calls, Live Gifts & Sub-Agency Overrides',
      payoutSpeed: 'Weekly via Payoneer, Epay, GCash & USDT',
      bestFor: 'International creators & recruiters outside India',
      minRequirements: '18+ verified international ID, HD camera, Wi-Fi/4G',
    },
    {
      name: 'Bigo Live',
      slug: '/bigo-live-agency',
      query: 'bigo',
      earningModel: 'Monthly Bean Targets, VIP Gifting, Family Events',
      payoutSpeed: 'Monthly and weekly via in-app wallet and agency payouts',
      bestFor: 'High-production creators seeking global audience visibility',
      minRequirements: 'Consistent schedule (30+ hours/month)',
    },
  ],
  hi: [
    {
      name: 'Chill Chat (Chamet)',
      slug: '/chill-chat-agency',
      query: 'chill-chat',
      earningModel: '1-ऑन-1 वीडियो कॉल, प्राइवेट ऑडियो, वर्चुअल गिफ्ट्स',
      payoutSpeed: 'UPI और भारतीय बैंक ट्रांसफर द्वारा साप्ताहिक भुगतान',
      bestFor: 'सक्रिय वीडियो इंटरैक्शन पर केंद्रित क्रिएटर्स और एजेंसियां',
      minRequirements: 'स्मार्टफोन, वेरिफाइड KYC, स्थिर 4G/Wi-Fi',
    },
    {
      name: 'Vone App (Poppo Live)',
      slug: '/vone-app-agency',
      query: 'vone',
      earningModel: 'लाइव ब्रॉडकास्ट, PK बैटल्स, पार्टी रूम्स, दैनिक टास्क',
      payoutSpeed: 'UPI, बैंक ट्रांसफर और Epay द्वारा साप्ताहिक भुगतान',
      bestFor: 'टॉक शो होस्ट, सिंगर्स, एंटरटेनर और एजेंसी मैनेजर',
      minRequirements: 'iOS या Android फोन, फेस वेरिफिकेशन',
    },
    {
      name: 'Livestream App',
      slug: '/livestream-agency',
      query: 'livestream',
      earningModel: 'लाइव ब्रॉडकास्टिंग, वर्चुअल गिफ्ट्स और एजेंसी कमीशन',
      payoutSpeed: 'साप्ताहिक UPI और बैंक ट्रांसफर',
      bestFor: 'भारत में तेज ऑनबोर्डिंग चाहने वाले नए एजेंट्स और होस्ट्स',
      minRequirements: 'Android/iOS स्मार्टफोन, 18+ आयु, भारतीय बैंक/UPI',
    },
    {
      name: 'Niki Live',
      slug: '/niki-live-agency',
      query: 'niki',
      earningModel: 'मल्टी-सीट ऑडियो/वीडियो रूम्स, वर्चुअल गिफ्ट्स, PK बैटल्स',
      payoutSpeed: 'सीधे वेरिफाइड खाते में साप्ताहिक सेटलमेंट',
      bestFor: 'ग्रुप एंटरटेनमेंट और नए लाइव स्ट्रीमिंग होस्ट्स',
      minRequirements: 'फ्रंट कैमरा वाला स्मार्टफोन, 18+ आयु',
    },
    {
      name: 'Chamet एजेंसी (वैश्विक)',
      slug: '/chamet-agency',
      query: 'chamet',
      earningModel: 'अंतरराष्ट्रीय 1-ऑन-1 वीडियो कॉल, लाइव गिफ्ट्स और सब-एजेंसी कमीशन',
      payoutSpeed: 'Payoneer, Epay, GCash और USDT द्वारा साप्ताहिक भुगतान',
      bestFor: 'भारत से बाहर अंतरराष्ट्रीय क्रिएटर्स और रिक्रूटर्स',
      minRequirements: '18+ वेरिफाइड ID, HD कैमरा, स्थिर इंटरनेट',
    },
    {
      name: 'Bigo Live',
      slug: '/bigo-live-agency',
      query: 'bigo',
      earningModel: 'मासिक बीन लक्ष्य, VIP गिफ्टिंग, फैमिली इवेंट्स',
      payoutSpeed: 'इन-ऐप वॉलेट व एजेंसी पेआउट (साप्ताहिक/मासिक)',
      bestFor: 'वैश्विक दर्शकों तक पहुंच चाहने वाले हाई-प्रोडक्शन क्रिएटर्स',
      minRequirements: 'नियमित स्ट्रीमिंग शेड्यूल (30+ घंटे/माह)',
    },
  ],
};

const FAQS_DATA = {
  en: [
    {
      question: 'Which live streaming app is best for Indian hosts?',
      answer:
        'Chill Chat (Chamet India) and Vone App (Poppo Live India) are the two most popular Indian platforms for UPI and Indian bank payouts, while Livestream and Niki Live are ideal for beginners.',
    },
    {
      question: 'Can I broadcast or recruit on multiple apps at once?',
      answer:
        'Yes, as long as active streaming commitments are met cleanly. Many Livengage agents manage teams across Vone, Chill Chat, Livestream, and Niki Live together.',
    },
    {
      question: 'Do I need to pay any registration fee?',
      answer:
        'No. Livengage registration is 100% free for both hosts and agents. Never pay any upfront fee to join.',
    },
  ],
  hi: [
    {
      question: 'भारतीय होस्ट्स के लिए कौन सा लाइव स्ट्रीमिंग ऐप सबसे उपयुक्त है?',
      answer:
        'भारत में UPI और बैंक पेआउट के लिए Chill Chat (Chamet भारत) और Vone App (Poppo Live भारत) सबसे लोकप्रिय प्लेटफॉर्म हैं, जबकि नए लोगों के लिए Livestream और Niki Live बेहतरीन हैं।',
    },
    {
      question: 'क्या मैं एक साथ कई ऐप्स पर स्ट्रीम या एजेंट कार्य कर सकता हूँ?',
      answer:
        'हाँ, बशर्ते प्रत्येक प्लेटफॉर्म के सक्रिय समय नियमों का पालन हो। कई Livengage एजेंट्स Vone, Chill Chat, Livestream और Niki Live पर अपनी टीम संचालित करते हैं।',
    },
    {
      question: 'क्या जुड़ने के लिए कोई रजिस्ट्रेशन शुल्क लगता है?',
      answer:
        'नहीं। Livengage पर होस्ट्स और एजेंट्स दोनों के लिए पंजीकरण 100% मुफ्त है।',
    },
  ],
};

export function EarningAppsView() {
  const { isHindi, dict, t } = useI18n();
  const ea = dict.earningApps;
  const apps = isHindi ? APPS_DATA.hi : APPS_DATA.en;
  const faqs = isHindi ? FAQS_DATA.hi : FAQS_DATA.en;

  return (
    <section className="px-6 md:px-12 max-w-7xl mx-auto py-16">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-4">
          {ea.badge}
        </span>
        <h1 className="font-display-lg text-4xl md:text-5xl font-black text-on-surface dark:text-white mb-6">
          {ea.title}
        </h1>
        <p className="text-on-surface-variant text-lg leading-relaxed">{ea.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
        {apps.map((app, i) => (
          <div
            key={i}
            className="glass-card p-8 rounded-3xl border border-outline-variant/30 flex flex-col justify-between hover:border-primary/50 transition-all hover:-translate-y-1"
          >
            <div>
              <div className="flex items-center justify-between mb-4 gap-2">
                <h2 className="font-bold text-2xl text-on-surface dark:text-white">{app.name}</h2>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-primary/10 text-primary shrink-0">
                  {ea.verifiedTag}
                </span>
              </div>
              <div className="space-y-3 mb-6 text-sm text-on-surface-variant">
                <p>
                  <strong className="text-on-surface dark:text-white">{ea.monetizationLabel} </strong>
                  {app.earningModel}
                </p>
                <p>
                  <strong className="text-on-surface dark:text-white">{ea.payoutLabel} </strong>
                  {app.payoutSpeed}
                </p>
                <p>
                  <strong className="text-on-surface dark:text-white">{ea.idealLabel} </strong>
                  {app.bestFor}
                </p>
                <p>
                  <strong className="text-on-surface dark:text-white">{ea.requirementsLabel} </strong>
                  {app.minRequirements}
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-outline-variant/30 flex flex-wrap items-center justify-between gap-3">
              <Link
                href={app.slug}
                className="font-bold text-primary flex items-center gap-1.5 hover:underline text-sm"
              >
                <span>{ea.viewGuide}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href={`/become-an-agent?app=${app.query}#apply`}
                className="px-5 py-2.5 rounded-full btn-gradient text-white text-xs font-bold"
              >
                {t('commonButtons.becomeAgent')}
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto">
        <h2 className="font-display-md text-3xl font-bold text-center text-on-surface dark:text-white mb-10">
          {ea.faqHeading}
        </h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="glass-card p-6 rounded-2xl border border-outline-variant/30">
              <h3 className="font-bold text-lg text-on-surface dark:text-white mb-2">
                {faq.question}
              </h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-xs text-on-surface-variant text-center leading-relaxed">
          {dict.appPages.incomeDisclaimer}
        </p>
      </div>
    </section>
  );
}
