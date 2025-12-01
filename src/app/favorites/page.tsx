"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/auth-store";
import { useFavorites } from "@/lib/favorites-store";
import { Heart } from "lucide-react";

export default function FavoritesPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const { favorites } = useFavorites();

  useEffect(() => {
    if (!isAuthenticated) router.push("/auth/login");
  }, [isAuthenticated, router]);

  if (!isAuthenticated) return null;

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
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favorites.map((fav) => (
              <div key={fav.id} className="group relative aspect-video rounded-lg overflow-hidden border border-slate-700 bg-slate-900">
                <img src={fav.url} alt={fav.title} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent flex flex-col justify-end p-3">
                  <p className="text-xs text-blue-400 uppercase font-semibold mb-1">{fav.type}</p>
                  <h4 className="text-sm font-bold text-white line-clamp-1">{fav.title}</h4>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
