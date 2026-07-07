import { SITE_URL } from './lib/site';

export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Páginas transacionais não têm valor de indexação
      disallow: ['/sacola', '/checkout', '/pedido-confirmado'],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
