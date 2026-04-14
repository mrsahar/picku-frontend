
import React from 'react';

interface LogoProps {
  className?: string;
  light?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = "h-8", light = false }) => {
  return (
    <div className={`flex items-center gap-2 font-display font-bold text-2xl tracking-tight transition-opacity hover:opacity-90 ${className} ${light ? 'text-white' : 'text-primaryNavy'}`}>
      <img
        src="/public/assets/images/app_icon.png"
        alt="Picku"
        className="w-10 h-10"
      />
      <span>Picku</span>
    </div>
  );
};

export default Logo;
