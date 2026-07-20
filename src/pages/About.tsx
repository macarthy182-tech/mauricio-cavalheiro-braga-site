import React, { useEffect, useState } from 'react';
import { Landmark, FileText, Award, Calendar } from 'lucide-react';
import { SEO } from '../components/SEO';
import { getGeneralSettings } from '../services/db';
import type { GeneralSettings } from '../services/db';
import './styles.css';

export const About: React.FC = () => {
  const [settings, setSettings] = useState<GeneralSettings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const data = await getGeneralSettings();
      setSettings(data);
      setLoading(false);
    }
    load();
  }, []);

  if (loading || !settings) {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p>Carregando...</p>
      </div>
    );
  }

  return (
    <>
      <SEO 
        title={`Sobre o Dr. Maurício Cavalheiro Braga | OAB/RS 83.019`}
        description={`Conheça a trajetória, valores éticos e sólida formação acadêmica do Dr. Maurício Cavalheiro Braga, especializado em Direito Imobiliário e Gestão Patrimonial.`}
      />

      {/* Introdução da Biografia */}
      <section className="section" aria-label="Biografia">
        <div className="container about-grid">
          <div className="about-image">
            {/* Imagem conceitual elegante de escritório de advocacia premium */}
            <img 
              src="https://images.unsplash.com/photo-1436450412740-6b988f486c6b?auto=format&fit=crop&w=800&q=80" 
              alt="Escritório com mesa de madeira nobre e livros clássicos de direito" 
              style={{ filter: 'grayscale(30%)', display: 'block', width: '100%', height: 'auto' }}
            />
            <div style={{ padding: '24px', backgroundColor: 'var(--theme-bg-alt)' }}>
              <span className="brand-oab" style={{ fontSize: '12px' }}>Inscrição Profissional</span>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-xl)', marginTop: '4px' }}>
                OAB/RS 83.019
              </h3>
              <p style={{ fontSize: 'var(--font-size-xs)', marginTop: '4px' }}>
                Regularmente inscrito na Ordem dos Advogados do Brasil, Seccional do Rio Grande do Sul.
              </p>
            </div>
          </div>

          <div className="about-content">
            <span className="section-subtitle">Trajetória e Perfil</span>
            <h2 className="section-title">Maurício Cavalheiro Braga</h2>
            
            <p style={{ fontSize: 'var(--font-size-md)' }}>
              Com uma atuação pautada pelo rigor científico e pela dedicação individualizada, o Dr. Maurício Cavalheiro Braga lidera uma advocacia voltada a soluções jurídicas de alta complexidade.
            </p>

            <blockquote className="about-quote">
              "A advocacia de excelência não se resume à aplicação de leis; consiste na estruturação analítica de cenários que previnem o risco e geram tranquilidade e perenidade para nossos constituintes."
            </blockquote>

            <p>
              Formado em Ciências Jurídicas e Sociais com foco em direito público e privado, o Dr. Maurício especializou-se na estruturação de planejamento sucessório, holding familiar e assessoria jurídica em aquisições e regularização de imóveis urbanos e rurais de alto padrão.
            </p>

            <p>
              Ao longo de sua carreira, consolidou uma prática baseada na confiança recíproca e na discrição estrita, prestando serviços consultivos e preventivos para grupos familiares empresariais e investidores imobiliários em Porto Alegre e em âmbito nacional.
            </p>
          </div>
        </div>
      </section>

      {/* Formação Acadêmica e Qualificações (Premium) */}
      <section className="section-alt" aria-label="Formação e Qualificações">
        <div className="container">
          <span className="section-subtitle">Credenciais</span>
          <h2 className="section-title" style={{ marginBottom: '48px' }}>Formação e Aperfeiçoamento Técnico</h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
            <div className="card">
              <div style={{ color: 'var(--theme-accent)', marginBottom: '16px' }}><Award size={24} /></div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-lg)', marginBottom: '8px' }}>
                Especialização em Direito Imobiliário
              </h3>
              <p style={{ fontSize: 'var(--font-size-sm)' }}>
                Aprofundamento técnico em contratos imobiliários complexos, loteamentos, regularização fundiária e due diligence imobiliária.
              </p>
            </div>

            <div className="card">
              <div style={{ color: 'var(--theme-accent)', marginBottom: '16px' }}><Landmark size={24} /></div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-lg)', marginBottom: '8px' }}>
                Planejamento Sucessório e Societário
              </h3>
              <p style={{ fontSize: 'var(--font-size-sm)' }}>
                Extensão focada na constituição de holdings patrimoniais, acordos de sócios, elisão fiscal e governança em empresas familiares.
              </p>
            </div>

            <div className="card">
              <div style={{ color: 'var(--theme-accent)', marginBottom: '16px' }}><FileText size={24} /></div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-lg)', marginBottom: '8px' }}>
                Ciências Jurídicas e Sociais
              </h3>
              <p style={{ fontSize: 'var(--font-size-sm)' }}>
                Formação jurídica geral sólida com excelência acadêmica e foco na aplicação prática de direitos civis, contratuais e tributários.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Valores Éticos (Conformidade OAB) */}
      <section className="section" aria-label="Valores do escritório">
        <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
          <span className="section-subtitle">Compromisso</span>
          <h2 style={{ fontSize: 'var(--font-size-3xl)', marginBottom: '24px' }}>Diretrizes Éticas de Atuação</h2>
          <p style={{ marginBottom: '32px' }}>
            Nossa prática é estritamente pautada nas normas contidas no Estatuto da Advocacia e no Código de Ética e Disciplina da OAB. 
            Acreditamos que a publicidade jurídica deve ser meramente informativa, abstendo-nos de qualquer comportamento mercantilista, 
            promessas de sucesso infundadas ou captação indevida de clientela.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '32px', fontSize: 'var(--font-size-sm)', color: 'var(--theme-text-muted)', fontWeight: 500 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Calendar size={16} style={{ color: 'var(--theme-accent)' }} /> Atendimento Prévio Agendado
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Landmark size={16} style={{ color: 'var(--theme-accent)' }} /> Respeito à Tabela de Honorários
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FileText size={16} style={{ color: 'var(--theme-accent)' }} /> Contratos de Prestação de Serviços Claros
            </span>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
