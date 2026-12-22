import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, MessageCircle, ShieldAlert } from 'lucide-react';
import { BreadcrumbJsonLd, FaqJsonLd, HowToJsonLd } from '@/components/JsonLd';
import { TrackedWhatsAppLink } from '@/components/TrackedWhatsAppLink';
import { TrackedInviteLink } from '@/components/TrackedInviteLink';
import { AgentApplicationForm } from '@/components/AgentForm';
import { VONE_LINKS } from '@/constants/site-stats';

const FAQS = [
  {
    question: 'Vone App Agent (Poppo Live India) कैसे बनें?',
    answer:
      'Livengage पर Become an Agent फॉर्म भरें और हमारे आधिकारिक Download VONE App लिंक से ऐप इंस्टॉल करें। 24 घंटे में आपको सब-एजेंसी कोड और होस्ट ऑनबोर्डिंग डैशबोर्ड मिल जाता है।',
  },
  {
    question: 'Vone App एजेंट बनकर कमीशन कैसे कमाएं?',
    answer:
      'जब आपके द्वारा जोड़े गए सक्रिय होस्ट्स सोलो लाइव, पार्टी रूम्स और PK बैटल्स से पॉइंट्स कमाते हैं, तो प्लेटफॉर्म आपकी टीम के कुल वॉल्यूम पर टियर्ड एजेंसी कमीशन प्रदान करता है।',
  },
  {
    question: 'क्या Livengage Vone App एजेंसी जॉइन करने की कोई फीस है?',
    answer:
      'बिल्कुल नहीं। Livengage के माध्यम से Vone App एजेंट बनना 100% मुफ्त है। कोई रजिस्ट्रेशन शुल्क, सॉफ्टवेयर फीस या सिक्योरिटी डिपॉजिट नहीं लिया जाता।',
  },
  {
    question: 'भारत में Vone App एजेंसी कमीशन की पेमेंट कैसे आती है?',
    answer:
      'वेरिफाइड एजेंसी कमीशन हर हफ्ते सीधे आपके भारतीय UPI ID (PhonePe, Google Pay, Paytm), IMPS/NEFT बैंक खाते या Epay वॉलेट में सेटल किया जाता है।',
  },
  {
    question: 'Vone सब-एजेंसी शुरू करने के लिए कितने होस्ट्स चाहिए?',
    answer:
      'आप केवल 5 या अधिक सक्रिय होस्ट्स की टीम के साथ Vone App सब-एजेंट के रूप में शुरुआत कर सकते हैं। एजेंट कमीशन सीधे प्लेटफॉर्म द्वारा दिया जाता है, होस्ट की कमाई से नहीं काटा जाता।',
  },
];

const STEPS = [
  { name: 'Livengage पर एजेंट आवेदन भरें', text: 'Become an Agent फॉर्म में अपना नाम, WhatsApp नंबर और Vone App चुनकर फ्री सबमिट करें।' },
  { name: 'आधिकारिक Vone App डाउनलोड करें', text: 'इस पेज के Download VONE App बटन से आधिकारिक ऐप इंस्टॉल करें और प्रोफाइल बनाएं।' },
  { name: 'एजेंसी कोड और डैशबोर्ड एक्सेस पाएं', text: '24 घंटे में हमारे डायरेक्टर द्वारा आपको Vone सब-एजेंसी कोड और रिक्रूटमेंट गाइड मिलेगी।' },
  { name: 'होस्ट्स जोड़ें और साप्ताहिक कमीशन पाएं', text: 'अपनी टीम के होस्ट्स को ऑनबोर्ड करें और UPI या बैंक ट्रांसफर द्वारा साप्ताहिक कमीशन प्राप्त करें।' },
];

export const metadata: Metadata = {
  title: 'Vone App Agent India: Become a VONE Agent (Poppo Live) | Livengage',
  description:
    'Vone App (Poppo Live India) पर एजेंट बनें। Vone App डाउनलोड करें, अपनी सब-एजेंसी शुरू करें और UPI व बैंक में साप्ताहिक कमीशन कमाएं — 100% फ्री।',
  alternates: {
    canonical: 'https://www.livengage.com/hi/vone-app-agency',
    languages: {
      'hi-IN': 'https://www.livengage.com/hi/vone-app-agency',
      'en-IN': 'https://www.livengage.com/vone-app-agency',
      en: 'https://www.livengage.com/vone-app-agency',
      'x-default': 'https://www.livengage.com/vone-app-agency',
    },
  },
  openGraph: {
    title: 'Vone App Agent India: Become a VONE Agent (Poppo Live) | Livengage',
    description:
      'Vone App (Poppo Live India) पर आधिकारिक एजेंट बनें। फ्री रजिस्ट्रेशन, Vone App डाउनलोड और साप्ताहिक UPI/बैंक कमीशन।',
    url: 'https://www.livengage.com/hi/vone-app-agency',
    siteName: 'Livengage',
    images: [{ url: '/og/vone-app-agency.png', width: 1200, height: 630 }],
    locale: 'hi_IN',
    type: 'website',
  },
};

export default function HindiVoneAppAgencyPage() {
  return (
    <div className="bg-background text-on-background min-h-screen pt-28 pb-20 overflow-x-hidden">
      <BreadcrumbJsonLd
        items={[
          { name: 'होम', url: '/hi' },
          { name: 'Vone App Agency', url: '/hi/vone-app-agency' },
        ]}
      />
      <HowToJsonLd name="Vone App होस्ट रजिस्ट्रेशन प्रक्रिया" steps={STEPS} />
      <FaqJsonLd faqs={FAQS} />

      <section className="px-6 md:px-12 max-w-5xl mx-auto py-12 space-y-12">
        <div className="text-center space-y-5">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
            Vone App (Poppo Live India) · एजेंट प्रोग्राम
          </span>
          <h1 className="font-display-lg text-3xl md:text-5xl font-black text-on-surface dark:text-white leading-tight">
            Vone App Agency India: <span className="text-gradient">Become a VONE Agent</span>
          </h1>
          <p className="text-on-surface-variant text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            Vone App भारत में Poppo Live का आधिकारिक और सुरक्षित लाइव स्ट्रीमिंग प्लेटफॉर्म है। Livengage के साथ 100% फ्री Vone App एजेंट बनकर अपनी होस्ट टीम तैयार करें और साप्ताहिक UPI व बैंक कमीशन प्राप्त करें।
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              href="#apply"
              className="btn-gradient px-8 py-4 rounded-full text-white font-bold inline-flex items-center justify-center gap-2 shadow-lg"
            >
              <span>Become a VONE Agent (फ्री आवेदन)</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <TrackedInviteLink
              app="vone"
              href={VONE_LINKS.agentDownloadUrl}
              className="px-7 py-4 rounded-full border border-secondary/40 bg-secondary/10 text-secondary font-bold inline-flex items-center justify-center gap-2 hover:bg-secondary/20 transition-colors"
            >
              <span>Download VONE App</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </TrackedInviteLink>
            <TrackedWhatsAppLink
              app="vone"
              source="hi_vone_agency"
              message="नमस्ते Livengage! मुझे Vone App (Poppo Live) का आधिकारिक एजेंट बनना है।"
              className="px-8 py-4 rounded-full border-2 border-[#25D366]/60 bg-[#25D366]/10 text-[#128C7E] dark:text-[#4ade80] font-bold inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp पर हिंदी सहायता</span>
            </TrackedWhatsAppLink>
          </div>
          <p className="text-xs text-on-surface-variant">
            English version:{' '}
            <Link href="/vone-app-agency" className="text-primary font-bold underline">
              Vone App (Poppo Live) Agent Program India
            </Link>
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <AgentApplicationForm
            id="apply"
            defaultApp="Vone"
            isHindi
            title="Vone App एजेंट आवेदन फॉर्म"
            subtitle="Vone पहले से सेलेक्ट है — 30 सेकंड में फ्री आवेदन करें।"
          />
        </div>

        <article className="glass-card p-8 md:p-10 rounded-3xl border border-outline-variant/30 space-y-6">
          <h2 className="font-display-md text-2xl md:text-3xl font-bold text-on-surface dark:text-white">
            Vone App एजेंट कैसे बनें और कमीशन कैसे कमाएं?
          </h2>
          <p className="text-on-surface-variant leading-relaxed">
            भारत में Poppo Live को <strong>Vone App</strong> के नाम से जाना जाता है। Livengage के माध्यम से आप 100% मुफ्त में आधिकारिक <strong>Vone App Agent (Sub-Agency)</strong> बनकर सक्रिय क्रिएटर्स को ऑनबोर्ड कर सकते हैं। जब आपके होस्ट्स सोलो लाइव, पार्टी रूम्स और PK बैटल्स से पॉइंट्स कमाते हैं, तो प्लेटफॉर्म आपकी टीम के कुल वॉल्यूम पर साप्ताहिक कमीशन देता है।
          </p>
          <p className="text-on-surface-variant leading-relaxed">
            प्लेटफॉर्म के मानक नियम के अनुसार <strong>10,000 पॉइंट्स = $1 USD</strong> होते हैं। आपका एजेंट कमीशन सीधे प्लेटफॉर्म द्वारा दिया जाता है — होस्ट्स की कमाई से कोई कटौती नहीं की जाती, और आप सीधे UPI या भारतीय बैंक खाते में साप्ताहिक सेटलमेंट प्राप्त कर सकते हैं।
          </p>
          <ul className="space-y-3 pt-2">
            {[
              '100% फ्री Vone App एजेंट रजिस्ट्रेशन — कोई जॉइनिंग या सॉफ्टवेयर फीस नहीं',
              '24 घंटे के भीतर आधिकारिक Vone सब-एजेंसी कोड और डैशबोर्ड एक्सेस',
              'सीधे UPI (PhonePe, Google Pay, Paytm) और बैंक ट्रांसफर में साप्ताहिक कमीशन',
              'होस्ट भर्ती के लिए हिंदी ट्रेनिंग गाइड और 24/7 WhatsApp एजेंसी सपोर्ट',
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm md:text-base text-on-surface-variant">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>

        <section className="space-y-6">
          <h2 className="font-display-md text-2xl md:text-3xl font-bold text-on-surface dark:text-white">
            Vone App Agency Registration Kaise Kare (4 आसान चरण)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {STEPS.map((s, i) => (
              <div key={i} className="glass-card p-6 rounded-2xl border border-outline-variant/30 space-y-2">
                <span className="inline-flex w-9 h-9 rounded-xl btn-gradient text-white font-black items-center justify-center text-sm">
                  0{i + 1}
                </span>
                <h3 className="font-bold text-lg text-on-surface dark:text-white">{s.name}</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="font-display-md text-2xl md:text-3xl font-bold text-on-surface dark:text-white">
            अक्सर पूछे जाने वाले सवाल (Vone App FAQs)
          </h2>
          {FAQS.map((f, i) => (
            <div key={i} className="glass-card p-6 rounded-2xl border border-outline-variant/30">
              <h3 className="font-bold text-lg text-on-surface dark:text-white mb-2">{f.question}</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">{f.answer}</p>
            </div>
          ))}
        </section>

        <div className="flex flex-wrap gap-4 text-sm font-semibold">
          <Link href="/hi/blog/vone-app-kya-hai" className="text-primary underline">
            पढ़ें: Vone App Kya Hai और एजेंट/होस्ट गाइड
          </Link>
          <Link href="/vone-app-agency" className="text-primary underline">
            Vone App Agent Program (English)
          </Link>
        </div>

        <div className="p-5 rounded-2xl bg-surface-container/60 dark:bg-white/5 border border-outline-variant/40 flex items-start gap-3 text-xs md:text-sm text-on-surface-variant">
          <ShieldAlert className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            आय अस्वीकरण (Income Disclaimer): लाइव स्ट्रीमिंग से होने वाली कमाई आपके स्ट्रीमिंग समय, दर्शकों की सहभागिता और वर्चुअल गिफ्ट्स पर निर्भर करती है। Livengage किसी निश्चित मासिक वेतन की गारंटी नहीं देता; हमारी एजेंसी सेवाएं और रजिस्ट्रेशन 100% मुफ्त हैं।
          </p>
        </div>
      </section>
    </div>
  );
}
