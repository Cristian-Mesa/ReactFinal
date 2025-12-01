import { create } from 'zustand';

interface ProductState {
  products: any[];
  selectedProduct: any | null;
  setProducts: (products: any[]) => void;
  setSelectedProduct: (product: any | null) => void;
  addProduct: (product: any) => void;
  removeProduct: (id: string) => void;
}

export const useProductStore = create<ProductState>((set) => ({
  products: [],
  selectedProduct: null,

  setProducts: (products) => set({ products }),

  setSelectedProduct: (product) => set({ selectedProduct: product }),

  addProduct: (product) =>
    set((state) => ({ products: [...state.products, product] })),

  removeProduct: (id) =>
    set((state) => ({
      products: state.products.filter((p) => p.id !== id),
    })),
}));
