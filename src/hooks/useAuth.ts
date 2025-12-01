import { useAuthStore } from '@/stores/auth-store';

export const useAuth = () => {
  const { user, login, logout, register, isLoading, isAuthenticated } = useAuthStore();

  return {
    user,
    isLoading,
    isAuthenticated,
    login,
    logout,
    register,
  };
};
