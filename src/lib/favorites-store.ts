import { create } from 'zustand';

export interface FavoriteItem {
  id: string;
  title: string;
  url: string;
  date: string;
  type: 'apod' | 'gallery';
  description: string;
}

interface FavoritesStore {
  favorites: FavoriteItem[];
  addFavorite: (item: FavoriteItem) => void;
  removeFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
}

export const useFavorites = create<FavoritesStore>((set, get) => ({
  favorites: typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('favorites') || '[]') : [],

  addFavorite: (item: FavoriteItem) => {
    set((state) => {
      const updated = [...state.favorites, item];
      localStorage.setItem('favorites', JSON.stringify(updated));
      return { favorites: updated };
    });
  },

  removeFavorite: (id: string) => {
    set((state) => {
      const updated = state.favorites.filter((f) => f.id !== id);
      localStorage.setItem('favorites', JSON.stringify(updated));
      return { favorites: updated };
    });
  },

  isFavorite: (id: string) => get().favorites.some((f) => f.id === id),
}));
