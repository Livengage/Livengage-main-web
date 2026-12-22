'use client';

import { trackInviteLinkClick } from '@/lib/analytics';
import { VONE_LINKS } from '@/constants/site-stats';
import { HostApplicationForm } from './HostApplicationForm';
import { ArrowRight } from 'lucide-react';

interface HeroData {
  badge?: string;
  heading?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  tertiaryCtaLabel?: string;
  tertiaryCtaHref?: string;
}

interface HeroSectionProps {
  data?: HeroData;
}

export function HeroSection({ data }: HeroSectionProps) {
  if (!data) return null;

  const {
    badge = 'Live Streaming Careers',
    description,
    primaryCtaLabel = 'Apply as a Host',
    primaryCtaHref = '#apply',
    secondaryCtaLabel = 'Join Vone with our invite link',
    secondaryCtaHref = VONE_LINKS.hostInviteUrl,
    tertiaryCtaLabel = 'Download VONE App',
    tertiaryCtaHref = VONE_LINKS.agentDownloadUrl,
  } = data;

  const cleanDescription =
    (description || '')
      .replace(/and real growth guaranteed\./gi, 'with dedicated mentor support and weekly payouts.')
      .replace(/real growth guaranteed/gi, 'dedicated talent mentorship') ||
    'Vone, Chill Chat, Livestream aur Niki Live par live streaming karke har hafte UPI ya bank transfer mein payout paayein. 100% free registration.';

  return (
    <section className="relative pt-[112px] md:pt-[136px] pb-16 md:pb-20 flex items-center overflow-hidden mesh-gradient">
      <div className="absolute top-[-10%] right-[-5%] w-[520px] h-[520px] bg-secondary-container/25 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-primary-container/25 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Headline, Description, CTAs + Stats strip */}
        <div className="lg:col-span-6 text-on-surface dark:text-white space-y-6">
          {badge && (
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary-container/20 border border-secondary-container/30 text-secondary text-xs md:text-sm font-bold uppercase tracking-wider">
              {badge}
            </span>
          )}

          <h1 className="font-display-lg text-4xl sm:text-5xl lg:text-[58px] font-black text-on-surface dark:text-white tracking-tight leading-[1.08]">
            Become a <span className="text-gradient italic pr-1">Live Streaming Host</span> &amp; Earn Weekly
          </h1>

          <p className="text-on-surface-variant dark:text-[#E2E8F0] text-base md:text-lg max-w-xl leading-relaxed">
            {cleanDescription}
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap gap-3.5 pt-1">
            <a
              className="w-full sm:w-auto btn-gradient px-7 py-4 rounded-full text-white font-bold text-base flex items-center justify-center gap-2 hover:scale-[1.02] transition-all shadow-lg min-h-[48px]"
              href={primaryCtaHref}
            >
              <span>{primaryCtaLabel}</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </a>

            <a
              className="w-full sm:w-auto px-6 py-4 rounded-full border-2 border-outline-variant/50 dark:border-white/25 text-on-surface dark:text-white font-bold text-base hover:bg-surface-container transition-colors flex items-center justify-center gap-2 min-h-[48px]"
              href={secondaryCtaHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackInviteLinkClick('vone', secondaryCtaHref)}
            >
              <span>{secondaryCtaLabel}</span>
              <ArrowRight className="w-4 h-4 opacity-70" aria-hidden="true" />
            </a>

            {tertiaryCtaHref && (
              <a
                className="w-full sm:w-auto px-6 py-4 rounded-full border-2 border-primary/40 bg-primary/10 text-primary dark:text-[#D2BBFF] font-bold text-base hover:bg-primary/20 transition-colors flex items-center justify-center gap-2 min-h-[48px]"
                href={tertiaryCtaHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackInviteLinkClick('vone', tertiaryCtaHref)}
              >
                <span>{tertiaryCtaLabel}</span>
                <ArrowRight className="w-4 h-4 opacity-70" aria-hidden="true" />
              </a>
            )}
          </div>

          {/* Inline Stats Strip (shown right before form on mobile, inside left column on desktop) */}
          <div className="glass-card p-5 sm:p-6 rounded-2xl grid grid-cols-3 gap-3 border border-outline-variant/30 dark:border-white/15">
            <div className="text-center">
              <div className="text-primary dark:text-[#D2BBFF] font-black text-xl sm:text-2xl">
                ₹0
              </div>
              <div className="text-on-surface-variant dark:text-[#E2E8F0] text-xs font-semibold mt-1">
                Free Registration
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
                24/7
              </div>
              <div className="text-on-surface-variant dark:text-[#E2E8F0] text-xs font-semibold mt-1">
                WhatsApp Support
              </div>
            </div>
          </div>
        </div>

        {/* Right Column on Desktop / Immediately after Hero+Stats on Mobile */}
        <div className="lg:col-span-6 w-full">
          <HostApplicationForm id="apply" />
        </div>
      </div>
    </section>
  );
}
