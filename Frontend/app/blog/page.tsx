import { Metadata } from 'next';
import { blogService } from '@/lib/strapi/services/blogs';
import { BlogPost } from '@/types/blog';
import { BreadcrumbJsonLd } from '@/components/JsonLd';
import { DEFAULT_BLOGS } from '@/data/blogs';
import { BlogIndexView } from '@/components/Blog/BlogViews';
import { buildMultilingualMetadata } from '@/lib/seo';
import { getServerLocale } from '@/lib/i18n-server';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return buildMultilingualMetadata({
    path: '/blog',
    enTitle: 'Live Streaming Host & Agency Guides | Livengage',
    enDescription:
      'Free guides for live streaming hosts and agents: how to earn on Vone and Chill Chat, payouts in India, camera setup and growing your agency.',
    hiTitle: 'लाइव स्ट्रीमिंग होस्ट और एजेंसी गाइड्स (Blog) | Livengage',
    hiDescription:
      'Vone और Chill Chat पर कमाई, भारत में UPI पेआउट, स्मार्टफोन कैमरा सेटअप और अपनी एजेंसी बढ़ाने के लिए मुफ्त हिंदी गाइड्स।',
  });
}

interface BlogsPageProps {
  searchParams: Promise<{ page?: string; category?: string }>;
}

export default async function BlogsPage({ searchParams }: BlogsPageProps) {
  const locale = await getServerLocale();
  const resolvedSearchParams = await searchParams;
  const currentPage = Math.max(1, parseInt(resolvedSearchParams.page || '1', 10));
  const PAGE_SIZE = 9;

  try {
    await blogService.getBlogs(currentPage, PAGE_SIZE);
  } catch (err) {
    console.warn('[BlogsPage] Strapi fetch failed, using curated blogs:', err);
  }

  const activeCategory = (resolvedSearchParams.category || 'all').toLowerCase();

  const categoryMatches = (blog: BlogPost, cat: string) => {
    if (cat === 'all') return true;
    const hay = `${blog.title} ${blog.slug} ${blog.excerpt}`.toLowerCase();
    if (cat === 'vone') return hay.includes('vone') || hay.includes('poppo');
    if (cat === 'chill-chat') return hay.includes('chill chat') || hay.includes('chamet');
    if (cat === 'niki') return hay.includes('niki');
    if (cat === 'agency')
      return hay.includes('agency') || hay.includes('dashboard') || hay.includes('commission');
    if (cat === 'technical')
      return hay.includes('camera') || hay.includes('setup') || hay.includes('beginner');
    return true;
  };

  const allBlogs: BlogPost[] = DEFAULT_BLOGS.filter((b) => categoryMatches(b, activeCategory));
  const totalPages = Math.max(1, Math.ceil(allBlogs.length / PAGE_SIZE));

  let featuredBlog: BlogPost | null = null;
  let regularBlogs: BlogPost[] = [];

  if (currentPage === 1) {
    featuredBlog = allBlogs[0] || null;
    regularBlogs = allBlogs.slice(1, PAGE_SIZE);
  } else {
    const startIndex = (currentPage - 1) * PAGE_SIZE;
    regularBlogs = allBlogs.slice(startIndex, startIndex + PAGE_SIZE);
  }

  const breadcrumbs = [
    { name: locale === 'hi' ? 'होम' : 'Home', url: locale === 'hi' ? '/hi' : '/' },
    { name: locale === 'hi' ? 'ब्लॉग' : 'Blog', url: '/blog' },
  ];

  return (
    <main className="min-h-screen relative overflow-hidden mesh-gradient">
      <BreadcrumbJsonLd items={breadcrumbs} />
      <div className="absolute inset-0 bg-background/50 backdrop-blur-[100px] pointer-events-none z-0" />
      <BlogIndexView
        featuredBlog={featuredBlog}
        regularBlogs={regularBlogs}
        activeCategory={activeCategory}
        currentPage={currentPage}
        totalPages={totalPages}
      />
    </main>
  );
}
