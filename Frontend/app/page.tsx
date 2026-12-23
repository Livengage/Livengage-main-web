import type { Metadata } from 'next';
import { Hero } from '@/components/Hero';
import { Stats } from '@/components/Stats';
import { Services } from '@/components/Services';
import { PartnerApps } from '@/components/PartnerApps';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { Testimonials } from '@/components/Testimonials';
import { FAQ } from '@/components/FAQ';
import { CTA } from '@/components/CTA';
import { FaqJsonLd } from '@/components/JsonLd';
import { TrustComplianceSection } from '@/components/TrustBadges/TrustComplianceSection';
import { HOME_PAGE_DATA } from '@/data/home';
import { EXACT_FEATURED_PARTNER_APPS } from '@/data/featured-partner-apps';

import { pageService } from '@/lib/strapi/services/pages';
import { partnerAppService } from '@/lib/strapi/services/partnerApps';
import { buildMultilingualMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return buildMultilingualMetadata({
    path: '/',
    enTitle: 'Livengage – Live Streaming Agency for Hosts & Agents',
    enDescription:
      'Join Livengage, the live streaming agency for hosts and agents on Vone (Poppo Live), Chill Chat (Chamet), Niki Live and Bigo Live. Free to join, India support.',
    hiTitle: 'Livengage – लाइव स्ट्रीमिंग होस्ट और एजेंसी पार्टनर बनें',
    hiDescription:
      'Livengage भारत की प्रमुख लाइव स्ट्रीमिंग एजेंसी है। Vone (Poppo Live), Chill Chat (Chamet), Livestream, Niki Live पर होस्ट या एजेंट बनकर हर हफ्ते UPI व बैंक में कमाई करें।',
  });
}

/**
 * Homepage — composes all section components.
 *
 * Navbar / Footer / ScrollRevealProvider live in the root layout so every
 * route shares them.
 */
interface FeaturedAppEntry {
  id: number | string;
  title: string;
  slug: string;
  hero?: {
    description?: string;
    primaryCtaLabel?: string;
    heroImage?: { url?: string };
  };
  videoPreview?: {
    video?: { url?: string };
  };
}

export default async function HomePage() {
  let strapiRes: Awaited<ReturnType<typeof pageService.getHomePage>> | null = null;
  let partnerAppsRes: Awaited<ReturnType<typeof partnerAppService.getFeaturedPartnerApps>> | null = null;

  try {
    const results = await Promise.allSettled([
      pageService.getHomePage(),
      partnerAppService.getFeaturedPartnerApps()
    ]);
    if (results[0].status === 'fulfilled') strapiRes = results[0].value;
    if (results[1].status === 'fulfilled') partnerAppsRes = results[1].value;
  } catch (err) {
    console.warn('[HomePage] Data fetch warning:', err);
  }
  
  const rawData = (strapiRes?.data || {}) as Partial<typeof HOME_PAGE_DATA>;
  const data = {
    hero: rawData.hero || HOME_PAGE_DATA.hero,
    stats: rawData.stats || HOME_PAGE_DATA.stats,
    services: rawData.services || HOME_PAGE_DATA.services,
    whyChooseUs: rawData.whyChooseUs || HOME_PAGE_DATA.whyChooseUs,
    testimonials: rawData.testimonials || HOME_PAGE_DATA.testimonials,
    faq: rawData.faq || HOME_PAGE_DATA.faq,
    cta: rawData.cta || HOME_PAGE_DATA.cta,
  };

  const rawApps = (partnerAppsRes?.data || []) as FeaturedAppEntry[];
  const featuredPartnerApps = (rawApps.length > 0 ? rawApps : EXACT_FEATURED_PARTNER_APPS).map(
    (app: FeaturedAppEntry) => ({
      id: app.id,
      title: app.title,
      slug: app.slug,
      hero: {
        description: app.hero?.description || '',
        primaryCtaLabel:
          app.hero?.primaryCtaLabel &&
          !app.hero.primaryCtaLabel.toLowerCase().includes('download')
            ? app.hero.primaryCtaLabel
            : 'Join as an Agent',
        heroImage: app.hero?.heroImage?.url ? { url: app.hero.heroImage.url } : undefined,
      },
      videoPreview: {
        video: app.videoPreview?.video?.url ? { url: app.videoPreview.video.url } : undefined,
      },
    })
  );

  return (
    <>
      <FaqJsonLd faqs={data.faq?.faqs || HOME_PAGE_DATA.faq.faqs} />
      {data.hero && <Hero data={data.hero} />}
      {data.stats && <Stats data={data.stats} />}
      {data.services && <Services data={data.services} />}
      {featuredPartnerApps.length > 0 && <PartnerApps data={{ heading: "Featured Partner Apps", apps: featuredPartnerApps }} />}
      {data.whyChooseUs && <WhyChooseUs data={data.whyChooseUs} />}
      <TrustComplianceSection />
      {data.testimonials && <Testimonials data={data.testimonials} />}
      {data.faq && <FAQ data={data.faq} useHomeFaqs />}
      {data.cta && <CTA data={data.cta} useHomeCta />}
    </>
  );
}
