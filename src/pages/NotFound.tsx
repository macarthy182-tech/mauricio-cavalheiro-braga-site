import React from 'react';
import { Link } from 'react-router-dom';
import { Landmark } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Button } from '../design-system/Button';
import './styles.css';

export const NotFound: React.FC = () => {
  return (
    <>
      <SEO 
        title="Página Não Encontrada | Dr. Maurício Cavalheiro Braga"
        description="A página que você está procurando não foi encontrada. Retorne para a página inicial institucional."
      />

      <div className="container notfound-container" role="main">
        <Landmark size={48} style={{ color: 'var(--theme-accent)', marginBottom: '16px' }} />
        <h1 className="notfound-code">404</h1>
        <h2 style={{ fontSize: 'var(--font-size-xl)', marginBottom: '16px', fontWeight: 500 }}>
          Página Não Encontrada
        </h2>
        <p style={{ maxWidth: '460px', margin: '0 auto var(--spacing-8) auto' }}>
          O endereço solicitado não existe ou foi movido. Em respeito à sua navegação, clique abaixo para retornar à página inicial informativa.
        </p>
        <Link to="/">
          <Button variant="accent">
            Retornar ao Site
          </Button>
        </Link>
      </div>
    </>
  );
};

export default NotFound;
