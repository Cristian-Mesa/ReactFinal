import { apiClient } from "./apiClient";

export const productService = {
  getAll: async (page = 1, limit = 20) => {
    return apiClient.get(`/api/products?page=${page}&limit=${limit}`);
  },

  getById: async (id: string) => {
    return apiClient.get(`/api/products/${id}`);
  },

  create: async (data: any) => {
    return apiClient.post("/api/products", data);
  },

  update: async (id: string, data: any) => {
    return apiClient.patch(`/api/products/${id}`, data);
  },

  delete: async (id: string) => {
    return apiClient.delete(`/api/products/${id}`);
  },
};
