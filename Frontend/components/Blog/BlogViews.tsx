'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  HelpCircle,
  ShieldCheck,
  Sparkles,
  User,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { getMediaUrl } from '@/lib/strapi/client';
import { BlogPost } from '@/types/blog';
import { PartnerApps } from '@/components/PartnerApps';
import { EXACT_FEATURED_PARTNER_APPS } from '@/data/featured-partner-apps';
import { useI18n } from '@/lib/i18n';

const HI_BLOG_META: Record<string, { title: string; excerpt: string }> = {
  'live-streaming-camera-setup-tips': {
    title: 'लाइव स्ट्रीमिंग कैमरा सेटअप: केवल फोन के लिए 9 उपयोगी टिप्स',
    excerpt:
      'साफ और आकर्षक लाइव स्ट्रीम के 9 सरल टिप्स: लाइटिंग, कैमरा ऊंचाई, दूरी, बैकग्राउंड और स्ट्रीम से पहले की तैयारी।',
  },
  'how-to-build-a-live-streaming-agency': {
    title: 'एक सफल लाइव स्ट्रीमिंग एजेंसी कैसे बनाएं',
    excerpt:
      'लाइव स्ट्रीमिंग एजेंसी शुरू करने की व्यावहारिक गाइड: होस्ट्स खोजना, ट्रेनिंग देना और अपनी टीम को चरणबद्ध तरीके से बढ़ाना।',
  },
  'how-to-earn-on-chill-chat-chamet': {
    title: 'Chill Chat (Chamet) ऐप पर कमाई कैसे करें: संपूर्ण होस्ट गाइड',
    excerpt:
      'भारत में Chill Chat (Chamet) पर बीन्स से INR पेआउट, 1-ऑन-1 वीडियो कॉल नियम और UPI निकासी की पूरी जानकारी।',
  },
  'how-to-start-live-streaming-and-earn': {
    title: '2026 में लाइव स्ट्रीमिंग शुरू करके कमाई कैसे करें',
    excerpt:
      'नए क्रिएटर्स के लिए शुरुआत से लेकर पहले दर्शक जोड़ने और सुरक्षित पेआउट पाने तक का संपूर्ण रोडमैप।',
  },
  'what-is-chill-chat-chamet-app': {
    title: 'Chamet (Chill Chat) ऐप क्या है? उपयोग, सुरक्षा और कमाई',
    excerpt:
      'भारत में Chill Chat के नाम से चलने वाले Chamet प्लेटफॉर्म की पूरी जानकारी, सेफ्टी नियम और UPI पेआउट।',
  },
  'vone-app-poppo-live-real-or-fake': {
    title: 'Vone App (Poppo Live) असली है या नकली? पूरी सच्चाई और पेआउट गाइड',
    excerpt:
      'Vone App कैसे काम करता है, क्या यह सुरक्षित है और भारतीय होस्ट व एजेंट्स UPI में भुगतान कैसे लेते हैं।',
  },
};

function getBlogUrl(blog: BlogPost, isHindi: boolean) {
  if (isHindi) {
    if (blog.slug === 'what-is-chill-chat-chamet-app') return '/hi/blog/chill-chat-kya-hai';
    if (blog.slug === 'vone-app-poppo-live-real-or-fake') return '/hi/blog/vone-app-kya-hai';
  }
  if (blog.slug) return `/blog/${blog.slug}`;
  const titleSlug = (blog.title || 'post')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  return `/blog/${titleSlug}`;
}

export function BlogIndexView({
  featuredBlog,
  regularBlogs,
  activeCategory,
  currentPage,
  totalPages,
}: {
  featuredBlog: BlogPost | null;
  regularBlogs: BlogPost[];
  activeCategory: string;
  currentPage: number;
  totalPages: number;
}) {
  const { isHindi, dict, t } = useI18n();
  const b = dict.blog;

  const categories = [
    { label: b.allCategories, key: 'all' },
    { label: 'Vone App (Poppo)', key: 'vone' },
    { label: 'Chill Chat (Chamet)', key: 'chill-chat' },
    { label: 'Niki Live', key: 'niki' },
    { label: isHindi ? 'एजेंसी निर्माण' : 'Agency Building', key: 'agency' },
    { label: isHindi ? 'तकनीकी सेटअप' : 'Technical Setup', key: 'technical' },
  ];

  const localizeMeta = (post: BlogPost) => {
    if (!isHindi) return { title: post.title, excerpt: post.excerpt };
    return HI_BLOG_META[post.slug || ''] || { title: post.title, excerpt: post.excerpt };
  };

  return (
    <>
      <div className="relative z-10 pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="mb-12 text-center md:text-left relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{b.badge}</span>
          </div>
          <h1 className="font-display-md text-4xl md:text-6xl leading-tight text-on-surface mb-6 tracking-tight">
            {b.heading}
          </h1>
          <div className="max-w-4xl space-y-4 text-on-surface-variant font-body-lg text-base md:text-lg leading-relaxed">
            {isHindi ? (
              <>
                <p>
                  आधिकारिक <strong>Livengage नॉलेज बेस</strong> में आपका स्वागत है। यहाँ भारत और दक्षिण एशिया के लाइव स्ट्रीमिंग होस्ट्स और एजेंसी लीडर्स के लिए व्यावहारिक गाइड उपलब्ध हैं।
                </p>
                <p>
                  <strong>Chill Chat (Chamet भारत)</strong>, <strong>Vone App (Poppo Live भारत)</strong>, <strong>Livestream</strong> और <strong>Niki Live</strong> जैसे प्लेटफॉर्म्स पर नियमित स्ट्रीमिंग, सही कैमरा/लाइटिंग सेटअप और UPI पेआउट की पूरी प्रक्रिया सरल भाषा में समझें।
                </p>
              </>
            ) : (
              <>
                <p>
                  Welcome to the official <strong>Livengage Knowledge Base</strong>, an educational resource for mobile live streaming broadcasters, digital talent, and agency leaders across India and worldwide.
                </p>
                <p>
                  Learn verified onboarding steps, smartphone camera/lighting setups, and weekly UPI/bank payout guidelines across <strong>Chill Chat (Chamet India)</strong>, <strong>Vone App (Poppo Live India)</strong>, <strong>Livestream</strong>, and <strong>Niki Live</strong>.
                </p>
              </>
            )}
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-3 mb-12">
          {categories.map((cat) => (
            <Link
              key={cat.key}
              href={cat.key === 'all' ? '/blog' : `/blog?category=${cat.key}`}
              className={cn(
                'px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer select-none',
                activeCategory === cat.key
                  ? 'bg-primary text-white shadow-md shadow-primary/25'
                  : 'glass-card border border-outline-variant/30 dark:border-white/10 text-on-surface dark:text-white/80 hover:text-primary hover:border-primary/40'
              )}
            >
              {cat.label}
            </Link>
          ))}
        </div>

        {/* Featured Blog */}
        {featuredBlog && currentPage === 1 && (
          <div className="mb-16">
            <Link
              href={getBlogUrl(featuredBlog, isHindi)}
              className="group block relative rounded-3xl overflow-hidden glass-card border border-outline-variant/30 dark:border-white/10 hover:border-primary/50 transition-all duration-500 shadow-xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 md:p-10">
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-wider text-primary">
                    <span>{b.featuredBadge}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>{featuredBlog.author || 'Priya Sharma'}</span>
                  </div>
                  <h2 className="font-display-md text-2xl md:text-4xl text-on-surface group-hover:text-primary transition-colors leading-tight">
                    {localizeMeta(featuredBlog).title}
                  </h2>
                  <p className="font-body-md text-on-surface-variant text-base md:text-lg line-clamp-3 leading-relaxed">
                    {localizeMeta(featuredBlog).excerpt}
                  </p>
                  <div className="flex items-center gap-6 pt-4 text-sm text-on-surface-variant">
                    {featuredBlog.publishedDate && (
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        {new Date(featuredBlog.publishedDate).toLocaleDateString(
                          isHindi ? 'hi-IN' : 'en-US',
                          { month: 'short', day: 'numeric', year: 'numeric' }
                        )}
                      </span>
                    )}
                    <span className="flex items-center gap-1.5 text-primary font-semibold group-hover:translate-x-1 transition-transform">
                      {t('commonButtons.readMore')} <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
                <div className="lg:col-span-5 relative h-64 md:h-80 rounded-2xl overflow-hidden bg-surface-container">
                  {featuredBlog.coverImage?.url && (
                    <Image
                      src={getMediaUrl(featuredBlog.coverImage.url) || featuredBlog.coverImage.url}
                      alt={featuredBlog.coverImage.alternativeText || featuredBlog.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                </div>
              </div>
            </Link>
          </div>
        )}

        {/* Regular Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regularBlogs.map((blog) => {
            const localized = localizeMeta(blog);
            return (
              <Link
                key={blog.id || blog.slug}
                href={getBlogUrl(blog, isHindi)}
                className="group flex flex-col rounded-3xl overflow-hidden glass-card border border-outline-variant/30 dark:border-white/10 hover:border-primary/50 transition-all duration-300 shadow-sm hover:shadow-lg hover:-translate-y-1"
              >
                <div className="relative h-52 bg-surface-container overflow-hidden">
                  {blog.coverImage?.url ? (
                    <Image
                      src={getMediaUrl(blog.coverImage.url) || blog.coverImage.url}
                      alt={blog.coverImage.alternativeText || localized.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-primary/5 text-primary">
                      <BookOpen className="w-8 h-8" />
                    </div>
                  )}
                </div>
                <div className="flex-1 p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 text-xs text-on-surface-variant font-medium">
                      {blog.publishedDate && (
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {new Date(blog.publishedDate).toLocaleDateString(
                            isHindi ? 'hi-IN' : 'en-US',
                            { month: 'short', day: 'numeric', year: 'numeric' }
                          )}
                        </span>
                      )}
                      {blog.author && (
                        <>
                          <span className="w-1 h-1 rounded-full bg-outline-variant" />
                          <span>{blog.author}</span>
                        </>
                      )}
                    </div>
                    <h3 className="font-display-sm text-xl text-on-surface group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                      {localized.title}
                    </h3>
                    <p className="font-body-sm text-sm text-on-surface-variant line-clamp-3 leading-relaxed">
                      {localized.excerpt}
                    </p>
                  </div>
                  <div className="pt-2 flex items-center text-primary text-sm font-semibold group-hover:translate-x-1 transition-transform">
                    {t('commonButtons.readMore')} <ArrowRight className="w-4 h-4 ml-1.5" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-16 flex items-center justify-center gap-2">
            {currentPage > 1 && (
              <Link
                href={`/blog?page=${currentPage - 1}`}
                className="px-5 py-2.5 rounded-full glass-card border border-outline-variant/30 text-sm font-semibold flex items-center gap-2 hover:border-primary"
              >
                <ChevronLeft className="w-4 h-4" /> {isHindi ? 'पिछला' : 'Previous'}
              </Link>
            )}
            <span className="px-4 py-2 text-sm text-on-surface-variant">
              {isHindi ? `पृष्ठ ${currentPage} / ${totalPages}` : `Page ${currentPage} of ${totalPages}`}
            </span>
            {currentPage < totalPages && (
              <Link
                href={`/blog?page=${currentPage + 1}`}
                className="px-5 py-2.5 rounded-full glass-card border border-outline-variant/30 text-sm font-semibold flex items-center gap-2 hover:border-primary"
              >
                {isHindi ? 'अगला' : 'Next'} <ChevronRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        )}
      </div>

      <PartnerApps data={{ apps: EXACT_FEATURED_PARTNER_APPS }} />
    </>
  );
}

export function BlogDetailChromeTop({
  blog,
  imageUrl,
  hiGuideHref,
}: {
  blog: BlogPost;
  imageUrl: string;
  hiGuideHref?: string;
}) {
  const { isHindi, dict } = useI18n();
  const b = dict.blog;

  return (
    <>
      <Link
        href="/blog"
        className="inline-flex items-center text-on-surface-variant hover:text-primary transition-colors mb-10 font-medium group"
      >
        <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
        <span>{b.backToAll}</span>
      </Link>

      {isHindi && hiGuideHref && (
        <div className="mb-8 p-4 rounded-2xl bg-primary/10 border border-primary/25 flex flex-wrap items-center justify-between gap-3 text-sm">
          <span className="font-semibold text-on-surface dark:text-white">
            यह गाइड पूर्ण हिंदी में भी उपलब्ध है:
          </span>
          <Link href={hiGuideHref} className="btn-gradient px-5 py-2 rounded-full text-white font-bold text-xs">
            पूर्ण हिंदी गाइड पढ़ें →
          </Link>
        </div>
      )}

      <header className="mb-12 text-center md:text-left">
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-6 text-sm text-on-surface-variant dark:text-[#CBD5E1]">
          {blog.publishedDate && (
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-primary" />
              <span>{b.publishedLabel}</span>
              <time dateTime={blog.publishedDate}>
                {new Date(blog.publishedDate).toLocaleDateString(isHindi ? 'hi-IN' : 'en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
            </span>
          )}
          {blog.updatedAt && (
            <>
              <span className="w-1.5 h-1.5 rounded-full bg-primary/40" />
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-primary" />
                <span>{isHindi ? 'अद्यतन:' : 'Last updated:'}</span>
                <time dateTime={blog.updatedAt}>
                  {new Date(blog.updatedAt).toLocaleDateString(isHindi ? 'hi-IN' : 'en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </time>
              </span>
            </>
          )}
          {blog.author && (
            <>
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              <Link
                href={`/blog/author/${blog.author.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                className="flex items-center gap-1.5 font-medium hover:text-primary transition-colors"
              >
                <User className="w-4 h-4 text-primary" />
                {blog.author}
              </Link>
            </>
          )}
          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          <span className="text-primary font-semibold">
            {isHindi ? 'वेरिफाइड एजेंसी गाइड' : 'Verified Agency Guide'}
          </span>
        </div>

        <h1 className="font-display-lg text-3xl md:text-5xl lg:text-6xl leading-tight text-on-surface dark:text-white mb-8">
          {isHindi && HI_BLOG_META[blog.slug || '']
            ? HI_BLOG_META[blog.slug || ''].title
            : blog.title}
        </h1>

        {imageUrl && (
          <div className="relative rounded-3xl overflow-hidden bg-surface-container mt-8 border border-outline-variant/30 dark:border-white/10 shadow-xl">
            <div className="relative w-full h-[320px] md:h-[480px]">
              <Image
                src={imageUrl}
                alt={blog.coverImage?.alternativeText || blog.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1000px"
                className="object-cover"
              />
            </div>
          </div>
        )}
      </header>
    </>
  );
}

export function BlogDetailChromeBottom({
  blog,
  relatedGuides,
}: {
  blog: BlogPost;
  relatedGuides: BlogPost[];
}) {
  const { isHindi, dict, t } = useI18n();
  const b = dict.blog;

  return (
    <>
      {blog.faqs && blog.faqs.length > 0 && (
        <section className="mt-14 p-8 md:p-12 rounded-[32px] glass-card border border-outline-variant/30 dark:border-white/10 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <HelpCircle className="w-6 h-6 text-primary" />
            <h2 className="font-display-sm text-2xl md:text-3xl font-bold text-on-surface dark:text-white">
              {dict.faq.heading}
            </h2>
          </div>
          <div className="divide-y divide-outline-variant/20 dark:divide-white/10">
            {blog.faqs.map((faq, idx) => (
              <div key={idx} className="py-5 space-y-2">
                <h3 className="font-bold text-lg text-on-surface dark:text-white flex items-start gap-2">
                  <span className="text-primary font-mono text-sm mt-0.5">Q{idx + 1}.</span>
                  {faq.question}
                </h3>
                <p className="text-on-surface-variant dark:text-[#CBD5E1] text-base leading-relaxed pl-6">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Author Bio Box */}
      <div className="mt-12 p-8 rounded-3xl glass-card border border-outline-variant/30 dark:border-white/10 flex flex-col sm:flex-row items-center gap-6">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-secondary-container flex items-center justify-center text-white text-2xl font-black shrink-0 shadow-lg">
          {blog.author ? blog.author.charAt(0) : 'P'}
        </div>
        <div className="space-y-2 text-center sm:text-left flex-1">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <Link
              href={`/blog/author/${(blog.author || 'Priya Sharma').toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
              className="font-bold text-xl text-on-surface dark:text-white hover:text-primary transition-colors"
            >
              {blog.author || 'Priya Sharma'}
            </Link>
            <ShieldCheck className="w-5 h-5 text-primary" />
            <span className="text-xs uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-primary/10 text-primary">
              {isHindi ? 'टैलेंट रणनीतिकार' : 'Talent Strategist'}
            </span>
          </div>
          <p className="text-sm text-on-surface-variant dark:text-[#CBD5E1] leading-relaxed">
            {isHindi
              ? 'Livengage में सीनियर टैलेंट रणनीतिकार। 6+ वर्षों से भारत और दक्षिण-पूर्व एशिया के क्रिएटर्स को Chill Chat (Chamet) और Vone App (Poppo Live) पर मार्गदर्शन दे रही हैं।'
              : 'Senior talent strategist and creator monetization advisor at Livengage with 6+ years guiding digital creators on Chill Chat (Chamet) and Vone App (Poppo Live).'}
          </p>
        </div>
      </div>

      {relatedGuides.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display-sm text-2xl md:text-3xl font-bold text-on-surface dark:text-white mb-6">
            {b.relatedHeading}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedGuides.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className="glass-card rounded-2xl p-6 border border-outline-variant/30 dark:border-white/10 hover:border-primary/50 transition-all flex flex-col justify-between group"
              >
                <div className="space-y-2">
                  <span className="text-xs font-bold text-primary uppercase tracking-wider">
                    {isHindi ? 'गाइड' : 'Guide'}
                  </span>
                  <h3 className="font-bold text-base text-on-surface group-hover:text-primary transition-colors line-clamp-2">
                    {isHindi && HI_BLOG_META[item.slug || '']
                      ? HI_BLOG_META[item.slug || ''].title
                      : item.title}
                  </h3>
                  <p className="text-xs text-on-surface-variant line-clamp-2">
                    {isHindi && HI_BLOG_META[item.slug || '']
                      ? HI_BLOG_META[item.slug || ''].excerpt
                      : item.excerpt}
                  </p>
                </div>
                <span className="pt-4 text-xs font-semibold text-primary flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  {t('commonButtons.readMore')} <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="mt-16 p-8 md:p-12 rounded-3xl bg-gradient-to-r from-primary/10 via-secondary-container/10 to-primary/5 border border-primary/20 dark:border-white/10 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-3 max-w-xl">
          <h3 className="font-display-md text-2xl md:text-3xl font-bold text-on-surface dark:text-white">
            {dict.agent.ecosystem.ctaTitle}
          </h3>
          <p className="text-on-surface-variant dark:text-[#CBD5E1]">{dict.agent.ecosystem.ctaDesc}</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 shrink-0">
          <Link
            href="/become-an-agent#apply"
            className="btn-gradient px-8 py-4 text-white rounded-full font-bold shadow-lg flex items-center justify-center gap-2 hover:scale-105 transition-transform"
          >
            <span>{t('commonButtons.joinAsAgent')}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/agent-ecosystem"
            className="glass-card px-8 py-4 text-on-surface dark:text-white rounded-full font-bold border border-outline-variant/30 hover:bg-surface-container transition-colors flex items-center justify-center"
          >
            {t('commonButtons.exploreEcosystem')}
          </Link>
        </div>
      </div>
    </>
  );
}

export function BlogAuthorView({
  authorName,
  authorGuides,
}: {
  authorName: string;
  authorGuides: BlogPost[];
}) {
  const { isHindi, dict, t } = useI18n();

  return (
    <div className="px-6 md:px-12 max-w-5xl mx-auto">
      <Link
        href="/blog"
        className="inline-flex items-center text-on-surface-variant hover:text-primary transition-colors mb-10 font-medium group"
      >
        <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
        <span>{dict.blog.backToAll}</span>
      </Link>

      <div className="p-8 md:p-12 rounded-[32px] glass-card border border-outline-variant/30 dark:border-white/10 shadow-lg mb-16 flex flex-col md:flex-row items-center md:items-start gap-8">
        <div className="w-28 h-28 md:w-36 md:h-36 rounded-3xl bg-gradient-to-br from-primary to-secondary-container flex items-center justify-center text-white text-4xl md:text-5xl font-black shrink-0 shadow-xl">
          {authorName.charAt(0)}
        </div>
        <div className="space-y-4 text-center md:text-left flex-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isHindi ? 'वेरिफाइड एजेंसी लेखक' : 'Verified Agency Author'}</span>
          </div>
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
            <h1 className="font-display-md text-3xl md:text-4xl font-bold text-on-surface dark:text-white">
              {authorName}
            </h1>
            <ShieldCheck className="w-6 h-6 text-primary" />
          </div>
          <p className="text-primary font-semibold text-base">
            {isHindi
              ? 'सीनियर टैलेंट रणनीतिकार एवं लाइव स्ट्रीमिंग सलाहकार'
              : 'Senior Talent Strategist & Live Streaming Monetization Advisor'}
          </p>
          <p className="text-on-surface-variant dark:text-[#CBD5E1] leading-relaxed max-w-2xl">
            {isHindi
              ? 'Priya Sharma Livengage में सीनियर टैलेंट रणनीतिकार हैं और 6+ वर्षों से भारत, दक्षिण-पूर्व एशिया और मध्य पूर्व में स्ट्रीमर्स व एजेंसी लीडर्स को मार्गदर्शन दे रही हैं।'
              : 'Priya Sharma is the Senior Talent Strategist at Livengage with over six years of experience mentoring mobile live streamers and agency owners across India, Southeast Asia, and the Middle East.'}
          </p>
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 pt-2 text-sm text-on-surface-variant">
            <span className="flex items-center gap-1.5 font-medium">
              <Award className="w-4 h-4 text-primary" /> {isHindi ? '6+ वर्षों का अनुभव' : '6+ Years Experience'}
            </span>
          </div>
        </div>
      </div>

      <div>
        <h2 className="font-display-sm text-2xl md:text-3xl font-bold text-on-surface dark:text-white mb-8">
          {isHindi ? `${authorName} द्वारा प्रकाशित गाइड्स` : `Guides Published by ${authorName}`}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {authorGuides.map((blog) => (
            <Link
              key={blog.slug}
              href={`/blog/${blog.slug}`}
              className="glass-card p-6 rounded-3xl border border-outline-variant/30 dark:border-white/10 hover:border-primary/50 transition-all flex flex-col justify-between gap-4 group"
            >
              <div>
                <h3 className="font-bold text-xl text-on-surface dark:text-white group-hover:text-primary transition-colors mb-2">
                  {isHindi && HI_BLOG_META[blog.slug || '']
                    ? HI_BLOG_META[blog.slug || ''].title
                    : blog.title}
                </h3>
                <p className="text-sm text-on-surface-variant line-clamp-2">
                  {isHindi && HI_BLOG_META[blog.slug || '']
                    ? HI_BLOG_META[blog.slug || ''].excerpt
                    : blog.excerpt}
                </p>
              </div>
              <span className="text-xs font-bold text-primary inline-flex items-center gap-1">
                {t('commonButtons.readMore')} <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
