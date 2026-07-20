import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, Calendar } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Card } from '../design-system/Card';
import { Button } from '../design-system/Button';
import { getBlogPosts, getCategories } from '../services/db';
import type { BlogPost } from '../services/db';
import './styles.css';

export const Blog: React.FC = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [postsData, categoriesData] = await Promise.all([
          getBlogPosts(),
          getCategories()
        ]);
        setPosts(postsData.filter(p => p.status === 'published'));
        setCategories(categoriesData);
      } catch (e) {
        console.error("Erro ao carregar o blog:", e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const formatDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
    } catch {
      return '';
    }
  };

  const filteredPosts = posts.filter(post => {
    const matchesCategory = activeCategory === 'all' || post.category.toLowerCase() === activeCategory.toLowerCase();
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.tags.some((t: string) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  if (loading) {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p>Carregando artigos informativos...</p>
      </div>
    );
  }

  return (
    <>
      <SEO 
        title="Artigos, Pareceres e Informativos | Dr. Maurício Cavalheiro Braga"
        description="Biblioteca jurídica do Dr. Maurício Cavalheiro Braga. Artigos, reflexões técnicas e novidades sobre Direito Imobiliário e Planejamento Sucessório."
      />

      <section className="section" aria-label="Biblioteca jurídica">
        <div className="container">
          <span className="section-subtitle">Conhecimento Compartilhado</span>
          <h2 className="section-title">Artigos e Informativos</h2>
          <p className="section-intro">
            Acompanhe análises e reflexões jurídicas de caráter estritamente educativo sobre legislação patrimonial, imobiliária e sucessória.
          </p>

          {/* Filtros e Busca */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '40px' }}>
            {/* Barra de Busca */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', border: '1px solid var(--theme-border)', padding: '0.5rem 1rem', maxWidth: '400px', backgroundColor: 'var(--theme-input-bg)', borderRadius: 'var(--radius-xs)' }}>
              <Search size={18} style={{ color: 'var(--theme-text-light)' }} />
              <input 
                type="text" 
                placeholder="Buscar artigos..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ width: '100%', border: 'none', outline: 'none', background: 'transparent', color: 'var(--theme-text)', fontSize: '15px' }}
                aria-label="Buscar artigos por palavra-chave"
              />
            </div>

            {/* Categorias */}
            <div className="blog-filters">
              <button 
                className={`filter-btn ${activeCategory === 'all' ? 'filter-btn-active' : ''}`}
                onClick={() => setActiveCategory('all')}
              >
                Todos
              </button>
              {categories.map(cat => (
                <button
                  key={cat.id}
                  className={`filter-btn ${activeCategory === cat.name ? 'filter-btn-active' : ''}`}
                  onClick={() => setActiveCategory(cat.name)}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Grade de Artigos */}
          {filteredPosts.length === 0 ? (
            <div style={{ padding: '60px 0', textAlign: 'center', border: '1px dashed var(--theme-border)', borderRadius: 'var(--radius-xs)' }}>
              <p style={{ color: 'var(--theme-text-muted)' }}>Nenhum artigo informativo encontrado para os filtros selecionados.</p>
            </div>
          ) : (
            <div className="blog-grid">
              {filteredPosts.map((post) => (
                <Card key={post.id} interactive>
                  <div 
                    className="blog-card-image" 
                    style={{ backgroundImage: `url(${post.image})` }} 
                    aria-hidden="true"
                  />
                  <div className="blog-meta">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                      <Calendar size={12} /> {formatDate(post.createdAt)}
                    </span>
                    <span>•</span>
                    <span>{post.category}</span>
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
          )}
        </div>
      </section>
    </>
  );
};

export default Blog;
