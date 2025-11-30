import { useFavoritesStore } from "@/stores/favoritesStore";

export const useFavorites = () => {
  const favorites = useFavoritesStore();
  return favorites;
};
