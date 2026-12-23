import { MetadataRoute } from 'next';
import { DEFAULT_BLOGS } from '@/data/blogs';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.livengage.com';
  const lastUpdated = new Date('2026-12-23T12:00:00Z');

  const coreRoutes = [
    { path: '', priority: 1.0 },
    { path: '/become-a-host', priority: 0.95 },
    { path: '/become-an-agent', priority: 0.95 },
    { path: '/agent-ecosystem', priority: 0.9 },
    { path: '/earning-apps', priority: 0.9 },
    { path: '/services', priority: 0.85 },
    { path: '/blog', priority: 0.85 },
    { path: '/growth-strategy', priority: 0.8 },
    { path: '/talent-recruitment', priority: 0.8 },
    { path: '/agent-help', priority: 0.75 },
    { path: '/about-us', priority: 0.75 },
    { path: '/contact-us', priority: 0.75 },
    { path: '/privacy-policy', priority: 0.3 },
    { path: '/terms-and-conditions', priority: 0.3 },
  ];

  const appRoutes = [
    { path: '/vone-app-agency', priority: 0.95 },
    { path: '/chill-chat-agency', priority: 0.95 },
    { path: '/livestream-agency', priority: 0.9 },
    { path: '/niki-live-agency', priority: 0.9 },
    { path: '/chamet-agency', priority: 0.9 },
    { path: '/bigo-live-agency', priority: 0.85 },
  ];

  const enPages: MetadataRoute.Sitemap = [...coreRoutes, ...appRoutes].map((r) => ({
    url: `${baseUrl}${r.path}`,
    lastModified: lastUpdated,
    changeFrequency: r.priority < 0.5 ? ('yearly' as const) : ('weekly' as const),
    priority: r.priority,
  }));

  const hiPages: MetadataRoute.Sitemap = [...coreRoutes, ...appRoutes].map((r) => ({
    url: `${baseUrl}/hi${r.path}`,
    lastModified: lastUpdated,
    changeFrequency: r.priority < 0.5 ? ('yearly' as const) : ('weekly' as const),
    priority: Math.max(0.3, Number((r.priority - 0.05).toFixed(2))),
  }));

  const hiDedicatedBlogPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/hi/blog/chill-chat-kya-hai`,
      lastModified: new Date('2026-12-02T10:00:00Z'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/hi/blog/vone-app-kya-hai`,
      lastModified: new Date('2026-12-03T10:00:00Z'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];

  const blogPages: MetadataRoute.Sitemap = DEFAULT_BLOGS.map((blog) => ({
    url: `${baseUrl}/blog/${blog.slug}`,
    lastModified: new Date(blog.updatedAt || blog.publishedDate || lastUpdated),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const authorPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/blog/author/priya-sharma`,
      lastModified: lastUpdated,
      changeFrequency: 'monthly',
      priority: 0.65,
    },
  ];

  return [...enPages, ...hiPages, ...hiDedicatedBlogPages, ...blogPages, ...authorPages];
}
