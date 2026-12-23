'use client';

import Image from 'next/image';
import { Icon } from '@/components/ui/Icon';
import { useI18n } from '@/lib/i18n';

export function EcosystemFeatures() {
  const { isHindi, dict } = useI18n();
  const eco = dict.agent.ecosystem;

  return (
    <section className="py-[120px] px-6 md:px-12 bg-[#F8FAFC] dark:bg-[#0B0114] relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px] -translate-y-1/2 pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[150px] -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20 reveal-on-scroll">
          <span className="inline-block px-4 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-4">
            {isHindi ? 'सब-एजेंसी इंफ्रास्ट्रक्चर' : 'Sub-Agency Infrastructure'}
          </span>
          <h2 className="font-display-lg text-4xl md:text-5xl font-black text-on-surface dark:text-white mb-6">
            {eco.featuresHeading}
          </h2>
          <p className="font-body-lg text-lg text-on-surface-variant dark:text-[#CBD5E1] leading-relaxed">
            {eco.featuresSub}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 relative">
          <div className="md:col-span-8 relative z-10 glass-card p-10 flex flex-col justify-between rounded-[40px] bg-white/70 dark:bg-[#1F0233]/80 backdrop-blur-3xl border border-white dark:border-white/10 shadow-2xl dark:shadow-[0_0_50px_rgba(124,58,237,0.15)] overflow-hidden transition-all duration-500 hover:-translate-y-2 group reveal-on-scroll">
            <div className="relative z-10">
              <Icon
                name="dashboard"
                className="w-12 h-12 text-primary mb-6 drop-shadow-[0_0_10px_rgba(124,58,237,0.5)]"
                aria-hidden="true"
              />
              <h3 className="font-bold text-2xl mb-4 text-on-surface dark:text-white">
                {eco.features[0]?.title}
              </h3>
              <p className="font-body-lg text-on-surface-variant dark:text-[#E2E8F0] max-w-md leading-relaxed">
                {eco.features[0]?.desc}
              </p>
            </div>
            <div className="mt-10 bg-surface-container-highest dark:bg-black/50 rounded-3xl overflow-hidden h-48 border border-outline-variant/30 dark:border-white/5 relative z-10">
              <Image
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop"
                alt="Livengage agency analytics dashboard"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700 opacity-80"
                sizes="(max-width: 768px) 100vw, 66vw"
              />
            </div>
          </div>

          <div className="md:col-span-4 relative z-10 glass-card p-10 flex flex-col rounded-[40px] bg-white/70 dark:bg-[#1F0233]/80 backdrop-blur-3xl border border-white dark:border-white/10 shadow-2xl dark:shadow-[0_0_50px_rgba(218,38,118,0.15)] overflow-hidden transition-all duration-500 hover:-translate-y-2 group reveal-on-scroll">
            <div className="relative z-10 h-full flex flex-col">
              <Icon
                name="analytics"
                className="w-12 h-12 text-secondary mb-6 drop-shadow-[0_0_10px_rgba(218,38,118,0.5)]"
                aria-hidden="true"
              />
              <h3 className="font-bold text-2xl mb-4 text-on-surface dark:text-white">
                {isHindi ? 'रियल-टाइम एनालिटिक्स' : 'Real-time Analytics'}
              </h3>
              <p className="font-body-lg text-on-surface-variant dark:text-[#E2E8F0] leading-relaxed">
                {isHindi
                  ? 'होस्ट सक्रियता, स्ट्रीमिंग घंटे और टीम कमीशन की लाइव रिपोर्टिंग।'
                  : 'Live reporting on audience engagement, active streaming hours, and team performance.'}
              </p>
              <div className="mt-auto pt-10">
                <div className="space-y-4">
                  <div className="h-2 w-full bg-surface-container dark:bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-[85%] rounded-full" />
                  </div>
                  <div className="h-2 w-full bg-surface-container dark:bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-secondary w-[62%] rounded-full" />
                  </div>
                  <div className="h-2 w-full bg-surface-container dark:bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-tertiary w-[94%] rounded-full" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-5 relative z-10 glass-card p-10 flex flex-col rounded-[40px] bg-white/70 dark:bg-[#1F0233]/80 backdrop-blur-3xl border border-white dark:border-white/10 shadow-2xl dark:shadow-[0_0_50px_rgba(20,184,166,0.15)] overflow-hidden transition-all duration-500 hover:-translate-y-2 group reveal-on-scroll">
            <div className="relative z-10">
              <Icon
                name="account_balance_wallet"
                className="w-12 h-12 text-tertiary mb-6 drop-shadow-[0_0_10px_rgba(20,184,166,0.5)]"
                aria-hidden="true"
              />
              <h3 className="font-bold text-2xl mb-4 text-on-surface dark:text-white">
                {eco.features[1]?.title}
              </h3>
              <p className="font-body-lg text-on-surface-variant dark:text-[#E2E8F0] leading-relaxed">
                {eco.features[1]?.desc}
              </p>
            </div>
          </div>

          <div className="md:col-span-7 relative z-10 p-10 flex flex-col justify-center rounded-[40px] bg-gradient-to-br from-primary to-secondary text-white shadow-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2 group reveal-on-scroll border border-white/20">
            <div className="relative z-10">
              <Icon
                name="support_agent"
                className="w-12 h-12 text-white mb-6 drop-shadow-md"
                aria-hidden="true"
              />
              <h3 className="font-display-lg text-3xl md:text-4xl mb-4">
                {eco.features[2]?.title}
              </h3>
              <p className="font-body-lg opacity-90 max-w-md leading-relaxed">
                {eco.features[2]?.desc}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
