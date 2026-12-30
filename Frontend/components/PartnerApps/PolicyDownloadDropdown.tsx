'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { Download, FileDown, Smartphone } from 'lucide-react';
import type { PartnerAppConfig } from '@/lib/partner-apps-config';
import { trackAppDownloadClick, trackPolicyPdfDownload } from '@/lib/analytics';
import { useI18n } from '@/lib/i18n';

interface DropdownLinkItem {
  labelEn: string;
  labelHi: string;
  href: string;
  isPdf?: boolean;
}

const APP_POLICY_MENU_ITEMS: Record<string, DropdownLinkItem[]> = {
  chamet: [
    { labelEn: 'Host Policy', labelHi: 'होस्ट नीति', href: '/apps/chamet/policy#host-policy' },
    { labelEn: 'Agency Policy', labelHi: 'एजेंसी नीति', href: '/apps/chamet/policy#agency-policy' },
    {
      labelEn: 'Withdrawals & MetWallet',
      labelHi: 'विथड्रॉल और MetWallet',
      href: '/apps/chamet/policy#host-withdrawals',
    },
    {
      labelEn: 'Live Standards & Rules',
      labelHi: 'लाइव मानक और नियम',
      href: '/apps/chamet/policy#host-standards',
    },
    {
      labelEn: 'Full Policy PDF',
      labelHi: 'पूरी नीति PDF',
      href: '/policies/chamet-policy.pdf',
      isPdf: true,
    },
  ],
  'niki-live': [
    { labelEn: 'Host Policy', labelHi: 'होस्ट नीति', href: '/apps/niki-live/policy#host-policy' },
    { labelEn: 'Agency Policy', labelHi: 'एजेंसी नीति', href: '/apps/niki-live/policy#agency-policy' },
    {
      labelEn: 'Coin Seller Policy',
      labelHi: 'कॉइन सेलर नीति',
      href: '/apps/niki-live/policy#coin-seller-policy',
    },
    {
      labelEn: 'Full Policy PDF',
      labelHi: 'पूरी नीति PDF',
      href: '/policies/niki-live-policy.pdf',
      isPdf: true,
    },
  ],
  vone: [
    { labelEn: 'Vone Policy Status', labelHi: 'Vone नीति स्थिति', href: '/apps/vone/policy' },
    { labelEn: 'Agent Guidelines', labelHi: 'एजेंट दिशानिर्देश', href: '/agent-guidelines' },
  ],
  'crush-live': [
    { labelEn: 'Host Policy', labelHi: 'होस्ट नीति', href: '/apps/crush-live/policy#host-policy' },
    { labelEn: 'Agency Policy', labelHi: 'एजेंसी नीति', href: '/apps/crush-live/policy#agency-policy' },
    {
      labelEn: 'Rankings & Withdrawals',
      labelHi: 'रैंकिंग और विथड्रॉल',
      href: '/apps/crush-live/policy#rankings-withdrawals',
    },
    {
      labelEn: 'Full Policy PDF',
      labelHi: 'पूरी नीति PDF',
      href: '/policies/crush-live-policy.pdf',
      isPdf: true,
    },
  ],
  takka: [
    { labelEn: 'Takka Policy Status', labelHi: 'Takka नीति स्थिति', href: '/apps/takka/policy' },
    { labelEn: 'Agent Guidelines', labelHi: 'एजेंट दिशानिर्देश', href: '/agent-guidelines' },
    { labelEn: 'Host Guidelines', labelHi: 'होस्ट दिशानिर्देश', href: '/host-guidelines' },
  ],
};

interface PolicyDownloadDropdownProps {
  app: PartnerAppConfig;
  source?: string;
  onOpenAppDownload: (app: PartnerAppConfig) => void;
  onOpenChange?: (open: boolean) => void;
  variant?: 'overlay' | 'surface';
  romanHindi?: boolean;
}

const APP_POLICY_MENU_ROMAN: Record<string, string> = {
  'Host Policy': 'Host Policy',
  'Agency Policy': 'Agency Policy',
  'Withdrawals & MetWallet': 'Withdrawals aur MetWallet',
  'Live Standards & Rules': 'Live Standards aur Rules',
  'Full Policy PDF': 'Full Policy PDF',
  'Coin Seller Policy': 'Coin Seller Policy',
  'Vone Policy Status': 'Vone Policy Status',
  'Agent Guidelines': 'Agent Guidelines',
  'Rankings & Withdrawals': 'Rankings aur Withdrawals',
  'Takka Policy Status': 'Takka Policy Status',
  'Host Guidelines': 'Host Guidelines',
};

export function PolicyDownloadDropdown({
  app,
  source = 'partner_app_card',
  onOpenAppDownload,
  onOpenChange,
  variant = 'surface',
  romanHindi = false,
}: PolicyDownloadDropdownProps) {
  const { locale } = useI18n();
  const isHi = locale === 'hi';
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const panelId = useId();

  const items = APP_POLICY_MENU_ITEMS[app.id] || [];

  const updateOpen = (next: boolean) => {
    setOpen(next);
    onOpenChange?.(next);
  };

  useEffect(() => {
    if (!open) return;

    const handleOutsideClick = (event: PointerEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        updateOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        updateOpen(false);
      }
    };

    document.addEventListener('pointerdown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('pointerdown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const triggerClasses =
    variant === 'overlay'
      ? 'w-10 h-10 rounded-xl bg-white text-[#0F172A] shadow-lg border border-black/10 hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'
      : 'w-10 h-10 rounded-xl bg-surface-container dark:bg-white/10 text-on-surface dark:text-white border border-outline-variant/40 dark:border-white/20 hover:bg-primary/10 hover:text-primary dark:hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary';

  return (
    <div ref={wrapperRef} className="relative inline-flex shrink-0">
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          updateOpen(!open);
        }}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={
          isHi
            ? romanHindi
              ? `${app.name} policy aur download options`
              : `${app.name} नीति और डाउनलोड विकल्प`
            : `${app.name} policy and download options`
        }
        title={isHi ? (romanHindi ? 'Policies aur Download' : 'नीतियाँ व डाउनलोड') : 'Policies & Download'}
        className={`inline-flex items-center justify-center transition-all cursor-pointer active:scale-95 ${triggerClasses} ${
          open ? 'ring-2 ring-primary' : ''
        }`}
      >
        <Download className="w-[18px] h-[18px] stroke-[2.3]" aria-hidden="true" />
      </button>

      {open && (
        <div
          id={panelId}
          onClick={(e) => e.stopPropagation()}
          className="absolute right-0 top-full mt-2 w-56 max-w-[calc(100vw-2rem)] rounded-2xl bg-white dark:bg-[#1b0b2e] border border-[#e5dfd3] dark:border-white/15 shadow-2xl overflow-hidden z-50 divide-y divide-[#ece7dc] dark:divide-white/10 text-left"
        >
          {items.map((item) => {
            const label = isHi
              ? romanHindi
                ? APP_POLICY_MENU_ROMAN[item.labelEn] || item.labelEn
                : item.labelHi
              : item.labelEn;
            if (item.isPdf) {
              return (
                <a
                  key={item.href}
                  href={item.href}
                  download
                  onClick={() => {
                    trackPolicyPdfDownload({
                      app: app.name,
                      pdfUrl: item.href,
                      source: `${source}_dropdown`,
                    });
                    updateOpen(false);
                  }}
                  className="flex items-center justify-between gap-2.5 px-4 py-3 text-sm font-semibold text-[#18181b] dark:text-white hover:bg-[#f6f3ec] dark:hover:bg-white/10 transition-colors"
                >
                  <span className="leading-snug">{label}</span>
                  <FileDown className="w-4 h-4 text-primary dark:text-[#D2BBFF] shrink-0" aria-hidden="true" />
                </a>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => updateOpen(false)}
                className="flex items-center px-4 py-3 text-sm font-medium text-[#18181b] dark:text-[#F1F5F9] hover:bg-[#f6f3ec] dark:hover:bg-white/10 transition-colors leading-snug"
              >
                {label}
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => {
              trackAppDownloadClick({
                app: app.name,
                platform: 'modal_open',
                source: `${source}_dropdown`,
              });
              updateOpen(false);
              onOpenAppDownload(app);
            }}
            className="w-full flex items-center justify-between gap-2.5 px-4 py-3 text-sm font-bold text-primary dark:text-[#D2BBFF] bg-primary/[0.04] dark:bg-primary/15 hover:bg-primary/10 dark:hover:bg-primary/25 transition-colors cursor-pointer text-left"
          >
            <span className="leading-snug">
              {isHi
                ? romanHindi
                  ? 'App Download (Android / iOS)'
                  : 'ऐप डाउनलोड (Android / iOS)'
                : 'Download App (Android / iOS)'}
            </span>
            <Smartphone className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
