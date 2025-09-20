
import React from 'react';
import { useTelegram } from '../hooks/useTelegram';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
  isLoading?: boolean;
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className = '', isLoading = false, ...props }) => {
  const { hapticFeedback } = useTelegram();

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!props.disabled && !isLoading) {
      hapticFeedback.impactOccurred('medium');
    }
    if (props.onClick) {
      props.onClick(e);
    }
  };

  const baseClasses = 'w-full text-center px-6 py-3 rounded-xl font-bold text-base transition-all duration-300 flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[var(--bg)]';
  const disabledClasses = 'opacity-50 cursor-not-allowed';

  const variantClasses = {
    primary: 'text-white bg-[var(--brand-gradient)] bg-size-200 bg-pos-0 hover:bg-pos-100 focus:ring-[var(--a1)]',
    secondary: 'bg-[var(--surface)] text-[var(--muted)] border border-[var(--border)] hover:bg-[var(--elevated)] hover:text-white focus:ring-[var(--a3)]',
  };

  // Simple CSS for background-position transition (add to global styles if needed)
  // .bg-size-200 { background-size: 200% auto; }
  // .bg-pos-0 { background-position: 0% 50%; }
  // .bg-pos-100 { background-position: 100% 50%; }

  return (
    <button
      {...props}
      onClick={handleClick}
      disabled={props.disabled || isLoading}
      className={`${baseClasses} ${variantClasses[variant]} ${isLoading || props.disabled ? disabledClasses : ''} ${className}`}
      style={{
        backgroundSize: variant === 'primary' ? '200% auto' : undefined,
        transition: 'background-position 0.5s ease'
      }}
    >
      {isLoading ? (
        <>
            <div className="w-5 h-5 border-2 border-white/50 border-t-white rounded-full animate-spin"></div>
            <span>Processing...</span>
        </>
      ) : (
        children
      )}
    </button>
  );
};

export default Button;
