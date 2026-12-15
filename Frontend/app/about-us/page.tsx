import { Metadata } from 'next';
import { Building2, MapPin, Mail, Phone } from 'lucide-react';
import { AboutHero } from '@/components/About/AboutHero';
import { MissionVisionSection } from '@/components/About/MissionVisionSection';
import { ValuesGrid } from '@/components/About/ValuesGrid';
import { Timeline } from '@/components/About/Timeline';
import { TeamSection } from '@/components/About/TeamSection';
import { AboutCTA } from '@/components/About/AboutCTA';
import { PartnerApps } from '@/components/PartnerApps';
import { pageService } from '@/lib/strapi/services/pages';
import { BreadcrumbJsonLd } from '@/components/JsonLd';
import { ABOUT_US_PAGE_DATA } from '@/data/about-us';
import { EXACT_FEATURED_PARTNER_APPS } from '@/data/featured-partner-apps';
import { SITE_STATS } from '@/constants/site-stats';

export const metadata: Metadata = {
  title: 'About Livengage – Our Story, Team & Creator Network',
  description:
    'Meet the team behind Livengage, a live streaming agency supporting creators in 50+ countries since 2018. Our story, values and how we support hosts.',
  alternates: {
    canonical: 'https://www.livengage.com/about-us',
  },
  openGraph: {
    title: 'About Livengage – Our Story, Team & Creator Network',
    description:
      'Meet the team behind Livengage, a live streaming agency supporting creators in 50+ countries since 2018. Our story, values and how we support hosts.',
    url: 'https://www.livengage.com/about-us',
    siteName: 'Livengage',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Livengage – Our Story, Team & Creator Network',
    description:
      'Meet the team behind Livengage, a live streaming agency supporting creators in 50+ countries since 2018. Our story, values and how we support hosts.',
    images: ['/og-image.png'],
  },
};

export const revalidate = 0; // Disable caching for testing

export default async function AboutPage() {
  // Fetch data from Strapi API
  let apiData: any = null;
  try {
    apiData = await pageService.getAboutUsPage();
  } catch (err) {
    console.warn('[AboutPage] Data fetch warning:', err);
  }
  // Support both Strapi v4 (data.attributes) and Strapi v5 (data directly)
  const strapiData = apiData?.data?.attributes || apiData?.data || {};

  // Map data with verified SEO properties (Task 8 & 9)
  const rawHero = (strapiData.Hero || strapiData.hero) || ABOUT_US_PAGE_DATA.hero;
  const heroData = {
    ...rawHero,
    heading: 'About Livengage: Powering Global Live Streaming Agencies',
    primaryCtaLabel: 'Join as an Agent',
    primaryCtaHref: '/become-an-agent',
    secondaryCtaLabel: 'Explore Agent Program',
    secondaryCtaHref: '/agent-ecosystem',
  };
  const missionVisionData = (strapiData.MissionVision || strapiData.missionVision) || ABOUT_US_PAGE_DATA.missionVision;
  const coreValuesData = (strapiData.CoreValues || strapiData.coreValues) || { items: ABOUT_US_PAGE_DATA.coreValues.items };
  const rawTimeline = (strapiData.Timeline || strapiData.timeline) || { items: ABOUT_US_PAGE_DATA.timeline.items };
  const rawTimelineItems = rawTimeline.Items || rawTimeline.items || ABOUT_US_PAGE_DATA.timeline.items;
  // Normalize Strapi timeline items so stats match SITE_STATS (6,500+ creators, 50+ countries, 5+ platforms)
  // and unproven "official partnerships" / "50,000 creators" / "6,500 agents" claims are softened
  const sanitizedTimelineItems = rawTimelineItems.map((item: any) => {
    let title = item.title || '';
    let description = item.description || '';
    let statValue = item.statValue;
    let statLabel = item.statLabel;

    if (/50,000/i.test(title) || /50,000|6,500 agents/i.test(description)) {
      title = `${SITE_STATS.creators} Active Creators Worldwide`;
      description = `Supporting ${SITE_STATS.creators} active creators across ${SITE_STATS.countries} countries and ${SITE_STATS.partnerPlatforms} core live streaming platforms with 24/7 mentorship and 100% free host onboarding.`;
      statValue = SITE_STATS.creators;
      statLabel = 'Active Creators';
    }

    description = description
      .replace(/Chamet\.\s*Poppo Live\./gi, 'Chill Chat (Chamet). Vone App (Poppo Live).')
      .replace(/\bsecured official partnerships with\b/gi, 'established direct agency onboarding agreements with')
      .replace(/\bofficial partnerships\b/gi, 'direct agency agreements');

    return {
      ...item,
      title,
      description,
      statValue,
      statLabel,
    };
  });
  const timelineData = {
    ...rawTimeline,
    Items: sanitizedTimelineItems,
    items: sanitizedTimelineItems,
  };
  const leadershipData = (strapiData.Leadership || strapiData.leadership) || { members: ABOUT_US_PAGE_DATA.leadership.members };
  const rawCta = (strapiData.CTA || strapiData.cta) || ABOUT_US_PAGE_DATA.cta;
  const ctaData = {
    ...rawCta,
    primaryCtaLabel: 'Join as an Agent',
    primaryCtaHref: '/become-an-agent',
    secondaryCtaLabel: 'Contact Us',
    secondaryCtaHref: '/contact-us',
  };

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'About Us', url: '/about-us' },
  ];

  return (
    <main className="min-h-screen bg-background">
      <BreadcrumbJsonLd items={breadcrumbs} />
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
              Company &amp; Office Details
            </span>
            <h2 className="font-display-md text-3xl md:text-4xl font-black text-on-surface dark:text-white mb-4">
              Livengage Global Operations
            </h2>
            <p className="text-on-surface-variant text-base leading-relaxed">
              Supporting {SITE_STATS.creators} active creators across {SITE_STATS.countries} countries and {SITE_STATS.partnerPlatforms} core partner platforms with transparent, 100% free onboarding.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-card p-7 rounded-2xl border border-outline-variant/30 dark:border-white/10">
              <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-bold text-lg text-on-surface dark:text-white mb-2">
                Global Headquarters (Singapore)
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
                India Operations Hub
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
                Direct Agency Contact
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
                  <span>{SITE_STATS.indiaOffice.phone} (24/7 WhatsApp Support)</span>
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <PartnerApps data={{ heading: "Featured Partner Apps", apps: EXACT_FEATURED_PARTNER_APPS }} />
      <AboutCTA data={ctaData} />
    </main>
  );
}
