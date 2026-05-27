import TransitionLink from '../../components/TransitionLink';

export const metadata = {
  title: 'Termos de Uso',
  description:
    'Regras de utilização do site da Anwen — direitos, deveres e responsabilidades de quem navega pela nossa boutique digital.',
  alternates: { canonical: '/termos-de-uso' },
};

const LAST_UPDATED = '26 de maio de 2026';

export default function TermosDeUsoPage() {
  return (
    <>
      <nav className="legal-breadcrumb container" aria-label="Caminho de navegação">
        <TransitionLink href="/">Início</TransitionLink>
        <span aria-hidden="true">/</span>
        <span>Legal</span>
        <span aria-hidden="true">/</span>
        <span className="is-current">Termos de Uso</span>
      </nav>

      <article className="legal-doc container">
        <header className="legal-doc-header">
          <span className="eyebrow">Documento legal</span>
          <h1>Termos de Uso</h1>
          <p className="legal-updated">Última atualização: {LAST_UPDATED}</p>
        </header>

        <p>
          Estes Termos de Uso regem a sua navegação e interação com o site da Anwen. Ao acessar
          ou utilizar nossas páginas, você concorda com as condições abaixo. Leia com calma — se
          algo não fizer sentido, escreva para{' '}
          <a href="mailto:contato@anwen.com.br">contato@anwen.com.br</a>.
        </p>

        <h2>1. Aceitação</h2>
        <p>
          O uso do site implica aceitação integral destes Termos e da{' '}
          <TransitionLink href="/politica-de-privacidade">
            Política de Privacidade
          </TransitionLink>
          . Se você não concorda, por favor, não utilize o site.
        </p>

        <h2>2. Uso permitido</h2>
        <p>O site é fornecido para uso pessoal, não comercial. Você concorda em:</p>
        <ul>
          <li>Fornecer informações verdadeiras quando solicitado.</li>
          <li>Não tentar acessar áreas restritas ou contornar mecanismos de segurança.</li>
          <li>
            Não utilizar o site para fins ilícitos, abusivos ou que violem direitos de terceiros.
          </li>
          <li>Respeitar os direitos de propriedade intelectual da Anwen e de seus parceiros.</li>
        </ul>

        <h2>3. Conta de usuário</h2>
        <p>
          Caso você crie uma conta, é responsável pela confidencialidade das suas credenciais e
          por todas as atividades realizadas a partir dela. Avise-nos imediatamente se suspeitar
          de uso não autorizado.
        </p>

        <h2>4. Propriedade intelectual</h2>
        <p>
          Todo o conteúdo do site — textos, imagens, fotografias, identidade visual, ilustrações,
          fontes, código-fonte, marca, layouts e curadoria — é de propriedade da Anwen ou
          licenciado a ela. É proibida a reprodução, distribuição ou modificação sem autorização
          prévia, exceto quando expressamente permitido em lei.
        </p>

        <h2>5. Conteúdo do usuário</h2>
        <p>
          Ao enviar comentários, mensagens ou imagens à Anwen, você declara ser o titular dos
          direitos sobre esse conteúdo e concede à marca licença não exclusiva para utilizá-lo em
          comunicações, mediante crédito quando aplicável.
        </p>

        <h2>6. Disponibilidade</h2>
        <p>
          Trabalhamos para manter o site disponível 24/7, mas pode haver indisponibilidade
          ocasional por manutenção, falhas técnicas ou eventos fora do nosso controle. Nesses
          casos, faremos o possível para restabelecer o acesso o quanto antes.
        </p>

        <h2>7. Links externos</h2>
        <p>
          O site pode conter links para páginas de terceiros. A Anwen não se responsabiliza pelo
          conteúdo, pelas práticas de privacidade ou pela segurança desses sites externos.
        </p>

        <h2>8. Limitação de responsabilidade</h2>
        <p>
          Na máxima extensão permitida em lei, a Anwen não se responsabiliza por danos indiretos,
          lucros cessantes ou perdas decorrentes do uso ou da impossibilidade de uso do site. As
          obrigações relativas a compras seguem o{' '}
          <TransitionLink href="/termos-de-servico">Termos de Serviço</TransitionLink> e o Código
          de Defesa do Consumidor.
        </p>

        <h2>9. Alterações</h2>
        <p>
          Podemos alterar estes Termos a qualquer momento. A versão vigente é sempre a publicada
          aqui, com a data de “última atualização” indicada no topo desta página.
        </p>

        <h2>10. Foro e legislação aplicável</h2>
        <p>
          Estes Termos são regidos pelas leis da República Federativa do Brasil. Eventuais
          litígios serão resolvidos no foro da Comarca da sede da Anwen, salvo disposição legal
          em contrário aplicável a relações de consumo.
        </p>
      </article>

      <p className="legal-disclaimer container">
        <strong>Aviso:</strong> este documento é um modelo-base. Recomendamos revisão por um
        advogado antes da publicação em produção.
      </p>
    </>
  );
}
