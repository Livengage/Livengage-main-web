'use client';

import { Star } from 'lucide-react';
import { getMediaUrl } from '@/lib/strapi/client';
import { useI18n } from '@/lib/i18n';

interface Props {
  data?: any;
}

const UNIQUE_TESTIMONIAL_AVATARS = [
  'https://api.livengage.com/uploads/Livengage_image_2_4b495506a0.jpg',
  'https://api.livengage.com/uploads/Livengage_image_3_9e73349229.jpg',
  'https://api.livengage.com/uploads/Livengage_image_9_1458cedbf6.jpg',
  'https://api.livengage.com/uploads/Livengage_image_10_49d871d8a0.png',
];

export function Testimonials({ data: propsData }: Props) {
  const { dict } = useI18n();
  const translatedList = dict.home.testimonials;
  const sourceAvatars = propsData?.testimonials || [];

  return (
    <section className="py-[80px] bg-surface-container-lowest mesh-gradient dark:!bg-none dark:bg-transparent relative">
      <div className="hidden dark:block absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 mix-blend-overlay"></div>
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16 relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high border border-outline-variant dark:glass-card dark:border-none mb-4">
            <span className="text-[12px] font-bold uppercase tracking-widest text-primary dark:text-on-surface-variant">
              {dict.home.testimonialsBadge}
            </span>
          </div>
          <h2 className="font-display-md text-display-md text-on-surface dark:text-white">
            {dict.home.testimonialsHeading}
          </h2>
        </div>

        <div
          className="flex overflow-x-auto snap-x snap-mandatory gap-8 pb-8 -mx-4 px-4 sm:-mx-8 sm:px-8 [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {translatedList.map((testimonial, idx) => {
            const rawAvatarUrl = sourceAvatars[idx]?.avatar?.src?.url
              ? (getMediaUrl(sourceAvatars[idx].avatar.src.url) as string)
              : UNIQUE_TESTIMONIAL_AVATARS[idx % UNIQUE_TESTIMONIAL_AVATARS.length];

            return (
              <div
                key={idx}
                className="w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333333%-1.33rem)] shrink-0 snap-center glass-card p-8 rounded-xl flex flex-col gap-6 reveal-on-scroll border border-outline-variant dark:border-white/10 dark:hover:border-secondary-container/50 transition-colors"
              >
                <div
                  className="flex text-primary dark:text-secondary-container dark:drop-shadow-[0_0_8px_rgba(218,38,118,0.8)]"
                  aria-label={`${testimonial.rating} out of 5 stars`}
                >
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="text-on-surface-variant italic leading-relaxed">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="flex items-center gap-4 mt-auto">
                  {rawAvatarUrl ? (
                    <img
                      alt={`${testimonial.author}, ${testimonial.role}`}
                      width={48}
                      height={48}
                      loading="lazy"
                      className="w-12 h-12 rounded-full object-cover border border-outline-variant dark:border-white/20"
                      src={rawAvatarUrl}
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-primary-container/50 dark:bg-secondary-container/20 border border-primary/30 dark:border-secondary-container/30 flex items-center justify-center text-primary dark:text-secondary-container font-bold">
                      {testimonial.author.substring(0, 2).toUpperCase()}
                    </div>
                  )}
                  <div>
                    <p className="font-bold text-on-surface dark:text-white">
                      {testimonial.author}
                    </p>
                    <p className="text-xs font-label-md text-primary dark:text-secondary-container uppercase tracking-widest">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-4 text-xs text-center text-on-surface-variant max-w-3xl mx-auto leading-relaxed">
          {dict.appPages.incomeDisclaimer}
        </p>
      </div>
    </section>
  );
}
