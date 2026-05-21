/* ============================================
   ANWEN — quietly feminine
   Site interactions · v1.0
   ============================================ */

(function () {
  'use strict';

  /* -------- Page transition (cortina creme) --------
     Estrategia: cortina NAO aparece no load inicial (LCP rapido).
     Apenas em navegacao entre paginas:
     1. Click em link -> adiciona html.cortina-active (cortina desce)
     2. Set sessionStorage flag, navega apos .9s
     3. Inline script no <head> da pagina destino le a flag e
        adiciona html.cortina-active SINCRONAMENTE antes do paint
     4. JS deferido remove a classe -> cortina retrai */
  const NAV_FLAG = 'anwen:nav';
  const curtain = document.querySelector('.page-transition');
  const html = document.documentElement;

  // Se o head ja adicionou .cortina-active (vindo de navegacao),
  // retrai a cortina apos o primeiro paint.
  if (html.classList.contains('cortina-active')) {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        html.classList.remove('cortina-active');
      });
    });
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

    try { sessionStorage.setItem(NAV_FLAG, '1'); } catch (_) {}
    html.classList.add('cortina-active');

    setTimeout(() => { window.location.href = href; }, 900);
  });

  // bfcache (botão voltar): limpa estado da cortina
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) {
      html.classList.remove('cortina-active');
      try { sessionStorage.removeItem(NAV_FLAG); } catch (_) {}
    }
  });

  /* -------- Header scroll state --------
     Usa IntersectionObserver com um sentinel invisivel no topo do body.
     Quando o sentinel sai do viewport, o header esta scrollado.
     Zero leitura de scrollY -> zero forced reflow. */
  const header = document.querySelector('.site-header');
  if (header && 'IntersectionObserver' in window) {
    const sentinel = document.createElement('div');
    sentinel.setAttribute('aria-hidden', 'true');
    sentinel.style.cssText =
      'position:absolute;top:0;left:0;width:1px;height:30px;pointer-events:none;visibility:hidden;';
    document.body.prepend(sentinel);
    const io = new IntersectionObserver(
      ([entry]) => header.classList.toggle('is-scrolled', !entry.isIntersecting),
      { threshold: 0 }
    );
    io.observe(sentinel);
  }

  /* -------- Mobile menu (overlay dedicado) -------- */
  const mToggle = document.querySelector('.menu-toggle');
  const mMenu = document.querySelector('.mobile-menu');
  const mClose = document.querySelector('.mobile-menu-close');

  if (mToggle && mMenu) {
    const open = () => {
      mToggle.classList.add('is-open');
      mMenu.classList.add('is-open');
      mMenu.setAttribute('aria-hidden', 'false');
      document.body.classList.add('menu-open');
    };
    const close = () => {
      mToggle.classList.remove('is-open');
      mMenu.classList.remove('is-open');
      mMenu.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('menu-open');
    };
    mToggle.addEventListener('click', () => {
      mMenu.classList.contains('is-open') ? close() : open();
    });
    if (mClose) mClose.addEventListener('click', close);
    mMenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));
    // Esc fecha
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mMenu.classList.contains('is-open')) close();
    });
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
