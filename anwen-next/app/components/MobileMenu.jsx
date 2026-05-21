'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import TransitionLink from './TransitionLink';

const LINKS = [
  { href: '/', label: 'Início' },
  { href: '/colecao', label: 'Coleção' },
  { href: '/sobre', label: 'Sobre' },
  { href: '/contato', label: 'Contato' },
];

export default function MobileMenu({ open, onClose }) {
  const pathname = usePathname();

  // Fecha automaticamente ao mudar de rota
  useEffect(() => {
    if (open) onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Controle de scroll do body + tecla Esc
  useEffect(() => {
    if (open) {
      document.body.classList.add('menu-open');
    } else {
      document.body.classList.remove('menu-open');
    }
    const onKey = (e) => {
      if (e.key === 'Escape' && open) onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('menu-open');
    };
  }, [open, onClose]);

  return (
    <div
      className={`mobile-menu${open ? ' is-open' : ''}`}
      id="mobileMenu"
      role="dialog"
      aria-label="Menu principal"
      aria-hidden={!open}
    >
      <button
        type="button"
        className="mobile-menu-close"
        aria-label="Fechar menu"
        onClick={onClose}
      />

      <span className="mobile-menu-eyebrow">Anwen Atelier</span>

      <nav className="mobile-menu-nav" aria-label="Navegação principal">
        {LINKS.map((l) => (
          <TransitionLink
            key={l.href}
            href={l.href}
            className={`mobile-menu-link${pathname === l.href ? ' is-active' : ''}`}
          >
            {l.label}
          </TransitionLink>
        ))}
      </nav>

      <p className="mobile-menu-tagline">Vestir-se de feminilidade.</p>

      <div className="mobile-menu-social">
        <a href="#" aria-label="Instagram">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" />
          </svg>
        </a>
        <a href="#" aria-label="WhatsApp">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="M4 20 L 5.5 16 C 4.5 14.5 4 13 4 11 C 4 6.5 7.5 3 12 3 C 16.5 3 20 6.5 20 11 C 20 15.5 16.5 19 12 19 C 10 19 8.5 18.5 7 17.5 Z" />
          </svg>
        </a>
      </div>
    </div>
  );
}
