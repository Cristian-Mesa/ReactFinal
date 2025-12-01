import { useAuth as useAuthStore } from '@/lib/auth-store';

/**
 * Custom Hook para autenticación
 * Encapsula la lógica de autenticación del store
 */
export const useAuth = () => {
  const { user, login, logout, register, isLoading } = useAuthStore();

  return {
    user,
    isLoading,
    login,
    logout,
    register,
    isAuthenticated: !!user,
  };
};
