import { useEffect, useState } from 'react';

// Fix: Add Telegram to Window interface to avoid TypeScript errors.
declare global {
  interface Window {
    Telegram: any;
  }
}

// It's safe to assume window.Telegram.WebApp exists in the target environment.
const tg = window.Telegram.WebApp;

export function useTelegram() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const onReady = () => {
      tg.expand();
      setIsReady(true);
    };

    if (tg.isReady) {
      onReady();
    } else {
      tg.ready(onReady);
    }

    return () => {
      // It's good practice to remove the event listener, though ready() is usually a one-time event.
    };
  }, []);

  const hapticFeedback = {
    impactOccurred: (style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft') => {
      if (tg.HapticFeedback) {
        tg.HapticFeedback.impactOccurred(style);
      }
    },
    notificationOccurred: (type: 'error' | 'success' | 'warning') => {
      if (tg.HapticFeedback) {
        tg.HapticFeedback.notificationOccurred(type);
      }
    },
    selectionChanged: () => {
      if (tg.HapticFeedback) {
        tg.HapticFeedback.selectionChanged();
      }
    },
  };
  
  const openLink = (url: string) => {
    tg.openLink(url);
  };
  
  const closeApp = () => {
    tg.close();
  };

  return {
    tg,
    user: tg.initDataUnsafe?.user,
    initData: tg.initData,
    initDataUnsafe: tg.initDataUnsafe,
    isReady,
    hapticFeedback,
    openLink,
    closeApp
  };
}