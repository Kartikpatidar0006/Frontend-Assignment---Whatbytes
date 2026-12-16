"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, ShoppingCart, User } from "lucide-react";

interface HeaderProps {
  cartCount?: number;
}

export default function Header({ cartCount = 0 }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const renderSearch = () => (
    <div className="relative w-full">
      <Search
        aria-hidden="true"
        className="absolute left-3 top-1/2 size-5 -translate-y-1/2 text-white/80"
      />
      <input
        aria-label="Search for products"
        className="w-full rounded-lg border border-white/40 bg-transparent py-3 pl-11 pr-4 text-white placeholder:text-white/80 focus:border-white focus:outline-none"
        onChange={(event) => setSearchQuery(event.target.value)}
        placeholder="Search for products..."
        type="search"
        value={searchQuery}
      />
    </div>
  );

  return (
    <header className="bg-primary text-white">
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <Link className="shrink-0 text-3xl font-bold text-white" href="/">
            Logo
          </Link>

          <div className="hidden flex-1 justify-center px-4 md:flex">
            <div className="w-full max-w-2xl">{renderSearch()}</div>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <Link
              className="relative flex items-center gap-2 rounded-lg bg-primary-dark px-5 py-3 text-white"
              href="/cart"
            >
              <ShoppingCart aria-hidden="true" className="size-5" />
              <span>Cart</span>
              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-semibold text-white">
                  {cartCount}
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

        <div className="mt-4 md:hidden">{renderSearch()}</div>
      </div>
    </header>
  );
}
