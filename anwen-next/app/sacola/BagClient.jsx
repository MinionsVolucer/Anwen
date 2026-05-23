'use client';

import Link from 'next/link';
import { useCart } from '../lib/cart-context';
import { findBySlug, formatPrice, productSVG } from '../lib/products';

const SHIPPING_COST = 39;

export default function BagClient() {
  const cart = useCart();

  // Evita flash de "vazia" no SSR antes da hidratação
  if (!cart.hydrated) {
    return <div style={{ minHeight: '40vh' }} aria-hidden="true" />;
  }

  if (cart.items.length === 0) {
    return (
      <div className="bag-empty">
        <h2>
          Sua sacola está <em>vazia.</em>
        </h2>
        <p>
          Comece pela coleção atual — peças que conversam entre si, em tecidos nobres.
        </p>
        <Link href="/colecao" className="btn btn--solid">
          Explorar coleção
        </Link>
      </div>
    );
  }

  const sub = cart.subtotal;
  const freeShip = sub >= cart.freeShippingThreshold;
  const shipping = freeShip ? 0 : SHIPPING_COST;
  const total = sub + shipping;
  const remaining = Math.max(0, cart.freeShippingThreshold - sub);

  return (
    <div className="bag-grid">
      <div className="bag-list">
        {cart.items.map((it) => {
          const p = findBySlug(it.slug);
          if (!p) return null;
          const lineTotal = p.price * it.qty;
          return (
            <div className="bag-row" key={`${it.slug}-${it.size}`}>
              <Link
                href={`/produto/${p.slug}`}
                className="bag-row-thumb"
                dangerouslySetInnerHTML={{ __html: productSVG(p, { gid: `bag-${p.slug}` }) }}
              />
              <div className="bag-row-info">
                <Link href={`/produto/${p.slug}`} className="bag-row-name">
                  {p.name}
                </Link>
                <span className="bag-row-meta">{p.meta}</span>
                <span className="bag-row-size">Tamanho: {it.size}</span>
                <div className="bag-row-controls">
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
                  <button
                    type="button"
                    className="cart-item-remove"
                    onClick={() => cart.remove(it.slug, it.size)}
                  >
                    remover
                  </button>
                </div>
              </div>
              <div className="bag-row-price">{formatPrice(lineTotal)}</div>
            </div>
          );
        })}
      </div>

      <aside className="bag-summary">
        <h3>Resumo</h3>
        <div className="summary-row">
          <span className="label">Subtotal</span>
          <span className="value">{formatPrice(sub)}</span>
        </div>
        <div className="summary-row">
          <span className="label">Frete</span>
          <span className="value">{freeShip ? 'Cortesia' : formatPrice(shipping)}</span>
        </div>
        {freeShip ? (
          <div className="summary-shipbar is-free">✦ Frete cortesia liberado</div>
        ) : (
          <div className="summary-shipbar">
            Faltam {formatPrice(remaining)} para o frete cortesia
          </div>
        )}
        <div className="summary-row summary-total">
          <span className="label">Total</span>
          <span className="value">{formatPrice(total)}</span>
        </div>
        <Link
          href="/checkout"
          className="btn btn--solid"
          style={{ display: 'block', textAlign: 'center', marginTop: '1.4rem' }}
        >
          Finalizar pedido
        </Link>
        <Link
          href="/colecao"
          className="btn"
          style={{ display: 'block', textAlign: 'center', marginTop: '.6rem' }}
        >
          Continuar comprando
        </Link>
        <p className="cart-foot-note">Embalagem-presente Anwen · Trocas em 30 dias.</p>
      </aside>
    </div>
  );
}
