import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Clock, Copy } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Button } from '../design-system/Button';
import { getBlogPosts } from '../services/db';
import type { BlogPost } from '../services/db';
import { parseMarkdown } from '../utils/markdown';
import './styles.css';

export const BlogPostDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [related, setRelated] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    async function load() {
      if (!slug) return;
      const postsData = await getBlogPosts();
      const currentPost = postsData.find(p => p.slug === slug);
      
      if (currentPost) {
        setPost(currentPost);
        // Filtra posts relacionados da mesma categoria (excluindo o atual)
        const relatedData = postsData
          .filter(p => p.id !== currentPost.id && p.status === 'published' && p.category === currentPost.category)
          .slice(0, 2);
        
        // Se não houver da mesma categoria, pega qualquer um
        if (relatedData.length === 0) {
          setRelated(postsData.filter(p => p.id !== currentPost.id && p.status === 'published').slice(0, 2));
        } else {
          setRelated(relatedData);
        }
      } else {
        navigate('/404');
      }
      setLoading(false);
    }
    load();
  }, [slug, navigate]);

  const formatDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
    } catch {
      return '';
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p>Carregando conteúdo do artigo...</p>
      </div>
    );
  }

  if (!post) return null;

  const htmlContent = parseMarkdown(post.content);

  // Schema de artigo para SEO técnico
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "image": post.image,
    "author": {
      "@type": "Person",
      "name": post.author
    },
    "publisher": {
      "@type": "Organization",
      "name": "Maurício Cavalheiro Braga Advocacia",
      "logo": {
        "@type": "ImageObject",
        "url": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80"
      }
    },
    "datePublished": post.createdAt,
    "description": post.summary
  };

  return (
    <>
      <SEO 
        title={`${post.seoTitle || post.title} | Dr. Maurício Braga`}
        description={post.seoDescription || post.summary}
        ogType="article"
        ogImage={post.image}
        schemaJson={articleSchema}
      />

      <article className="section" aria-label={`Artigo: ${post.title}`}>
        <div className="container" style={{ maxWidth: '800px' }}>
          
          {/* Voltar */}
          <Link to="/artigos" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: 'var(--font-size-xs)', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--theme-accent)', marginBottom: '32px' }}>
            <ArrowLeft size={14} /> Voltar para Artigos
          </Link>

          {/* Cabeçalho do Artigo */}
          <header style={{ marginBottom: '40px' }}>
            <span style={{ fontSize: 'var(--font-size-xs)', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--theme-accent)', fontWeight: 500, display: 'block', marginBottom: '12px' }}>
              {post.category}
            </span>
            <h1 style={{ fontSize: 'var(--font-size-4xl)', fontFamily: 'var(--font-serif)', lineHeight: '1.2', marginBottom: '24px' }}>
              {post.title}
            </h1>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', fontSize: 'var(--font-size-sm)', color: 'var(--theme-text-light)', borderBottom: '1px solid var(--theme-border-muted)', paddingBottom: '20px' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <User size={14} /> {post.author}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Calendar size={14} /> {formatDate(post.createdAt)}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Clock size={14} /> {post.readTime}
              </span>
            </div>
          </header>

          {/* Imagem de Destaque */}
          <div style={{ borderRadius: 'var(--radius-sm)', overflow: 'hidden', border: '1px solid var(--theme-border)', marginBottom: '40px' }}>
            <img 
              src={post.image} 
              alt={`Capa do artigo: ${post.title}`} 
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>

          {/* Conteúdo Renderizado do Post */}
          <div 
            className="blog-post-content"
            dangerouslySetInnerHTML={{ __html: htmlContent }}
          />

          {/* Compartilhamento e Ações */}
          <div style={{ marginTop: '48px', paddingTop: '24px', borderTop: '1px solid var(--theme-border-muted)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
            <div style={{ display: 'flex', gap: '8px' }}>
              {post.tags.map((t: string) => (
                <span key={t} style={{ fontSize: 'var(--font-size-xs)', backgroundColor: 'var(--theme-bg-alt)', padding: '4px 10px', color: 'var(--theme-text-muted)', borderRadius: 'var(--radius-full)' }}>
                  #{t}
                </span>
              ))}
            </div>

            <Button 
              variant="secondary" 
              size="sm" 
              icon={copied ? <span style={{ fontSize: 'var(--font-size-xs)' }}>Copiado!</span> : <Copy size={14} />} 
              onClick={handleCopyLink}
              aria-label="Copiar link do artigo para compartilhar"
            >
              {copied ? 'Copiado!' : 'Compartilhar'}
            </Button>
          </div>

          {/* CTA OAB Compliance */}
          <div style={{ marginTop: '64px', padding: '40px', backgroundColor: 'var(--theme-accent-bg)', border: '1px solid var(--theme-border)', textAlign: 'center', borderRadius: 'var(--radius-xs)' }}>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-xl)', marginBottom: '12px' }}>
              Esclarecimentos Adicionais
            </h3>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--theme-text-muted)', marginBottom: '24px', lineHeight: '1.6' }}>
              Este material possui propósito puramente educacional e informativo sobre a legislação. Para compreender a aplicação dessas normas ao seu caso concreto de forma personalizada, agende um atendimento informativo.
            </p>
            <Link to="/contato">
              <Button variant="accent" size="sm">
                Agendar Reunião Informativa
              </Button>
            </Link>
          </div>
        </div>
      </article>

      {/* Artigos Relacionados */}
      {related.length > 0 && (
        <section className="section-alt" aria-label="Artigos sugeridos">
          <div className="container">
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-2xl)', marginBottom: '32px', textAlign: 'center' }}>
              Artigos Recomendados
            </h3>
            <div className="blog-grid" style={{ maxWidth: '900px', margin: '0 auto' }}>
              {related.map(p => (
                <div key={p.id} style={{ display: 'flex', flexDirection: 'column', backgroundColor: 'var(--theme-card-bg)', border: '1px solid var(--theme-border)', padding: '24px', borderRadius: 'var(--radius-xs)', transition: 'all var(--transition-fast)' }} className="hover-lift">
                  <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--theme-accent)', marginBottom: '8px', display: 'block' }}>
                    {p.category}
                  </span>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-lg)', marginBottom: '12px', fontWeight: 500 }}>
                    {p.title}
                  </h4>
                  <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--theme-text-muted)', flex: 1, marginBottom: '20px' }}>
                    {p.summary}
                  </p>
                  <Link to={`/artigos/${p.slug}`}>
                    <Button variant="text" size="sm" icon={<ArrowLeft size={14} style={{ transform: 'rotate(180deg)' }} />} iconPosition="right" style={{ fontSize: '13px' }}>
                      Ler Artigo
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default BlogPostDetail;
