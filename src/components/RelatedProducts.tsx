"use client";

import ProductGrid from "@/components/ProductGrid";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/types/product";

interface RelatedProductsProps {
  products: Product[];
}

export default function RelatedProducts({ products }: RelatedProductsProps) {
  const { addItem } = useCart();
  if (products.length === 0) {
    return null;
  }

  return (
    <section className="mt-8" aria-labelledby="related-products-heading">
      <h2
        className="mb-5 text-2xl font-bold text-primary-dark"
        id="related-products-heading"
      >
        You may also like
      </h2>
      <ProductGrid
        onAddToCart={(product) => addItem(product.id, 1)}
        products={products}
      />
    </section>
  );
}
