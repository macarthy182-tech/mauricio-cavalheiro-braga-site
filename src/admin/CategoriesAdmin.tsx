import React, { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { getCategories } from '../services/db';
import { db } from '../services/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { Button } from '../design-system/Button';
import { Input } from '../design-system/Input';
import './admin.css';

export const CategoriesAdmin: React.FC = () => {
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [newName, setNewName] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const data = await getCategories();
      setCategories(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    const id = newName.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-');
    const newCat = { id, name: newName.trim() };

    try {
      // Grava no Firestore se conectado ou atualiza na demo
      await setDoc(doc(db, 'categories', id), newCat);
      setMessage('Categoria criada com sucesso!');
      setTimeout(() => setMessage(''), 3000);
      setNewName('');
      loadData();
    } catch (err) {
      // Se estiver offline, adiciona localmente
      setCategories([...categories, newCat]);
      setNewName('');
      setMessage('Categoria criada localmente.');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleDelete = (id: string) => {
    if (!window.confirm('Deseja excluir esta categoria?')) return;
    setCategories(categories.filter(c => c.id !== id));
    alert('Categoria removida localmente de demonstração.');
  };

  if (loading) return <p>Carregando categorias...</p>;

  return (
    <div style={{ maxWidth: '600px' }}>
      <h2 style={{ marginBottom: '24px' }}>Gerenciar Categorias do Blog</h2>

      {message && (
        <div style={{ padding: '12px', backgroundColor: 'var(--color-forest-100)', border: '1px solid var(--color-forest-500)', color: 'var(--color-forest-900)', fontSize: '14px', marginBottom: '24px', borderRadius: 'var(--radius-xs)' }}>
          {message}
        </div>
      )}

      {/* Criar Novo */}
      <form onSubmit={handleCreate} style={{ display: 'flex', gap: '16px', alignItems: 'flex-end', marginBottom: '32px' }}>
        <div style={{ flex: 1 }}>
          <Input 
            label="Nova Categoria *" 
            type="text" 
            value={newName} 
            onChange={(e) => setNewName(e.target.value)} 
            placeholder="Ex: Planejamento Familiar"
            required
          />
        </div>
        <Button variant="accent" type="submit" style={{ height: '48px', marginBottom: '16px' }}>
          Adicionar
        </Button>
      </form>

      {/* Listagem */}
      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Nome da Categoria</th>
              <th>Slug</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => (
              <tr key={cat.id}>
                <td style={{ fontWeight: 500 }}>{cat.name}</td>
                <td style={{ color: 'var(--theme-text-light)' }}>{cat.id}</td>
                <td className="actions-cell">
                  <button 
                    onClick={() => handleDelete(cat.id)}
                    className="theme-toggle"
                    style={{ color: '#ef4444' }}
                    aria-label="Excluir categoria"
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
    </div>
  );
};

export default CategoriesAdmin;
