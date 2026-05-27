'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import ProductCard from './ProductCard';

export default function FeaturedCarousel({ products }) {
  const trackRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateButtons = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < max - 4);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    updateButtons();
    el.addEventListener('scroll', updateButtons, { passive: true });
    window.addEventListener('resize', updateButtons);
    return () => {
      el.removeEventListener('scroll', updateButtons);
      window.removeEventListener('resize', updateButtons);
    };
  }, [updateButtons]);

  const scrollByStep = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const slide = el.querySelector('.products-slide');
    const step = slide ? slide.getBoundingClientRect().width + 32 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <div className="products-carousel">
      <button
        type="button"
        className="products-arrow products-arrow--prev"
        aria-label="Anterior"
        onClick={() => scrollByStep(-1)}
        disabled={!canPrev}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
          <path d="M15 5 L 8 12 L 15 19" />
        </svg>
      </button>

      <div className="products-track" ref={trackRef}>
        {products.map((p) => (
          <div className="products-slide" key={p.slug}>
            <ProductCard product={p} gradId={`home-${p.slug}`} />
          </div>
        ))}
      </div>

      <button
        type="button"
        className="products-arrow products-arrow--next"
        aria-label="Próximo"
        onClick={() => scrollByStep(1)}
        disabled={!canNext}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
          <path d="M9 5 L 16 12 L 9 19" />
        </svg>
      </button>
    </div>
  );
}
