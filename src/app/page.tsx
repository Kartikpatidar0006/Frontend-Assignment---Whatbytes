import { Suspense } from "react";
import ProductListing from "@/components/ProductListing";

export default function Home() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          Loading products...
        </div>
      }
    >
      <ProductListing />
    </Suspense>
  );
}
