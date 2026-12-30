import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { fetchAPI, getPartnerAppBySlugQuery, getAllPartnerAppsQuery } from '@/lib/api';
import {
  PartnerAppHero,
  PartnerAppBenefits,
  PartnerAppVideo,
  PartnerAppTools,
  PartnerAppTiers,
  PartnerAppTestimonials,
  PartnerAppSteps,
  PartnerAppSupport,
  PartnerAppTechReqs,
} from '@/components/PartnerAppDetail';
import { AppPageRichSections } from '@/components/PartnerAppDetail/AppPageRichSections';
import {
  SoftwareApplicationJsonLd,
  BreadcrumbJsonLd,
  FaqJsonLd,
  HowToJsonLd,
  VideoObjectJsonLd,
} from '@/components/JsonLd';
import { PartnerApps } from '@/components/PartnerApps';
import { FALLBACK_PARTNER_APPS } from '@/data/partner-apps';
import { APP_RICH_CONTENT } from '@/data/app-pages-content';
import { APP_RICH_CONTENT_HI } from '@/data/app-pages-hi';
import { EXACT_FEATURED_PARTNER_APPS } from '@/data/featured-partner-apps';
import { VONE_LINKS } from '@/constants/site-stats';
import { AgentApplicationForm } from '@/components/AgentForm';
import { BrandedPartnerAppPage } from '@/components/PartnerAppDetail/BrandedPartnerAppPage';
import { PARTNER_APPS_CONFIG } from '@/lib/partner-apps-config';
import { resolveAppOption } from '@/lib/apps';
import { getServerLocale } from '@/lib/i18n-server';

export async function generateStaticParams() {
  const staticSlugs = [
    'vone-app-agency',
    'chill-chat-agency',
    'livestream-agency',
    'niki-live-agency',
    'poppo-live-agency',
  ];

  try {
    const query = getAllPartnerAppsQuery();
    const res = await fetchAPI(`/api/partner-apps?${query}`);
    if (res && res.data) {
      const dynamicSlugs = res.data
        .map((app: any) => app.slug)
        .filter((s: string) => s && !s.startsWith('partner-app'));
      return Array.from(new Set([...staticSlugs, ...dynamicSlugs])).map((slug) => ({ slug }));
    }
  } catch (err) {
    console.warn('[PartnerApp generateStaticParams] API error, using static slugs:', err);
  }

  return staticSlugs.map((slug) => ({ slug }));
}

async function getAppData(slug: string) {
  try {
    const query = getPartnerAppBySlugQuery(slug);
    const res = await fetchAPI(`/api/partner-apps?${query}`, { cache: 'no-store' });
    if (res && res.data && res.data.length > 0) {
      return res.data[0];
    }
  } catch (err) {
    console.warn(`[getAppData] Strapi fetch failed for ${slug}, checking fallback:`, err);
  }

  const fallback = FALLBACK_PARTNER_APPS[slug];
  if (fallback) {
    return {
      slug: fallback.slug,
      name: fallback.name,
      appName: fallback.appName,
      metaTitle: fallback.metaTitle,
      metaDescription: fallback.metaDescription,
      hero: fallback.hero,
      benefits: fallback.benefits,
      faqs: fallback.faqs,
      operatingSystem: fallback.operatingSystem,
    };
  }

  return null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getServerLocale();
  const appData = await getAppData(slug);
  const rich = APP_RICH_CONTENT[slug];
  const richHi = APP_RICH_CONTENT_HI[slug];

  if (!appData && !rich) {
    return {
      title: 'Partner App Program – Livengage',
    };
  }

  const fallback = FALLBACK_PARTNER_APPS[slug];
  const isHi = locale === 'hi';
  const appTitle =
    (isHi ? richHi?.metaTitle : undefined) ||
    rich?.metaTitle ||
    fallback?.metaTitle ||
    `${appData?.name || 'Live Streaming'} Agency & Host Guide – Livengage`;

  const appDesc =
    (isHi ? richHi?.metaDescription : undefined) ||
    rich?.metaDescription ||
    fallback?.metaDescription ||
    appData?.hero?.description ||
    'Join our verified live streaming agency program. Free registration, weekly payouts, and round-the-clock host support.';

  const canonicalSlug = slug.includes('agency') ? slug : `${slug}-agency`;
  const canonicalUrl = `https://www.livengage.com/${canonicalSlug}`;
  const hiUrl = rich?.hiAlternate || `https://www.livengage.com/hi/${canonicalSlug}`;
  const ogImage = rich?.ogImage || '/og-image.png';
  const isNoIndex = slug === 'poppo-live-agency';

  return {
    title: appTitle,
    description: appDesc,
    alternates: {
      canonical: isHi ? hiUrl : canonicalUrl,
      languages: {
        'en-IN': canonicalUrl,
        'hi-IN': hiUrl,
        en: canonicalUrl,
        'x-default': canonicalUrl,
      },
    },
    ...(isNoIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
    openGraph: {
      title: appTitle,
      description: appDesc,
      url: isHi ? hiUrl : canonicalUrl,
      siteName: 'Livengage',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: appTitle,
        },
      ],
      locale: isHi ? 'hi_IN' : 'en_IN',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: appTitle,
      description: appDesc,
      images: [ogImage],
    },
  };
}

export default async function PartnerAppPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;
  const locale = await getServerLocale();
  const appData = await getAppData(slug);
  const rich = APP_RICH_CONTENT[slug];

  if (!appData && !rich) {
    notFound();
  }

  const fallback = FALLBACK_PARTNER_APPS[slug];
  const appName = rich?.displayName || fallback?.appName || appData?.hero?.titleHighlight || 'Live Streaming Partner App';
  const canonicalUrl = `https://www.livengage.com/${slug}`;

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Earning Apps', url: '/earning-apps' },
    { name: appName, url: canonicalUrl },
  ];

  let alternateName: string | undefined = rich?.alternateName;
  if (!alternateName && slug.includes('vone')) alternateName = 'Poppo Live';
  if (!alternateName && (slug.includes('chill') || slug.includes('chamet'))) alternateName = 'Chamet';

  const activeFaqs = rich?.faqs || appData?.faqs?.faqs || [];
  const isVonePage =
    slug === 'vone-app-agency' ||
    slug === 'poppo-live-agency' ||
    slug === 'vone' ||
    slug === 'poppo' ||
    slug === 'partner-app';

  const preselectedApp = resolveAppOption(slug) || undefined;

  // Ensure hero uses verified non-exaggerated stats and Agent-focused CTAs
  const heroData = appData?.hero
    ? {
        ...appData.hero,
        primaryCtaLabel: isVonePage ? 'Become a VONE Agent' : 'Join as an Agent',
        primaryCtaUrl: '#apply',
        ...(isVonePage
          ? {
              badgeText: 'Official VONE App Agency Program',
              titlePart1: 'Become a VONE App (Poppo Live) Agent',
              titleHighlight: '',
              description:
                'Build and scale your own VONE App sub-agency with Livengage. Recruit creators, track team volume, and earn platform-funded weekly commissions in INR via UPI and bank transfer—100% free to join.',
              secondaryCtaLabel: 'Download VONE App',
              secondaryCtaUrl: VONE_LINKS.agentDownloadUrl,
              statsValue: 'Weekly',
              statsLabel: 'Agent Commission Payouts',
            }
          : {
              statsValue: appData.hero.statsValue === '$40M+' ? 'Weekly' : appData.hero.statsValue,
              statsLabel:
                appData.hero.statsValue === '$40M+'
                  ? 'Verified UPI & Bank Payouts'
                  : appData.hero.statsLabel,
            }),
      }
    : null;

  const isBrandedRedesign =
    slug === 'chill-chat-agency' ||
    slug === 'niki-live-agency' ||
    slug === 'vone-app-agency';

  if (isBrandedRedesign) {
    const brandedApp =
      slug === 'chill-chat-agency'
        ? PARTNER_APPS_CONFIG.chamet
        : slug === 'niki-live-agency'
          ? PARTNER_APPS_CONFIG['niki-live']
          : PARTNER_APPS_CONFIG.vone;

    return (
      <>
        <BreadcrumbJsonLd items={breadcrumbs} />
        <SoftwareApplicationJsonLd
          name={brandedApp.name}
          alternateName={alternateName}
          description={brandedApp.seo.description.en}
          url={canonicalUrl}
          operatingSystem="Android, iOS"
        />
        <HowToJsonLd
          name={`How to Start a ${brandedApp.name} Agency`}
          description={brandedApp.seo.description.en}
          steps={brandedApp.content.agentSteps.map((s, i) => ({
            name: `Step ${i + 1}`,
            text: s.en,
          }))}
        />
        {brandedApp.videoUrl && (
          <VideoObjectJsonLd
            name={`${brandedApp.name} Live Streaming Agency Overview`}
            description={brandedApp.seo.description.en}
            thumbnailUrl={`https://www.livengage.com${brandedApp.cardImage}`}
            contentUrl={brandedApp.videoUrl}
          />
        )}
        <FaqJsonLd
          faqs={brandedApp.content.faqs.map((f) => ({
            question: f.question.en,
            answer: f.answer.en,
          }))}
        />
        <BrandedPartnerAppPage
          app={brandedApp}
          isIndiaChillChat={slug === 'chill-chat-agency'}
        />
      </>
    );
  }

  return (
    <div className="overflow-x-hidden bg-background dark:bg-[#0B0114] min-h-screen">
      <BreadcrumbJsonLd items={breadcrumbs} />
      {slug === 'poppo-live-agency' && (
        <div className="mt-24 bg-primary/10 border-b border-primary/20 py-3.5 px-6 text-center text-sm font-medium text-on-surface dark:text-white">
          {locale === 'hi' ? (
            <>
              भारतीय क्रिएटर्स के लिए सूचना: भारत में Poppo Live का आधिकारिक प्लेटफॉर्म{' '}
              <Link href="/vone-app-agency" className="text-primary font-bold underline ml-1">
                Vone App (Poppo Live भारत)
              </Link>{' '}
              है। सीधे UPI और INR पेआउट के लिए Vone App से जुड़ें।
            </>
          ) : (
            <>
              Notice for Indian Creators: The official compliant platform for Poppo Live in India is{' '}
              <Link href="/vone-app-agency" className="text-primary font-bold underline ml-1">
                Vone App (Poppo Live India)
              </Link>
              . Please register via Vone App for direct UPI &amp; INR settlements.
            </>
          )}
        </div>
      )}
      <SoftwareApplicationJsonLd
        name={appName}
        alternateName={alternateName}
        description={rich?.metaDescription || appData?.hero?.description || `${appName} live streaming application`}
        url={canonicalUrl}
        operatingSystem={fallback?.operatingSystem || 'Android, iOS'}
      />
      {rich?.steps && (
        <HowToJsonLd
          name={rich.stepsHeading}
          description={rich.metaDescription}
          steps={rich.steps}
        />
      )}
      {rich?.video && (
        <VideoObjectJsonLd
          name={rich.video.title}
          description={rich.video.description}
          thumbnailUrl={rich.video.posterUrl}
          contentUrl={rich.video.contentUrl}
        />
      )}
      {activeFaqs.length > 0 && <FaqJsonLd faqs={activeFaqs} />}

      {heroData && <PartnerAppHero data={heroData} isVonePage={isVonePage} appSlug={slug} />}
      <section className="max-w-3xl mx-auto px-6 md:px-12 py-10">
        <AgentApplicationForm
          id="apply"
          defaultApp={preselectedApp}
        />
      </section>
      {rich ? (
        <AppPageRichSections content={rich} />
      ) : (
        <>
          {appData?.benefits && <PartnerAppBenefits data={appData.benefits} />}
          {appData?.videoPreview && <PartnerAppVideo data={appData.videoPreview} />}
          {appData?.professionalTools && <PartnerAppTools data={appData.professionalTools} />}
          {appData?.monetizationTiers && <PartnerAppTiers data={appData.monetizationTiers} />}
          {appData?.testimonials && <PartnerAppTestimonials data={appData.testimonials} />}
          {appData?.onboardingSteps && <PartnerAppSteps data={appData.onboardingSteps} />}
          {appData?.supportHub && <PartnerAppSupport data={appData.supportHub} />}
          {appData?.technicalRequirements && <PartnerAppTechReqs data={appData.technicalRequirements} />}
        </>
      )}
      {!isVonePage && (
        <PartnerApps data={{ apps: EXACT_FEATURED_PARTNER_APPS }} />
      )}
    </div>
  );
}
