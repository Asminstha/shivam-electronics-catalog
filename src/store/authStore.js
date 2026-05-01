import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const ADMIN_PASSWORD = 'ShivamAdmin@123';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      adminName: '',

      login: (password, name = 'Admin') => {
        if (password === ADMIN_PASSWORD) {
          set({
            isAuthenticated: true,
            adminName: name,
          });
          return { success: true, message: 'Login successful' };
        }
        return { success: false, message: 'Invalid password' };
      },

      logout: () => {
        set({
          isAuthenticated: false,
          adminName: '',
        });
      },

      isAdmin: () => get().isAuthenticated,

      getAdminName: () => get().adminName,
    }),
    {
      name: 'auth-storage',
      version: 1,
    }
  )
);