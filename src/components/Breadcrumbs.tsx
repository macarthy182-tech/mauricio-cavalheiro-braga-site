import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './styles.css';

interface BreadcrumbsProps {
  customPaths?: { label: string; path: string }[];
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ customPaths }) => {
  const location = useLocation();

  // Se não passar caminhos customizados, gera com base no pathname
  const paths = customPaths || React.useMemo(() => {
    const segments = location.pathname.split('/').filter(Boolean);
    const breadcrumbList = [{ label: 'Home', path: '/' }];

    let currentPath = '';
    segments.forEach((segment, index) => {
      currentPath += `/${segment}`;
      // Traduz caminhos conhecidos
      let label = segment.charAt(0).toUpperCase() + segment.slice(1);
      if (segment === 'sobre') label = 'Sobre';
      if (segment === 'areas') label = 'Áreas de Atuação';
      if (segment === 'artigos') label = 'Artigos';
      if (segment === 'faq') label = 'FAQ';
      if (segment === 'contato') label = 'Contato';
      if (segment === 'admin') label = 'Painel Admin';
      if (segment === 'privacidade') label = 'Privacidade';
      if (segment === 'termos') label = 'Termos';
      if (segment === 'cookies') label = 'Cookies';
      if (segment === 'lgpd-canal') label = 'Canal LGPD';

      // Se for a página admin com sub-páginas e o slug for hash de ID
      if (segment.length > 20 && index === segments.length - 1) {
        label = 'Detalhes';
      }

      breadcrumbList.push({ label, path: currentPath });
    });

    return breadcrumbList;
  }, [location.pathname, customPaths]);

  if (location.pathname === '/') return null;

  // JSON-LD structured data for Breadcrumbs (SEO técnico)
  const schemaJson = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": paths.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.label,
      "item": window.location.origin + item.path
    }))
  };

  return (
    <nav aria-label="Caminho de navegação (Breadcrumbs)" className="container">
      <script type="application/ld+json">
        {JSON.stringify(schemaJson)}
      </script>
      <ul className="breadcrumbs">
        {paths.map((item, index) => {
          const isLast = index === paths.length - 1;
          return (
            <li key={item.path} className="breadcrumb-item">
              {index > 0 && <span className="breadcrumb-separator" aria-hidden="true">/</span>}
              {isLast ? (
                <span className="breadcrumb-current" aria-current="page">
                  {item.label}
                </span>
              ) : (
                <Link to={item.path} className="breadcrumb-link">
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default Breadcrumbs;
