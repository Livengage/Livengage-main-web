'use client';

import React from 'react';
import { trackWhatsAppClick } from '@/lib/analytics';

interface TrackedWhatsAppLinkProps {
  app?: string;
  source: string;
  message: string;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
}

export const OFFICIAL_WHATSAPP_NUMBER_DISPLAY = '+91 87968 02120';
export const OFFICIAL_WHATSAPP_NUMBER_DIGITS = '918796802120';

export function TrackedWhatsAppLink({
  app = 'general',
  source,
  message,
  className,
  children,
  ariaLabel,
}: TrackedWhatsAppLinkProps) {
  const href = `https://wa.me/${OFFICIAL_WHATSAPP_NUMBER_DIGITS}?text=${encodeURIComponent(message)}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick(app, source)}
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
}
