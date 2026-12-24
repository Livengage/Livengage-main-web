'use client';

import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  ShieldAlert,
  TrendingUp,
  Users,
} from 'lucide-react';
import { AgentApplicationForm } from '@/components/AgentForm/AgentApplicationForm';
import { HowItWorksSection } from '@/components/HowItWorksSection';
import { PartnerApps } from '@/components/PartnerApps';
import { TrackedWhatsAppLink } from '@/components/TrackedWhatsAppLink';
import { TrackedInviteLink } from '@/components/TrackedInviteLink';
import { EXACT_FEATURED_PARTNER_APPS } from '@/data/featured-partner-apps';
import { VONE_LINKS } from '@/constants/site-stats';
import { useI18n } from '@/lib/i18n';

const EN_AGENT_FAQS = [
  {
    question: 'How do I become an agent and is there any joining fee?',
    answer:
      'Partnering with Livengage as an agent is 100% free with zero registration fees or security deposits. Fill out the short form above and our team will contact you on WhatsApp within 24 hours.',
  },
  {
    question: 'How do agents earn commissions?',
    answer:
      'The more active hosts on your team, the higher commission tier (10%–20%) you unlock. Commissions are paid directly by the platform with zero deductions from hosts. Starter agent income depends on team size and host activity.',
  },
  {
    question: 'Is the agent commission deducted from host earnings?',
    answer:
      'No. Partner platforms pay hosts 100% of their qualified gift and call rewards and fund the agency override commission separately.',
  },
  {
    question: 'How and when are commissions paid in India?',
    answer:
      'Partner commissions are settled weekly via direct UPI (GPay, PhonePe, Paytm) or Indian bank transfer (IMPS/NEFT).',
  },
  {
    question: 'How many hosts do I need to get started?',
    answer:
      'You can start your sub-agency with as few as 5 active hosts. We provide complete recruitment playbooks and onboarding mentorship at zero cost.',
  },
  {
    question: 'Which live streaming apps can I recruit for?',
    answer:
      'You can partner for free on Vone App (Poppo Live), Chill Chat (Chamet India), Livestream, Chamet (Global), Niki Live, and Bigo Live.',
  },
];

const HI_AGENT_FAQS = [
  {
    question: 'Livengage पर एजेंट कैसे बनें और क्या कोई फीस लगती है?',
    answer:
      'Livengage के साथ एजेंट बनना 100% मुफ्त है — कोई रजिस्ट्रेशन फीस या सिक्योरिटी डिपॉजिट नहीं लगता। ऊपर दिया गया छोटा फॉर्म भरें और हमारी टीम 24 घंटे में WhatsApp पर आपसे संपर्क करेगी।',
  },
  {
    question: 'एजेंट्स को कमीशन कैसे मिलता है?',
    answer:
      'जितने अधिक सक्रिय होस्ट्स आपकी टीम में होंगे, उतना अधिक कमीशन टियर (10%–20%) आप प्राप्त करेंगे। यह कमीशन सीधे प्लेटफॉर्म द्वारा दिया जाता है — होस्ट की कमाई से कुछ नहीं कटता। शुरुआती एजेंट्स की कमाई टीम के आकार और होस्ट सक्रियता पर निर्भर करती है।',
  },
  {
    question: 'क्या एजेंट कमीशन होस्ट के पैसों से कटता है?',
    answer:
      'बिल्कुल नहीं। प्लेटफॉर्म होस्ट्स को उनकी पूरी कमाई देता है और एजेंसी पार्टनर को अलग से बोनस कमीशन मिलता है।',
  },
  {
    question: 'भारत में पेआउट कब और कैसे मिलता है?',
    answer:
      'अपनी टीम के होस्ट्स की कमाई पर साप्ताहिक कमीशन सीधे UPI (GPay, PhonePe, Paytm) या भारतीय बैंक खाते (IMPS/NEFT) में भेजा जाता है।',
  },
  {
    question: 'शुरू करने के लिए कितने होस्ट्स चाहिए?',
    answer:
      'आप कम से कम 5 सक्रिय होस्ट्स के साथ अपनी एजेंसी शुरू कर सकते हैं। हम आपको होस्ट भर्ती और ट्रेनिंग के लिए पूरी सहायता देते हैं।',
  },
  {
    question: 'किन-किन ऐप्स के लिए एजेंसी कोड मिल सकता है?',
    answer:
      'आप Vone App (Poppo Live), Chill Chat (Chamet भारत), Livestream, Chamet (वैश्विक), Niki Live और Bigo Live के लिए मुफ्त एजेंसी पार्टनरशिप ले सकते हैं।',
  },
];

export function BecomeAnAgentView() {
  const { isHindi, dict, t } = useI18n();
  const a = dict.agent;
  const faqs = isHindi ? HI_AGENT_FAQS : EN_AGENT_FAQS;

  return (
    <div className="bg-background text-on-background overflow-x-hidden selection:bg-primary-container selection:text-on-primary-container">
      {/* Hero + Inline Application Form */}
      <section className="relative pt-[112px] md:pt-[136px] pb-16 md:pb-20 px-5 sm:px-6 md:px-12 overflow-hidden mesh-gradient">
        <div className="absolute top-[-10%] right-[-5%] w-[520px] h-[520px] bg-secondary-container/25 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-primary-container/25 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-6 z-10 space-y-6">
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary-container/20 border border-secondary-container/30 text-secondary text-xs md:text-sm font-bold uppercase tracking-wider">
              {a.heroBadge}
            </span>

            <h1 className="font-display-lg text-4xl sm:text-5xl lg:text-[56px] font-black text-on-surface dark:text-white leading-[1.08] tracking-tight">
              {a.heroTitlePre}{' '}
              <span className="text-gradient italic pr-1">{a.heroTitleHighlight}</span>
            </h1>

            <p className="font-body-lg text-base md:text-lg text-on-surface-variant dark:text-[#E2E8F0] leading-relaxed max-w-xl">
              {a.heroDesc}
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3.5 pt-1">
              <a
                className="w-full sm:w-auto btn-gradient px-7 py-4 rounded-full text-white font-bold text-base flex items-center justify-center gap-2 hover:scale-[1.02] transition-all shadow-lg min-h-[48px]"
                href="#apply"
              >
                <span>{t('commonButtons.joinAsAgent')}</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                className="w-full sm:w-auto px-7 py-4 rounded-full border-2 border-outline-variant/50 dark:border-white/25 text-on-surface dark:text-white font-bold text-base flex items-center justify-center hover:bg-surface-container transition-colors min-h-[48px]"
                href="#how-it-works"
              >
                {dict.home.howItWorksHeading}
              </a>
              <TrackedInviteLink
                app="vone"
                href={VONE_LINKS.agentDownloadUrl}
                className="w-full sm:w-auto px-6 py-4 rounded-full border-2 border-primary/40 bg-primary/10 text-primary dark:text-[#D2BBFF] font-bold text-base flex items-center justify-center gap-2 hover:bg-primary/20 transition-colors min-h-[48px]"
              >
                <span>{t('commonButtons.downloadVoneApp')}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </TrackedInviteLink>
            </div>

            <div className="glass-card p-5 sm:p-6 rounded-2xl grid grid-cols-3 gap-3 border border-outline-variant/30 dark:border-white/15">
              <div className="text-center">
                <div className="text-primary dark:text-[#D2BBFF] font-black text-xl sm:text-2xl">
                  {a.stat1Val}
                </div>
                <div className="text-on-surface-variant dark:text-[#E2E8F0] text-xs font-semibold mt-1">
                  {a.stat1Label}
                </div>
              </div>
              <div className="text-center border-x border-outline-variant/30 dark:border-white/15 px-2">
                <div className="text-primary dark:text-[#D2BBFF] font-black text-xl sm:text-2xl">
                  {a.stat2Val}
                </div>
                <div className="text-on-surface-variant dark:text-[#E2E8F0] text-xs font-semibold mt-1">
                  {a.stat2Label}
                </div>
              </div>
              <div className="text-center">
                <div className="text-primary dark:text-[#D2BBFF] font-black text-xl sm:text-2xl">
                  {a.stat3Val}
                </div>
                <div className="text-on-surface-variant dark:text-[#E2E8F0] text-xs font-semibold mt-1">
                  {a.stat3Label}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 z-10 w-full">
            <AgentApplicationForm id="apply" />
          </div>
        </div>
      </section>

      <HowItWorksSection />

      {/* Agency Responsibilities Section */}
      <section id="benefits" className="py-20 px-6 md:px-12 bg-surface-container-low dark:bg-[#0B0114]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-xs uppercase font-bold text-primary dark:text-[#D2BBFF] tracking-widest px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 inline-block mb-3">
              {a.respBadge}
            </span>
            <h2 className="font-display-lg text-3xl md:text-5xl font-black text-on-surface dark:text-white mb-4">
              {a.respHeading}
            </h2>
            <p className="font-body-lg text-base md:text-lg text-on-surface-variant dark:text-[#E2E8F0] max-w-2xl mx-auto leading-relaxed">
              {a.respSub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {a.respCards.map((card, i) => {
              const IconComp = i === 0 ? Users : i === 1 ? TrendingUp : BarChart3;
              const borderClass =
                i === 0
                  ? 'border-primary/30'
                  : i === 1
                  ? 'border-secondary/30'
                  : 'border-tertiary/30';
              const iconBgClass =
                i === 0
                  ? 'bg-primary/10 text-primary'
                  : i === 1
                  ? 'bg-secondary/10 text-secondary'
                  : 'bg-tertiary/10 text-tertiary dark:text-[#C3C0FF]';

              return (
                <div
                  key={card.title}
                  className={`p-8 rounded-[28px] glass-card border ${borderClass} space-y-4`}
                >
                  <div
                    className={`w-14 h-14 rounded-2xl ${iconBgClass} flex items-center justify-center mb-4`}
                  >
                    <IconComp className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <h3 className="font-bold text-2xl text-on-surface dark:text-white">
                    {card.title}
                  </h3>
                  <p className="text-on-surface-variant dark:text-[#E2E8F0] text-base leading-relaxed">
                    {card.desc}
                  </p>
                  <ul className="space-y-2.5 pt-2 text-base text-on-surface dark:text-white/95">
                    {card.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Commission Guidelines Section */}
      <section id="revenue" className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="glass-card rounded-[32px] p-8 md:p-14 border border-outline-variant/40 dark:border-white/15 relative overflow-hidden">
          <div className="relative z-10 text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs uppercase font-bold text-secondary tracking-widest px-4 py-1.5 rounded-full bg-secondary/10 border border-secondary/20 inline-block mb-3">
              {a.revBadge}
            </span>
            <h2 className="font-display-md text-3xl md:text-5xl font-black text-on-surface dark:text-white mb-4">
              {a.revHeading}
            </h2>
            <p className="text-on-surface-variant dark:text-[#E2E8F0] text-base md:text-lg leading-relaxed">
              {a.revSub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {a.revTiers.map((tier, idx) => (
              <div
                key={tier.number}
                className={`p-7 rounded-2xl bg-surface dark:bg-white/5 border ${
                  idx === 1 ? 'border-primary/40 shadow-lg' : 'border-outline-variant/30 dark:border-white/10'
                }`}
              >
                <div className="text-sm font-bold text-primary dark:text-[#D2BBFF] uppercase mb-2">
                  {tier.number}
                </div>
                <h3 className="font-bold text-xl text-on-surface dark:text-white mb-2">
                  {tier.title}
                </h3>
                <p className="text-base text-on-surface-variant dark:text-[#E2E8F0] leading-relaxed">
                  {tier.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 p-4 rounded-2xl bg-surface-container/70 dark:bg-white/5 border border-outline-variant/40 flex items-start gap-3 text-xs md:text-sm text-on-surface-variant dark:text-[#E2E8F0] leading-relaxed">
            <ShieldAlert className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
            <p>{a.revDisclaimer}</p>
          </div>
        </div>
      </section>

      <PartnerApps data={{ heading: dict.partnerApps.featuredHeading, apps: EXACT_FEATURED_PARTNER_APPS }} />

      {/* Agent FAQs + WhatsApp Button */}
      <section className="py-20 px-6 md:px-12 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-display-md text-3xl md:text-5xl font-extrabold text-on-surface dark:text-white mb-4">
            {a.faqHeading}
          </h2>
          <p className="text-on-surface-variant dark:text-[#E2E8F0] text-base md:text-lg">
            {a.faqSub}
          </p>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={index}
              className="glass-card rounded-2xl p-6 border border-outline-variant/30 dark:border-white/15 group cursor-pointer"
            >
              <summary className="font-bold text-lg text-on-surface dark:text-white list-none flex justify-between items-center select-none gap-4">
                <span>{faq.question}</span>
                <ChevronDown className="w-5 h-5 text-primary shrink-0 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-base text-on-surface-variant dark:text-[#E2E8F0] leading-relaxed">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-10 text-center">
          <TrackedWhatsAppLink
            app="general"
            source="faq"
            message="Hello Livengage! I want to ask a question about becoming an Agent."
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#25D366] hover:bg-[#128C7E] text-white font-bold text-base shadow-lg transition-colors min-h-[48px]"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            <span>{t('commonButtons.moreQuestionsWhatsapp')}</span>
          </TrackedWhatsAppLink>
        </div>
      </section>
    </div>
  );
}
