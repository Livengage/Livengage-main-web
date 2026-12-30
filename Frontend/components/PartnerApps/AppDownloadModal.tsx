'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import Image from 'next/image';
import { Download, ExternalLink, Globe, ShieldCheck, X } from 'lucide-react';
import type { PartnerAppConfig } from '@/lib/partner-apps-config';
import { trackAppDownloadClick } from '@/lib/analytics';
import { useI18n } from '@/lib/i18n';

interface AppDownloadModalProps {
  app: PartnerAppConfig | null;
  open: boolean;
  source?: string;
  onClose: () => void;
}

type DetectedOS = 'android' | 'ios' | 'desktop';

function detectDeviceOS(): DetectedOS {
  if (typeof navigator === 'undefined') return 'desktop';
  const ua = navigator.userAgent || '';
  if (/android/i.test(ua)) return 'android';
  if (/iPad|iPhone|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) {
    return 'ios';
  }
  return 'desktop';
}

export function AndroidIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.523 15.341a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5m-11.046 0a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5m11.405-6.02 1.997-3.46a.416.416 0 0 0-.152-.567.416.416 0 0 0-.568.152L17.136 8.95a11.75 11.75 0 0 0-5.136-1.158c-1.855 0-3.6.42-5.136 1.158L4.84 5.446a.416.416 0 0 0-.568-.152.416.416 0 0 0-.152.567l1.997 3.46C2.688 11.186.343 14.658 0 18.761h24c-.344-4.103-2.688-7.575-6.118-9.44" />
    </svg>
  );
}

export function AppleIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.68-.83 1.14-1.99 1.01-3.15-.98.04-2.17.65-2.87 1.48-.63.72-1.18 1.9-1.03 3.03 1.1.09 2.22-.55 2.89-1.36" />
    </svg>
  );
}

export function AppDownloadModal({ app, open, source = 'download_modal', onClose }: AppDownloadModalProps) {
  const { locale } = useI18n();
  const isHi = locale === 'hi';
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const pointerDownOnBackdrop = useRef(false);
  const headingId = useId();
  const [deviceOS, setDeviceOS] = useState<DetectedOS>('desktop');

  useEffect(() => {
    setDeviceOS(detectDeviceOS());
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && app) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open, app]);

  if (!app) return null;

  const { downloads } = app;
  const displayName = isHi ? app.displayName.hi : app.displayName.en;

  const handleBackdropPointerDown = (e: React.PointerEvent<HTMLDialogElement>) => {
    pointerDownOnBackdrop.current = e.target === dialogRef.current;
  };

  const handleBackdropPointerUp = (e: React.PointerEvent<HTMLDialogElement>) => {
    if (pointerDownOnBackdrop.current && e.target === dialogRef.current) {
      onClose();
    }
    pointerDownOnBackdrop.current = false;
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={headingId}
      onClose={onClose}
      onPointerDown={handleBackdropPointerDown}
      onPointerUp={handleBackdropPointerUp}
      {...({ closedby: 'any' } as Record<string, string>)}
      className="w-full max-w-lg rounded-3xl p-0 border border-outline-variant/40 dark:border-white/15 bg-surface dark:bg-[#160524] text-on-surface dark:text-white shadow-2xl"
    >
      <div className="p-6 sm:p-8 space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-2xl overflow-hidden bg-white shadow-md border border-black/10 shrink-0 p-1">
              <Image
                src={app.logo}
                alt={`${app.name} official logo`}
                width={56}
                height={56}
                className="w-full h-full object-contain rounded-xl"
              />
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-primary dark:text-[#D2BBFF]">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                {isHi ? 'आधिकारिक ऐप डाउनलोड' : 'Verified Official Download'}
              </span>
              <h2 id={headingId} className="text-xl sm:text-2xl font-extrabold font-headline-lg leading-tight mt-0.5">
                {isHi ? `${displayName} डाउनलोड करें` : `Download ${displayName}`}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={isHi ? 'बंद करें' : 'Close download options'}
            className="w-10 h-10 rounded-full flex items-center justify-center bg-surface-container dark:bg-white/10 text-on-surface dark:text-white hover:bg-surface-container-high dark:hover:bg-white/20 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Device Detection Note */}
        <p className="text-sm text-on-surface-variant dark:text-[#CBD5E1] leading-relaxed">
          {deviceOS === 'android'
            ? isHi
              ? 'आपके Android डिवाइस के लिए आधिकारिक Google Play विकल्प नीचे हाइलाइट किया गया है।'
              : 'Your Android device was detected — verified Google Play download options are highlighted below.'
            : deviceOS === 'ios'
              ? isHi
                ? 'आपके iPhone / iPad के लिए आधिकारिक Apple App Store विकल्प नीचे हाइलाइट किया गया है।'
                : 'Your Apple device was detected — verified iOS download options are highlighted below.'
              : isHi
                ? 'अपने मोबाइल प्लेटफॉर्म (Android या iOS) के अनुसार आधिकारिक डाउनलोड लिंक चुनें। डाउनलोड और रजिस्ट्रेशन लिंक अलग रखे गए हैं।'
                : 'Select your preferred mobile platform (Android or iOS) below. App download links are kept separate from Host & Agent registration links.'}
        </p>

        {/* Download Options */}
        <div className="space-y-3">
          {downloads.androidPlayIndiaUrl && (
            <a
              href={downloads.androidPlayIndiaUrl}
              target="_blank"
              rel="noopener noreferrer"
              autoFocus={deviceOS === 'android'}
              onClick={() =>
                trackAppDownloadClick({
                  app: app.name,
                  platform: 'android_india',
                  destination: downloads.androidPlayIndiaUrl || '',
                  source,
                })
              }
              className={`w-full flex items-center justify-between gap-4 p-4 rounded-2xl border transition-all min-h-[60px] ${
                deviceOS === 'android'
                  ? 'border-primary bg-primary/10 dark:bg-primary/20 shadow-md'
                  : 'border-outline-variant/40 dark:border-white/15 bg-surface-container-low dark:bg-white/5 hover:border-primary'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#15803D] text-white flex items-center justify-center shrink-0">
                  <AndroidIcon className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-sm sm:text-base text-on-surface dark:text-white">
                    {isHi
                      ? downloads.androidPlayIndiaLabel?.hi || 'Google Play (भारत)'
                      : downloads.androidPlayIndiaLabel?.en || 'Google Play (India)'}
                  </div>
                  <div className="text-xs text-on-surface-variant dark:text-[#CBD5E1]">
                    {isHi ? 'भारत में Android उपयोगकर्ताओं के लिए अनुशंसित' : 'Recommended for Android users in India'}
                  </div>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-primary dark:text-[#D2BBFF] shrink-0" aria-hidden="true" />
            </a>
          )}

          {downloads.androidPlayUrl ? (
            <a
              href={downloads.androidPlayUrl}
              target="_blank"
              rel="noopener noreferrer"
              autoFocus={deviceOS === 'android' && !downloads.androidPlayIndiaUrl}
              onClick={() =>
                trackAppDownloadClick({
                  app: app.name,
                  platform: 'android',
                  destination: downloads.androidPlayUrl || '',
                  source,
                })
              }
              className={`w-full flex items-center justify-between gap-4 p-4 rounded-2xl border transition-all min-h-[60px] ${
                deviceOS === 'android' && !downloads.androidPlayIndiaUrl
                  ? 'border-primary bg-primary/10 dark:bg-primary/20 shadow-md'
                  : 'border-outline-variant/40 dark:border-white/15 bg-surface-container-low dark:bg-white/5 hover:border-primary'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#15803D] text-white flex items-center justify-center shrink-0">
                  <AndroidIcon className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-sm sm:text-base text-on-surface dark:text-white">
                    {isHi
                      ? downloads.androidPlayLabel?.hi || `Google Play – ${displayName}`
                      : downloads.androidPlayLabel?.en || `Google Play – ${displayName}`}
                  </div>
                  <div className="text-xs text-on-surface-variant dark:text-[#CBD5E1]">
                    {isHi ? 'आधिकारिक Android Play Store लिस्टिंग' : 'Official Android Google Play listing'}
                  </div>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-primary dark:text-[#D2BBFF] shrink-0" aria-hidden="true" />
            </a>
          ) : (
            <div className="w-full flex items-center justify-between gap-4 p-4 rounded-2xl border border-dashed border-outline-variant/50 dark:border-white/15 bg-surface-container/50 dark:bg-white/5 opacity-75">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-gray-500/20 text-on-surface-variant flex items-center justify-center shrink-0">
                  <AndroidIcon className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-sm text-on-surface dark:text-white">
                    {isHi ? 'Android Google Play' : 'Android Google Play'}
                  </div>
                  <div className="text-xs text-on-surface-variant dark:text-[#CBD5E1]">
                    {isHi ? 'आधिकारिक लिंक कॉन्फ़िगरेशन लंबित है' : 'Official store link pending configuration'}
                  </div>
                </div>
              </div>
            </div>
          )}

          {downloads.iosAppStoreUrl ? (
            <a
              href={downloads.iosAppStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              autoFocus={deviceOS === 'ios'}
              onClick={() =>
                trackAppDownloadClick({
                  app: app.name,
                  platform: 'ios',
                  destination: downloads.iosAppStoreUrl || '',
                  source,
                })
              }
              className={`w-full flex items-center justify-between gap-4 p-4 rounded-2xl border transition-all min-h-[60px] ${
                deviceOS === 'ios'
                  ? 'border-primary bg-primary/10 dark:bg-primary/20 shadow-md'
                  : 'border-outline-variant/40 dark:border-white/15 bg-surface-container-low dark:bg-white/5 hover:border-primary'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#0F172A] dark:bg-white text-white dark:text-[#0F172A] flex items-center justify-center shrink-0">
                  <AppleIcon className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-sm sm:text-base text-on-surface dark:text-white">
                    {isHi ? `Apple App Store – ${displayName}` : `Apple App Store – ${displayName}`}
                  </div>
                  <div className="text-xs text-on-surface-variant dark:text-[#CBD5E1]">
                    {isHi ? 'iPhone और iPad के लिए आधिकारिक App Store' : 'Official App Store listing for iPhone & iPad'}
                  </div>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-primary dark:text-[#D2BBFF] shrink-0" aria-hidden="true" />
            </a>
          ) : downloads.officialDownloadPageUrl ? (
            <a
              href={downloads.officialDownloadPageUrl}
              target="_blank"
              rel="noopener noreferrer"
              autoFocus={deviceOS === 'ios'}
              onClick={() =>
                trackAppDownloadClick({
                  app: app.name,
                  platform: 'official_web',
                  destination: downloads.officialDownloadPageUrl || '',
                  source,
                })
              }
              className={`w-full flex items-center justify-between gap-4 p-4 rounded-2xl border transition-all min-h-[60px] ${
                deviceOS === 'ios'
                  ? 'border-primary bg-primary/10 dark:bg-primary/20 shadow-md'
                  : 'border-outline-variant/40 dark:border-white/15 bg-surface-container-low dark:bg-white/5 hover:border-primary'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#0F172A] dark:bg-white text-white dark:text-[#0F172A] flex items-center justify-center shrink-0">
                  <Globe className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="font-bold text-sm sm:text-base text-on-surface dark:text-white">
                    {isHi ? `${displayName} आधिकारिक डाउनलोड पेज (iOS / APK)` : `Official ${displayName} Download Page (iOS / APK)`}
                  </div>
                  <div className="text-xs text-on-surface-variant dark:text-[#CBD5E1]">
                    {isHi ? 'आधिकारिक वेबसाइट से सुरक्षित इंस्टॉलर प्राप्त करें' : 'Verified first-party installer from the official developer'}
                  </div>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-primary dark:text-[#D2BBFF] shrink-0" aria-hidden="true" />
            </a>
          ) : (
            <div className="w-full flex items-center justify-between gap-4 p-4 rounded-2xl border border-dashed border-outline-variant/50 dark:border-white/15 bg-surface-container/50 dark:bg-white/5 opacity-75">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-gray-500/20 text-on-surface-variant flex items-center justify-center shrink-0">
                  <AppleIcon className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-sm text-on-surface dark:text-white">Apple App Store (iOS)</div>
                  <div className="text-xs text-on-surface-variant dark:text-[#CBD5E1]">
                    {isHi ? 'आधिकारिक iOS लिंक कॉन्फ़िगरेशन लंबित है' : 'Official iOS store link pending configuration'}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Regional Note */}
        {downloads.regionalNote && (
          <div className="rounded-2xl bg-surface-container dark:bg-white/5 border border-outline-variant/30 dark:border-white/10 p-3.5 text-xs text-on-surface-variant dark:text-[#CBD5E1] leading-relaxed">
            {isHi ? downloads.regionalNote.hi : downloads.regionalNote.en}
          </div>
        )}

        <div className="flex items-center justify-between gap-3 pt-1 border-t border-outline-variant/20 dark:border-white/10 text-xs text-on-surface-variant dark:text-[#94A3B8]">
          <span className="inline-flex items-center gap-1.5">
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            {isHi ? 'केवल आधिकारिक ऐप स्टोर लिंक' : 'Official app store links only — no third-party APKs'}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="font-bold text-primary dark:text-[#D2BBFF] hover:underline cursor-pointer"
          >
            {isHi ? 'बंद करें' : 'Close'}
          </button>
        </div>
      </div>
    </dialog>
  );
}
