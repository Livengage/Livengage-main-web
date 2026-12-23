import type { Metadata } from 'next';
import { BreadcrumbJsonLd, FaqJsonLd } from '@/components/JsonLd';
import { BecomeAnAgentView } from '@/components/agent/BecomeAnAgentView';
import { buildMultilingualMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return buildMultilingualMetadata({
    path: '/become-an-agent',
    enTitle: 'Build Your Own Live Streaming Agency – Livengage',
    enDescription:
      'Start your live streaming agency for free. Recruit hosts, mentor your team, and earn weekly UPI or bank commissions across Vone, Chill Chat, Livestream, and Niki Live.',
    hiTitle: 'एजेंट बनें (Become an Agent India) | मुफ्त एजेंसी शुरू करें – Livengage',
    hiDescription:
      'Livengage के साथ 100% मुफ्त में अपनी लाइव स्ट्रीमिंग एजेंसी शुरू करें। Vone App, Chill Chat, Livestream, Niki और Bigo पर होस्ट्स जोड़ें और हर हफ्ते UPI/बैंक में 10%–20% कमीशन पाएं।',
  });
}

const HINDI_AGENT_FAQS = [
  {
    question: 'Livengage पर एजेंट बनने की कोई फीस लगती है क्या?',
    answer:
      'बिल्कुल नहीं। Livengage के माध्यम से एजेंट बनना और सब-एजेंसी कोड लेना 100% मुफ्त है। किसी को भी एडवांस पेमेंट या रजिस्ट्रेशन शुल्क न दें।',
  },
  {
    question: 'एजेंट को कितना कमीशन मिलता है और पेमेंट कैसे आता है?',
    answer:
      'जितने अधिक सक्रिय होस्ट्स, उतना अधिक कमीशन (10%–20%)। आपकी टीम के होस्ट्स की कमाई पर आपका कमीशन हर हफ्ते सीधे UPI या भारतीय बैंक खाते में भेजा जाता है।',
  },
];

export default function HindiBecomeAnAgentPage() {
  return (
    <main>
      <BreadcrumbJsonLd
        items={[
          { name: 'होम', url: '/hi' },
          { name: 'एजेंट बनें', url: '/hi/become-an-agent' },
        ]}
      />
      <FaqJsonLd faqs={HINDI_AGENT_FAQS} />
      <BecomeAnAgentView />
    </main>
  );
}
