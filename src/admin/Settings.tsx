import React, { useEffect, useState } from 'react';
import { getGeneralSettings, saveGeneralSettings } from '../services/db';
import type { GeneralSettings } from '../services/db';
import { Button } from '../design-system/Button';
import { Input, TextArea } from '../design-system/Input';
import './admin.css';

export const Settings: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  // Estados dos formulários de configurações
  const [name, setName] = useState('');
  const [oab, setOab] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [instagram, setInstagram] = useState('');
  const [linkedin, setLinkedin] = useState('');
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');
  const [bannerTitle, setBannerTitle] = useState('');
  const [bannerSubtitle, setBannerSubtitle] = useState('');
  const [logoSvg, setLogoSvg] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const data = await getGeneralSettings();
        setName(data.name);
        setOab(data.oab);
        setWhatsapp(data.whatsapp);
        setPhone(data.phone);
        setEmail(data.email);
        setAddress(data.address);
        setInstagram(data.instagram);
        setLinkedin(data.linkedin);
        setSeoTitle(data.seoTitle);
        setSeoDescription(data.seoDescription);
        setBannerTitle(data.bannerTitle);
        setBannerSubtitle(data.bannerSubtitle);
        setLogoSvg(data.logoSvg || '');
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !oab || !email || !whatsapp) {
      alert("Por favor, preencha todos os campos obrigatórios.");
      return;
    }

    const updatedSettings: GeneralSettings = {
      name,
      oab,
      whatsapp,
      phone,
      email,
      address,
      instagram,
      linkedin,
      seoTitle,
      seoDescription,
      bannerTitle,
      bannerSubtitle,
      logoSvg
    };

    try {
      setLoading(true);
      await saveGeneralSettings(updatedSettings);
      setMessage('Configurações salvas com sucesso!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      console.error(err);
      alert('Erro ao salvar configurações no Firestore.');
    } finally {
      setLoading(false);
    }
  };

  if (loading && !name) return <p>Carregando configurações gerais...</p>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <h2>Configurações Gerais do Site</h2>
      </div>

      {message && (
        <div style={{ padding: '12px', backgroundColor: 'var(--color-forest-100)', border: '1px solid var(--color-forest-500)', color: 'var(--color-forest-900)', fontSize: '14px', marginBottom: '24px', borderRadius: 'var(--radius-xs)' }}>
          {message}
        </div>
      )}

      <form onSubmit={handleSave} style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '32px' }}>
        {/* Lado Esquerdo: Textos e Informações de Identidade */}
        <div>
          <div className="card" style={{ marginBottom: '24px' }}>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-lg)', marginBottom: '20px' }}>Perfil Profissional</h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '16px' }}>
              <Input 
                label="Nome do Advogado *" 
                type="text" 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                required
              />
              <Input 
                label="Registro da OAB *" 
                type="text" 
                value={oab} 
                onChange={(e) => setOab(e.target.value)} 
                required
              />
            </div>
          </div>

          <div className="card" style={{ marginBottom: '24px' }}>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-lg)', marginBottom: '20px' }}>Contatos e Endereço</h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <Input 
                label="E-mail *" 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                required
              />
              <Input 
                label="WhatsApp (Apenas números) *" 
                type="text" 
                value={whatsapp} 
                onChange={(e) => setWhatsapp(e.target.value)} 
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <Input 
                label="Telefone Fixo" 
                type="text" 
                value={phone} 
                onChange={(e) => setPhone(e.target.value)} 
              />
              <div />
            </div>

            <TextArea 
              label="Endereço Físico Completo" 
              value={address} 
              onChange={(e) => setAddress(e.target.value)} 
            />
          </div>

          <div className="card">
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-lg)', marginBottom: '20px' }}>Redes Sociais</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <Input 
                label="Link do Instagram" 
                type="url" 
                value={instagram} 
                onChange={(e) => setInstagram(e.target.value)} 
              />
              <Input 
                label="Link do LinkedIn" 
                type="url" 
                value={linkedin} 
                onChange={(e) => setLinkedin(e.target.value)} 
              />
            </div>
          </div>
        </div>

        {/* Lado Direito: SEO, Banners e Botão de Salvar */}
        <div>
          <div className="card" style={{ marginBottom: '24px' }}>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-lg)', marginBottom: '20px' }}>Banner Principal Hero</h3>
            <TextArea 
              label="Título do Banner Principal" 
              value={bannerTitle} 
              onChange={(e) => setBannerTitle(e.target.value)} 
            />
            <TextArea 
              label="Subtítulo Descritivo" 
              value={bannerSubtitle} 
              onChange={(e) => setBannerSubtitle(e.target.value)} 
            />
          </div>

          <div className="card" style={{ marginBottom: '24px' }}>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--font-size-lg)', marginBottom: '20px' }}>SEO Técnico Geral</h3>
            <Input 
              label="Meta Title Principal (Google)" 
              type="text" 
              value={seoTitle} 
              onChange={(e) => setSeoTitle(e.target.value)} 
            />
            <TextArea 
              label="Meta Description Principal" 
              value={seoDescription} 
              onChange={(e) => setSeoDescription(e.target.value)} 
            />
          </div>

          <Button 
            variant="accent" 
            type="submit" 
            isLoading={loading} 
            style={{ width: '100%' }}
            disabled={loading}
          >
            Salvar Todas as Configurações
          </Button>
        </div>
      </form>
    </div>
  );
};

export default Settings;
