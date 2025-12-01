import { useFavorites as useFavoritesStore } from '@/stores/favorites-store';

export const useFavorites = () => {
  const { favorites, addFavorite, removeFavorite, isFavorite } = useFavoritesStore();

  return {
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite,
    totalFavorites: favorites.length,
  };
};
