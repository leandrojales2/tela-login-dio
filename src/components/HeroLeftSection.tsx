import React from 'react';
import { BenefitsList } from './BenefitsList';
import { CompanyLogos } from './CompanyLogos';
import { SocialProof } from './SocialProof';

interface HeroLeftSectionProps {
  onCreateAccountClick?: () => void;
}

export const HeroLeftSection: React.FC<HeroLeftSectionProps> = ({ onCreateAccountClick }) => {
  const benefits = [
    {
      title: '+1.750 cursos, bootcamps e formações',
      description: 'Aprenda com os melhores instrutores do mercado',
    },
    {
      title: 'Certificados reconhecidos por grandes empresas',
      description: 'Valide suas habilidades com certificações profissionais',
    },
    {
      title: '+10.000 pessoas contratadas',
      description: 'Transforme sua carreira com nossos programas',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-dark flex flex-col justify-between p-6 sm:p-10 lg:p-12">
      <div className="space-y-10 flex-1 flex flex-col justify-center">
        {/* Headline */}
        <div className="space-y-6">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight animate-slide-in-left">
            Domine as tecnologias utilizadas pelas{' '}
            <span className="text-gradient">empresas mais inovadoras</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl leading-relaxed animate-fade-in-up">
            Acelere sua carreira com os melhores cursos, bootcamps e certificações de tecnologia do Brasil.
          </p>

          {/* CTA Button */}
          <div className="pt-4">
            <button
              onClick={onCreateAccountClick}
              className="inline-block px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-bold text-lg rounded-lg hover:from-primary-700 hover:to-primary-800 transition-smooth shadow-xl hover:shadow-2xl hover:shadow-primary-600/30 transform hover:-translate-y-1 animate-fade-in-up"
            >
              Começar agora
            </button>
          </div>
        </div>

        {/* Benefits */}
        <div className="space-y-8">
          <BenefitsList benefits={benefits} />
        </div>
      </div>

      {/* Bottom section */}
      <div className="space-y-8 mt-8 lg:mt-0">
        {/* Company Logos */}
        <CompanyLogos />

        {/* Social Proof */}
        <SocialProof
          avatarCount={5}
          text="Mais de 1.500.000 de talentos confiam em nossos programas"
          rating={4.5}
        />
      </div>
    </div>
  );
};
