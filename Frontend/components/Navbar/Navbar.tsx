'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, Globe, ChevronDown, Phone } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ThemeToggle } from '@/components/ThemeToggle';
import {
  TrackedWhatsAppLink,
  OFFICIAL_WHATSAPP_NUMBER_DISPLAY,
} from '@/components/TrackedWhatsAppLink';
import { trackCtaClick } from '@/lib/analytics';
import { resolveAppQuerySlug } from '@/lib/apps';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isApplyOpen, setIsApplyOpen] = useState(false);
  const applyMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (applyMenuRef.current && !applyMenuRef.current.contains(event.target as Node)) {
        setIsApplyOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsApplyOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const pathname = usePathname() || '/';
  const isHindi = pathname === '/hi' || pathname.startsWith('/hi/');
  const currentAppSlug = resolveAppQuerySlug(pathname);
  const appQuerySuffix = currentAppSlug ? `?app=${currentAppSlug}` : '';

  const agentApplyHref = isHindi
    ? `/hi/become-an-agent${appQuerySuffix}#apply`
    : `/become-an-agent${appQuerySuffix}#apply`;
  const hostApplyHref = `/become-a-host${appQuerySuffix}#apply`;

  const pairedLangHref = (() => {
    const enToHi: Record<string, string> = {
      '/': '/hi',
      '/become-an-agent': '/hi/become-an-agent',
      '/vone-app-agency': '/hi/vone-app-agency',
      '/chill-chat-agency': '/hi/chill-chat-agency',
      '/blog/what-is-chill-chat-chamet-app': '/hi/blog/chill-chat-kya-hai',
      '/blog/vone-app-poppo-live-real-or-fake': '/hi/blog/vone-app-kya-hai',
    };
    const hiToEn: Record<string, string> = {
      '/hi': '/',
      '/hi/become-an-agent': '/become-an-agent',
      '/hi/vone-app-agency': '/vone-app-agency',
      '/hi/chill-chat-agency': '/chill-chat-agency',
      '/hi/blog/chill-chat-kya-hai': '/blog/what-is-chill-chat-chamet-app',
      '/hi/blog/vone-app-kya-hai': '/blog/vone-app-poppo-live-real-or-fake',
    };
    if (isHindi) return hiToEn[pathname] || '/';
    return enToHi[pathname] || '/hi';
  })();

  const navLinks = [
    { name: isHindi ? 'होम' : 'Home', href: isHindi ? '/hi' : '/' },
    { name: isHindi ? 'हमारे बारे में' : 'About Us', href: '/about-us' },
    { name: isHindi ? 'सेवाएं' : 'Services', href: '/services' },
    { name: isHindi ? 'ब्लॉग' : 'Blog', href: '/blog' },
    { name: isHindi ? 'संपर्क करें' : 'Contact Us', href: '/contact-us' },
  ];

  const applyLabel = isHindi ? 'Abhi Apply Karein' : 'Apply Now';

  return (
    <nav id="navbar" className={cn('fixed top-0 left-0 right-0 w-full z-50 transition-all duration-500')}>
      <div className="max-w-7xl mx-auto px-0 md:px-6 lg:px-10 py-0 md:py-5 relative">
        <div
          className={cn(
            'glass-card md:rounded-full px-3 sm:px-6 lg:px-7 py-2.5 sm:py-3.5 flex items-center justify-between gap-2 min-w-0 w-full md:glowing-border relative z-50 border-b border-outline-variant/30 md:border-b-0',
            isScrolled &&
              'shadow-xl bg-surface/95 dark:bg-surface-container-lowest/95 backdrop-blur-xl'
          )}
        >
          <Link href={isHindi ? '/hi' : '/'} className="flex items-center shrink-0 min-w-0">
            <Image
              src="/Dark.svg"
              alt="Livengage"
              width={136}
              height={36}
              className="hidden dark:block w-[96px] sm:w-[136px] h-auto"
              priority
            />
            <Image
              src="/Light.svg"
              alt="Livengage"
              width={136}
              height={36}
              className="block dark:hidden w-[96px] sm:w-[136px] h-auto"
              priority
            />
          </Link>

          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    'text-sm whitespace-nowrap transition-colors',
                    isActive
                      ? 'font-semibold text-primary dark:text-white'
                      : 'font-medium text-on-surface-variant hover:text-primary dark:hover:text-white'
                  )}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            {/* Clickable WhatsApp Number in Header */}
            <TrackedWhatsAppLink
              app={currentAppSlug || 'general'}
              source="header"
              message="Hello Livengage! I would like to connect on WhatsApp."
              ariaLabel={`WhatsApp ${OFFICIAL_WHATSAPP_NUMBER_DISPLAY}`}
              className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#25D366]/10 border border-[#25D366]/30 text-xs font-bold text-[#128C7E] dark:text-[#4ade80] hover:bg-[#25D366]/20 transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{OFFICIAL_WHATSAPP_NUMBER_DISPLAY}</span>
            </TrackedWhatsAppLink>

            {/* Language Switcher (top bar on >=640px; inside mobile drawer on <640px) */}
            <Link
              href={pairedLangHref}
              className="hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-full border border-outline-variant/50 text-xs font-bold text-on-surface hover:text-primary dark:text-white transition-colors whitespace-nowrap"
              title={isHindi ? 'Switch to English' : 'हिंदी में देखें'}
            >
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isHindi ? 'EN' : 'हिन्दी'}</span>
            </Link>

            <ThemeToggle />

            {/* Prominent Apply Now Dropdown */}
            <div className="relative" ref={applyMenuRef}>
              <button
                type="button"
                onClick={() => {
                  const next = !isApplyOpen;
                  setIsApplyOpen(next);
                  if (next) {
                    trackCtaClick({
                      label: applyLabel,
                      destination: 'apply_dropdown',
                      source: 'header',
                      app: currentAppSlug || 'general',
                    });
                  }
                }}
                aria-expanded={isApplyOpen}
                aria-haspopup="menu"
                className="btn-gradient text-white text-xs sm:text-sm font-bold px-3 sm:px-5 py-2 sm:py-2.5 rounded-full inline-flex items-center gap-1 sm:gap-1.5 shadow-md hover:scale-[1.02] transition-transform cursor-pointer whitespace-nowrap min-h-[38px] sm:min-h-[42px]"
              >
                <span>{applyLabel}</span>
                <ChevronDown
                  className={cn(
                    'w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-200',
                    isApplyOpen && 'rotate-180'
                  )}
                  aria-hidden="true"
                />
              </button>

              {isApplyOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-56 rounded-2xl bg-surface dark:bg-[#1F0233] border border-outline-variant/40 dark:border-white/15 shadow-2xl p-2 z-50"
                >
                  <Link
                    role="menuitem"
                    href={agentApplyHref}
                    onClick={() => {
                      setIsApplyOpen(false);
                      trackCtaClick({
                        label: 'Become an Agent',
                        destination: agentApplyHref,
                        source: 'header_dropdown',
                        app: currentAppSlug || 'general',
                      });
                    }}
                    className="flex flex-col px-4 py-3 rounded-xl hover:bg-primary/10 text-on-surface dark:text-white transition-colors"
                  >
                    <span className="font-bold text-sm text-primary dark:text-white">
                      Become an Agent
                    </span>
                    <span className="text-xs text-on-surface-variant dark:text-[#CBD5E1]">
                      Apni host team banao &amp; kamao
                    </span>
                  </Link>
                  <Link
                    role="menuitem"
                    href={hostApplyHref}
                    onClick={() => {
                      setIsApplyOpen(false);
                      trackCtaClick({
                        label: 'Become a Host',
                        destination: hostApplyHref,
                        source: 'header_dropdown',
                        app: currentAppSlug || 'general',
                      });
                    }}
                    className="flex flex-col px-4 py-3 rounded-xl hover:bg-primary/10 text-on-surface dark:text-white transition-colors"
                  >
                    <span className="font-bold text-sm">Become a Host</span>
                    <span className="text-xs text-on-surface-variant dark:text-[#CBD5E1]">
                      Live stream karke weekly payout lo
                    </span>
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Menu Toggle Button */}
            <button
              type="button"
              className="lg:hidden flex items-center justify-center w-10 h-10 shrink-0 rounded-full bg-surface-container/90 dark:bg-white/15 border border-outline-variant/60 dark:border-white/25 text-[#0F172A] dark:text-white hover:bg-surface-variant dark:hover:bg-white/25 transition-colors cursor-pointer shadow-xs"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? 'Close mobile menu' : 'Open mobile menu'}
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5 stroke-[2.25]" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5 stroke-[2.25]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Backdrop */}
        {isMobileMenuOpen && (
          <div
            onClick={() => setIsMobileMenuOpen(false)}
            className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-xs z-30"
            aria-hidden="true"
          />
        )}

        {/* Mobile Side Drawer Menu */}
        <div
          className={cn(
            'lg:hidden fixed top-0 left-0 w-[84%] max-w-[320px] h-[100dvh] glass-card !bg-surface/98 dark:!bg-[#0B0114]/98 z-40 transition-transform duration-300 transform shadow-[20px_0_40px_rgba(0,0,0,0.25)] border-r border-outline-variant/30 dark:border-white/10',
            isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
          )}
        >
          <div className="pt-[84px] px-6 pb-24 flex flex-col gap-4 h-full overflow-y-auto">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    'text-lg py-2 transition-colors border-b border-outline-variant/20',
                    isActive
                      ? 'font-bold text-primary dark:text-white'
                      : 'font-medium text-on-surface-variant dark:text-[#E2E8F0]'
                  )}
                >
                  {link.name}
                </Link>
              );
            })}

            <div className="pt-2 flex flex-col gap-3">
              <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant dark:text-[#CBD5E1]">
                {applyLabel}
              </p>
              <Link
                href={agentApplyHref}
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  trackCtaClick({
                    label: 'Become an Agent',
                    destination: agentApplyHref,
                    source: 'header_mobile_menu',
                    app: currentAppSlug || 'general',
                  });
                }}
                className="w-full text-center py-3.5 rounded-full btn-gradient text-white font-bold text-sm"
              >
                Become an Agent
              </Link>
              <Link
                href={hostApplyHref}
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  trackCtaClick({
                    label: 'Become a Host',
                    destination: hostApplyHref,
                    source: 'header_mobile_menu',
                    app: currentAppSlug || 'general',
                  });
                }}
                className="w-full text-center py-3.5 rounded-full border border-outline-variant dark:border-white/20 text-on-surface dark:text-white font-bold text-sm"
              >
                Become a Host
              </Link>

              <TrackedWhatsAppLink
                app={currentAppSlug || 'general'}
                source="header"
                message="Hello Livengage! I have a question on WhatsApp."
                className="mt-2 w-full py-3 px-4 rounded-full bg-[#25D366]/15 border border-[#25D366]/40 text-[#128C7E] dark:text-[#4ade80] font-bold text-sm flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>{OFFICIAL_WHATSAPP_NUMBER_DISPLAY}</span>
              </TrackedWhatsAppLink>

              <Link
                href={pairedLangHref}
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-2 flex items-center gap-2 text-sm font-bold text-primary dark:text-white"
              >
                <Globe className="w-4 h-4" />
                <span>{isHindi ? 'English Website' : 'हिन्दी वेबसाइट'}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
