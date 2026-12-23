'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { TrackedWhatsAppLink } from '@/components/TrackedWhatsAppLink';
import { trackCtaClick } from '@/lib/analytics';
import { resolveAppQuerySlug } from '@/lib/apps';
import { useI18n } from '@/lib/i18n';

export function MobileStickyBar() {
  const [isFormVisible, setIsFormVisible] = useState(false);
  const pathname = usePathname() || '/';
  const router = useRouter();
  const { isHindi, t } = useI18n();
  const currentAppSlug = resolveAppQuerySlug(pathname);

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;

    const findTargets = () => {
      const elements: Element[] = [];
      const applyEl = document.getElementById('apply');
      const applyNowEl = document.getElementById('apply-now');
      if (applyEl) elements.push(applyEl);
      if (applyNowEl && applyNowEl !== applyEl) elements.push(applyNowEl);
      document.querySelectorAll('form[data-application-form="true"]').forEach((formEl) => {
        if (!elements.includes(formEl)) elements.push(formEl);
      });
      return elements;
    };

    const visibleSet = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSet.add(entry.target);
          } else {
            visibleSet.delete(entry.target);
          }
        });
        setIsFormVisible(visibleSet.size > 0);
      },
      { threshold: 0.08 }
    );

    const targets = findTargets();
    targets.forEach((el) => observer.observe(el));

    const timer = window.setTimeout(() => {
      const delayed = findTargets();
      delayed.forEach((el) => observer.observe(el));
    }, 600);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [pathname]);

  const handleApplyClick = () => {
    const query = currentAppSlug ? `?app=${currentAppSlug}` : '';
    const fallbackDest = isHindi
      ? `/hi/become-an-agent${query}#apply`
      : `/become-an-agent${query}#apply`;

    trackCtaClick({
      label: t('commonButtons.applyNow'),
      destination: fallbackDest,
      source: 'mobile_sticky_bar',
      app: currentAppSlug || 'general',
    });

    const target = document.getElementById('apply') || document.getElementById('apply-now');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    router.push(fallbackDest);
  };

  return (
    <div
      className={`md:hidden fixed bottom-0 inset-x-0 z-50 h-14 px-3 bg-surface/95 dark:bg-[#150222]/95 backdrop-blur-xl border-t border-outline-variant/40 dark:border-white/15 shadow-[0_-8px_24px_rgba(0,0,0,0.12)] transition-all duration-300 ${
        isFormVisible ? 'translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
      }`}
      role="region"
      aria-label={t('commonButtons.applyNow')}
    >
      <div className="h-full max-w-lg mx-auto grid grid-cols-2 gap-2.5 items-center">
        <button
          type="button"
          onClick={handleApplyClick}
          className="h-10 btn-gradient text-white rounded-full font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition-transform cursor-pointer"
        >
          <span>{t('commonButtons.applyNow')}</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>

        <TrackedWhatsAppLink
          app={currentAppSlug || 'general'}
          source="sticky_bar"
          message="Hello Livengage! I want to inquire about joining Livengage."
          className="h-10 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-full font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition-transform"
        >
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t('commonButtons.stickyWhatsapp')}</span>
        </TrackedWhatsAppLink>
      </div>
    </div>
  );
}
