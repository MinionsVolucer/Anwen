'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import TransitionLink from './TransitionLink';

const GROUPS = [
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

const ALL_HREFS = GROUPS.flatMap((g) => g.items.map((i) => i.href));

export default function NavDropdown({ label = 'Sobre' }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const wrapperRef = useRef(null);
  const closeTimer = useRef(null);

  const isAnyActive = ALL_HREFS.includes(pathname);

  const openNow = () => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setOpen(true);
  };

  const closeSoon = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), 120);
  };

  useEffect(() => {
    const onDocClick = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
  }, []);

  return (
    <div
      className={`nav-dropdown${open ? ' is-open' : ''}`}
      ref={wrapperRef}
      onMouseEnter={openNow}
      onMouseLeave={closeSoon}
    >
      <button
        type="button"
        className={`nav-link nav-dropdown-trigger${isAnyActive ? ' is-active' : ''}`}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        onFocus={openNow}
      >
        <span>{label}</span>
        <svg
          className="nav-dropdown-caret"
          aria-hidden="true"
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        >
          <path d="M3 5 L 6 8 L 9 5" />
        </svg>
      </button>

      <div
        className="nav-dropdown-panel"
        role="menu"
        aria-hidden={!open}
        onMouseEnter={openNow}
        onMouseLeave={closeSoon}
      >
        <div className="nav-dropdown-inner">
          {GROUPS.map((group) => (
            <div className="nav-dropdown-group" key={group.title}>
              <span className="eyebrow nav-dropdown-group-title">{group.title}</span>
              <ul>
                {group.items.map((item) => (
                  <li key={item.href}>
                    <TransitionLink
                      href={item.href}
                      role="menuitem"
                      tabIndex={open ? 0 : -1}
                      className={`nav-dropdown-link${
                        pathname === item.href ? ' is-active' : ''
                      }`}
                    >
                      <span className="nav-dropdown-link-label italic">{item.label}</span>
                      <span className="nav-dropdown-link-desc">{item.desc}</span>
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
