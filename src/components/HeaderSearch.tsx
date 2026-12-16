"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { buildQueryString, parseFilters } from "@/lib/filters";

interface HeaderSearchProps {
  initialQuery: string;
}

export default function HeaderSearch({ initialQuery }: HeaderSearchProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const debounceTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const updateSearchUrl = useCallback(
    (value: string) => {
      const query = value.trim();
      if (pathname !== "/" && query) {
        const defaultFilters = parseFilters(new URLSearchParams());
        router.push(
          `/${buildQueryString({ ...defaultFilters, q: query })}`,
          { scroll: false },
        );
        return;
      }

      const currentFilters = parseFilters(
        new URLSearchParams(window.location.search),
      );
      if (pathname === "/" && currentFilters.q === query) {
        return;
      }
      if (pathname !== "/" && !query && !currentFilters.q) {
        return;
      }

      const nextFilters = { ...currentFilters, q: query };
      router.replace(`${pathname}${buildQueryString(nextFilters)}`, {
        scroll: false,
      });
    },
    [pathname, router],
  );

  useEffect(() => {
    if (searchQuery.trim() === initialQuery) {
      return;
    }

    const timeout = setTimeout(() => {
      debounceTimeout.current = null;
      updateSearchUrl(searchQuery);
    }, 300);
    debounceTimeout.current = timeout;

    return () => {
      clearTimeout(timeout);
      if (debounceTimeout.current === timeout) {
        debounceTimeout.current = null;
      }
    };
  }, [initialQuery, searchQuery, updateSearchUrl]);

  useEffect(
    () => () => {
      if (debounceTimeout.current) {
        clearTimeout(debounceTimeout.current);
      }
    },
    [],
  );

  const cancelPendingSearch = () => {
    if (debounceTimeout.current) {
      clearTimeout(debounceTimeout.current);
      debounceTimeout.current = null;
    }
  };

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    cancelPendingSearch();
    updateSearchUrl(searchQuery);
  };

  const clearSearch = () => {
    cancelPendingSearch();
    setSearchQuery("");
    updateSearchUrl("");
  };

  return (
    <form className="relative w-full" onSubmit={submitSearch}>
      <Search
        aria-hidden="true"
        className="absolute left-3 top-1/2 size-5 -translate-y-1/2 text-white/80"
      />
      <input
        aria-label="Search for products"
        className="search-input w-full rounded-lg border border-white/40 bg-transparent py-3 pl-11 pr-11 text-white placeholder:text-white/80 focus:border-white focus:outline-none"
        onChange={(event) => setSearchQuery(event.target.value)}
        placeholder="Search for products..."
        type="search"
        value={searchQuery}
      />
      {searchQuery && (
        <button
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-white/80 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          onClick={clearSearch}
          type="button"
        >
          <X aria-hidden="true" className="size-4" />
        </button>
      )}
    </form>
  );
}
