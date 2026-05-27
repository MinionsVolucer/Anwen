import TransitionLink from '../../components/TransitionLink';

export const metadata = {
  title: 'Termos de Serviço',
  description:
    'Condições de compra, pagamento, entrega, trocas e devoluções aplicáveis aos pedidos realizados na boutique digital Anwen.',
  alternates: { canonical: '/termos-de-servico' },
};

const LAST_UPDATED = '26 de maio de 2026';

export default function TermosDeServicoPage() {
  return (
    <>
      <nav className="legal-breadcrumb container" aria-label="Caminho de navegação">
        <TransitionLink href="/">Início</TransitionLink>
        <span aria-hidden="true">/</span>
        <span>Legal</span>
        <span aria-hidden="true">/</span>
        <span className="is-current">Termos de Serviço</span>
      </nav>

      <article className="legal-doc container">
        <header className="legal-doc-header">
          <span className="eyebrow">Documento legal</span>
          <h1>Termos de Serviço</h1>
          <p className="legal-updated">Última atualização: {LAST_UPDATED}</p>
        </header>

        <p>
          Estes Termos de Serviço regulam a compra de peças Anwen pela nossa boutique digital. Ao
          finalizar um pedido, você declara ter lido e aceito as condições abaixo, bem como os{' '}
          <TransitionLink href="/termos-de-uso">Termos de Uso</TransitionLink> e a{' '}
          <TransitionLink href="/politica-de-privacidade">
            Política de Privacidade
          </TransitionLink>
          .
        </p>

        <h2>1. Quem pode comprar</h2>
        <p>
          Podem comprar pessoas físicas maiores de 18 anos, ou menores devidamente representadas
          por seus responsáveis legais, residentes no território nacional, com dados cadastrais
          verídicos e completos.
        </p>

        <h2>2. Produtos e estoque</h2>
        <p>
          Trabalhamos com coleções enxutas e numerários limitados — algumas peças podem se
          esgotar rapidamente. As imagens são meramente ilustrativas; pequenas variações de cor e
          textura podem ocorrer em virtude da natureza dos tecidos naturais e da calibragem da
          tela do seu dispositivo.
        </p>

        <h2>3. Preços e pagamento</h2>
        <p>
          Os preços são expressos em Reais (R$) e válidos para o território nacional. Aceitamos
          cartão de crédito (parcelado conforme oferta vigente), PIX e boleto bancário, conforme
          a opção apresentada no checkout. A confirmação do pedido ocorre após a aprovação do
          pagamento pelo emissor.
        </p>

        <h2>4. Entrega</h2>
        <ul>
          <li>
            <strong>Prazo:</strong> indicado no checkout conforme o CEP de entrega; o prazo
            começa a contar após a confirmação do pagamento.
          </li>
          <li>
            <strong>Frete:</strong> calculado dinamicamente. Frete cortesia em pedidos acima do
            valor mínimo vigente.
          </li>
          <li>
            <strong>Embalagem:</strong> cada pedido segue em caixa rígida com fita de cetim e
            papel de seda perfumado — parte da experiência Anwen.
          </li>
          <li>
            <strong>Rastreamento:</strong> código enviado por e-mail assim que a peça é
            despachada.
          </li>
        </ul>

        <h2>5. Trocas e devoluções</h2>
        <p>
          De acordo com o Código de Defesa do Consumidor (Art. 49), você tem 7 dias corridos a
          contar do recebimento para exercer o direito de arrependimento, devolvendo a peça em
          perfeito estado, com etiqueta, embalagem original e sem indícios de uso ou perfume.
          Para trocas (tamanho/modelo), oferecemos prazo estendido de 30 dias.
        </p>
        <p>Para solicitar troca ou devolução:</p>
        <ul>
          <li>
            Escreva para{' '}
            <a href="mailto:atendimento@anwen.com.br">atendimento@anwen.com.br</a> informando o
            número do pedido.
          </li>
          <li>Aguarde as instruções e a etiqueta de postagem reversa.</li>
          <li>
            Após a chegada e conferência da peça em nosso atelier, processamos o reembolso (mesmo
            meio de pagamento original) ou a nova remessa em até 7 dias úteis.
          </li>
        </ul>

        <h2>6. Defeitos e garantia</h2>
        <p>
          Cada peça é conferida antes do despacho. Caso identifique algum defeito de fabricação,
          comunique-nos em até 30 dias do recebimento e providenciaremos a troca ou o reembolso
          integral, sem custos adicionais para você.
        </p>

        <h2>7. Cancelamento pela Anwen</h2>
        <p>
          A Anwen pode cancelar pedidos em casos de suspeita de fraude, erro grosseiro de preço
          ou divergência cadastral. Nesses casos, comunicamos imediatamente e procedemos com o
          estorno integral.
        </p>

        <h2>8. Atendimento</h2>
        <p>
          Nosso atendimento é humano e atencioso. Estamos disponíveis de segunda a sexta, das 9h
          às 18h, por:
        </p>
        <ul>
          <li>
            E-mail: <a href="mailto:atendimento@anwen.com.br">atendimento@anwen.com.br</a>
          </li>
          <li>WhatsApp da boutique (indicado no rodapé do site)</li>
          <li>
            Formulário de contato em <TransitionLink href="/contato">/contato</TransitionLink>
          </li>
        </ul>

        <h2>9. Alterações</h2>
        <p>
          Estes Termos podem ser atualizados periodicamente. A versão vigente no momento da sua
          compra prevalece e é a publicada nesta página.
        </p>

        <h2>10. Foro e legislação</h2>
        <p>
          Aplicam-se as leis brasileiras, em especial o Código de Defesa do Consumidor (Lei
          8.078/1990). Para dúvidas ou conflitos, recomendamos primeiro o contato direto com
          nosso atendimento; persistindo a controvérsia, fica eleito o foro do domicílio do
          consumidor.
        </p>
      </article>

      <p className="legal-disclaimer container">
        <strong>Aviso:</strong> este documento é um modelo-base. Recomendamos revisão por um
        advogado antes da publicação em produção.
      </p>
    </>
  );
}
