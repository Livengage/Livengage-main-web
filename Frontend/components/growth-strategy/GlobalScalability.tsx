'use client';

import { Headphones, UserPlus, ShieldCheck } from 'lucide-react';
import { SITE_STATS } from '@/constants/site-stats';
import { useI18n } from '@/lib/i18n';

export function GlobalScalability() {
  const { isHindi } = useI18n();

  return (
    <section className="py-section relative z-10 transition-colors pt-[80px] pb-[80px]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-section reveal-on-scroll">
          <h2 className="font-headline-xl text-headline-xl text-primary dark:text-white font-bold">
            {isHindi ? 'होस्ट्स और एजेंसी पार्टनर्स का विस्तार' : 'Scaling Hosts & Agency Partners'}
          </h2>
          <p className="text-on-surface-variant dark:text-white/75 mt-stack-sm max-w-2xl mx-auto pb-[40px]">
            {isHindi
              ? `${SITE_STATS.countries} देशों में लाइव स्ट्रीमिंग क्रिएटर्स और एजेंसी मैनेजर्स को समर्पित संचालन सहायता और साप्ताहिक पेआउट सपोर्ट।`
              : `Empowering live streaming creators and agency managers across ${SITE_STATS.countries} countries with dedicated operational infrastructure and weekly earnings settlements.`}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 grid-rows-2 gap-gutter h-auto md:h-[600px]">
          <div className="md:col-span-2 md:row-span-1 bg-surface-container/50 dark:bg-surface-container/10 border border-outline-variant/30 dark:border-white/10 backdrop-blur-md rounded-[18px] p-stack-lg flex flex-col justify-end relative overflow-hidden group">
            <div className="relative z-10 bg-surface-container/80 dark:bg-black/40 p-6 rounded-xl backdrop-blur-md border border-outline-variant/30 dark:border-white/10 max-w-xl">
              <h3 className="font-headline-lg text-headline-lg text-primary dark:text-white font-bold">
                {isHindi ? 'वैश्विक क्रिएटर और एजेंसी ग्रोथ' : 'Global Creator & Agency Growth'}
              </h3>
              <p className="text-on-surface-variant dark:text-white/80 font-medium mt-2">
                {isHindi
                  ? 'भारत, दक्षिण-पूर्व एशिया और वैश्विक स्तर पर क्रिएटर्स और एजेंसी लीडर्स के लिए पारदर्शी प्लेटफॉर्म अवसर।'
                  : 'Verified live broadcasting, virtual gifting, and agency overrides connecting talent and agency leads in India and worldwide.'}
              </p>
            </div>
          </div>

          <div className="md:col-span-1 md:row-span-2 bg-gradient-to-br from-primary to-tertiary rounded-[18px] p-stack-lg flex flex-col justify-between text-on-primary">
            <div>
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center mb-stack-md text-white">
                <Headphones className="w-7 h-7" aria-hidden="true" />
              </div>
              <h3 className="font-headline-lg text-headline-lg">
                {isHindi ? '24/7 क्रिएटर और एजेंट सहायता' : '24/7 Creator & Agent Support'}
              </h3>
              <p className="opacity-85 mt-stack-sm">
                {isHindi
                  ? 'हमारी समर्पित टीम साल के 365 दिन लाइव स्ट्रीम ऑडिट, मार्गदर्शन और त्वरित सहायता प्रदान करती है।'
                  : 'Our dedicated talent operations team provides real-time guidance, stream audits, and dispute resolution year-round.'}
              </p>
            </div>
            <div className="space-y-stack-md mt-8">
              <div className="flex justify-between border-b border-white/20 pb-2">
                <span>{isHindi ? 'सक्रिय क्रिएटर्स' : 'Active Creators'}</span>
                <span className="font-bold">{SITE_STATS.creators}</span>
              </div>
              <div className="flex justify-between border-b border-white/20 pb-2">
                <span>{isHindi ? 'पार्टनर प्लेटफॉर्म्स' : 'Partner Platforms'}</span>
                <span className="font-bold">{SITE_STATS.partnerPlatforms}</span>
              </div>
              <div className="flex justify-between border-b border-white/20 pb-2">
                <span>{isHindi ? 'साप्ताहिक पेआउट' : 'Weekly Settlements'}</span>
                <span className="font-bold">{isHindi ? 'नियमित' : '100% on time'}</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-1 md:row-span-1 bg-surface-container/50 dark:bg-surface-container/10 border border-outline-variant/30 dark:border-white/10 backdrop-blur-md rounded-[18px] p-stack-lg">
            <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center mb-stack-md text-on-secondary-container">
              <UserPlus className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="font-headline-lg text-body-lg font-bold mb-2 text-on-surface dark:text-white">
              {isHindi ? 'तेज होस्ट और एजेंट ऑनबोर्डिंग' : 'Fast Host & Agent Onboarding'}
            </h3>
            <p className="text-on-surface-variant dark:text-white/75">
              {isHindi
                ? 'दुनिया भर के क्रिएटर्स और एजेंसी लीडर्स के लिए 24 घंटे के भीतर तेज ऑनबोर्डिंग सहायता।'
                : 'Streamlined onboarding and identity verification guidance within 24 hours.'}
            </p>
          </div>

          <div className="md:col-span-1 md:row-span-1 bg-surface-container/50 dark:bg-surface-container/10 border border-outline-variant/30 dark:border-white/10 backdrop-blur-md rounded-[18px] p-stack-lg">
            <div className="w-12 h-12 rounded-full bg-tertiary-container flex items-center justify-center mb-stack-md text-on-tertiary-container">
              <ShieldCheck className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="font-headline-lg text-body-lg font-bold mb-2 text-on-surface dark:text-white">
              {isHindi ? 'प्लेटफॉर्म नियम और सुरक्षा' : 'Platform Policy Compliance'}
            </h3>
            <p className="text-on-surface-variant dark:text-white/75">
              {isHindi
                ? 'Chill Chat, Vone और Niki Live पर सुरक्षित खाते और आधिकारिक एजेंसी अनुपालन सहायता।'
                : 'Authorized agency alignment on Chill Chat, Vone, and Niki Live keeping accounts secure.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
