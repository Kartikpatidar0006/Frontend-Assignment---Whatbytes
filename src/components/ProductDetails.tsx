"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import QuantitySelector from "@/components/QuantitySelector";
import StarRating from "@/components/StarRating";
import { MAX_QTY, useCart } from "@/context/CartContext";
import type { Product } from "@/types/product";

interface ProductDetailsProps {
  product: Product;
}

export default function ProductDetails({ product }: ProductDetailsProps) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const reviewCount = product.reviews?.length ?? 0;

  const handleAddToCart = () => {
    addItem(product.id, quantity);
    setQuantity(1);
  };

  return (
    <div className="flex flex-col">
      <h1 className="text-3xl font-bold text-[#0F172A]">{product.title}</h1>
      <p className="mt-3 text-2xl font-bold text-[#0F172A]">${product.price}</p>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <StarRating rating={product.rating} size="md" />
        <span className="text-sm text-gray-500">
          {product.rating.toFixed(1)} ({reviewCount}{" "}
          {reviewCount === 1 ? "review" : "reviews"})
        </span>
      </div>

      <p className="mt-5 leading-relaxed text-gray-600">
        {product.description}
      </p>

      <dl className="mt-6 grid grid-cols-2 gap-4">
        <div>
          <dt className="text-sm text-gray-500">Category</dt>
          <dd className="mt-1 font-medium text-[#0F172A]">
            <Link
              className="hover:text-primary hover:underline"
              href={`/?category=${product.category.toLowerCase()}`}
            >
              {product.category}
            </Link>
          </dd>
        </div>
        <div>
          <dt className="text-sm text-gray-500">Brand</dt>
          <dd className="mt-1 font-medium text-[#0F172A]">{product.brand}</dd>
        </div>
      </dl>

      <div className="mt-6">
        <p className="mb-2 text-sm font-medium text-gray-600">
          Quantity
        </p>
        <QuantitySelector
          label="Quantity"
          max={MAX_QTY}
          min={1}
          onChange={setQuantity}
          value={quantity}
        />
      </div>

      <button
        className="mt-7 flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-10 py-3 text-lg font-semibold text-white transition-colors hover:bg-[#094a8c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark active:scale-[0.98] md:w-auto"
        onClick={handleAddToCart}
        type="button"
      >
        <ShoppingCart aria-hidden="true" className="size-5" />
        Add to Cart
      </button>
    </div>
  );
}
