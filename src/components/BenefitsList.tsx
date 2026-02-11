import React from 'react';

interface Benefit {
  title: string;
  description: string;
}

interface BenefitsListProps {
  benefits: Benefit[];
}

export const BenefitsList: React.FC<BenefitsListProps> = ({ benefits }) => {
  return (
    <div className="space-y-4">
      {benefits.map((benefit, index) => (
        <div
          key={index}
          className={`flex items-start space-x-4 animate-fade-in-up`}
          style={{ animationDelay: `${index * 100}ms` }}
        >
          {/* Check icon */}
          <div className="flex-shrink-0 mt-1">
            <div className="flex items-center justify-center h-6 w-6 rounded-full bg-primary-500/20">
              <svg className="h-4 w-4 text-primary-400" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <p className="text-slate-200 text-lg font-semibold leading-snug">
              {benefit.title}
            </p>
            {benefit.description && (
              <p className="text-slate-400 text-sm mt-1 leading-relaxed">
                {benefit.description}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
