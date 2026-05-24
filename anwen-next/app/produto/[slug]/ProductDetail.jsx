'use client';

import { useState } from 'react';
import ProductCard from '../../components/ProductCard';
import { useCart } from '../../lib/cart-context';
import { formatPrice, productImage } from '../../lib/products';

const SIZE_GUIDE_TEXT =
  'Guia de medidas Anwen\n\n' +
  'PP — busto 80-84 · cintura 60-64 · quadril 86-90\n' +
  'P  — busto 84-88 · cintura 64-68 · quadril 90-94\n' +
  'M  — busto 88-92 · cintura 68-72 · quadril 94-98\n' +
  'G  — busto 92-96 · cintura 72-76 · quadril 98-102\n' +
  'GG — busto 96-100 · cintura 76-80 · quadril 102-106\n\n' +
  'Medidas em centímetros.';

export default function ProductDetail({ product, related }) {
  const cart = useCart();
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [activeThumb, setActiveThumb] = useState(0);

  const gallery = product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];
  const mainUrl = gallery[activeThumb] || gallery[0];

  return (
    <>
      <section className="pdp container">
        <div className="pdp-grid">
          <div className="pdp-gallery">
            <div className="pdp-gallery-main">
              <img
                src={productImage(mainUrl, 'pdp')}
                alt={`${product.name} — ${product.meta}`}
              />
            </div>
            <div className="pdp-gallery-thumbs">
              {gallery.map((url, i) => (
                <button
                  type="button"
                  key={i}
                  className={`thumb${activeThumb === i ? ' is-active' : ''}`}
                  onClick={() => setActiveThumb(i)}
                  aria-label={`Imagem ${i + 1}`}
                >
                  <img
                    src={productImage(url, 'thumb')}
                    alt=""
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="pdp-info">
            <span className="eyebrow pdp-eyebrow">
              {product.categoryLabel} · Coleção Outono 2026
            </span>
            <h1 className="pdp-title">
              <em>{product.name}</em>
            </h1>
            <p className="pdp-meta">{product.meta}</p>
            <span className="pdp-price">{formatPrice(product.price)}</span>
            <hr className="pdp-rule" />
            <p className="pdp-description">{product.description}</p>

            <div className="pdp-sizes">
              <div className="pdp-sizes-head">
                <span className="eyebrow">
                  Tamanho · <strong>{selectedSize}</strong>
                </span>
                <button
                  type="button"
                  className="pdp-sizes-guide"
                  onClick={() => {
                    if (typeof window !== 'undefined') window.alert(SIZE_GUIDE_TEXT);
                  }}
                >
                  Guia de medidas
                </button>
              </div>
              <div className="pdp-sizes-list">
                {product.sizes.map((s) => (
                  <button
                    type="button"
                    key={s}
                    className={`size-btn${s === selectedSize ? ' is-active' : ''}`}
                    onClick={() => setSelectedSize(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="pdp-cta">
              <button
                type="button"
                className="btn btn--solid"
                onClick={() => cart.add(product.slug, selectedSize, 1)}
              >
                Adicionar à sacola
              </button>
            </div>

            <div className="pdp-details">
              <div className="pdp-detail-row">
                <span className="pdp-detail-label">Composição</span>
                <span className="pdp-detail-value">{product.composition}</span>
              </div>
              <div className="pdp-detail-row">
                <span className="pdp-detail-label">Cuidados</span>
                <span className="pdp-detail-value">{product.care}</span>
              </div>
              <div className="pdp-detail-row">
                <span className="pdp-detail-label">Entrega</span>
                <span className="pdp-detail-value">
                  Embalagem-presente Anwen · Frete cortesia acima de R$ 1.500 · Envio em 24h
                  úteis a partir de São Paulo
                </span>
              </div>
              <div className="pdp-detail-row">
                <span className="pdp-detail-label">Trocas</span>
                <span className="pdp-detail-value">
                  Até 30 dias após o recebimento. Primeira troca por nossa conta.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section related">
        <div className="container">
          <h2 className="related-title">Você também pode gostar.</h2>
          <div className="products">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
