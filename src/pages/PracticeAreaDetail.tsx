import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, ChevronDown, Landmark, ShieldCheck, Briefcase } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Button } from '../design-system/Button';
import { getPracticeAreaById } from '../services/db';
import type { PracticeArea } from '../services/db';
import './styles.css';

export const PracticeAreaDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [area, setArea] = useState<PracticeArea | null>(null);
  const [loading, setLoading] = useState(true);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  useEffect(() => {
    async function load() {
      if (!id) return;
      const data = await getPracticeAreaById(id);
      if (data) {
        setArea(data);
      } else {
        // Se a especialidade não existe, manda pro 404
        navigate('/404');
      }
      setLoading(false);
    }
    load();
  }, [id, navigate]);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  if (loading) {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p>Carregando informações da especialidade...</p>
      </div>
    );
  }

  if (!area) return null;

  return (
    <>
      <SEO 
        title={`${area.title} | Dr. Maurício Cavalheiro Braga`}
        description={area.shortDescription}
      />

      <section className="section" aria-label="Detalhes da especialidade">
        <div className="container">
          {/* Link para Voltar */}
          <Link to="/areas" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: 'var(--font-size-xs)', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--theme-accent)', marginBottom: '32px' }}>
            <ArrowLeft size={14} /> Voltar para Áreas
          </Link>

          <div className="area-detail-grid">
            {/* Coluna 1: Informações Principais */}
            <div>
              <div style={{ color: 'var(--theme-accent)', marginBottom: '16px' }}>
                {area.id === 'direito-imobiliario' && <Landmark size={48} />}
                {area.id === 'planejamento-sucessorio' && <ShieldCheck size={48} />}
                {area.id === 'direito-corporativo' && <Briefcase size={48} />}
              </div>
              <h2 className="section-title" style={{ fontSize: 'var(--font-size-3xl)', marginBottom: '24px' }}>
                {area.title}
              </h2>
              
              <p style={{ fontSize: 'var(--font-size-md)', lineHeight: '1.7', marginBottom: '24px' }}>
                {area.fullDescription}
              </p>

              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-xl)', marginTop: '40px', marginBottom: '16px' }}>
                Quando Procurar Assessoria Jurídica?
              </h3>
              <ul className="when-to-seek-list">
                {area.whenToSeek.map((item: string, index: number) => (
                  <li key={index} className="when-to-seek-item">
                    <Check size={18} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Coluna 2: FAQ Específico & CTA */}
            <div>
              {area.faq && area.faq.length > 0 && (
                <div style={{ marginBottom: '48px' }}>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-xl)', marginBottom: '20px' }}>
                    Dúvidas Específicas da Área
                  </h3>
                  <div className="faq-list">
                    {area.faq.map((item: { question: string; answer: string }, index: number) => (
                      <div key={index} className="faq-item">
                        <button
                          className="faq-question-btn"
                          onClick={() => toggleFaq(index)}
                          aria-expanded={openFaqIndex === index}
                          style={{ fontSize: '15px' }}
                        >
                          <span>{item.question}</span>
                          <ChevronDown 
                            size={16} 
                            style={{ 
                              transform: openFaqIndex === index ? 'rotate(180deg)' : 'none', 
                              transition: 'transform var(--transition-fast)',
                              flexShrink: 0,
                              marginLeft: '8px'
                            }} 
                          />
                        </button>
                        {openFaqIndex === index && (
                          <div className="faq-answer">
                            <p style={{ fontSize: '14px', lineHeight: '1.6' }}>{item.answer}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Bloco de Chamada para Contato Ética */}
              <div style={{ padding: '32px', backgroundColor: 'var(--theme-bg-alt)', border: '1px solid var(--theme-border)', borderRadius: 'var(--radius-xs)' }}>
                <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-lg)', marginBottom: '12px' }}>
                  Atendimento Informativo
                </h4>
                <p style={{ fontSize: 'var(--font-size-xs)', marginBottom: '24px', lineHeight: '1.6' }}>
                  Esclareça dúvidas preliminares sobre esta área de atuação. Agende uma consulta confidencial para podermos compreender suas demandas preventivas de forma minuciosa.
                </p>
                <Link to="/contato">
                  <Button variant="accent" size="sm" style={{ width: '100%' }}>
                    {area.ctaText}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default PracticeAreaDetail;
