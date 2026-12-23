'use client';

import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import { TrackedWhatsAppLink } from '@/components/TrackedWhatsAppLink';
import { useI18n } from '@/lib/i18n';

const EN_TOPICS = [
  {
    title: 'How to Onboard New Hosts to Your Team',
    desc: 'Step-by-step instructions for sharing your agency code, completing face verification, and activating hosts within 24 hours.',
    href: '/become-an-agent#benefits',
  },
  {
    title: 'Understanding Agency Commission Tiers',
    desc: 'How tier overrides work on Chill Chat (Chamet), Vone (Poppo), Livestream, and Niki Live with real INR/USD rules.',
    href: '/blog/how-to-build-a-live-streaming-agency',
  },
  {
    title: 'Weekly Payout Schedules & Bank Setup',
    desc: 'Everything about weekly cutoff cycles, UPI transfer setup, and verified Indian bank IMPS/NEFT payouts.',
    href: '/become-an-agent',
  },
  {
    title: 'App Community Policies & Ban Appeals',
    desc: 'Guidelines on content standards, safe broadcasting, and official appeal support for host accounts.',
    href: '/terms-and-conditions',
  },
];

const HI_TOPICS = [
  {
    title: 'अपनी टीम में नए होस्ट्स को कैसे जोड़ें',
    desc: 'अपना एजेंसी कोड साझा करने, फेस वेरिफिकेशन पूरा कराने और 24 घंटे में होस्ट सक्रिय करने के चरणबद्ध निर्देश।',
    href: '/become-an-agent#benefits',
  },
  {
    title: 'एजेंसी कमीशन टियर को समझें',
    desc: 'Chill Chat (Chamet), Vone (Poppo), Livestream और Niki Live पर कमीशन टियर और INR/USD नियमों की पूरी जानकारी।',
    href: '/blog/how-to-build-a-live-streaming-agency',
  },
  {
    title: 'साप्ताहिक पेआउट शेड्यूल और बैंक सेटअप',
    desc: 'साप्ताहिक सेटलमेंट कटऑफ, UPI ट्रांसफर नियम और भारतीय बैंक खाता सत्यापन की संपूर्ण जानकारी।',
    href: '/become-an-agent',
  },
  {
    title: 'ऐप कम्युनिटी नियम और बैन अपील',
    desc: 'कंटेंट मानकों, सुरक्षित ब्रॉडकास्टिंग और होस्ट अकाउंट अपील की आधिकारिक प्रक्रिया से जुड़े दिशानिर्देश।',
    href: '/terms-and-conditions',
  },
];

export function AgentHelpView() {
  const { isHindi, dict, t } = useI18n();
  const h = dict.agent.help;
  const topics = isHindi ? HI_TOPICS : EN_TOPICS;

  return (
    <section className="px-6 md:px-12 max-w-7xl mx-auto py-16">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-4">
          {h.badge}
        </span>
        <h1 className="font-display-lg text-4xl md:text-5xl font-black text-on-surface dark:text-white mb-6">
          {h.title}
        </h1>
        <p className="text-on-surface-variant text-lg leading-relaxed">{h.description}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {topics.map((topic, i) => (
          <div
            key={i}
            className="glass-card p-8 rounded-3xl border border-outline-variant/30 flex flex-col justify-between hover:border-primary/50 transition-all"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6">
                <BookOpen className="w-6 h-6" aria-hidden="true" />
              </div>
              <h2 className="font-bold text-xl text-on-surface dark:text-white mb-3">
                {topic.title}
              </h2>
              <p className="text-sm text-on-surface-variant leading-relaxed mb-6">{topic.desc}</p>
            </div>
            <Link
              href={topic.href}
              className="text-primary font-bold flex items-center gap-1.5 text-sm hover:underline"
            >
              <span>{t('commonButtons.readMore')}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        ))}
      </div>

      <div className="glass-card p-10 rounded-3xl border border-outline-variant/30 text-center max-w-2xl mx-auto">
        <h2 className="font-bold text-2xl text-on-surface dark:text-white mb-3">{h.ctaHeading}</h2>
        <p className="text-on-surface-variant text-sm mb-6">{h.ctaDesc}</p>
        <TrackedWhatsAppLink
          app="general"
          source="agent_help_cta"
          message="Hi Livengage, I need assistance with my agency account"
          className="btn-gradient inline-flex items-center gap-2 px-8 py-4 rounded-full text-white font-bold text-sm shadow-lg hover:scale-105 transition-all"
        >
          <span>{h.ctaBtn}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </TrackedWhatsAppLink>
      </div>
    </section>
  );
}
