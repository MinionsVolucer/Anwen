/* ============================================
   ANWEN — quietly feminine
   Site interactions · v1.0
   ============================================ */

(function () {
  'use strict';

  /* -------- Page transition (cortina creme) --------
     Base CSS: cortina escondida em translateY(-101%).
     HTML inicia com .is-active (cobrindo). JS remove para revelar.
     Em click de link interno: re-adiciona .is-active e navega após .85s. */
  const curtain = document.querySelector('.page-transition');
  const pageContent = document.querySelector('.page-content');

  const revealPage = () => {
    if (pageContent) pageContent.classList.add('is-loaded');
    if (curtain) {
      // Dois RAFs garantem que o browser commitou o estado inicial
      // antes da mudança que dispara a transição.
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          curtain.classList.remove('is-active');
        });
      });
    }
  };

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', () => setTimeout(revealPage, 60));
  } else {
    setTimeout(revealPage, 60);
  }

  const isInternalNav = (a) => {
    if (!a || !a.href) return false;
    if (a.target && a.target !== '_self') return false;
    if (a.hasAttribute('download')) return false;
    const url = new URL(a.href, window.location.href);
    if (url.origin !== window.location.origin) return false;
    if (!url.pathname.endsWith('.html') && url.pathname !== '/' && !url.pathname.endsWith('/')) return false;
    if (url.pathname === window.location.pathname && url.hash) return false;
    if (url.href === window.location.href) return false;
    return true;
  };

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a || !isInternalNav(a)) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

    e.preventDefault();
    const href = a.href;

    if (curtain) curtain.classList.add('is-active');
    if (pageContent) pageContent.classList.remove('is-loaded');

    setTimeout(() => { window.location.href = href; }, 850);
  });

  // bfcache (botão voltar): garantir que a cortina não fique grudada
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) {
      if (curtain) curtain.classList.remove('is-active');
      if (pageContent) pageContent.classList.add('is-loaded');
    }
  });

  /* -------- Header scroll state -------- */
  const header = document.querySelector('.site-header');
  if (header) {
    let scrolledNow = false;
    let ticking = false;
    const apply = () => {
      const next = window.scrollY > 30;
      if (next !== scrolledNow) {
        scrolledNow = next;
        header.classList.toggle('is-scrolled', next);
      }
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) { requestAnimationFrame(apply); ticking = true; }
    };
    apply();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* -------- Mobile menu -------- */
  const toggle = document.querySelector('.menu-toggle');
  const navRight = document.querySelector('.nav-right');
  if (toggle && navRight) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('is-open');
      navRight.classList.toggle('is-open');
      document.body.style.overflow = navRight.classList.contains('is-open') ? 'hidden' : '';
    });
    navRight.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        toggle.classList.remove('is-open');
        navRight.classList.remove('is-open');
        document.body.style.overflow = '';
      })
    );
  }

  /* -------- Reveal on scroll --------
     Batch DOM writes (classList.add) e adia a observação para o
     próximo frame, evitando forced reflow ao misturar leitura/escrita. */
  const revealEls = document.querySelectorAll(
    '.section, .editorial, .product, .swatch, .diff-card, .value, .ig-grid figure, .faq-item'
  );
  revealEls.forEach((el) => el.classList.add('reveal'));

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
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
      revealEls.forEach((el) => observer.observe(el));
    });
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* -------- Filters (coleção) -------- */
  const filterBtns = document.querySelectorAll('.filters button');
  const productCards = document.querySelectorAll('[data-category]');
  if (filterBtns.length && productCards.length) {
    filterBtns.forEach((btn) =>
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        const cat = btn.dataset.filter;
        productCards.forEach((card) => {
          const show = cat === 'all' || card.dataset.category === cat;
          card.style.display = show ? '' : 'none';
        });
      })
    );
  }

  /* -------- FAQ accordion -------- */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const q = item.querySelector('.faq-q');
    q.addEventListener('click', () => {
      const wasOpen = item.classList.contains('is-open');
      faqItems.forEach((i) => i.classList.remove('is-open'));
      if (!wasOpen) item.classList.add('is-open');
    });
  });

  /* -------- Newsletter / contact forms (preview) -------- */
  document.querySelectorAll('form[data-preview]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = form.querySelector('[data-form-message]');
      if (msg) {
        msg.textContent = form.dataset.success || 'Recebemos sua mensagem. Em breve responderemos com cuidado.';
        msg.style.opacity = '1';
      }
      form.reset();
      setTimeout(() => { if (msg) msg.style.opacity = '0'; }, 6000);
    });
  });

  /* -------- Active nav link by current page -------- */
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach((link) => {
    const href = link.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      link.classList.add('is-active');
    }
  });
})();
