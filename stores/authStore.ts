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
  isLoading: boolean;
  login: (username: string, password: string) => Promise<void>;
  register: (username: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isLoading: false,

      login: async (username: string, password: string) => {
        set({ isLoading: true });
        // Visual auth - no backend needed
        if (username && password) {
          const user: User = {
            id: Math.random().toString(36).substr(2, 9),
            username,
            email: `${username}@nasa.gov`,
            role: username === "admin" ? "admin" : "user",
          };
          set({ user, isLoading: false });
        }
      },

      register: async (username: string, email: string, password: string) => {
        set({ isLoading: true });
        // Visual auth - no backend needed
        if (username && email && password) {
          const user: User = {
            id: Math.random().toString(36).substr(2, 9),
            username,
            email,
            role: "user",
          };
          set({ user, isLoading: false });
        }
      },

      logout: async () => {
        set({ user: null });
      },

      checkAuth: async () => {
        // Check if user exists in localStorage (persistence)
      },
    }),
    {
      name: "cosmic-auth",
      partialize: (state) => ({ user: state.user }),
    }
  )
);
