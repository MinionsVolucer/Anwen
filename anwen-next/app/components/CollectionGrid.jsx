'use client';

import { useState } from 'react';
import ProductCard from './ProductCard';
import { CATEGORIES, PRODUCTS } from '../lib/products';

export default function CollectionGrid() {
  const [active, setActive] = useState('all');
  const visible = active === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === active);

  return (
    <>
      <div className="container">
        <div className="filters">
          {CATEGORIES.map((f) => (
            <button
              key={f.key}
              type="button"
              className={active === f.key ? 'is-active' : ''}
              onClick={() => setActive(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <section className="section--tight container">
        <div className="products">
          {visible.map((p) => (
            <ProductCard key={p.slug} product={p} gradId={`grid-${active}-${p.slug}`} />
          ))}
        </div>
      </section>
    </>
  );
}
