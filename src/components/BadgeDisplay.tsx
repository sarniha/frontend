import React from 'react';
import { Badge } from '../types/contribution';

interface BadgeDisplayProps {
  badge: Badge;
  size?: 'sm' | 'md' | 'lg';
  showAnimation?: boolean;
}

export const BadgeDisplay: React.FC<BadgeDisplayProps> = ({ 
  badge, 
  size = 'md',
  showAnimation = false 
}) => {
  const sizeClasses = {
    sm: 'w-12 h-12 text-lg',
    md: 'w-16 h-16 text-2xl',
    lg: 'w-24 h-24 text-4xl'
  };

  return (
    <div className="flex flex-col items-center space-y-3 group">
      <div 
        className={`
          ${sizeClasses[size]} 
          ${badge.earned ? badge.color : 'bg-gray-300'} 
          rounded-2xl flex items-center justify-center text-white font-bold shadow-xl
          ${showAnimation && badge.earned ? 'animate-pulse-glow' : ''}
          ${!badge.earned ? 'opacity-50' : ''}
          transition-all duration-500 hover:scale-110 hover:rotate-12 cursor-pointer
          ${badge.earned ? 'hover:shadow-2xl' : ''}
          ${badge.earned ? 'hover:shadow-2xl' : ''}
        `}
      >
        <span className="filter drop-shadow-lg transform group-hover:scale-110 transition-transform duration-300">{badge.icon}</span>
      </div>
      <div className="text-center">
        <p className={`font-bold text-base ${badge.earned ? 'text-gray-900' : 'text-gray-500'} group-hover:text-indigo-600 transition-colors duration-300`}>
          {badge.name}
        </p>
        <p className="text-sm text-gray-600 max-w-28 text-center leading-relaxed">
          {badge.description}
        </p>
        {badge.earned && badge.earnedDate && (
          <p className="text-xs text-green-600 font-medium mt-1">
            Earned {badge.earnedDate.toLocaleDateString()}
          </p>
        )}
        {badge.earned && badge.earnedDate && (
          <p className="text-xs text-green-600 font-medium mt-1">
            Earned {badge.earnedDate.toLocaleDateString()}
          </p>
        )}
      </div>
    </div>
  );
};