import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface FavoriteItem {
  id: string;
  title: string;
  url: string;
  date: string;
  type: 'apod' | 'mars' | 'gallery';
  description?: string;
}

interface FavoritesStore {
  favorites: FavoriteItem[];
  addFavorite: (favorite: FavoriteItem) => void;
  removeFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
}

export const useFavoritesStore = create<FavoritesStore>()(
  persist(
    (set, get) => ({
      favorites: [],

      addFavorite: (favorite: FavoriteItem) => {
        set((state) => ({
          favorites: [...state.favorites.filter(f => f.id !== favorite.id), favorite],
        }));
      },

      removeFavorite: (id: string) => {
        set((state) => ({
          favorites: state.favorites.filter((f) => f.id !== id),
        }));
      },

      isFavorite: (id: string) => {
        return get().favorites.some((f) => f.id === id);
      },
    }),
    {
      name: "cosmic-favorites",
    }
  )
);
