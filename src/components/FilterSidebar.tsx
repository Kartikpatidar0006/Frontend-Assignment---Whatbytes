"use client";

import {
  brands as availableBrands,
  categories,
  MAX_PRICE,
  MIN_PRICE,
} from "@/data/products";
import type { Category } from "@/types/product";

type CategoryFilter = "All" | Category;

interface FilterSidebarProps {
  category: CategoryFilter;
  onCategoryChange: (category: CategoryFilter) => void;
  priceRange: [number, number];
  onPriceChange: (range: [number, number]) => void;
  brands: string[];
  selectedBrands: string[];
  onBrandsChange: (brands: string[]) => void;
}

const categoryOptions: CategoryFilter[] = ["All", ...categories];

export default function FilterSidebar({
  category,
  onCategoryChange,
  priceRange,
  onPriceChange,
  brands = availableBrands,
  selectedBrands,
  onBrandsChange,
}: FilterSidebarProps) {
  const minPercent =
    ((priceRange[0] - MIN_PRICE) / (MAX_PRICE - MIN_PRICE)) * 100;
  const maxPercent =
    ((priceRange[1] - MIN_PRICE) / (MAX_PRICE - MIN_PRICE)) * 100;

  const updateBrandSelection = (brand: string, checked: boolean) => {
    const nextSelection = checked
      ? [...selectedBrands, brand]
      : selectedBrands.filter((selectedBrand) => selectedBrand !== brand);
    onBrandsChange(nextSelection);
  };

  return (
    <div className="w-full">
      <section className="rounded-2xl bg-primary p-5 text-white shadow-sm">
        <h2 className="text-2xl font-semibold">Filters</h2>

        <fieldset className="mt-6">
          <legend className="text-lg font-medium">Category</legend>
          <div className="mt-3 space-y-3">
            {categoryOptions.map((option) => {
              const checked = category === option;
              const id = `category-${option.toLowerCase()}`;

              return (
                <label
                  className="flex cursor-pointer items-center gap-3"
                  htmlFor={id}
                  key={option}
                >
                  <input
                    checked={checked}
                    className="peer sr-only"
                    id={id}
                    name="category-filter"
                    onChange={() => onCategoryChange(option)}
                    type="radio"
                    value={option}
                  />
                  <span
                    aria-hidden="true"
                    className={`size-5 shrink-0 rounded-full transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-white peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-primary ${
                      checked
                        ? "border-[5px] border-white"
                        : "border-2 border-white/60"
                    }`}
                  />
                  <span
                    className={checked ? "text-white" : "text-white/80"}
                  >
                    {option}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="mt-6">
          <legend className="text-lg font-medium">Price</legend>
          <div className="relative mt-4 h-5">
            <div
              aria-hidden="true"
              className="absolute left-0 right-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-white/40"
            />
            <div
              aria-hidden="true"
              className="absolute top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-white"
              style={{
                left: `${minPercent}%`,
                width: `${maxPercent - minPercent}%`,
              }}
            />
            <input
              aria-label="Minimum price"
              className="range-slider range-slider-min"
              max={priceRange[1]}
              min={MIN_PRICE}
              onChange={(event) =>
                onPriceChange([Number(event.target.value), priceRange[1]])
              }
              type="range"
              value={priceRange[0]}
            />
            <input
              aria-label="Maximum price"
              className="range-slider range-slider-max"
              max={MAX_PRICE}
              min={priceRange[0]}
              onChange={(event) =>
                onPriceChange([priceRange[0], Number(event.target.value)])
              }
              type="range"
              value={priceRange[1]}
            />
          </div>
          <div className="mt-2 flex justify-between text-sm text-white/90">
            <output>{priceRange[0]}</output>
            <output>{priceRange[1]}</output>
          </div>
        </fieldset>
      </section>

      <section className="mt-5 rounded-2xl bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-primary-dark">Brand</h2>
        <fieldset className="mt-4">
          <legend className="sr-only">Brands</legend>
          <div className="space-y-3">
            {brands.map((brand) => (
              <label
                className="flex cursor-pointer items-center gap-3 text-gray-700"
                key={brand}
              >
                <input
                  checked={selectedBrands.includes(brand)}
                  className="size-4 accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  onChange={(event) =>
                    updateBrandSelection(brand, event.target.checked)
                  }
                  type="checkbox"
                  value={brand}
                />
                <span>{brand}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </section>
    </div>
  );
}
