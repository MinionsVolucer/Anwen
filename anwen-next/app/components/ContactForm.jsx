'use client';

import { useState } from 'react';

const INITIAL = { nome: '', email: '', assunto: 'Dúvida sobre peça', mensagem: '' };

export default function ContactForm() {
  const [form, setForm] = useState(INITIAL);
  const [visible, setVisible] = useState(false);

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setVisible(true);
    setForm(INITIAL);
    window.setTimeout(() => setVisible(false), 6000);
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="nome">Nome</label>
        <input type="text" id="nome" required value={form.nome} onChange={update('nome')} />
      </div>
      <div className="field">
        <label htmlFor="email">E-mail</label>
        <input type="email" id="email" required value={form.email} onChange={update('email')} />
      </div>
      <div className="field">
        <label htmlFor="assunto">Assunto</label>
        <select id="assunto" value={form.assunto} onChange={update('assunto')}>
          <option>Dúvida sobre peça</option>
          <option>Status do pedido</option>
          <option>Troca ou devolução</option>
          <option>Consultoria de estilo</option>
          <option>Imprensa / parceria</option>
          <option>Outro assunto</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="mensagem">Mensagem</label>
        <textarea id="mensagem" required value={form.mensagem} onChange={update('mensagem')} />
      </div>
      <div>
        <button type="submit" className="btn btn--solid">
          Enviar mensagem
        </button>
      </div>
      <p className={`form-message${visible ? ' is-visible' : ''}`}>
        Recebemos sua mensagem. Em breve responderemos com cuidado. 🤍
      </p>
    </form>
  );
}
