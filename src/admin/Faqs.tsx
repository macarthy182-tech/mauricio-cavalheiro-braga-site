import React, { useEffect, useState } from 'react';
import { Plus, Edit, Trash2, ArrowLeft } from 'lucide-react';
import { getFAQs, saveFAQ } from '../services/db';
import type { FAQItem } from '../services/db';
import { Button } from '../design-system/Button';
import { Input, TextArea } from '../design-system/Input';
import './admin.css';

export const Faqs: React.FC = () => {
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingFaq, setEditingFaq] = useState<FAQItem | null>(null);
  const [message, setMessage] = useState('');

  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [category, setCategory] = useState('Geral');

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const data = await getFAQs();
      setFaqs(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  const handleCreateNew = () => {
    setEditingFaq({
      id: `faq-${Date.now()}`,
      question: '',
      answer: '',
      category: 'Geral'
    });
    setQuestion('');
    setAnswer('');
    setCategory('Geral');
  };

  const handleEdit = (faq: FAQItem) => {
    setEditingFaq(faq);
    setQuestion(faq.question);
    setAnswer(faq.answer);
    setCategory(faq.category);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingFaq) return;
    if (!question || !answer) {
      alert("Por favor, preencha a Pergunta e a Resposta.");
      return;
    }

    const savedFaq: FAQItem = {
      ...editingFaq,
      question,
      answer,
      category
    };

    try {
      await saveFAQ(savedFaq);
      setMessage('FAQ salvo com sucesso!');
      setTimeout(() => setMessage(''), 3000);
      setEditingFaq(null);
      loadData();
    } catch (err) {
      console.error(err);
      alert('Erro ao salvar FAQ no Firestore.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Tem certeza de que deseja excluir este item do FAQ?')) return;
    const updated = faqs.filter(f => f.id !== id);
    setFaqs(updated);
    alert('FAQ removido da lista local de demonstração.');
  };

  if (loading) return <p>Carregando gerenciador de FAQ...</p>;

  if (editingFaq) {
    return (
      <div>
        <div className="editor-header">
          <button 
            onClick={() => setEditingFaq(null)}
            className="btn btn-secondary btn-sm"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', textTransform: 'none' }}
          >
            <ArrowLeft size={14} /> Voltar para FAQ
          </button>
          <h2>{editingFaq.question ? 'Editar Item do FAQ' : 'Novo Item do FAQ'}</h2>
        </div>

        <form onSubmit={handleSave} style={{ maxWidth: '600px', marginTop: '24px' }}>
          <Input 
            label="Pergunta *" 
            type="text" 
            value={question} 
            onChange={(e) => setQuestion(e.target.value)} 
            required
          />

          <TextArea 
            label="Resposta *" 
            value={answer} 
            onChange={(e) => setAnswer(e.target.value)} 
            required
          />

          <div className="form-group">
            <label className="form-label">Categoria</label>
            <select 
              className="form-select" 
              value={category} 
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="Geral">Geral</option>
              <option value="Serviços">Serviços</option>
              <option value="Honorários">Honorários</option>
              <option value="LGPD & Segurança">LGPD & Segurança</option>
            </select>
          </div>

          <Button variant="accent" type="submit" style={{ width: '100%', marginTop: '24px' }}>
            Salvar Item do FAQ
          </Button>
        </form>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <h2>Perguntas Frequentes (FAQ)</h2>
        <Button variant="accent" size="sm" icon={<Plus size={16} />} onClick={handleCreateNew}>
          Adicionar Novo FAQ
        </Button>
      </div>

      {message && (
        <div style={{ padding: '12px', backgroundColor: 'var(--color-forest-100)', border: '1px solid var(--color-forest-500)', color: 'var(--color-forest-900)', fontSize: '14px', marginBottom: '24px', borderRadius: 'var(--radius-xs)' }}>
          {message}
        </div>
      )}

      {faqs.length === 0 ? (
        <div style={{ padding: '40px', textAlign: 'center', border: '1px dashed var(--theme-border)', borderRadius: 'var(--radius-xs)' }}>
          <p style={{ color: 'var(--theme-text-muted)' }}>Nenhum FAQ cadastrado.</p>
        </div>
      ) : (
        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Pergunta</th>
                <th>Categoria</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {faqs.map((faq) => (
                <tr key={faq.id}>
                  <td style={{ fontWeight: 500 }}>{faq.question}</td>
                  <td>{faq.category}</td>
                  <td className="actions-cell">
                    <button 
                      onClick={() => handleEdit(faq)}
                      className="theme-toggle"
                      aria-label="Editar item"
                      title="Editar"
                    >
                      <Edit size={16} />
                    </button>
                    <button 
                      onClick={() => handleDelete(faq.id)}
                      className="theme-toggle"
                      style={{ color: '#ef4444' }}
                      aria-label="Excluir item"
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

export default Faqs;
