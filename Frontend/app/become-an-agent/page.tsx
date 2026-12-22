import type { Metadata } from 'next';
import { AgentApplicationForm } from '@/components/AgentForm/AgentApplicationForm';
import { PartnerApps } from '@/components/PartnerApps';
import { HowItWorksSection } from '@/components/HowItWorksSection';
import { TrackedWhatsAppLink } from '@/components/TrackedWhatsAppLink';
import { TrackedInviteLink } from '@/components/TrackedInviteLink';
import { fetchAPI, getBecomeAnAgentPageQuery } from '@/lib/api';
import { BreadcrumbJsonLd, FaqJsonLd } from '@/components/JsonLd';
import {
  BECOME_AN_AGENT_HERO,
  BECOME_AN_AGENT_REVENUE_MODEL,
} from '@/constants/become-an-agent';
import { EXACT_FEATURED_PARTNER_APPS } from '@/data/featured-partner-apps';
import { SITE_STATS, VONE_LINKS } from '@/constants/site-stats';
import {
  ArrowRight,
  CheckCircle2,
  TrendingUp,
  Users,
  BarChart3,
  ChevronDown,
  MessageCircle,
  ShieldAlert,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Build Your Own Live Streaming Agency – Livengage',
  description:
    'Apni live streaming agency free mein shuru karein. Hosts jodo, unhe guide karo, aur har hafte UPI/Bank mein commission kamao.',
  alternates: {
    canonical: 'https://www.livengage.com/become-an-agent',
    languages: {
      'en-IN': 'https://www.livengage.com/become-an-agent',
      'hi-IN': 'https://www.livengage.com/hi/become-an-agent',
      en: 'https://www.livengage.com/become-an-agent',
      'x-default': 'https://www.livengage.com/become-an-agent',
    },
  },
  openGraph: {
    title: 'Build Your Own Live Streaming Agency – Livengage',
    description:
      'Apni live streaming agency free mein shuru karein. Hosts jodo, unhe guide karo, aur har hafte UPI/Bank mein commission kamao.',
    url: 'https://www.livengage.com/become-an-agent',
    siteName: 'Livengage',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Build Your Own Live Streaming Agency – Livengage',
    description:
      'Apni live streaming agency free mein shuru karein. Hosts jodo, unhe guide karo, aur har hafte UPI/Bank mein commission kamao.',
    images: ['/og-image.png'],
  },
};

export const revalidate = 0;

const AGENT_FAQS = [
  {
    question: 'Agent kaise bante hain aur kitni fees lagti hai?',
    answer:
      'Livengage ke saath agent banna 100% free hai — koi registration ya joining fees nahi lagti. Upar diya gaya short form bharein aur hamari team 24 ghante mein aapko WhatsApp par guide karegi.',
  },
  {
    question: 'Agents ko commission kaise milta hai?',
    answer:
      'Jitne zyada active hosts, utna zyada commission (10%–20%). Yeh commission seedha platform deta hai — host ki kamai se kuch nahi kat-ta. Shuruaati agents ki kamai team size aur host activity par depend karti hai.',
  },
  {
    question: 'Kya agent commission host ke paison se kat-ta hai?',
    answer:
      'Bilkul nahi. Platform hosts ko unki poori kamai deta hai aur agency partner ko alag se commission bonus milta hai.',
  },
  {
    question: 'India mein payout kaise aur kab milta hai?',
    answer:
      'Apni team ke hosts ki kamai par commission kamao – har hafte UPI (GPay, PhonePe, Paytm) ya direct Indian bank transfer (IMPS/NEFT) mein payout milta hai.',
  },
  {
    question: 'Shuru karne ke liye kitne hosts chahiye?',
    answer:
      'Aap kam se kam 5 active hosts ke saath apni agency shuru kar sakte hain. Hum aapko host dhoondhne aur unhe train karne ke liye poora support dete hain.',
  },
  {
    question: 'Kaun-kaun se apps ke liye agency mil sakti hai?',
    answer:
      'Aap Vone (Poppo Live), Chill Chat (Chamet), Livestream, Chamet, Niki Live, aur Bigo Live ke liye free agency partnership le sakte hain.',
  },
];

export default async function BecomeAnAgentPage() {
  try {
    const query = getBecomeAnAgentPageQuery();
    await fetchAPI(`/api/become-an-agent-page?${query}`);
  } catch (err) {
    console.warn('[BecomeAnAgentPage] Fallback data used:', err);
  }

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Become an Agent', url: '/become-an-agent' },
  ];

  return (
    <main className="bg-background text-on-background overflow-x-hidden selection:bg-primary-container selection:text-on-primary-container">
      <BreadcrumbJsonLd items={breadcrumbs} />
      <FaqJsonLd faqs={AGENT_FAQS} />

      {/* Hero + Inline Application Form (Desktop: beside headline; Mobile: right after hero & stats) */}
      <section className="relative pt-[112px] md:pt-[136px] pb-16 md:pb-20 px-5 sm:px-6 md:px-12 overflow-hidden mesh-gradient">
        <div className="absolute top-[-10%] right-[-5%] w-[520px] h-[520px] bg-secondary-container/25 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-primary-container/25 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Headline, Hinglish Pitch, CTAs, and Verified Stats */}
          <div className="lg:col-span-6 z-10 space-y-6">
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary-container/20 border border-secondary-container/30 text-secondary text-xs md:text-sm font-bold uppercase tracking-wider">
              {BECOME_AN_AGENT_HERO.badge}
            </span>

            <h1 className="font-display-lg text-4xl sm:text-5xl lg:text-[58px] font-black text-on-surface dark:text-white leading-[1.08] tracking-tight">
              Apni Live Streaming{' '}
              <span className="text-gradient italic pr-1">Agency Shuru Karein</span>
            </h1>

            <p className="font-body-lg text-base md:text-lg text-on-surface-variant dark:text-[#E2E8F0] leading-relaxed max-w-xl">
              {BECOME_AN_AGENT_HERO.description}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-3.5 pt-1">
              <a
                className="w-full sm:w-auto btn-gradient px-7 py-4 rounded-full text-white font-bold text-base flex items-center justify-center gap-2 hover:scale-[1.02] transition-all shadow-lg min-h-[48px]"
                href="#apply"
              >
                <span>Join as an Agent</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                className="w-full sm:w-auto px-7 py-4 rounded-full border-2 border-outline-variant/50 dark:border-white/25 text-on-surface dark:text-white font-bold text-base flex items-center justify-center hover:bg-surface-container transition-colors min-h-[48px]"
                href="#how-it-works"
              >
                Kaise Kaam Karta Hai
              </a>
              <TrackedInviteLink
                app="vone"
                href={VONE_LINKS.agentDownloadUrl}
                className="w-full sm:w-auto px-6 py-4 rounded-full border-2 border-primary/40 bg-primary/10 text-primary dark:text-[#D2BBFF] font-bold text-base flex items-center justify-center gap-2 hover:bg-primary/20 transition-colors min-h-[48px]"
              >
                <span>Download VONE App</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </TrackedInviteLink>
            </div>

            {/* Stats Strip (shown right above form on mobile, inside left column on desktop) */}
            <div className="glass-card p-5 sm:p-6 rounded-2xl grid grid-cols-3 gap-3 border border-outline-variant/30 dark:border-white/15">
              <div className="text-center">
                <div className="text-primary dark:text-[#D2BBFF] font-black text-xl sm:text-2xl">
                  10%–20%
                </div>
                <div className="text-on-surface-variant dark:text-[#E2E8F0] text-xs font-semibold mt-1">
                  Commission Tier
                </div>
              </div>
              <div className="text-center border-x border-outline-variant/30 dark:border-white/15 px-2">
                <div className="text-primary dark:text-[#D2BBFF] font-black text-xl sm:text-2xl">
                  Weekly
                </div>
                <div className="text-on-surface-variant dark:text-[#E2E8F0] text-xs font-semibold mt-1">
                  UPI / Bank Payout
                </div>
              </div>
              <div className="text-center">
                <div className="text-primary dark:text-[#D2BBFF] font-black text-xl sm:text-2xl">
                  {SITE_STATS.costToJoin.includes('Free') ? '100% Free' : SITE_STATS.costToJoin}
                </div>
                <div className="text-on-surface-variant dark:text-[#E2E8F0] text-xs font-semibold mt-1">
                  Zero Joining Fees
                </div>
              </div>
            </div>
          </div>

          {/* Right Column on Desktop / Immediately after Hero+Stats on Mobile */}
          <div className="lg:col-span-6 z-10 w-full">
            <AgentApplicationForm id="apply" />
          </div>
        </div>
      </section>

      {/* 5-Step Flow: Kaise Kaam Karta Hai */}
      <HowItWorksSection />

      {/* Agency Responsibilities Section */}
      <section id="benefits" className="py-20 px-6 md:px-12 bg-surface-container-low dark:bg-[#0B0114]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-xs uppercase font-bold text-primary dark:text-[#D2BBFF] tracking-widest px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 inline-block mb-3">
              Free Mein Agency Shuru Karo
            </span>
            <h2 className="font-display-lg text-3xl md:text-5xl font-black text-on-surface dark:text-white mb-4">
              Free mein agency shuru karo, hum training aur support denge.
            </h2>
            <p className="font-body-lg text-base md:text-lg text-on-surface-variant dark:text-[#E2E8F0] max-w-2xl mx-auto leading-relaxed">
              Hosts jodo, unhe guide karo, aur har mahine kamao. Hum aapko agency codes, tracking dashboard aur 24/7 support dete hain.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-[28px] glass-card border border-primary/30 space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                <Users className="w-7 h-7" aria-hidden="true" />
              </div>
              <h3 className="font-bold text-2xl text-on-surface dark:text-white">
                Hosts Jodo &amp; Onboard Karein
              </h3>
              <p className="text-on-surface-variant dark:text-[#E2E8F0] text-base leading-relaxed">
                Instagram, YouTube ya apne network se interested creators ko onboard karein aur unhe sahi app par register karwayein.
              </p>
              <ul className="space-y-2.5 pt-2 text-base text-on-surface dark:text-white/95">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" /> Free creator onboarding</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" /> Instant agency code assignment</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" /> Multi-app agency access</li>
              </ul>
            </div>

            <div className="p-8 rounded-[28px] glass-card border border-secondary/30 space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary mb-4">
                <TrendingUp className="w-7 h-7" aria-hidden="true" />
              </div>
              <h3 className="font-bold text-2xl text-on-surface dark:text-white">
                Guide &amp; Support Karein
              </h3>
              <p className="text-on-surface-variant dark:text-[#E2E8F0] text-base leading-relaxed">
                Hosts ko camera lighting, audio clarity aur regular evening live timings ke liye simple guidance dein.
              </p>
              <ul className="space-y-2.5 pt-2 text-base text-on-surface dark:text-white/95">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" /> Simple onboarding checklists</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" /> Daily milestone tracking</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" /> Friendly PK event support</li>
              </ul>
            </div>

            <div className="p-8 rounded-[28px] glass-card border border-tertiary/30 space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-tertiary/10 flex items-center justify-center text-tertiary dark:text-[#C3C0FF] mb-4">
                <BarChart3 className="w-7 h-7" aria-hidden="true" />
              </div>
              <h3 className="font-bold text-2xl text-on-surface dark:text-white">
                Weekly Commission Payouts
              </h3>
              <p className="text-on-surface-variant dark:text-[#E2E8F0] text-base leading-relaxed">
                Apni team ke hosts ki kamai par commission kamao – har hafte UPI/Bank mein seedha settlement.
              </p>
              <ul className="space-y-2.5 pt-2 text-base text-on-surface dark:text-white/95">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" /> Real-time earnings dashboard</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" /> Har hafte UPI / Bank payout</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" /> 24/7 WhatsApp partner help</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Transparent Commission Tiers (Realistic conditional claims + immediate disclaimer) */}
      <section id="revenue" className="py-20 px-6 md:px-12 bg-white dark:bg-[#1F0233]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs uppercase font-bold text-primary dark:text-[#D2BBFF] tracking-widest px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 inline-block mb-4">
              Commission Architecture
            </span>
            <h2 className="font-display-lg text-3xl md:text-5xl font-black text-on-surface dark:text-white mb-4">
              {BECOME_AN_AGENT_REVENUE_MODEL.heading}
            </h2>
            <p className="font-body-lg text-base md:text-lg text-on-surface-variant dark:text-[#E2E8F0] mb-8 leading-relaxed">
              {BECOME_AN_AGENT_REVENUE_MODEL.description}
            </p>

            <div className="space-y-5">
              {BECOME_AN_AGENT_REVENUE_MODEL.tiers.map((tier) => (
                <div
                  key={tier.id}
                  className="glass-card p-6 rounded-2xl border border-outline-variant/30 dark:border-white/15 flex items-start gap-5"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center font-bold text-xl text-primary dark:text-[#D2BBFF] shrink-0">
                    {tier.number}
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-on-surface dark:text-white mb-1">
                      {tier.title}
                    </h3>
                    <p className="text-base text-on-surface-variant dark:text-[#E2E8F0] leading-relaxed">
                      {tier.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-8 md:p-10 rounded-[32px] bg-gradient-to-br from-primary/10 via-background to-secondary/10 border border-primary/25 shadow-xl space-y-6">
            <h3 className="font-bold text-2xl text-on-surface dark:text-white flex items-center gap-2">
              <BarChart3 className="w-6 h-6 text-primary" aria-hidden="true" />
              <span>Agency Earning Guidelines</span>
            </h3>
            <p className="text-base text-on-surface-variant dark:text-[#E2E8F0] leading-relaxed">
              Jitne zyada active hosts, utna zyada commission (10%–20%). Apni team ke hosts ki kamai par commission kamao – har hafte UPI/Bank mein.
            </p>
            <div className="p-5 rounded-2xl bg-surface dark:bg-[#0B0114] border border-outline-variant/30 dark:border-white/15 space-y-2">
              <p className="font-bold text-base text-on-surface dark:text-white">
                Realistic Earnings Note
              </p>
              <p className="text-base text-on-surface-variant dark:text-[#E2E8F0] leading-relaxed">
                Shuruaati agents ki kamai team size aur host activity par depend karti hai. Aapke hosts apni poori kamai rakhte hain aur platform aapko alag se agency commission deta hai.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3 text-xs md:text-sm text-on-surface-variant dark:text-[#E2E8F0]">
              <ShieldAlert className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" aria-hidden="true" />
              <p>{BECOME_AN_AGENT_REVENUE_MODEL.projection.disclaimer}</p>
            </div>
            <a
              href="#apply"
              className="w-full btn-gradient py-4 px-6 rounded-full text-white font-bold text-base flex items-center justify-center gap-2 shadow-lg min-h-[48px]"
            >
              <span>Apply Karein – Free</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Agent FAQs */}
      <section className="py-20 px-6 md:px-12 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs uppercase font-bold text-primary dark:text-[#D2BBFF] tracking-widest px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 inline-block mb-3">
            Agency Owner FAQ
          </span>
          <h2 className="font-display-md text-3xl md:text-5xl font-extrabold text-on-surface dark:text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-on-surface-variant dark:text-[#E2E8F0] text-base md:text-lg">
            Agent registration, commission tiers aur weekly UPI payout se jude aam sawal.
          </p>
        </div>
        <div className="space-y-4">
          {AGENT_FAQS.map((faq, index) => (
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
            message="Hello Livengage! Mujhe Agent ban-ne ke baare mein aur sawal poochhne hain."
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#25D366] hover:bg-[#128C7E] text-white font-bold text-base shadow-lg transition-colors min-h-[48px]"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            <span>Aur sawal? WhatsApp karein</span>
          </TrackedWhatsAppLink>
        </div>
      </section>

      {/* Featured Partner Apps */}
      <PartnerApps data={{ heading: 'Featured Partner Apps', apps: EXACT_FEATURED_PARTNER_APPS }} />
    </main>
  );
}
