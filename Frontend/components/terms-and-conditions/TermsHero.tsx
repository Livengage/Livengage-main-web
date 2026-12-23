'use client';

import { TermsHeroContent } from '@/types/terms-and-conditions';
import { useI18n } from '@/lib/i18n';

export function TermsHero(_props: TermsHeroContent) {
  const { dict } = useI18n();
  const tc = dict.termsAndConditions;

  return (
    <header className="max-w-7xl mx-auto px-6 md:px-12 pt-[100px] reveal-on-scroll">
      <div className="max-w-4xl">
        <h1 className="font-headline-xl text-headline-xl text-on-surface mb-stack-lg">
          {tc.title}
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant pb-[40px]">
          {tc.description}
        </p>
      </div>
    </header>
  );
}
