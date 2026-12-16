import { PackageSearch } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import type { Product } from "@/types/product";

interface ProductGridProps {
  products: Product[];
  onAddToCart?: (product: Product) => void;
  onClearFilters?: () => void;
}

export default function ProductGrid({
  products,
  onAddToCart,
  onClearFilters,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center py-12 text-center">
        <PackageSearch aria-hidden="true" className="size-10 text-gray-400" />
        <h2 className="mt-4 text-lg font-semibold text-primary-dark">
          No products found
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Try adjusting your filters or search.
        </p>
        {onClearFilters && (
          <button
            className="mt-4 text-sm font-medium text-primary hover:underline"
            onClick={onClearFilters}
            type="button"
          >
            Clear filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          onAddToCart={onAddToCart}
          product={product}
        />
      ))}
    </div>
  );
}
