/* ============================================
   ANWEN — sacola (mockup, sem backend)
   - Estado persistido em localStorage
   - Injeta icone de sacola no header e drawer no body
   - API: window.AnwenCart.add/remove/update/clear/get/count/subtotal
   ============================================ */

(function () {
  'use strict';

  const STORAGE_KEY = 'anwen:cart:v1';
  const FREE_SHIPPING_THRESHOLD = 1500;

  // -------- Estado --------
  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }
  function save(items) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch (_) {}
  }

  let items = load();

  function find(slug, size) {
    return items.find(function (it) { return it.slug === slug && it.size === size; });
  }

  function count() {
    return items.reduce(function (acc, it) { return acc + it.qty; }, 0);
  }

  function subtotal() {
    return items.reduce(function (acc, it) {
      const p = window.AnwenCatalog && window.AnwenCatalog.findBySlug(it.slug);
      return acc + (p ? p.price * it.qty : 0);
    }, 0);
  }

  function add(slug, size, qty) {
    qty = qty || 1;
    const existing = find(slug, size);
    if (existing) {
      existing.qty += qty;
    } else {
      items.push({ slug: slug, size: size || 'Único', qty: qty });
    }
    save(items);
    render();
    openDrawer();
    pulseIcon();
  }

  function update(slug, size, qty) {
    const it = find(slug, size);
    if (!it) return;
    it.qty = Math.max(0, qty);
    if (it.qty === 0) {
      items = items.filter(function (x) { return !(x.slug === slug && x.size === size); });
    }
    save(items);
    render();
  }

  function remove(slug, size) {
    items = items.filter(function (x) { return !(x.slug === slug && x.size === size); });
    save(items);
    render();
  }

  function clear() {
    items = [];
    save(items);
    render();
  }

  // -------- DOM: ícone de sacola no header --------
  function injectIcon() {
    const navRights = document.querySelectorAll('.site-header .nav-right');
    navRights.forEach(function (nav) {
      if (nav.querySelector('.cart-toggle')) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cart-toggle';
      btn.setAttribute('aria-label', 'Abrir sacola');
      btn.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">' +
          '<path d="M5 8 L 19 8 L 17.5 20 L 6.5 20 Z"/>' +
          '<path d="M9 8 V 6 a 3 3 0 0 1 6 0 V 8"/>' +
        '</svg>' +
        '<span class="cart-count" aria-live="polite">0</span>';
      btn.addEventListener('click', toggleDrawer);
      nav.appendChild(btn);
    });

    // Mobile: botão também no .mobile-menu-social ou flutuante no header mobile
    const mobileSocial = document.querySelector('.mobile-menu-social');
    if (mobileSocial && !mobileSocial.querySelector('.cart-toggle-mobile')) {
      // nada por enquanto; o icone fica no header desktop e no botao flutuante mobile
    }

    // Botao flutuante na nav-inner mobile (antes do hamburger)
    const navInners = document.querySelectorAll('.site-header .nav-inner');
    navInners.forEach(function (inner) {
      if (inner.querySelector('.cart-toggle-mobile')) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cart-toggle cart-toggle-mobile';
      btn.setAttribute('aria-label', 'Abrir sacola');
      btn.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">' +
          '<path d="M5 8 L 19 8 L 17.5 20 L 6.5 20 Z"/>' +
          '<path d="M9 8 V 6 a 3 3 0 0 1 6 0 V 8"/>' +
        '</svg>' +
        '<span class="cart-count" aria-live="polite">0</span>';
      btn.addEventListener('click', toggleDrawer);
      inner.appendChild(btn);
    });
  }

  function pulseIcon() {
    document.querySelectorAll('.cart-toggle').forEach(function (btn) {
      btn.classList.remove('is-pulse');
      // force reflow
      void btn.offsetWidth;
      btn.classList.add('is-pulse');
    });
  }

  // -------- DOM: drawer --------
  function injectDrawer() {
    if (document.getElementById('cartDrawer')) return;
    const wrap = document.createElement('div');
    wrap.innerHTML =
      '<div class="cart-overlay" id="cartOverlay" aria-hidden="true"></div>' +
      '<aside class="cart-drawer" id="cartDrawer" aria-hidden="true" role="dialog" aria-label="Sacola">' +
        '<header class="cart-drawer-head">' +
          '<span class="eyebrow">Sua sacola</span>' +
          '<button class="cart-drawer-close" type="button" aria-label="Fechar sacola"></button>' +
        '</header>' +
        '<div class="cart-drawer-body" id="cartDrawerBody"></div>' +
        '<footer class="cart-drawer-foot" id="cartDrawerFoot"></footer>' +
      '</aside>';
    document.body.appendChild(wrap);

    document.getElementById('cartOverlay').addEventListener('click', closeDrawer);
    document.querySelector('.cart-drawer-close').addEventListener('click', closeDrawer);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeDrawer();
    });
  }

  function openDrawer() {
    const d = document.getElementById('cartDrawer');
    const o = document.getElementById('cartOverlay');
    if (!d || !o) return;
    d.classList.add('is-open');
    o.classList.add('is-open');
    d.setAttribute('aria-hidden', 'false');
    document.body.classList.add('cart-open');
  }
  function closeDrawer() {
    const d = document.getElementById('cartDrawer');
    const o = document.getElementById('cartOverlay');
    if (!d || !o) return;
    d.classList.remove('is-open');
    o.classList.remove('is-open');
    d.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('cart-open');
  }
  function toggleDrawer() {
    const d = document.getElementById('cartDrawer');
    if (!d) return;
    d.classList.contains('is-open') ? closeDrawer() : openDrawer();
  }

  // -------- Render --------
  function render() {
    // contador no header
    const total = count();
    document.querySelectorAll('.cart-count').forEach(function (el) {
      el.textContent = String(total);
      el.classList.toggle('is-hidden', total === 0);
    });

    // drawer
    const body = document.getElementById('cartDrawerBody');
    const foot = document.getElementById('cartDrawerFoot');
    if (!body || !foot) return;

    if (items.length === 0) {
      body.innerHTML =
        '<div class="cart-empty">' +
          '<p class="cart-empty-title">Sua sacola está vazia.</p>' +
          '<p class="cart-empty-sub">Comece pela coleção atual — peças que conversam entre si, em tecidos nobres.</p>' +
          '<a href="colecao.html" class="btn btn--solid" style="margin-top:1.5rem">Explorar coleção</a>' +
        '</div>';
      foot.innerHTML = '';
      return;
    }

    const cat = window.AnwenCatalog;
    body.innerHTML = items.map(function (it) {
      const p = cat.findBySlug(it.slug);
      if (!p) return '';
      const lineTotal = p.price * it.qty;
      return (
        '<article class="cart-item" data-slug="' + p.slug + '" data-size="' + it.size + '">' +
          '<a href="produto.html?slug=' + p.slug + '" class="cart-item-thumb">' +
            cat.productSVG(p, { gid: 'drawer' }) +
          '</a>' +
          '<div class="cart-item-info">' +
            '<a href="produto.html?slug=' + p.slug + '" class="cart-item-name italic">' + p.name + '</a>' +
            '<span class="cart-item-meta">' + p.meta + '</span>' +
            '<span class="cart-item-size">Tamanho: ' + it.size + '</span>' +
            '<div class="cart-item-bottom">' +
              '<div class="qty">' +
                '<button type="button" class="qty-btn" data-act="dec" aria-label="Diminuir">−</button>' +
                '<span class="qty-val">' + it.qty + '</span>' +
                '<button type="button" class="qty-btn" data-act="inc" aria-label="Aumentar">+</button>' +
              '</div>' +
              '<span class="cart-item-price">' + cat.formatPrice(lineTotal) + '</span>' +
            '</div>' +
            '<button type="button" class="cart-item-remove" data-act="remove">remover</button>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    // wire qty/remove
    body.querySelectorAll('.cart-item').forEach(function (el) {
      const slug = el.dataset.slug;
      const size = el.dataset.size;
      el.querySelector('[data-act="inc"]').addEventListener('click', function () {
        const it = find(slug, size);
        if (it) update(slug, size, it.qty + 1);
      });
      el.querySelector('[data-act="dec"]').addEventListener('click', function () {
        const it = find(slug, size);
        if (it) update(slug, size, it.qty - 1);
      });
      el.querySelector('[data-act="remove"]').addEventListener('click', function () {
        remove(slug, size);
      });
    });

    const sub = subtotal();
    const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - sub);
    const shippingHTML = remaining === 0
      ? '<span class="cart-shipping cart-shipping--free">✦ Frete cortesia liberado</span>'
      : '<span class="cart-shipping">Faltam <strong>' + cat.formatPrice(remaining) + '</strong> para o frete cortesia</span>';

    foot.innerHTML =
      '<div class="cart-subtotal">' +
        '<span class="eyebrow">Subtotal</span>' +
        '<strong>' + cat.formatPrice(sub) + '</strong>' +
      '</div>' +
      shippingHTML +
      '<a href="sacola.html" class="btn" style="display:block;text-align:center;margin-top:1.2rem">Ver sacola</a>' +
      '<a href="checkout.html" class="btn btn--solid" style="display:block;text-align:center;margin-top:.6rem">Finalizar pedido</a>' +
      '<p class="cart-foot-note">Embalagem-presente Anwen em todos os pedidos · Trocas em 30 dias.</p>';
  }

  // -------- Init --------
  function init() {
    injectIcon();
    injectDrawer();
    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // API publica
  window.AnwenCart = {
    add: add,
    update: update,
    remove: remove,
    clear: clear,
    get: function () { return items.slice(); },
    count: count,
    subtotal: subtotal,
    openDrawer: openDrawer,
    closeDrawer: closeDrawer,
    FREE_SHIPPING_THRESHOLD: FREE_SHIPPING_THRESHOLD,
    render: render
  };
})();
