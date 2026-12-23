'use client';

import { Icon } from '@/components/ui/Icon';
import { RevenueArchitectureContent } from '@/types/growth-strategy';
import { useI18n } from '@/lib/i18n';

const HI_STEPS = [
  {
    title: 'सही प्लेटफॉर्म चयन',
    description:
      'हम आपकी सामग्री शैली और दर्शकों के आधार पर आपको सही ऐप (Vone, Chill Chat, Livestream, Niki Live) से जोड़ते हैं।',
  },
  {
    title: 'दर्शक और फैनबेस विकास',
    description:
      'समर्पित मेंटर्स आपको ऐप एल्गोरिदम की बारीकियां सिखाते हैं ताकि पहुंच और जुड़ाव बढ़े।',
  },
  {
    title: 'अपनी एजेंसी बनाएं',
    description:
      'आगे बढ़ने के लिए तैयार हैं? हम एजेंट्स को होस्ट्स जोड़ने और साप्ताहिक कमीशन कमाने के लिए पूरे टूल्स देते हैं।',
  },
];

export function RevenueArchitecture({
  timelineSteps,
  heading,
  description,
  stat1Value,
  stat1Label,
  stat2Value,
  stat2Label,
}: RevenueArchitectureContent) {
  const { isHindi } = useI18n();
  const steps = isHindi ? HI_STEPS : timelineSteps;

  return (
    <section className="py-section relative overflow-hidden pt-[80px] pb-[80px]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-section reveal-on-scroll">
          <h2 className="font-headline-xl text-headline-xl text-primary dark:text-white font-bold">
            {isHindi ? 'अपनी कमाई और एजेंसी को बढ़ाएं' : heading}
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant dark:text-white/75 max-w-2xl mx-auto mt-stack-sm pb-[40px]">
            {isHindi
              ? 'नए स्ट्रीमर से लेकर एक सफल एजेंसी लीडर बनने तक, हम पारदर्शी डिजिटल विकास का स्पष्ट रोडमैप देते हैं।'
              : description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter items-center">
          <div className="relative reveal-on-scroll">
            <div className="space-y-section">
              {steps.map((step, index) => (
                <div key={index} className="relative pl-12 reveal-on-scroll">
                  <div className="absolute -left-2 top-0 w-5 h-5 rounded-full bg-gradient-to-br from-primary to-tertiary border-4 border-white" />
                  <h3 className="font-headline-lg text-headline-lg text-primary dark:text-white mb-2 font-bold">
                    {step.title}
                  </h3>
                  <p className="text-on-surface-variant dark:text-white/75 max-w-sm">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal-on-scroll">
            <div className="bg-surface-container/30 dark:bg-surface-container/10 border border-outline-variant/30 dark:border-white/10 backdrop-blur-md rounded-[18px] p-10 shadow-lg">
              <div className="grid grid-cols-2 gap-stack-lg">
                <div>
                  <div className="font-display-lg text-[48px] font-bold text-primary">{stat1Value}</div>
                  <div className="font-label-md text-label-md text-on-surface-variant dark:text-white/60 uppercase tracking-widest mt-1">
                    {isHindi ? 'एजेंट कमीशन' : stat1Label}
                  </div>
                </div>
                <div>
                  <div className="font-display-lg text-[48px] font-bold text-secondary">{stat2Value}</div>
                  <div className="font-label-md text-label-md text-on-surface-variant dark:text-white/60 uppercase tracking-widest mt-1">
                    {isHindi ? 'विशेषज्ञ सहायता' : stat2Label}
                  </div>
                </div>
              </div>

              <div className="mt-stack-lg p-6 bg-surface-container/50 dark:bg-white/5 rounded-xl border border-outline-variant/30 dark:border-white/10">
                <div className="flex items-center gap-4">
                  <Icon name="monitoring" className="text-primary w-9 h-9" />
                  <div>
                    <div className="font-bold text-on-surface dark:text-white">
                      {isHindi ? 'वैश्विक नेटवर्क ट्रैकिंग' : 'Global Network Tracking'}
                    </div>
                    <p className="text-sm text-on-surface-variant dark:text-white/75">
                      {isHindi
                        ? 'अपने होस्ट्स और टीम की साप्ताहिक गतिविधि की तुरंत निगरानी करें।'
                        : 'Monitor your hosts, team hours, and weekly settlements transparently.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
