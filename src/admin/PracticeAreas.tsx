import React, { useEffect, useState } from 'react';
import { Edit, ArrowLeft, Trash2 } from 'lucide-react';
import { getPracticeAreas, savePracticeArea } from '../services/db';
import type { PracticeArea } from '../services/db';
import { Button } from '../design-system/Button';
import { Input, TextArea } from '../design-system/Input';
import './admin.css';

export const PracticeAreas: React.FC = () => {
  const [areas, setAreas] = useState<PracticeArea[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingArea, setEditingArea] = useState<PracticeArea | null>(null);
  const [message, setMessage] = useState('');

  // Estados dos formulários de edição
  const [title, setTitle] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [fullDescription, setFullDescription] = useState('');
  const [ctaText, setCtaText] = useState('');
  const [whenToSeek, setWhenToSeek] = useState<string[]>([]);
  const [newWhenToSeekItem, setNewWhenToSeekItem] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const data = await getPracticeAreas();
      setAreas(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  const handleEdit = (area: PracticeArea) => {
    setEditingArea(area);
    setTitle(area.title);
    setShortDescription(area.shortDescription);
    setFullDescription(area.fullDescription);
    setCtaText(area.ctaText);
    setWhenToSeek(area.whenToSeek || []);
  };

  const handleAddWhenToSeek = () => {
    if (!newWhenToSeekItem.trim()) return;
    setWhenToSeek([...whenToSeek, newWhenToSeekItem.trim()]);
    setNewWhenToSeekItem('');
  };

  const handleRemoveWhenToSeek = (index: number) => {
    setWhenToSeek(whenToSeek.filter((_, i) => i !== index));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingArea) return;
    if (!title || !shortDescription || !fullDescription) {
      alert("Por favor, preencha todos os campos obrigatórios.");
      return;
    }

    const savedArea: PracticeArea = {
      ...editingArea,
      title,
      shortDescription,
      fullDescription,
      ctaText,
      whenToSeek
    };

    try {
      await savePracticeArea(savedArea);
      setMessage('Área de atuação atualizada com sucesso!');
      setTimeout(() => setMessage(''), 3000);
      setEditingArea(null);
      loadData();
    } catch (err) {
      console.error(err);
      alert('Erro ao salvar área de atuação no Firestore.');
    }
  };

  if (loading) return <p>Carregando áreas de atuação...</p>;

  if (editingArea) {
    return (
      <div>
        <div className="editor-header">
          <button 
            onClick={() => setEditingArea(null)}
            className="btn btn-secondary btn-sm"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', textTransform: 'none' }}
          >
            <ArrowLeft size={14} /> Voltar para Áreas
          </button>
          <h2>Editar Área: {title}</h2>
        </div>

        <form onSubmit={handleSave} style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '32px', marginTop: '24px' }}>
          <div>
            <Input 
              label="Título da Especialidade *" 
              type="text" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)} 
              required
            />

            <TextArea 
              label="Descrição Curta (Vitrine da Home) *" 
              value={shortDescription} 
              onChange={(e) => setShortDescription(e.target.value)} 
              required
            />

            <TextArea 
              label="Descrição Detalhada Explicativa *" 
              value={fullDescription} 
              onChange={(e) => setFullDescription(e.target.value)} 
              style={{ minHeight: '180px' }}
              required
            />

            <Input 
              label="Texto de Chamada de Ação (CTA) *" 
              type="text" 
              value={ctaText} 
              onChange={(e) => setCtaText(e.target.value)} 
              required
            />
          </div>

          <div style={{ padding: '24px', backgroundColor: 'var(--theme-bg-alt)', border: '1px solid var(--theme-border)', borderRadius: 'var(--radius-xs)' }}>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-md)', marginBottom: '16px' }}>
              Quando procurar auxílio jurídico?
            </h3>
            
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px', listStyle: 'none' }}>
              {whenToSeek.map((item, idx) => (
                <li key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', fontSize: '13px', borderBottom: '1px solid var(--theme-border-muted)', paddingBottom: '6px' }}>
                  <span style={{ marginRight: '12px' }}>{item}</span>
                  <button 
                    type="button" 
                    onClick={() => handleRemoveWhenToSeek(idx)}
                    style={{ color: '#ef4444', border: 'none', background: 'none', cursor: 'pointer' }}
                  >
                    <Trash2 size={14} />
                  </button>
                </li>
              ))}
            </ul>

            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                type="text"
                className="form-input"
                style={{ padding: '8px 12px', fontSize: '13px' }}
                placeholder="Adicionar recomendação..."
                value={newWhenToSeekItem}
                onChange={(e) => setNewWhenToSeekItem(e.target.value)}
              />
              <Button 
                type="button" 
                variant="secondary" 
                size="sm"
                onClick={handleAddWhenToSeek}
                style={{ padding: '8px 12px' }}
              >
                +
              </Button>
            </div>

            <Button variant="accent" type="submit" style={{ width: '100%', marginTop: '32px' }}>
              Salvar Alterações
            </Button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <h2>Gerenciar Áreas de Atuação</h2>
      </div>

      {message && (
        <div style={{ padding: '12px', backgroundColor: 'var(--color-forest-100)', border: '1px solid var(--color-forest-500)', color: 'var(--color-forest-900)', fontSize: '14px', marginBottom: '24px', borderRadius: 'var(--radius-xs)' }}>
          {message}
        </div>
      )}

      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Especialidade</th>
              <th>Descrição Resumida</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {areas.map((area) => (
              <tr key={area.id}>
                <td style={{ fontWeight: 500, width: '30%' }}>{area.title}</td>
                <td style={{ color: 'var(--theme-text-muted)', fontSize: '13px' }}>{area.shortDescription}</td>
                <td className="actions-cell">
                  <button 
                    onClick={() => handleEdit(area)}
                    className="theme-toggle"
                    aria-label="Editar especialidade"
                    title="Editar"
                  >
                    <Edit size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PracticeAreas;
