import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Favorite } from '@/types/common.types';

interface FavoritesState {
  favorites: Favorite[];
  addFavorite: (item: Favorite) => void;
  removeFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
}

export const useFavorites = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],
      addFavorite: (item) => set((state) => ({
        favorites: [...state.favorites.filter(f => f.id !== item.id), item]
      })),
      removeFavorite: (id) => set((state) => ({
        favorites: state.favorites.filter((i) => i.id !== id)
      })),
      isFavorite: (id) => get().favorites.some((i) => i.id === id),
    }),
    {
      name: 'cosmic-favorites',
    }
  )
);
