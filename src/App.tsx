import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './theme/ThemeContext';
import { AuthProvider } from './hooks/useAuth';

// Layouts
import DefaultLayout from './layouts/DefaultLayout';
import AdminLayout from './layouts/AdminLayout';

// Componentes Auxiliares
import ProtectedRoute from './components/ProtectedRoute';

// Páginas Públicas
import Home from './pages/Home';
import About from './pages/About';
import PracticeAreas from './pages/PracticeAreas';
import PracticeAreaDetail from './pages/PracticeAreaDetail';
import Blog from './pages/Blog';
import BlogPostDetail from './pages/BlogPostDetail';
import FAQPage from './pages/FAQPage';
import Contact from './pages/Contact';
import Policies from './pages/Policies';
import NotFound from './pages/NotFound';

// Páginas do Painel Administrativo
import Login from './admin/Login';
import Dashboard from './admin/Dashboard';
import Articles from './admin/Articles';
import CategoriesAdmin from './admin/CategoriesAdmin';
import Faqs from './admin/Faqs';
import PracticeAreasAdmin from './admin/PracticeAreas';
import Settings from './admin/Settings';

// CSS Global
import './styles/global.css';

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* 1. ROTAS PÚBLICAS (DefaultLayout) */}
            <Route path="/" element={<DefaultLayout />}>
              <Route index element={<Home />} />
              <Route path="sobre" element={<About />} />
              <Route path="areas" element={<PracticeAreas />} />
              <Route path="areas/:id" element={<PracticeAreaDetail />} />
              <Route path="artigos" element={<Blog />} />
              <Route path="artigos/:slug" element={<BlogPostDetail />} />
              <Route path="faq" element={<FAQPage />} />
              <Route path="contato" element={<Contact />} />
              
              {/* Políticas LGPD e Termos */}
              <Route path="privacidade" element={<Policies type="privacy" />} />
              <Route path="termos" element={<Policies type="terms" />} />
              <Route path="cookies" element={<Policies type="cookies" />} />
              <Route path="lgpd-canal" element={<Policies type="lgpd-channel" />} />
              
              {/* Rota 404 de Fallback */}
              <Route path="404" element={<NotFound />} />
              <Route path="*" element={<Navigate to="/404" replace />} />
            </Route>

            {/* 2. ROTAS ADMINISTRATIVAS */}
            {/* Login Administrativo (sem guard) */}
            <Route path="/admin/login" element={<Login />} />

            {/* Painel Administrativo Protegido */}
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Dashboard />} />
              <Route path="artigos" element={<Articles />} />
              <Route path="categorias" element={<CategoriesAdmin />} />
              <Route path="faq" element={<Faqs />} />
              <Route path="areas" element={<PracticeAreasAdmin />} />
              <Route path="configuracoes" element={<Settings />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
