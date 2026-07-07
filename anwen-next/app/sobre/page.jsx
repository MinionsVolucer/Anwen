import TransitionLink from '../components/TransitionLink';

export const metadata = {
  title: 'Sobre · Anwen',
  description:
    'A essência da Anwen — uma marca de moda feminina premium que celebra a delicadeza moderna, o romantismo contemporâneo e a beleza que se reconhece em silêncio.',
  alternates: { canonical: '/sobre' },
};

const STATS = [
  { value: 'GAL', label: 'Origem do nome' },
  { value: '02', label: 'Coleções por ano' },
  { value: '04', label: 'Corpos de prova por peça' },
  { value: '100%', label: 'Tecidos rastreáveis' },
];

const VALORES = [
  {
    title: 'Feminilidade consciente',
    desc: 'Celebrar a mulher em sua versão mais autêntica — sem performance, sem ruído.',
  },
  {
    title: 'Sofisticação acessível',
    desc: 'Luxo que se vive, não que se exibe. Um sussurro, nunca um anúncio.',
  },
  {
    title: 'Qualidade obsessiva',
    desc: 'Cada peça pensada para durar décadas, não estações. Anti-fast-fashion por princípio.',
  },
  {
    title: 'Beleza atemporal',
    desc: 'Design que resiste às tendências passageiras. Sai do guarda-roupa em dez anos do mesmo jeito que entrou.',
  },
];

const DIFERENCIAIS = [
  {
    title: 'Curadoria enxuta',
    desc: 'Duas coleções por ano. Cápsulas atemporais que voltam sazonalmente.',
  },
  {
    title: 'Embalagem-experiência',
    desc: 'Caixa rígida, fita de cetim, papel de seda perfumado. Cada entrega é um pequeno ritual.',
  },
  {
    title: 'Assinatura olfativa',
    desc: 'Fragrância exclusiva nas peças e embalagens — peônia, madeiras claras, baunilha.',
  },
  {
    title: 'Tecidos rastreáveis',
    desc: 'Origem e composição transparentes. Seda pura, linho belga, algodão pima.',
  },
  {
    title: 'Atendimento humano',
    desc: 'Consultora de estilo via WhatsApp para clientes recorrentes. Cartão manuscrito em cada pedido.',
  },
  {
    title: 'Modelagem honesta',
    desc: 'Testada em quatro corpos diferentes antes de aprovar. Caimento que respeita você.',
  },
  {
    title: 'Estética coerente',
    desc: 'Do site ao bilhete dentro da caixa — mesma assinatura visual e tonal em cada ponto.',
  },
  {
    title: 'Comunidade íntima',
    desc: '#MulheresAnwen — prévias, eventos íntimos e brindes anuais para quem fica.',
  },
];

const PROCESSO = [
  {
    title: 'Pesquisa de tecido',
    desc: 'Meses estudando origens, composições e caimentos antes de qualquer corte.',
  },
  {
    title: 'Modelagem em prova',
    desc: 'Cada peça é testada em quatro corpos distintos. Ajustamos até que o caimento esteja exatamente onde deve estar.',
  },
  {
    title: 'Produção em pequenos lotes',
    desc: 'Numerários limitados, controle de qualidade peça por peça, sem pressa.',
  },
  {
    title: 'Embalagem com cuidado',
    desc: 'Cada item embalado à mão, com cartão manuscrito e o ritual olfativo da casa.',
  },
];

export default function SobrePage() {
  return (
    <div className="atelier-page">
      <nav className="legal-breadcrumb container" aria-label="Caminho de navegação">
        <TransitionLink href="/">Início</TransitionLink>
        <span aria-hidden="true">/</span>
        <span>Anwen</span>
        <span aria-hidden="true">/</span>
        <span className="is-current">Sobre nós</span>
      </nav>

      <header className="legal-hero">
        <div className="container">
          <span className="eyebrow">Sobre · A essência da marca</span>
          <h1>
            A beleza que se <em>reconhece</em> — não a que se exibe.
          </h1>
          <p className="legal-hero-sub">
            Anwen é uma marca de moda feminina premium que celebra o romantismo moderno por meio
            de peças minimalistas, tecidos nobres e uma estética profundamente feminina. Vestir-se
            de feminilidade, em silêncio.
          </p>
          <div className="legal-hero-actions">
            <TransitionLink href="/colecao" className="btn btn--solid">
              Ver coleção atual →
            </TransitionLink>
            <TransitionLink href="/contato" className="btn">
              Falar com a gente
            </TransitionLink>
          </div>
        </div>
      </header>

      <section className="legal-stats">
        <div className="container">
          <ul className="legal-stats-grid">
            {STATS.map((s) => (
              <li key={s.label}>
                <span className="legal-stat-value">{s.value}</span>
                <span className="legal-stat-label">{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="legal-section container" id="identidade">
        <div className="legal-section-head">
          <span className="eyebrow">01 · Identidade</span>
          <h2 className="italic">A origem do nome.</h2>
        </div>
        <div className="legal-section-body">
          <p className="legal-lead">
            <em>Anwen.</em> De origem galesa, o nome significa “muito formosa” — uma homenagem
            silenciosa à beleza natural e ao poder sutil da mulher moderna.
          </p>
          <p>
            Não é a beleza que se exibe, mas a que se reconhece. Nossa marca nasce dessa ideia:
            verdadeira sofisticação não precisa de adjetivos. Ela está no caimento perfeito de um
            tecido, na costura impecável, no toque suave contra a pele — nos detalhes que apenas
            quem veste percebe.
          </p>
        </div>
      </section>

      <section className="legal-section container" id="missao">
        <div className="legal-section-head">
          <span className="eyebrow">02 · Missão</span>
          <h2 className="italic">O que nos move.</h2>
          <p>
            Vestir mulheres reais com peças que traduzem leveza, sofisticação e autoconfiança —
            transformando o ato de se vestir em um pequeno ritual de autocuidado.
          </p>
        </div>
        <div className="legal-cards">
          {VALORES.map((v) => (
            <article className="legal-card" key={v.title}>
              <h3 className="italic">{v.title}</h3>
              <p>{v.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="legal-section container" id="processo">
        <div className="legal-section-head">
          <span className="eyebrow">03 · Processo</span>
          <h2 className="italic">Lento, por escolha.</h2>
          <p>
            Trabalhamos com coleções enxutas, lançadas duas vezes por ano. Comprar menos e melhor
            é o verdadeiro luxo da moda contemporânea.
          </p>
        </div>
        <ol className="legal-numbered">
          {PROCESSO.map((step, i) => (
            <li key={step.title}>
              <span className="legal-numbered-index">{String(i + 1).padStart(2, '0')}</span>
              <div className="legal-numbered-text">
                <strong>{step.title}</strong>
                <span>{step.desc}</span>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="legal-section container" id="diferenciais">
        <div className="legal-section-head">
          <span className="eyebrow">04 · Diferenciais</span>
          <h2 className="italic">Pequenos gestos, grande cuidado.</h2>
          <p>Oito sinais discretos do que torna uma peça Anwen — Anwen.</p>
        </div>
        <div className="legal-cards">
          {DIFERENCIAIS.map((d) => (
            <article className="legal-card" key={d.title}>
              <h3 className="italic">{d.title}</h3>
              <p>{d.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="legal-section container" id="manifesto">
        <div className="legal-section-head">
          <span className="eyebrow">05 · Posicionamento</span>
          <h2 className="italic">Para quem é a Anwen.</h2>
        </div>
        <div className="legal-section-body">
          <p className="legal-highlight">
            <em>
              “Para a mulher que entendeu que o luxo verdadeiro não chama atenção — ele chama
              você de volta para si mesma.”
            </em>
          </p>
          <p>
            Acreditamos que o ato de se vestir pode ser um gesto de cuidado consigo mesma. Por
            isso desenhamos peças que conversam entre si — para que cada item no seu guarda-roupa
            tenha propósito, presença e permanência.
          </p>
        </div>
      </section>

      <section className="legal-cta">
        <div className="container legal-cta-inner">
          <div>
            <span className="eyebrow">Universo Anwen</span>
            <h2 className="italic">Junte-se à nossa lista íntima.</h2>
          </div>
          <div className="legal-cta-actions">
            <a href="/#newsletter" className="btn btn--solid">
              Entrar na lista íntima →
            </a>
            <TransitionLink href="/contato" className="btn">
              Falar com a gente
            </TransitionLink>
          </div>
        </div>
      </section>
    </div>
  );
}
