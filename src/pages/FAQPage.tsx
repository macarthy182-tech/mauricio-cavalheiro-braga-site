import React, { useEffect, useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { SEO } from '../components/SEO';
import { getFAQs } from '../services/db';
import type { FAQItem } from '../services/db';
import './styles.css';

export const FAQPage: React.FC = () => {
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const data = await getFAQs();
        setFaqs(data);
      } catch (e) {
        console.error("Erro ao carregar FAQs:", e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  // Agrupa FAQs por categoria
  const groupedFaqs = faqs.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, FAQItem[]>);

  if (loading) {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p>Carregando perguntas frequentes...</p>
      </div>
    );
  }

  return (
    <>
      <SEO 
        title="Perguntas Frequentes (FAQ) | Dr. Maurício Cavalheiro Braga"
        description="Respostas claras e objetivas sobre a atuação jurídica consultiva, dinâmica de atendimento e proteção de dados."
      />

      <section className="section" aria-label="Perguntas frequentes">
        <div className="container" style={{ maxWidth: '900px' }}>
          <span className="section-subtitle">FAQ</span>
          <h2 className="section-title">Perguntas Frequentes</h2>
          <p className="section-intro">
            Abaixo constam esclarecimentos institucionais e regulatórios comuns de nossos constituintes. 
            Em respeito ao Código de Ética da OAB, estes tópicos possuem caráter informativo geral e não substituem uma consulta individualizada.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
            {(Object.entries(groupedFaqs) as [string, FAQItem[]][]).map(([category, items]) => (
              <div key={category} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--font-size-xs)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--theme-accent)', borderBottom: '1px solid var(--theme-border)', paddingBottom: '8px' }}>
                  {category}
                </h3>
                
                <div className="faq-list">
                  {items.map((faq: FAQItem) => (
                    <div key={faq.id} className="faq-item">
                      <button
                        className="faq-question-btn"
                        onClick={() => toggleFaq(faq.id)}
                        aria-expanded={openFaqId === faq.id}
                      >
                        <span style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <HelpCircle size={18} style={{ color: 'var(--theme-accent)', flexShrink: 0 }} />
                          {faq.question}
                        </span>
                        <ChevronDown 
                          size={18} 
                          style={{ 
                            transform: openFaqId === faq.id ? 'rotate(180deg)' : 'none', 
                            transition: 'transform var(--transition-fast)',
                            flexShrink: 0,
                            marginLeft: '8px'
                          }} 
                        />
                      </button>
                      
                      {openFaqId === faq.id && (
                        <div className="faq-answer">
                          <p style={{ fontSize: '15px', fontWeight: 300 }}>
                            {faq.answer}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default FAQPage;
