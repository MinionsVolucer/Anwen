import TransitionLink from '../../components/TransitionLink';

export const metadata = {
  title: 'Política de Privacidade',
  description:
    'Como a Anwen coleta, trata e protege seus dados pessoais — em conformidade com a LGPD (Lei 13.709/2018).',
  alternates: { canonical: '/politica-de-privacidade' },
};

const LAST_UPDATED = '26 de maio de 2026';

export default function PoliticaPrivacidadePage() {
  return (
    <>
      <nav className="legal-breadcrumb container" aria-label="Caminho de navegação">
        <TransitionLink href="/">Início</TransitionLink>
        <span aria-hidden="true">/</span>
        <span>Legal</span>
        <span aria-hidden="true">/</span>
        <span className="is-current">Política de Privacidade</span>
      </nav>

      <article className="legal-doc container">
        <header className="legal-doc-header">
          <span className="eyebrow">Documento legal</span>
          <h1>Política de Privacidade</h1>
          <p className="legal-updated">Última atualização: {LAST_UPDATED}</p>
        </header>

        <p>
          Na Anwen, acreditamos que cuidar de você vai além das peças que vestimos em sua pele —
          inclui também o cuidado com os dados que você confia à marca. Este documento explica, em
          linguagem clara, como coletamos, usamos e protegemos suas informações pessoais, em
          conformidade com a Lei Geral de Proteção de Dados (Lei 13.709/2018).
        </p>

        <h2>1. Quem somos</h2>
        <p>
          A Anwen Atelier (“Anwen”, “nós”) é a controladora dos dados pessoais tratados por meio
          deste site e dos canais relacionados (e-mail, WhatsApp e atendimento). Para falar com
          nossa equipe de privacidade, escreva para{' '}
          <a href="mailto:privacidade@anwen.com.br">privacidade@anwen.com.br</a>.
        </p>

        <h2>2. Quais dados coletamos</h2>
        <p>Coletamos apenas o necessário para oferecer uma experiência íntima e segura:</p>
        <ul>
          <li>
            <strong>Dados de cadastro:</strong> nome, e-mail, telefone, CPF e endereço de entrega.
          </li>
          <li>
            <strong>Dados de pedido:</strong> peças adquiridas, tamanho, histórico de compras e
            preferências de estilo informadas.
          </li>
          <li>
            <strong>Dados de pagamento:</strong> processados diretamente pelos nossos parceiros
            certificados (PCI-DSS) — não armazenamos números completos de cartão em nossos
            servidores.
          </li>
          <li>
            <strong>Dados de navegação:</strong> endereço IP, tipo de dispositivo, páginas
            visitadas e cookies (ver{' '}
            <TransitionLink href="/politica-de-cookies">Política de Cookies</TransitionLink>).
          </li>
          <li>
            <strong>Comunicação:</strong> mensagens trocadas por e-mail, WhatsApp e formulários.
          </li>
        </ul>

        <h2>3. Por que tratamos seus dados</h2>
        <p>Cada dado tem uma finalidade específica e uma base legal correspondente:</p>
        <ul>
          <li>
            <strong>Execução do contrato:</strong> processar pedidos, emitir nota fiscal,
            organizar entregas e atender trocas e devoluções.
          </li>
          <li>
            <strong>Obrigação legal:</strong> emitir documentos fiscais e cumprir prazos de guarda
            exigidos pela legislação tributária.
          </li>
          <li>
            <strong>Legítimo interesse:</strong> prevenir fraudes, melhorar a navegação e
            personalizar a curadoria — sempre respeitando seus direitos.
          </li>
          <li>
            <strong>Consentimento:</strong> envio da carta mensal e da lista íntima — você pode
            sair quando quiser.
          </li>
        </ul>

        <h2>4. Com quem compartilhamos</h2>
        <p>
          Compartilhamos seus dados apenas com parceiros estritamente necessários para entregar
          sua experiência Anwen, e sempre sob contrato de confidencialidade:
        </p>
        <ul>
          <li>Gateways de pagamento e antifraude.</li>
          <li>Transportadoras e operadores logísticos.</li>
          <li>Plataformas de e-mail marketing e atendimento (somente se você optou).</li>
          <li>Autoridades públicas, quando exigido por lei.</li>
        </ul>
        <p>Não vendemos seus dados. Em nenhuma hipótese.</p>

        <h2>5. Por quanto tempo guardamos</h2>
        <p>
          Mantemos seus dados pelo tempo necessário para cumprir as finalidades acima ou pelos
          prazos legais aplicáveis (ex.: notas fiscais por 5 anos). Após esse período, os dados
          são anonimizados ou descartados de forma segura.
        </p>

        <h2>6. Seus direitos como titular</h2>
        <p>A LGPD garante a você, a qualquer momento:</p>
        <ul>
          <li>Confirmação da existência de tratamento.</li>
          <li>Acesso aos seus dados.</li>
          <li>Correção de dados incompletos, inexatos ou desatualizados.</li>
          <li>Anonimização, bloqueio ou eliminação de dados desnecessários.</li>
          <li>Portabilidade para outro fornecedor.</li>
          <li>Revogação do consentimento.</li>
          <li>Informação sobre as entidades com quem compartilhamos seus dados.</li>
        </ul>
        <p>
          Para exercer qualquer um desses direitos, escreva para{' '}
          <a href="mailto:privacidade@anwen.com.br">privacidade@anwen.com.br</a>. Respondemos em
          até 15 dias.
        </p>

        <h2>7. Segurança</h2>
        <p>
          Adotamos medidas técnicas e organizacionais para proteger seus dados: criptografia em
          trânsito (HTTPS), controle de acesso, monitoramento contínuo e treinamento da equipe.
          Ainda assim, nenhum sistema é totalmente imune — em caso de incidente que possa gerar
          risco aos titulares, comunicaremos você e a Autoridade Nacional de Proteção de Dados
          (ANPD).
        </p>

        <h2>8. Crianças e adolescentes</h2>
        <p>
          O site da Anwen é destinado a maiores de 18 anos. Não coletamos intencionalmente dados
          de menores. Se você é responsável e identificou esse tipo de coleta, entre em contato
          para que possamos excluí-los.
        </p>

        <h2>9. Alterações desta política</h2>
        <p>
          Esta política pode ser atualizada periodicamente. Sempre que houver mudanças
          relevantes, comunicaremos com destaque no site e, quando aplicável, por e-mail. A data
          de “última atualização” no topo desta página sempre indicará a versão vigente.
        </p>

        <h2>10. Contato e encarregado (DPO)</h2>
        <p>
          Encarregado pelo Tratamento de Dados Pessoais (DPO) da Anwen:{' '}
          <a href="mailto:dpo@anwen.com.br">dpo@anwen.com.br</a>.
        </p>
      </article>

      <p className="legal-disclaimer container">
        <strong>Aviso:</strong> este texto é um modelo-base elaborado em conformidade com a LGPD.
        Para o seu negócio específico, recomendamos a revisão por um profissional jurídico antes
        da publicação em produção.
      </p>
    </>
  );
}
