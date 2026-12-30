import { MetadataRoute } from 'next';
import { DEFAULT_BLOGS } from '@/data/blogs';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.livengage.com';
  const lastUpdated = new Date('2026-12-30T12:00:00Z');

  const coreRoutes = [
    { path: '', priority: 1.0 },
    { path: '/become-a-host', priority: 0.95 },
    { path: '/become-an-agent', priority: 0.95 },
    { path: '/agent-ecosystem', priority: 0.9 },
    { path: '/earning-apps', priority: 0.9 },
    { path: '/services', priority: 0.85 },
    { path: '/blog', priority: 0.85 },
    { path: '/application-policies', priority: 0.85 },
    { path: '/growth-strategy', priority: 0.8 },
    { path: '/talent-recruitment', priority: 0.8 },
    { path: '/agent-help', priority: 0.75 },
    { path: '/about-us', priority: 0.75 },
    { path: '/contact-us', priority: 0.75 },
    { path: '/agent-guidelines', priority: 0.65 },
    { path: '/host-guidelines', priority: 0.65 },
    { path: '/disclaimer', priority: 0.4 },
    { path: '/cookie-policy', priority: 0.35 },
    { path: '/privacy-policy', priority: 0.35 },
    { path: '/terms-and-conditions', priority: 0.35 },
  ];

  // Approved, active partner application pages (excludes unpublished/noindex Poppo Live)
  const appRoutes = [
    { path: '/chamet-agency', priority: 0.95 },
    { path: '/chill-chat-agency', priority: 0.95 },
    { path: '/niki-live-agency', priority: 0.95 },
    { path: '/vone-app-agency', priority: 0.95 },
    { path: '/crush-live-agency', priority: 0.95 },
    { path: '/takka-agency', priority: 0.95 },
    { path: '/livestream-agency', priority: 0.85 },
    { path: '/bigo-live-agency', priority: 0.8 },
  ];

  // Verified published policy pages ONLY (excludes pending Vone/Takka & unpublished Poppo Live)
  const approvedPolicyRoutes = [
    { path: '/apps/chamet/policy', priority: 0.85 },
    { path: '/apps/niki-live/policy', priority: 0.85 },
    { path: '/apps/crush-live/policy', priority: 0.85 },
  ];

  const enPages: MetadataRoute.Sitemap = [
    ...coreRoutes,
    ...appRoutes,
    ...approvedPolicyRoutes,
  ].map((r) => ({
    url: `${baseUrl}${r.path}`,
    lastModified: lastUpdated,
    changeFrequency: r.priority < 0.5 ? ('yearly' as const) : ('weekly' as const),
    priority: r.priority,
  }));

  // Dedicated indexed Hindi landing routes
  const hiDedicatedRoutes = [
    { path: '/hi', priority: 0.95 },
    { path: '/hi/become-an-agent', priority: 0.9 },
    { path: '/hi/chill-chat-agency', priority: 0.9 },
    { path: '/hi/vone-app-agency', priority: 0.9 },
    { path: '/hi/blog/chill-chat-kya-hai', priority: 0.8 },
    { path: '/hi/blog/vone-app-kya-hai', priority: 0.8 },
  ];

  const hiPages: MetadataRoute.Sitemap = hiDedicatedRoutes.map((r) => ({
    url: `${baseUrl}${r.path}`,
    lastModified: lastUpdated,
    changeFrequency: 'weekly' as const,
    priority: r.priority,
  }));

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

  return [...enPages, ...hiPages, ...blogPages, ...authorPages];
}
