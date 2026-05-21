'use client';

import { useState } from 'react';
import ProductCard from './ProductCard';

const PRODUCTS = [
  { name: 'Olívia', meta: 'Slip dress em cetim de seda', price: 'R$ 1.290', tag: 'Novo', shape: 'dress', gradient: ['#F2D7D5', '#E8C5B4'], category: 'vestidos' },
  { name: 'Aurora', meta: 'Vestido midi de tricoline', price: 'R$ 990', shape: 'midi', gradient: ['#E4D3C3', '#F2D7D5'], category: 'vestidos' },
  { name: 'Margot', meta: 'Blazer oversized · alfaiataria', price: 'R$ 1.890', tag: 'Edição limitada', shape: 'blazer', gradient: ['#F3D1BE', '#D4B89A'], category: 'alfaiataria' },
  { name: 'Liz', meta: 'Camisa em linho belga', price: 'R$ 890', shape: 'shirt', gradient: ['#F5EDE2', '#D9C5AE'], category: 'casual' },
  { name: 'Diane', meta: 'Conjunto cropped + saia em malha', price: 'R$ 1.190', shape: 'set', gradient: ['#F2D7D5', '#E4D3C3'], category: 'conjuntos' },
  { name: 'Camille', meta: 'Calça pantalona em linho', price: 'R$ 890', shape: 'pants', gradient: ['#D9C5AE', '#D4B89A'], category: 'alfaiataria' },
  { name: 'Suzy', meta: 'Conjuntinho de tricô · loungewear', price: 'R$ 1.090', tag: 'Novo', shape: 'set2', gradient: ['#F3D1BE', '#F2D7D5'], category: 'loungewear' },
  { name: 'Vivienne', meta: 'Vestido longo de cetim', price: 'R$ 1.690', shape: 'long', gradient: ['#E8C5B4', '#D4B89A'], category: 'vestidos' },
  { name: 'Elise', meta: 'Top de algodão pima', price: 'R$ 390', shape: 'top', gradient: ['#F5EDE2', '#E8C5B4'], category: 'casual' },
  { name: 'Audrey', meta: 'Trench coat em gabardine leve', price: 'R$ 2.290', shape: 'trench', gradient: ['#E4D3C3', '#D9C5AE'], category: 'alfaiataria' },
  { name: 'Isadora', meta: 'Blusa de seda + calça pantalona', price: 'R$ 1.590', shape: 'set2', gradient: ['#F3D1BE', '#E8C5B4'], category: 'conjuntos' },
  { name: 'Mia', meta: 'Robe de cetim com cinto', price: 'R$ 990', shape: 'shirt', gradient: ['#F2D7D5', '#F3D1BE'], category: 'loungewear' },
];

const FILTERS = [
  { key: 'all', label: 'Todas' },
  { key: 'vestidos', label: 'Vestidos' },
  { key: 'conjuntos', label: 'Conjuntos' },
  { key: 'alfaiataria', label: 'Alfaiataria' },
  { key: 'casual', label: 'Casual chic' },
  { key: 'loungewear', label: 'Loungewear' },
];

export default function CollectionGrid() {
  const [active, setActive] = useState('all');
  const visible = active === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === active);

  return (
    <>
      <div className="container">
        <div className="filters">
          {FILTERS.map((f) => (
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
          {visible.map((p, i) => (
            <ProductCard key={`${p.name}-${i}`} {...p} gradId={`p-${active}-${i}`} />
          ))}
        </div>
      </section>
    </>
  );
}
