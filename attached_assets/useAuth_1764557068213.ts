import { useAuthStore } from '@/stores/auth-store';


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
