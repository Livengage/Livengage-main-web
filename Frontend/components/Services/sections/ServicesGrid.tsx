'use client';

import { DetailedServiceCard } from './DetailedServiceCard';
import { useI18n } from '@/lib/i18n';

const HI_SERVICES_LIST = [
  {
    icon: 'person_search',
    title: 'टैलेंट इनक्यूबेशन',
    description:
      'हम सिर्फ ऐप्स से नहीं जोड़ते; हम दर्शकों को जोड़े रखने, कंटेंट सुधारने और लगातार 1-ऑन-1 मार्गदर्शन की ट्रेनिंग देते हैं।',
    features: ['दर्शक रिटेंशन ट्रेनिंग', 'वीडियो/ऑडियो गुणवत्ता सुधार', 'निरंतर 1-ऑन-1 सहायता'],
    linkText: 'शुरुआत करें',
    href: '/talent-recruitment',
    accentColor: 'primary' as const,
  },
  {
    icon: 'groups',
    title: 'एजेंसी प्रबंधन',
    description:
      'अपनी एजेंसी बनाएं। हम पार्टनर एजेंट्स को आधिकारिक टूल्स, संचालन मॉडल और उच्च कमीशन ढांचा प्रदान करते हैं।',
    features: ['सब-एजेंट विस्तार', 'उच्च कमीशन मॉडल', 'आधुनिक ट्रैकिंग डैशबोर्ड'],
    linkText: 'अधिक जानें',
    href: '/agent-ecosystem',
    accentColor: 'secondary' as const,
  },
  {
    icon: 'trending_up',
    title: 'रणनीतिक मैचमेकिंग',
    description:
      'हम सही टैलेंट को उनकी भाषा और दर्शकों के अनुसार सबसे उपयुक्त प्लेटफॉर्म से जोड़ते हैं।',
    features: ['ऐप उपयुक्तता विश्लेषण', 'वैश्विक दर्शक लक्ष्यीकरण', 'क्रॉस-प्लेटफॉर्म मार्गदर्शन'],
    linkText: 'विवरण देखें',
    href: '/growth-strategy',
    accentColor: 'tertiary' as const,
  },
];

export function ServicesGrid({ data }: { data?: any }) {
  const { isHindi } = useI18n();
  const rawItems = data?.Items || data?.items || [];
  const items = isHindi ? HI_SERVICES_LIST : rawItems;

  if (!items || items.length === 0) return null;

  return (
    <section className="py-[80px] max-w-[1280px] mx-auto px-[32px] relative z-20" aria-labelledby="services-grid-heading">
      <h2 id="services-grid-heading" className="sr-only">
        {isHindi ? 'मुख्य एजेंसी सेवाएं' : 'Core Agency Services'}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
        {items.map((service: any, index: number) => (
          <DetailedServiceCard key={service.id || index} {...service} />
        ))}
      </div>
    </section>
  );
}
