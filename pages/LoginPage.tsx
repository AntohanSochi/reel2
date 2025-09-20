
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTelegram } from '../hooks/useTelegram';
import { useAuthStore } from '../store/useAuthStore';
import { authTWA } from '../services/api';
import { useToastStore } from '../store/useToastStore';
import { Icon } from '../components/Icon';
import Spinner from '../components/Spinner';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { initData, isReady } = useTelegram();
  const { setSession, jwt } = useAuthStore();
  const addToast = useToastStore((state) => state.addToast);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // If user is already logged in, redirect away from login page
    if (jwt) {
      navigate('/home');
    }
  }, [jwt, navigate]);
  
  const handleLogin = async () => {
    if (!initData) {
      addToast('Telegram data not available. Please open this app through Telegram.', 'error');
      return;
    }

    setIsLoading(true);
    try {
      const { jwt, user } = await authTWA(initData);
      setSession(jwt, user);
      addToast(`Welcome back, ${user.tgUser.first_name}!`, 'success');
      navigate('/home');
    } catch (error) {
      addToast('Login failed. Please try again later.', 'error');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 text-center">
      <div className="max-w-md w-full">
        <Icon name="logo" className="w-20 h-20 mx-auto brand-gradient-text" />
        <h1 className="text-4xl font-extrabold mt-4 brand-gradient-text">
          ReelGenixBloggerKit
        </h1>
        <p className="text-lg text-[var(--muted)] mt-2">
          Your AI-powered toolkit for viral content creation.
        </p>
        <div className="mt-12">
          {isLoading ? (
            <div className="flex flex-col items-center">
                <Spinner />
                <p className="mt-4 text-[var(--muted)] animate-pulse">Authenticating with Telegram...</p>
            </div>
          ) : (
             isReady ? (
                <button
                    onClick={handleLogin}
                    className="w-full max-w-xs mx-auto text-center px-6 py-4 rounded-xl font-bold text-lg text-white transition-all duration-300 flex items-center justify-center gap-3 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[var(--bg)] focus:ring-[var(--a3)] bg-[var(--surface)] border border-[var(--border)] hover:bg-[var(--elevated)] hover:-translate-y-1"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" viewBox="0 0 24 24"><path fill="#0088cc" d="m9.417 15.181-.397 5.584c.568 0 .814-.244 1.109-.537l2.663-2.545 5.518 4.041c1.012.564 1.725.267 1.998-.931L23.43 3.682c.272-1.21-.488-1.722-1.284-1.435L1.15 8.94c-1.21.49-1.201 1.161-.224 1.455l5.882 1.833 13.98-8.803c.666-.423 1.268-.205.747.229Z"/></svg>
                    Login via Telegram
                </button>
             ) : (
                <div className="text-[var(--muted)]">Initializing Telegram...</div>
             )
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
