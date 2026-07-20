import React, { useEffect, useState } from 'react';
import { Plus, Edit, Trash2, ArrowLeft } from 'lucide-react';
import { getBlogPosts, saveBlogPost, getCategories } from '../services/db';
import type { BlogPost } from '../services/db';
import { parseMarkdown } from '../utils/markdown';
import { Button } from '../design-system/Button';
import { Input, TextArea } from '../design-system/Input';
import './admin.css';

export const Articles: React.FC = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');
  const [message, setMessage] = useState('');

  // Estados dos inputs do editor
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState('');
  const [category, setCategory] = useState('');
  const [readTime, setReadTime] = useState('');
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');
  const [tagsStr, setTagsStr] = useState('');
  const [status, setStatus] = useState<'draft' | 'published'>('draft');

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const [postsData, categoriesData] = await Promise.all([
        getBlogPosts(),
        getCategories()
      ]);
      setPosts(postsData);
      setCategories(categoriesData);
      if (categoriesData.length > 0) setCategory(categoriesData[0].name);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  // Gera o slug automaticamente baseado no título
  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setTitle(val);
    // Se estiver criando do zero, sugere o SEO Title
    if (!editingPost?.id) {
      setSeoTitle(`${val} | Dr. Maurício Braga`);
    }
  };

  const generateSlug = (text: string) => {
    return text
      .toLowerCase()
      .normalize('NFD') // remove acentos
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');
  };

  const handleCreateNew = () => {
    setEditingPost({
      id: `post-${Date.now()}`,
      title: '',
      slug: '',
      summary: '',
      content: '',
      image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80',
      author: 'Maurício Cavalheiro Braga',
      category: categories[0]?.name || 'Geral',
      readTime: '5 min de leitura',
      status: 'draft',
      createdAt: new Date().toISOString(),
      seoTitle: '',
      seoDescription: '',
      tags: []
    });

    setTitle('');
    setSummary('');
    setContent('');
    setImage('https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80');
    setCategory(categories[0]?.name || 'Geral');
    setReadTime('5 min de leitura');
    setSeoTitle('');
    setSeoDescription('');
    setTagsStr('');
    setStatus('draft');
    setActiveTab('edit');
  };

  const handleEdit = (post: BlogPost) => {
    setEditingPost(post);
    setTitle(post.title);
    setSummary(post.summary);
    setContent(post.content);
    setImage(post.image);
    setCategory(post.category);
    setReadTime(post.readTime);
    setSeoTitle(post.seoTitle || '');
    setSeoDescription(post.seoDescription || '');
    setTagsStr(post.tags.join(', '));
    setStatus(post.status);
    setActiveTab('edit');
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPost) return;
    if (!title || !summary || !content) {
      alert("Por favor, preencha Título, Resumo e Conteúdo.");
      return;
    }

    const savedPost: BlogPost = {
      ...editingPost,
      title,
      slug: generateSlug(title),
      summary,
      content,
      image,
      category,
      readTime,
      status,
      seoTitle: seoTitle || `${title} | Dr. Maurício Braga`,
      seoDescription: seoDescription || summary,
      tags: tagsStr.split(',').map(t => t.trim()).filter(Boolean),
      createdAt: editingPost.createdAt || new Date().toISOString()
    };

    try {
      await saveBlogPost(savedPost);
      setMessage('Artigo salvo com sucesso!');
      setTimeout(() => setMessage(''), 3000);
      setEditingPost(null);
      loadData();
    } catch (err) {
      console.error(err);
      alert('Erro ao salvar artigo no Firestore.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Tem certeza de que deseja excluir este artigo?')) return;
    // Em modo demo local apenas remove do array
    try {
      const updated = posts.filter(p => p.id !== id);
      setPosts(updated);
      // Caso queira persistir, você pode estender com exclusão real
      alert('Artigo removido da lista local de demonstração. (Exclusões permanentes exigem regras ativas no Firestore).');
    } catch (e) {
      console.error(e);
    }
  };

  if (loading) return <p>Carregando gerenciador de artigos...</p>;

  // Se estiver editando ou criando
  if (editingPost) {
    const htmlPreview = parseMarkdown(content);
    return (
      <div>
        <div className="editor-header">
          <button 
            onClick={() => setEditingPost(null)}
            className="btn btn-secondary btn-sm"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', textTransform: 'none' }}
          >
            <ArrowLeft size={14} /> Voltar para Artigos
          </button>
          <h2>{editingPost.title ? 'Editar Artigo' : 'Novo Artigo'}</h2>
        </div>

        <form onSubmit={handleSave}>
          <div className="editor-tabs">
            <button
              type="button"
              className={`editor-tab ${activeTab === 'edit' ? 'editor-tab-active' : ''}`}
              onClick={() => setActiveTab('edit')}
            >
              Editar Conteúdo
            </button>
            <button
              type="button"
              className={`editor-tab ${activeTab === 'preview' ? 'editor-tab-active' : ''}`}
              onClick={() => setActiveTab('preview')}
            >
              Visualização Rápida (Preview)
            </button>
          </div>

          {activeTab === 'edit' ? (
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '32px' }}>
              {/* Coluna Principal */}
              <div>
                <Input 
                  label="Título do Artigo *" 
                  type="text" 
                  value={title} 
                  onChange={handleTitleChange} 
                  required
                />
                
                <TextArea 
                  label="Resumo / Subtítulo *" 
                  value={summary} 
                  onChange={(e) => setSummary(e.target.value)} 
                  required
                />

                <div className="form-group">
                  <label className="form-label">Conteúdo em Markdown *</label>
                  <textarea
                    className="form-input"
                    style={{ minHeight: '350px', fontFamily: 'monospace', fontSize: '14px', resize: 'vertical' }}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Escreva em Markdown: Use ## para subtítulos, ** para negrito, > para citações."
                    required
                  />
                </div>
              </div>

              {/* Coluna Metadados / Lateral */}
              <div style={{ padding: '24px', backgroundColor: 'var(--theme-bg-alt)', border: '1px solid var(--theme-border)', borderRadius: 'var(--radius-xs)' }}>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-md)', marginBottom: '16px' }}>Configurações do Post</h3>
                
                <div className="form-group">
                  <label className="form-label">Categoria</label>
                  <select 
                    className="form-select" 
                    value={category} 
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                  </select>
                </div>

                <Input 
                  label="Tempo de Leitura" 
                  type="text" 
                  value={readTime} 
                  onChange={(e) => setReadTime(e.target.value)} 
                />

                <Input 
                  label="URL da Imagem de Destaque" 
                  type="text" 
                  value={image} 
                  onChange={(e) => setImage(e.target.value)} 
                />

                <Input 
                  label="Tags (separadas por vírgula)" 
                  type="text" 
                  value={tagsStr} 
                  onChange={(e) => setTagsStr(e.target.value)} 
                  placeholder="Ex: Holding, Sucessao, Imobiliario"
                />

                <div className="form-group">
                  <label className="form-label">Status</label>
                  <select 
                    className="form-select" 
                    value={status} 
                    onChange={(e: any) => setStatus(e.target.value)}
                  >
                    <option value="draft">Rascunho (Não visível)</option>
                    <option value="published">Publicado (Visível no site)</option>
                  </select>
                </div>

                <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid var(--theme-border-muted)' }}>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '14px', marginBottom: '12px' }}>SEO Técnico do Post</h4>
                  <Input 
                    label="Meta Title (SEO)" 
                    type="text" 
                    value={seoTitle} 
                    onChange={(e) => setSeoTitle(e.target.value)} 
                  />
                  <TextArea 
                    label="Meta Description (SEO)" 
                    value={seoDescription} 
                    onChange={(e) => setSeoDescription(e.target.value)} 
                  />
                </div>

                <Button variant="accent" type="submit" style={{ width: '100%', marginTop: '24px' }}>
                  Salvar Artigo
                </Button>
              </div>
            </div>
          ) : (
            /* Visualização */
            <div className="preview-pane">
              <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-3xl)', marginBottom: '8px' }}>{title || 'Sem título'}</h1>
              <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--theme-text-light)', marginBottom: '24px' }}>
                Categoria: {category} | {readTime} | Autor: Maurício Braga
              </p>
              {image && (
                <div style={{ borderRadius: 'var(--radius-xs)', overflow: 'hidden', marginBottom: '24px', maxHeight: '300px' }}>
                  <img src={image} alt="Capa" style={{ width: '100%', height: 'auto', objectFit: 'cover' }} />
                </div>
              )}
              <div 
                className="preview-content blog-post-content" 
                dangerouslySetInnerHTML={{ __html: htmlPreview }}
              />
              <Button variant="accent" type="submit" onClick={handleSave} style={{ width: '100%', maxWidth: '300px', marginTop: '24px' }}>
                Salvar Artigo
              </Button>
            </div>
          )}
        </form>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <h2>Artigos Cadastrados</h2>
        <Button variant="accent" size="sm" icon={<Plus size={16} />} onClick={handleCreateNew}>
          Criar Novo Artigo
        </Button>
      </div>

      {message && (
        <div style={{ padding: '12px', backgroundColor: 'var(--color-forest-100)', border: '1px solid var(--color-forest-500)', color: 'var(--color-forest-900)', fontSize: '14px', marginBottom: '24px', borderRadius: 'var(--radius-xs)' }}>
          {message}
        </div>
      )}

      {posts.length === 0 ? (
        <div style={{ padding: '40px', textAlign: 'center', border: '1px dashed var(--theme-border)', borderRadius: 'var(--radius-xs)' }}>
          <p style={{ color: 'var(--theme-text-muted)' }}>Nenhum artigo cadastrado.</p>
        </div>
      ) : (
        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Título</th>
                <th>Categoria</th>
                <th>Status</th>
                <th>Criado em</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post.id}>
                  <td style={{ fontWeight: 500 }}>{post.title}</td>
                  <td>{post.category}</td>
                  <td>
                    <span className={`status-badge status-${post.status}`}>
                      {post.status === 'published' ? 'Publicado' : 'Rascunho'}
                    </span>
                  </td>
                  <td>{new Date(post.createdAt).toLocaleDateString('pt-BR')}</td>
                  <td className="actions-cell">
                    <button 
                      onClick={() => handleEdit(post)}
                      className="theme-toggle"
                      aria-label="Editar artigo"
                      title="Editar"
                    >
                      <Edit size={16} />
                    </button>
                    <button 
                      onClick={() => handleDelete(post.id)}
                      className="theme-toggle"
                      style={{ color: '#ef4444' }}
                      aria-label="Excluir artigo"
                      title="Excluir"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Articles;
