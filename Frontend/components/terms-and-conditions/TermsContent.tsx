'use client';

import { CheckCircle2, CreditCard, Info, Wallet } from 'lucide-react';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import { TermsNavItem, TermsSection } from '@/types/terms-and-conditions';
import { TermsSidebar } from './TermsSidebar';
import { useI18n } from '@/lib/i18n';

interface TermsContentProps {
  navItems: TermsNavItem[];
  sections: TermsSection[];
}

const HI_TERMS_NAV: TermsNavItem[] = [
  { id: 'introduction', title: '1. परिचय' },
  { id: 'conduct', title: '2. एजेंसी आचरण' },
  { id: 'payment', title: '3. पेआउट शर्तें' },
  { id: 'platform', title: '4. थर्ड-पार्टी प्लेटफॉर्म्स' },
  { id: 'termination', title: '5. समाप्ति नियम' },
  { id: 'liability', title: '6. दायित्व सीमा' },
];

const HI_TERMS_SECTIONS: TermsSection[] = [
  {
    id: 'introduction',
    title: '1. परिचय (Introduction)',
    content: (
      <div className="space-y-6 text-on-surface-variant font-body-md text-body-md leading-relaxed">
        <p>
          Livengage में आपका स्वागत है। ये नियम एवं शर्तें (&quot;शर्तें&quot;) होस्ट या एजेंट के रूप में Livengage एजेंसी नेटवर्क में आपकी भागीदारी को नियंत्रित करती हैं।
        </p>
        <div className="flex items-start gap-4 bg-primary/5 p-6 rounded-lg border-l-4 border-primary">
          <Info className="w-6 h-6 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-primary font-medium">
            Livengage एक स्वतंत्र टैलेंट एजेंसी के रूप में कार्य करता है जो क्रिएटर्स को थर्ड-पार्टी लाइव स्ट्रीमिंग ऐप्स से जोड़ता है। हम स्वयं इन स्ट्रीमिंग ऐप्स के मालिक या संचालक नहीं हैं।
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 'conduct',
    title: '2. एजेंसी आचरण (Agency Conduct)',
    content: (
      <div className="space-y-6 text-on-surface-variant font-body-md text-body-md leading-relaxed">
        <p>शीर्ष ऐप्स के साथ हमारी पार्टनर स्थिति बनाए रखने के लिए सभी होस्ट्स और सब-एजेंट्स को इन मानकों का पालन करना आवश्यक है:</p>
        <ul className="list-none space-y-4">
          <li className="flex gap-4">
            <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong>प्रामाणिकता:</strong> व्यूअरशिप या वर्चुअल गिफ्ट्स बढ़ाने के लिए किसी भी अनधिकृत बॉट या फर्जी तरीके का उपयोग वर्जित है।
            </span>
          </li>
          <li className="flex gap-4">
            <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong>अनुपालन:</strong> आप जिस भी थर्ड-पार्टी ऐप पर स्ट्रीमिंग कर रहे हैं, उसके कम्युनिटी दिशानिर्देशों और सेवा शर्तों का पूर्ण पालन अनिवार्य है।
            </span>
          </li>
          <li className="flex gap-4">
            <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong>पारदर्शिता:</strong> एजेंट्स को अपने होस्ट्स के साथ ईमानदार और स्पष्ट संवाद बनाए रखना होगा।
            </span>
          </li>
        </ul>
      </div>
    ),
  },
  {
    id: 'payment',
    title: '3. पेआउट शर्तें (Payout Terms)',
    content: (
      <div className="space-y-6 text-on-surface-variant font-body-md text-body-md leading-relaxed">
        <p>Livengage पार्टनर ऐप्स पर आपके प्रदर्शन के आधार पर सुरक्षित और पारदर्शी भुगतान प्रक्रिया सुनिश्चित करता है।</p>
        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <div className="border border-outline-variant p-6 rounded-xl bg-surface-container-low">
            <h3 className="text-primary font-bold mb-3 flex items-center gap-2">
              <CreditCard className="w-5 h-5" aria-hidden="true" /> होस्ट पेआउट
            </h3>
            <p className="text-sm">
              कमाई की गणना प्राप्त वर्चुअल गिफ्ट्स और स्ट्रीमिंग घंटों के आधार पर की जाती है। UPI और भारतीय बैंक ट्रांसफर के माध्यम से साप्ताहिक निपटान होता है।
            </p>
          </div>
          <div className="border border-outline-variant p-6 rounded-xl bg-surface-container-low">
            <h3 className="text-primary font-bold mb-3 flex items-center gap-2">
              <Wallet className="w-5 h-5" aria-hidden="true" /> एजेंट कमीशन
            </h3>
            <p className="text-sm">
              एजेंट्स अपने जोड़े गए होस्ट्स के सक्रिय वॉल्यूम पर प्लेटफॉर्म-प्रदत्त कमीशन अर्जित करते हैं।
            </p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'platform',
    title: '4. थर्ड-पार्टी प्लेटफॉर्म्स',
    content: (
      <div className="space-y-6 text-on-surface-variant font-body-md text-body-md leading-relaxed">
        <p>
          Livengage आपको स्वतंत्र प्लेटफॉर्म्स (जैसे Chill Chat, Vone App, Livestream, Niki Live, Bigo Live) पर जोड़ता है। नियम उल्लंघन के कारण किसी खाते पर प्रतिबंध लगने की स्थिति में हम अपील में सहायता करते हैं, किंतु खाता बहाली की गारंटी प्लेटफॉर्म नीतियों के अधीन है।
        </p>
      </div>
    ),
  },
  {
    id: 'termination',
    title: '5. समाप्ति नियम (Termination)',
    content: (
      <div className="space-y-6 text-on-surface-variant font-body-md text-body-md leading-relaxed">
        <p>
          नियमों के गंभीर उल्लंघन की स्थिति में Livengage नेटवर्क सदस्यता समाप्त करने का अधिकार सुरक्षित रखता है। आप भी ऐप के मानक अनबाइंडिंग नियमों के अनुसार एजेंसी छोड़ सकते हैं।
        </p>
      </div>
    ),
  },
  {
    id: 'liability',
    title: '6. दायित्व सीमा (Limitation of Liability)',
    content: (
      <div className="space-y-6 text-on-surface-variant font-body-md text-body-md leading-relaxed">
        <p>
          Livengage &quot;जैसा है&quot; आधार पर सहायता सेवाएं प्रदान करता है। थर्ड-पार्टी ऐप्स की तकनीकी खराबी या नीतिगत प्रतिबंधों से होने वाली किसी अप्रत्यक्ष हानि के लिए एजेंसी उत्तरदायी नहीं होगी।
        </p>
      </div>
    ),
  },
];

export function TermsContent({ navItems, sections }: TermsContentProps) {
  const { isHindi } = useI18n();
  const activeNav = isHindi ? HI_TERMS_NAV : navItems;
  const activeSections = isHindi ? HI_TERMS_SECTIONS : sections;

  const sectionIds = activeNav.map((item) => item.id);
  const activeId = useScrollSpy(sectionIds, 150);

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-12 pb-section">
      <div className="flex flex-col md:flex-row gap-gutter">
        <TermsSidebar navItems={activeNav} activeId={activeId} />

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
