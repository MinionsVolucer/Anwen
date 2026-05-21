import TransitionLink from '../components/TransitionLink';

export const metadata = {
  title: 'Sobre · Anwen',
  description:
    'A essência da Anwen — uma marca de moda feminina premium que celebra a delicadeza moderna e o romantismo contemporâneo.',
};

const VALUES = [
  ['Feminilidade consciente', 'Celebrar a mulher em sua versão mais autêntica.'],
  ['Sofisticação acessível', 'Luxo que se vive, não que se exibe.'],
  ['Qualidade obsessiva', 'Cada peça pensada para durar décadas, não estações.'],
  ['Beleza atemporal', 'Design que resiste às tendências passageiras.'],
];

const DIFFS = [
  ['Curadoria enxuta', 'Duas coleções por ano. Cápsulas atemporais que voltam sazonalmente. Anti-fast-fashion por princípio.'],
  ['Embalagem-experiência', 'Caixa rígida, fita de cetim, papel de seda perfumado. Cada entrega é desenhada para ser fotografada e relembrada.'],
  ['Assinatura olfativa', 'Fragrância exclusiva nas peças e embalagens — notas de peônia, madeiras claras e baunilha. Você reconhece Anwen de olhos fechados.'],
  ['Tecidos rastreáveis', 'Origem e composição de cada peça transparentes. Seda pura, linho belga, algodão pima.'],
  ['Atendimento humano', 'Consultora de estilo via WhatsApp para clientes recorrentes. Cartão manuscrito em cada pedido com seu nome.'],
  ['Modelagem honesta', 'Testada em quatro corpos diferentes antes de aprovar. Caimento que respeita você — não o contrário.'],
  ['Estética coerente', 'Do site ao bilhete dentro da caixa, cada ponto de contato segue a mesma assinatura visual e tonal.'],
  ['Comunidade íntima', '#MulheresAnwen — programa de fidelização com prévias, eventos íntimos e pequenos brindes anuais.'],
];

export default function SobrePage() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">A essência</span>
          <h1>
            <em>Quietly</em> feminine.
          </h1>
          <p>
            Uma marca de moda feminina premium que celebra o romantismo moderno através de peças
            minimalistas, tecidos nobres e uma estética profundamente feminina.
          </p>
        </div>
      </section>

      <section className="section container">
        <div className="editorial">
          <div className="editorial-img">
            <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">
              <defs>
                <linearGradient id="o1" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#F2D7D5" />
                  <stop offset="100%" stopColor="#E8C5B4" />
                </linearGradient>
              </defs>
              <rect width="400" height="500" fill="url(#o1)" />
              <path
                d="M150 50 Q 200 150 250 250 Q 280 350 250 460"
                stroke="#FBF7F2" strokeWidth="1.2" fill="none" opacity=".7"
              />
              {[120, 170, 220, 270, 320, 380].map((y, i) => (
                <ellipse
                  key={y}
                  cx={180 + (i % 2 ? 20 : 30) + i * 12}
                  cy={y}
                  rx="15"
                  ry="6"
                  fill="#FBF7F2"
                  opacity=".6"
                  transform={`rotate(${i % 2 ? 30 : -30} ${180 + (i % 2 ? 20 : 30) + i * 12} ${y})`}
                />
              ))}
            </svg>
          </div>
          <div className="editorial-text">
            <span className="eyebrow">A origem do nome</span>
            <h2>
              <em>Anwen.</em>
            </h2>
            <p>
              De origem galesa, o nome significa <em>“muito formosa”</em> — uma homenagem silenciosa
              à beleza natural e ao poder sutil da mulher moderna. Não é a beleza que se exibe, mas
              a que se reconhece.
            </p>
            <p>
              Nossa marca nasce dessa ideia: a de que verdadeira sofisticação não precisa de
              adjetivos. Ela está no caimento perfeito de um tecido, na costura impecável, no toque
              suave contra a pele — nos detalhes que apenas quem veste percebe.
            </p>
          </div>
        </div>
      </section>

      <section className="section values">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Missão</span>
            <h2>
              <em>O que nos move.</em>
            </h2>
            <p>
              Vestir mulheres reais com peças que traduzem leveza, sofisticação e autoconfiança —
              transformando o ato de se vestir em um pequeno ritual de autocuidado.
            </p>
          </div>
          <div className="values-grid">
            {VALUES.map(([title, desc]) => (
              <div className="value" key={title}>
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

      <section className="story-quote">
        <blockquote>
          <em>
            “Vestir-se de Anwen é como receber um abraço de seda. É a sensação de estar pronta para
            o seu dia mais importante — mesmo que seja uma terça-feira qualquer.”
          </em>
        </blockquote>
        <cite>— manifesto Anwen</cite>
      </section>

      <section className="section container">
        <div className="editorial editorial--reverse">
          <div className="editorial-img">
            <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">
              <defs>
                <linearGradient id="o2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F5EDE2" />
                  <stop offset="100%" stopColor="#D4B89A" />
                </linearGradient>
              </defs>
              <rect width="400" height="500" fill="url(#o2)" />
              <path
                d="M50 100 Q 200 50 350 120 Q 320 250 350 400 Q 200 360 50 400 Q 80 250 50 100 Z"
                fill="#FBF7F2" opacity=".35"
              />
              <path
                d="M100 150 Q 200 130 300 170 M120 220 Q 200 200 290 240 M130 290 Q 200 270 285 310"
                stroke="#FBF7F2" strokeWidth=".5" fill="none" opacity=".5"
              />
            </svg>
          </div>
          <div className="editorial-text">
            <span className="eyebrow">Nosso processo</span>
            <h2>
              <em>Lento.</em>
              <br />
              Por escolha.
            </h2>
            <p>
              Trabalhamos com coleções enxutas, lançadas duas vezes por ano. Cada peça nasce de
              meses de pesquisa de tecido, modelagem em quatro corpos diferentes e refinos até que o
              caimento esteja exatamente como deve estar.
            </p>
            <p>
              Acreditamos que comprar menos e melhor é o verdadeiro luxo da moda contemporânea. Por
              isso desenhamos peças que conversam entre si — para que cada item no seu guarda-roupa
              tenha propósito.
            </p>
            <TransitionLink href="/colecao" className="btn">
              Ver coleção
            </TransitionLink>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--branco-perolado)' }}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Nossos diferenciais</span>
            <h2>
              <em>Pequenos gestos.</em>
              <br />
              Grande cuidado.
            </h2>
          </div>

          <div className="diffs-grid">
            {DIFFS.map(([title, desc]) => (
              <div className="diff-card" key={title}>
                <h3 className="italic">{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section manifesto">
        <div className="container">
          <span className="eyebrow">Posicionamento</span>
          <p className="manifesto-quote" style={{ marginTop: '2rem' }}>
            <em>
              “Para a mulher que entendeu que o luxo verdadeiro não chama atenção — ele chama você
              de volta para si mesma.”
            </em>
          </p>
          <span className="manifesto-author">— Anwen</span>
        </div>
      </section>

      <section className="section container" style={{ textAlign: 'center' }}>
        <h2 style={{ marginBottom: '1.5rem' }}>
          <em>Junte-se</em> ao universo Anwen.
        </h2>
        <p
          style={{
            margin: '0 auto 2.5rem',
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontSize: '1.2rem',
            color: 'var(--marrom-suave)',
          }}
        >
          Receba primeiro as prévias de coleção, convites íntimos e nossas cartas mensais.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="/#newsletter" className="btn btn--solid">
            Entrar na lista íntima
          </a>
          <TransitionLink href="/contato" className="btn">
            Falar com a gente
          </TransitionLink>
        </div>
      </section>
    </>
  );
}
