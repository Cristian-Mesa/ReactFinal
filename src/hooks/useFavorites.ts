import { useFavorites as useFavoritesStore } from '@/lib/favorites-store';

/**
 * Custom Hook para gestionar favoritos
 * Proporciona acceso a los favoritos y sus operaciones
 */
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
