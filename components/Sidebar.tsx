
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { useTelegram } from '../hooks/useTelegram';
import { getVisibleNavLinks } from '../constants/navigation';
import { Icon } from './Icon';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { user, logout: authLogout } = useAuthStore();
  const navigate = useNavigate();
  const { hapticFeedback, closeApp } = useTelegram();
  const visibleNavLinks = getVisibleNavLinks(user);

  const handleLogout = () => {
    hapticFeedback.impactOccurred('medium');
    authLogout();
    navigate('/login');
    // Optionally close the web app entirely
    // closeApp();
  };

  const handleLinkClick = () => {
    hapticFeedback.selectionChanged();
    onClose();
  };

  return (
    <>
      <div
        className={`fixed inset-0 bg-black/60 z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        className={`fixed top-0 right-0 h-full w-[280px] z-50 glassmorphism border-l border-[var(--border)] flex flex-col transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-4 flex items-center justify-between border-b border-[var(--border)]">
           <h2 className="text-lg font-bold">Menu</h2>
           <button onClick={onClose} className="p-2 -mr-2 rounded-full hover:bg-[var(--surface)]">
             <Icon name="close" />
           </button>
        </div>
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {visibleNavLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={handleLinkClick}
              className={({ isActive }) =>
                `flex items-center gap-4 px-4 py-3 rounded-lg text-[var(--muted)] hover:text-white hover:bg-[var(--surface)] transition-all duration-200 relative ${
                    isActive ? 'text-white bg-[var(--surface)]' : ''
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && <div className="absolute left-0 top-0 bottom-0 w-1 rounded-r-full bg-[var(--a1)]"></div>}
                  {link.icon}
                  <span className="font-semibold">{link.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t border-[var(--border)]">
          {user && (
            <div className="flex items-center gap-3 mb-4">
              <img src={user.tgUser.photo_url || `https://picsum.photos/seed/${user.tgUser.id}/40`} alt="avatar" className="w-10 h-10 rounded-full" />
              <div>
                <p className="font-semibold text-white">{user.tgUser.first_name}</p>
                <p className="text-xs text-[var(--muted)] capitalize">{user.plan} Plan</p>
              </div>
            </div>
          )}
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 text-center px-4 py-3 rounded-lg bg-[var(--elevated)] hover:bg-red-500/20 text-[var(--danger)] transition-colors duration-200"
          >
            <Icon name="logout" />
            <span className="font-bold">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
