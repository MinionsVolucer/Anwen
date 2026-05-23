import CheckoutClient from './CheckoutClient';

export const metadata = {
  title: 'Finalizar pedido · Anwen',
  description: 'Finalize seu pedido Anwen com cuidado.',
};

export default function CheckoutPage() {
  return (
    <section className="checkout container">
      <div style={{ paddingTop: '1rem', paddingBottom: '1rem' }}>
        <span className="eyebrow">Finalizar pedido</span>
        <h1 style={{ fontSize: 'clamp(2.4rem,5vw,3.4rem)', marginTop: '.6rem' }}>
          <em>Quase pronto.</em>
        </h1>
      </div>

      <CheckoutClient />
    </section>
  );
}
