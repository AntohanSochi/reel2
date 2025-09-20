import React from 'react';
import { Icon } from './Icon';
import { useTelegram } from '../hooks/useTelegram';
import { useAuthStore } from '../store/useAuthStore';

interface HeaderProps {
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const { hapticFeedback } = useTelegram();
  const { user } = useAuthStore();

  const handleMenuClick = () => {
    hapticFeedback.impactOccurred('light');
    onMenuClick();
  };
  
  return (
    <header className="fixed top-0 left-0 right-0 h-20 z-40 glassmorphism gradient-border-bottom flex items-center justify-between px-4 sm:px-6">
       <div className="flex items-center gap-2">
         <Icon name="logo" className="w-8 h-8"/>
         <span className="text-xl font-bold brand-gradient-text">
            {(import.meta.env?.VITE_BRAND_NAME) || 'ReelGenix'}
         </span>
       </div>

       <div className="flex items-center gap-4">
        {user && (
          <div className="hidden sm:flex items-center gap-2 text-sm bg-[var(--surface)] px-3 py-1.5 rounded-full border border-[var(--border)]">
              <Icon name="zap" className="w-4 h-4 text-[var(--a4)]" />
              <span>{user.generationsLeft} left</span>
          </div>
        )}
        <button
            onClick={handleMenuClick}
            className="w-11 h-11 rounded-full flex items-center justify-center bg-[var(--surface)] border border-[var(--border)] group transition-all duration-300 hover:bg-[var(--elevated)] focus:outline-none focus:ring-2 focus:ring-[var(--a1)]"
            style={{
                boxShadow: '0 0 12px rgba(162, 89, 255, 0.3), 0 0 24px rgba(106, 0, 255, 0.2)',
            }}
            aria-label="Open menu"
          >
            <Icon name="menu" className="w-6 h-6 text-[var(--muted)] group-hover:text-[var(--text)] transition-colors"/>
        </button>
       </div>
    </header>
  );
};

export default Header;