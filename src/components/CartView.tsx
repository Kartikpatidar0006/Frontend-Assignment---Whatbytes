"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ShoppingCart, Trash2 } from "lucide-react";
import QuantitySelector from "@/components/QuantitySelector";
import { getProductById } from "@/data/products";
import { MAX_QTY, useCart } from "@/context/CartContext";
import {
  calculateTotals,
  formatPrice,
  FREE_SHIPPING_THRESHOLD,
  TAX_RATE,
} from "@/lib/pricing";

function CartSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading cart"
      className="grid gap-6 lg:grid-cols-[1fr_360px]"
    >
      <div className="space-y-4">
        {Array.from({ length: 3 }, (_, index) => (
          <div
            aria-hidden="true"
            className="flex animate-pulse items-center gap-4 rounded-xl bg-white p-4 shadow-sm"
            key={index}
          >
            <div className="size-24 shrink-0 rounded-lg bg-gray-200 sm:size-28" />
            <div className="flex-1 space-y-3">
              <div className="h-5 w-2/3 rounded bg-gray-200" />
              <div className="h-4 w-1/2 rounded bg-gray-200" />
              <div className="h-4 w-1/4 rounded bg-gray-200" />
            </div>
          </div>
        ))}
      </div>
      <div
        aria-hidden="true"
        className="h-72 animate-pulse rounded-2xl bg-gray-200"
      />
      <span className="sr-only">Loading cart contents</span>
    </div>
  );
}

export default function CartView() {
  const {
    items,
    removeItem,
    updateQuantity,
    clearCart,
    showToast,
    totalItems,
    subtotal,
    isHydrated,
  } = useCart();

  const cartItems = items.flatMap((item) => {
    const product = getProductById(item.productId);
    return product ? [{ ...item, product }] : [];
  });

  const handleClearCart = () => {
    if (window.confirm("Are you sure you want to clear your cart?")) {
      clearCart();
    }
  };

  const totals = calculateTotals(subtotal);
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotal,
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-3xl font-bold text-primary-dark">Shopping Cart</h1>
        <Link
          className="inline-flex items-center gap-2 font-medium text-primary hover:underline"
          href="/"
        >
          <ArrowLeft aria-hidden="true" className="size-5" />
          Continue shopping
        </Link>
      </div>

      {!isHydrated ? (
        <CartSkeleton />
      ) : cartItems.length === 0 ? (
        <div className="flex min-h-[360px] flex-col items-center justify-center rounded-2xl bg-white px-6 py-12 text-center shadow-sm">
          <ShoppingCart
            aria-hidden="true"
            className="size-14 text-primary/50"
          />
          <h2 className="mt-5 text-2xl font-semibold text-primary-dark">
            Your cart is empty
          </h2>
          <p className="mt-2 text-gray-500">
            Looks like you haven&apos;t added anything yet.
          </p>
          <Link
            className="mt-6 rounded-lg bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-[#094a8c]"
            href="/"
          >
            Browse products
          </Link>
        </div>
      ) : (
        <div className="grid items-start gap-6 lg:grid-cols-[1fr_360px]">
          <div>
            <ul className="space-y-4">
              {cartItems.map(({ product, productId, quantity }) => (
                <li
                  className="flex flex-col gap-4 rounded-xl bg-white p-4 shadow-sm sm:flex-row sm:items-center"
                  key={productId}
                >
                  <div className="flex min-w-0 flex-1 items-start gap-4">
                    <Link
                      aria-label={`View ${product.title}`}
                      className="relative size-24 shrink-0 overflow-hidden rounded-lg bg-page-background sm:size-28"
                      href={`/product/${product.id}`}
                    >
                      <Image
                        alt={product.title}
                        className="object-contain p-2"
                        fill
                        sizes="(max-width: 639px) 96px, 112px"
                        src={product.image}
                        unoptimized={product.image
                          .toLowerCase()
                          .endsWith(".svg")}
                      />
                    </Link>
                    <div className="min-w-0 pt-1">
                      <Link
                        className="font-semibold text-[#0F172A] hover:text-primary hover:underline"
                        href={`/product/${product.id}`}
                      >
                        {product.title}
                      </Link>
                      <p className="mt-1 text-sm text-gray-500">
                        {product.category} · {product.brand}
                      </p>
                      <p className="mt-2 text-sm font-medium text-gray-700">
                        ${product.price}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4 sm:justify-end sm:border-t-0 sm:pt-0">
                    <QuantitySelector
                      label={`Quantity of ${product.title}`}
                      max={MAX_QTY}
                      min={1}
                      onChange={(nextQuantity) =>
                        updateQuantity(productId, nextQuantity)
                      }
                      value={quantity}
                    />
                    <p className="min-w-20 text-right font-bold text-[#0F172A]">
                      {formatPrice(product.price * quantity)}
                    </p>
                    <button
                      aria-label={`Remove ${product.title} from cart`}
                      className="flex size-10 items-center justify-center rounded-lg text-gray-500 hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                      onClick={() => removeItem(productId)}
                      type="button"
                    >
                      <Trash2 aria-hidden="true" className="size-5" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <button
              className="mt-5 text-sm font-medium text-red-600 hover:underline"
              onClick={handleClearCart}
              type="button"
            >
              Clear cart
            </button>
          </div>

          <aside className="rounded-2xl bg-white p-6 shadow-sm lg:sticky lg:top-6">
            <h2 className="text-xl font-semibold text-primary-dark">
              Order Summary
            </h2>
            <dl className="mt-5 space-y-4">
              <div className="flex justify-between gap-4 text-sm text-gray-600">
                <dt>Items</dt>
                <dd>{totalItems}</dd>
              </div>
              <div className="flex justify-between gap-4 text-sm text-gray-600">
                <dt>Subtotal</dt>
                <dd>{formatPrice(totals.subtotal)}</dd>
              </div>
              <div>
                <div className="flex justify-between gap-4 text-sm text-gray-600">
                  <dt>Shipping</dt>
                  <dd>
                    {totals.shipping === 0
                      ? "Free"
                      : formatPrice(totals.shipping)}
                  </dd>
                </div>
                {subtotal < FREE_SHIPPING_THRESHOLD && (
                  <p className="mt-1 text-xs text-gray-500">
                    Add {formatPrice(remainingForFreeShipping)} more for free
                    shipping.
                  </p>
                )}
              </div>
              <div className="flex justify-between gap-4 text-sm text-gray-600">
                <dt>Tax ({TAX_RATE * 100}%)</dt>
                <dd>{formatPrice(totals.tax)}</dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-gray-200 pt-4 text-lg font-bold text-[#0F172A]">
                <dt>Total</dt>
                <dd>{formatPrice(totals.total)}</dd>
              </div>
            </dl>

            <button
              className="mt-6 w-full rounded-lg bg-primary py-3 font-semibold text-white transition-colors hover:bg-[#094a8c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark"
              onClick={() =>
                showToast("Checkout is not available in this demo.")
              }
              type="button"
            >
              Checkout
            </button>
            <Link
              className="mt-4 block text-center text-sm font-medium text-primary hover:underline"
              href="/"
            >
              Continue shopping
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
