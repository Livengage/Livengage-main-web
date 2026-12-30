'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Download,
  FileText,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  HOMEPAGE_PARTNER_APPS,
  type PartnerAppConfig,
} from '@/lib/partner-apps-config';
import {
  trackAppClick,
  trackAppDownloadClick,
  trackPolicyPdfDownload,
  trackRegistrationClick,
} from '@/lib/analytics';
import { useI18n } from '@/lib/i18n';
import {
  AndroidIcon,
  AppDownloadModal,
  AppleIcon,
} from '@/components/PartnerApps/AppDownloadModal';
import { AgentApplicationForm } from '@/components/AgentForm';
import { TrackedWhatsAppLink } from '@/components/TrackedWhatsAppLink';
import { resolveAppOption } from '@/lib/apps';

interface BrandedPartnerAppPageProps {
  app: PartnerAppConfig;
  isIndiaChillChat?: boolean;
  forceHindi?: boolean;
}

export function BrandedPartnerAppPage({
  app,
  isIndiaChillChat = false,
  forceHindi = false,
}: BrandedPartnerAppPageProps) {
  const { locale, t } = useI18n();
  const isHi = forceHindi || locale === 'hi';
  const [downloadOpen, setDownloadOpen] = useState(false);

  const p = app.palette;
  const c = app.content;
  const isDarkTheme = p.mode === 'dark';

  const displayName = isIndiaChillChat
    ? isHi
      ? 'Chill Chat (Chamet भारत)'
      : 'Chill Chat (Chamet India)'
    : isHi
      ? app.displayName.hi
      : app.displayName.en;

  const agentHref = app.registration.agentUrl || `/become-an-agent?app=${app.querySlug}#apply`;
  const hostHref = app.registration.hostUrl;
  const maxRate =
    c.commissionTiers.length > 0
      ? Math.max(...c.commissionTiers.map((tier) => tier.rate))
      : 20;

  const relatedApps = HOMEPAGE_PARTNER_APPS.filter((item) => item.id !== app.id);
  const preselectedFormApp = resolveAppOption(isIndiaChillChat ? 'chill-chat' : app.querySlug) || undefined;

  const renderAgentCta = (label: string, extraClass = '', source = 'app_detail_hero') =>
    app.registration.agentIsExternal ? (
      <a
        href={agentHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() =>
          trackRegistrationClick({
            app: app.name,
            role: 'agent',
            destination: agentHref,
            source,
          })
        }
        style={{ backgroundColor: p.buttonBg, color: p.buttonText }}
        className={`inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-extrabold text-sm sm:text-base shadow-lg hover:opacity-95 hover:-translate-y-0.5 transition-all min-h-[48px] ${extraClass}`}
      >
        <span>{label}</span>
        <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
      </a>
    ) : (
      <Link
        href={agentHref}
        onClick={() =>
          trackRegistrationClick({
            app: app.name,
            role: 'agent',
            destination: agentHref,
            source,
          })
        }
        style={{ backgroundColor: p.buttonBg, color: p.buttonText }}
        className={`inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-extrabold text-sm sm:text-base shadow-lg hover:opacity-95 hover:-translate-y-0.5 transition-all min-h-[48px] ${extraClass}`}
      >
        <span>{label}</span>
        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
      </Link>
    );

  const renderHostCta = (label: string, extraClass = '', source = 'app_detail_hero') => {
    if (!app.registration.hostAvailable || !hostHref) return null;
    const baseStyle = {
      borderColor: p.heroInk,
      color: p.heroInk,
    };
    return app.registration.hostIsExternal ? (
      <a
        href={hostHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() =>
          trackRegistrationClick({
            app: app.name,
            role: 'host',
            destination: hostHref,
            source,
          })
        }
        style={baseStyle}
        className={`inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border-2 font-extrabold text-sm sm:text-base hover:opacity-85 transition-all min-h-[48px] ${extraClass}`}
      >
        <span>{label}</span>
        <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
      </a>
    ) : (
      <Link
        href={hostHref}
        onClick={() =>
          trackRegistrationClick({
            app: app.name,
            role: 'host',
            destination: hostHref,
            source,
          })
        }
        style={baseStyle}
        className={`inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border-2 font-extrabold text-sm sm:text-base hover:opacity-85 transition-all min-h-[48px] ${extraClass}`}
      >
        <span>{label}</span>
        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
      </Link>
    );
  };

  return (
    <div
      style={{ backgroundColor: p.bg, color: p.ink }}
      className="min-h-screen overflow-x-clip pb-24 md:pb-12"
    >
      {/* 1 & 2. PREMIUM BRANDED HERO BANNER + OFFICIAL LOGO */}
      <section
        style={{ background: p.heroGradient, color: p.heroInk }}
        className="pt-28 sm:pt-32 pb-16 sm:pb-20 relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            style={{ color: p.heroSoft }}
            className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold mb-8"
          >
            <Link href={isHi ? '/hi' : '/'} className="hover:underline">
              {isHi ? 'होम' : 'Home'}
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/earning-apps" className="hover:underline">
              {isHi ? 'पार्टनर ऐप्स' : 'Partner Apps'}
            </Link>
            <span aria-hidden="true">/</span>
            <span style={{ color: p.heroInk }} className="font-bold">
              {displayName}
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              {/* Official Logo + App Name Pill */}
              <div className="inline-flex items-center gap-3.5 px-4 py-2 rounded-2xl bg-white/95 text-[#0F172A] shadow-md border border-black/10">
                <Image
                  src={app.logo}
                  alt={`${app.name} official logo`}
                  width={44}
                  height={44}
                  priority
                  className="w-11 h-11 rounded-xl object-contain"
                />
                <div>
                  <div className="font-extrabold text-base sm:text-lg leading-tight font-headline-lg">
                    {displayName}
                  </div>
                  <div className="text-[11px] font-semibold text-[#475569]">
                    {isHi ? c.badge.hi : c.badge.en}
                  </div>
                </div>
              </div>

              <h1 className="font-display-lg text-3xl sm:text-5xl lg:text-[54px] font-black leading-[1.08] tracking-tight">
                {isHi ? c.heroHeadline.hi : c.heroHeadline.en}{' '}
                <span className="underline decoration-4 underline-offset-4">
                  {isIndiaChillChat ? 'Chill Chat (Chamet)' : c.heroHighlight}
                </span>
              </h1>

              <p
                style={{ color: p.heroSoft }}
                className="text-base sm:text-lg leading-relaxed max-w-2xl"
              >
                {isHi ? c.overview.hi : c.overview.en}
              </p>

              {/* Primary Registration & Download CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                {renderAgentCta(t('commonButtons.becomeAgent'), '', 'app_hero_agent')}
                {renderHostCta(t('commonButtons.becomeHost'), '', 'app_hero_host')}

                <button
                  type="button"
                  onClick={() => {
                    trackAppDownloadClick({
                      app: app.name,
                      platform: 'modal_open',
                      source: 'app_detail_hero',
                    });
                    setDownloadOpen(true);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/95 text-[#0F172A] border border-black/15 font-extrabold text-sm sm:text-base shadow-md hover:bg-white transition-all min-h-[48px] cursor-pointer"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>{isHi ? 'ऐप डाउनलोड करें' : 'Download App'}</span>
                </button>
              </div>

              {/* Quick Policy Link Bar */}
              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs sm:text-sm font-bold">
                <Link
                  href={app.policy.pageUrl}
                  className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:opacity-80"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>{isHi ? `${app.name} नीति देखें` : `View ${app.name} Policy`}</span>
                </Link>
                {app.policy.pdfUrl && (
                  <a
                    href={app.policy.pdfUrl}
                    download
                    onClick={() =>
                      trackPolicyPdfDownload({
                        app: app.name,
                        pdfUrl: app.policy.pdfUrl || '',
                        source: 'app_detail_hero',
                      })
                    }
                    className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:opacity-80"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>{isHi ? 'नीति PDF डाउनलोड करें' : 'Download Policy PDF'}</span>
                  </a>
                )}
              </div>
            </div>

            {/* Right Visual Showcase */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[360px] rounded-[32px] overflow-hidden shadow-2xl border-4 border-white/40 bg-black/20">
                <div className="relative aspect-[4/5] w-full">
                  <Image
                    src={app.screenPreviews[0] || app.cardImage}
                    alt={`${app.name} official live streaming interface preview`}
                    fill
                    priority
                    fetchPriority="high"
                    sizes="(max-width: 768px) 90vw, 360px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="absolute bottom-3 left-3 right-3 rounded-2xl bg-black/75 backdrop-blur-md px-4 py-3 text-white flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Image
                      src={app.logo}
                      alt={`${app.name} icon`}
                      width={32}
                      height={32}
                      className="w-8 h-8 rounded-lg bg-white p-0.5 object-contain shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold truncate">{displayName}</div>
                      <div className="text-[11px] text-white/80 truncate">
                        {isHi ? 'Livengage वेरिफाइड पार्टनर' : 'Livengage Partner Program'}
                      </div>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500 text-[#052e16] text-[10px] font-black uppercase tracking-wider shrink-0">
                    {isHi ? 'मुफ्त' : 'FREE'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FOUR-STAT FACTS STRIP */}
      <section style={{ backgroundColor: p.factBg, color: p.factText }} className="py-8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {c.facts.map((fact, idx) => (
            <div key={idx} className="space-y-1">
              <div className="font-display-md text-2xl sm:text-3xl font-black leading-tight">
                {isHi ? fact.value.hi : fact.value.en}
              </div>
              <div className="text-xs sm:text-sm opacity-90 leading-snug">
                {isHi ? fact.label.hi : fact.label.en}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* OPTIONAL REGIONAL WARNING BANNER (e.g., South Asia Wealth Level 3 on Vone) */}
      {c.warningBanner && (
        <section className="bg-[#B91C1C] text-white py-6">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-start gap-3.5">
            <AlertTriangle className="w-6 h-6 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <h2 className="font-extrabold text-base sm:text-lg">
                {isHi ? c.warningBanner.title.hi : c.warningBanner.title.en}
              </h2>
              <p className="text-sm text-white/95 leading-relaxed">
                {isHi ? c.warningBanner.body.hi : c.warningBanner.body.en}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* 4 & 5. KEY FEATURES + AGENT / HOST BENEFITS */}
      <section className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
          <div className="max-w-3xl">
            <span
              style={{ color: isDarkTheme ? p.accent : p.primary }}
              className="text-xs font-extrabold uppercase tracking-widest inline-flex items-center gap-1.5 mb-2"
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              {isHi ? 'प्रमुख विशेषताएं और लाभ' : 'Key Features & Program Benefits'}
            </span>
            <h2 className="font-display-md text-2xl sm:text-4xl font-black tracking-tight">
              {isHi
                ? `Livengage के साथ ${displayName} क्यों चुनें?`
                : `Why Partner on ${displayName} With Livengage?`}
            </h2>
          </div>

          <div
            className={`grid grid-cols-1 ${
              c.hostBenefits && app.registration.hostAvailable ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
            } gap-6`}
          >
            {/* Key Features Card */}
            <div
              style={{ backgroundColor: p.surface, borderColor: p.border }}
              className="rounded-3xl border p-6 sm:p-8 space-y-4 shadow-sm"
            >
              <h3 className="font-headline-lg text-xl font-extrabold">
                {isHi ? 'प्रमुख ऐप विशेषताएं' : 'Key Application Features'}
              </h3>
              <ul className="space-y-3">
                {c.keyFeatures.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm sm:text-base leading-relaxed">
                    <CheckCircle2
                      style={{ color: isDarkTheme ? p.accent : p.primary }}
                      className="w-5 h-5 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span style={{ color: p.soft }}>{isHi ? item.hi : item.en}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Agent Benefits Card */}
            <div
              style={{ backgroundColor: p.surface, borderColor: p.border }}
              className="rounded-3xl border p-6 sm:p-8 space-y-4 shadow-sm"
            >
              <h3 className="font-headline-lg text-xl font-extrabold">
                {isHi ? 'एजेंट बनने के लाभ' : 'Benefits of Becoming an Agent'}
              </h3>
              <ul className="space-y-3">
                {c.agentBenefits.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm sm:text-base leading-relaxed">
                    <CheckCircle2
                      style={{ color: isDarkTheme ? p.accent : p.primary }}
                      className="w-5 h-5 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span style={{ color: p.soft }}>{isHi ? item.hi : item.en}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Host Benefits Card (ONLY when applicable!) */}
            {c.hostBenefits && app.registration.hostAvailable && (
              <div
                style={{ backgroundColor: p.surface, borderColor: p.border }}
                className="rounded-3xl border p-6 sm:p-8 space-y-4 shadow-sm"
              >
                <h3 className="font-headline-lg text-xl font-extrabold">
                  {isHi ? 'होस्ट बनने के लाभ' : 'Benefits of Becoming a Host'}
                </h3>
                <ul className="space-y-3">
                  {c.hostBenefits.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm sm:text-base leading-relaxed">
                      <CheckCircle2
                        style={{ color: isDarkTheme ? p.accent : p.primary }}
                        className="w-5 h-5 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span style={{ color: p.soft }}>{isHi ? item.hi : item.en}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 6. AGENT & HOST REGISTRATION STEPS */}
      <section className="pb-14 sm:pb-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div
            className={`grid grid-cols-1 ${
              c.hostSteps && app.registration.hostAvailable ? 'lg:grid-cols-2' : ''
            } gap-6`}
          >
            {/* Agent Registration Process */}
            <div
              id="agent"
              style={{ backgroundColor: p.surface, borderColor: p.border }}
              className="rounded-3xl border p-6 sm:p-8 shadow-sm flex flex-col justify-between gap-6"
            >
              <div>
                <h2 className="font-display-md text-2xl sm:text-3xl font-black mb-5">
                  {isHi ? `${displayName} एजेंट रजिस्ट्रेशन प्रक्रिया` : `${displayName} Agent Registration Process`}
                </h2>
                <ol className="space-y-3.5">
                  {c.agentSteps.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-3.5 text-sm sm:text-base">
                      <span
                        style={{ backgroundColor: p.primary, color: '#ffffff' }}
                        className="w-7 h-7 rounded-full font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5"
                      >
                        {idx + 1}
                      </span>
                      <span style={{ color: p.soft }} className="leading-relaxed">
                        {isHi ? step.hi : step.en}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="pt-2">
                {renderAgentCta(t('commonButtons.becomeAgent'), 'w-full sm:w-auto', 'app_steps_agent')}
              </div>
            </div>

            {/* Host Registration Process (ONLY when applicable) */}
            {c.hostSteps && app.registration.hostAvailable && hostHref && (
              <div
                id="host"
                style={{ backgroundColor: p.surface, borderColor: p.border }}
                className="rounded-3xl border p-6 sm:p-8 shadow-sm flex flex-col justify-between gap-6"
              >
                <div>
                  <h2 className="font-display-md text-2xl sm:text-3xl font-black mb-5">
                    {isHi ? `${displayName} होस्ट रजिस्ट्रेशन प्रक्रिया` : `${displayName} Host Registration Process`}
                  </h2>
                  <ol className="space-y-3.5">
                    {c.hostSteps.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-3.5 text-sm sm:text-base">
                        <span
                          style={{ backgroundColor: p.secondary, color: '#ffffff' }}
                          className="w-7 h-7 rounded-full font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5"
                        >
                          {idx + 1}
                        </span>
                        <span style={{ color: p.soft }} className="leading-relaxed">
                          {isHi ? step.hi : step.en}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
                <div className="pt-2">
                  {app.registration.hostIsExternal ? (
                    <a
                      href={hostHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackRegistrationClick({
                          app: app.name,
                          role: 'host',
                          destination: hostHref,
                          source: 'app_steps_host',
                        })
                      }
                      style={{ borderColor: p.ink, color: p.ink }}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border-2 font-extrabold text-sm sm:text-base hover:opacity-80 transition-all min-h-[48px]"
                    >
                      <span>{t('commonButtons.becomeHost')}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href={hostHref}
                      onClick={() =>
                        trackRegistrationClick({
                          app: app.name,
                          role: 'host',
                          destination: hostHref,
                          source: 'app_steps_host',
                        })
                      }
                      style={{ borderColor: p.ink, color: p.ink }}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border-2 font-extrabold text-sm sm:text-base hover:opacity-80 transition-all min-h-[48px]"
                    >
                      <span>{t('commonButtons.becomeHost')}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 7. VERIFIED COMMISSION & EARNINGS SECTION */}
      <section style={{ backgroundColor: p.rateBg, color: p.rateText }} className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-6">
          <div className="max-w-3xl space-y-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest opacity-85">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              {c.commissionVerified
                ? isHi
                  ? 'आधिकारिक नीति से सत्यापित'
                  : 'Verified From Official Policy Document'
                : isHi
                  ? 'आधिकारिक नीति दस्तावेज़ लंबित'
                  : 'Official Policy Document Pending'}
            </span>
            <h2 className="font-display-md text-2xl sm:text-4xl font-black">
              {isHi ? c.commissionHeading.hi : c.commissionHeading.en}
            </h2>
            <p className="text-sm sm:text-base opacity-90 leading-relaxed">
              {isHi ? c.commissionSub.hi : c.commissionSub.en}
            </p>
          </div>

          {c.commissionVerified && c.commissionTiers.length > 0 ? (
            <div className="space-y-3 pt-2">
              {c.commissionTiers.map((tier, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-2 sm:gap-5 items-center"
                >
                  <span className="font-bold text-sm sm:text-base">
                    {isHi ? tier.label.hi : tier.label.en}
                  </span>
                  <div className="w-full rounded-full bg-black/20 p-1">
                    <div
                      style={{
                        width: `${Math.max(18, Math.round((tier.rate / maxRate) * 100))}%`,
                        backgroundColor: p.rateBarBg,
                        color: p.rateBarText,
                      }}
                      className="h-9 rounded-full px-4 flex items-center justify-end font-black text-sm sm:text-base transition-all"
                    >
                      {tier.rate}%
                    </div>
                  </div>
                </div>
              ))}

              {c.commissionExample && (
                <p className="pt-4 text-sm sm:text-base opacity-95 leading-relaxed max-w-4xl">
                  {isHi ? c.commissionExample.hi : c.commissionExample.en}
                </p>
              )}
            </div>
          ) : (
            <div className="rounded-2xl border border-white/25 bg-white/10 p-6 max-w-3xl space-y-3">
              <p className="text-sm sm:text-base font-medium leading-relaxed">
                {isHi
                  ? `हम ${app.name} के लिए कोई अनुमानित या काल्पनिक कमीशन प्रतिशत नहीं दिखाते। अपना आधिकारिक डैशबोर्ड सक्रिय करने के बाद वर्तमान स्लैब सीधे ऐप में देखें या हमारी WhatsApp टीम से पुष्टि करें।`
                  : `Livengage does not invent or estimate commission figures for ${app.name}. Once your official account is activated, current platform slabs display transparently inside your app dashboard, or our WhatsApp team can verify current terms for you.`}
              </p>
              <TrackedWhatsAppLink
                app={app.analyticsKey}
                source="app_commission_pending"
                message={`Hello Livengage! Please share the latest official ${app.name} agency guidelines and commission terms.`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#0F172A] font-extrabold text-xs sm:text-sm hover:bg-gray-100 transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{isHi ? 'WhatsApp पर ताज़ा नियम जानें' : 'Confirm Current Terms on WhatsApp'}</span>
              </TrackedWhatsAppLink>
            </div>
          )}
        </div>
      </section>

      {/* 8. REQUIREMENTS TABLE + INFO CARDS */}
      <section className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
          <div>
            <h2 className="font-display-md text-2xl sm:text-3xl font-black mb-5">
              {isHi ? 'पात्रता, नियम और आवश्यकताएं' : 'Requirements & Eligibility'}
            </h2>
            <div
              role="region"
              aria-label={`${app.name} requirements table`}
              tabIndex={0}
              style={{ backgroundColor: p.surface, borderColor: p.border }}
              className="responsive-table-wrap border shadow-sm"
            >
              <table className="policy-table min-w-[540px]">
                <thead>
                  <tr style={{ borderBottom: `2px solid ${p.border}` }}>
                    <th className="text-xs font-extrabold uppercase tracking-wider w-1/3">
                      {isHi ? 'श्रेणी' : 'Category'}
                    </th>
                    <th className="text-xs font-extrabold uppercase tracking-wider">
                      {isHi ? 'विवरण' : 'Verified Requirement'}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {c.requirements.map((row, idx) => (
                    <tr key={idx} style={{ borderBottom: `1px solid ${p.border}` }}>
                      <td className="font-bold text-sm sm:text-base">
                        {isHi ? row.category.hi : row.category.en}
                      </td>
                      <td style={{ color: p.soft }} className="text-sm sm:text-base leading-relaxed">
                        {isHi ? row.requirement.hi : row.requirement.en}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Info Blocks */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {c.infoBlocks.map((block, idx) => (
              <div
                key={idx}
                style={{ backgroundColor: p.surface, borderColor: p.border }}
                className="rounded-3xl border p-6 sm:p-8 space-y-3 shadow-sm"
              >
                <h3 className="font-headline-lg text-xl font-extrabold">
                  {isHi ? block.title.hi : block.title.en}
                </h3>
                <ul className="space-y-2.5">
                  {block.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm sm:text-base">
                      <CheckCircle2
                        style={{ color: isDarkTheme ? p.accent : p.primary }}
                        className="w-4 h-4 shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span style={{ color: p.soft }}>{isHi ? item.hi : item.en}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9 & 10. DEDICATED DOWNLOAD SECTION + APPLICATION POLICIES */}
      <section className="pb-14 sm:pb-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Official Downloads Box */}
          <div
            id="download"
            style={{ backgroundColor: p.surface, borderColor: p.border }}
            className="rounded-3xl border p-6 sm:p-8 space-y-5 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <div
                style={{ backgroundColor: p.primary, color: '#ffffff' }}
                className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
              >
                <Download className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-headline-lg text-xl sm:text-2xl font-black">
                  {isHi ? `आधिकारिक ${displayName} डाउनलोड` : `Official ${displayName} Downloads`}
                </h2>
                <p style={{ color: p.soft }} className="text-xs sm:text-sm">
                  {isHi ? 'रजिस्ट्रेशन लिंक से अलग वेरिफाइड स्टोर लिंक' : 'Verified store links, separate from registration links'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {app.downloads.androidPlayIndiaUrl && (
                <a
                  href={app.downloads.androidPlayIndiaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackAppDownloadClick({
                      app: app.name,
                      platform: 'android_india',
                      destination: app.downloads.androidPlayIndiaUrl || '',
                      source: 'app_detail_download_box',
                    })
                  }
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#15803D] text-white font-bold text-sm hover:bg-[#166534] transition-colors min-h-[46px]"
                >
                  <AndroidIcon className="w-4 h-4" />
                  <span>{isHi ? 'Chill Chat (Google Play भारत)' : 'Chill Chat (Play Store India)'}</span>
                </a>
              )}

              {app.downloads.androidPlayUrl && (
                <a
                  href={app.downloads.androidPlayUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackAppDownloadClick({
                      app: app.name,
                      platform: 'android',
                      destination: app.downloads.androidPlayUrl || '',
                      source: 'app_detail_download_box',
                    })
                  }
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#15803D] text-white font-bold text-sm hover:bg-[#166534] transition-colors min-h-[46px]"
                >
                  <AndroidIcon className="w-4 h-4" />
                  <span>{isHi ? 'Android (Google Play)' : 'Download on Google Play'}</span>
                </a>
              )}

              {app.downloads.iosAppStoreUrl ? (
                <a
                  href={app.downloads.iosAppStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackAppDownloadClick({
                      app: app.name,
                      platform: 'ios',
                      destination: app.downloads.iosAppStoreUrl || '',
                      source: 'app_detail_download_box',
                    })
                  }
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#0F172A] text-white font-bold text-sm hover:bg-[#1E293B] transition-colors min-h-[46px]"
                >
                  <AppleIcon className="w-4 h-4" />
                  <span>{isHi ? 'iOS (App Store)' : 'Download on App Store'}</span>
                </a>
              ) : (
                app.downloads.officialDownloadPageUrl && (
                  <a
                    href={app.downloads.officialDownloadPageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackAppDownloadClick({
                        app: app.name,
                        platform: 'official_web',
                        destination: app.downloads.officialDownloadPageUrl || '',
                        source: 'app_detail_download_box',
                      })
                    }
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#0F172A] text-white font-bold text-sm hover:bg-[#1E293B] transition-colors min-h-[46px]"
                  >
                    <AppleIcon className="w-4 h-4" />
                    <span>{isHi ? 'आधिकारिक iOS / डाउनलोड पेज' : 'Official iOS / Download Page'}</span>
                  </a>
                )
              )}
            </div>

            {app.downloads.regionalNote && (
              <p style={{ color: p.soft }} className="text-xs sm:text-sm leading-relaxed">
                {isHi ? app.downloads.regionalNote.hi : app.downloads.regionalNote.en}
              </p>
            )}
          </div>

          {/* Official Policy & Guidelines Box */}
          <div
            style={{ backgroundColor: p.surface, borderColor: p.border }}
            className="rounded-3xl border p-6 sm:p-8 space-y-5 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <div
                style={{ backgroundColor: p.secondary, color: '#ffffff' }}
                className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
              >
                <FileText className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-headline-lg text-xl sm:text-2xl font-black">
                  {isHi ? `${app.name} नीति एवं दिशानिर्देश` : `${app.name} Policies & Guidelines`}
                </h2>
                <p style={{ color: p.soft }} className="text-xs sm:text-sm">
                  {isHi ? app.policy.sourceLabel.hi : app.policy.sourceLabel.en}
                </p>
              </div>
            </div>

            <p style={{ color: p.soft }} className="text-sm leading-relaxed">
              {app.policy.status === 'verified'
                ? isHi
                  ? `${app.name} के संपूर्ण होस्ट नियम, एजेंसी कमीशन स्लैब, विथड्रॉल प्रक्रिया, स्क्रीनशॉट गाइड और प्रतिबंधों की पूरी जानकारी हमारे संरचित नीति पेज या आधिकारिक PDF में पढ़ें।`
                  : `Review complete ${app.name} host rules, agency commission slabs, payout instructions, visual step-by-step screenshots, and compliance rules on our dedicated policy page or official PDF.`
                : isHi
                  ? `${app.name} का समर्पित नीति दस्तावेज़ अभी आधिकारिक पुष्टि हेतु लंबित है। हम किसी अन्य ऐप की नीति को विकल्प के रूप में उपयोग नहीं करते।`
                  : `A dedicated official policy PDF for ${app.name} is currently pending confirmation. Livengage never substitutes another platform’s policy in its place.`}
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                href={app.policy.pageUrl}
                style={{ backgroundColor: p.primary, color: '#ffffff' }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm hover:opacity-90 transition-opacity min-h-[46px]"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>{isHi ? 'पूरी नीति देखें' : 'View Policy'}</span>
              </Link>

              {app.policy.pdfUrl && (
                <a
                  href={app.policy.pdfUrl}
                  download
                  onClick={() =>
                    trackPolicyPdfDownload({
                      app: app.name,
                      pdfUrl: app.policy.pdfUrl || '',
                      source: 'app_detail_policy_box',
                    })
                  }
                  style={{ borderColor: p.border, color: p.ink }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 font-bold text-sm hover:opacity-80 transition-opacity min-h-[46px]"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>{isHi ? 'नीति PDF डाउनलोड करें' : 'Download Policy PDF'}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 11. ONBOARDING SUPPORT FORM (Preselected App) */}
      <section className="pb-14 sm:pb-16">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <div className="rounded-3xl bg-white dark:bg-[#160524] text-[#0F172A] dark:text-white p-1 shadow-xl">
            <AgentApplicationForm
              id="apply"
              defaultApp={preselectedFormApp}
              isHindi={isHi}
              title={
                isHi
                  ? `${displayName} एजेंसी सहायता एवं आवेदन फॉर्म`
                  : `${displayName} Onboarding & Agent Support Form`
              }
              subtitle={
                isHi
                  ? 'यदि आपको रजिस्ट्रेशन, ID बाइंडिंग या ट्रेनिंग में WhatsApp सहायता चाहिए तो 30 सेकंड में विवरण भेजें।'
                  : 'Need WhatsApp onboarding assistance, ID verification, or agency coaching? Submit your details in 30 seconds.'
              }
            />
          </div>
        </div>
      </section>

      {/* 12. FREQUENTLY ASKED QUESTIONS (Native Accessible Accordion) */}
      <section className="pb-14 sm:pb-16">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <h2 className="font-display-md text-2xl sm:text-4xl font-black mb-6">
            {isHi ? 'अक्सर पूछे जाने वाले सवाल' : 'Frequently Asked Questions'}
          </h2>
          <div className="space-y-3">
            {c.faqs.map((faq, idx) => (
              <details
                key={idx}
                open={idx === 0}
                style={{ backgroundColor: p.surface, borderColor: p.border }}
                className="rounded-2xl border p-5 sm:p-6 group"
              >
                <summary className="list-none flex items-center justify-between gap-4 cursor-pointer font-extrabold text-base sm:text-lg min-h-[32px]">
                  <span>{isHi ? faq.question.hi : faq.question.en}</span>
                  <ChevronDown
                    className="w-5 h-5 shrink-0 transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p style={{ color: p.soft }} className="mt-3.5 text-sm sm:text-base leading-relaxed">
                  {isHi ? faq.answer.hi : faq.answer.en}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 13. FINAL REGISTRATION CTA SECTION */}
      <section style={{ backgroundColor: p.endBg, color: p.endText }} className="py-14 sm:py-16">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center space-y-5">
          <h2 className="font-display-md text-2xl sm:text-4xl font-black">
            {isHi ? `${displayName} से जुड़ने के लिए तैयार हैं?` : `Ready to Get Started on ${displayName}?`}
          </h2>
          <p className="text-sm sm:text-base opacity-90 max-w-2xl mx-auto leading-relaxed">
            {isHi
              ? 'पंजीकरण 100% मुफ्त है। हमारी टीम WhatsApp पर आपकी एजेंसी सेटअप और ऑनबोर्डिंग में मार्गदर्शन करेगी।'
              : 'Registration is 100% free with zero upfront fees. Our bilingual Livengage team supports your setup and onboarding on WhatsApp.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            {renderAgentCta(t('commonButtons.becomeAgent'), '', 'app_end_agent')}
            {app.registration.hostAvailable && hostHref && (
              app.registration.hostIsExternal ? (
                <a
                  href={hostHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackRegistrationClick({
                      app: app.name,
                      role: 'host',
                      destination: hostHref,
                      source: 'app_end_host',
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border-2 border-white text-white font-extrabold text-sm sm:text-base hover:bg-white/10 transition-colors min-h-[48px]"
                >
                  <span>{t('commonButtons.becomeHost')}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  href={hostHref}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border-2 border-white text-white font-extrabold text-sm sm:text-base hover:bg-white/10 transition-colors min-h-[48px]"
                >
                  <span>{t('commonButtons.becomeHost')}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              )
            )}
            <TrackedWhatsAppLink
              app={app.analyticsKey}
              source="app_end_cta"
              message={`Hello Livengage! I would like to register for ${app.name}.`}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#15803D] hover:bg-[#166534] text-white font-extrabold text-sm sm:text-base shadow-lg transition-colors min-h-[48px]"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>{isHi ? 'WhatsApp सहायता' : 'WhatsApp Support'}</span>
            </TrackedWhatsAppLink>
          </div>
          <p className="text-xs opacity-75 pt-3 max-w-2xl mx-auto">
            {isHi
              ? 'Livengage एक स्वतंत्र लाइव स्ट्रीमिंग एजेंसी है। कमाई सक्रियता, टीम प्रदर्शन और ऐप नियमों पर निर्भर करती है; किसी निश्चित आय की गारंटी नहीं है।'
              : 'Livengage is an independent live-streaming agency. Earnings depend strictly on active streaming, team output, and official platform rules; no income is guaranteed.'}
          </p>
        </div>
      </section>

      {/* 14. RELATED PARTNER APPLICATIONS */}
      <section className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="font-display-md text-2xl sm:text-3xl font-black">
              {isHi ? 'अन्य पार्टनर ऐप्स देखें' : 'Explore Related Partner Applications'}
            </h2>
            <Link
              href="/earning-apps"
              style={{ color: isDarkTheme ? p.accent : p.primary }}
              className="inline-flex items-center gap-1.5 text-sm font-extrabold hover:underline"
            >
              <span>{t('commonButtons.compareAllApps')}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedApps.map((rel) => (
              <Link
                key={rel.id}
                href={rel.routePath}
                onClick={() =>
                  trackAppClick({
                    app: rel.name,
                    action: 'card',
                    source: `related_from_${app.id}`,
                    destination: rel.routePath,
                  })
                }
                style={{ backgroundColor: p.surface, borderColor: p.border }}
                className="rounded-2xl border p-5 flex items-center gap-3.5 hover:-translate-y-1 transition-transform shadow-xs"
              >
                <Image
                  src={rel.logo}
                  alt={`${rel.name} logo`}
                  width={44}
                  height={44}
                  loading="lazy"
                  className="w-11 h-11 rounded-xl bg-white p-1 border border-black/10 object-contain shrink-0"
                />
                <div className="min-w-0">
                  <div className="font-extrabold text-base truncate">
                    {isHi ? rel.displayName.hi : rel.displayName.en}
                  </div>
                  <div style={{ color: p.soft }} className="text-xs line-clamp-2 mt-0.5">
                    {isHi ? rel.content.badge.hi : rel.content.badge.en}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 15. ACCESSIBLE NATIVE DOWNLOAD DIALOG */}
      <AppDownloadModal
        app={app}
        open={downloadOpen}
        source={`app_page_${app.id}`}
        onClose={() => setDownloadOpen(false)}
      />
    </div>
  );
}
