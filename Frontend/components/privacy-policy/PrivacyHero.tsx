'use client';

import { PrivacyHeroContent } from '@/types/privacy-policy';
import { useI18n } from '@/lib/i18n';

export function PrivacyHero(_props: PrivacyHeroContent) {
  const { dict } = useI18n();
  const pp = dict.privacyPolicy;

  return (
    <header className="max-w-7xl mx-auto px-6 md:px-12 pt-[100px] reveal-on-scroll">
      <div className="max-w-4xl">
        <p className="font-label-md text-label-md text-primary mb-stack-md">{pp.badge}</p>
        <h1 className="font-headline-xl text-headline-xl text-on-surface mb-stack-lg">
          {pp.title}
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant pb-[40px]">
          <span className="font-semibold">{pp.lastUpdated}</span> {pp.description}
        </p>
      </div>
    </header>
  );
}
