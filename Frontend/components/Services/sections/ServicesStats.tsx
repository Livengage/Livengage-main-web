'use client';

import { useI18n } from '@/lib/i18n';

const HI_STATS = [
  { value: '6,500+', label: 'सक्रिय क्रिएटर्स' },
  { value: '50+', label: 'देश' },
  { value: '6+', label: 'प्रमुख पार्टनर प्लेटफॉर्म्स' },
];

export function ServicesStats({ data }: { data?: any }) {
  const { isHindi } = useI18n();
  const stats = isHindi ? HI_STATS : data?.Stats || data?.stats || [];
  if (!stats.length) return null;

  return (
    <section className="py-[80px] border-t border-outline-variant/20 dark:border-[#3B0764]/30 dark:border-b">
      <div className="max-w-[1280px] mx-auto px-[32px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center dark:divide-y dark:md:divide-y-0 dark:md:divide-x dark:divide-[#3B0764]/50">
          {stats.map((stat: any, index: number) => (
            <div key={stat.id || index} className="dark:pt-8 dark:md:pt-0">
              <div className="text-6xl font-extrabold text-primary mb-2">{stat.value}</div>
              <div className="text-sm font-bold text-gray-600 dark:text-[#CBD5E1] uppercase tracking-widest">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
