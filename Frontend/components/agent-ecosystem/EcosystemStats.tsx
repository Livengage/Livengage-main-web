'use client';

import { EcosystemStat } from '@/types/agent-ecosystem';
import { useI18n } from '@/lib/i18n';

const HI_ECOSYSTEM_STATS: EcosystemStat[] = [
  { value: '0%', label: 'शुरुआती शुल्क' },
  { value: 'साप्ताहिक', label: 'वेरिफाइड पेआउट' },
  { value: '24/7', label: 'समर्पित सहायता' },
  { value: '6,500+', label: 'सक्रिय क्रिएटर्स' },
];

export function EcosystemStats({ stats }: { stats: EcosystemStat[] }) {
  const { isHindi } = useI18n();
  const displayStats = isHindi ? HI_ECOSYSTEM_STATS : stats;

  return (
    <section className="py-12 bg-surface-container border-y border-outline-variant/50 dark:bg-surface-container/30 dark:border-outline-variant/30 dark:backdrop-blur-md relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-wrap justify-between gap-12 text-center relative z-10">
        {displayStats.map((stat, index) => (
          <div key={index} className="reveal-on-scroll relative group flex-1 min-w-[150px]">
            <div className="font-display-lg text-5xl md:text-6xl mb-4 font-black text-primary drop-shadow-[0_0_10px_rgba(124,58,237,0.5)]">
              {stat.value}
            </div>
            <div className="font-bold uppercase tracking-[0.2em] text-sm text-on-surface-variant dark:text-[#CBD5E1]">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
