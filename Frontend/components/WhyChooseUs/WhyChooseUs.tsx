'use client';

import React from 'react';
import { ShieldCheck, Headphones, Globe } from 'lucide-react';
import { useI18n } from '@/lib/i18n';

interface Props {
  data?: any;
}

export function WhyChooseUs({ data: _data }: Props) {
  const { dict } = useI18n();
  const h = dict.home;

  return (
    <section className="py-[80px] bg-surface-container-lowest mesh-gradient dark:!bg-none dark:bg-transparent relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Large Focus Cell */}
          <div className="md:col-span-8 glass-card p-12 rounded-xl min-h-[400px] relative overflow-hidden group reveal-on-scroll dark:border-t dark:border-l dark:border-white/10">
            <div className="relative z-10 max-w-lg">
              <h2 className="font-display-md text-3xl md:text-4xl font-black mb-6 text-on-surface dark:text-white">
                {h.whyChooseHeading}
              </h2>
              <p className="text-on-surface-variant text-lg leading-relaxed mb-8">
                {h.whyChooseDescription}
              </p>
              <div className="flex flex-col md:flex-row gap-4 w-full">
                <div className="w-full md:w-auto text-center px-6 py-3 rounded-full bg-primary-container text-on-primary-container dark:text-white dark:border dark:border-primary-container/40 font-bold text-sm dark:bg-primary-container/20 dark:shadow-[0_0_10px_rgba(124,58,237,0.2)]">
                  {h.badge1}
                </div>
                <div className="w-full md:w-auto text-center px-6 py-3 rounded-full bg-secondary-container text-on-secondary-container dark:text-white dark:border dark:border-secondary-container/40 font-bold text-sm dark:bg-secondary-container/20 dark:shadow-[0_0_10px_rgba(218,38,118,0.2)]">
                  {h.badge2}
                </div>
              </div>
            </div>
            <div className="absolute bottom-[-10%] right-[-5%] w-80 h-80 bg-primary-container/40 dark:bg-primary-container/20 rounded-full blur-[60px] dark:blur-[80px] kinetic-shape"></div>
            <ShieldCheck
              className="absolute top-4 right-4 text-primary/10 dark:text-white/5 w-[150px] h-[150px] md:w-[250px] md:h-[250px] pointer-events-none"
              aria-hidden="true"
            />
          </div>

          {/* Tall Cell */}
          <div className="md:col-span-4 bg-surface-container-high border border-outline-variant dark:bg-transparent dark:glass-card dark:border-none p-12 rounded-xl flex flex-col justify-between text-on-surface dark:text-white reveal-on-scroll">
            <div>
              <h3 className="font-headline-lg text-2xl font-bold mb-6 italic text-primary dark:text-gradient">
                {h.cell2Heading}
              </h3>
              <p className="text-on-surface-variant leading-relaxed">
                {h.cell2Desc}
              </p>
            </div>
            <div className="mt-12">
              <p className="font-display-md text-6xl font-black mb-2 text-on-surface dark:text-white dark:drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                0
              </p>
              <p className="text-sm font-label-md uppercase tracking-widest text-on-surface-variant opacity-80">
                {h.cell2Label}
              </p>
            </div>
          </div>

          {/* Bottom Cells */}
          <div className="md:col-span-4 glass-card p-10 rounded-xl reveal-on-scroll group dark:hover:border-primary-container/50 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 dark:bg-primary/20 flex items-center justify-center text-primary dark:text-white mb-6 group-hover:scale-110 transition-transform">
              <Headphones className="w-7 h-7" aria-hidden="true" />
            </div>
            <p className="font-headline-lg text-xl font-bold mb-4 text-on-surface dark:text-white">
              {h.cell3Heading}
            </p>
            <p className="text-on-surface-variant text-sm leading-relaxed">{h.cell3Desc}</p>
          </div>

          <div className="md:col-span-4 glass-card p-10 rounded-xl reveal-on-scroll group dark:hover:border-primary-container/50 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-secondary/10 dark:bg-secondary/20 flex items-center justify-center text-secondary dark:text-white mb-6 group-hover:scale-110 transition-transform">
              <Globe className="w-7 h-7" aria-hidden="true" />
            </div>
            <p className="font-headline-lg text-xl font-bold mb-4 text-on-surface dark:text-white">
              {h.cell4Heading}
            </p>
            <p className="text-on-surface-variant text-sm leading-relaxed">{h.cell4Desc}</p>
          </div>

          <div className="md:col-span-4 btn-gradient dark:!bg-none dark:glass-card p-10 rounded-xl text-white reveal-on-scroll glowing-border relative overflow-hidden">
            <div className="hidden dark:block absolute inset-0 bg-gradient-to-br from-primary-container/20 to-secondary-container/20 opacity-50"></div>
            <div className="relative z-10">
              <h3 className="font-headline-lg text-xl font-bold mb-4">{h.cell5Heading}</h3>
              <p className="text-white/90 dark:text-on-surface-variant text-sm mb-8 leading-relaxed">
                {h.cell5Desc}
              </p>
              <div className="flex items-center gap-4">
                <div className="h-1 w-full bg-white/30 dark:bg-white/20 rounded-full">
                  <div className="h-full bg-white dark:bg-gradient-to-r dark:from-secondary-container dark:to-primary-container w-4/5 shadow-[0_0_10px_rgba(255,255,255,0.8)] dark:shadow-[0_0_10px_rgba(218,38,118,0.8)]"></div>
                </div>
                <span className="font-bold text-sm text-white shrink-0">
                  {h.cell5Progress}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
