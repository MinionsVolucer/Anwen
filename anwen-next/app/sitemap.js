import { PRODUCTS } from './lib/products';
import { SITE_URL } from './lib/site';

export default function sitemap() {
  const staticRoutes = [
    { path: '', priority: 1 },
    { path: '/colecao', priority: 0.9 },
    { path: '/lookbook', priority: 0.8 },
    { path: '/sobre', priority: 0.7 },
    { path: '/contato', priority: 0.7 },
    { path: '/politica-de-privacidade', priority: 0.3 },
    { path: '/politica-de-cookies', priority: 0.3 },
    { path: '/termos-de-uso', priority: 0.3 },
    { path: '/termos-de-servico', priority: 0.3 },
  ];

  const staticEntries = staticRoutes.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: 'monthly',
    priority,
  }));

  const productEntries = PRODUCTS.map((p) => ({
    url: `${SITE_URL}/produto/${p.slug}`,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  return [...staticEntries, ...productEntries];
}
