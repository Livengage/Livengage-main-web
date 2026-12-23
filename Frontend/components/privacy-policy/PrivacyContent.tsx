'use client';

import { CheckCircle2 } from 'lucide-react';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import { PrivacyNavItem, PrivacySection } from '@/types/privacy-policy';
import { PrivacySidebar } from './PrivacySidebar';
import { useI18n } from '@/lib/i18n';

interface PrivacyContentProps {
  navItems: PrivacyNavItem[];
  sections: PrivacySection[];
}

const HI_PRIVACY_NAV: PrivacyNavItem[] = [
  { id: 'collection', title: 'जानकारी का संग्रह' },
  { id: 'usage', title: 'डेटा का उपयोग' },
  { id: 'third-party', title: 'थर्ड-पार्टी साझाकरण' },
  { id: 'rights', title: 'आपके अधिकार' },
];

const HI_PRIVACY_SECTIONS: PrivacySection[] = [
  {
    id: 'collection',
    title: '1. जानकारी का संग्रह (Information Collection)',
    content: (
      <div className="space-y-stack-lg text-on-surface-variant leading-relaxed">
        <p>
          Livengage हमारे क्रिएटर्स, होस्ट्स और पार्टनर एजेंट्स को बेहतर सेवाएं देने के लिए आवश्यक जानकारी एकत्र करता है:
        </p>
        <ul className="list-none space-y-stack-md ml-0">
          <li className="flex gap-stack-md items-start">
            <CheckCircle2 className="w-5 h-5 text-primary mt-1 shrink-0" aria-hidden="true" />
            <span>
              <strong>व्यक्तिगत जानकारी:</strong> आपका नाम, ईमेल पता, WhatsApp/फ़ोन नंबर, शहर, ऐप ID और साप्ताहिक पेआउट के लिए UPI या बैंक विवरण।
            </span>
          </li>
          <li className="flex gap-stack-md items-start">
            <CheckCircle2 className="w-5 h-5 text-primary mt-1 shrink-0" aria-hidden="true" />
            <span>
              <strong>प्रदर्शन डेटा:</strong> पार्टनर ऐप्स से प्राप्त स्ट्रीमिंग घंटे, जुड़ाव और वर्चुअल गिफ्ट मेट्रिक्स।
            </span>
          </li>
          <li className="flex gap-stack-md items-start">
            <CheckCircle2 className="w-5 h-5 text-primary mt-1 shrink-0" aria-hidden="true" />
            <span>
              <strong>कुकीज़ और भाषा प्राथमिकता:</strong> आपकी चुनी हुई भाषा (अंग्रेजी या हिन्दी) और ब्राउज़िंग अनुभव को सहेजने के लिए मानक कुकीज़ का उपयोग किया जाता है।
            </span>
          </li>
        </ul>
      </div>
    ),
  },
  {
    id: 'usage',
    title: '2. हम जानकारी का उपयोग कैसे करते हैं',
    content: (
      <div className="space-y-stack-md text-on-surface-variant leading-relaxed">
        <p>
          एकत्रित जानकारी का उपयोग टैलेंट ऑनबोर्डिंग, एजेंसी सहायता, सही प्लेटफॉर्म चयन (जैसे Chill Chat, Vone App, Livestream, Niki Live) और UPI या बैंक द्वारा साप्ताहिक पेआउट के लिए किया जाता है।
        </p>
        <p>हम किसी भी स्थिति में आपका व्यक्तिगत डेटा मार्केटिंग के लिए किसी तीसरे पक्ष को नहीं बेचते या किराए पर नहीं देते।</p>
      </div>
    ),
  },
  {
    id: 'third-party',
    title: '3. थर्ड-पार्टी प्लेटफॉर्म साझाकरण',
    content: (
      <div className="space-y-stack-md text-on-surface-variant leading-relaxed">
        <p>
          एक आधिकारिक टैलेंट एजेंसी के रूप में, हम केवल आपकी होस्ट/एजेंट प्रोफ़ाइल सक्रिय करने और बोनस ट्रैक करने के लिए अधिकृत पार्टनर ऐप्स (जैसे Vone App, Chill Chat, Livestream, Niki Live, Bigo Live) के साथ आवश्यक विवरण साझा करते हैं।
        </p>
      </div>
    ),
  },
  {
    id: 'rights',
    title: '4. आपके डेटा अधिकार और संपर्क',
    content: (
      <div className="space-y-stack-md text-on-surface-variant leading-relaxed">
        <p>
          आपको अपने व्यक्तिगत डेटा तक पहुंच, सुधार या उसे हटाने का अनुरोध करने का पूरा अधिकार है। किसी भी अनुरोध के लिए कृपया{' '}
          <a href="mailto:support@livengage.com" className="text-primary hover:underline">
            support@livengage.com
          </a>{' '}
          पर संपर्क करें।
        </p>
      </div>
    ),
  },
];

export function PrivacyContent({ navItems, sections }: PrivacyContentProps) {
  const { isHindi } = useI18n();
  const activeNav = isHindi ? HI_PRIVACY_NAV : navItems;
  const activeSections = isHindi ? HI_PRIVACY_SECTIONS : sections;

  const sectionIds = activeNav.map((item) => item.id);
  const activeId = useScrollSpy(sectionIds, 150);

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-12 pb-section">
      <div className="flex flex-col md:flex-row gap-gutter">
        <PrivacySidebar navItems={activeNav} activeId={activeId} />

        <article className="w-full md:w-3/4 max-w-3xl space-y-section">
          {activeSections.map((section, index) => (
            <div key={section.id}>
              <div
                id={section.id}
                className="scroll-mt-32 reveal-on-scroll pb-8 pt-8"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <h2 className="font-headline-lg text-headline-lg mb-stack-lg text-on-surface">
                  {section.title}
                </h2>
                {section.content}
              </div>
              <div className="mt-section h-[1px] bg-outline-variant w-full" />
            </div>
          ))}
        </article>
      </div>
    </section>
  );
}
