'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import TransitionLink from './TransitionLink';

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
  }, [menuOpen]);

  const isActive = (href) => pathname === href;

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <nav className="nav-inner" aria-label="Principal">
        <div className="nav-left">
          <TransitionLink href="/" className={`nav-link${isActive('/') ? ' is-active' : ''}`}>
            Início
          </TransitionLink>
          <TransitionLink
            href="/colecao"
            className={`nav-link${isActive('/colecao') ? ' is-active' : ''}`}
          >
            Coleção
          </TransitionLink>
          <TransitionLink
            href="/sobre"
            className={`nav-link${isActive('/sobre') ? ' is-active' : ''}`}
          >
            Sobre
          </TransitionLink>
        </div>

        <TransitionLink href="/" className="logo" aria-label="Anwen — voltar à home">
          ANWEN
          <small>quietly feminine</small>
        </TransitionLink>

        <div className={`nav-right${menuOpen ? ' is-open' : ''}`}>
          <TransitionLink href="/colecao" className="nav-link">
            Lookbook
          </TransitionLink>
          <TransitionLink
            href="/contato"
            className={`nav-link${isActive('/contato') ? ' is-active' : ''}`}
          >
            Contato
          </TransitionLink>
          <a href="/#newsletter" className="nav-link" onClick={() => setMenuOpen(false)}>
            Atelier
          </a>
        </div>

        <button
          className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
          aria-label="Abrir menu"
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span></span><span></span><span></span>
        </button>
      </nav>
    </header>
  );
}
