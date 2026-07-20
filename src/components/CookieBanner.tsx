import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../design-system/Button';
import './styles.css';

export const CookieBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('lgpd-cookie-consent');
    if (!consent) {
      // Pequeno delay para aparecer de forma elegante
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('lgpd-cookie-consent', 'accepted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('lgpd-cookie-consent', 'declined');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="cookie-banner" role="status" aria-live="polite">
      <h4 className="cookie-title">Preferências de Cookies (LGPD)</h4>
      <p className="cookie-text">
        Este site utiliza cookies essenciais para garantir o seu correto funcionamento e melhorar sua experiência de navegação. 
        Nenhum dado pessoal de navegação é utilizado para fins comerciais ou mercantilistas, em conformidade com a 
        Lei Geral de Proteção de Dados (LGPD) e o Código de Ética da OAB. Ao clicar em "Aceitar", você concorda com o uso de cookies.
        Consulte nossa <Link to="/cookies" style={{ textDecoration: 'underline', color: 'var(--theme-accent)' }}>Política de Cookies</Link> para mais informações.
      </p>
      <div className="cookie-actions">
        <Button 
          variant="secondary" 
          size="sm" 
          onClick={handleDecline}
          aria-label="Rejeitar cookies não essenciais"
        >
          Rejeitar
        </Button>
        <Button 
          variant="accent" 
          size="sm" 
          onClick={handleAccept}
          aria-label="Aceitar todos os cookies"
        >
          Aceitar
        </Button>
      </div>
    </div>
  );
};

export default CookieBanner;
