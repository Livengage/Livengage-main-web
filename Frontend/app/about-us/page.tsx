import { Metadata } from 'next';
import { pageService } from '@/lib/strapi/services/pages';
import { BreadcrumbJsonLd } from '@/components/JsonLd';
import { ABOUT_US_PAGE_DATA } from '@/data/about-us';
import { AboutPageView } from '@/components/About/AboutPageView';
import { SITE_STATS } from '@/constants/site-stats';
import { buildMultilingualMetadata } from '@/lib/seo';
import { getServerLocale } from '@/lib/i18n-server';

export async function generateMetadata(): Promise<Metadata> {
  return buildMultilingualMetadata({
    path: '/about-us',
    enTitle: 'About Livengage – Our Story, Team & Creator Network',
    enDescription:
      'Meet the team behind Livengage, a live streaming agency supporting creators in 50+ countries since 2018. Our story, values and how we support hosts.',
    hiTitle: 'हमारे बारे में (About Livengage) – हमारी कहानी, टीम और क्रिएटर नेटवर्क',
    hiDescription:
      'जानिए Livengage की टीम और 50+ देशों में 6,500+ क्रिएटर्स को सपोर्ट करने वाले लाइव स्ट्रीमिंग एजेंसी नेटवर्क के बारे में।',
  });
}

export const revalidate = 0;

export default async function AboutPage() {
  const locale = await getServerLocale();

  let apiData: any = null;
  try {
    apiData = await pageService.getAboutUsPage();
  } catch (err) {
    console.warn('[AboutPage] Data fetch warning:', err);
  }
  const strapiData = apiData?.data?.attributes || apiData?.data || {};

  const rawHero = strapiData.Hero || strapiData.hero || ABOUT_US_PAGE_DATA.hero;
  const heroData = {
    ...rawHero,
    heading: 'About Livengage: Powering Global Live Streaming Agencies',
    primaryCtaLabel: 'Join as an Agent',
    primaryCtaHref: '/become-an-agent',
    secondaryCtaLabel: 'Explore Agent Program',
    secondaryCtaHref: '/agent-ecosystem',
  };
  const missionVisionData =
    strapiData.MissionVision || strapiData.missionVision || ABOUT_US_PAGE_DATA.missionVision;
  const coreValuesData =
    strapiData.CoreValues || strapiData.coreValues || { items: ABOUT_US_PAGE_DATA.coreValues.items };
  const rawTimeline =
    strapiData.Timeline || strapiData.timeline || { items: ABOUT_US_PAGE_DATA.timeline.items };
  const rawTimelineItems = rawTimeline.Items || rawTimeline.items || ABOUT_US_PAGE_DATA.timeline.items;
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
  const leadershipData =
    strapiData.Leadership ||
    strapiData.leadership || { members: ABOUT_US_PAGE_DATA.leadership.members };
  const rawCta = strapiData.CTA || strapiData.cta || ABOUT_US_PAGE_DATA.cta;
  const ctaData = {
    ...rawCta,
    primaryCtaLabel: 'Join as an Agent',
    primaryCtaHref: '/become-an-agent',
    secondaryCtaLabel: 'Contact Us',
    secondaryCtaHref: '/contact-us',
  };

  const breadcrumbs = [
    { name: locale === 'hi' ? 'होम' : 'Home', url: locale === 'hi' ? '/hi' : '/' },
    { name: locale === 'hi' ? 'हमारे बारे में' : 'About Us', url: '/about-us' },
  ];

  return (
    <main className="min-h-screen bg-background">
      <BreadcrumbJsonLd items={breadcrumbs} />
      <AboutPageView
        enHero={heroData}
        enMissionVision={missionVisionData}
        enCoreValues={coreValuesData}
        enTimeline={timelineData}
        enLeadership={leadershipData}
        enCta={ctaData}
      />
    </main>
  );
}
