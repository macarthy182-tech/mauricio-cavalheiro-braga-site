import React from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  FolderKanban, 
  HelpCircle, 
  ShieldAlert, 
  Settings, 
  Eye, 
  LogOut,
  User
} from 'lucide-react';
import { auth } from '../services/firebase';
import { signOut } from 'firebase/auth';
import { LogoIcon } from '../icons';
import './AdminLayout.css';

export const AdminLayout: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/admin/login');
    } catch (e) {
      console.error("Erro ao fazer logout:", e);
    }
  };

  const menuItems = [
    { label: 'Dashboard', path: '/admin', icon: <LayoutDashboard size={18} />, end: true },
    { label: 'Artigos', path: '/admin/artigos', icon: <FileText size={18} /> },
    { label: 'Categorias', path: '/admin/categorias', icon: <FolderKanban size={18} /> },
    { label: 'FAQ', path: '/admin/faq', icon: <HelpCircle size={18} /> },
    { label: 'Áreas de Atuação', path: '/admin/areas', icon: <ShieldAlert size={18} /> },
    { label: 'Configurações', path: '/admin/configuracoes', icon: <Settings size={18} /> }
  ];

  const adminEmail = auth.currentUser?.email || "Administrador Demo";

  return (
    <div className="admin-layout">
      {/* Sidebar Administrativa */}
      <aside className="admin-sidebar" role="navigation" aria-label="Menu administrativo">
        <div className="admin-sidebar-header">
          <LogoIcon size={32} style={{ color: 'var(--theme-accent)' }} />
          <span className="admin-sidebar-title">Painel Geral</span>
        </div>

        <nav>
          <ul className="admin-nav">
            {menuItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.end}
                  className={({ isActive }) => 
                    `admin-nav-link ${isActive ? 'admin-nav-link-active' : ''}`
                  }
                >
                  {item.icon}
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="admin-sidebar-footer">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', opacity: 0.8 }}>
            <User size={14} />
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {adminEmail}
            </span>
          </div>

          <Link to="/" className="admin-nav-link" style={{ padding: '0.5rem 1rem' }}>
            <Eye size={16} />
            <span>Visualizar Site</span>
          </Link>

          <button
            onClick={handleLogout}
            className="admin-nav-link"
            style={{ width: '100%', border: 'none', background: 'none', textAlign: 'left', padding: '0.5rem 1rem', cursor: 'pointer' }}
            aria-label="Fazer logout do sistema"
          >
            <LogOut size={16} />
            <span>Sair</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="admin-main">
        <header className="admin-header">
          <h1 className="admin-header-title">Sistema de Gerenciamento de Conteúdo</h1>
          <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.6 }}>
            Dr. Maurício Braga
          </div>
        </header>

        <section className="admin-content">
          <Outlet />
        </section>
      </main>
    </div>
  );
};

export default AdminLayout;
