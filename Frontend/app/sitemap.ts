import { MetadataRoute } from 'next';
import { DEFAULT_BLOGS } from '@/data/blogs';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.livengage.com';
  const lastUpdated = new Date('2026-11-27T12:00:00Z');

  // 1. Core Landing & Information Pages
  const mainPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: lastUpdated, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/become-a-host`, lastModified: lastUpdated, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/become-an-agent`, lastModified: lastUpdated, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/agent-ecosystem`, lastModified: lastUpdated, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/earning-apps`, lastModified: lastUpdated, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/services`, lastModified: lastUpdated, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/blog`, lastModified: lastUpdated, changeFrequency: 'daily', priority: 0.85 },
    { url: `${baseUrl}/growth-strategy`, lastModified: new Date('2026-11-20T00:00:00Z'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/talent-recruitment`, lastModified: new Date('2026-11-20T00:00:00Z'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/agent-help`, lastModified: new Date('2026-11-20T00:00:00Z'), changeFrequency: 'weekly', priority: 0.75 },
    { url: `${baseUrl}/about-us`, lastModified: new Date('2026-11-20T00:00:00Z'), changeFrequency: 'monthly', priority: 0.75 },
    { url: `${baseUrl}/contact-us`, lastModified: new Date('2026-11-20T00:00:00Z'), changeFrequency: 'monthly', priority: 0.75 },
    { url: `${baseUrl}/privacy-policy`, lastModified: new Date('2026-11-17T00:00:00Z'), changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/terms-and-conditions`, lastModified: new Date('2026-11-17T00:00:00Z'), changeFrequency: 'yearly', priority: 0.3 },
  ];

  // 2. Five Canonical Partner App Pages (poppo-live-agency remains noindex until international copy is approved)
  const partnerAppPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/vone-app-agency`, lastModified: lastUpdated, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/chill-chat-agency`, lastModified: lastUpdated, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/livestream-agency`, lastModified: lastUpdated, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/niki-live-agency`, lastModified: lastUpdated, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/chamet-agency`, lastModified: lastUpdated, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/bigo-live-agency`, lastModified: lastUpdated, changeFrequency: 'weekly', priority: 0.85 },
  ];

  // 3. All Canonical English Blog Guides (4 original refreshed + 5 December 2026 posts)
  const blogPages: MetadataRoute.Sitemap = DEFAULT_BLOGS.map((blog) => ({
    url: `${baseUrl}/blog/${blog.slug}`,
    lastModified: new Date(blog.updatedAt || blog.publishedDate || lastUpdated),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  // 4. Author Page
  const authorPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/blog/author/priya-sharma`, lastModified: lastUpdated, changeFrequency: 'monthly', priority: 0.65 },
  ];

  // 5. Phase 1 Hindi Multilingual Pages (/hi/)
  const hindiPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/hi`, lastModified: lastUpdated, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/hi/become-an-agent`, lastModified: lastUpdated, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/hi/vone-app-agency`, lastModified: lastUpdated, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/hi/chill-chat-agency`, lastModified: lastUpdated, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/hi/blog/chill-chat-kya-hai`, lastModified: new Date('2026-12-02T10:00:00Z'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/hi/blog/vone-app-kya-hai`, lastModified: new Date('2026-12-03T10:00:00Z'), changeFrequency: 'monthly', priority: 0.8 },
  ];

  return [...mainPages, ...partnerAppPages, ...blogPages, ...authorPages, ...hindiPages];
}
