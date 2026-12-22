import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, MessageCircle, ShieldAlert } from 'lucide-react';
import { BreadcrumbJsonLd, FaqJsonLd } from '@/components/JsonLd';
import { AgentApplicationForm } from '@/components/AgentForm';
import { HowItWorksSection } from '@/components/HowItWorksSection';
import { TrackedWhatsAppLink } from '@/components/TrackedWhatsAppLink';
import { APP_CATALOG } from '@/lib/apps';
import { SITE_STATS } from '@/constants/site-stats';

export const metadata: Metadata = {
  title: 'एजेंट बनें (Become an Agent India) | फ्री एजेंसी शुरू करें – Livengage',
  description:
    'Livengage के साथ 100% फ्री में अपनी लाइव स्ट्रीमिंग एजेंसी शुरू करें। Vone App, Chill Chat, Livestream, Niki और Bigo पर होस्ट्स जोड़ें और हर हफ्ते UPI/बैंक में 10%–20% कमीशन पाएं।',
  alternates: {
    canonical: 'https://www.livengage.com/hi/become-an-agent',
    languages: {
      'hi-IN': 'https://www.livengage.com/hi/become-an-agent',
      'en-IN': 'https://www.livengage.com/become-an-agent',
      'x-default': 'https://www.livengage.com/become-an-agent',
    },
  },
  openGraph: {
    title: 'एजेंट बनें – फ्री में लाइव स्ट्रीमिंग एजेंसी शुरू करें | Livengage Hindi',
    description:
      'अपनी टीम के होस्ट्स की कमाई पर हर हफ्ते UPI/बैंक में कमीशन कमाएं। 100% फ्री रजिस्ट्रेशन और हिंदी व्हाट्सएप सपोर्ट।',
    url: 'https://www.livengage.com/hi/become-an-agent',
    siteName: 'Livengage',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Livengage Hindi Agent Program' }],
    locale: 'hi_IN',
    type: 'website',
  },
};

const HINDI_AGENT_FAQS = [
  {
    question: 'Livengage पर एजेंट बनने की कोई फीस लगती है क्या?',
    answer:
      'बिल्कुल नहीं। Livengage के माध्यम से एजेंट बनना और सब-एजेंसी कोड लेना 100% फ्री है। किसी को भी एडवांस पेमेंट या रजिस्ट्रेशन शुल्क न दें।',
  },
  {
    question: 'एजेंट को कितना कमीशन मिलता है और पेमेंट कैसे आता है?',
    answer:
      'जितने ज़्यादा एक्टिव होस्ट्स, उतना ज़्यादा कमीशन (10%–20%)। आपकी टीम के होस्ट्स की कमाई पर आपका कमीशन हर हफ्ते सीधे UPI या भारतीय बैंक खाते में भेजा जाता है। शुरुआती एजेंट्स की कमाई टीम साइज और होस्ट एक्टिविटी पर निर्भर करती है।',
  },
  {
    question: 'क्या बिना अनुभव के मैं एजेंट बन सकता/सकती हूँ?',
    answer:
      'हाँ। फ्री में एजेंसी शुरू करें, हमारी टीम आपको हिंदी ट्रेनिंग, होस्ट रिक्रूटमेंट गाइड और 24/7 WhatsApp सपोर्ट देती है।',
  },
  {
    question: 'किन-किन ऐप्स पर एजेंसी कोड मिल सकता है?',
    answer:
      'आप Vone App (Poppo Live), Chill Chat (Chamet India), Livestream, Chamet Global, Niki Live और Bigo Live के लिए एजेंट आवेदन कर सकते हैं।',
  },
];

export default function HindiBecomeAnAgentPage() {
  return (
    <main className="bg-background text-on-background min-h-screen pt-28 pb-20 overflow-x-hidden">
      <BreadcrumbJsonLd
        items={[
          { name: 'होम', url: '/hi' },
          { name: 'एजेंट बनें', url: '/hi/become-an-agent' },
        ]}
      />
      <FaqJsonLd faqs={HINDI_AGENT_FAQS} />

      {/* Hero + Inline App-Aware Application Form (Desktop right column / Mobile right after hero stats) */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
              100% फ्री एजेंसी प्रोग्राम &bull; हिंदी सहायता
            </span>

            <h1 className="font-display-lg text-3xl sm:text-4xl md:text-5xl font-black text-on-surface dark:text-white leading-tight">
              फ्री में एजेंसी शुरू करें,{' '}
              <span className="text-gradient">हर हफ्ते UPI में कमाएं</span>
            </h1>

            <p className="text-base md:text-lg text-on-surface-variant dark:text-[#E2E8F0] leading-relaxed">
              अपनी टीम के होस्ट्स की कमाई पर हर हफ्ते UPI/बैंक में कमीशन कमाएं (10%–20%)। होस्ट्स जोड़ें, उन्हें गाइड करें और हर महीने अपनी कमाई बढ़ाएं — हम आपको मुफ्त ट्रेनिंग और 24/7 WhatsApp सपोर्ट देंगे।
            </p>

            <ul className="space-y-3 text-sm md:text-base text-on-surface dark:text-[#E2E8F0]">
              {[
                '100% फ्री एजेंसी कोड — कोई जॉइनिंग या सॉफ्टवेयर फीस नहीं',
                'Vone, Chill Chat, Livestream, Chamet, Niki और Bigo सब एक ही जगह',
                '24 घंटे के भीतर WhatsApp कॉल और हिंदी ऑनबोर्डिंग सहायता',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Compact verified stats */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="glass-card p-4 rounded-2xl border border-outline-variant/30 text-center">
                <div className="text-xl md:text-2xl font-black text-primary">{SITE_STATS.creators}</div>
                <div className="text-xs text-on-surface-variant dark:text-[#CBD5E1] font-medium">क्रिएटर्स नेटवर्क</div>
              </div>
              <div className="glass-card p-4 rounded-2xl border border-outline-variant/30 text-center">
                <div className="text-xl md:text-2xl font-black text-primary">10%–20%</div>
                <div className="text-xs text-on-surface-variant dark:text-[#CBD5E1] font-medium">कमीशन रेंज</div>
              </div>
              <div className="glass-card p-4 rounded-2xl border border-outline-variant/30 text-center">
                <div className="text-xl md:text-2xl font-black text-primary">₹0</div>
                <div className="text-xs text-on-surface-variant dark:text-[#CBD5E1] font-medium">जॉइनिंग फीस</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs md:text-sm text-on-surface-variant dark:text-[#CBD5E1]">
              <span>English Page:</span>
              <Link href="/become-an-agent" className="text-primary font-bold underline">
                Become an Agent (English)
              </Link>
              <span>&bull;</span>
              <Link href="/become-a-host#apply" className="text-primary font-bold underline">
                Host बनना चाहते हैं?
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 w-full">
            <AgentApplicationForm
              id="apply"
              isHindi
              title="फ्री एजेंट आवेदन फॉर्म"
              subtitle="सिर्फ 30 सेकंड में फॉर्म भरें — 24 घंटे में WhatsApp कॉल आएगी।"
            />
          </div>
        </div>
      </section>

      {/* Kaise Kaam Karta Hai (5 Steps) */}
      <HowItWorksSection isHindi />

      {/* App-wise Quick Preselect Links */}
      <section className="px-6 md:px-12 max-w-6xl mx-auto py-12">
        <div className="text-center mb-8">
          <h2 className="font-display-md text-2xl md:text-3xl font-black text-on-surface dark:text-white mb-2">
            अपनी पसंद का ऐप चुनकर आवेदन करें
          </h2>
          <p className="text-sm md:text-base text-on-surface-variant dark:text-[#CBD5E1]">
            ऐप चुनने पर नीचे या आवेदन फॉर्म में ऐप अपने आप सेलेक्ट हो जाएगा।
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {APP_CATALOG.map((item) => (
            <div
              key={item.querySlug}
              className="glass-card p-5 rounded-2xl border border-outline-variant/30 dark:border-white/10 flex flex-col justify-between gap-4"
            >
              <div>
                <h3 className="font-bold text-lg text-on-surface dark:text-white">{item.label}</h3>
                <p className="text-xs text-on-surface-variant dark:text-[#CBD5E1] mt-1">
                  साप्ताहिक UPI/बैंक पेआउट &bull; फ्री ट्रेनिंग
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  href={`/become-a-host?app=${item.querySlug}#apply`}
                  className="min-h-[44px] px-3 py-2 rounded-full border border-outline-variant/50 dark:border-white/20 text-on-surface dark:text-white font-bold text-xs text-center inline-flex items-center justify-center"
                >
                  Host Bano
                </Link>
                <Link
                  href={`/hi/become-an-agent?app=${item.querySlug}#apply`}
                  className="min-h-[44px] px-3 py-2 rounded-full btn-gradient text-white font-bold text-xs text-center inline-flex items-center justify-center gap-1"
                >
                  <span>Agent Bano</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Commission Tier Disclaimer */}
      <section className="px-6 md:px-12 max-w-4xl mx-auto py-4">
        <div className="p-5 rounded-2xl bg-surface-container/70 dark:bg-white/5 border border-outline-variant/40 flex items-start gap-3 text-xs md:text-sm text-on-surface-variant dark:text-[#E2E8F0]">
          <ShieldAlert className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <strong>कमाई संबंधी सूचना (Income Disclaimer):</strong> शुरुआती एजेंट्स की कमाई टीम साइज और होस्ट एक्टिविटी पर निर्भर करती है। Livengage किसी निश्चित मासिक आय की गारंटी नहीं देता; एजेंसी कोड और सहायता पूरी तरह फ्री हैं।
          </p>
        </div>
      </section>

      {/* FAQs + WhatsApp CTA */}
      <section className="px-6 md:px-12 max-w-4xl mx-auto py-12 space-y-6">
        <h2 className="font-display-md text-2xl md:text-3xl font-black text-center text-on-surface dark:text-white">
          अक्सर पूछे जाने वाले सवाल (Agent FAQs)
        </h2>
        <div className="space-y-4">
          {HINDI_AGENT_FAQS.map((faq, idx) => (
            <div
              key={idx}
              className="glass-card p-6 rounded-2xl border border-outline-variant/30 dark:border-white/10"
            >
              <h3 className="font-bold text-lg text-on-surface dark:text-white mb-2">
                {faq.question}
              </h3>
              <p className="text-sm md:text-base text-on-surface-variant dark:text-[#E2E8F0] leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
        <div className="text-center pt-4">
          <TrackedWhatsAppLink
            app="general"
            source="faq"
            message="नमस्ते Livengage! मुझे एजेंट बनने के बारे में जानकारी चाहिए।"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#25D366] text-white font-bold text-base shadow-lg hover:bg-[#1ebe5d] transition-colors min-h-[48px]"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            <span>Aur sawal? WhatsApp karein</span>
          </TrackedWhatsAppLink>
        </div>
      </section>
    </main>
  );
}
