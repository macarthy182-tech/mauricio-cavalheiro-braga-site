import React, { useEffect, useState } from 'react';
import { 
  FileText, 
  HelpCircle, 
  Mail, 
  ShieldAlert, 
  Database,
  WifiOff
} from 'lucide-react';
import { 
  getBlogPosts, 
  getFAQs, 
  getPracticeAreas,
  getOfflineDemoStatus
} from '../services/db';
import { db } from '../services/firebase';
import { collection, getDocs, limit, query, orderBy } from 'firebase/firestore';
import './admin.css';

export const Dashboard: React.FC = () => {
  const [stats, setStats] = useState({ posts: 0, faqs: 0, areas: 0, contacts: 0, lgpd: 0 });
  const [recentContacts, setRecentContacts] = useState<any[]>([]);
  const [recentLgpd, setRecentLgpd] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const isOffline = getOfflineDemoStatus();

  useEffect(() => {
    async function loadData() {
      try {
        const [posts, faqs, areas] = await Promise.all([
          getBlogPosts(),
          getFAQs(),
          getPracticeAreas()
        ]);

        let contactsCount = 0;
        let lgpdCount = 0;
        let contactsList: any[] = [];
        let lgpdList: any[] = [];

        if (!isOffline) {
          try {
            // Tenta ler contatos e solicitações LGPD do Firestore
            const contactsRef = collection(db, 'contacts');
            const lgpdRef = collection(db, 'lgpd_requests');
            
            const [contactsSnap, lgpdSnap] = await Promise.all([
              getDocs(query(contactsRef, orderBy('createdAt', 'desc'), limit(5))),
              getDocs(query(lgpdRef, orderBy('createdAt', 'desc'), limit(5)))
            ]);

            contactsCount = contactsSnap.size;
            lgpdCount = lgpdSnap.size;
            contactsList = contactsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            lgpdList = lgpdSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
          } catch (e) {
            console.warn("Erro ao buscar dados reais do Firestore (provável tabela inexistente)", e);
          }
        }

        setStats({
          posts: posts.length,
          faqs: faqs.length,
          areas: areas.length,
          contacts: contactsCount,
          lgpd: lgpdCount
        });

        setRecentContacts(contactsList);
        setRecentLgpd(lgpdList);
      } catch (e) {
        console.error("Erro ao carregar dados do Dashboard:", e);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [isOffline]);

  if (loading) {
    return <p>Carregando dados do painel...</p>;
  }

  return (
    <div>
      {/* Alerta de Conexão Firebase / Demo Mode */}
      {isOffline ? (
        <div style={{ padding: '16px', backgroundColor: '#fffbeb', border: '1px solid #f59e0b', color: '#78350f', borderRadius: 'var(--radius-xs)', marginBottom: '32px', display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
          <WifiOff size={24} style={{ color: '#d97706', flexShrink: 0 }} />
          <div>
            <span style={{ fontWeight: 600, fontSize: '15px' }}>Modo de Demonstração Off-line</span>
            <p style={{ fontSize: '13px', marginTop: '4px', lineHeight: '1.5' }}>
              O Firestore Database ou o Authentication não estão habilitados/criados no console do Firebase. 
              O site está funcionando perfeitamente em modo de demonstração off-line consumindo dados simulados. 
              Para ativar o banco real: acesse o <a href="https://console.firebase.google.com/project/mauricio-braga-oab83019/firestore" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', fontWeight: 500 }}>Firebase Console</a> e clique em "Criar Banco de Dados" no menu Cloud Firestore.
            </p>
          </div>
        </div>
      ) : (
        <div style={{ padding: '16px', backgroundColor: 'var(--color-forest-100)', border: '1px solid var(--color-forest-500)', color: 'var(--color-forest-900)', borderRadius: 'var(--radius-xs)', marginBottom: '32px', display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
          <Database size={24} style={{ color: 'var(--theme-accent)', flexShrink: 0 }} />
          <div>
            <span style={{ fontWeight: 600, fontSize: '15px' }}>Sincronização Ativa</span>
            <p style={{ fontSize: '13px', marginTop: '4px', lineHeight: '1.5' }}>
              O site está conectado com sucesso ao Firebase Firestore. Qualquer alteração realizada neste painel será refletida instantaneamente nas páginas públicas do site.
            </p>
          </div>
        </div>
      )}

      {/* Estatísticas */}
      <div className="stats-grid">
        <div className="stat-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="stat-label">Artigos do Blog</span>
            <FileText size={18} style={{ color: 'var(--theme-accent)' }} />
          </div>
          <div className="stat-value">{stats.posts}</div>
        </div>

        <div className="stat-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="stat-label">Dúvidas (FAQ)</span>
            <HelpCircle size={18} style={{ color: 'var(--theme-accent)' }} />
          </div>
          <div className="stat-value">{stats.faqs}</div>
        </div>

        <div className="stat-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="stat-label">Áreas de Atuação</span>
            <ShieldAlert size={18} style={{ color: 'var(--theme-accent)' }} />
          </div>
          <div className="stat-value">{stats.areas}</div>
        </div>

        <div className="stat-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="stat-label">Contatos (Firestore)</span>
            <Mail size={18} style={{ color: 'var(--theme-accent)' }} />
          </div>
          <div className="stat-value">{stats.contacts}</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
        {/* Contatos Recentes */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-xl)' }}>Mensagens de Contato</h3>
            <Mail size={18} />
          </div>

          {recentContacts.length === 0 ? (
            <p style={{ fontSize: '13px', color: 'var(--theme-text-muted)', fontStyle: 'italic' }}>
              Nenhuma mensagem de contato recebida no banco Firestore.
            </p>
          ) : (
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {recentContacts.map(c => (
                <li key={c.id} style={{ borderBottom: '1px solid var(--theme-border-muted)', paddingBottom: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--theme-text-light)' }}>
                    <span style={{ fontWeight: 600, color: 'var(--theme-text)' }}>{c.name}</span>
                    <span>{new Date(c.createdAt).toLocaleDateString('pt-BR')}</span>
                  </div>
                  <p style={{ fontSize: '13px', marginTop: '4px' }}>{c.message}</p>
                  <div style={{ fontSize: '11px', color: 'var(--theme-text-light)', marginTop: '4px' }}>
                    Tel: {c.phone} | E-mail: {c.email}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Solicitações LGPD Recentes */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-xl)' }}>Solicitações LGPD</h3>
            <ShieldAlert size={18} />
          </div>

          {recentLgpd.length === 0 ? (
            <p style={{ fontSize: '13px', color: 'var(--theme-text-muted)', fontStyle: 'italic' }}>
              Nenhuma solicitação de direitos sob a LGPD cadastrada no banco.
            </p>
          ) : (
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {recentLgpd.map(l => (
                <li key={l.id} style={{ borderBottom: '1px solid var(--theme-border-muted)', paddingBottom: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--theme-text-light)' }}>
                    <span style={{ fontWeight: 600, color: 'var(--theme-text)' }}>{l.name}</span>
                    <span>{new Date(l.createdAt).toLocaleDateString('pt-BR')}</span>
                  </div>
                  <div style={{ fontSize: '12px', marginTop: '4px' }}>
                    Tipo: <span style={{ fontWeight: 500, color: 'var(--theme-accent)' }}>
                      {l.requestType === 'delete' && 'Excluir Dados'}
                      {l.requestType === 'access' && 'Acessar Registros'}
                      {l.requestType === 'rectify' && 'Corrigir Informações'}
                    </span>
                  </div>
                  <p style={{ fontSize: '13px', marginTop: '4px' }}>{l.message}</p>
                  <div style={{ fontSize: '11px', color: 'var(--theme-text-light)', marginTop: '4px' }}>
                    Titular: {l.email}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
