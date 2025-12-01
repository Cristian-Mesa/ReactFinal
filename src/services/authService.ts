import { apiClient } from "./apiClient";

export const authService = {
  login: async (username: string, password: string) => {
    return apiClient.post("/api/auth/login", { username, password });
  },

  register: async (username: string, email: string, password: string) => {
    return apiClient.post("/api/auth/register", { username, email, password });
  },

  logout: async () => {
    return apiClient.post("/api/auth/logout");
  },

  getProfile: async () => {
    return apiClient.get("/api/auth/profile");
  },
};
