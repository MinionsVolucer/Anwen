'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import TransitionLink from './TransitionLink';

const PRIMARY_LINKS = [
  { href: '/', label: 'Início' },
  { href: '/colecao', label: 'Coleção' },
  { href: '/sobre', label: 'Sobre nós' },
  { href: '/contato', label: 'Contato' },
];

const LEGAL_LINKS = [
  { href: '/politica-de-privacidade', label: 'Política de Privacidade' },
  { href: '/politica-de-cookies', label: 'Política de Cookies' },
  { href: '/termos-de-uso', label: 'Termos de Uso' },
  { href: '/termos-de-servico', label: 'Termos de Serviço' },
];

export default function MobileMenu({ open, onClose }) {
  const pathname = usePathname();

  useEffect(() => {
    if (open) onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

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
        {PRIMARY_LINKS.map((l) => (
          <TransitionLink
            key={l.href}
            href={l.href}
            className={`mobile-menu-link${pathname === l.href ? ' is-active' : ''}`}
          >
            {l.label}
          </TransitionLink>
        ))}
      </nav>

      <div className="mobile-menu-legal">
        <span className="mobile-menu-section-title">Legal</span>
        <ul>
          {LEGAL_LINKS.map((l) => (
            <li key={l.href}>
              <TransitionLink
                href={l.href}
                className={`mobile-menu-legal-link${
                  pathname === l.href ? ' is-active' : ''
                }`}
              >
                {l.label}
              </TransitionLink>
            </li>
          ))}
        </ul>
      </div>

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
