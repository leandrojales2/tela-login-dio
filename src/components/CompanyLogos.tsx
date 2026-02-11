import React from 'react';

interface CompanyLogosProps {
  title?: string;
}

export const CompanyLogos: React.FC<CompanyLogosProps> = ({ title = "Empresas que confiam em nossos alunos:" }) => {
  // Company logos as simple text/SVG due to no external images
  const companies = [
    { name: 'iFood', logo: 'IF' },
    { name: 'Santander', logo: 'SA' },
    { name: 'Inter', logo: 'IN' },
    { name: 'Avande', logo: 'AV' },
    { name: 'AWS', logo: 'AWS' },
    { name: 'Microsoft', logo: 'MS' },
    { name: 'Vivo', logo: 'VO' },
    { name: 'Nubank', logo: 'NU' },
  ];

  return (
    <div className="space-y-6">
      <p className="text-slate-400 text-sm font-medium">{title}</p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {companies.map((company) => (
          <div
            key={company.name}
            className="flex items-center justify-center p-4 bg-dark-800/40 backdrop-blur rounded-lg border border-dark-700 hover:border-primary-600/50 hover:bg-dark-800/60 transition-smooth group cursor-pointer"
          >
            <div className="text-center">
              <div className="w-12 h-12 mx-auto bg-gradient-to-br from-primary-400/20 to-primary-600/20 rounded-lg flex items-center justify-center mb-2 group-hover:from-primary-400/30 group-hover:to-primary-600/30 transition-smooth">
                <span className="text-xs font-bold text-primary-300">{company.logo}</span>
              </div>
              <p className="text-xs text-slate-300 font-medium">{company.name}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div className="pt-6 border-t border-dark-700" />
    </div>
  );
};
