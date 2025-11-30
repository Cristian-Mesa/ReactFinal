import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Favorite } from "@/types/nasa";

interface FavoritesStore {
  favorites: Favorite[];
  addFavorite: (favorite: Favorite) => void;
  removeFavorite: (date: string) => void;
  isFavorite: (date: string) => boolean;
  getFavorites: () => Favorite[];
}

export const useFavoritesStore = create<FavoritesStore>()(
  persist(
    (set, get) => ({
      favorites: [],

      addFavorite: (favorite: Favorite) => {
        set((state) => ({
          favorites: [...state.favorites.filter(f => f.date !== favorite.date), favorite],
        }));
      },

      removeFavorite: (date: string) => {
        set((state) => ({
          favorites: state.favorites.filter((f) => f.date !== date),
        }));
      },

      isFavorite: (date: string) => {
        return get().favorites.some((f) => f.date === date);
      },

      getFavorites: () => {
        return get().favorites;
      },
    }),
    {
      name: "favorites-storage",
    }
  )
);
