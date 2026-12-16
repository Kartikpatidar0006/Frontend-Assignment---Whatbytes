"use client";

import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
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
          unoptimized
        />
      </Link>

      <Link
        className="mt-3 line-clamp-2 text-base font-semibold leading-5 text-[#0F172A]"
        href={`/product/${product.id}`}
      >
        {product.title}
      </Link>
      <p className="mt-1 text-lg font-bold text-[#0F172A]">${product.price}</p>

      <div
        aria-label={`${product.rating} out of 5 stars`}
        className="mt-2 flex items-center gap-1.5"
      >
        <div className="flex items-center gap-0.5">
          {Array.from({ length: 5 }, (_, index) => {
            const starRating = product.rating - index;
            const isFull = starRating >= 1;
            const isHalf = !isFull && starRating >= 0.5;

            return (
              <span
                aria-hidden="true"
                className="relative inline-flex size-3.5"
                key={index}
              >
                <Star
                  className="absolute inset-0 size-3.5 text-gray-300"
                  fill="currentColor"
                  strokeWidth={1.5}
                />
                {(isFull || isHalf) && (
                  <span
                    className={`absolute inset-y-0 left-0 overflow-hidden ${
                      isHalf ? "w-1/2" : "w-full"
                    }`}
                  >
                    <Star
                      className="size-3.5 text-[#2F5D9E]"
                      fill="currentColor"
                      strokeWidth={1.5}
                    />
                  </span>
                )}
              </span>
            );
          })}
        </div>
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
