import React from 'react';

interface NavbarProps {
  onCreateAccountClick?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onCreateAccountClick }) => {
  const menuItems = ['Carreiras', 'Bootcamps', 'Projetos', 'Comunidade', 'Planos', 'Para empresas'];

  return (
    <nav className="bg-dark-900 border-b border-dark-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#" className="flex items-center space-x-2 group">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center transform group-hover:scale-110 transition-smooth">
                <span className="text-white font-bold text-lg">D</span>
              </div>
              <span className="text-xl font-bold text-white hidden sm:inline">DIO</span>
            </a>
          </div>

          {/* Menu Desktop */}
          <div className="hidden lg:flex items-center space-x-8">
            {menuItems.map((item) => (
              <a
                key={item}
                href="#"
                className="text-slate-300 hover:text-white transition-smooth text-sm font-medium"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Right section */}
          <div className="flex items-center space-x-4">
            {/* Language selector */}
            <div className="hidden md:flex items-center space-x-2 border-r border-dark-700 pr-4">
              <button
                className="text-xs text-slate-400 hover:text-slate-200 transition-smooth font-medium"
                title="Português"
              >
                🇧🇷
              </button>
              <button
                className="text-xs text-slate-500 hover:text-slate-300 transition-smooth"
                title="English"
              >
                🇺🇸
              </button>
              <button
                className="text-xs text-slate-500 hover:text-slate-300 transition-smooth"
                title="Español"
              >
                🇪🇸
              </button>
            </div>

            {/* Create account button */}
            <button
              onClick={onCreateAccountClick}
              className="hidden sm:inline-block px-6 py-2.5 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold text-sm rounded-lg hover:from-primary-700 hover:to-primary-800 transition-smooth shadow-lg hover:shadow-xl hover:shadow-primary-600/20"
            >
              Criar conta
            </button>

            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2 text-slate-400 hover:text-white transition-smooth"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
