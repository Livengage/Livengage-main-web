'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Icon } from '@/components/ui/Icon';
import { TrackedWhatsAppLink } from '@/components/TrackedWhatsAppLink';
import { useI18n } from '@/lib/i18n';

const EN_STEPS = [
  {
    icon: 'edit_document',
    title: 'Apply Online',
    description: 'Submit your quick details and preferred streaming platform in under a minute.',
  },
  {
    icon: 'video_camera_front',
    title: 'Review & Match',
    description: 'Our coordinator reviews your profile and guides your free in-app verification.',
  },
  {
    icon: 'rocket_launch',
    title: 'Go Live & Earn Weekly',
    description: 'Activate your VIP host badge, broadcast safely, and receive weekly UPI or bank payouts.',
  },
];

const HI_STEPS = [
  {
    icon: 'edit_document',
    title: 'ऑनलाइन आवेदन करें',
    description: 'एक मिनट से कम समय में अपना नाम, WhatsApp नंबर और पसंदीदा ऐप चुनकर फॉर्म भरें।',
  },
  {
    icon: 'video_camera_front',
    title: 'प्रोफ़ाइल समीक्षा और सहायता',
    description: 'हमारे कोऑर्डिनेटर आपकी प्रोफ़ाइल देखकर मुफ्त इन-ऐप वेरिफिकेशन में मदद करते हैं।',
  },
  {
    icon: 'rocket_launch',
    title: 'लाइव आएं और साप्ताहिक कमाई करें',
    description: 'अपना VIP होस्ट बैज सक्रिय करें, सुरक्षित स्ट्रीम करें और हर हफ्ते UPI या बैंक में पेआउट पाएं।',
  },
];

export function ApplicationSection({ data: _data }: { data?: unknown }) {
  const { isHindi, dict, t } = useI18n();
  const steps = isHindi ? HI_STEPS : EN_STEPS;

  return (
    <section className="py-20 bg-surface dark:bg-[#0B0114]" id="apply-now">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7">
          <h2 className="font-display-lg text-3xl md:text-5xl font-black mb-5 text-on-surface dark:text-white tracking-tight leading-[1.1]">
            {dict.becomeHost.stepsHeading}
          </h2>
          <p className="font-body-lg text-base md:text-lg text-on-surface-variant dark:text-[#E2E8F0] mb-8 leading-relaxed max-w-xl">
            {dict.becomeHost.stepsDesc}
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-4">
            <a
              href="#apply"
              className="w-full sm:w-auto btn-gradient px-8 py-4 rounded-full text-white font-bold text-base inline-flex items-center justify-center gap-2 shadow-lg min-h-[48px]"
            >
              <span>{t('commonButtons.applyFree')}</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </a>
            <TrackedWhatsAppLink
              app="general"
              source="faq"
              message="Hello Livengage! I want to ask a question about becoming a Host."
              className="w-full sm:w-auto px-7 py-4 rounded-full bg-[#25D366] hover:bg-[#128C7E] text-white font-bold text-base inline-flex items-center justify-center gap-2 shadow-lg min-h-[48px]"
            >
              <span>{t('commonButtons.moreQuestionsWhatsapp')}</span>
            </TrackedWhatsAppLink>
            <Link
              href="/become-an-agent#apply"
              className="w-full sm:w-auto px-7 py-4 rounded-full border border-outline-variant/50 dark:border-white/20 text-on-surface dark:text-white font-bold text-base inline-flex items-center justify-center hover:bg-surface-container min-h-[48px]"
            >
              <span>{t('commonButtons.becomeAgent')}</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative border-l-2 border-primary/20 dark:border-[#7C3AED]/30 ml-6 space-y-10 pb-2">
            {steps.map((step, idx) => (
              <div key={idx} className="relative pl-10 group">
                <div className="absolute -left-[25px] top-0 w-12 h-12 rounded-full bg-[#F8FAFC] dark:bg-[#0B0114] flex items-center justify-center z-10">
                  <div className="w-10 h-10 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center text-primary dark:text-[#D2BBFF] shadow-inner">
                    <Icon name={step.icon} className="w-5 h-5" />
                  </div>
                </div>
                <h3 className="font-bold text-xl mb-1.5 text-on-surface dark:text-white">
                  {step.title}
                </h3>
                <p className="text-on-surface-variant dark:text-[#E2E8F0] text-base leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
