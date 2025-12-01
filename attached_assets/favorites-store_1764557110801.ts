import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface FavoriteItem {
  id: string;
  title: string;
  url: string;
  date: string;
  type: 'apod' | 'mars' | 'gallery';
  description?: string;
  media_type?: 'image' | 'video';
  copyright?: string;
  explanation?: string;
}

interface FavoritesState {
  favorites: FavoriteItem[];
  addFavorite: (item: FavoriteItem) => void;
  removeFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
}

export const useFavorites = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],
      addFavorite: (item) => set((state) => ({ favorites: [...state.favorites.filter(f => f.id !== item.id), item] })),
      removeFavorite: (id) => set((state) => ({ favorites: state.favorites.filter((i) => i.id !== id) })),
      isFavorite: (id) => get().favorites.some((i) => i.id === id),
    }),
    {
      name: "cosmic-favorites",
    }
  )
);