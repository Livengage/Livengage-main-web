import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Icon } from '@/components/ui/Icon';
import { TrackedWhatsAppLink } from '@/components/TrackedWhatsAppLink';

interface ApplicationStep {
  id?: number;
  icon?: string;
  title?: string;
  description?: string;
}

interface ApplicationSectionProps {
  data?: {
    heading?: string;
    description?: string;
    steps?: ApplicationStep[];
  };
}

export function ApplicationSection({ data }: ApplicationSectionProps) {
  if (!data) return null;

  const { heading, description, steps } = data;

  return (
    <section className="py-20 bg-surface dark:bg-[#0B0114]" id="apply-now">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7">
          {heading && (
            <h2 className="font-display-lg text-3xl md:text-5xl font-black mb-5 text-on-surface dark:text-white tracking-tight leading-[1.1]">
              {heading}
            </h2>
          )}
          {description && (
            <p className="font-body-lg text-base md:text-lg text-on-surface-variant dark:text-[#E2E8F0] mb-8 leading-relaxed max-w-xl">
              {description}
            </p>
          )}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#apply"
              className="w-full sm:w-auto btn-gradient px-8 py-4 rounded-full text-white font-bold text-base inline-flex items-center justify-center gap-2 shadow-lg min-h-[48px]"
            >
              <span>Apply Karein – Free</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </a>
            <TrackedWhatsAppLink
              app="general"
              source="faq"
              message="Hello Livengage! Mujhe Host ban-ne ke baare mein poochhna hai."
              className="w-full sm:w-auto px-7 py-4 rounded-full bg-[#25D366] hover:bg-[#128C7E] text-white font-bold text-base inline-flex items-center justify-center gap-2 shadow-lg min-h-[48px]"
            >
              <span>Aur sawal? WhatsApp karein</span>
            </TrackedWhatsAppLink>
            <Link
              href="/become-an-agent#apply"
              className="w-full sm:w-auto px-7 py-4 rounded-full border border-outline-variant/50 dark:border-white/20 text-on-surface dark:text-white font-bold text-base inline-flex items-center justify-center hover:bg-surface-container min-h-[48px]"
            >
              <span>Agent Banna Hai?</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          {steps && steps.length > 0 && (
            <div className="relative border-l-2 border-primary/20 dark:border-[#7C3AED]/30 ml-6 space-y-10 pb-2">
              {steps.map((step, idx) => {
                const displayIcon = step.icon || 'bolt';
                return (
                  <div key={step.id || step.title || idx} className="relative pl-10 group">
                    <div className="absolute -left-[25px] top-0 w-12 h-12 rounded-full bg-[#F8FAFC] dark:bg-[#0B0114] flex items-center justify-center z-10">
                      <div className="w-10 h-10 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center text-primary dark:text-[#D2BBFF] shadow-inner">
                        <Icon name={displayIcon} className="w-5 h-5" />
                      </div>
                    </div>

                    {step.title && (
                      <h3 className="font-bold text-xl mb-1.5 text-on-surface dark:text-white">
                        {step.title}
                      </h3>
                    )}
                    {step.description && (
                      <p className="text-on-surface-variant dark:text-[#E2E8F0] text-base leading-relaxed">
                        {step.description}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
