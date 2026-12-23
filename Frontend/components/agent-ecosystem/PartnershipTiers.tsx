'use client';

import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { PartnershipTier } from '@/types/agent-ecosystem';
import { useI18n } from '@/lib/i18n';

interface PartnershipTiersProps {
  tiers: PartnershipTier[];
}

const EN_TIERS: PartnershipTier[] = [
  {
    id: 'tier-1',
    number: '01',
    title: 'Weekly UPI & Bank Commission',
    subtitle: 'Weekly Settlements',
    features: [
      'Earn commissions via UPI or bank transfer on your host team earnings.',
      'The more active hosts you mentor, the higher commission tier (10%–20%) you unlock.',
      'Zero hidden fees — hosts always receive 100% of their platform payout.',
    ],
  },
  {
    id: 'tier-2',
    number: '02',
    title: 'Build Your Sub-Agency',
    subtitle: 'Free Onboarding & Code',
    isHighlight: true,
    features: [
      'Recruit hosts, guide them consistently, and grow your monthly agency volume.',
      'Monitor team hours and commission balances transparently in the official dashboard.',
      'Starter earnings depend on active hosts and team consistency.',
    ],
  },
  {
    id: 'tier-3',
    number: '03',
    title: 'Dedicated Training & Support',
    subtitle: '24/7 WhatsApp Help',
    features: [
      'Start your agency free — we provide onboarding training and operational support.',
      'Recruitment templates, host orientation checklists, and retention guidance.',
      '24/7 priority support via Livengage’s official WhatsApp coordinator desk.',
    ],
  },
];

const HI_TIERS: PartnershipTier[] = [
  {
    id: 'tier-1',
    number: '01',
    title: 'साप्ताहिक UPI और बैंक कमीशन',
    subtitle: 'साप्ताहिक भुगतान',
    features: [
      'अपनी टीम के होस्ट्स की कमाई पर हर हफ्ते UPI या बैंक में कमीशन कमाएं।',
      'जितने अधिक सक्रिय होस्ट्स, उतना अधिक कमीशन (10%–20%) टियर अनलॉक करें।',
      'शून्य छिपे शुल्क — होस्ट्स की कमाई से कोई कटौती नहीं होती।',
    ],
  },
  {
    id: 'tier-2',
    number: '02',
    title: 'अपनी सब-एजेंसी बनाएं',
    subtitle: 'मुफ्त ऑनबोर्डिंग और कोड',
    isHighlight: true,
    features: [
      'होस्ट्स जोड़ें, उन्हें गाइड करें और हर महीने अपनी एजेंसी बढ़ाएं।',
      'आधिकारिक डैशबोर्ड पर अपनी टीम का प्रदर्शन रियल-टाइम देखें।',
      'शुरुआती एजेंट्स की कमाई टीम साइज और होस्ट सक्रियता पर निर्भर करती है।',
    ],
  },
  {
    id: 'tier-3',
    number: '03',
    title: 'समर्पित ट्रेनिंग और सहायता',
    subtitle: '24/7 WhatsApp सहायता',
    features: [
      'मुफ्त में एजेंसी शुरू करें — हम ट्रेनिंग और पूरी सहायता देंगे।',
      'होस्ट भर्ती पोस्टर, हिंदी/अंग्रेजी गाइड और रिटेंशन टिप्स।',
      'आधिकारिक WhatsApp टीम द्वारा 24/7 प्राथमिकता सहायता।',
    ],
  },
];

export function PartnershipTiers({ tiers: _tiers }: PartnershipTiersProps) {
  const { isHindi, dict, t } = useI18n();
  const eco = dict.agent.ecosystem;
  const activeTiers = isHindi ? HI_TIERS : EN_TIERS;

  return (
    <section className="py-section px-6 md:px-12 bg-background dark:bg-background relative overflow-hidden pb-[80px]">
      <div className="max-w-7xl mx-auto relative z-10 pt-7">
        <div className="text-center mb-20 space-y-4 reveal-on-scroll">
          <h2 className="font-display-lg text-4xl md:text-5xl text-on-surface dark:text-white">
            {eco.tiersHeading}
          </h2>
          <p className="font-body-lg text-lg text-on-surface-variant dark:text-[#CBD5E1] max-w-2xl mx-auto leading-relaxed">
            {eco.tiersSub}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {activeTiers.map((tier, index) => {
            const isHighlight = tier.isHighlight;
            return (
              <div
                key={tier.id}
                className={`relative group reveal-on-scroll ${isHighlight ? 'md:-translate-y-4' : ''}`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div
                  className={`relative h-full flex flex-col p-10 rounded-[32px] transition-all duration-500 hover:-translate-y-2 backdrop-blur-3xl ${
                    isHighlight
                      ? 'bg-gradient-to-b from-primary/20 to-surface-container border-2 border-primary/50 dark:border-primary shadow-2xl'
                      : 'bg-white/70 dark:bg-[#0B0114]/80 border border-outline-variant/50 dark:border-white/10 shadow-xl'
                  }`}
                >
                  {isHighlight && (
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-xs font-bold uppercase tracking-wider py-1 px-4 rounded-full shadow-lg">
                      {isHindi ? 'सबसे लोकप्रिय' : 'Most Popular'}
                    </div>
                  )}

                  <div className="mb-8 border-b border-outline-variant/30 dark:border-white/10 pb-8">
                    <div className="text-on-surface-variant dark:text-[#CBD5E1] font-bold tracking-widest text-sm uppercase mb-2">
                      {isHindi ? `स्तर ${tier.number}` : `Tier ${tier.number}`}
                    </div>
                    <h3 className={`font-display-lg text-2xl md:text-3xl mb-2 ${isHighlight ? 'text-primary' : 'text-on-surface dark:text-white'}`}>
                      {tier.title}
                    </h3>
                    <div className="font-bold text-lg text-on-surface-variant dark:text-white/70">
                      {tier.subtitle}
                    </div>
                  </div>

                  <ul className="space-y-5 text-on-surface dark:text-white/85 mb-10 flex-grow font-body-md">
                    {tier.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2
                          className={`w-5 h-5 shrink-0 ${isHighlight ? 'text-primary' : 'text-secondary'}`}
                          aria-hidden="true"
                        />
                        <span className="leading-tight pt-0.5">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/become-an-agent#apply"
                    className={`w-full py-4 rounded-xl font-bold transition-all text-center flex items-center justify-center ${
                      isHighlight
                        ? 'btn-gradient text-white shadow-lg hover:shadow-primary/50'
                        : 'bg-surface-container-high dark:bg-white/5 text-on-surface dark:text-white hover:bg-surface-container-highest dark:hover:bg-white/10 border border-outline-variant/50 dark:border-white/10'
                    }`}
                  >
                    {t('commonButtons.applyNow')}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
