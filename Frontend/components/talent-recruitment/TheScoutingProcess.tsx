'use client';

import { Icon } from '@/components/ui/Icon';
import { ScoutingProcessStep } from '@/types/talent-recruitment';
import { useI18n } from '@/lib/i18n';

const HI_STEPS: ScoutingProcessStep[] = [
  {
    id: 'step-1',
    number: '01',
    title: 'आवेदन करें',
    description: 'त्वरित फॉर्म भरें और अपना नाम, शहर, WhatsApp नंबर और पसंदीदा ऐप चुनें।',
    icon: 'radar',
    color: 'primary',
  },
  {
    id: 'step-2',
    number: '02',
    title: 'प्रोफ़ाइल समीक्षा और मिलान',
    description: 'हमारी टीम आपकी क्षमता और शैली के अनुसार सबसे उपयुक्त प्लेटफॉर्म और एजेंसी कोड तय करती है।',
    icon: 'strategy',
    color: 'secondary',
  },
  {
    id: 'step-3',
    number: '03',
    title: 'ऑनबोर्डिंग और स्ट्रीमिंग',
    description: 'आधिकारिक एजेंसी कोड प्राप्त करें, 24/7 सहायता के साथ जुड़ें और साप्ताहिक कमाई शुरू करें।',
    icon: 'rocket_launch',
    color: 'tertiary',
  },
];

export function ScoutingProcess({ steps }: { steps: ScoutingProcessStep[] }) {
  const { isHindi } = useI18n();
  const activeSteps = isHindi ? HI_STEPS : steps;

  return (
    <section className="py-section px-6 md:px-12 bg-surface-container-low dark:bg-[#0B0114] pb-[80px] pt-[80px]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 max-w-3xl mx-auto space-y-stack-md reveal-on-scroll">
          <h2 className="font-display-lg text-4xl text-on-surface dark:text-white mb-4">
            {isHindi ? 'टैलेंट चयन प्रक्रिया' : 'The Scouting Process'}
          </h2>
          <p className="font-body-lg text-lg text-on-surface-variant dark:text-[#CBD5E1] max-w-2xl mx-auto leading-relaxed">
            {isHindi
              ? 'सरल 3-चरणीय प्रक्रिया जो नए क्रिएटर्स और एजेंट्स को सही मार्गदर्शन के साथ जल्दी तैयार करती है।'
              : 'Our 3-step onboarding system ensures new creators and agents receive verified training and platform placement cleanly.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter relative">
          {activeSteps.map((step, index) => {
            const borderClass =
              step.color === 'secondary'
                ? 'border-secondary'
                : step.color === 'tertiary'
                ? 'border-tertiary'
                : 'border-primary';
            const bgClass =
              step.color === 'secondary'
                ? 'bg-secondary-container/10 text-secondary'
                : step.color === 'tertiary'
                ? 'bg-tertiary-container/10 text-tertiary'
                : 'bg-primary-container/10 text-primary';
            const textClass =
              step.color === 'secondary'
                ? 'text-secondary'
                : step.color === 'tertiary'
                ? 'text-tertiary'
                : 'text-primary';

            return (
              <div
                key={step.id}
                className={`relative overflow-hidden p-stack-lg rounded-[32px] border ${borderClass} border-opacity-30 reveal-on-scroll bg-white/90 dark:bg-[#1F0233]/80 backdrop-blur-xl`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className={`w-16 h-16 rounded-2xl ${bgClass} flex items-center justify-center mb-8`}>
                  <Icon name={step.icon} className="w-9 h-9" />
                </div>
                <div className={`${textClass} font-bold text-headline-lg mb-2 opacity-60`}>{step.number}</div>
                <h3 className="font-bold text-2xl mb-4 text-on-surface dark:text-white">{step.title}</h3>
                <p className="font-body-lg text-on-surface-variant dark:text-[#CBD5E1] leading-relaxed">{step.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
