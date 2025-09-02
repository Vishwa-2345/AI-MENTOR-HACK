import React from 'react';
import { GraduationCap } from 'lucide-react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({ size = 'md' }) => {
  const sizeClasses = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl'
  };

  const iconSizes = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-10 h-10'
  };

  return (
    <div className="flex items-center space-x-2">
      <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg">
        <GraduationCap className={`${iconSizes[size]} text-white`} />
      </div>
      <span className={`${sizeClasses[size]} font-bold bg-gradient-to-r from-blue-600 to-purple-600 
                       bg-clip-text text-transparent`}>
        K Mentor
      </span>
    </div>
  );
};