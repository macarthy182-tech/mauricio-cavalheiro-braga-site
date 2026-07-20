import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

interface ProtectedRouteProps {
  children: React.ReactElement;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--theme-bg)', color: 'var(--theme-text)' }}>
        <p>Verificando credenciais...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    // Redireciona para o login administrativo se não estiver logado
    return <Navigate to="/admin/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
