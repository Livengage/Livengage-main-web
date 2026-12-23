'use client';

import { Icon } from '@/components/ui/Icon';
import { StrategicAnalyticsContent } from '@/types/growth-strategy';
import { useI18n } from '@/lib/i18n';

const HI_FEATURES = [
  {
    title: 'प्रदर्शन और जुड़ाव समीक्षा',
    description:
      'हम आपके लाइव स्ट्रीम्स की 1-ऑन-1 समीक्षा करते हैं। जानें कि दर्शकों का समय कैसे बढ़ाएं, PK बैटल्स कैसे खेलें और दैनिक लक्ष्य कैसे पूरे करें।',
    icon: 'analytics',
    colorClass: 'primary',
  },
  {
    title: 'एल्गोरिदम और ऐप रणनीति',
    description:
      'हम आपको नवीनतम ऐप एल्गोरिदम, आधिकारिक इवेंट्स और नियमित दर्शकों से जुड़ने की सही रणनीतियों से अपडेट रखते हैं।',
    icon: 'monitoring',
    colorClass: 'tertiary',
  },
];

export function StrategicAnalytics({
  heading,
  description,
  features,
}: StrategicAnalyticsContent) {
  const { isHindi } = useI18n();
  const activeFeatures = isHindi ? HI_FEATURES : features;

  return (
    <section className="py-section pt-[80px] pb-[80px]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-section reveal-on-scroll">
          <h2 className="font-headline-xl text-headline-xl text-primary dark:text-white font-bold">
            {isHindi ? 'हमारी सिद्ध विकास रणनीति' : heading}
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant dark:text-white/75 max-w-2xl mx-auto mt-stack-sm pb-[40px]">
            {isHindi
              ? 'हम केवल भर्ती नहीं करते; हम Chill Chat, Vone App, Livestream और Niki Live पर आगे बढ़ने के लिए निरंतर मार्गदर्शन और सहायता देते हैं।'
              : description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
          <div className="md:col-span-5 reveal-on-scroll">
            <div className="space-y-stack-md">
              {activeFeatures.map((feature, index) => (
                <div key={index} className="flex items-start gap-stack-sm">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                      feature.colorClass === 'primary'
                        ? 'bg-primary-fixed text-primary'
                        : 'bg-tertiary-fixed text-tertiary'
                    }`}
                  >
                    <Icon name={feature.icon} className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-headline-lg text-body-lg font-bold text-on-surface dark:text-white">
                      {feature.title}
                    </h3>
                    <p className="text-on-surface-variant dark:text-white/75">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-7 mt-12 md:mt-0 reveal-on-scroll">
            <div className="bg-surface-container/50 dark:bg-surface-container/10 border border-outline-variant/30 dark:border-white/10 backdrop-blur-md rounded-[18px] p-8 aspect-video relative overflow-hidden flex items-center justify-center">
              <div className="absolute top-4 left-4 p-3 bg-primary/10 rounded-lg border border-primary/20 backdrop-blur-md">
                <div className="text-[10px] text-primary font-bold uppercase tracking-widest">
                  {isHindi ? 'सक्रिय क्रिएटर्स' : 'Active Creators'}
                </div>
                <div className="text-xl font-mono font-bold text-on-surface dark:text-white">6,500+</div>
              </div>

              <div className="absolute bottom-4 right-4 p-3 bg-secondary/10 rounded-lg border border-secondary/20 backdrop-blur-md">
                <div className="text-[10px] text-secondary font-bold uppercase tracking-widest">
                  {isHindi ? 'वैश्विक ऐप्स' : 'Partner Apps'}
                </div>
                <div className="text-xl font-mono font-bold text-on-surface dark:text-white">
                  {isHindi ? '6+ प्रमुख ऐप्स' : '6+ Top Tier'}
                </div>
              </div>

              <div className="w-32 h-32 rounded-full border-4 border-primary/20 flex items-center justify-center relative">
                <div className="w-24 h-24 rounded-full border border-tertiary/40 animate-[spin_10s_linear_infinite]" />
                <div className="absolute inset-0 rounded-full border border-secondary/30 animate-[spin_15s_linear_infinite_reverse]" />
                <Icon name="radar" className="w-9 h-9 text-primary/50 absolute" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
