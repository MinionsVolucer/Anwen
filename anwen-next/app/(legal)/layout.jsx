import TransitionLink from '../components/TransitionLink';

export const metadata = {
  title: {
    template: '%s · Anwen',
    default: 'Documentos legais · Anwen',
  },
  description:
    'Documentos legais da Anwen — políticas de privacidade, cookies, termos de uso e termos de serviço.',
};

const RELATED_DOCS = [
  { href: '/politica-de-privacidade', label: 'Política de Privacidade' },
  { href: '/politica-de-cookies', label: 'Política de Cookies' },
  { href: '/termos-de-uso', label: 'Termos de Uso' },
  { href: '/termos-de-servico', label: 'Termos de Serviço' },
];

export default function LegalLayout({ children }) {
  return (
    <div className="legal-shell">
      {children}

      <section className="legal-related">
        <div className="container">
          <span className="eyebrow">Outros documentos</span>
          <h2 className="italic">Continue lendo.</h2>
          <ul className="legal-related-grid">
            {RELATED_DOCS.map((doc) => (
              <li key={doc.href}>
                <TransitionLink href={doc.href} className="legal-related-card">
                  <span className="legal-related-card-label">{doc.label}</span>
                  <span className="legal-related-card-arrow" aria-hidden="true">→</span>
                </TransitionLink>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
