'use client';

import Link from 'next/link';
import { useCart } from '../lib/cart-context';
import { findBySlug, formatPrice, productImage } from '../lib/products';

export default function CartDrawer() {
  const cart = useCart();
  const sub = cart.subtotal;
  const remaining = Math.max(0, cart.freeShippingThreshold - sub);
  const freeShip = remaining === 0 && sub > 0;

  return (
    <>
      <div
        className={`cart-overlay${cart.drawerOpen ? ' is-open' : ''}`}
        aria-hidden={cart.drawerOpen ? 'false' : 'true'}
        onClick={cart.closeDrawer}
      />
      <aside
        className={`cart-drawer${cart.drawerOpen ? ' is-open' : ''}`}
        aria-hidden={cart.drawerOpen ? 'false' : 'true'}
        role="dialog"
        aria-label="Sacola"
      >
        <header className="cart-drawer-head">
          <span className="eyebrow">Sua sacola</span>
          <button
            type="button"
            className="cart-drawer-close"
            aria-label="Fechar sacola"
            onClick={cart.closeDrawer}
          />
        </header>

        <div className="cart-drawer-body">
          {cart.items.length === 0 ? (
            <div className="cart-empty">
              <p className="cart-empty-title">Sua sacola está vazia.</p>
              <p className="cart-empty-sub">
                Comece pela coleção atual — peças que conversam entre si, em tecidos nobres.
              </p>
              <Link
                href="/colecao"
                className="btn btn--solid"
                style={{ marginTop: '1.5rem' }}
                onClick={cart.closeDrawer}
              >
                Explorar coleção
              </Link>
            </div>
          ) : (
            cart.items.map((it) => {
              const p = findBySlug(it.slug);
              if (!p) return null;
              const lineTotal = p.price * it.qty;
              return (
                <article className="cart-item" key={`${it.slug}-${it.size}`}>
                  <Link
                    href={`/produto/${p.slug}`}
                    className="cart-item-thumb"
                    onClick={cart.closeDrawer}
                  >
                    <img src={productImage(p, 'drawer')} alt={p.name} loading="lazy" />
                  </Link>
                  <div className="cart-item-info">
                    <Link
                      href={`/produto/${p.slug}`}
                      className="cart-item-name italic"
                      onClick={cart.closeDrawer}
                    >
                      {p.name}
                    </Link>
                    <span className="cart-item-meta">{p.meta}</span>
                    <span className="cart-item-size">Tamanho: {it.size}</span>
                    <div className="cart-item-bottom">
                      <div className="qty">
                        <button
                          type="button"
                          className="qty-btn"
                          aria-label="Diminuir"
                          onClick={() => cart.update(it.slug, it.size, it.qty - 1)}
                        >
                          −
                        </button>
                        <span className="qty-val">{it.qty}</span>
                        <button
                          type="button"
                          className="qty-btn"
                          aria-label="Aumentar"
                          onClick={() => cart.update(it.slug, it.size, it.qty + 1)}
                        >
                          +
                        </button>
                      </div>
                      <span className="cart-item-price">{formatPrice(lineTotal)}</span>
                    </div>
                    <button
                      type="button"
                      className="cart-item-remove"
                      onClick={() => cart.remove(it.slug, it.size)}
                    >
                      remover
                    </button>
                  </div>
                </article>
              );
            })
          )}
        </div>

        {cart.items.length > 0 && (
          <footer className="cart-drawer-foot">
            <div className="cart-subtotal">
              <span className="eyebrow">Subtotal</span>
              <strong>{formatPrice(sub)}</strong>
            </div>
            {freeShip ? (
              <span className="cart-shipping cart-shipping--free">
                ✦ Frete cortesia liberado
              </span>
            ) : (
              <span className="cart-shipping">
                Faltam <strong>{formatPrice(remaining)}</strong> para o frete cortesia
              </span>
            )}
            <Link
              href="/sacola"
              className="btn"
              style={{ display: 'block', textAlign: 'center', marginTop: '1.2rem' }}
              onClick={cart.closeDrawer}
            >
              Ver sacola
            </Link>
            <Link
              href="/checkout"
              className="btn btn--solid"
              style={{ display: 'block', textAlign: 'center', marginTop: '.6rem' }}
              onClick={cart.closeDrawer}
            >
              Finalizar pedido
            </Link>
            <p className="cart-foot-note">
              Embalagem-presente Anwen em todos os pedidos · Trocas em 30 dias.
            </p>
          </footer>
        )}
      </aside>
    </>
  );
}
