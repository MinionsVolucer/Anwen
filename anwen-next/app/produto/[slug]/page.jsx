import { notFound } from 'next/navigation';
import { findBySlug, PRODUCTS } from '../../lib/products';
import ProductDetail from './ProductDetail';

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = findBySlug(slug);
  if (!product) {
    return { title: 'Não encontrado · Anwen' };
  }
  return {
    title: `${product.name} · Anwen`,
    description: `${product.meta} — ${product.description}`,
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = findBySlug(slug);
  if (!product) notFound();

  const related = PRODUCTS.filter((p) => p.slug !== product.slug && p.category === product.category).slice(0, 3);
  if (related.length < 3) {
    for (const p of PRODUCTS) {
      if (related.length >= 3) break;
      if (p.slug !== product.slug && !related.find((r) => r.slug === p.slug)) {
        related.push(p);
      }
    }
  }

  return <ProductDetail product={product} related={related} />;
}
