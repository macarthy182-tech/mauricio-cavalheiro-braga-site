import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../theme/ThemeContext';
import { LogoIcon, SunIcon, MoonIcon, MenuIcon, XIcon } from '../icons';
import './styles.css';

export const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Sobre', path: '/sobre' },
    { label: 'Áreas de Atuação', path: '/areas' },
    { label: 'Artigos', path: '/artigos' },
    { label: 'FAQ', path: '/faq' },
    { label: 'Contato', path: '/contato' }
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="header glass">
      <div className="container header-container">
        {/* Logotipo da Marca */}
        <Link to="/" className="brand" aria-label="Maurício Cavalheiro Braga Advocacia - Página Inicial">
          <LogoIcon size={46} style={{ color: 'var(--theme-accent)' }} />
          <div className="brand-text">
            <span className="brand-name">MAURÍCIO CAVALHEIRO BRAGA</span>
            <span className="brand-oab">ADVOGADO • OAB/RS 83.019</span>
          </div>
        </Link>

        {/* Navegação Desktop */}
        <nav className="nav-menu" aria-label="Navegação Principal">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-link ${isActive(item.path) ? 'nav-link-active' : ''}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Ações: Tema e Botão de Contato */}
        <div className="header-actions">
          <button
            onClick={toggleTheme}
            className="theme-toggle"
            aria-label={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
            title={theme === 'dark' ? 'Modo Claro' : 'Modo Escuro'}
          >
            {theme === 'dark' ? <SunIcon size={20} /> : <MoonIcon size={20} />}
          </button>

          {/* Link discreto para o Admin */}
          <Link 
            to="/admin" 
            className="nav-link" 
            style={{ fontSize: 'var(--font-size-xs)', opacity: 0.6 }}
            aria-label="Painel Administrativo"
          >
            Admin
          </Link>

          {/* Botão de Menu Mobile */}
          <button
            onClick={toggleMobileMenu}
            className="theme-toggle mobile-menu-btn"
            aria-expanded={isMobileMenuOpen}
            aria-label="Abrir menu de navegação"
          >
            {isMobileMenuOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {isMobileMenuOpen && (
        <nav className="nav-menu-mobile" aria-label="Navegação Mobile">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-link ${isActive(item.path) ? 'nav-link-active' : ''}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;
