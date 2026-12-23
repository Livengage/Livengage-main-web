'use client';

import Link from 'next/link';
import { Lock } from 'lucide-react';
import { EcosystemCTAContent } from '@/types/agent-ecosystem';
import { useI18n } from '@/lib/i18n';

export function EcosystemCTA(_props: EcosystemCTAContent) {
  const { dict } = useI18n();
  const eco = dict.agent.ecosystem;

  return (
    <section className="py-[80px] bg-background dark:bg-transparent relative overflow-hidden reveal-on-scroll">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="relative bg-surface border border-outline-variant dark:bg-surface-container-lowest dark:glass-card dark:border-none rounded-[40px] overflow-hidden px-8 py-16 md:px-16 md:py-24 text-center shadow-xl dark:shadow-2xl glowing-border group transform-gpu">
          <div className="relative z-10 max-w-5xl mx-auto">
            <h2 className="font-display-lg text-4xl md:text-7xl text-on-surface dark:text-white mb-10 leading-tight">
              {eco.ctaTitle}
            </h2>
            <p className="font-body-lg text-on-surface-variant dark:text-[#CBD5E1] text-xl mb-16 max-w-2xl mx-auto leading-relaxed">
              {eco.ctaDesc}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
              <Link
                href="/become-an-agent#apply"
                className="cursor-pointer btn-gradient text-white px-12 py-6 rounded-full font-black text-lg hover:shadow-lg hover:scale-105 transition-all"
              >
                {eco.ctaBtn}
              </Link>
            </div>
            <p className="mt-12 text-sm text-on-surface-variant dark:text-[#CBD5E1] flex items-center justify-center gap-2 italic">
              <Lock className="w-4 h-4" aria-hidden="true" />
              <span>{eco.ctaFooter}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
