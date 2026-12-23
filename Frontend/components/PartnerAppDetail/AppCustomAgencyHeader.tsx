'use client';

import Link from 'next/link';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { TrackedWhatsAppLink } from '@/components/TrackedWhatsAppLink';
import { useI18n } from '@/lib/i18n';

interface AppCustomAgencyHeaderProps {
  appKey: 'chill_chat' | 'bigo';
  whatsappMessage: string;
}

export function AppCustomAgencyHeader({ appKey, whatsappMessage }: AppCustomAgencyHeaderProps) {
  const { isHindi, t } = useI18n();

  if (appKey === 'chill_chat') {
    return (
      <section className="max-w-7xl mx-auto px-6 md:px-12 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-2">
              {isHindi
                ? 'अंतरराष्ट्रीय प्रोग्राम · भारत में नहीं (भारत में Chill Chat चुनें)'
                : 'Global Program · Outside India (India uses Chill Chat)'}
            </span>
            <h1 className="font-display-lg text-4xl md:text-6xl font-black text-on-surface dark:text-white mb-6 leading-tight">
              {isHindi ? 'Chamet एजेंसी: ' : 'Chamet Agency: '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                {isHindi ? 'वैश्विक होस्ट और सब-एजेंसी प्रोग्राम' : 'Global Host & Sub-Agency Program'}
              </span>
            </h1>
            <p className="text-on-surface-variant text-lg leading-relaxed mb-8 max-w-2xl">
              {isHindi ? (
                <>
                  भारत में हैं? UPI और INR पेआउट के लिए हमारी{' '}
                  <Link href="/chill-chat-agency" className="text-primary font-bold underline">
                    Chill Chat एजेंसी गाइड
                  </Link>{' '}
                  देखें। फिलीपींस, मध्य पूर्व, यूरोप और विश्व भर के क्रिएटर्स व एजेंट्स के लिए Livengage वेरिफाइड Chamet ऑनबोर्डिंग और साप्ताहिक USD सेटलमेंट प्रदान करता है।
                </>
              ) : (
                <>
                  In India? See our{' '}
                  <Link href="/chill-chat-agency" className="text-primary font-bold underline">
                    Chill Chat agency page
                  </Link>{' '}
                  for UPI and INR payouts. For international hosts and recruiters in the Philippines, Middle East, and worldwide, Livengage offers verified Chamet onboarding, transparent agency commission tiers, and weekly USD settlements.
                </>
              )}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="#apply"
                className="btn-gradient px-8 py-4 rounded-full text-white font-bold text-lg flex items-center justify-center gap-2 hover:scale-[1.02] transition-all shadow-lg"
              >
                <span>{t('commonButtons.joinAsAgent')}</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Link>
              <TrackedWhatsAppLink
                app="chill_chat"
                source="chamet_hero"
                message={whatsappMessage}
                className="px-8 py-4 rounded-full border-2 border-[#25D366]/60 bg-[#25D366]/10 text-[#128C7E] dark:text-[#4ade80] font-bold text-lg flex items-center justify-center gap-2 hover:bg-[#25D366]/20 transition-colors"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span>{t('commonButtons.whatsappChat')}</span>
              </TrackedWhatsAppLink>
            </div>
          </div>

          <div className="lg:col-span-5 glass-card p-8 rounded-3xl border border-outline-variant/30">
            <h2 className="font-bold text-xl text-on-surface dark:text-white mb-6">
              {isHindi ? 'अंतरराष्ट्रीय Chamet प्रोग्राम की विशेषताएं' : 'International Chamet Program Highlights'}
            </h2>
            <ul className="space-y-4">
              {(isHindi
                ? [
                    'फिलीपींस, UAE, KSA, यूरोप और वैश्विक होस्ट्स के लिए समर्पित सहायता',
                    'पारदर्शी प्लेटफॉर्म-प्रदत्त सब-एजेंसी कमीशन टियर',
                    'Payoneer, Epay, GCash और USDT द्वारा साप्ताहिक सेटलमेंट',
                    'Chamet एजेंसी डैशबोर्ड की चरणबद्ध ट्रेनिंग (100% मुफ्त)',
                    '24/7 WhatsApp ऑनबोर्डिंग और खाता सत्यापन सहायता',
                  ]
                : [
                    'Dedicated support for Philippines, UAE, KSA, Europe & global hosts',
                    'Transparent platform-paid sub-agency commission tiers',
                    'Weekly settlements via Payoneer, Epay, GCash, and USDT',
                    'Step-by-step Chamet agency dashboard training (100% free)',
                    '24/7 WhatsApp onboarding and account verification assistance',
                  ]
              ).map((feat, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-on-surface-variant">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-12 pb-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-4">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-2">
            {isHindi
              ? 'वैश्विक एंटरटेनमेंट नेटवर्क · Family ID सहायता'
              : 'Global Live Entertainment · Family ID Support'}
          </span>
          <h1 className="font-display-lg text-4xl md:text-6xl font-black text-on-surface dark:text-white mb-6 leading-tight">
            {isHindi ? 'Bigo Live एजेंसी: ' : 'Bigo Live Agency: '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              {isHindi ? 'होस्ट रजिस्ट्रेशन और आधिकारिक कॉन्ट्रैक्ट्स' : 'Host Registration & Official Contracts'}
            </span>
          </h1>
          <p className="text-on-surface-variant text-lg leading-relaxed mb-8 max-w-2xl">
            {isHindi
              ? 'Livengage की ओर से ऑडिशन तैयारी, Family ID एक्सेस, मासिक बीन लक्ष्य मार्गदर्शन और 1-ऑन-1 कोचिंग के साथ अपना Bigo Live ब्रॉडकास्टिंग करियर शुरू करें — जुड़ना 100% मुफ्त।'
              : 'Build your broadcasting career on Bigo Live with structured audition prep, Family ID access, monthly bean target guidance, and dedicated host coaching from Livengage—100% free to join.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="#apply"
              className="btn-gradient px-8 py-4 rounded-full text-white font-bold text-lg flex items-center justify-center gap-2 hover:scale-[1.02] transition-all shadow-lg"
            >
              <span>{t('commonButtons.joinAsAgent')}</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
            <TrackedWhatsAppLink
              app="bigo"
              source="bigo_hero"
              message={whatsappMessage}
              className="px-8 py-4 rounded-full border-2 border-[#25D366]/60 bg-[#25D366]/10 text-[#128C7E] dark:text-[#4ade80] font-bold text-lg flex items-center justify-center gap-2 hover:bg-[#25D366]/20 transition-colors"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              <span>{t('commonButtons.whatsappChat')}</span>
            </TrackedWhatsAppLink>
          </div>
        </div>

        <div className="lg:col-span-5 glass-card p-8 rounded-3xl border border-outline-variant/30">
          <h2 className="font-bold text-xl text-on-surface dark:text-white mb-6">
            {isHindi ? 'Bigo Live एजेंसी के मुख्य लाभ' : 'Bigo Live Agency Key Advantages'}
          </h2>
          <ul className="space-y-4">
            {(isHindi
              ? [
                  'आधिकारिक मासिक होस्ट कॉन्ट्रैक्ट के लिए गाइडेड ऑडिशन तैयारी',
                  'Family ID सदस्यता और संगठित PK बैटल मैचमेकिंग',
                  'मानक 210 Beans = $1 USD रूपांतरण पारदर्शिता',
                  'लाइटिंग, ऑडियो और दर्शक रिटेंशन पर 1-ऑन-1 कोचिंग',
                  'शून्य ऑडिशन फीस, कोई शुरुआती लागत नहीं, 24/7 WhatsApp सहायता',
                ]
              : [
                  'Guided audition prep for official monthly host contracts',
                  'Family ID membership & organized PK battle matchmaking',
                  'Standard 210 Beans = $1 USD platform conversion transparency',
                  '1-on-1 stream coaching on lighting, audio, and room retention',
                  'Zero audition fees, zero upfront costs, 24/7 WhatsApp help',
                ]
            ).map((feat, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-on-surface-variant">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
