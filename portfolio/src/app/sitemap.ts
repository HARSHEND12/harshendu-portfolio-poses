import type { MetadataRoute } from 'next';
import { projects, site } from '@/content/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = ['', '/work', '/about', '/contact', ...projects.map((p) => `/work/${p.slug}`)];
  return pages.map((path) => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: path === '' ? 1 : path.startsWith('/work/') ? 0.6 : 0.8,
  }));
}
