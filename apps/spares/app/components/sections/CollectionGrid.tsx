"use client";

// apps/spares/app/components/sections/CollectionGrid.tsx
//
// Renders using your existing ProductCard (app/components/product/ProductCard.tsx)
// via the toProductCardModel adapter — this file does NOT define its own
// card component. Facet filtering computed client-side off the full
// product list the server component already fetched (see the setup guide
// section on avoiding Search & Discovery) — fine at your current scale,
// revisit if any collection grows into the hundreds of products.

import { useMemo, useState } from "react";
import ProductCard from "@/app/components/product/ProductCard";
import { toProductCardModel } from "@/lib/shopify/adapters";
import type { ShopifyCollection } from "@/lib/shopify/types";

interface Props {
  collection: ShopifyCollection;
}

export function CollectionGrid({ collection }: Props) {
  const [brandFilter, setBrandFilter] = useState<string | null>(null);

  const brands = useMemo(() => {
    const set = new Set(
      collection.products
        .map((p) => p.metafields.sourceBrand)
        .filter((b): b is string => Boolean(b))
    );
    return Array.from(set);
  }, [collection.products]);

  const filtered = useMemo(() => {
    if (!brandFilter) return collection.products;
    return collection.products.filter(
      (p) => p.metafields.sourceBrand === brandFilter
    );
  }, [collection.products, brandFilter]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="mb-2 text-3xl font-semibold text-navy">
        {collection.title}
      </h1>
      {collection.descriptionHtml && (
        <div
          className="prose prose-sm mb-8 max-w-none text-gray-600"
          dangerouslySetInnerHTML={{ __html: collection.descriptionHtml }}
        />
      )}

      {brands.length > 1 && (
        <div className="mb-6 flex gap-2">
          <button
            onClick={() => setBrandFilter(null)}
            className={`rounded border px-3 py-1.5 text-sm ${
              !brandFilter
                ? "border-navy bg-navy text-white"
                : "border-gray-300 text-navy"
            }`}
          >
            All brands
          </button>
          {brands.map((brand) => (
            <button
              key={brand}
              onClick={() => setBrandFilter(brand)}
              className={`rounded border px-3 py-1.5 text-sm ${
                brandFilter === brand
                  ? "border-navy bg-navy text-white"
                  : "border-gray-300 text-navy"
              }`}
            >
              {brand}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
        {filtered.map((product) => (
          <ProductCard
            key={product.id}
            product={toProductCardModel(product, product.firstVariantSku)}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="py-12 text-center text-gray-500">
          No products match that filter.
        </p>
      )}
    </div>
  );
}
