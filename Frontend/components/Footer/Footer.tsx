'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone } from 'lucide-react';
import { TrackedWhatsAppLink, OFFICIAL_WHATSAPP_NUMBER_DISPLAY } from '@/components/TrackedWhatsAppLink';
import { NewsletterForm } from '@/components/Footer/NewsletterForm';
import { useI18n } from '@/lib/i18n';

export function Footer() {
  const { t, locale } = useI18n();
  const isHi = locale === 'hi';

  return (
    <footer className="bg-surface-container-low pt-[80px] pb-24 md:pb-12 border-t border-outline-variant/50">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
        <div className="lg:col-span-1">
          <div className="mb-6">
            <Image src="/Dark.svg" alt="Livengage" width={150} height={40} className="hidden dark:block" />
            <Image src="/Light.svg" alt="Livengage" width={150} height={40} className="block dark:hidden" />
          </div>
          <p className="text-on-surface-variant text-sm leading-relaxed">
            {t('footer.tagline')}
          </p>
          <div className="flex gap-4 mt-6">
            <Link
              href="mailto:support@livengage.com"
              className="text-on-surface-variant hover:text-primary transition-colors flex items-center justify-center w-10 h-10 rounded-full bg-surface-container"
              aria-label={t('accessibility.emailSupport')}
            >
              <Mail className="w-5 h-5" aria-hidden="true" />
            </Link>
            <TrackedWhatsAppLink
              app="general"
              source="footer"
              message="Hello Livengage! I have a question about joining as an agent or host."
              className="text-on-surface-variant hover:text-primary transition-colors flex items-center justify-center w-10 h-10 rounded-full bg-surface-container"
              ariaLabel={`${t('accessibility.whatsappSupport')} ${OFFICIAL_WHATSAPP_NUMBER_DISPLAY}`}
            >
              <Phone className="w-5 h-5" aria-hidden="true" />
            </TrackedWhatsAppLink>
          </div>
          <div className="mt-4">
            <TrackedWhatsAppLink
              app="general"
              source="footer"
              message="Hello Livengage! I have a question about joining as an agent or host."
              className="inline-flex items-center gap-2 text-sm font-bold text-[#128C7E] dark:text-[#4ade80] hover:underline"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp: {OFFICIAL_WHATSAPP_NUMBER_DISPLAY}</span>
            </TrackedWhatsAppLink>
          </div>
        </div>

        <div>
          <p className="font-bold text-on-surface mb-6 font-headline-lg text-base">
            {t('footer.partnerAppsHeading')}
          </p>
          <ul className="space-y-3.5 text-on-surface-variant text-sm">
            <li><Link href="/chamet-agency" className="hover:text-primary transition-colors">Chamet</Link></li>
            <li><Link href="/niki-live-agency" className="hover:text-primary transition-colors">NIKI Live</Link></li>
            <li><Link href="/vone-app-agency" className="hover:text-primary transition-colors">Vone App</Link></li>
            <li><Link href="/crush-live-agency" className="hover:text-primary transition-colors">Crush Live</Link></li>
            <li><Link href="/takka-agency" className="hover:text-primary transition-colors">Takka</Link></li>
            <li><Link href="/chill-chat-agency" className="hover:text-primary transition-colors">{t('footer.links.chillChat')}</Link></li>
            <li><Link href="/earning-apps" className="hover:text-primary transition-colors">{t('footer.links.compareApps')}</Link></li>
          </ul>
        </div>

        <div>
          <p className="font-bold text-on-surface mb-6 font-headline-lg text-base">
            {t('footer.solutionsHeading')}
          </p>
          <ul className="space-y-3.5 text-on-surface-variant text-sm">
            <li><Link href="/become-an-agent" className="hover:text-primary transition-colors">{t('footer.links.becomeAgent')}</Link></li>
            <li><Link href="/become-a-host" className="hover:text-primary transition-colors">{t('footer.links.becomeHost')}</Link></li>
            <li><Link href="/agent-ecosystem" className="hover:text-primary transition-colors">{t('footer.links.agentEcosystem')}</Link></li>
            <li><Link href="/application-policies" className="hover:text-primary transition-colors">{isHi ? 'ऐप नीतियां' : 'Application Policies'}</Link></li>
            <li><Link href="/agent-guidelines" className="hover:text-primary transition-colors">{isHi ? 'एजेंट दिशानिर्देश' : 'Agent Guidelines'}</Link></li>
            <li><Link href="/host-guidelines" className="hover:text-primary transition-colors">{isHi ? 'होस्ट दिशानिर्देश' : 'Host Guidelines'}</Link></li>
            <li><Link href="/blog" className="hover:text-primary transition-colors">{t('footer.links.blog')}</Link></li>
          </ul>
        </div>

        <div>
          <p className="font-bold text-on-surface mb-6 font-headline-lg text-base">
            {t('footer.companyLanguagesHeading')}
          </p>
          <ul className="space-y-3.5 text-on-surface-variant text-sm">
            <li><Link href="/about-us" className="hover:text-primary transition-colors">{t('footer.links.aboutUs')}</Link></li>
            <li><Link href="/contact-us" className="hover:text-primary transition-colors">{t('footer.links.contactSupport')}</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-primary transition-colors">{t('footer.links.privacyPolicy')}</Link></li>
            <li><Link href="/terms-and-conditions" className="hover:text-primary transition-colors">{t('footer.links.terms')}</Link></li>
            <li><Link href="/disclaimer" className="hover:text-primary transition-colors">{isHi ? 'अस्वीकरण (Disclaimer)' : 'Disclaimer'}</Link></li>
            <li><Link href="/cookie-policy" className="hover:text-primary transition-colors">{isHi ? 'कुकी नीति' : 'Cookie Policy'}</Link></li>
            <li><Link href="/hi" className="hover:text-primary transition-colors">{t('footer.links.hiHome')}</Link></li>
          </ul>
        </div>

        <div>
          <p className="font-bold text-on-surface mb-6 font-headline-lg text-base">
            {t('footer.connectHeading')}
          </p>
          <NewsletterForm />
          <p className="text-xs text-on-surface-variant mt-4 leading-relaxed">
            {t('footer.supportNote')}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-[64px] pt-8 border-t border-outline-variant/50 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-label-md text-on-surface-variant">
        <p>© {new Date().getFullYear()} {t('footer.copyright')}</p>
        <div className="flex gap-8 items-center uppercase tracking-widest">
          <Link href="https://www.instagram.com/livengage" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" aria-label="Instagram">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
          </Link>
          <Link href="https://www.facebook.com/livengage" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" aria-label="Facebook">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
          </Link>
          <Link href="https://www.youtube.com/@livengage" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" aria-label="YouTube">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg>
          </Link>
          <Link href="https://t.me/livengage" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" aria-label="Telegram">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          </Link>
        </div>
      </div>
    </footer>
  );
}
