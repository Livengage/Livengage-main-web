'use client';

import { BenefitCard } from './BenefitCard';
import { useI18n } from '@/lib/i18n';

const EN_BENEFITS = [
  {
    layoutVariant: 'featured-top' as const,
    title: 'Zero Startup Costs',
    description:
      'Start streaming immediately without any upfront fees, deposits, or hidden charges.',
  },
  {
    layoutVariant: 'standard' as const,
    icon: 'public',
    iconColorClass: 'text-primary',
    title: 'Global Audience Reach',
    description:
      'Connect with active audiences across India and 50+ countries to grow your fanbase.',
  },
  {
    layoutVariant: 'standard' as const,
    icon: 'schedule',
    iconColorClass: 'text-secondary',
    title: 'Flexible Schedule',
    description:
      'Stream from home on your own hours — ideal for both full-time and part-time creators.',
  },
  {
    layoutVariant: 'featured-bottom' as const,
    icon: 'support_agent',
    title: 'Dedicated 1-on-1 Mentorship',
    description:
      'Get guided onboarding from experienced managers covering lighting, stream framing, and safe hosting.',
  },
];

const HI_BENEFITS = [
  {
    layoutVariant: 'featured-top' as const,
    title: 'शून्य शुरुआती लागत',
    description:
      'बिना किसी रजिस्ट्रेशन फीस, डिपॉजिट या छिपे हुए शुल्क के तुरंत लाइव स्ट्रीमिंग शुरू करें।',
  },
  {
    layoutVariant: 'standard' as const,
    icon: 'public',
    iconColorClass: 'text-primary',
    title: 'वैश्विक दर्शकों तक पहुंच',
    description:
      'भारत और 50+ देशों के सक्रिय दर्शकों से जुड़ें और अपना मजबूत फैनबेस बनाएं।',
  },
  {
    layoutVariant: 'standard' as const,
    icon: 'schedule',
    iconColorClass: 'text-secondary',
    title: 'लचीला समय',
    description:
      'घर बैठे अपनी सुविधा के समय पर स्ट्रीम करें — पार्ट-टाइम और फुल-टाइम दोनों के लिए उपयुक्त।',
  },
  {
    layoutVariant: 'featured-bottom' as const,
    icon: 'support_agent',
    title: 'समर्पित 1-ऑन-1 मार्गदर्शन',
    description:
      'अनुभवी मैनेजर्स से लाइटिंग, कैमरा सेटअप और सुरक्षित लाइव स्ट्रीमिंग के लिए निरंतर सहायता पाएं।',
  },
];

export function BenefitsSection({ data: _data }: { data?: unknown }) {
  const { isHindi } = useI18n();
  const items = isHindi ? HI_BENEFITS : EN_BENEFITS;

  return (
    <section className="py-section bg-surface-container-lowest pb-[80px] pt-[80px]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {items.map((benefit, idx) => (
            <BenefitCard key={idx} {...benefit} />
          ))}
        </div>
      </div>
    </section>
  );
}
