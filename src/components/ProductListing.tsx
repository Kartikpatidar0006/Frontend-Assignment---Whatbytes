"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";
import FilterSidebar from "@/components/FilterSidebar";
import ProductGrid from "@/components/ProductGrid";
import { brands, MAX_PRICE, MIN_PRICE, products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import {
  buildQueryString,
  filterProducts,
  parseFilters,
  type Filters,
} from "@/lib/filters";

interface FilterSidebarControllerProps {
  category: Filters["category"];
  initialPrice: [number, number];
  onCategoryChange: (category: Filters["category"]) => void;
  onBrandsChange: (brands: string[]) => void;
  pathname: string;
  selectedBrands: string[];
}

function FilterSidebarController({
  category,
  initialPrice,
  onCategoryChange,
  onBrandsChange,
  pathname,
  selectedBrands,
}: FilterSidebarControllerProps) {
  const router = useRouter();
  const [priceRange, setPriceRange] = useState<[number, number]>(initialPrice);
  const [committedMin, committedMax] = initialPrice;

  useEffect(() => {
    if (
      priceRange[0] === committedMin &&
      priceRange[1] === committedMax
    ) {
      return;
    }

    const timeout = window.setTimeout(() => {
      const currentFilters = parseFilters(
        new URLSearchParams(window.location.search),
      );
      const nextFilters: Filters = { ...currentFilters, price: priceRange };
      router.replace(
        `${pathname}${buildQueryString(nextFilters)}`,
        { scroll: false },
      );
    }, 300);

    return () => window.clearTimeout(timeout);
  }, [committedMax, committedMin, pathname, priceRange, router]);

  return (
    <FilterSidebar
      brands={brands}
      category={category}
      onBrandsChange={onBrandsChange}
      onCategoryChange={onCategoryChange}
      onPriceChange={setPriceRange}
      priceRange={priceRange}
      selectedBrands={selectedBrands}
    />
  );
}

export default function ProductListing() {
  const { addItem } = useCart();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const serializedSearchParams = searchParams.toString();
  const filters = useMemo(
    () => parseFilters(new URLSearchParams(serializedSearchParams)),
    [serializedSearchParams],
  );
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filteredProducts = useMemo(
    () => filterProducts(products, filters),
    [filters],
  );
  const hasActiveFilters =
    filters.category !== "All" ||
    filters.price[0] !== MIN_PRICE ||
    filters.price[1] !== MAX_PRICE ||
    filters.brands.length > 0 ||
    filters.q !== "";

  const updateFilters = (changes: Partial<Filters>) => {
    const currentFilters = parseFilters(
      new URLSearchParams(window.location.search),
    );
    const nextFilters: Filters = { ...currentFilters, ...changes };
    router.replace(
      `${pathname}${buildQueryString(nextFilters)}`,
      { scroll: false },
    );
  };

  const clearFilters = () => {
    router.replace("/", { scroll: false });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-2">
        <h1 className="text-3xl font-bold text-primary-dark">
          Product Listing
        </h1>
        <p className="text-sm text-gray-500">
          {filteredProducts.length}{" "}
          {filteredProducts.length === 1 ? "product" : "products"}
        </p>
        {hasActiveFilters && (
          <button
            className="text-sm font-medium text-primary hover:underline"
            onClick={clearFilters}
            type="button"
          >
            Clear filters
          </button>
        )}
      </div>

      {filters.q && (
        <p className="mb-4 text-sm text-gray-600">
          Showing results for &quot;{filters.q}&quot;
        </p>
      )}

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
          <FilterSidebarController
            category={filters.category}
            initialPrice={filters.price}
            key={searchParams.get("price") ?? ""}
            onBrandsChange={(selectedBrands) =>
              updateFilters({ brands: selectedBrands })
            }
            onCategoryChange={(selectedCategory) =>
              updateFilters({ category: selectedCategory })
            }
            pathname={pathname}
            selectedBrands={filters.brands}
          />
        </aside>
        <ProductGrid
          onAddToCart={(product) => addItem(product.id, 1)}
          onClearFilters={hasActiveFilters ? clearFilters : undefined}
          products={filteredProducts}
        />
      </div>
    </div>
  );
}
