'use client';

import { ChevronDown, MessageCircle } from 'lucide-react';
import { TrackedWhatsAppLink } from '@/components/TrackedWhatsAppLink';
import { useI18n } from '@/lib/i18n';

interface Props {
  data?: any;
  useHomeFaqs?: boolean;
}

export function FAQ({ data, useHomeFaqs = false }: Props) {
  const { dict, t } = useI18n();
  const faqs = useHomeFaqs ? dict.home.homeFaqs : (data?.faqs || dict.home.homeFaqs);
  const heading = useHomeFaqs ? dict.faq.heading : (data?.heading || dict.faq.heading);

  if (!faqs || faqs.length === 0) return null;

  return (
    <section className="py-[80px] bg-surface-container-lowest mesh-gradient dark:!bg-none dark:bg-transparent relative">
      <div className="max-w-3xl mx-auto px-6 md:px-12 relative z-10">
        {heading && (
          <h2 className="font-display-md text-display-md mb-16 text-center text-on-surface dark:text-white">
            {heading}
          </h2>
        )}
        <div className="space-y-6">
          {faqs.map((faq: { question: string; answer: string }, idx: number) => (
            <details
              key={idx}
              className="glass-card rounded-2xl overflow-hidden group marker:hidden border border-outline-variant dark:border-white/10 dark:hover:border-primary-container/50 transition-colors shadow-lg dark:shadow-none reveal-on-scroll"
            >
              <summary className="cursor-pointer w-full px-6 md:px-8 py-6 md:py-8 flex items-center justify-between text-left transition-colors list-none select-none dark:hover:bg-white/5">
                <span className="font-headline-lg text-lg md:text-xl font-bold text-on-surface dark:text-white pr-6">
                  {faq.question}
                </span>
                <div className="w-11 h-11 rounded-full bg-primary-container/30 dark:bg-surface-container-lowest flex items-center justify-center shrink-0 border border-primary/20 dark:border-outline-variant group-open:bg-primary group-open:dark:bg-primary group-open:border-transparent transition-all group-open:rotate-180">
                  <ChevronDown className="w-6 h-6 text-primary group-open:text-white transition-colors" />
                </div>
              </summary>
              <div className="pb-8 pt-0 text-on-surface-variant dark:text-[#E2E8F0] leading-relaxed text-base md:text-lg border-t border-outline-variant/50 dark:border-white/10 mt-2 mx-6 md:mx-8">
                <div className="pt-6">{faq.answer}</div>
              </div>
            </details>
          ))}
        </div>

        <div className="mt-10 text-center">
          <TrackedWhatsAppLink
            app="general"
            source="faq"
            message="Hello Livengage! I have more questions about joining as an agent or host."
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#25D366] text-white font-bold text-base shadow-lg hover:bg-[#128C7E] transition-colors min-h-[48px]"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            <span>{t('commonButtons.moreQuestionsWhatsapp')}</span>
          </TrackedWhatsAppLink>
        </div>
      </div>
    </section>
  );
}
