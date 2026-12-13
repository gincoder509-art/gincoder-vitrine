import { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', 'en', 'ht', 'cap-haitien', 'menu-qr-restaurant', 'prix-site-vitrine-haiti'];

  const sitemapRoutes = routes.map((route) => ({
    url: `${siteConfig.url}/${route}`,
    lastModified: new Date().toISOString(),
  }));

  return sitemapRoutes;
}
