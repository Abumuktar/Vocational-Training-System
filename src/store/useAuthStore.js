import { create } from 'zustand';

const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  isOnboarded: false,

  login: (userData) => set({
    user: userData,
    isAuthenticated: true,
  }),

  logout: () => set({
    user: null,
    isAuthenticated: false,
    isOnboarded: false,
  }),

  completeOnboarding: (preferences) => set((state) => ({
    isOnboarded: true,
    user: { ...state.user, ...preferences },
  })),

  updateProfile: (updates) => set((state) => ({
    user: { ...state.user, ...updates },
  })),
}));

export default useAuthStore;
