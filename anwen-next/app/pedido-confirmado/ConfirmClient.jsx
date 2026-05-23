'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useCart } from '../lib/cart-context';

export default function ConfirmClient() {
  const params = useSearchParams();
  const cart = useCart();
  const [orderNum, setOrderNum] = useState('ANW-0000-2026');

  useEffect(() => {
    let order = params.get('order');
    if (!order) {
      try {
        order = window.sessionStorage.getItem('anwen:last-order');
      } catch {}
    }
    if (order) setOrderNum(order);

    // Limpa a sacola após confirmação
    cart.clear();
    // intencional: rodar uma vez ao montar
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="confirm">
      <div className="confirm-inner">
        <span className="eyebrow confirm-eyebrow">✦ Pedido recebido</span>
        <h1>
          <em>Obrigado.</em>
          <br />
          Cuidaremos do resto.
        </h1>
        <p>
          Recebemos o seu pedido e já estamos preparando cada detalhe com o carinho que ele
          merece — embalagem-presente, papel de seda perfumado e cartão escrito à mão.
        </p>
        <p>Em até 24h úteis enviamos a confirmação completa por e-mail, com previsão de entrega.</p>

        <div className="confirm-order">
          <span className="label">Número do pedido</span>
          <span className="num">{orderNum}</span>
        </div>

        <p
          style={{
            fontSize: '1rem',
            color: 'var(--marrom-suave)',
            maxWidth: '38ch',
            margin: '0 auto 1rem',
          }}
        >
          Guarde este número — você o encontrará também no e-mail de confirmação e poderá
          consultá-lo no WhatsApp do atelier.
        </p>

        <div className="confirm-actions">
          <Link href="/colecao" className="btn btn--solid">
            Continuar navegando
          </Link>
          <Link href="/contato" className="btn">
            Fale com o atelier
          </Link>
        </div>
      </div>
    </section>
  );
}
