"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/authStore";
import { useFavoritesStore } from "@/stores/favoritesStore";
import FavoriteCard from "@/components/FavoriteCard";
import { Heart } from "lucide-react";

export default function FavoritesPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const { favorites } = useFavoritesStore();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/auth/login");
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center gap-3 mb-8">
          <Heart className="w-8 h-8 text-red-500" fill="currentColor" />
          <h1 className="text-4xl font-bold text-white">My Favorites</h1>
        </div>

        {favorites.length === 0 ? (
          <div className="text-center py-20 text-slate-300">
            <p className="text-xl mb-4">No favorites yet</p>
            <p className="text-slate-400">
              Save some images to see them here
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favorites.map((favorite) => (
              <FavoriteCard key={favorite.date} favorite={favorite} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
