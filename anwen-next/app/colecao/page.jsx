import CollectionGrid from '../components/CollectionGrid';

export const metadata = {
  title: 'Coleção · Anwen',
  description:
    'Coleção Anwen — vestidos, conjuntos, alfaiataria feminina e peças minimalistas em tecidos nobres.',
};

export default function ColecaoPage() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Outono · Coleção 2026</span>
          <h1>
            <em>Pequenos rituais.</em>
            <br />
            Grandes encontros.
          </h1>
          <p>
            Uma curadoria de peças atemporais — vestidos, alfaiataria e essenciais em tecidos nobres,
            para mulheres que dispensam o óbvio.
          </p>
        </div>
      </section>

      <CollectionGrid />

      <section className="section manifesto">
        <div className="container">
          <p className="manifesto-quote">“Discrição é o novo statement.”</p>
          <span className="manifesto-author">— Anwen Atelier</span>
        </div>
      </section>
    </>
  );
}
