'use client';

import { useState } from 'react';

const ITEMS = [
  {
    q: 'Quanto tempo demora para meu pedido chegar?',
    a: 'Pedidos para capitais chegam em 3 a 5 dias úteis após a postagem. Demais regiões, entre 5 e 9 dias úteis. Você receberá o código de rastreio por e-mail e WhatsApp assim que sua caixa partir do atelier.',
  },
  {
    q: 'Posso trocar uma peça que não serviu?',
    a: 'Sim. Você tem 30 dias após o recebimento para solicitar troca ou devolução, desde que a peça esteja sem uso e com as etiquetas originais. A primeira troca é gratuita.',
  },
  {
    q: 'Como funciona a consultoria de estilo?',
    a: 'Clientes da lista íntima podem agendar uma conversa por WhatsApp ou videochamada com nossa consultora. Ela ajuda a montar looks, escolher peças que conversam com seu guarda-roupa atual e sugere combinações.',
  },
  {
    q: 'Vocês produzem em larga escala?',
    a: 'Não. Trabalhamos com produção limitada, em pequenos lotes, lançando duas coleções por ano. Algumas peças-coringa retornam sazonalmente em cápsulas atemporais.',
  },
  {
    q: 'De onde vêm os tecidos?',
    a: 'Trabalhamos com fornecedores rastreáveis — linho belga, seda pura, algodão pima peruano e tricoline italiana. Cada peça tem sua composição e origem detalhadas na ficha técnica.',
  },
  {
    q: 'A embalagem é mesmo essa toda?',
    a: 'Sim — e é parte da experiência Anwen. Cada pedido chega em caixa rígida com fita de cetim, papel de seda perfumado, cartão manuscrito com seu nome e um pequeno brinde rotativo.',
  },
  {
    q: 'Como entro para a lista íntima?',
    a: 'Basta cadastrar seu e-mail na nossa newsletter. Você passa a receber prévias de coleção, convites para eventos íntimos e acesso antecipado aos lançamentos.',
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(-1);

  return (
    <div className="faq">
      {ITEMS.map((item, i) => (
        <div key={i} className={`faq-item${openIdx === i ? ' is-open' : ''}`}>
          <button
            type="button"
            className="faq-q"
            onClick={() => setOpenIdx(openIdx === i ? -1 : i)}
            aria-expanded={openIdx === i}
          >
            <span>{item.q}</span>
            <span>+</span>
          </button>
          <div className="faq-a">
            <p>{item.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
