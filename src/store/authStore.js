import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      phone: '',
      otp: '',
      
      // Actions
      setLoading: (loading) => set({ isLoading: loading }),
      
      setPhone: (phone) => set({ phone }),
      
      setOTP: (otp) => set({ otp }),
      
      login: (userData) => {
        set({
          user: userData,
          isAuthenticated: true,
          isLoading: false,
          phone: '',
          otp: ''
        });
      },
      
      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          isLoading: false,
          phone: '',
          otp: ''
        });
      },
      
      updateProfile: (updatedData) => {
        const currentUser = get().user;
        if (currentUser) {
          set({
            user: { ...currentUser, ...updatedData }
          });
        }
      },
      
      verifyOTP: (otp, userData) => {
        if (otp === get().otp) {
          get().login(userData);
          return true;
        }
        return false;
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated
      })
    }
  )
);