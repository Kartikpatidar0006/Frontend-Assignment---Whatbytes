import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ProductDetails from "@/components/ProductDetails";
import ProductGallery from "@/components/ProductGallery";
import RelatedProducts from "@/components/RelatedProducts";
import StarRating from "@/components/StarRating";
import { getProductById, products } from "@/data/products";
import { notFound } from "next/navigation";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) {
    return { title: "Product not found | Store" };
  }

  return {
    title: `${product.title} | Store`,
    description: product.description,
  };
}

function ProductPageFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 h-6 w-40 animate-pulse rounded bg-gray-200" />
      <div className="grid gap-8 rounded-2xl bg-white p-6 shadow-sm md:grid-cols-2 md:p-8">
        <div className="aspect-square animate-pulse rounded-xl bg-gray-200" />
        <div className="min-h-80 animate-pulse rounded-xl bg-gray-100" />
      </div>
    </div>
  );
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <Suspense fallback={<ProductPageFallback />}>
      <ProductPageContent params={params} />
    </Suspense>
  );
}

async function ProductPageContent({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) {
    notFound();
  }

  const reviews = product.reviews ?? [];
  const relatedProducts = products
    .filter(
      (candidate) =>
        candidate.category === product.category && candidate.id !== product.id,
    )
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        className="mb-6 inline-flex items-center gap-2 font-medium text-primary hover:underline"
        href="/"
      >
        <ArrowLeft aria-hidden="true" className="size-5" />
        Back to products
      </Link>

      <section
        aria-label={`${product.title} details`}
        className="grid gap-8 rounded-2xl bg-white p-6 shadow-sm md:grid-cols-2 md:p-8"
      >
        <ProductGallery key={`gallery-${product.id}`} product={product} />
        <ProductDetails key={`details-${product.id}`} product={product} />
      </section>

      <section
        aria-labelledby="customer-reviews-heading"
        className="mt-8 rounded-2xl bg-white p-6 shadow-sm md:p-8"
      >
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <h2
            className="text-2xl font-bold text-primary-dark"
            id="customer-reviews-heading"
          >
            Customer Reviews
          </h2>
          <div className="flex items-center gap-2">
            <span className="text-xl font-semibold text-[#0F172A]">
              {product.rating.toFixed(1)}
            </span>
            <StarRating rating={product.rating} size="md" />
            <span className="text-sm text-gray-500">
              Based on {reviews.length}{" "}
              {reviews.length === 1 ? "review" : "reviews"}
            </span>
          </div>
        </div>

        {reviews.length > 0 ? (
          <ul className="mt-6 divide-y divide-gray-200">
            {reviews.map((review) => (
              <li className="py-5 first:pt-0 last:pb-0" key={review.id}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-semibold text-[#0F172A]">
                    {review.user}
                  </h3>
                  <StarRating rating={review.rating} size="sm" />
                </div>
                <p className="mt-2 leading-relaxed text-gray-600">
                  {review.comment}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-6 text-gray-500">No reviews yet.</p>
        )}
      </section>

      <RelatedProducts products={relatedProducts} />
    </div>
  );
}
