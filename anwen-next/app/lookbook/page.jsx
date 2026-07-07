import TransitionLink from '../components/TransitionLink';
import { findBySlug, productImage, formatPrice } from '../lib/products';

export const metadata = {
  title: 'Lookbook · Anwen',
  description:
    'Lookbook Outono 2026 — o universo Anwen em movimento. Uma sequência de looks atemporais em tecidos nobres, do dia ao ritual da noite.',
  alternates: { canonical: '/lookbook' },
  openGraph: {
    title: 'Lookbook · Anwen',
    description: 'O universo Anwen em movimento — Outono 2026.',
    url: '/lookbook',
    type: 'website',
  },
};

// Sequência curada de looks para a narrativa editorial.
const LOOK_SLUGS = [
  'olivia',
  'margot',
  'liz',
  'aurora',
  'audrey',
  'isadora',
  'camille',
  'suzy',
  'vivienne',
  'diane',
];
const LOOKS = LOOK_SLUGS.map(findBySlug).filter(Boolean);

export default function LookbookPage() {
  return (
    <div className="lookbook-page">
      <nav className="legal-breadcrumb container" aria-label="Caminho de navegação">
        <TransitionLink href="/">Início</TransitionLink>
        <span aria-hidden="true">/</span>
        <span className="is-current">Lookbook</span>
      </nav>

      <header className="lookbook-hero">
        <div className="container">
          <span className="eyebrow">Editorial · Outono 2026</span>
          <h1>
            O universo Anwen <em>em movimento.</em>
          </h1>
          <p className="lookbook-hero-sub">
            Uma sequência de looks pensada como um pequeno editorial — do caimento que escorre
            sobre a pele ao alfaiate que sustenta o dia. Cada peça é clicável: veja de perto o que
            te chamar.
          </p>
        </div>
      </header>

      <section className="lookbook container" aria-label="Looks da coleção">
        <div className="lookbook-grid">
          {LOOKS.map((p, i) => (
            <figure
              className={`lookbook-item${i === 0 ? ' lookbook-item--wide' : ''}`}
              key={p.slug}
            >
              <TransitionLink href={`/produto/${p.slug}`} className="lookbook-link">
                <div className="lookbook-image">
                  <span className="lookbook-index">Look {String(i + 1).padStart(2, '0')}</span>
                  {p.tag && <span className="lookbook-tag">{p.tag}</span>}
                  <img
                    src={productImage(p, i === 0 ? 'pdp' : 'card')}
                    alt={`${p.name} — ${p.meta}`}
                    loading={i < 2 ? 'eager' : 'lazy'}
                  />
                </div>
                <figcaption className="lookbook-caption">
                  <span className="eyebrow">{p.categoryLabel}</span>
                  <h2 className="lookbook-name italic">{p.name}</h2>
                  <p className="lookbook-meta">{p.meta}</p>
                  <div className="lookbook-foot">
                    <span className="lookbook-price">{formatPrice(p.price)}</span>
                    <span className="lookbook-cta">Ver peça →</span>
                  </div>
                </figcaption>
              </TransitionLink>
            </figure>
          ))}
        </div>
      </section>

      <section className="legal-cta">
        <div className="container legal-cta-inner">
          <div>
            <span className="eyebrow">Coleção Outono 2026</span>
            <h2 className="italic">Gostou do que viu? Explore a coleção completa.</h2>
          </div>
          <div className="legal-cta-actions">
            <TransitionLink href="/colecao" className="btn btn--solid">
              Ver coleção →
            </TransitionLink>
            <TransitionLink href="/contato" className="btn">
              Falar com a gente
            </TransitionLink>
          </div>
        </div>
      </section>
    </div>
  );
}
