import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react';
import { LogoIcon, InstagramIcon, LinkedinIcon } from '../icons';
import './styles.css';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer-grid">
          {/* Coluna 1: Logo e Descrição */}
          <div className="footer-col">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <LogoIcon size={36} style={{ color: 'var(--theme-accent)' }} />
              <span className="footer-logo-title">MAURÍCIO BRAGA</span>
            </div>
            <p className="footer-description">
              Advocacia institucional de alto padrão. Foco estratégico na segurança jurídica patrimonial, planejamento sucessório e transações imobiliárias premium.
            </p>
            <p className="brand-oab" style={{ fontSize: '11px', marginTop: '4px' }}>
              Inscrição Ordem dos Advogados: OAB/RS 83.019
            </p>
          </div>

          {/* Coluna 2: Navegação */}
          <div className="footer-col">
            <h3 className="footer-heading">Navegação</h3>
            <ul className="footer-links">
              <li><Link to="/" className="footer-link">Página Inicial</Link></li>
              <li><Link to="/sobre" className="footer-link">Sobre o Dr. Maurício</Link></li>
              <li><Link to="/areas" className="footer-link">Áreas de Atuação</Link></li>
              <li><Link to="/artigos" className="footer-link">Artigos e Informações</Link></li>
              <li><Link to="/faq" className="footer-link">Perguntas Frequentes</Link></li>
              <li><Link to="/contato" className="footer-link">Fale Conosco</Link></li>
            </ul>
          </div>

          {/* Coluna 3: Contatos e OAB Compliance */}
          <div className="footer-col">
            <h3 className="footer-heading">Informações de Contato</h3>
            <ul className="footer-links">
              <li className="footer-contact-item">
                <MapPin size={16} aria-hidden="true" />
                <span>Av. Carlos Gomes, 111, Sala 1402<br />Auxiliadora, Porto Alegre - RS, 90480-003</span>
              </li>
              <li className="footer-contact-item">
                <Phone size={16} aria-hidden="true" />
                <a href="tel:+555132248319" className="footer-link">(51) 3224-8319</a>
              </li>
              <li className="footer-contact-item">
                <MessageSquare size={16} aria-hidden="true" />
                <a 
                  href="https://api.whatsapp.com/send?phone=5551993581601&text=Ol%C3%A1%20Dr.%20Maur%C3%ADcio,%20gostaria%20de%20agendar%20um%20atendimento." 
                  className="footer-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  (51) 99358-1601 (WhatsApp)
                </a>
              </li>
              <li className="footer-contact-item">
                <Mail size={16} aria-hidden="true" />
                <a href="mailto:contato@cavalheirobraga.adv.br" className="footer-link">contato@cavalheirobraga.adv.br</a>
              </li>
            </ul>

            <div style={{ display: 'flex', gap: '16px', marginTop: '12px' }}>
              <a 
                href="https://www.instagram.com/mauriciocavalheirobraga/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="footer-link"
                aria-label="Acessar o perfil profissional no Instagram"
              >
                <InstagramIcon size={20} />
              </a>
              <a 
                href="https://www.linkedin.com/in/mauricio-cavalheiro-braga/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="footer-link"
                aria-label="Acessar o perfil profissional no LinkedIn"
              >
                <LinkedinIcon size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Rodapé Inferior: LGPD e Copyright */}
        <div className="footer-bottom">
          <span className="footer-copyright">
            © {currentYear} Maurício Cavalheiro Braga Advocacia. Todos os direitos reservados.
            <br />
            <span style={{ fontSize: '10px', opacity: 0.7 }}>
              Em conformidade com as diretrizes do Código de Ética e Disciplina da OAB. Conteúdo de caráter meramente informativo.
            </span>
          </span>

          <ul className="footer-bottom-links">
            <li><Link to="/privacidade" className="footer-bottom-link">Privacidade</Link></li>
            <li><Link to="/termos" className="footer-bottom-link">Termos de Uso</Link></li>
            <li><Link to="/cookies" className="footer-bottom-link">Política de Cookies</Link></li>
            <li><Link to="/lgpd-canal" className="footer-bottom-link">Canal LGPD</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
