import ContactForm from '../components/ContactForm';
import FAQ from '../components/FAQ';
import NewsletterForm from '../components/NewsletterForm';

export const metadata = {
  title: 'Contato · Anwen',
  description: 'Fale com a Anwen — atendimento humano, consultoria de estilo e suporte para sua compra.',
};

export default function ContatoPage() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Atendimento</span>
          <h1>
            <em>Falar é</em> também um gesto.
          </h1>
          <p>
            Estamos por aqui para responder, sugerir, ajustar — com o cuidado que toda boa conversa
            merece.
          </p>
        </div>
      </section>

      <section className="section container">
        <div className="contact-grid">
          <div className="contact-info">
            <span className="eyebrow">Como podemos ajudar</span>
            <h2 style={{ marginTop: '1rem' }}>
              <em>Escreva</em> com tempo.
            </h2>
            <p>
              Respondemos em até 24 horas em dias úteis. Para dúvidas urgentes sobre pedido, prefira
              o WhatsApp.
            </p>

            <div className="contact-block">
              <span className="eyebrow">Atendimento por e-mail</span>
              <a href="mailto:atendimento@anwen.com.br">atendimento@anwen.com.br</a>
            </div>

            <div className="contact-block">
              <span className="eyebrow">WhatsApp Atelier</span>
              <a href="https://wa.me/5511999999999">+55 (11) 99999-9999</a>
              <span
                style={{
                  fontSize: '.9rem',
                  color: 'var(--marrom-suave)',
                  fontFamily: 'var(--font-body)',
                }}
              >
                Seg. a sex. · 10h às 18h
              </span>
            </div>

            <div className="contact-block">
              <span className="eyebrow">Consultoria de estilo</span>
              <span>Agendamentos exclusivos para clientes da lista íntima.</span>
            </div>

            <div className="contact-block">
              <span className="eyebrow">Imprensa & parcerias</span>
              <a href="mailto:press@anwen.com.br">press@anwen.com.br</a>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>

      <section className="section" style={{ background: 'var(--creme-perola)' }}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Perguntas frequentes</span>
            <h2>
              <em>O que</em> você quer saber.
            </h2>
          </div>
          <FAQ />
        </div>
      </section>

      <section className="section newsletter">
        <div className="container">
          <span className="eyebrow">Lista íntima Anwen</span>
          <h2 style={{ marginTop: '1rem' }}>
            <em>Pequenos gestos.</em>
          </h2>
          <p>Receba antes de todo mundo — prévias, convites e nossas cartas mensais.</p>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
