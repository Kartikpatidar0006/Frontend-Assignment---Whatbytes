"use client";

import Image from "next/image";
import Link from "next/link";
import StarRating from "@/components/StarRating";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
}

export default function ProductCard({
  product,
  onAddToCart,
}: ProductCardProps) {
  return (
    <article className="flex h-full min-w-0 flex-col rounded-xl bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
      <Link
        aria-label={`View ${product.title}`}
        className="relative aspect-square overflow-hidden rounded-lg bg-page-background"
        href={`/product/${product.id}`}
      >
        <Image
          alt={product.title}
          className="object-contain p-4"
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 33vw"
          src={product.image}
          unoptimized={product.image.toLowerCase().endsWith(".svg")}
        />
      </Link>

      <Link
        className="mt-3 line-clamp-2 text-base font-semibold leading-5 text-[#0F172A]"
        href={`/product/${product.id}`}
      >
        {product.title}
      </Link>
      <p className="mt-1 text-lg font-bold text-[#0F172A]">${product.price}</p>

      <div className="mt-2 flex items-center gap-1.5">
        <StarRating rating={product.rating} size="sm" />
        <span aria-hidden="true" className="text-sm text-gray-500">
          {product.rating.toFixed(1)}
        </span>
      </div>

      <button
        className="mt-auto w-full rounded-lg bg-primary py-2.5 font-medium text-white transition-colors hover:bg-[#094a8c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark active:scale-[0.98]"
        onClick={() => onAddToCart?.(product)}
        type="button"
      >
        Add to Cart
      </button>
    </article>
  );
}
