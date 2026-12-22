import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, MessageCircle, ShieldAlert } from 'lucide-react';
import { BreadcrumbJsonLd, FaqJsonLd, HowToJsonLd } from '@/components/JsonLd';
import { TrackedWhatsAppLink } from '@/components/TrackedWhatsAppLink';
import { AgentApplicationForm } from '@/components/AgentForm';

const FAQS = [
  {
    question: 'Chill Chat app kya hai aur kya yeh Chamet hi hai?',
    answer:
      'हाँ, भारत में लोकप्रिय वीडियो चैट ऐप Chamet आधिकारिक रूप से Chill Chat नाम से संचालित होता है। इसमें वही ग्लोबल कॉलर नेटवर्क, बीन्स (Beans) कमाई सिस्टम और होस्ट लेवल रिवॉर्ड्स मिलते हैं, साथ में भारतीय UPI और बैंक पेआउट सपोर्ट भी उपलब्ध है।',
  },
  {
    question: 'Chill Chat (Chamet) पर होस्ट्स कमाई कैसे करते हैं?',
    answer:
      'Chill Chat पर होस्ट्स 1-ऑन-1 प्राइवेट वीडियो कॉल्स, लाइव ब्रॉडकास्ट में मिलने वाले वर्चुअल गिफ्ट्स, PK बैटल्स और दैनिक टास्क्स के माध्यम से बीन्स कमाते हैं। प्लेटफॉर्म मानक के अनुसार 10,000 बीन्स = $1 USD होते हैं।',
  },
  {
    question: 'भारत में Chill Chat की पेमेंट UPI से कैसे मिलती है?',
    answer:
      'जब आपके होस्ट वॉलेट में न्यूनतम 1,00,000 बीन्स ($10 के बराबर) जमा हो जाते हैं, तो आप अपने वेरिफाइड UPI ID (Google Pay, PhonePe, Paytm) या भारतीय बैंक खाते (IMPS/NEFT) में साप्ताहिक भुगतान प्राप्त कर सकते हैं।',
  },
  {
    question: 'क्या महिला होस्ट्स के लिए Chill Chat सुरक्षित है?',
    answer:
      'Chill Chat में तुरंत कॉल काटने, यूजर को ब्लॉक व रिपोर्ट करने और AI मॉडरेशन की सुविधा है। Livengage सलाह देता है कि होस्ट्स हमेशा स्टेज नाम का उपयोग करें और कभी भी अपना निजी फोन नंबर, घर का पता या बैंक OTP साझा न करें।',
  },
  {
    question: 'Chill Chat एजेंसी जॉइन करने के लिए कितनी फीस लगती है?',
    answer:
      'Livengage के साथ Chill Chat (Chamet) होस्ट या सब-एजेंट बनना पूरी तरह मुफ्त (₹0) है। कोई भी जॉइनिंग शुल्क या ट्रेनिंग चार्ज नहीं लिया जाता।',
  },
  {
    question: 'यदि मैं भारत से बाहर रहती/रहता हूँ तो कौन-सा पेज देखूँ?',
    answer:
      'यदि आप भारत से बाहर (जैसे फिलीपींस, UAE, सऊदी अरब या यूरोप) से स्ट्रीमिंग कर रहे हैं, तो कृपया हमारे अंतरराष्ट्रीय Chamet Agency पेज (/chamet-agency) पर जाएं जहाँ USD, Payoneer और USDT पेआउट की जानकारी दी गई है।',
  },
];

const STEPS = [
  { name: 'Livengage पर फ्री फॉर्म भरें', text: 'Become a Host पेज पर Chill Chat (Chamet) चुनें और अपना WhatsApp नंबर दर्ज करें।' },
  { name: 'आधिकारिक इनवाइट लिंक प्राप्त करें', text: 'हमारी हिंदी सपोर्ट टीम आपको वेरिफाइड एजेंसी इनवाइट लिंक और सेटअप गाइड भेजती है।' },
  { name: 'प्रोफाइल और फेस वेरिफिकेशन पूरा करें', text: 'साफ पोर्ट्रेट फोटो अपलोड करें, स्टेज नाम चुनें और इन-ऐप फेस KYC पूरी करें।' },
  { name: 'UPI/बैंक लिंक करें और लाइव शुरू करें', text: 'अपना UPI या बैंक विवरण सत्यापित करें और शाम के पीक आवर्स में कॉल्स व लाइव शुरू करें।' },
];

export const metadata: Metadata = {
  title: 'Chill Chat Agency India (Chamet): Host Registration & UPI Payout | Livengage',
  description:
    'Chamet अब भारत में Chill Chat है। Chill Chat एजेंसी से जुड़कर 1-ऑन-1 वीडियो कॉल व गिफ्ट्स से बीन्स कमाएं। 100% फ्री रजिस्ट्रेशन और साप्ताहिक UPI/बैंक भुगतान।',
  alternates: {
    canonical: 'https://www.livengage.com/hi/chill-chat-agency',
    languages: {
      'hi-IN': 'https://www.livengage.com/hi/chill-chat-agency',
      'en-IN': 'https://www.livengage.com/chill-chat-agency',
      en: 'https://www.livengage.com/chill-chat-agency',
      'x-default': 'https://www.livengage.com/chill-chat-agency',
    },
  },
  openGraph: {
    title: 'Chill Chat Agency India (Chamet): Host Registration | Livengage',
    description:
      'भारत में Chamet अब Chill Chat है। फ्री होस्ट रजिस्ट्रेशन, हिंदी मेंटर सपोर्ट और UPI/बैंक पेआउट।',
    url: 'https://www.livengage.com/hi/chill-chat-agency',
    siteName: 'Livengage',
    images: [{ url: '/og/chill-chat-agency.png', width: 1200, height: 630 }],
    locale: 'hi_IN',
    type: 'website',
  },
};

export default function HindiChillChatAgencyPage() {
  return (
    <div className="bg-background text-on-background min-h-screen pt-28 pb-20 overflow-x-hidden">
      <BreadcrumbJsonLd
        items={[
          { name: 'होम', url: '/hi' },
          { name: 'Chill Chat Agency', url: '/hi/chill-chat-agency' },
        ]}
      />
      <HowToJsonLd name="Chill Chat (Chamet) होस्ट रजिस्ट्रेशन चरण" steps={STEPS} />
      <FaqJsonLd faqs={FAQS} />

      <section className="px-6 md:px-12 max-w-5xl mx-auto py-12 space-y-12">
        <div className="text-center space-y-5">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
            Chill Chat (Chamet India) · हिंदी गाइड
          </span>
          <h1 className="font-display-lg text-3xl md:text-5xl font-black text-on-surface dark:text-white leading-tight">
            Chill Chat Agency India: <span className="text-gradient">Chamet Host Registration &amp; UPI Payouts</span>
          </h1>
          <p className="text-on-surface-variant text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            भारत में Chamet अब आधिकारिक रूप से <strong>Chill Chat</strong> के नाम से चलता है। भारतीय होस्ट्स और एजेंट्स Livengage के साथ 100% फ्री जुड़कर 1-ऑन-1 वीडियो कॉल, लाइव गिफ्टिंग और साप्ताहिक UPI/बैंक पेआउट का लाभ उठा सकते हैं।
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
            <Link
              href="#apply"
              className="btn-gradient px-8 py-4 rounded-full text-white font-bold inline-flex items-center justify-center gap-2 shadow-lg"
            >
              <span>एजेंट के रूप में जुड़ें (फ्री आवेदन)</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <TrackedWhatsAppLink
              app="chill_chat"
              source="hi_chill_chat_agency"
              message="नमस्ते Livengage! मुझे Chill Chat (Chamet India) पर होस्ट या एजेंट रजिस्ट्रेशन कराना है।"
              className="px-8 py-4 rounded-full border-2 border-[#25D366]/60 bg-[#25D366]/10 text-[#128C7E] dark:text-[#4ade80] font-bold inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp पर बात करें</span>
            </TrackedWhatsAppLink>
          </div>
          <p className="text-xs text-on-surface-variant">
            English version:{' '}
            <Link href="/chill-chat-agency" className="text-primary font-bold underline">
              Chill Chat (Chamet) Agency India
            </Link>{' '}
            · Outside India?{' '}
            <Link href="/chamet-agency" className="text-primary font-bold underline">
              International Chamet Agency
            </Link>
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <AgentApplicationForm
            id="apply"
            defaultApp="Chill Chat"
            isHindi
            title="Chill Chat एजेंट / होस्ट आवेदन फॉर्म"
            subtitle="Chill Chat App पहले से सेलेक्ट है — 30 सेकंड में फ्री आवेदन करें।"
          />
        </div>

        <article className="glass-card p-8 md:p-10 rounded-3xl border border-outline-variant/30 space-y-6">
          <h2 className="font-display-md text-2xl md:text-3xl font-bold text-on-surface dark:text-white">
            Chill Chat App Kya Hai और भारतीय होस्ट्स कैसे जुड़ें?
          </h2>
          <p className="text-on-surface-variant leading-relaxed">
            <strong>Chill Chat</strong> दुनिया के प्रमुख वीडियो कॉल और लाइव स्ट्रीमिंग नेटवर्क Chamet का भारतीय संस्करण है। यदि आप अच्छी बातचीत करना पसंद करती हैं और घर से स्मार्टफोन के जरिए लचीले समय में काम करना चाहती हैं, तो Chill Chat आपको अंतरराष्ट्रीय व भारतीय दर्शकों से जोड़ता है।
          </p>
          <p className="text-on-surface-variant leading-relaxed">
            दर्शक डायमंड्स (Diamonds) खर्च करके वीडियो कॉल करते हैं या वर्चुअल गिफ्ट्स भेजते हैं, जिसके बदले आपके वॉलेट में <strong>बीन्स (Beans)</strong> जमा होते हैं। 10,000 बीन्स का मानक मूल्य $1 USD है, जिसे हर हफ्ते भारतीय रुपये (INR) में UPI या बैंक ट्रांसफर द्वारा निकाला जा सकता है।
          </p>
          <ul className="space-y-3 pt-2">
            {[
              '100% मुफ्त एजेंसी ऑनबोर्डिंग — होस्ट की कमाई से कोई कटौती नहीं',
              'वेरिफाइड KYC गाइडेंस और 24/7 हिंदी WhatsApp सपोर्ट',
              'UPI (Google Pay, PhonePe, Paytm) और सीधे भारतीय बैंक खाते में साप्ताहिक भुगतान',
              'सुरक्षा व प्राइवेसी ट्रेनिंग — स्टेज नाम और इंस्टेंट ब्लॉक टूल्स',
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
            Chill Chat Host Registration Kaise Kare (4 चरण)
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
            अक्सर पूछे जाने वाले सवाल (Chill Chat FAQs)
          </h2>
          {FAQS.map((f, i) => (
            <div key={i} className="glass-card p-6 rounded-2xl border border-outline-variant/30">
              <h3 className="font-bold text-lg text-on-surface dark:text-white mb-2">{f.question}</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">{f.answer}</p>
            </div>
          ))}
        </section>

        <div className="flex flex-wrap gap-4 text-sm font-semibold">
          <Link href="/hi/blog/chill-chat-kya-hai" className="text-primary underline">
            पढ़ें: Chamet (Chill Chat) App Kya Hai — पूरी जानकारी हिंदी में
          </Link>
          <Link href="/hi/vone-app-agency" className="text-primary underline">
            देखें: Vone App (Poppo Live) Agency India
          </Link>
        </div>

        <div className="p-5 rounded-2xl bg-surface-container/60 dark:bg-white/5 border border-outline-variant/40 flex items-start gap-3 text-xs md:text-sm text-on-surface-variant">
          <ShieldAlert className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            आय अस्वीकरण (Income Disclaimer): होस्ट और एजेंट की आय पूरी तरह सक्रिय स्ट्रीमिंग घंटों, कॉल गुणवत्ता और दर्शकों के गिफ्ट्स पर निर्भर करती है। Livengage किसी निश्चित कमाई की गारंटी नहीं देता।
          </p>
        </div>
      </section>
    </div>
  );
}
