'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import TransitionLink from './TransitionLink';
import { formatPrice, productImage } from '../lib/products';
import { useCart } from '../lib/cart-context';

export default function ShowcaseCarousel({ products }) {
  const trackRef = useRef(null);
  const cart = useCart();
  const [active, setActive] = useState(0);

  const updateActive = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const slideWidth = el.clientWidth;
    const i = Math.round(el.scrollLeft / slideWidth);
    setActive(Math.max(0, Math.min(products.length - 1, i)));
  }, [products.length]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive);
    return () => {
      el.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, [updateActive]);

  const goTo = (i) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' });
  };

  const step = (dir) => goTo(Math.max(0, Math.min(products.length - 1, active + dir)));

  return (
    <section className="showcase">
      <div className="container">
        <div className="showcase-head">
          <span className="eyebrow">Em destaque agora</span>
          <h2>
            <em>Peças</em> que merecem o primeiro olhar.
          </h2>
        </div>

        <div className="showcase-carousel">
          <button
            type="button"
            className="showcase-arrow showcase-arrow--prev"
            aria-label="Anterior"
            onClick={() => step(-1)}
            disabled={active === 0}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
              <path d="M15 5 L 8 12 L 15 19" />
            </svg>
          </button>

          <div className="showcase-track" ref={trackRef}>
            {products.map((p) => (
              <article className="showcase-slide" key={p.slug}>
                <div className="showcase-image">
                  {p.tag && <span className="showcase-tag">{p.tag}</span>}
                  <img src={productImage(p, 'card')} alt={`${p.name} — ${p.meta}`} />
                </div>
                <div className="showcase-info">
                  <span className="eyebrow">{p.categoryLabel}</span>
                  <h3 className="showcase-name italic">{p.name}</h3>
                  <p className="showcase-meta">{p.meta}</p>
                  <p className="showcase-desc">{p.description}</p>
                  <div className="showcase-price">{formatPrice(p.price)}</div>
                  <div className="showcase-actions">
                    <button
                      type="button"
                      className="btn btn--solid"
                      onClick={() => cart.add(p.slug, p.sizes[0], 1)}
                    >
                      Adicionar à sacola
                    </button>
                    <TransitionLink href={`/produto/${p.slug}`} className="btn">
                      Ver detalhes
                    </TransitionLink>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            className="showcase-arrow showcase-arrow--next"
            aria-label="Próximo"
            onClick={() => step(1)}
            disabled={active === products.length - 1}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
              <path d="M9 5 L 16 12 L 9 19" />
            </svg>
          </button>
        </div>

        <div className="showcase-dots" role="tablist" aria-label="Selecionar peça">
          {products.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Ir para ${p.name}`}
              className={`showcase-dot${i === active ? ' is-active' : ''}`}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
