
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  interactive?: boolean;
}

const Card: React.FC<CardProps> = ({ children, className = '', onClick, interactive = false }) => {
  const baseClasses = 'bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 transition-all duration-300';
  const interactiveClasses = interactive 
    ? 'cursor-pointer hover:-translate-y-1 hover:shadow-[0_10px_30px_-5px_rgba(162,89,255,0.2)]' 
    : '';

  return (
    <div className={`${baseClasses} ${interactiveClasses} ${className}`} onClick={onClick}>
      {children}
    </div>
  );
};

export default Card;
