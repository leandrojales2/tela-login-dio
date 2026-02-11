import React from 'react';

interface SocialProofProps {
  avatarCount?: number;
  text?: string;
  rating?: number;
}

export const SocialProof: React.FC<SocialProofProps> = ({
  avatarCount = 5,
  text = "Mais de 1.500.000 de talentos confiam em nós",
  rating = 4.5,
}) => {
  const avatarColors = [
    'bg-gradient-to-br from-blue-400 to-blue-600',
    'bg-gradient-to-br from-purple-400 to-purple-600',
    'bg-gradient-to-br from-pink-400 to-pink-600',
    'bg-gradient-to-br from-green-400 to-green-600',
    'bg-gradient-to-br from-orange-400 to-orange-600',
  ];

  const getInitials = (index: number) => {
    const names = ['João', 'Maria', 'Pedro', 'Ana', 'Carlos'];
    return names[index].substring(0, 2).toUpperCase();
  };

  return (
    <div className="space-y-6">
      <div>
        {/* Avatars */}
        <div className="flex items-center mb-4">
          <div className="flex -space-x-3">
            {Array.from({ length: avatarCount }).map((_, index) => (
              <div
                key={index}
                className={`w-12 h-12 rounded-full ${avatarColors[index % avatarColors.length]} flex items-center justify-center text-white font-bold text-xs border-2 border-dark-800 hover:scale-110 transition-smooth hover:z-10 cursor-pointer`}
              >
                {getInitials(index)}
              </div>
            ))}
          </div>
        </div>

        {/* Text */}
        <p className="text-slate-200 text-lg font-semibold leading-snug mb-4">
          {text}
        </p>

        {/* Rating */}
        <div className="flex items-center space-x-2">
          <div className="flex space-x-1">
            {Array.from({ length: 5 }).map((_, index) => (
              <svg
                key={index}
                className={`w-5 h-5 ${
                  index < Math.floor(rating) ? 'text-yellow-400' : 'text-slate-600'
                }`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-slate-400 text-sm font-medium">{rating.toFixed(1)} / 5.0</span>
        </div>
      </div>
    </div>
  );
};
