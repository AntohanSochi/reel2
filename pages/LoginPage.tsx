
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
  const [isLoading, setIsLoading] = useState(true);
  const [statusMessage, setStatusMessage] = useState('Initializing Telegram...');

  useEffect(() => {
    // If user is already logged in, redirect away from login page
    if (jwt) {
      navigate('/home', { replace: true });
      return;
    }

    // Attempt automatic login when the Telegram SDK is ready and initData is available
    if (isReady && initData) {
      const autoLogin = async () => {
        setStatusMessage('Authenticating with Telegram...');
        setIsLoading(true);
        try {
          const { jwt, user } = await authTWA(initData);
          setSession(jwt, user);
          addToast(`Welcome back, ${user.tgUser.first_name}!`, 'success');
          // Important: use replace to prevent user from going back to login page
          navigate('/home', { replace: true });
        } catch (error) {
          addToast('Login failed. Please try again.', 'error');
          console.error(error);
          setStatusMessage('Authentication failed. Please try reloading.');
          setIsLoading(false);
        }
      };
      autoLogin();
    } else if (isReady && !initData) {
        // Handle case where app is opened outside of Telegram
        setStatusMessage('Please open this app within Telegram to log in.');
        setIsLoading(false);
    }

  }, [isReady, initData, jwt, navigate, setSession, addToast]);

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
            <div className="flex flex-col items-center justify-center h-24">
                {isLoading && <Spinner />}
                <p className={`mt-4 text-[var(--muted)] ${isLoading ? 'animate-pulse' : ''}`}>{statusMessage}</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
