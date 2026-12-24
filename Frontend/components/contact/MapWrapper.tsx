'use client';

import React from 'react';
import { useTheme } from 'next-themes';
import { MapPin, ExternalLink } from 'lucide-react';
import { useI18n } from '@/lib/i18n';

interface MapWrapperProps {
  networks?: unknown;
}

interface OfficeMapLocation {
  title: string;
  hiTitle: string;
  badge: string;
  hiBadge: string;
  lines: string[];
  query: string;
  mapsHref: string;
}

const OFFICE_LOCATIONS: OfficeMapLocation[] = [
  {
    title: 'Global Headquarters (Singapore)',
    hiTitle: 'वैश्विक मुख्यालय (सिंगापुर)',
    badge: 'Singapore HQ',
    hiBadge: 'सिंगापुर मुख्यालय',
    lines: [
      'LIVENGAGE',
      '1 Wallich St, Guocotower, Floor 1',
      'Singapore 078881',
    ],
    query: '1 Wallich St, Guocotower, Singapore 078881',
    mapsHref: 'https://maps.google.com/?q=1+Wallich+St+Guocotower+Singapore+078881',
  },
  {
    title: 'India Office (New Delhi)',
    hiTitle: 'भारत कार्यालय (नई दिल्ली)',
    badge: 'India Office',
    hiBadge: 'भारत कार्यालय',
    lines: [
      'LIVENGAGE',
      'RZH 700/A, Raj Nagar Part - 2',
      'Palam Colony, New Delhi 110077',
    ],
    query: 'RZH 700/A, Raj Nagar Part - 2, Palam Colony, New Delhi 110077',
    mapsHref: 'https://maps.google.com/?q=RZH+700/A,+Raj+Nagar+Part+-+2,+Palam+Colony,+New+Delhi+110077',
  },
];

const emptySubscribe = () => () => {};

export function MapWrapper({}: MapWrapperProps) {
  const { isHindi } = useI18n();
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!mounted) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-12">
        <div className="w-full h-[460px] bg-white dark:bg-[#150222] rounded-3xl animate-pulse" />
        <div className="w-full h-[460px] bg-white dark:bg-[#150222] rounded-3xl animate-pulse" />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-12">
      {OFFICE_LOCATIONS.map((loc) => {
        const mapQuery = encodeURIComponent(loc.query);
        return (
          <div
            key={loc.badge}
            className="rounded-3xl overflow-hidden shadow-xl border border-outline-variant/20 dark:border-[#3B0764]/50 bg-surface dark:bg-[#1F0233] flex flex-col"
          >
            <div className="p-5 md:p-6 flex items-start justify-between gap-4 border-b border-outline-variant/20 dark:border-white/10">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    {isHindi ? loc.hiBadge : loc.badge}
                  </span>
                  <h3 className="text-lg font-bold text-on-surface dark:text-white mt-0.5">
                    {isHindi ? loc.hiTitle : loc.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant dark:text-[#94A3B8] mt-1 leading-relaxed">
                    {loc.lines.map((line, i) => (
                      <React.Fragment key={line}>
                        {line}
                        {i < loc.lines.length - 1 && <br />}
                      </React.Fragment>
                    ))}
                  </p>
                </div>
              </div>
              <a
                href={loc.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline px-3 py-1.5 rounded-full bg-primary/10"
              >
                <span>{isHindi ? 'मैप खोलें' : 'Open Map'}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="w-full h-[380px] relative bg-surface-container-low dark:bg-[#150222]">
              <iframe
                width="100%"
                height="100%"
                frameBorder="0"
                scrolling="no"
                marginHeight={0}
                marginWidth={0}
                src={`https://maps.google.com/maps?width=100%25&height=600&hl=en&q=${mapQuery}&t=&z=15&ie=UTF8&iwloc=B&output=embed`}
                className="w-full h-full"
                style={{
                  filter: isDark
                    ? 'invert(90%) hue-rotate(190deg) contrast(1.1) brightness(0.9) grayscale(20%)'
                    : 'grayscale(30%) contrast(1.1)',
                }}
                title={loc.title}
              />
              <div className="absolute inset-0 pointer-events-none border-t border-black/5 dark:border-white/10 shadow-[inset_0_0_40px_rgba(0,0,0,0.05)] dark:shadow-[inset_0_0_60px_rgba(0,0,0,0.5)]" />
            </div>
          </div>
        );
      })}
    </div>
  );
}
