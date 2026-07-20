import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  onAuthStateChanged
} from 'firebase/auth';
import { auth } from '../services/firebase';
import { seedDatabase, getGeneralSettings } from '../services/db';
import { Button } from '../design-system/Button';
import { Input } from '../design-system/Input';
import { LogoIcon } from '../icons';
import './admin.css';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isFirstAccess, setIsFirstAccess] = useState(false);

  // Se já estiver logado, redireciona para o admin
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        navigate('/admin');
      }
    });
    
    // Checa se o Firestore está vazio para inferir primeiro acesso
    async function checkFirstAccess() {
      try {
        await getGeneralSettings();
        // Se as configurações forem as padrões do seed e a conexão funcionar,
        // mas não houver usuários cadastrados locais, podemos sugerir inicialização.
        // Como o Firebase Auth não permite listar do cliente, deixamos a opção aberta de qualquer forma.
      } catch {
        // Se der erro de leitura, assume que o banco não está pronto
      }
    }
    checkFirstAccess();

    return () => unsubscribe();
  }, [navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Por favor, preencha o e-mail e a senha.');
      return;
    }
    if (password.length < 6) {
      setError('A senha deve ter no mínimo 6 caracteres.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Tenta o login convencional
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/admin');
    } catch (err: any) {
      console.warn("Falha no login convencional, testando primeiro acesso.", err.code);
      if (err.code === 'auth/user-not-found' || err.code === 'auth/invalid-credential') {
        // Habilita opção de criar a conta admin caso seja o primeiro acesso
        setIsFirstAccess(true);
        setError('Credenciais inválidas. Se este for o seu primeiro acesso ao sistema, clique no botão abaixo para criar sua conta de administrador e semear o banco de dados.');
      } else {
        setError('Ocorreu um erro ao fazer login. Verifique se o Auth está ativado no painel do Firebase.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCreateAdmin = async () => {
    setLoading(true);
    setError('');
    try {
      // 1. Cria o usuário administrador
      await createUserWithEmailAndPassword(auth, email, password);
      // 2. Semear o banco de dados Firestore automaticamente
      try {
        await seedDatabase();
      } catch (dbErr) {
        console.error("Erro ao semear banco, o Firestore pode não estar ativado no console do Firebase.", dbErr);
        // O app vai rodar em modo offline demo se o Firestore falhar, sem quebrar
      }
      navigate('/admin');
    } catch (err: any) {
      console.error("Erro ao criar conta de administrador:", err);
      if (err.code === 'auth/email-already-in-use') {
        setError('Este e-mail já está cadastrado. Tente fazer o login normal.');
      } else {
        setError('Erro ao inicializar administrador. Certifique-se de ativar o provedor de E-mail/Senha no Firebase Auth Console.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
          <LogoIcon size={64} style={{ color: 'var(--theme-accent)' }} />
        </div>
        
        <h2 className="login-title">Acesso Administrativo</h2>
        <p style={{ textAlign: 'center', fontSize: '13px', color: 'var(--theme-text-muted)', marginBottom: '32px' }}>
          Gerenciamento de Conteúdo Institucional
        </p>

        {error && (
          <div style={{ padding: '12px', backgroundColor: '#fef2f2', border: '1px solid #ef4444', color: '#991b1b', fontSize: '13px', marginBottom: '20px', borderRadius: 'var(--radius-xs)', lineHeight: '1.5' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleLogin}>
          <Input 
            label="E-mail de Acesso" 
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@exemplo.com"
            required
            disabled={loading}
          />
          <Input 
            label="Senha" 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="******"
            required
            disabled={loading}
          />

          <Button 
            variant="accent" 
            type="submit" 
            isLoading={loading && !isFirstAccess} 
            style={{ width: '100%', marginTop: '12px' }}
            disabled={loading}
          >
            Entrar no Painel
          </Button>
        </form>

        {isFirstAccess && (
          <div style={{ marginTop: '24px', borderTop: '1px solid var(--theme-border-muted)', paddingTop: '20px', textAlign: 'center' }}>
            <p style={{ fontSize: '12px', color: 'var(--theme-text-muted)', marginBottom: '12px' }}>
              Deseja criar a conta de administrador com estes dados?
            </p>
            <Button
              variant="secondary"
              size="sm"
              onClick={handleCreateAdmin}
              isLoading={loading}
              style={{ width: '100%' }}
              disabled={loading}
            >
              Criar Conta e Semear Banco
            </Button>
          </div>
        )}

        <div style={{ marginTop: '24px', textAlign: 'center' }}>
          <a href="/" style={{ fontSize: 'var(--font-size-xs)', color: 'var(--theme-text-light)', textDecoration: 'underline' }}>
            Voltar para o Site Público
          </a>
        </div>
      </div>
    </div>
  );
};

export default Login;
