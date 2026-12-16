"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ShoppingCart, User } from "lucide-react";
import HeaderSearch from "@/components/HeaderSearch";
import { useCart } from "@/context/CartContext";

const subscribeToClientReady = () => () => {};
const getClientReadySnapshot = () => true;
const getServerReadySnapshot = () => false;

export default function Header() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q")?.trim() ?? "";
  const { isHydrated, totalItems } = useCart();
  const isClientReady = useSyncExternalStore(
    subscribeToClientReady,
    getClientReadySnapshot,
    getServerReadySnapshot,
  );
  const visibleTotalItems = isClientReady && isHydrated ? totalItems : 0;

  return (
    <header className="bg-primary text-white">
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-4 md:flex md:justify-between">
          <Link
            className="col-start-1 row-start-1 shrink-0 text-3xl font-bold text-white"
            href="/"
          >
            Logo
          </Link>

          <div className="col-span-2 row-start-2 w-full md:flex md:flex-1 md:justify-center md:px-4">
            <div className="w-full max-w-2xl">
              <HeaderSearch initialQuery={query} key={query} />
            </div>
          </div>

          <div className="col-start-2 row-start-1 flex shrink-0 items-center gap-3">
            <Link
              aria-label={`Cart, ${visibleTotalItems} ${
                visibleTotalItems === 1 ? "item" : "items"
              }`}
              className="relative flex items-center gap-2 rounded-lg bg-primary-dark px-5 py-3 text-white"
              href="/cart"
            >
              <ShoppingCart aria-hidden="true" className="size-5" />
              <span>Cart</span>
              {visibleTotalItems > 0 && (
                <span
                  aria-hidden="true"
                  className="cart-badge absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-semibold text-white"
                  key={visibleTotalItems}
                >
                  {visibleTotalItems > 9 ? "9+" : visibleTotalItems}
                </span>
              )}
            </Link>
            <div
              aria-label="Profile"
              className="flex size-10 items-center justify-center rounded-full bg-white/20"
              role="img"
            >
              <User aria-hidden="true" className="size-5 text-white" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
