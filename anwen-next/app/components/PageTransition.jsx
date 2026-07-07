'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Logo from './Logo';

const REVEAL_SELECTOR =
  '.section, .editorial, .product, .swatch, .diff-card, .value, .ig-grid figure, .faq-item';

export default function PageTransition() {
  const pathname = usePathname();
  const isFirstMount = useRef(true);

  useEffect(() => {
    const curtain = document.querySelector('.page-transition');

    // No primeiro mount NAO mexe na cortina — ela ja comeca off-screen
    // pela CSS default. Isso garante LCP rapido no load inicial.
    // Em navegacoes subsequentes (TransitionLink ja adicionou .is-active),
    // a cortina e retraida apos dois RAFs.
    if (isFirstMount.current) {
      isFirstMount.current = false;
    } else if (curtain) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          curtain.classList.remove('is-active');
        });
      });
    }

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
      requestAnimationFrame(() => {
        els.forEach((el) => observer.observe(el));
      });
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
        if (curtain) curtain.classList.remove('is-active');
      }
    };
    window.addEventListener('pageshow', handler);
    return () => window.removeEventListener('pageshow', handler);
  }, []);

  return (
    <div className="page-transition" aria-hidden="true">
      <span className="page-transition-logo">
        <Logo className="page-transition-logo-img" title="" />
      </span>
    </div>
  );
}
