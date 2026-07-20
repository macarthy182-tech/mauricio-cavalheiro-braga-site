import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Breadcrumbs from '../components/Breadcrumbs';
import CookieBanner from '../components/CookieBanner';

export const DefaultLayout: React.FC = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Cabeçalho */}
      <Header />
      
      {/* Espaçador para compensar a barra de navegação fixa (80px de altura) */}
      <div style={{ height: '80px' }} />

      {/* Breadcrumbs de Navegação */}
      <Breadcrumbs />

      {/* Conteúdo Principal Dinâmico */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Outlet />
      </main>

      {/* Rodapé */}
      <Footer />

      {/* Banner de Consentimento LGPD */}
      <CookieBanner />
    </div>
  );
};

export default DefaultLayout;
