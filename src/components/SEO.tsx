import React, { useEffect } from 'react';

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  schemaJson?: object;
}

export const SEO: React.FC<SEOProps> = ({
  title,
  description,
  canonical,
  ogType = 'website',
  ogImage = 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80',
  schemaJson
}) => {
  useEffect(() => {
    // 1. Atualizar Título da Página
    document.title = title;

    // Helper para criar ou atualizar meta tags
    const updateMetaTag = (name: string, property: string, content: string) => {
      let tag = name 
        ? document.querySelector(`meta[name="${name}"]`) 
        : document.querySelector(`meta[property="${property}"]`);
        
      if (!tag) {
        tag = document.createElement('meta');
        if (name) tag.setAttribute('name', name);
        if (property) tag.setAttribute('property', property);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    // 2. Atualizar Meta Description
    updateMetaTag('description', '', description);

    // 3. Atualizar Meta Open Graph (Facebook/LinkedIn)
    updateMetaTag('', 'og:title', title);
    updateMetaTag('', 'og:description', description);
    updateMetaTag('', 'og:type', ogType);
    updateMetaTag('', 'og:image', ogImage);
    updateMetaTag('', 'og:url', window.location.href);

    // 4. Atualizar Meta Twitter Cards
    updateMetaTag('twitter:card', '', 'summary_large_image');
    updateMetaTag('twitter:title', '', title);
    updateMetaTag('twitter:description', '', description);
    updateMetaTag('twitter:image', '', ogImage);

    // 5. Atualizar Link Canonical
    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    const currentUrl = canonical || window.location.href;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', currentUrl);

    // 6. Atualizar JSON-LD Schema
    const scriptId = 'seo-schema-jsonld';
    let schemaScript = document.getElementById(scriptId) as HTMLScriptElement;
    
    if (schemaJson) {
      if (!schemaScript) {
        schemaScript = document.createElement('script');
        schemaScript.id = scriptId;
        schemaScript.type = 'application/ld+json';
        document.head.appendChild(schemaScript);
      }
      schemaScript.text = JSON.stringify(schemaJson);
    } else {
      // Se não houver, remove para evitar lixo nas subpáginas
      if (schemaScript) {
        schemaScript.remove();
      }
    }

    // 7. Configurar Robots.txt equivalente (meta robots)
    updateMetaTag('robots', '', 'index, follow');

  }, [title, description, canonical, ogType, ogImage, schemaJson]);

  return null; // Este componente não renderiza nada na tela
};

// Generador de Schema.org padrão para o Dr. Maurício Cavalheiro Braga (Attorney)
export const getAttorneySchema = (settings: {
  name: string;
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
}) => {
  return {
    "@context": "https://schema.org",
    "@type": "Attorney",
    "name": `${settings.name} | Advocacia Premium`,
    "description": "Assessoria jurídica especializada em Direito Imobiliário e Planejamento Sucessório.",
    "url": window.location.origin,
    "telephone": settings.phone,
    "email": settings.email,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Av. Carlos Gomes, 111, Sala 1402 - Auxiliadora",
      "addressLocality": "Porto Alegre",
      "addressRegion": "RS",
      "postalCode": "90480-003",
      "addressCountry": "BR"
    },
    "image": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80",
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "09:00",
      "closes": "18:00"
    },
    "sameAs": [
      `https://instagram.com/mauriciocavalheirobraga`,
      `https://api.whatsapp.com/send?phone=55${settings.whatsapp}`
    ]
  };
};

export default SEO;
