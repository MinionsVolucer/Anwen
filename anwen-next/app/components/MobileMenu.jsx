'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import TransitionLink from './TransitionLink';

const SOBRE_GROUPS = [
  {
    title: 'Essência',
    items: [
      { href: '/sobre', label: 'Sobre nós', desc: 'História, missão e processo.' },
    ],
  },
  {
    title: 'Legal',
    items: [
      {
        href: '/politica-de-privacidade',
        label: 'Política de Privacidade',
        desc: 'LGPD · Lei 13.709/2018',
      },
      {
        href: '/politica-de-cookies',
        label: 'Política de Cookies',
        desc: 'Como gerenciamos cookies.',
      },
      {
        href: '/termos-de-uso',
        label: 'Termos de Uso',
        desc: 'Regras de uso do site.',
      },
      {
        href: '/termos-de-servico',
        label: 'Termos de Serviço',
        desc: 'Compra, entrega e trocas.',
      },
    ],
  },
];

const SOBRE_HREFS = SOBRE_GROUPS.flatMap((g) => g.items.map((i) => i.href));

const PRIMARY_LINKS = [
  { href: '/', label: 'Início' },
  { href: '/colecao', label: 'Coleção' },
  { href: '/lookbook', label: 'Lookbook' },
  { dropdown: 'sobre', label: 'Sobre' },
  { href: '/contato', label: 'Contato' },
];

export default function MobileMenu({ open, onClose }) {
  const pathname = usePathname();
  const [sobreOpen, setSobreOpen] = useState(false);

  useEffect(() => {
    if (open) onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    if (!open) setSobreOpen(false);
  }, [open]);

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

  const sobreIsActive = SOBRE_HREFS.includes(pathname);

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
        {PRIMARY_LINKS.map((l) => {
          if (l.dropdown === 'sobre') {
            return (
              <div
                key="sobre"
                className={`mobile-menu-dropdown${sobreOpen ? ' is-open' : ''}`}
              >
                <button
                  type="button"
                  className={`mobile-menu-link mobile-menu-dropdown-trigger${
                    sobreIsActive ? ' is-active' : ''
                  }`}
                  aria-expanded={sobreOpen}
                  aria-controls="mobile-sobre-panel"
                  onClick={() => setSobreOpen((v) => !v)}
                >
                  <span>{l.label}</span>
                  <svg
                    className="mobile-menu-caret"
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    aria-hidden="true"
                  >
                    <path d="M3 5 L 6 8 L 9 5" />
                  </svg>
                </button>

                <div
                  id="mobile-sobre-panel"
                  className="mobile-menu-dropdown-panel"
                  role="region"
                  aria-hidden={!sobreOpen}
                >
                  <div className="mobile-menu-dropdown-inner">
                    {SOBRE_GROUPS.map((group) => (
                      <div className="mobile-menu-dropdown-group" key={group.title}>
                        <span className="eyebrow mobile-menu-dropdown-group-title">
                          {group.title}
                        </span>
                        <ul>
                          {group.items.map((item) => (
                            <li key={item.href}>
                              <TransitionLink
                                href={item.href}
                                tabIndex={sobreOpen ? 0 : -1}
                                className={`mobile-menu-dropdown-link${
                                  pathname === item.href ? ' is-active' : ''
                                }`}
                              >
                                <span className="mobile-menu-dropdown-link-label italic">
                                  {item.label}
                                </span>
                                <span className="mobile-menu-dropdown-link-desc">
                                  {item.desc}
                                </span>
                              </TransitionLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          }
          return (
            <TransitionLink
              key={l.href}
              href={l.href}
              className={`mobile-menu-link${pathname === l.href ? ' is-active' : ''}`}
            >
              {l.label}
            </TransitionLink>
          );
        })}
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
