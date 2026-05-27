import TransitionLink from '../../components/TransitionLink';

export const metadata = {
  title: 'Política de Cookies',
  description:
    'Como a Anwen utiliza cookies para oferecer uma experiência mais íntima, segura e personalizada — e como você pode controlar seu uso.',
  alternates: { canonical: '/politica-de-cookies' },
};

const LAST_UPDATED = '26 de maio de 2026';

export default function PoliticaCookiesPage() {
  return (
    <>
      <nav className="legal-breadcrumb container" aria-label="Caminho de navegação">
        <TransitionLink href="/">Início</TransitionLink>
        <span aria-hidden="true">/</span>
        <span>Legal</span>
        <span aria-hidden="true">/</span>
        <span className="is-current">Política de Cookies</span>
      </nav>

      <article className="legal-doc container">
        <header className="legal-doc-header">
          <span className="eyebrow">Documento legal</span>
          <h1>Política de Cookies</h1>
          <p className="legal-updated">Última atualização: {LAST_UPDATED}</p>
        </header>

        <p>
          Esta página explica o que são cookies, quais utilizamos no site da Anwen, por que os
          utilizamos e como você pode gerenciá-los. Nosso compromisso é com a transparência: você
          decide o que aceitar.
        </p>

        <h2>1. O que são cookies</h2>
        <p>
          Cookies são pequenos arquivos de texto armazenados no seu dispositivo quando você
          visita um site. Eles permitem que o site reconheça seu navegador em visitas futuras e
          guarde informações sobre suas preferências e ações.
        </p>

        <h2>2. Tipos de cookies que usamos</h2>
        <p>Classificamos nossos cookies em quatro categorias:</p>
        <ul>
          <li>
            <strong>Essenciais:</strong> sustentam funções básicas como sessão, sacola de compras
            e checkout. Sem eles o site não funciona. Não exigem consentimento.
          </li>
          <li>
            <strong>Preferências:</strong> lembram suas escolhas (idioma, região, peças
            favoritas) para que você não precise refazê-las a cada visita. Opcionais.
          </li>
          <li>
            <strong>Analíticos:</strong> nos ajudam a entender, de forma agregada, como o site é
            navegado — para refinar a curadoria e a experiência. Opcionais.
          </li>
          <li>
            <strong>Marketing:</strong> permitem mostrar comunicações relevantes da Anwen em
            outros sites e medir a performance de campanhas. Opcionais.
          </li>
        </ul>

        <h2>3. Cookies de terceiros</h2>
        <p>
          Alguns parceiros podem instalar cookies por meio do nosso site (provedores de
          analytics, gateways de pagamento, redes sociais). Cada um possui sua própria política
          de privacidade, e o uso desses cookies é regido pelas regras do respectivo terceiro.
        </p>

        <h2>4. Como gerenciar seus cookies</h2>
        <p>Você pode revisar e ajustar suas preferências a qualquer momento de duas formas:</p>
        <ul>
          <li>
            <strong>Pelo aviso na primeira visita:</strong> ao acessar o site pela primeira vez,
            apresentamos uma janela onde você escolhe quais categorias aceitar.
          </li>
          <li>
            <strong>Pelo navegador:</strong> as configurações do seu navegador permitem
            visualizar, bloquear ou apagar cookies. Lembre-se de que bloquear cookies essenciais
            pode impedir o funcionamento de partes do site (como a finalização de uma compra).
          </li>
        </ul>
        <p>
          Para redefinir o consentimento aqui no site, basta limpar os cookies do domínio anwen
          ou clicar no botão de gerenciamento de preferências, disponível no rodapé.
        </p>

        <h2>5. Vínculo com a Política de Privacidade</h2>
        <p>
          O uso de cookies que envolva dados pessoais segue, integralmente, nossa{' '}
          <TransitionLink href="/politica-de-privacidade">Política de Privacidade</TransitionLink>
          . Recomendamos a leitura de ambos os documentos em conjunto.
        </p>

        <h2>6. Alterações desta política</h2>
        <p>
          Esta política pode ser revisada periodicamente para refletir mudanças tecnológicas ou
          legais. A data de última atualização indica a versão vigente.
        </p>

        <h2>7. Contato</h2>
        <p>
          Dúvidas sobre cookies? Escreva para{' '}
          <a href="mailto:privacidade@anwen.com.br">privacidade@anwen.com.br</a>.
        </p>
      </article>

      <p className="legal-disclaimer container">
        <strong>Aviso:</strong> este texto é um modelo-base. Para o seu negócio, recomendamos
        revisão jurídica antes da publicação em produção.
      </p>
    </>
  );
}
