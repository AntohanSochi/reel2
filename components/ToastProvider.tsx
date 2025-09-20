import React from 'react';
import { useToastStore } from '../store/useToastStore';
import { Icon } from './Icon';

const ToastProvider: React.FC = () => {
  const { toasts, removeToast } = useToastStore();

  const icons = {
    success: <Icon name="checkCircle" className="text-[var(--success)]" />,
    error: <Icon name="alertCircle" className="text-[var(--danger)]" />,
    info: <Icon name="info" className="text-[var(--a3)]" />,
  };
  
  const borderColors = {
      success: 'border-[var(--success)]',
      error: 'border-[var(--danger)]',
      info: 'border-[var(--a3)]',
  }

  return (
    <div className="fixed top-24 right-4 z-[9999] w-full max-w-sm space-y-3">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`flex items-start gap-4 p-4 rounded-lg glassmorphism border-l-4 ${borderColors[toast.type]} shadow-lg animate-slide-in-right`}
        >
          <div className="flex-shrink-0">{icons[toast.type]}</div>
          <p className="flex-1 text-sm font-semibold text-[var(--text)]">{toast.message}</p>
          <button onClick={() => removeToast(toast.id)} className="p-1 -m-1 rounded-full text-[var(--muted)] hover:text-white">
            <Icon name="close" className="w-4 h-4"/>
          </button>
        </div>
      ))}
      {/* Fix: Removed non-standard 'jsx' prop from style tag to resolve TypeScript error. */}
      <style>{`
        @keyframes slide-in-right {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        .animate-slide-in-right {
          animation: slide-in-right 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }
      `}</style>
    </div>
  );
};

export default ToastProvider;