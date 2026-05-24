import TransitionLink from './components/TransitionLink';
import ProductCard from './components/ProductCard';
import NewsletterForm from './components/NewsletterForm';
import { findBySlug } from './lib/products';

const SWATCHES = [
  { name: 'Rosé Champagne', hex: '#E8C5B4' },
  { name: 'Nude Suave', hex: '#E4D3C3' },
  { name: 'Creme Pérola', hex: '#F5EDE2' },
  { name: 'Pêssego Suave', hex: '#F3D1BE' },
  { name: 'Rosa Claro Pó', hex: '#F2D7D5' },
  { name: 'Champagne', hex: '#D4B89A' },
];

const FEATURED_SLUGS = ['olivia', 'liz', 'margot', 'aurora'];
const FEATURED = FEATURED_SLUGS.map(findBySlug).filter(Boolean);

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-inner">
          <span className="hero-eyebrow eyebrow">Nova coleção · Outono 2026</span>
          <h1 className="hero-title">
            <em>Vestir-se</em>
            <span className="display-line">de feminilidade.</span>
          </h1>
          <p className="hero-sub">
            Onde a delicadeza encontra o atemporal — peças minimalistas para mulheres que dispensam o óbvio.
          </p>
          <div className="hero-actions">
            <TransitionLink href="/colecao" className="btn btn--solid">
              Descobrir a coleção
            </TransitionLink>
            <TransitionLink href="/sobre" className="btn">
              O universo Anwen
            </TransitionLink>
          </div>
        </div>
        <div className="hero-scroll" aria-hidden="true">
          scroll
        </div>
      </section>

      {/* DESTAQUES */}
      <section className="section container" id="destaques">
        <div className="section-head">
          <span className="eyebrow">Atelier Anwen</span>
          <h2>Peças em destaque</h2>
          <p>
            Uma curadoria enxuta para os dias mais importantes — mesmo que seja uma terça-feira qualquer.
          </p>
        </div>

        <div className="products">
          {FEATURED.map((p) => (
            <ProductCard key={p.slug} product={p} gradId={`home-${p.slug}`} />
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '4rem' }}>
          <TransitionLink href="/colecao" className="btn">
            Ver coleção completa
          </TransitionLink>
        </div>
      </section>

      {/* MANIFESTO */}
      <section className="section manifesto">
        <div className="container">
          <p className="manifesto-quote">“Há peças que falam baixo — e por isso são ouvidas.”</p>
          <span className="manifesto-author">— manifesto Anwen</span>
        </div>
      </section>

      {/* EDITORIAL */}
      <section className="section container">
        <div className="editorial">
          <div className="editorial-img">
            <img
              src="https://images.unsplash.com/photo-1623580674393-edf6eb7090f8?auto=format&fit=crop&w=1200&h=1500&q=85"
              alt="Editorial Anwen — romantismo moderno"
              loading="lazy"
            />
          </div>
          <div className="editorial-text">
            <span className="eyebrow">A essência</span>
            <h2>
              <em>Romantismo</em><br />moderno.
            </h2>
            <p>
              Anwen nasce do encontro entre a delicadeza feminina e a sofisticação contemporânea.
              Acreditamos que elegância não precisa gritar — está no caimento perfeito, na costura
              impecável, no toque suave contra a pele.
            </p>
            <p>
              Cada peça é desenhada como um pequeno ritual: do croqui à entrega, tudo é pensado
              para que o ato de se vestir seja, antes de tudo, um gesto de autocuidado.
            </p>
            <TransitionLink href="/sobre" className="btn">
              Conhecer a marca
            </TransitionLink>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="section values">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Nossos valores</span>
            <h2>O cuidado em cada detalhe.</h2>
          </div>
          <div className="values-grid">
            {[
              ['Curadoria enxuta', 'Poucas coleções por ano. Peças que conversam entre si — anti-fast-fashion por princípio.'],
              ['Tecidos nobres', 'Seda pura, linho belga, algodão pima. Rastreabilidade e origem em cada fio.'],
              ['Embalagem-ritual', 'Caixa rígida, fita de cetim, papel perfumado. Cada entrega é um pequeno momento.'],
              ['Atendimento humano', 'Consultora de estilo via WhatsApp. Pós-venda que se importa, sempre.'],
            ].map(([title, desc], i) => (
              <div className="value" key={i}>
                <div className="value-icon">
                  <svg viewBox="0 0 40 40" fill="none" strokeWidth="1">
                    <circle cx="20" cy="20" r="14" />
                    <path d="M14 20 L 18 24 L 26 14" />
                  </svg>
                </div>
                <h3 className="value-title italic">{title}</h3>
                <p className="value-desc">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PALETTE */}
      <section className="section container">
        <div className="section-head">
          <span className="eyebrow">Universo visual</span>
          <h2>A paleta Anwen.</h2>
          <p>Tons pastéis que acolhem como um abraço — a serenidade traduzida em cor.</p>
        </div>
        <div className="palette">
          {SWATCHES.map((s) => (
            <div className="swatch" key={s.hex}>
              <div className="swatch-color" style={{ background: s.hex }} />
              <div className="swatch-name italic">{s.name}</div>
              <div className="swatch-hex">{s.hex}</div>
            </div>
          ))}
        </div>
      </section>

      {/* INSTAGRAM */}
      <section className="section container">
        <div className="section-head">
          <span className="eyebrow">@anwen.atelier</span>
          <h2>O universo em movimento.</h2>
        </div>
        <div className="ig-grid">
          {[
            { id: '1601421415261-a22d30aa0eb8', alt: 'Slip dress Olívia' },
            { id: '1747815065172-a3234582223e', alt: 'Blazer Margot' },
            { id: '1713812956728-9b4bee399d13', alt: 'Camisa Liz' },
            { id: '1692180142575-c31fcd106b5b', alt: 'Trench Audrey' },
            { id: '1766056278792-d5b15656b7e8', alt: 'Conjuntinho Suzy' },
            { id: '1632282005753-29f80ed13c93', alt: 'Pantalona Camille' },
          ].map((t) => (
            <figure key={t.id}>
              <img
                src={`https://images.unsplash.com/photo-${t.id}?auto=format&fit=crop&w=500&h=500&q=80`}
                alt={t.alt}
                loading="lazy"
              />
            </figure>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="section newsletter" id="newsletter">
        <div className="container">
          <span className="eyebrow">Lista íntima Anwen</span>
          <h2 style={{ marginTop: '1rem' }}>
            <em>Receba primeiro.</em>
          </h2>
          <p>
            Prévias de coleção, convites para eventos íntimos e pequenos gestos exclusivos — direto
            na sua caixa de entrada.
          </p>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
