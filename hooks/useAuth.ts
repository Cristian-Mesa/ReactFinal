import { useAuthStore } from "@/stores/authStore";

export const useAuth = () => {
  const auth = useAuthStore();
  return auth;
};
