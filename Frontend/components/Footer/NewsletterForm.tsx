'use client';

import { useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import { useI18n } from '@/lib/i18n';

export function NewsletterForm() {
  const { t } = useI18n();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail('');
  };

  if (submitted) {
    return (
      <p className="text-sm text-primary font-semibold py-4">
        {t('footer.newsletterThanks')}
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex p-2 bg-surface rounded-full focus-within:ring-2 ring-primary transition-all border border-outline-variant"
      aria-label={t('footer.connectHeading')}
    >
      <label htmlFor="footer-newsletter-email" className="sr-only">
        {t('footer.emailPlaceholder')}
      </label>
      <input
        id="footer-newsletter-email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={t('footer.emailPlaceholder')}
        required
        aria-required="true"
        className="bg-transparent border-none focus:ring-0 focus:outline-none text-sm px-4 w-full text-on-surface placeholder:text-on-surface-variant/70"
      />
      <button
        type="submit"
        className="btn-gradient cursor-pointer text-white p-3 rounded-full hover:opacity-90 transition-opacity"
        aria-label={t('accessibility.subscribe')}
      >
        <Send className="w-4 h-4" aria-hidden="true" />
      </button>
    </form>
  );
}
