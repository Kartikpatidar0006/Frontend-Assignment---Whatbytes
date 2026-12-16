"use client";

import { useState } from "react";
import Link from "next/link";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import StarRating from "@/components/StarRating";
import { MAX_QTY, useCart } from "@/context/CartContext";
import type { Product } from "@/types/product";

interface ProductDetailsProps {
  product: Product;
}

function clampQuantity(quantity: number): number {
  return Math.min(MAX_QTY, Math.max(1, Math.floor(quantity)));
}

export default function ProductDetails({ product }: ProductDetailsProps) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState("1");
  const reviewCount = product.reviews?.length ?? 0;
  const numericQuantity =
    quantity === "" ? 1 : clampQuantity(Number(quantity) || 1);

  const handleQuantityChange = (value: string) => {
    if (value === "") {
      setQuantity("");
      return;
    }

    const parsedQuantity = Number(value);
    if (Number.isFinite(parsedQuantity)) {
      setQuantity(String(clampQuantity(parsedQuantity)));
    }
  };

  const handleAddToCart = () => {
    addItem(product.id, numericQuantity);
    setQuantity("1");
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
        <label className="mb-2 block text-sm font-medium text-gray-600" htmlFor="product-quantity">
          Quantity
        </label>
        <div className="inline-flex items-center overflow-hidden rounded-lg border border-gray-300">
          <button
            aria-label="Decrease quantity"
            className="flex size-11 items-center justify-center text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:text-gray-300"
            disabled={numericQuantity <= 1}
            onClick={() => setQuantity(String(clampQuantity(numericQuantity - 1)))}
            type="button"
          >
            <Minus aria-hidden="true" className="size-4" />
          </button>
          <input
            aria-label="Quantity"
            className="h-11 w-14 border-x border-gray-300 text-center font-medium text-gray-900 focus:outline-none"
            id="product-quantity"
            inputMode="numeric"
            max={MAX_QTY}
            min={1}
            onBlur={() => setQuantity(String(numericQuantity))}
            onChange={(event) => handleQuantityChange(event.target.value)}
            type="number"
            value={quantity}
          />
          <button
            aria-label="Increase quantity"
            className="flex size-11 items-center justify-center text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:text-gray-300"
            disabled={numericQuantity >= MAX_QTY}
            onClick={() => setQuantity(String(clampQuantity(numericQuantity + 1)))}
            type="button"
          >
            <Plus aria-hidden="true" className="size-4" />
          </button>
        </div>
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
