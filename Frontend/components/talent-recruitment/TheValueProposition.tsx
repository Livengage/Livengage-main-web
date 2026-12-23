'use client';

import Image from 'next/image';
import { Headphones, Award, Brain } from 'lucide-react';
import { ValuePropositionContent } from '@/types/talent-recruitment';
import { SITE_STATS } from '@/constants/site-stats';
import { useI18n } from '@/lib/i18n';

export function ValueProposition({
  heading,
  description,
  brandDealsImageUrl,
  brandDealsImageAlt,
}: ValuePropositionContent) {
  const { isHindi } = useI18n();

  return (
    <section className="py-section px-6 md:px-12 bg-white dark:bg-[#1F0233] overflow-hidden pb-[80px] pt-[80px]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter relative">
          <div className="md:col-span-8 flex flex-col justify-center mb-12 md:mb-0 reveal-on-scroll">
            <h2 className="font-display-lg text-4xl mb-6 text-on-surface dark:text-white">
              {isHindi ? 'हम किस प्रकार के क्रिएटर्स और एजेंट्स की तलाश कर रहे हैं' : heading}
            </h2>
            <p className="font-body-lg text-lg text-on-surface-variant dark:text-[#CBD5E1] max-w-2xl leading-relaxed">
              {isHindi
                ? 'हम संवाद में निपुण लोगों, कलाकारों, कंटेंट क्रिएटर्स और महत्वाकांक्षी एजेंट्स को जोड़ते हैं जो नियमित आय के साथ आगे बढ़ना चाहते हैं।'
                : description}
            </p>
          </div>

          <div className="md:col-span-6 lg:col-span-4">
            <div className="p-10 h-full flex flex-col gap-8 rounded-[40px] bg-white/70 dark:bg-[#0B0114]/80 border border-outline-variant/30 dark:border-white/10 shadow-xl">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                <Headphones className="w-8 h-8" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-bold text-2xl mb-4 text-on-surface dark:text-white">
                  {isHindi ? 'सीधी सहायता' : 'Direct Support'}
                </h3>
                <p className="font-body-lg text-on-surface-variant dark:text-[#CBD5E1] leading-relaxed">
                  {isHindi
                    ? 'तकनीकी समाधान से लेकर क्रिएटिव कोचिंग तक, 24/7 समर्पित मैनेजर सहायता।'
                    : 'Personal agency coordinator support 24/7 for technical help and creator growth.'}
                </p>
              </div>
            </div>
          </div>

          <div className="md:col-span-6 lg:col-span-8">
            <div className="p-10 h-full flex flex-col md:flex-row gap-10 items-center rounded-[40px] bg-white/70 dark:bg-[#0B0114]/80 border border-outline-variant/30 dark:border-white/10 shadow-xl">
              <div className="w-full md:w-1/2">
                <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary mb-8">
                  <Award className="w-8 h-8" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-2xl mb-4 text-on-surface dark:text-white">
                  {isHindi ? 'प्लेटफॉर्म विकास और पेआउट' : 'Platform Growth & Monetization'}
                </h3>
                <p className="font-body-lg text-on-surface-variant dark:text-[#CBD5E1] leading-relaxed">
                  {isHindi
                    ? 'Chill Chat (Chamet), Vone App, Livestream और Niki Live पर आधिकारिक एजेंसी कोड, PK इवेंट्स और साप्ताहिक UPI/बैंक पेआउट।'
                    : 'Official contracts on Chill Chat (Chamet), Vone, and Niki Live with verified weekly UPI/bank payouts.'}
                </p>
              </div>
              <div className="w-full md:w-1/2 rounded-3xl overflow-hidden aspect-video shadow-inner relative border border-outline-variant/30 dark:border-white/5">
                <Image
                  src={brandDealsImageUrl}
                  alt={brandDealsImageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
            </div>
          </div>

          <div className="md:col-span-12 lg:col-span-5">
            <div className="p-12 h-full flex flex-col justify-center items-center text-center rounded-[40px] bg-gradient-to-br from-primary to-secondary text-white shadow-2xl">
              <div className="text-6xl md:text-7xl font-display-lg mb-2">{SITE_STATS.creators}</div>
              <div className="font-bold text-xl opacity-90">
                {isHindi ? 'सक्रिय क्रिएटर्स नेटवर्क' : 'Active Creators Worldwide'}
              </div>
              <div className="mt-8 pt-8 border-t border-white/30 w-full">
                <p className="font-body-md opacity-85">
                  {isHindi
                    ? `${SITE_STATS.countries} देशों और ${SITE_STATS.partnerPlatforms} वेरिफाइड प्लेटफॉर्म्स पर सक्रिय स्ट्रीमिंग।`
                    : `Streaming across ${SITE_STATS.countries} countries on ${SITE_STATS.partnerPlatforms} verified live platforms.`}
                </p>
              </div>
            </div>
          </div>

          <div className="md:col-span-12 lg:col-span-7">
            <div className="p-10 h-full flex flex-col gap-8 rounded-[40px] bg-white/70 dark:bg-[#0B0114]/80 border border-outline-variant/30 dark:border-white/10 shadow-xl">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-2xl bg-teal-500/10 flex items-center justify-center text-teal-500">
                  <Brain className="w-8 h-8" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-bold text-2xl text-on-surface dark:text-white">
                    {isHindi ? 'क्रिएटर अकादमी और स्ट्रीम कोचिंग' : 'Creator Academy & Stream Coaching'}
                  </h3>
                  <p className="text-sm text-on-surface-variant dark:text-[#CBD5E1]">
                    {isHindi
                      ? 'दर्शक जुड़ाव, लाइटिंग, ऑडियो सेटअप और PK रणनीति का व्यावहारिक प्रशिक्षण।'
                      : 'Mastering viewer retention, lighting, audio setups, and engagement.'}
                  </p>
                </div>
              </div>
              <p className="font-body-lg text-on-surface-variant dark:text-[#CBD5E1] leading-relaxed">
                {isHindi
                  ? 'हमारी ट्रेनिंग गाइड नए ब्रॉडकास्टर्स और एजेंट्स को एल्गोरिदम, PK बैटल्स और नियमित होस्ट सपोर्ट की पूरी समझ देती है।'
                  : 'Our practical playbooks help broadcasters and agents optimize algorithm discovery and build steady community engagement.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
