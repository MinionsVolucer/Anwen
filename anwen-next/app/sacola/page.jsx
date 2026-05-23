import BagClient from './BagClient';

export const metadata = {
  title: 'Sua sacola · Anwen',
  description: 'Sua sacola Anwen — peças selecionadas em tecidos nobres.',
};

export default function SacolaPage() {
  return (
    <section className="bag-page container">
      <div
        className="page-header"
        style={{
          paddingTop: '1rem',
          paddingBottom: '1rem',
          background: 'transparent',
          textAlign: 'left',
        }}
      >
        <span className="eyebrow">Pedido</span>
        <h1 style={{ fontSize: 'clamp(2.4rem,5vw,3.4rem)', marginTop: '.6rem' }}>
          <em>Sua sacola.</em>
        </h1>
      </div>

      <BagClient />
    </section>
  );
}
