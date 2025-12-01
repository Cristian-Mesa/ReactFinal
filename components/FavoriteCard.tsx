"use client";

import { Heart } from "lucide-react";
import { useFavoritesStore } from "@/lib/favorites-store";
import type { Favorite } from "@/types/nasa.types";

interface FavoriteCardProps {
  favorite: Favorite;
}

export default function FavoriteCard({ favorite }: FavoriteCardProps) {
  const { removeFavorite } = useFavoritesStore();

  return (
    <div className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700 hover:border-slate-600 transition group">
      {/* Image */}
      <div className="relative overflow-hidden h-48 bg-slate-900">
        {favorite.media_type === "image" ? (
          <img
            src={favorite.url}
            alt={favorite.title}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-slate-700">
            <span className="text-slate-400">Video Content</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <div className="flex justify-between items-start gap-2">
          <h3 className="font-semibold text-white line-clamp-2 flex-1">
            {favorite.title}
          </h3>
          <button
            onClick={() => removeFavorite(favorite.date)}
            className="text-red-500 hover:text-red-400 transition flex-shrink-0"
          >
            <Heart className="w-5 h-5" fill="currentColor" />
          </button>
        </div>

        <p className="text-sm text-slate-400">{favorite.date}</p>

        {favorite.copyright && (
          <p className="text-xs text-slate-500">© {favorite.copyright}</p>
        )}

        <p className="text-sm text-slate-300 line-clamp-2">
          {favorite.explanation}
        </p>
      </div>
    </div>
  );
}
