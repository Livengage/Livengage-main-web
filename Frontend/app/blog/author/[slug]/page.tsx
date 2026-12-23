import { Metadata } from 'next';
import { BreadcrumbJsonLd, PersonJsonLd } from '@/components/JsonLd';
import { DEFAULT_BLOGS } from '@/data/blogs';
import { BlogAuthorView } from '@/components/Blog/BlogViews';
import { buildMultilingualMetadata } from '@/lib/seo';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const authorName = slug
    .split('-')
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join(' ');

  return buildMultilingualMetadata({
    path: `/blog/author/${slug}`,
    enTitle: `${authorName} – Senior Talent Strategist | Livengage`,
    enDescription: `Read creator guides and live streaming strategies by ${authorName}, Senior Talent Strategist at Livengage.`,
    hiTitle: `${authorName} – सीनियर टैलेंट रणनीतिकार | Livengage`,
    hiDescription: `Livengage के सीनियर टैलेंट रणनीतिकार ${authorName} द्वारा लिखित लाइव स्ट्रीमिंग और एजेंसी गाइड्स पढ़ें।`,
    type: 'profile',
  });
}

export default async function AuthorPage({ params }: Props) {
  const { slug } = await params;
  const authorName =
    slug
      .split('-')
      .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
      .join(' ') || 'Priya Sharma';

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Blog', url: '/blog' },
    { name: authorName, url: `/blog/author/${slug}` },
  ];

  return (
    <main className="min-h-screen bg-background pt-32 pb-24">
      <BreadcrumbJsonLd items={breadcrumbs} />
      <PersonJsonLd
        name={authorName}
        jobTitle="Senior Talent Strategist & Live Streaming Monetization Advisor"
        description="Senior Talent Strategist at Livengage focusing on creator onboarding, algorithm visibility, studio lighting setups, and transparent weekly payouts on Chill Chat (Chamet), Vone App (Poppo Live), and Niki Live."
        url={`https://www.livengage.com/blog/author/${slug}`}
      />
      <BlogAuthorView authorName={authorName} authorGuides={DEFAULT_BLOGS} />
    </main>
  );
}
