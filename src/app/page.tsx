"use client";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import FilterSidebar from "@/components/FilterSidebar";
import { brands, MAX_PRICE, MIN_PRICE } from "@/data/products";
import type { Category } from "@/types/product";

type CategoryFilter = "All" | Category;

export default function Home() {
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [priceRange, setPriceRange] = useState<[number, number]>([
    MIN_PRICE,
    MAX_PRICE,
  ]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [filtersOpen, setFiltersOpen] = useState(false);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-3xl font-bold text-primary-dark">
        Product Listing
      </h1>
      <button
        aria-controls="filter-sidebar"
        aria-expanded={filtersOpen}
        className="mb-4 flex items-center gap-2 rounded-lg bg-primary px-4 py-2 font-medium text-white lg:hidden"
        onClick={() => setFiltersOpen((open) => !open)}
        type="button"
      >
        <SlidersHorizontal aria-hidden="true" className="size-5" />
        Filters
      </button>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">
        <aside
          className={`${
            filtersOpen ? "block" : "hidden"
          } lg:sticky lg:top-6 lg:block lg:self-start`}
          id="filter-sidebar"
        >
          <FilterSidebar
            brands={brands}
            category={category}
            onBrandsChange={setSelectedBrands}
            onCategoryChange={setCategory}
            onPriceChange={setPriceRange}
            priceRange={priceRange}
            selectedBrands={selectedBrands}
          />
        </aside>
        <div className="flex min-h-80 items-center justify-center rounded-2xl bg-white p-6 text-center text-gray-500 shadow-sm">
          Products will appear here
        </div>
      </div>
    </div>
  );
}
