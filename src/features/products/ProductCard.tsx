import { Heart } from "lucide-react";

interface ProductCardProps {
  id: string;
  title: string;
  image: string;
  description?: string;
  isFavorite?: boolean;
  onFavorite?: () => void;
}

export function ProductCard({
  id,
  title,
  image,
  description,
  isFavorite = false,
  onFavorite,
}: ProductCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-lg bg-slate-800/50 border border-slate-700 hover:border-blue-600/50 transition-all duration-200">
      <div className="aspect-square overflow-hidden bg-slate-900">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
        />
      </div>

      <div className="p-4 space-y-2">
        <h3 className="font-semibold text-white line-clamp-2">{title}</h3>
        {description && (
          <p className="text-sm text-slate-400 line-clamp-2">{description}</p>
        )}

        <button
          onClick={onFavorite}
          className={`w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg transition-all ${
            isFavorite
              ? "bg-red-600/20 text-red-400 border border-red-600/50"
              : "bg-slate-700/50 text-slate-300 border border-slate-600 hover:border-red-600/50"
          }`}
        >
          <Heart className="w-4 h-4" fill={isFavorite ? "currentColor" : "none"} />
          {isFavorite ? "Favorito" : "Agregar"}
        </button>
      </div>
    </div>
  );
}
