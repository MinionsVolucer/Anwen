'use client';

import Link from 'next/link';
import { formatPrice, productSVG } from '../lib/products';
import { useCart } from '../lib/cart-context';

export default function ProductCard({ product, gradId }) {
  const cart = useCart();
  const svg = productSVG(product, { gid: gradId || 'card' });

  return (
    <Link href={`/produto/${product.slug}`} className="product" data-category={product.category}>
      <div className="product-figure">
        {product.tag && <span className="product-tag">{product.tag}</span>}
        <span
          className="product-figure-svg"
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: svg }}
        />
        <button
          type="button"
          className="product-quickadd"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            cart.add(product.slug, product.sizes[0], 1);
          }}
        >
          + adicionar
        </button>
      </div>
      <h3 className="product-name italic">{product.name}</h3>
      <span className="product-meta">{product.meta}</span>
      <span className="product-price">{formatPrice(product.price)}</span>
    </Link>
  );
}
