'use client';

import { useState } from 'react';

export default function NewsletterForm({
  successMessage = 'Bem-vinda. Você acabou de entrar na nossa lista íntima 🤍',
  buttonLabel = 'Quero entrar',
}) {
  const [email, setEmail] = useState('');
  const [visible, setVisible] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setVisible(true);
    setEmail('');
    window.setTimeout(() => setVisible(false), 6000);
  };

  return (
    <>
      <form className="newsletter-form" onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="seu melhor e-mail"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit" className="btn btn--solid">
          {buttonLabel}
        </button>
      </form>
      <p className={`form-message${visible ? ' is-visible' : ''}`} style={{ marginTop: '1.5rem' }}>
        {successMessage}
      </p>
    </>
  );
}
