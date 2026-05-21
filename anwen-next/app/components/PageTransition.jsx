'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const REVEAL_SELECTOR =
  '.section, .editorial, .product, .swatch, .diff-card, .value, .ig-grid figure, .faq-item';

export default function PageTransition() {
  const pathname = usePathname();

  useEffect(() => {
    const pageContent = document.querySelector('.page-content');
    const curtain = document.querySelector('.page-transition');

    // Revela o conteúdo e sobe a cortina (dois RAFs para garantir
    // que o browser commitou o estado inicial antes da transição).
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (pageContent) pageContent.classList.add('is-loaded');
        if (curtain) curtain.classList.remove('is-active');
      });
    });

    // Scroll para o topo em troca de rota
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });

    // Reveal on scroll — IntersectionObserver
    const els = Array.from(document.querySelectorAll(REVEAL_SELECTOR));
    els.forEach((el) => el.classList.add('reveal'));

    let observer;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
      );
      els.forEach((el) => observer.observe(el));
    } else {
      els.forEach((el) => el.classList.add('is-visible'));
    }

    return () => {
      if (observer) observer.disconnect();
    };
  }, [pathname]);

  // bfcache (botão voltar)
  useEffect(() => {
    const handler = (e) => {
      if (e.persisted) {
        const curtain = document.querySelector('.page-transition');
        const pageContent = document.querySelector('.page-content');
        if (curtain) curtain.classList.remove('is-active');
        if (pageContent) pageContent.classList.add('is-loaded');
      }
    };
    window.addEventListener('pageshow', handler);
    return () => window.removeEventListener('pageshow', handler);
  }, []);

  return (
    <div className="page-transition is-active" aria-hidden="true">
      <span className="page-transition-logo">ANWEN</span>
    </div>
  );
}
