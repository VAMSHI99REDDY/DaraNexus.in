import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = "w-10 h-10" }) => {
  return (
    <img
      src="/logo.png"
      alt="Dara Nexus Logo"
      className={`animate-[spin_12s_linear_infinite] object-contain ${className}`}
    />
  );
};
