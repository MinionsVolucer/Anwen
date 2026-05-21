import TransitionLink from './components/TransitionLink';
import ProductCard from './components/ProductCard';
import NewsletterForm from './components/NewsletterForm';

const SWATCHES = [
  { name: 'Rosé Champagne', hex: '#E8C5B4' },
  { name: 'Nude Suave', hex: '#E4D3C3' },
  { name: 'Creme Pérola', hex: '#F5EDE2' },
  { name: 'Pêssego Suave', hex: '#F3D1BE' },
  { name: 'Rosa Claro Pó', hex: '#F2D7D5' },
  { name: 'Champagne', hex: '#D4B89A' },
];

const FEATURED = [
  { name: 'Liz', meta: 'Camisa em linho belga', price: 'R$ 890', tag: 'Novo', shape: 'shirt', gradient: ['#F2D7D5', '#E8C5B4'] },
  { name: 'Olívia', meta: 'Slip dress em cetim de seda', price: 'R$ 1.290', shape: 'dress', gradient: ['#F5EDE2', '#D9C5AE'] },
  { name: 'Margot', meta: 'Blazer oversized · alfaiataria', price: 'R$ 1.890', tag: 'Edição limitada', shape: 'blazer', gradient: ['#F3D1BE', '#D4B89A'] },
  { name: 'Aurora', meta: 'Vestido midi de tricoline', price: 'R$ 990', shape: 'midi', gradient: ['#E4D3C3', '#F2D7D5'] },
];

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
          <h2><em>Peças</em> em destaque</h2>
          <p>
            Uma curadoria enxuta para os dias mais importantes — mesmo que seja uma terça-feira qualquer.
          </p>
        </div>

        <div className="products">
          {FEATURED.map((p, i) => (
            <ProductCard key={p.name} {...p} gradId={`home-${i}`} />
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
            <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">
              <defs>
                <linearGradient id="ed1" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#F5EDE2" />
                  <stop offset="60%" stopColor="#E8C5B4" />
                  <stop offset="100%" stopColor="#D4B89A" />
                </linearGradient>
              </defs>
              <rect width="400" height="500" fill="url(#ed1)" />
              <path
                d="M200 100 C 175 100 165 130 170 160 C 173 180 185 195 195 200 C 205 205 210 215 208 225 C 205 240 195 250 188 270 C 180 295 175 330 178 380 C 180 420 185 460 195 490"
                stroke="#FBF7F2" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity=".9"
              />
              <path
                d="M200 100 C 225 100 235 130 230 160 C 227 180 215 195 205 200 C 195 205 190 215 192 225 C 195 240 205 250 212 270 C 220 295 225 330 222 380 C 220 420 215 460 205 490"
                stroke="#FBF7F2" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity=".9"
              />
              <circle cx="200" cy="85" r="18" fill="none" stroke="#FBF7F2" strokeWidth="1.2" />
            </svg>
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
            <h2><em>O cuidado</em> em cada detalhe.</h2>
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
          <h2><em>A paleta</em> Anwen.</h2>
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
          <h2><em>O universo</em> em movimento.</h2>
        </div>
        <div className="ig-grid">
          {[
            { bg: '#F2D7D5', el: <circle cx="50" cy="40" r="15" fill="#FBF7F2" opacity=".6" /> },
            { bg: '#E8C5B4', el: <path d="M30 80 Q 50 30 70 80" stroke="#FBF7F2" strokeWidth=".7" fill="none" /> },
            { bg: '#F5EDE2', el: <text x="50" y="55" textAnchor="middle" fontFamily="serif" fontStyle="italic" fontSize="14" fill="#6B4F3F">Anwen</text> },
            { bg: '#D4B89A', el: <circle cx="35" cy="35" r="20" fill="none" stroke="#FBF7F2" strokeWidth=".5" /> },
            { bg: '#E4D3C3', el: <path d="M20 20 L 80 80 M80 20 L 20 80" stroke="#FBF7F2" strokeWidth=".3" opacity=".5" /> },
            { bg: '#F3D1BE', el: <path d="M50 20 Q 60 50 50 80 Q 40 50 50 20 Z" fill="#FBF7F2" opacity=".4" /> },
          ].map((t, i) => (
            <figure key={i}>
              <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
                <rect width="100" height="100" fill={t.bg} />
                {t.el}
              </svg>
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
