'use client';

import React from 'react';
import { ClipboardCheck, MessageCircle, KeyRound, Users, Wallet } from 'lucide-react';
import { useI18n } from '@/lib/i18n';

const STEP_ICONS = [ClipboardCheck, MessageCircle, KeyRound, Users, Wallet];

export function HowItWorksSection() {
  const { dict } = useI18n();
  const steps = dict.home.howItWorksSteps;

  return (
    <section className="py-20 px-6 md:px-12 bg-surface dark:bg-[#0B0114]" id="how-it-works">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase font-bold text-primary dark:text-[#D2BBFF] tracking-widest px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 inline-block mb-3">
            {dict.home.howItWorksBadge}
          </span>
          <h2 className="font-display-md text-3xl md:text-5xl font-black text-on-surface dark:text-white mb-4">
            {dict.home.howItWorksHeading}
          </h2>
          <p className="text-base md:text-lg text-on-surface-variant dark:text-[#E2E8F0] leading-relaxed">
            {dict.home.howItWorksSub}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {steps.map((item, idx) => {
            const StepIcon = STEP_ICONS[idx % STEP_ICONS.length];
            return (
              <div
                key={item.step}
                className="relative glass-card p-6 rounded-3xl border border-outline-variant/30 dark:border-white/10 hover:border-primary/40 transition-all flex flex-col gap-3"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-primary/10 dark:bg-primary/20 text-primary dark:text-[#D2BBFF] flex items-center justify-center">
                    <StepIcon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-2xl font-black text-primary/30 dark:text-white/25">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-bold text-xl text-on-surface dark:text-white">
                  {item.title}
                </h3>
                <p className="text-base text-on-surface-variant dark:text-[#E2E8F0] leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
