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

const HINDI_FAQS = [
  {
    question: 'Livengage क्या है और क्या यह सुरक्षित है?',
    answer:
      'Livengage एक लाइव स्ट्रीमिंग एजेंसी नेटवर्क है जो भारतीय क्रिएटर्स और एजेंट्स को Vone App (Poppo Live), Chill Chat (Chamet) और Niki Live जैसे प्लेटफॉर्म्स से जोड़ता है। रजिस्ट्रेशन 100% मुफ्त है।',
  },
  {
    question: 'भारत में होस्ट्स और एजेंट्स को कमाई कैसे मिलती है?',
    answer:
      'सभी योग्य होस्ट्स और एजेंट्स को हर हफ्ते सीधे UPI (Google Pay, PhonePe, Paytm) और भारतीय बैंक खाते (IMPS/NEFT) में पेआउट मिलता है।',
  },
];

export default function HindiHomePage() {
  return (
    <>
      <FaqJsonLd faqs={HINDI_FAQS} />
      <Hero data={HOME_PAGE_DATA.hero} />
      <Stats data={HOME_PAGE_DATA.stats} />
      <Services data={HOME_PAGE_DATA.services} />
      <PartnerApps data={{ apps: EXACT_FEATURED_PARTNER_APPS }} />
      <WhyChooseUs data={HOME_PAGE_DATA.whyChooseUs} />
      <TrustComplianceSection />
      <Testimonials data={HOME_PAGE_DATA.testimonials} />
      <FAQ data={HOME_PAGE_DATA.faq} useHomeFaqs />
      <CTA data={HOME_PAGE_DATA.cta} useHomeCta />
    </>
  );
}
