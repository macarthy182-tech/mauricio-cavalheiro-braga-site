import React from 'react';
import { SEO } from '../components/SEO';
import './styles.css';

interface PolicyProps {
  type: 'privacy' | 'terms' | 'cookies' | 'lgpd-channel';
}

export const Policies: React.FC<PolicyProps> = ({ type }) => {

  const renderContent = () => {
    switch (type) {
      case 'privacy':
        return (
          <>
            <SEO 
              title="Política de Privacidade | Dr. Maurício Cavalheiro Braga"
              description="Política de Privacidade e Proteção de Dados Pessoais do escritório de advocacia Dr. Maurício Cavalheiro Braga, sob a égide da LGPD."
            />
            <h2 className="section-title">Política de Privacidade</h2>
            <p style={{ marginTop: '20px' }}>
              Esta Política de Privacidade estabelece as diretrizes de tratamento de dados pessoais no âmbito do site institucional do <strong>Dr. Maurício Cavalheiro Braga (OAB/RS 83.019)</strong>, em estrita observância à Lei Geral de Proteção de Dados Pessoais (LGPD - Lei nº 13.709/2018) e ao Código de Ética e Disciplina da OAB.
            </p>
            <h3>1. Coleta Mínima de Dados</h3>
            <p>
              Em respeito ao princípio da minimização, coletamos apenas os dados estritamente necessários para viabilizar o retorno de mensagens enviadas voluntariamente por meio de nossos formulários de contato (nome, e-mail, telefone/WhatsApp e o teor genérico da mensagem). Não coletamos dados de geolocalização ou de navegação pessoal com finalidade comercial.
            </p>
            <h3>2. Finalidade do Tratamento</h3>
            <p>
              Todos os dados pessoais fornecidos pelos usuários do site possuem como finalidade exclusiva o atendimento de solicitações preliminares de informações jurídicas ou agendamento de consultas. Os dados não serão cedidos, vendidos, compartilhados ou utilizados para envio de mala direta ou qualquer publicidade não solicitada (spam).
            </p>
            <h3>3. Armazenamento e Criptografia</h3>
            <p>
              Os dados coletados são transmitidos de forma segura e armazenados em servidores criptografados e confiáveis (plataforma Firebase). Adotamos rígidos controles de acesso administrativo, de modo que apenas o advogado e pessoas autorizadas do escritório possuem acesso restrito aos dados dos formulários.
            </p>
            <h3>4. Direitos do Titular</h3>
            <p>
              Nos termos do Artigo 18 da LGPD, o titular de dados possui o direito de confirmar a existência de dados em nosso sistema, retificá-los ou solicitar sua exclusão permanente. O titular pode fazer essa requisição a qualquer momento por meio do nosso <a href="/contato" style={{ color: 'var(--theme-accent)', textDecoration: 'underline' }}>Canal LGPD</a> na aba correspondente na página de contato.
            </p>
          </>
        );

      case 'terms':
        return (
          <>
            <SEO 
              title="Termos de Uso do Site | Dr. Maurício Cavalheiro Braga"
              description="Termos e condições gerais de uso das informações veiculadas no site institucional do Dr. Maurício Cavalheiro Braga."
            />
            <h2 className="section-title">Termos de Uso</h2>
            <p style={{ marginTop: '20px' }}>
              Ao acessar e navegar pelo site institucional do <strong>Dr. Maurício Cavalheiro Braga (OAB/RS 83.019)</strong>, o usuário aceita e concorda com os termos e condições descritos a seguir.
            </p>
            <h3>1. Propósito Informativo do Conteúdo</h3>
            <p>
              Todas as informações, artigos de blog, respostas a perguntas frequentes e dados institucionais veiculados neste site possuem finalidade puramente informativa e educativa. Nenhum conteúdo publicado constitui parecer legal, assessoria técnica personalizada ou proposta de prestação de serviços. Consultas sobre casos concretos exigem contratação formal e agendamento de atendimento individual.
            </p>
            <h3>2. Ausência de Caráter Mercantilista</h3>
            <p>
              Este ambiente opera em estrita conformidade com o Provimento nº 205/2021 da OAB. Não realizamos promessas de êxito em ações judiciais, não fazemos publicidade comparativa e nos abstemos de técnicas comerciais mercantilistas de captação ativa ou de indução de litígios.
            </p>
            <h3>3. Propriedade Intelectual</h3>
            <p>
              Os artigos, textos, logotipos, monogramas e imagens autorais presentes no site são de propriedade exclusiva do escritório ou de seus licenciantes. É permitida a reprodução ou compartilhamento parcial de trechos dos informativos sob a condição de citação expressa da fonte e do link correspondente para o site original.
            </p>
            <h3>4. Limitação de Responsabilidade</h3>
            <p>
              O escritório emprega os melhores esforços para manter os artigos atualizados conforme as alterações na legislação brasileira. Entretanto, as leis evoluem rapidamente e a jurisprudência oscila, de modo que o escritório não se responsabiliza por decisões tomadas por leitores exclusivamente com base nos artigos de blog sem a devida orientação advocatícia personalizada.
            </p>
          </>
        );

      case 'cookies':
        return (
          <>
            <SEO 
              title="Política de Cookies | Dr. Maurício Cavalheiro Braga"
              description="Esclarecimentos sobre a utilização de cookies de navegação no site do Dr. Maurício Cavalheiro Braga."
            />
            <h2 className="section-title">Política de Cookies</h2>
            <p style={{ marginTop: '20px' }}>
              Utilizamos cookies em nosso site para garantir uma navegação estável e segura. Leia a seguir sobre como os cookies funcionam e como você pode gerenciá-los.
            </p>
            <h3>1. O que são Cookies?</h3>
            <p>
              Cookies são pequenos arquivos de texto enviados pelo site e gravados no navegador do seu dispositivo (computador ou celular) que servem para memorizar preferências básicas de funcionamento.
            </p>
            <h3>2. Quais Cookies Utilizamos?</h3>
            <p>
              Utilizamos apenas cookies estritamente necessários (técnicos):
            </p>
            <ul>
              <li><strong>Cookies de Sessão:</strong> Essenciais para a integridade técnica da navegação SPA (Single Page Application).</li>
              <li><strong>Cookie de Consentimento:</strong> Lembra se você aceitou ou rejeitou a barra de cookies da LGPD, para não exibi-la repetidamente a cada página visitada.</li>
            </ul>
            <p>
              <strong>Nota:</strong> Não utilizamos cookies de rastreamento de terceiros (tracking pixels) ou cookies de publicidade direcionada.
            </p>
            <h3>3. Gerenciamento de Cookies</h3>
            <p>
              Você pode desativar ou apagar os cookies a qualquer momento nas configurações do seu navegador de internet. Contudo, note que a desativação completa de cookies essenciais poderá afetar a navegação em partes interativas do site (como o envio de formulários ou login no painel administrativo).
            </p>
          </>
        );

      case 'lgpd-channel':
        return (
          <>
            <SEO 
              title="Canal LGPD - Direitos do Titular | Dr. Maurício Cavalheiro Braga"
              description="Informações sobre o encarregado de dados e canal para solicitação de direitos sob a LGPD."
            />
            <h2 className="section-title">Canal LGPD e Encarregado</h2>
            <p style={{ marginTop: '20px' }}>
              Para garantir o cumprimento integral da Lei Geral de Proteção de Dados (Lei nº 13.709/2018), o escritório disponibiliza um canal oficial de atendimento aos direitos dos titulares de dados pessoais.
            </p>
            <h3>Encarregado pelo Tratamento de Dados Pessoais (DPO)</h3>
            <p>
              O encarregado designado para sanar dúvidas e acolher solicitações de privacidade é o próprio Dr. Maurício Cavalheiro Braga.
            </p>
            <p>
              <strong>E-mail de Contato do DPO:</strong> dpo@cavalheirobraga.adv.br
            </p>
            <h3>Como exercer seus direitos?</h3>
            <p>
              Você pode enviar uma mensagem diretamente ao e-mail indicado acima ou, de forma simplificada, utilizar o formulário eletrônico disponível na aba <strong>Canal LGPD</strong> na nossa <a href="/contato" style={{ color: 'var(--theme-accent)', textDecoration: 'underline' }}>Página de Contato</a>. O prazo de resposta legal do escritório é de até 15 dias úteis.
            </p>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <section className="section" aria-label="Políticas legais">
      <div className="container policy-content">
        {renderContent()}
      </div>
    </section>
  );
};

export default Policies;
