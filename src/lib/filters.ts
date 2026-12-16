import type { ReadonlyURLSearchParams } from "next/navigation";
import {
  brands as availableBrands,
  categories,
  MAX_PRICE,
  MIN_PRICE,
} from "@/data/products";
import type { Category, Product } from "@/types/product";

export type Filters = {
  category: "All" | Category;
  price: [number, number];
  brands: string[];
  q: string;
};

export function parseFilters(
  params: URLSearchParams | ReadonlyURLSearchParams,
): Filters {
  const rawCategory = params.get("category")?.trim().toLowerCase();
  const category =
    categories.find(
      (availableCategory) => availableCategory.toLowerCase() === rawCategory,
    ) ??
    "All";

  const rawPrice = params.get("price")?.trim();
  let price: [number, number] = [MIN_PRICE, MAX_PRICE];
  if (rawPrice) {
    const match = /^(-?\d+(?:\.\d+)?)-(-?\d+(?:\.\d+)?)$/.exec(rawPrice);
    if (match) {
      const parsedMin = Number(match[1]);
      const parsedMax = Number(match[2]);
      if (Number.isFinite(parsedMin) && Number.isFinite(parsedMax)) {
        const clampedMin = Math.min(MAX_PRICE, Math.max(MIN_PRICE, parsedMin));
        const clampedMax = Math.min(MAX_PRICE, Math.max(MIN_PRICE, parsedMax));
        price =
          clampedMin <= clampedMax
            ? [clampedMin, clampedMax]
            : [clampedMax, clampedMin];
      }
    }
  }

  const knownBrands = new Set(availableBrands);
  const selectedBrands = [
    ...new Set(
      (params.get("brand") ?? "")
        .split(",")
        .map((brand) => brand.trim())
        .filter((brand) => knownBrands.has(brand)),
    ),
  ];

  return {
    category,
    price,
    brands: selectedBrands,
    q: params.get("q")?.trim() ?? "",
  };
}

export function filterProducts(
  products: Product[],
  filters: Filters,
): Product[] {
  const query = filters.q.trim().toLowerCase();

  return products.filter((product) => {
    if (
      filters.category !== "All" &&
      product.category !== filters.category
    ) {
      return false;
    }

    if (
      product.price < filters.price[0] ||
      product.price > filters.price[1]
    ) {
      return false;
    }

    if (
      filters.brands.length > 0 &&
      !filters.brands.includes(product.brand)
    ) {
      return false;
    }

    return (
      query === "" ||
      product.title.toLowerCase().includes(query) ||
      product.brand.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query)
    );
  });
}

export function buildQueryString(filters: Filters): string {
  const params = new URLSearchParams();

  if (filters.category !== "All") {
    params.set("category", filters.category.toLowerCase());
  }
  if (filters.price[0] !== MIN_PRICE || filters.price[1] !== MAX_PRICE) {
    params.set("price", `${filters.price[0]}-${filters.price[1]}`);
  }
  if (filters.brands.length > 0) {
    params.set("brand", filters.brands.join(","));
  }
  const query = filters.q.trim();
  if (query) {
    params.set("q", query);
  }

  const search = params.toString();
  return search ? `?${search}` : "";
}
