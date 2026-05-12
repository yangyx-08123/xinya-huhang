import { create } from 'zustand';

interface AuthState {
  isLoggedIn: boolean;
  currentRole: string;
  login: (role: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isLoggedIn: false,
  currentRole: '',
  login: (role: string) => set({ isLoggedIn: true, currentRole: role }),
  logout: () => set({ isLoggedIn: false, currentRole: '' }),
}));
