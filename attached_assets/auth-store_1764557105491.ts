import { create } from "zustand";
import { persist } from "zustand/middleware";

interface User {
  id: string;
  username: string;
  email: string;
  role: "admin" | "user";
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<void>;
  register: (username: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  checkAuth: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (username: string, password: string) => {
        set({ isLoading: true });
        if (username && password) {
          const user: User = {
            id: Math.random().toString(36).substr(2, 9),
            username,
            email: `${username}@nasa.gov`,
            role: username === "admin" ? "admin" : "user",
          };
          set({ user, isAuthenticated: true, isLoading: false });
        }
      },

      register: async (username: string, email: string, password: string) => {
        set({ isLoading: true });
        if (username && email && password) {
          const user: User = {
            id: Math.random().toString(36).substr(2, 9),
            username,
            email,
            role: "user",
          };
          set({ user, isAuthenticated: true, isLoading: false });
        }
      },

      logout: () => {
        set({ user: null, isAuthenticated: false });
      },

      checkAuth: () => {},
    }),
    {
      name: "cosmic-auth",
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
);