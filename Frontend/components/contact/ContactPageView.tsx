'use client';

import { ChevronDown, MessageCircle } from 'lucide-react';
import { ContactHero } from '@/components/contact/ContactHero';
import { ContactForm } from '@/components/contact/ContactForm';
import { ContactInfoCards } from '@/components/contact/ContactInfoCards';
import { OperationalNetworks } from '@/components/contact/OperationalNetworks';
import { GlobalMap } from '@/components/contact/GlobalMap';
import { PartnerApps } from '@/components/PartnerApps';
import { TrackedWhatsAppLink } from '@/components/TrackedWhatsAppLink';
import { EXACT_FEATURED_PARTNER_APPS } from '@/data/featured-partner-apps';
import { GLOBAL_MAP_DATA, OPERATIONAL_NETWORKS } from '@/constants/contact';
import { useI18n } from '@/lib/i18n';

const EN_CHANNELS = [
  {
    icon: 'mail',
    themeColor: 'primary' as const,
    title: 'Email Support (24/7)',
    description:
      'Dedicated support for host onboarding, agency contracts, and payment inquiries. Support hours: 24/7, Mon - Sun.',
    linkText: 'support@livengage.com',
    linkHref: 'mailto:support@livengage.com',
  },
  {
    icon: 'forum',
    themeColor: 'secondary' as const,
    title: 'WhatsApp Support',
    description:
      'Instant assistance for urgent host queries, verification status, and agent onboarding.',
    linkText: 'Chat on WhatsApp',
    linkHref:
      'https://wa.me/918796802120?text=Hello%20Livengage%20Team!%20I%20would%20like%20to%20connect%20regarding%20live%20streaming.',
  },
  {
    icon: 'location_on',
    themeColor: 'tertiary' as const,
    title: 'Global Headquarters',
    description: 'LIVENGAGE · 1 Wallich St, Guocotower, Floor 1, Singapore 078881',
    linkText: 'View on Map',
    linkHref: 'https://maps.google.com/?q=1+Wallich+St+Guocotower+Singapore+078881',
  },
  {
    icon: 'location_on',
    themeColor: 'primary' as const,
    title: 'India Office',
    description:
      'LIVENGAGE · RZH 700/A, Raj Nagar Part - 2, Palam Colony, New Delhi 110077',
    linkText: 'View on Map',
    linkHref:
      'https://maps.google.com/?q=RZH+700/A,+Raj+Nagar+Part+-+2,+Palam+Colony,+New+Delhi+110077',
  },
];

const HI_CHANNELS = [
  {
    icon: 'mail',
    themeColor: 'primary' as const,
    title: 'ईमेल सहायता (24/7)',
    description:
      'होस्ट ऑनबोर्डिंग, एजेंसी अनुबंध और पेआउट पूछताछ के लिए समर्पित सहायता (सोमवार - रविवार, 24/7)।',
    linkText: 'support@livengage.com',
    linkHref: 'mailto:support@livengage.com',
  },
  {
    icon: 'forum',
    themeColor: 'secondary' as const,
    title: 'WhatsApp सहायता',
    description:
      'जरूरी होस्ट सवालों, वेरिफिकेशन स्टेटस और एजेंट ऑनबोर्डिंग के लिए तुरंत सहायता पाएं।',
    linkText: 'WhatsApp पर बात करें',
    linkHref:
      'https://wa.me/918796802120?text=Hello%20Livengage%20Team!%20I%20would%20like%20to%20connect%20regarding%20live%20streaming.',
  },
  {
    icon: 'location_on',
    themeColor: 'tertiary' as const,
    title: 'वैश्विक मुख्यालय',
    description: 'LIVENGAGE · 1 Wallich St, Guocotower, Floor 1, Singapore 078881',
    linkText: 'मैप पर देखें',
    linkHref: 'https://maps.google.com/?q=1+Wallich+St+Guocotower+Singapore+078881',
  },
  {
    icon: 'location_on',
    themeColor: 'primary' as const,
    title: 'भारत कार्यालय',
    description:
      'LIVENGAGE · RZH 700/A, Raj Nagar Part - 2, Palam Colony, New Delhi 110077',
    linkText: 'मैप पर देखें',
    linkHref:
      'https://maps.google.com/?q=RZH+700/A,+Raj+Nagar+Part+-+2,+Palam+Colony,+New+Delhi+110077',
  },
];

const EN_FAQS = [
  {
    question: 'How fast does Livengage review host applications?',
    answer:
      'Most host and agent applications are reviewed within 24 hours. Once verified, you will receive an invite directly via WhatsApp.',
  },
  {
    question: 'Is there any joining or agency fee?',
    answer:
      'No! Joining Livengage as a host or partner agent is 100% free. We do not charge any upfront fees.',
  },
  {
    question: 'How do creators get paid in India?',
    answer:
      'Creators and agents receive weekly settlements directly to their Indian bank account via IMPS/NEFT, UPI (GPay, PhonePe, Paytm), or Payoneer.',
  },
  {
    question: 'Can I partner as an agent if I already recruit hosts?',
    answer:
      'Yes. Livengage offers sub-agency partnerships on Chill Chat (Chamet India), Vone App (Poppo Live), Livestream, Niki Live, and Bigo Live.',
  },
  {
    question: 'What are the requirements to start live streaming?',
    answer:
      'All you need is an 18+ creator profile, a smartphone with a good camera, and stable internet (Wi-Fi or 4G/5G). We provide free coaching.',
  },
];

const HI_FAQS = [
  {
    question: 'Livengage होस्ट और एजेंट आवेदनों की समीक्षा कितनी जल्दी करता है?',
    answer:
      'अधिकांश आवेदनों की समीक्षा 24 घंटे के भीतर हो जाती है और हमारी टीम आपसे सीधे WhatsApp पर संपर्क करती है।',
  },
  {
    question: 'क्या जुड़ने या एजेंसी कोड लेने की कोई फीस है?',
    answer:
      'नहीं! Livengage के साथ होस्ट या पार्टनर एजेंट बनना 100% मुफ्त है। कोई अग्रिम शुल्क नहीं लगता।',
  },
  {
    question: 'भारत में क्रिएटर्स और एजेंट्स को पेमेंट कैसे मिलता है?',
    answer:
      'साप्ताहिक भुगतान सीधे भारतीय बैंक खाते (IMPS/NEFT), UPI (GPay, PhonePe, Paytm) या Payoneer के माध्यम से मिलता है।',
  },
  {
    question: 'यदि मैं पहले से होस्ट्स जोड़ता हूँ, तो क्या मैं एजेंट बन सकता हूँ?',
    answer:
      'हाँ। Livengage आपको Chill Chat (Chamet India), Vone App (Poppo Live), Livestream, Niki Live और Bigo Live पर सब-एजेंसी पार्टनरशिप प्रदान करता है।',
  },
  {
    question: 'लाइव स्ट्रीमिंग शुरू करने के लिए क्या आवश्यकताएं हैं?',
    answer:
      'केवल 18+ आयु, अच्छा फ्रंट कैमरा वाला स्मार्टफोन और स्थिर इंटरनेट कनेक्शन (Wi-Fi या 4G/5G) आवश्यक है। हम मुफ्त कोचिंग देते हैं।',
  },
];

export function ContactPageView() {
  const { isHindi, dict, t } = useI18n();
  const c = dict.contact;
  const faqs = isHindi ? HI_FAQS : EN_FAQS;
  const channels = isHindi ? HI_CHANNELS : EN_CHANNELS;

  return (
    <div className="bg-[#F8FAFC] dark:bg-gradient-to-b dark:from-[#160126] dark:to-[#0B0114] text-on-background overflow-x-hidden pt-20 min-h-screen">
      <ContactHero
        data={{
          titleStart: c.titleStart,
          highlightWord: c.highlightWord,
          description: c.description,
        }}
      />

      {/* Contact Channels & Form Grid */}
      <section className="max-w-[1280px] mx-auto px-[20px] sm:px-[32px] mb-[80px] mt-[80px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8">
            <ContactForm />
          </div>
          <div className="lg:col-span-4">
            <ContactInfoCards data={{ items: channels }} />
          </div>
        </div>
      </section>

      {/* Operational Networks Section */}
      <section className="bg-surface-container-low dark:bg-[#150222] py-[80px]">
        <div className="max-w-[1280px] mx-auto px-[20px] sm:px-[32px]">
          <OperationalNetworks data={{ networks: OPERATIONAL_NETWORKS as any }} />
          <GlobalMap
            data={{
              backgroundImage: { url: GLOBAL_MAP_DATA.backgroundImageUrl },
              statusLabel: c.mapStatusLabel,
              statusValue: GLOBAL_MAP_DATA.statusValue,
              statusSubtext: c.mapStatusSub,
            }}
          />
        </div>
      </section>

      <PartnerApps data={{ apps: EXACT_FEATURED_PARTNER_APPS }} />

      {/* Support FAQ Section */}
      <section className="py-[80px] max-w-4xl mx-auto px-6 md:px-12">
        <div className="text-center mb-12">
          <h2 className="font-display-md text-3xl md:text-4xl font-bold text-on-surface dark:text-white mb-4">
            {c.faqHeading}
          </h2>
          <p className="text-on-surface-variant dark:text-[#CBD5E1]">{c.faqSub}</p>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={index}
              className="glass-card rounded-2xl p-6 border border-outline-variant/30 dark:border-white/10 group cursor-pointer"
            >
              <summary className="font-bold text-lg text-on-surface dark:text-white list-none flex justify-between items-center select-none gap-4">
                <span>{faq.question}</span>
                <ChevronDown className="w-5 h-5 text-primary shrink-0 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-on-surface-variant dark:text-[#E2E8F0] leading-relaxed">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
        <div className="mt-8 text-center">
          <TrackedWhatsAppLink
            app="general"
            source="faq"
            message="Hello Livengage! I have a question about agency or host registration."
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#25D366] text-white font-bold text-base shadow-lg hover:bg-[#1ebe5d] transition-colors min-h-[48px]"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            <span>{t('commonButtons.moreQuestionsWhatsapp')}</span>
          </TrackedWhatsAppLink>
        </div>
      </section>
    </div>
  );
}
