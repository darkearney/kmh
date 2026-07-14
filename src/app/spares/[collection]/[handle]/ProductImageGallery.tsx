"use client";

import { useState } from "react";
import type { ShopifyImage } from "@/lib/shopify";

interface ProductImageGalleryProps {
  images: ShopifyImage[];
  title: string;
}

export default function ProductImageGallery({
  images,
  title,
}: ProductImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (images.length === 0) {
    return (
      <div className="bg-slate-100 rounded-lg aspect-square flex items-center justify-center text-slate-300">
        No image available
      </div>
    );
  }

  const activeImage = images[activeIndex];

  return (
    <div>
      {/* Main image */}
      <div className="bg-slate-50 rounded-lg overflow-hidden border border-slate-200">
        <img
          src={activeImage.url}
          alt={activeImage.altText || title}
          width={activeImage.width}
          height={activeImage.height}
          className="w-full aspect-square object-contain p-4"
        />
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto">
          {images.map((image, index) => (
            <button
              key={image.url}
              onClick={() => setActiveIndex(index)}
              className={`flex-shrink-0 w-16 h-16 rounded-md overflow-hidden border-2 transition-colors cursor-pointer ${
                index === activeIndex
                  ? "border-amber"
                  : "border-slate-200 hover:border-slate-300"
              }`}
            >
              <img
                src={image.url}
                alt={image.altText || `${title} - image ${index + 1}`}
                className="w-full h-full object-contain bg-slate-50"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}