'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useCart } from '../lib/cart-context';
import { findBySlug, formatPrice, productSVG } from '../lib/products';

const SHIPPING_COST = 39;

export default function CheckoutClient() {
  const cart = useCart();
  const router = useRouter();
  const [payMethod, setPayMethod] = useState('card');

  if (!cart.hydrated) {
    return <div style={{ minHeight: '40vh' }} aria-hidden="true" />;
  }

  if (cart.items.length === 0) {
    return (
      <div className="bag-empty">
        <h2>
          Sua sacola está <em>vazia.</em>
        </h2>
        <p>Adicione peças à sacola antes de finalizar o pedido.</p>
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

  const handleSubmit = (e) => {
    e.preventDefault();
    const orderNum =
      'ANW-' + Math.floor(Math.random() * 9000 + 1000) + '-' + new Date().getFullYear();
    try {
      window.sessionStorage.setItem('anwen:last-order', orderNum);
    } catch {}
    router.push(`/pedido-confirmado?order=${encodeURIComponent(orderNum)}`);
  };

  return (
    <form className="checkout-grid" onSubmit={handleSubmit} noValidate>
      <div className="checkout-form">
        <section className="checkout-step">
          <h3>
            <span className="step-num">01</span> Identificação
          </h3>
          <div className="field">
            <label htmlFor="ck-email">E-mail</label>
            <input
              type="email"
              id="ck-email"
              name="email"
              required
              autoComplete="email"
              placeholder="seu@email.com"
            />
          </div>
          <div className="checkout-row">
            <div className="field">
              <label htmlFor="ck-name">Nome</label>
              <input type="text" id="ck-name" name="name" required autoComplete="given-name" />
            </div>
            <div className="field">
              <label htmlFor="ck-lastname">Sobrenome</label>
              <input
                type="text"
                id="ck-lastname"
                name="lastname"
                required
                autoComplete="family-name"
              />
            </div>
          </div>
          <div className="checkout-row">
            <div className="field">
              <label htmlFor="ck-phone">Telefone</label>
              <input
                type="tel"
                id="ck-phone"
                name="phone"
                required
                autoComplete="tel"
                placeholder="(11) 99999-9999"
              />
            </div>
            <div className="field">
              <label htmlFor="ck-cpf">CPF</label>
              <input type="text" id="ck-cpf" name="cpf" required placeholder="000.000.000-00" />
            </div>
          </div>
        </section>

        <section className="checkout-step">
          <h3>
            <span className="step-num">02</span> Entrega
          </h3>
          <div className="checkout-row checkout-row--3">
            <div className="field">
              <label htmlFor="ck-cep">CEP</label>
              <input type="text" id="ck-cep" name="cep" required placeholder="00000-000" />
            </div>
            <div className="field">
              <label htmlFor="ck-uf">UF</label>
              <input type="text" id="ck-uf" name="uf" required maxLength={2} />
            </div>
            <div className="field">
              <label htmlFor="ck-city">Cidade</label>
              <input type="text" id="ck-city" name="city" required />
            </div>
          </div>
          <div className="field">
            <label htmlFor="ck-address">Endereço</label>
            <input
              type="text"
              id="ck-address"
              name="address"
              required
              autoComplete="street-address"
            />
          </div>
          <div className="checkout-row checkout-row--3">
            <div className="field">
              <label htmlFor="ck-neigh">Bairro</label>
              <input type="text" id="ck-neigh" name="neighborhood" required />
            </div>
            <div className="field">
              <label htmlFor="ck-num">Número</label>
              <input type="text" id="ck-num" name="number" required />
            </div>
            <div className="field">
              <label htmlFor="ck-comp">Complemento</label>
              <input type="text" id="ck-comp" name="complement" placeholder="opcional" />
            </div>
          </div>
        </section>

        <section className="checkout-step">
          <h3>
            <span className="step-num">03</span> Pagamento
          </h3>
          <div className="pay-tabs">
            {[
              { key: 'card', label: 'Cartão' },
              { key: 'pix', label: 'Pix' },
              { key: 'boleto', label: 'Boleto' },
            ].map((t) => (
              <button
                key={t.key}
                type="button"
                className={`pay-tab${payMethod === t.key ? ' is-active' : ''}`}
                onClick={() => setPayMethod(t.key)}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className={`pay-panel${payMethod === 'card' ? ' is-active' : ''}`}>
            <div className="field">
              <label htmlFor="ck-cardname">Nome impresso no cartão</label>
              <input type="text" id="ck-cardname" autoComplete="cc-name" />
            </div>
            <div className="field">
              <label htmlFor="ck-cardnum">Número do cartão</label>
              <input
                type="text"
                id="ck-cardnum"
                autoComplete="cc-number"
                placeholder="0000 0000 0000 0000"
              />
            </div>
            <div className="checkout-row checkout-row--3">
              <div className="field">
                <label htmlFor="ck-cardexp">Validade</label>
                <input type="text" id="ck-cardexp" autoComplete="cc-exp" placeholder="MM/AA" />
              </div>
              <div className="field">
                <label htmlFor="ck-cardcvv">CVV</label>
                <input type="text" id="ck-cardcvv" autoComplete="cc-csc" placeholder="000" />
              </div>
              <div className="field">
                <label htmlFor="ck-installments">Parcelas</label>
                <select id="ck-installments" defaultValue="1x sem juros">
                  <option>1x sem juros</option>
                  <option>2x sem juros</option>
                  <option>3x sem juros</option>
                  <option>4x sem juros</option>
                  <option>5x sem juros</option>
                  <option>6x sem juros</option>
                </select>
              </div>
            </div>
          </div>

          <div className={`pay-panel${payMethod === 'pix' ? ' is-active' : ''}`}>
            <p className="pay-pix-note">
              Pix com 5% de desconto. Após confirmar o pedido, geramos um QR Code com validade
              de 30 minutos. A confirmação chega no seu e-mail em segundos.
            </p>
          </div>

          <div className={`pay-panel${payMethod === 'boleto' ? ' is-active' : ''}`}>
            <p className="pay-boleto-note">
              Boleto bancário com vencimento em 3 dias úteis. Seu pedido será separado após a
              confirmação do pagamento (até 2 dias úteis).
            </p>
          </div>
        </section>
      </div>

      <aside className="checkout-summary">
        <h3>Resumo do pedido</h3>
        <div className="checkout-items">
          {cart.items.map((it) => {
            const p = findBySlug(it.slug);
            if (!p) return null;
            return (
              <div className="checkout-item" key={`${it.slug}-${it.size}`}>
                <div
                  className="checkout-item-thumb"
                  dangerouslySetInnerHTML={{
                    __html: productSVG(p, { gid: `ck-${p.slug}` }),
                  }}
                />
                <div className="checkout-item-info">
                  <span className="name">{p.name}</span>
                  <span className="meta">
                    {it.size} · qtd {it.qty}
                  </span>
                </div>
                <span className="checkout-item-price">{formatPrice(p.price * it.qty)}</span>
              </div>
            );
          })}
        </div>
        <div className="summary-row">
          <span className="label">Subtotal</span>
          <span className="value">{formatPrice(sub)}</span>
        </div>
        <div className="summary-row">
          <span className="label">Frete</span>
          <span className="value">{freeShip ? 'Cortesia' : formatPrice(shipping)}</span>
        </div>
        <div className="summary-row summary-total">
          <span className="label">Total</span>
          <span className="value">{formatPrice(total)}</span>
        </div>
        <button
          type="submit"
          className="btn btn--solid"
          style={{
            display: 'block',
            width: '100%',
            textAlign: 'center',
            marginTop: '1.4rem',
          }}
        >
          Concluir pedido
        </button>
        <Link
          href="/sacola"
          className="btn"
          style={{ display: 'block', textAlign: 'center', marginTop: '.6rem' }}
        >
          Voltar à sacola
        </Link>
        <p className="cart-foot-note">
          ✦ Embalagem-presente Anwen incluída · Pagamento criptografado
        </p>
      </aside>
    </form>
  );
}
