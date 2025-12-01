import { ProductCard } from "./ProductCard";

interface Product {
  id: string;
  title: string;
  image: string;
  description?: string;
  isFavorite?: boolean;
}

interface ProductListProps {
  products: Product[];
  onFavorite?: (id: string) => void;
  isLoading?: boolean;
}

export function ProductList({
  products,
  onFavorite,
  isLoading = false,
}: ProductListProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="aspect-square bg-slate-800/50 border border-slate-700 rounded-lg animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-400">No se encontraron productos</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          {...product}
          onFavorite={() => onFavorite?.(product.id)}
        />
      ))}
    </div>
  );
}
