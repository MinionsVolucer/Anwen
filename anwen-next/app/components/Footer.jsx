import TransitionLink from './TransitionLink';
import CookiePreferencesButton from './CookiePreferencesButton';
import NewsletterForm from './NewsletterForm';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        {/* Chamada newsletter */}
        <div className="footer-cta">
          <div className="footer-cta-text">
            <span className="eyebrow">Lista íntima Anwen</span>
            <h3>
              Receba primeiro — prévias de coleção, convites e pequenos gestos exclusivos.
            </h3>
          </div>
          <div className="footer-cta-form">
            <NewsletterForm buttonLabel="Assinar" />
          </div>
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <span className="logo">
              <Logo />
              <small>quietly feminine</small>
            </span>
            <p>
              Moda feminina premium minimalista. Romantismo moderno em peças atemporais —
              para mulheres que entendem que o verdadeiro luxo é silencioso.
            </p>
            <div className="footer-social">
              <a href="#" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" />
                </svg>
              </a>
              <a href="#" aria-label="Pinterest">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M11 8 L 9 18 M11 8 C 11 8 13 7 15 9 C 17 11 15 15 12 15 C 10 15 10 13 10 13" />
                </svg>
              </a>
              <a href="#" aria-label="WhatsApp">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                  <path d="M4 20 L 5.5 16 C 4.5 14.5 4 13 4 11 C 4 6.5 7.5 3 12 3 C 16.5 3 20 6.5 20 11 C 20 15.5 16.5 19 12 19 C 10 19 8.5 18.5 7 17.5 Z" />
                </svg>
              </a>
            </div>
            <div className="footer-contact">
              <a href="mailto:atelier@anwen.com.br">atelier@anwen.com.br</a>
              <a href="https://wa.me/5500000000000">WhatsApp · Consultora de estilo</a>
            </div>
          </div>

          <div className="footer-col">
            <h3 className="eyebrow">Navegar</h3>
            <ul>
              <li><TransitionLink href="/colecao">Coleção</TransitionLink></li>
              <li><TransitionLink href="/lookbook">Lookbook</TransitionLink></li>
              <li><TransitionLink href="/sobre">Atelier</TransitionLink></li>
              <li><a href="/#destaques">Peças em destaque</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="eyebrow">Coleção</h3>
            <ul>
              <li><TransitionLink href="/colecao">Vestidos</TransitionLink></li>
              <li><TransitionLink href="/colecao">Alfaiataria</TransitionLink></li>
              <li><TransitionLink href="/colecao">Conjuntos</TransitionLink></li>
              <li><TransitionLink href="/colecao">Loungewear</TransitionLink></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="eyebrow">Atendimento</h3>
            <ul>
              <li><TransitionLink href="/contato">Contato</TransitionLink></li>
              <li><TransitionLink href="/contato">Guia de medidas</TransitionLink></li>
              <li><TransitionLink href="/contato">Trocas e devoluções</TransitionLink></li>
              <li><TransitionLink href="/contato">FAQ</TransitionLink></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="eyebrow">Legal</h3>
            <ul>
              <li><TransitionLink href="/politica-de-privacidade">Política de Privacidade</TransitionLink></li>
              <li><TransitionLink href="/politica-de-cookies">Política de Cookies</TransitionLink></li>
              <li><TransitionLink href="/termos-de-uso">Termos de Uso</TransitionLink></li>
              <li><TransitionLink href="/termos-de-servico">Termos de Serviço</TransitionLink></li>
              <li><CookiePreferencesButton>Gerenciar cookies</CookiePreferencesButton></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Anwen Atelier · Todos os direitos reservados</span>
          <div className="footer-pay" aria-label="Formas de pagamento">
            <span>Pix</span>
            <span>Visa</span>
            <span>Master</span>
            <span>Amex</span>
            <span>Elo</span>
          </div>
          <span className="footer-bottom-tagline">Vestir-se de feminilidade.</span>
        </div>
      </div>
    </footer>
  );
}
