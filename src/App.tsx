import React from 'react';
import { Navbar, HeroLeftSection, LoginCard } from './components';

function App() {
  const handleLogin = async (email: string, password: string) => {
    console.log('Login attempt:', { email, password });
    // Aqui você pode integrar com sua API de autenticação
    // await loginAPI(email, password);
    alert(`Login com sucesso!\nEmail: ${email}`);
  };

  const handleCreateAccount = () => {
    // Redirecionar para página de cadastro ou abrir modal
    console.log('Criar conta clicado');
    alert('Redirecionando para página de cadastro...');
  };

  const handleForgotPassword = () => {
    // Redirecionar para página de recuperação de senha
    console.log('Esqueci minha senha clicado');
    alert('Redirecionando para recuperação de senha...');
  };

  return (
    <div className="min-h-screen bg-dark-900">
      {/* Navbar */}
      <Navbar onCreateAccountClick={handleCreateAccount} />

      {/* Main content - Two column layout */}
      <div className="flex flex-col lg:flex-row">
        {/* Left section - Hidden on mobile, shown on lg+ */}
        <div className="w-full lg:w-7/12">
          <HeroLeftSection onCreateAccountClick={handleCreateAccount} />
        </div>

        {/* Right section - Login card */}
        <div className="w-full lg:w-5/12">
          <LoginCard
            onSubmit={handleLogin}
            onCreateAccountClick={handleCreateAccount}
            onForgotPasswordClick={handleForgotPassword}
          />
        </div>
      </div>

      {/* Mobile responsive - show login card first on mobile */}
      <div className="lg:hidden">
        {/* The LoginCard already handles responsive layout */}
      </div>
    </div>
  );
}

export default App;
