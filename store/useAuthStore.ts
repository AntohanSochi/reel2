

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { User } from '../types';

interface AuthState {
  jwt: string | null;
  user: User | null;
  setSession: (jwt: string, user: User) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      jwt: null,
      user: null,
      setSession: (jwt, user) => set({ jwt, user }),
      logout: () => set({ jwt: null, user: null }),
    }),
    {
      name: 'reelgenix-auth-storage', // name of the item in the storage (must be unique)
      // Fix: The `getStorage` property is deprecated. Use `storage` with `createJSONStorage` instead.
      storage: createJSONStorage(() => sessionStorage), // (optional) by default, 'localStorage' is used
    }
  )
);