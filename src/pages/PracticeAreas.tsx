import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Landmark, ShieldCheck, Briefcase, ArrowRight } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Card } from '../design-system/Card';
import { Button } from '../design-system/Button';
import { getPracticeAreas } from '../services/db';
import type { PracticeArea } from '../services/db';
import './styles.css';

export const PracticeAreas: React.FC = () => {
  const [areas, setAreas] = useState<PracticeArea[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const data = await getPracticeAreas();
      setAreas(data);
      setLoading(false);
    }
    load();
  }, []);

  if (loading) {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p>Carregando especialidades...</p>
      </div>
    );
  }

  return (
    <>
      <SEO 
        title="Áreas de Atuação Jurídica | Dr. Maurício Cavalheiro Braga"
        description="Conheça os focos práticos do escritório: Planejamento Sucessório Familiar, Holding Patrimonial e Direito Imobiliário de Alto Padrão em Porto Alegre."
      />

      <section className="section" aria-label="Especialidades jurídicas">
        <div className="container">
          <span className="section-subtitle">Foco Técnico</span>
          <h2 className="section-title">Especialidades de Atuação</h2>
          <p className="section-intro">
            A assessoria jurídica do Dr. Maurício Cavalheiro Braga atua de maneira altamente concentrada em setores patrimoniais estratégicos, garantindo dedicação científica e soluções sólidas.
          </p>

          <div className="areas-grid">
            {areas.map((area) => (
              <Card key={area.id} interactive>
                <div style={{ color: 'var(--theme-accent)', marginBottom: '20px' }}>
                  {area.id === 'direito-imobiliario' && <Landmark size={36} />}
                  {area.id === 'planejamento-sucessorio' && <ShieldCheck size={36} />}
                  {area.id === 'direito-corporativo' && <Briefcase size={36} />}
                </div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-2xl)', marginBottom: '16px', fontWeight: 500 }}>
                  {area.title}
                </h3>
                <p style={{ fontSize: 'var(--font-size-base)', flex: 1, marginBottom: '28px' }}>
                  {area.shortDescription}
                </p>
                <Link to={`/areas/${area.id}`}>
                  <Button variant="secondary" size="sm" icon={<ArrowRight size={14} />} iconPosition="right">
                    Conhecer Detalhes da Atuação
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Conformidade e Abordagem */}
      <section className="section-alt" aria-label="Nossa Abordagem">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '48px' }}>
          <div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-xl)', marginBottom: '12px' }}>
              Atuação Consultiva e Preventiva
            </h3>
            <p style={{ fontSize: 'var(--font-size-sm)' }}>
              Nosso escritório direciona grande parte dos esforços intelectuais para a advocacia preventiva. Acreditamos que a assessoria consultiva tempestiva evita controvérsias dispendiosas, mitiga impostos de forma totalmente legal e confere estabilidade a transações civis e imobiliárias.
            </p>
          </div>
          <div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-xl)', marginBottom: '12px' }}>
              Parcerias Multidisciplinares
            </h3>
            <p style={{ fontSize: 'var(--font-size-sm)' }}>
              Em matérias corporativas e sucessórias de alta complexidade, o escritório atua em sinergia com os departamentos de contabilidade e conselhos de administração dos próprios clientes, assegurando que o planejamento jurídico esteja em harmonia com as diretrizes financeiras e de negócios.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default PracticeAreas;
