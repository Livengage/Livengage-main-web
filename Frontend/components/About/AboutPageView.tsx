'use client';

import { Building2, MapPin, Mail, Phone } from 'lucide-react';
import { AboutHero } from '@/components/About/AboutHero';
import { MissionVisionSection } from '@/components/About/MissionVisionSection';
import { ValuesGrid } from '@/components/About/ValuesGrid';
import { Timeline } from '@/components/About/Timeline';
import { TeamSection } from '@/components/About/TeamSection';
import { AboutCTA } from '@/components/About/AboutCTA';
import { PartnerApps } from '@/components/PartnerApps';
import { EXACT_FEATURED_PARTNER_APPS } from '@/data/featured-partner-apps';
import { SITE_STATS } from '@/constants/site-stats';
import { useI18n } from '@/lib/i18n';

const HI_VALUES = [
  {
    icon: 'verified_user',
    title: 'पूरी पारदर्शिता',
    description:
      'हम अपने क्रिएटर्स और एजेंट्स के साथ 100% पारदर्शिता रखते हैं — कोई छिपा शुल्क नहीं, केवल ईमानदार साझेदारी।',
  },
  {
    icon: 'trending_up',
    title: 'निरंतर विकास',
    description:
      'हम डेटा और प्रदर्शन के आधार पर हर होस्ट और एजेंट को लगातार आगे बढ़ने के लिए मार्गदर्शन देते हैं।',
  },
  {
    icon: 'groups',
    title: 'सहयोगी समुदाय',
    description:
      'हम एक ऐसा सहयोगी नेटवर्क बनाते हैं जहाँ क्रिएटर्स और एजेंट्स एक-दूसरे से सीखकर साथ बढ़ते हैं।',
  },
];

const HI_TIMELINE = [
  {
    year: '2019',
    title: 'शुरुआत',
    description: 'LIVENGAGE की शुरुआत केवल 10 क्रिएटर्स के प्रबंधन वाली एक समर्पित एजेंसी के रूप में हुई।',
    color: 'primary' as const,
    layout: 'left' as const,
  },
  {
    year: '2021',
    title: 'वैश्विक विस्तार',
    description: 'हमने 20+ देशों में अपना संचालन बढ़ाया और प्रमुख लाइव-स्ट्रीमिंग प्लेटफॉर्म्स के साथ करार किए।',
    statValue: '20+',
    statLabel: 'देश',
    color: 'secondary' as const,
    layout: 'right' as const,
  },
  {
    year: '2023',
    title: 'क्रिएटर नेटवर्क का विकास',
    description: 'भारत, दक्षिण-पूर्व एशिया और मध्य पूर्व में होस्ट ट्रेनिंग व पारदर्शी साप्ताहिक पेआउट के साथ समुदाय बढ़ाया।',
    image: { url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    color: 'tertiary' as const,
    layout: 'left' as const,
  },
  {
    year: '2025',
    title: 'लाइव का भविष्य',
    description: '50+ देशों में 6,500+ सक्रिय क्रिएटर्स को 24/7 बहुभाषी मार्गदर्शन और मुफ्त ऑनबोर्डिंग सहायता।',
    statValue: '6,500+',
    statLabel: 'सक्रिय क्रिएटर्स',
    color: 'primary' as const,
    layout: 'right' as const,
  },
];

const HI_TEAM_ROLES: Record<string, string> = {
  'Chief Executive Officer': 'मुख्य कार्यकारी अधिकारी (CEO)',
  'Head of Talent Management': 'टैलेंट मैनेजमेंट प्रमुख',
  'VP of Global Partnerships': 'वैश्विक पार्टनरशिप उपाध्यक्ष',
  'Chief Operating Officer': 'मुख्य संचालन अधिकारी (COO)',
};

export function AboutPageView({
  enHero,
  enMissionVision,
  enCoreValues,
  enTimeline,
  enLeadership,
  enCta,
}: {
  enHero: any;
  enMissionVision: any;
  enCoreValues: any;
  enTimeline: any;
  enLeadership: any;
  enCta: any;
}) {
  const { isHindi, dict, t } = useI18n();
  const ab = dict.about;

  const heroData = {
    ...enHero,
    badge: ab.heroBadge,
    heading: ab.heroHeading,
    description: ab.heroDescription,
    primaryCtaLabel: t('commonButtons.joinAsAgent'),
    secondaryCtaLabel: isHindi ? t('commonButtons.exploreEcosystem') : enHero.secondaryCtaLabel,
  };

  const missionVisionData = isHindi
    ? {
        missionHeading: ab.missionHeading,
        missionDescription: ab.missionDesc,
        visionHeading: ab.visionHeading,
        visionDescription: ab.visionDesc,
      }
    : enMissionVision;

  const coreValuesData = isHindi
    ? { heading: ab.valuesHeading, items: HI_VALUES }
    : { ...enCoreValues, heading: ab.valuesHeading };

  const timelineData = isHindi
    ? { heading: ab.timelineHeading, items: HI_TIMELINE }
    : { ...enTimeline, heading: ab.timelineHeading };

  const leadershipData = isHindi
    ? {
        isHindi: true,
        heading: ab.leadershipHeading,
        description: ab.leadershipDesc,
        members: (enLeadership.members || []).map((m: any) => ({
          ...m,
          role: HI_TEAM_ROLES[m.role] || m.role,
          description: undefined,
          bio: undefined,
        })),
      }
    : enLeadership;

  const ctaData = {
    ...enCta,
    heading: ab.ctaHeading,
    description: ab.ctaDesc,
    primaryCtaLabel: t('commonButtons.joinAsAgent'),
    secondaryCtaLabel: t('commonButtons.contactUs'),
  };

  return (
    <>
      <AboutHero data={heroData} />
      <MissionVisionSection data={missionVisionData} />
      <ValuesGrid data={coreValuesData} />
      <Timeline data={timelineData} />
      <TeamSection data={leadershipData} />

      {/* Company & Registered Office Information */}
      <section className="py-20 bg-surface-container-low/60 dark:bg-transparent border-t border-outline-variant/20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-4">
              <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{ab.officeBadge}</span>
            </span>
            <h2 className="font-display-md text-3xl md:text-4xl font-black text-on-surface dark:text-white mb-4">
              {ab.officeHeading}
            </h2>
            <p className="text-on-surface-variant text-base leading-relaxed">
              {ab.officeSub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-card p-7 rounded-2xl border border-outline-variant/30 dark:border-white/10">
              <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-bold text-lg text-on-surface dark:text-white mb-2">
                {ab.sgOfficeTitle}
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Livengage Global<br />
                {SITE_STATS.singaporeOffice.address}
              </p>
            </div>

            <div className="glass-card p-7 rounded-2xl border border-outline-variant/30 dark:border-white/10">
              <div className="w-11 h-11 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center mb-4">
                <Building2 className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-bold text-lg text-on-surface dark:text-white mb-2">
                {ab.inOfficeTitle}
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Livengage India Creator Support<br />
                {SITE_STATS.indiaOffice.address}
              </p>
            </div>

            <div className="glass-card p-7 rounded-2xl border border-outline-variant/30 dark:border-white/10">
              <div className="w-11 h-11 rounded-xl bg-tertiary/10 text-tertiary flex items-center justify-center mb-4">
                <Mail className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-bold text-lg text-on-surface dark:text-white mb-2">
                {ab.directContactTitle}
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed space-y-1">
                <span className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                  <a href="mailto:support@livengage.com" className="hover:text-primary underline">
                    {SITE_STATS.indiaOffice.email}
                  </a>
                </span>
                <span className="flex items-center gap-2 mt-2">
                  <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                  <span>
                    {SITE_STATS.indiaOffice.phone} ({ab.supportTag})
                  </span>
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <PartnerApps data={{ apps: EXACT_FEATURED_PARTNER_APPS }} />
      <AboutCTA data={ctaData} />
    </>
  );
}
