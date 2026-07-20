import React, { useState } from 'react';
import { Mail, Phone, MapPin, MessageSquare, ShieldCheck } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Button } from '../design-system/Button';
import { Input, TextArea } from '../design-system/Input';
import { submitContactForm, submitLgpdRequest } from '../services/db';
import './styles.css';

export const Contact: React.FC = () => {
  // Aba Ativa: 'contact' ou 'lgpd'
  const [activeTab, setActiveTab] = useState<'contact' | 'lgpd'>('contact');

  // Estados Formulário de Contato
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactConsent, setContactConsent] = useState(false);
  const [contactStatus, setContactStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({ type: null, message: '' });
  const [contactLoading, setContactLoading] = useState(false);

  // Estados Canal LGPD
  const [lgpdName, setLgpdName] = useState('');
  const [lgpdEmail, setLgpdEmail] = useState('');
  const [lgpdRequestType, setLgpdRequestType] = useState<'delete' | 'access' | 'rectify'>('access');
  const [lgpdMessage, setLgpdMessage] = useState('');
  const [lgpdConsent, setLgpdConsent] = useState(false);
  const [lgpdStatus, setLgpdStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({ type: null, message: '' });
  const [lgpdLoading, setLgpdLoading] = useState(false);

  // Submissão do Contato
  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactPhone || !contactMessage) {
      setContactStatus({ type: 'error', message: 'Por favor, preencha todos os campos obrigatórios.' });
      return;
    }
    if (!contactConsent) {
      setContactStatus({ type: 'error', message: 'Você precisa autorizar o processamento de dados sob a LGPD para enviar.' });
      return;
    }

    setContactLoading(true);
    setContactStatus({ type: null, message: '' });

    try {
      await submitContactForm({
        name: contactName,
        email: contactEmail,
        phone: contactPhone,
        message: contactMessage,
        lgpdConsent: contactConsent
      });
      setContactStatus({ type: 'success', message: 'Sua mensagem informativa foi enviada com sucesso! Em breve retornaremos.' });
      // Limpa os campos
      setContactName('');
      setContactEmail('');
      setContactPhone('');
      setContactMessage('');
      setContactConsent(false);
    } catch (err) {
      setContactStatus({ type: 'error', message: 'Ocorreu um erro ao enviar sua mensagem. Por favor, tente novamente.' });
    } finally {
      setContactLoading(false);
    }
  };

  // Submissão do Canal LGPD
  const handleLgpdSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lgpdName || !lgpdEmail || !lgpdMessage) {
      setLgpdStatus({ type: 'error', message: 'Por favor, preencha todos os campos obrigatórios.' });
      return;
    }
    if (!lgpdConsent) {
      setLgpdStatus({ type: 'error', message: 'Você precisa declarar a veracidade das informações para enviar.' });
      return;
    }

    setLgpdLoading(true);
    setLgpdStatus({ type: null, message: '' });

    try {
      await submitLgpdRequest({
        name: lgpdName,
        email: lgpdEmail,
        requestType: lgpdRequestType,
        message: lgpdMessage,
        lgpdConsent: lgpdConsent
      });
      setLgpdStatus({ 
        type: 'success', 
        message: 'Sua solicitação de direitos sob a LGPD foi registrada! O escritório responderá em até 15 dias úteis, conforme prazo legal.' 
      });
      setLgpdName('');
      setLgpdEmail('');
      setLgpdRequestType('access');
      setLgpdMessage('');
      setLgpdConsent(false);
    } catch (err) {
      setLgpdStatus({ type: 'error', message: 'Ocorreu um erro ao registrar sua solicitação. Por favor, tente novamente.' });
    } finally {
      setLgpdLoading(false);
    }
  };

  return (
    <>
      <SEO 
        title="Contato e Atendimento | Dr. Maurício Cavalheiro Braga"
        description="Fale com o escritório do Dr. Maurício Cavalheiro Braga em Porto Alegre/RS. Agende consultas informativas e acesse o Canal LGPD de proteção de dados."
      />

      <section className="section" aria-label="Canais de atendimento">
        <div className="container">
          <span className="section-subtitle">Atendimento</span>
          <h2 className="section-title">Contatos e Agendamento</h2>
          <p className="section-intro">
            Esclareça suas dúvidas institucionais ou faça solicitações legais de privacidade. 
            Todas as comunicações são conduzidas com sigilo absoluto.
          </p>

          <div className="contact-grid">
            {/* Coluna 1: Informações e Endereço */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              <div className="contact-info-list">
                <div className="contact-info-card">
                  <div className="contact-info-icon"><MapPin size={20} /></div>
                  <div>
                    <h3 className="contact-info-title">Endereço</h3>
                    <p className="contact-info-text">
                      Av. Carlos Gomes, 111, Sala 1402<br />
                      Auxiliadora, Porto Alegre - RS<br />
                      CEP 90480-003
                    </p>
                  </div>
                </div>

                <div className="contact-info-card">
                  <div className="contact-info-icon"><MessageSquare size={20} /></div>
                  <div>
                    <h3 className="contact-info-title">WhatsApp</h3>
                    <p className="contact-info-text">
                      <a href="https://api.whatsapp.com/send?phone=5551993581601" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline' }}>
                        (51) 99358-1601
                      </a>
                    </p>
                  </div>
                </div>

                <div className="contact-info-card">
                  <div className="contact-info-icon"><Phone size={20} /></div>
                  <div>
                    <h3 className="contact-info-title">Telefone Fixo</h3>
                    <p className="contact-info-text">
                      <a href="tel:+555132248319">(51) 3224-8319</a>
                    </p>
                  </div>
                </div>

                <div className="contact-info-card">
                  <div className="contact-info-icon"><Mail size={20} /></div>
                  <div>
                    <h3 className="contact-info-title">E-mail</h3>
                    <p className="contact-info-text">
                      <a href="mailto:contato@cavalheirobraga.adv.br" style={{ textDecoration: 'underline' }}>
                        contato@cavalheirobraga.adv.br
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              {/* Mapa Conceitual Elegante */}
              <div className="map-placeholder">
                <MapPin size={32} style={{ color: 'var(--theme-accent)' }} />
                <div>
                  <span style={{ fontWeight: 500, fontSize: '15px', color: 'var(--theme-text)' }}>Localização em Porto Alegre</span>
                  <p style={{ fontSize: '12px', marginTop: '4px' }}>Av. Carlos Gomes, Centro Empresarial Novo Horizonte</p>
                </div>
              </div>
            </div>

            {/* Coluna 2: Formulários Dinâmicos */}
            <div>
              {/* Abas */}
              <div style={{ display: 'flex', borderBottom: '1px solid var(--theme-border)', marginBottom: '32px' }}>
                <button
                  className={`filter-btn ${activeTab === 'contact' ? 'filter-btn-active' : ''}`}
                  onClick={() => setActiveTab('contact')}
                  style={{ border: 'none', borderBottom: activeTab === 'contact' ? '2px solid var(--theme-accent)' : 'none', flex: 1, padding: '12px', textTransform: 'none', fontSize: '15px', fontWeight: 500 }}
                >
                  Mensagem de Contato
                </button>
                <button
                  className={`filter-btn ${activeTab === 'lgpd' ? 'filter-btn-active' : ''}`}
                  onClick={() => setActiveTab('lgpd')}
                  style={{ border: 'none', borderBottom: activeTab === 'lgpd' ? '2px solid var(--theme-accent)' : 'none', flex: 1, padding: '12px', textTransform: 'none', fontSize: '15px', fontWeight: 500 }}
                >
                  Canal LGPD (Titular de Dados)
                </button>
              </div>

              {/* Aba Contato */}
              {activeTab === 'contact' && (
                <form onSubmit={handleContactSubmit} aria-label="Formulário de contato institucional">
                  {contactStatus.type && (
                    <div style={{ padding: '16px', backgroundColor: contactStatus.type === 'success' ? 'var(--color-forest-100)' : '#fef2f2', border: `1px solid ${contactStatus.type === 'success' ? 'var(--color-forest-500)' : '#ef4444'}`, color: contactStatus.type === 'success' ? 'var(--color-forest-900)' : '#991b1b', marginBottom: '24px', fontSize: '14px', borderRadius: 'var(--radius-xs)' }}>
                      {contactStatus.message}
                    </div>
                  )}

                  <Input 
                    label="Nome Completo *" 
                    type="text" 
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    required
                  />

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <Input 
                      label="E-mail *" 
                      type="email" 
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      required
                    />
                    <Input 
                      label="Telefone / WhatsApp *" 
                      type="tel" 
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      required
                    />
                  </div>

                  <TextArea 
                    label="Mensagem *" 
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Descreva de forma genérica a matéria jurídica. Por razões éticas da OAB, evite relatar detalhes confidenciais complexos antes da formalização do contrato."
                    required
                  />

                  {/* Consentimento LGPD */}
                  <div style={{ marginBottom: '24px' }}>
                    <label className="form-checkbox-label">
                      <input 
                        type="checkbox" 
                        checked={contactConsent}
                        onChange={(e) => setContactConsent(e.target.checked)}
                      />
                      <span>
                        Autorizo o escritório a processar os dados deste formulário estritamente para responder à minha solicitação de contato, em conformidade com a Lei Geral de Proteção de Dados (LGPD).
                      </span>
                    </label>
                  </div>

                  <Button variant="accent" type="submit" isLoading={contactLoading} style={{ width: '100%' }}>
                    Enviar Mensagem Informativa
                  </Button>
                </form>
              )}

              {/* Aba LGPD */}
              {activeTab === 'lgpd' && (
                <form onSubmit={handleLgpdSubmit} aria-label="Canal LGPD para direitos do titular">
                  {lgpdStatus.type && (
                    <div style={{ padding: '16px', backgroundColor: lgpdStatus.type === 'success' ? 'var(--color-forest-100)' : '#fef2f2', border: `1px solid ${lgpdStatus.type === 'success' ? 'var(--color-forest-500)' : '#ef4444'}`, color: lgpdStatus.type === 'success' ? 'var(--color-forest-900)' : '#991b1b', marginBottom: '24px', fontSize: '14px', borderRadius: 'var(--radius-xs)' }}>
                      {lgpdStatus.message}
                    </div>
                  )}

                  <div style={{ padding: '16px', backgroundColor: 'var(--theme-bg-alt)', border: '1px solid var(--theme-border)', marginBottom: '24px', borderRadius: 'var(--radius-xs)', fontSize: '13px', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                    <ShieldCheck size={18} style={{ color: 'var(--theme-accent)', flexShrink: 0, marginTop: '2px' }} />
                    <p style={{ lineHeight: '1.5' }}>
                      Este canal serve exclusivamente para que titulares de dados pessoais exerçam seus direitos previstos na LGPD (Art. 18 da Lei 13.709/2018).
                    </p>
                  </div>

                  <Input 
                    label="Nome Completo *" 
                    type="text" 
                    value={lgpdName}
                    onChange={(e) => setLgpdName(e.target.value)}
                    required
                  />

                  <Input 
                    label="E-mail Vinculado *" 
                    type="email" 
                    value={lgpdEmail}
                    onChange={(e) => setLgpdEmail(e.target.value)}
                    required
                  />

                  <div className="form-group">
                    <label className="form-label">Direito que deseja exercer *</label>
                    <select
                      className="form-select"
                      value={lgpdRequestType}
                      onChange={(e: any) => setLgpdRequestType(e.target.value)}
                      required
                    >
                      <option value="access">Confirmar existência de dados e obter cópia dos dados cadastrados</option>
                      <option value="rectify">Corrigir dados incompletos, inexatos ou desatualizados</option>
                      <option value="delete">Solicitar a exclusão definitiva de meus dados pessoais</option>
                    </select>
                  </div>

                  <TextArea 
                    label="Esclarecimentos Adicionais *" 
                    value={lgpdMessage}
                    onChange={(e) => setLgpdMessage(e.target.value)}
                    placeholder="Descreva de forma resumida detalhes adicionais que facilitem a localização dos seus registros (ex: quando enviou e-mail ou mensagens)."
                    required
                  />

                  <div style={{ marginBottom: '24px' }}>
                    <label className="form-checkbox-label">
                      <input 
                        type="checkbox" 
                        checked={lgpdConsent}
                        onChange={(e) => setLgpdConsent(e.target.checked)}
                      />
                      <span>
                        Declaro ser o titular dos dados indicados ou possuir procuração legal, estando ciente de que a falsidade desta declaração poderá acarretar sanções civis e criminais.
                      </span>
                    </label>
                  </div>

                  <Button variant="accent" type="submit" isLoading={lgpdLoading} style={{ width: '100%' }}>
                    Enviar Solicitação LGPD
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
