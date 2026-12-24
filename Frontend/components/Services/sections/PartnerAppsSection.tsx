'use client';

import { PartnerAppTile } from './PartnerAppTile';
import { useI18n } from '@/lib/i18n';

export function PartnerAppsSection({ data }: { data?: any }) {
  const { isHindi, dict } = useI18n();
  const apps = data?.Apps || data?.apps || [];
  if (!apps.length) return null;

  const accents = ['primary', 'secondary', 'tertiary', 'outline'] as const;
  const tileDescriptions = dict.services.partnerTileDescriptions as Record<string, string>;

  const resolveTileDescription = (app: any): string => {
    const rawName = (app?.name || app?.title || app?.description || '').toLowerCase();
    if (isHindi) {
      if (rawName.includes('chamet') || rawName.includes('chill')) return tileDescriptions.chamet;
      if (rawName.includes('poppo') || rawName.includes('vone')) return tileDescriptions.poppo;
      if (rawName.includes('niki')) return tileDescriptions.niki;
      if (rawName.includes('bigo')) return tileDescriptions.bigo;
    }
    return app.title || app.description || '';
  };

  return (
    <section className="py-[80px] bg-white dark:bg-transparent" aria-labelledby="partner-apps-section-heading">
      <div className="max-w-[1280px] mx-auto px-[32px] text-center">
        <h2 id="partner-apps-section-heading" className="text-4xl font-extrabold text-on-surface dark:text-white mb-4">
          {dict.partnerApps.eliteHeading}
        </h2>
        <p className="text-lg text-on-surface-variant dark:text-[#CBD5E1] max-w-2xl mx-auto mb-16">
          {dict.partnerApps.eliteSub}
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {apps.map((app: any, index: number) => (
            <PartnerAppTile
              key={app.id || index}
              {...app}
              title={resolveTileDescription(app)}
              badge={app.name || (isHindi ? 'सक्रिय पार्टनर' : app.badge)}
              ctaLabel={dict.services.viewAgencyDetails}
              accentColor={accents[index % accents.length]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
