import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { blogService } from '@/lib/strapi/services/blogs';
import { getMediaUrl } from '@/lib/strapi/client';
import { BlogPost } from '@/types/blog';
import { RichTextRenderer } from '@/components/Blog/RichTextRenderer';
import { BreadcrumbJsonLd, ArticleJsonLd, FaqJsonLd } from '@/components/JsonLd';
import { DEFAULT_BLOGS } from '@/data/blogs';
import { PartnerApps } from '@/components/PartnerApps';
import { EXACT_FEATURED_PARTNER_APPS } from '@/data/featured-partner-apps';
import { BlogDetailChromeTop, BlogDetailChromeBottom } from '@/components/Blog/BlogViews';
import { getServerLocale } from '@/lib/i18n-server';

interface Props {
  params: Promise<{ slug: string }>;
}

async function findBlog(slug: string): Promise<BlogPost | undefined> {
  const parts = slug.split('--');
  const documentId = parts.length > 1 ? parts[parts.length - 1] : slug;

  try {
    const strapiRes =
      parts.length > 1
        ? await blogService.getBlogByDocumentId(documentId)
        : await blogService.getBlogBySlug(slug);
    if (strapiRes?.data?.[0]) {
      return strapiRes.data[0];
    }
  } catch {
    console.warn('[BlogDetailPage] Strapi fetch failed, checking default blogs');
  }

  return DEFAULT_BLOGS.find(
    (b) =>
      b.documentId === documentId ||
      b.slug === slug ||
      slug.startsWith(b.slug) ||
      b.documentId === slug
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const blog = await findBlog(slug);

  if (!blog) {
    return {
      title: 'Guide Not Found | Livengage',
    };
  }

  const locale = await getServerLocale();
  const cleanSlug = blog.slug || slug;
  const canonicalUrl = `https://www.livengage.com/blog/${cleanSlug}`;
  const imageUrl =
    getMediaUrl(blog.coverImage?.url) ||
    blog.coverImage?.url ||
    'https://www.livengage.com/og-image.png';

  const hiPairMap: Record<string, string> = {
    'what-is-chill-chat-chamet-app': 'https://www.livengage.com/hi/blog/chill-chat-kya-hai',
    'vone-app-poppo-live-real-or-fake': 'https://www.livengage.com/hi/blog/vone-app-kya-hai',
  };
  const hiAlt = hiPairMap[cleanSlug] || `https://www.livengage.com/hi/blog/${cleanSlug}`;

  return {
    title: `${blog.title} | Livengage`,
    description: blog.excerpt,
    alternates: {
      canonical: locale === 'hi' ? hiAlt : canonicalUrl,
      languages: {
        'en-IN': canonicalUrl,
        'hi-IN': hiAlt,
        en: canonicalUrl,
        'x-default': canonicalUrl,
      },
    },
    openGraph: {
      title: blog.title,
      description: blog.excerpt,
      url: canonicalUrl,
      siteName: 'Livengage',
      type: 'article',
      publishedTime: blog.publishedDate || '2026-08-17T10:00:00Z',
      modifiedTime: blog.updatedAt || '2026-11-17T12:00:00Z',
      authors: [blog.author || 'Priya Sharma'],
      images: [{ url: imageUrl, width: 1200, height: 630, alt: blog.title }],
      locale: locale === 'hi' ? 'hi_IN' : 'en_IN',
    },
    twitter: {
      card: 'summary_large_image',
      title: blog.title,
      description: blog.excerpt,
      images: [imageUrl],
    },
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const blog = await findBlog(slug);

  if (!blog) {
    notFound();
  }

  const cleanSlug = blog.slug || slug;
  const canonicalUrl = `https://www.livengage.com/blog/${cleanSlug}`;
  const imageUrl = getMediaUrl(blog.coverImage?.url) || blog.coverImage?.url || '/og-image.png';

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Blog', url: '/blog' },
    { name: blog.title, url: canonicalUrl },
  ];

  const hiGuideHref =
    cleanSlug === 'what-is-chill-chat-chamet-app'
      ? '/hi/blog/chill-chat-kya-hai'
      : cleanSlug === 'vone-app-poppo-live-real-or-fake'
      ? '/hi/blog/vone-app-kya-hai'
      : undefined;

  const relatedGuides = DEFAULT_BLOGS.filter((b) => b.slug !== cleanSlug).slice(0, 3);

  return (
    <main className="min-h-screen bg-background pt-32 pb-24">
      <BreadcrumbJsonLd items={breadcrumbs} />
      <ArticleJsonLd
        headline={blog.title}
        description={blog.excerpt}
        url={canonicalUrl}
        image={imageUrl.startsWith('http') ? imageUrl : `https://www.livengage.com${imageUrl}`}
        datePublished={blog.publishedDate || '2026-08-17T10:00:00Z'}
        dateModified={blog.updatedAt || '2026-11-17T12:00:00Z'}
        authorName={blog.author || 'Priya Sharma'}
      />
      {blog.faqs && blog.faqs.length > 0 && <FaqJsonLd faqs={blog.faqs} />}

      <div className="px-6 md:px-12 max-w-[1000px] mx-auto">
        <BlogDetailChromeTop blog={blog} imageUrl={imageUrl} hiGuideHref={hiGuideHref} />

        <article className="prose-container bg-surface-container-lowest dark:bg-[#150222] p-8 md:p-14 rounded-[32px] border border-outline-variant/30 dark:border-white/10 shadow-sm leading-relaxed text-lg">
          <RichTextRenderer content={blog.content} />
        </article>

        <BlogDetailChromeBottom blog={blog} relatedGuides={relatedGuides} />
      </div>

      <PartnerApps data={{ apps: EXACT_FEATURED_PARTNER_APPS }} />
    </main>
  );
}
