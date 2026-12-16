"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Product } from "@/types/product";

interface ProductGalleryProps {
  product: Product;
}

export default function ProductGallery({ product }: ProductGalleryProps) {
  const images =
    product.images && product.images.length > 0
      ? product.images
      : [product.image];
  const [activeIndex, setActiveIndex] = useState(0);
  const hasMultipleImages = images.length > 1;

  const showPrevious = () => {
    setActiveIndex((index) => (index - 1 + images.length) % images.length);
  };
  const showNext = () => {
    setActiveIndex((index) => (index + 1) % images.length);
  };

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-xl bg-page-background">
        <Image
          alt={product.title}
          className="object-contain p-6 md:p-8"
          fill
          priority
          sizes="(max-width: 767px) 100vw, 50vw"
          src={images[activeIndex]}
          unoptimized={images[activeIndex].toLowerCase().endsWith(".svg")}
        />
        {hasMultipleImages && (
          <>
            <button
              aria-label="Previous image"
              className="absolute left-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-primary-dark shadow-sm hover:bg-white focus-visible:outline-2 focus-visible:outline-primary"
              onClick={showPrevious}
              type="button"
            >
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <button
              aria-label="Next image"
              className="absolute right-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-primary-dark shadow-sm hover:bg-white focus-visible:outline-2 focus-visible:outline-primary"
              onClick={showNext}
              type="button"
            >
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </>
        )}
      </div>
      {hasMultipleImages && (
        <div aria-label="Product images" className="mt-4 flex gap-3">
          {images.map((image, index) => (
            <button
              aria-label={`Show image ${index + 1}`}
              aria-pressed={activeIndex === index}
              className={`relative aspect-square w-16 overflow-hidden rounded-lg border-2 bg-page-background p-1 ${
                activeIndex === index ? "border-primary" : "border-transparent"
              }`}
              key={`${image}-${index}`}
              onClick={() => setActiveIndex(index)}
              type="button"
            >
              <Image
                alt=""
                className="object-contain"
                fill
                sizes="64px"
                src={image}
                unoptimized={image.toLowerCase().endsWith(".svg")}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
