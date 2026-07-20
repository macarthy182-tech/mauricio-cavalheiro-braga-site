import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Landmark, Briefcase, ChevronDown } from 'lucide-react';
import { SEO, getAttorneySchema } from '../components/SEO';
import { Button } from '../design-system/Button';
import { Card } from '../design-system/Card';
import { LogoIcon } from '../icons';
import { 
  getGeneralSettings, 
  getPracticeAreas, 
  getBlogPosts
} from '../services/db';
import type {
  GeneralSettings,
  PracticeArea,
  BlogPost
} from '../services/db';
import './styles.css';

export const Home: React.FC = () => {
  const [settings, setSettings] = useState<GeneralSettings | null>(null);
  const [areas, setAreas] = useState<PracticeArea[]>([]);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        const [settingsData, areasData, postsData] = await Promise.all([
          getGeneralSettings(),
          getPracticeAreas(),
          getBlogPosts()
        ]);
        setSettings(settingsData);
        setAreas(areasData.slice(0, 3)); // Pega até 3 áreas para a Home
        setPosts(postsData.slice(0, 2)); // Pega os 2 artigos mais recentes
      } catch (e) {
        console.error("Erro ao carregar dados da Home:", e);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  if (loading || !settings) {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p>Carregando site institucional...</p>
      </div>
    );
  }

  const attorneySchema = getAttorneySchema({
    name: settings.name,
    email: settings.email,
    phone: settings.phone,
    whatsapp: settings.whatsapp,
    address: settings.address
  });

  const faqs = [
    {
      question: "Quais documentos preciso apresentar para uma consulta patrimonial?",
      answer: "Para uma avaliação preliminar, costuma-se analisar a declaração de bens simplificada, as matrículas atualizadas dos imóveis relevantes e o contrato social das empresas operacionais ativas. Isso permite traçar as linhas iniciais dos riscos fiscais e de sucessão."
    },
    {
      question: "Como o escritório se posiciona em relação a disputas judiciais?",
      answer: "Nossa diretriz é a advocacia de alta precisão técnica. Sempre priorizamos a solução consensual e o planejamento preventivo para evitar litígios desnecessários. Quando o contencioso judicial é inevitável, atuamos com rigor analítico e defesa firme dos direitos do cliente nos tribunais."
    }
  ];

  return (
    <>
      {/* Configuração de SEO Técnico */}
      <SEO 
        title={settings.seoTitle}
        description={settings.seoDescription}
        schemaJson={attorneySchema}
      />

      {/* 1. HERO SECTION (Minimalista & Premium) */}
      <section className="hero" aria-label="Introdução do escritório">
        <div className="container hero-grid">
          <div>
            <span className="section-subtitle">OAB/RS 83.019</span>
            <h1 className="hero-title">{settings.bannerTitle}</h1>
            <p className="hero-description">{settings.bannerSubtitle}</p>
            <div className="hero-actions">
              <Link to="/contato">
                <Button variant="accent">
                  Agendar Atendimento Informativo
                </Button>
              </Link>
              <Link to="/sobre">
                <Button variant="secondary">
                  Sobre a Advocacia
                </Button>
              </Link>
            </div>
          </div>
          
          <div className="hero-image-wrapper">
            <div className="hero-bg-accent" />
            <LogoIcon size={240} className="hero-logo-large" />
          </div>
        </div>
      </section>

      {/* 2. SEÇÃO APRESENTAÇÃO */}
      <section className="section-alt" aria-label="Apresentação institucional">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '64px', alignItems: 'center' }}>
          <div>
            <span className="section-subtitle">Credibilidade e Rigor Técnico</span>
            <h2 className="section-title" style={{ fontSize: 'var(--font-size-3xl)' }}>
              Advocacia Estratégica
            </h2>
            <p style={{ marginTop: '20px', fontSize: 'var(--font-size-md)' }}>
              O escritório conduzido por <strong>Maurício Cavalheiro Braga</strong> atua sob premissas de alto rigor técnico, confidencialidade absoluta e atenção individualizada a cada caso.
            </p>
            <p style={{ marginTop: '16px' }}>
              Baseado em Porto Alegre/RS, o escritório assessora famílias e corporações na preservação de suas conquistas patrimoniais e no planejamento de transições jurídicas seguras. Nosso diferencial reside no profundo estudo analítico de cada caso e na entrega de soluções jurídicas sob medida.
            </p>
            <div style={{ marginTop: '24px' }}>
              <Link to="/sobre">
                <Button variant="text" icon={<ArrowRight size={16} />} iconPosition="right">
                  Conhecer Trajetória Profissional
                </Button>
              </Link>
            </div>
          </div>

          <div style={{ borderLeft: '1px solid var(--theme-border)', paddingLeft: '32px' }}>
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-2xl)', fontStyle: 'italic', display: 'block', color: 'var(--theme-accent)' }}>
              "A verdadeira segurança jurídica decorre do planejamento preventivo rigoroso."
            </span>
            <span style={{ fontSize: 'var(--font-size-xs)', display: 'block', marginTop: '12px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              — Dr. Maurício Braga
            </span>
          </div>
        </div>
      </section>

      {/* 3. ÁREAS DE ATUAÇÃO */}
      <section className="section" aria-label="Áreas de especialidade">
        <div className="container">
          <span className="section-subtitle">Especialidades</span>
          <h2 className="section-title">Áreas de Foco Prático</h2>
          <p className="section-intro">
            Soluções jurídicas estruturadas para blindar transações imobiliárias de alto padrão, organizar a sucessão familiar e solidificar negócios.
          </p>

          <div className="areas-grid">
            {areas.map((area) => (
              <Card key={area.id} interactive>
                <div style={{ color: 'var(--theme-accent)', marginBottom: '16px' }}>
                  {area.id === 'direito-imobiliario' && <Landmark size={32} />}
                  {area.id === 'planejamento-sucessorio' && <ShieldCheck size={32} />}
                  {area.id === 'direito-corporativo' && <Briefcase size={32} />}
                </div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-xl)', marginBottom: '12px', fontWeight: 500 }}>
                  {area.title}
                </h3>
                <p style={{ fontSize: 'var(--font-size-sm)', flex: 1, marginBottom: '24px' }}>
                  {area.shortDescription}
                </p>
                <Link to={`/areas/${area.id}`}>
                  <Button variant="text" size="sm" icon={<ArrowRight size={14} />} iconPosition="right">
                    Ver Detalhes da Atuação
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 4. DIFERENCIAIS (UX/UI Premium) */}
      <section className="section-alt" aria-label="Diferenciais do escritório">
        <div className="container">
          <span className="section-subtitle">Diferenciais</span>
          <h2 className="section-title">Valores e Padrão de Serviço</h2>
          <p className="section-intro" style={{ marginBottom: '48px' }}>
            Nossa atuação respeita os mais rígidos parâmetros éticos e operacionais do mercado jurídico nacional.
          </p>

          <div className="grid-diferenciais">
            <div className="diferencial-item">
              <div className="diferencial-icon"><ShieldCheck size={22} /></div>
              <h3 className="diferencial-title">Rigor Técnico Analítico</h3>
              <p style={{ fontSize: 'var(--font-size-sm)' }}>
                Cada parecer ou minuta passa por dupla revisão crítica. Não trabalhamos com modelos padronizados; criamos estruturas customizadas.
              </p>
            </div>
            <div className="diferencial-item">
              <div className="diferencial-icon"><Landmark size={22} /></div>
              <h3 className="diferencial-title">Confidencialidade Estrita</h3>
              <p style={{ fontSize: 'var(--font-size-sm)' }}>
                O sigilo profissional é blindado por meio de protocolos modernos de segurança digital e criptografia de ponta no tráfego de dados.
              </p>
            </div>
            <div className="diferencial-item">
              <div className="diferencial-icon"><Briefcase size={22} /></div>
              <h3 className="diferencial-title">Foco Consultivo Preventivo</h3>
              <p style={{ fontSize: 'var(--font-size-sm)' }}>
                Direcionamos nossa inteligência para evitar o litígio, poupando recursos financeiros e resguardando o tempo de nossos constituintes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. ÚLTIMOS ARTIGOS */}
      <section className="section" aria-label="Artigos recentes do blog">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px' }}>
            <div>
              <span className="section-subtitle">Biblioteca de Conhecimento</span>
              <h2 className="section-title">Artigos e Pareceres Recentes</h2>
            </div>
            <Link to="/artigos">
              <Button variant="secondary" size="sm">
                Acessar Todo o Blog
              </Button>
            </Link>
          </div>

          <div className="blog-grid">
            {posts.map((post) => (
              <Card key={post.id} interactive>
                <div 
                  className="blog-card-image" 
                  style={{ backgroundImage: `url(${post.image})` }} 
                  aria-hidden="true"
                />
                <div className="blog-meta">
                  <span>{post.category}</span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-xl)', marginBottom: '12px', fontWeight: 500 }}>
                  {post.title}
                </h3>
                <p style={{ fontSize: 'var(--font-size-sm)', flex: 1, marginBottom: '20px' }}>
                  {post.summary}
                </p>
                <Link to={`/artigos/${post.slug}`}>
                  <Button variant="text" size="sm" icon={<ArrowRight size={14} />} iconPosition="right">
                    Ler Artigo Informativo
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PERGUNTAS FREQUENTES (Home) */}
      <section className="section-alt" aria-label="Dúvidas comuns">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '0.8fr 1.2fr', gap: '64px' }}>
          <div>
            <span className="section-subtitle">FAQ</span>
            <h2 className="section-title">Respostas Clarificadoras</h2>
            <p style={{ marginTop: '16px' }}>
              Consulte respostas breves sobre o funcionamento da assessoria e os princípios éticos de atuação.
            </p>
            <div style={{ marginTop: '24px' }}>
              <Link to="/faq">
                <Button variant="text" icon={<ArrowRight size={16} />} iconPosition="right">
                  Ver Todas as Dúvidas
                </Button>
              </Link>
            </div>
          </div>

          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div key={index} className="faq-item">
                <button
                  className="faq-question-btn"
                  onClick={() => toggleFaq(index)}
                  aria-expanded={openFaqIndex === index}
                >
                  <span>{faq.question}</span>
                  <ChevronDown 
                    size={20} 
                    style={{ 
                      transform: openFaqIndex === index ? 'rotate(180deg)' : 'none', 
                      transition: 'transform var(--transition-fast)' 
                    }} 
                  />
                </button>
                {openFaqIndex === index && (
                  <div className="faq-answer">
                    <p style={{ fontSize: '15px' }}>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CHAMADA PARA CONTATO E ATENDIMENTO */}
      <section className="section" style={{ textAlign: 'center', backgroundColor: 'var(--theme-accent-bg)' }}>
        <div className="container" style={{ maxWidth: '700px' }}>
          <span className="section-subtitle">Atendimento</span>
          <h2 style={{ fontSize: 'var(--font-size-3xl)', marginBottom: '20px' }}>Agendamento de Consulta Informativa</h2>
          <p style={{ marginBottom: '32px', fontSize: 'var(--font-size-md)' }}>
            Nossas reuniões são realizadas sob estrita confidencialidade, de forma presencial em Porto Alegre ou por videoconferência segura, mediante agendamento prévio.
          </p>
          <Link to="/contato">
            <Button variant="accent">
              Entrar em Contato e Agendar
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
};

export default Home;
