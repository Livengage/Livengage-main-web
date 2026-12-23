'use client';

import { FeatureCard } from './FeatureCard';
import { useI18n } from '@/lib/i18n';

interface RequirementItem {
  id?: number;
  icon?: string;
  iconColorClass?: string;
  iconBgClass?: string;
  title?: string;
  description?: string;
}

interface RequirementsSectionProps {
  data?: {
    items?: RequirementItem[];
  };
}

const EN_REQUIREMENTS: RequirementItem[] = [
  {
    icon: 'record_voice_over',
    iconColorClass: 'text-primary',
    iconBgClass: 'bg-primary/10',
    title: 'Engaging Communicators',
    description:
      'People who enjoy conversation, storytelling, and connecting warmly with live viewers.',
  },
  {
    icon: 'auto_awesome',
    iconColorClass: 'text-secondary',
    iconBgClass: 'bg-secondary/10',
    title: 'Performers & Artists',
    description:
      'Singers, dancers, comedians, and musicians looking for a global mobile stage.',
  },
  {
    icon: 'face_5',
    iconColorClass: 'text-tertiary',
    iconBgClass: 'bg-tertiary/10',
    title: 'Driven Creators (18+)',
    description:
      'Creators with a smartphone, stable 4G/Wi-Fi, and verified KYC ready to stream consistently.',
  },
];

const HI_REQUIREMENTS: RequirementItem[] = [
  {
    icon: 'record_voice_over',
    iconColorClass: 'text-primary',
    iconBgClass: 'bg-primary/10',
    title: 'प्रभावशाली संवाद कौशल',
    description:
      'वे लोग जिन्हें बातचीत करना, कहानियां सुनाना और लाइव दर्शकों से जुड़ना पसंद है।',
  },
  {
    icon: 'auto_awesome',
    iconColorClass: 'text-secondary',
    iconBgClass: 'bg-secondary/10',
    title: 'कलाकार और परफॉर्मर',
    description:
      'गायक, डांसर, कॉमेडियन और संगीतकार जो अपनी कला दिखाने के लिए एक बड़ा मंच चाहते हैं।',
  },
  {
    icon: 'face_5',
    iconColorClass: 'text-tertiary',
    iconBgClass: 'bg-tertiary/10',
    title: 'नियमित क्रिएटर्स (18+)',
    description:
      'स्मार्टफोन, स्थिर इंटरनेट और वैध KYC के साथ नियमित लाइव स्ट्रीमिंग करने के इच्छुक क्रिएटर्स।',
  },
];

export function RequirementsSection({ data: _data }: RequirementsSectionProps) {
  const { isHindi, dict } = useI18n();
  const items = isHindi ? HI_REQUIREMENTS : EN_REQUIREMENTS;

  return (
    <section className="py-section bg-surface pt-[80px] pb-[80px]" id="requirements">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16 reveal-on-scroll">
          <h2 className="font-headline-xl text-headline-xl text-on-surface mb-stack-md">
            {dict.becomeHost.reqHeading}
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
            {dict.becomeHost.reqSub}
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {items.map((req, idx) => (
            <FeatureCard key={idx} {...req} />
          ))}
        </div>
      </div>
    </section>
  );
}
